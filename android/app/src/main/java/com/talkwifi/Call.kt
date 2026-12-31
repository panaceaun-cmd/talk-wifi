package com.talkwifi

import android.content.Context
import org.json.JSONObject
import org.webrtc.*

/** Одно WebRTC-соединение с одним собеседником (DTLS-SRTP). Сигнализация — по зашифрованной связи Nearby. */
class Call(
    ctx: Context, private val send: (JSONObject) -> Unit,
    val caller: Boolean, media: LocalMedia, private val far: () -> Boolean,
    private val cam: () -> VideoTrack?,                        // что отправляем: мой экран или камера, если включены
    private val onVideo: (VideoTrack) -> Unit
) {
    private val f = Rtc.factory(ctx)
    @Volatile var bad = System.currentTimeMillis()              // с какого времени нет прямого пути (0 — есть)
    @Volatile var scrTold = false                              // собеседнику сказано, что это экран, а не камера
    @Volatile var ok = false                                   // путь уже был
    @Volatile private var triedAt = 0L
    @Volatile private var num = 0                              // номер предложения: ответ на прежнее не нужен
    private fun conf() = PeerConnection.RTCConfiguration(Ice.servers()).apply {
        sdpSemantics = PeerConnection.SdpSemantics.UNIFIED_PLAN
        continualGatheringPolicy = PeerConnection.ContinualGatheringPolicy.GATHER_CONTINUALLY
    }
    private val early = ArrayList<IceCandidate>()              // адреса, пришедшие раньше описания собеседника
    private var remoteSet = false
    private fun remoteReady() { synchronized(early) { remoteSet = true; early.forEach { pc.addIceCandidate(it) }; early.clear() } }
    private var gotRemote: VideoTrack? = null
    private fun remote(t: MediaStreamTrack?) { (t as? VideoTrack)?.let { if (it !== gotRemote) { gotRemote = it; onVideo(it) } } }

    private val pc: PeerConnection = f.createPeerConnection(conf(), object : PeerConnection.Observer {
        override fun onIceCandidate(c: IceCandidate) { val s = { x: String -> if (!closed) send(JSONObject().put("t", "ice").put("m", c.sdpMid).put("i", c.sdpMLineIndex).put("s", x)) }; s(c.sdp); Upnp.extra(c.sdp, far(), s) }
        override fun onIceConnectionChange(s: PeerConnection.IceConnectionState) {
            val now = System.currentTimeMillis()                               // за восстановлением следит Core.watchCall
            if (s == PeerConnection.IceConnectionState.CONNECTED || s == PeerConnection.IceConnectionState.COMPLETED) { bad = 0; ok = true } else if (bad == 0L) bad = now
            if (s == PeerConnection.IceConnectionState.FAILED) restartIce()
        }
        override fun onTrack(t: RtpTransceiver) = remote(t.receiver.track())
        override fun onAddTrack(r: RtpReceiver, s: Array<out MediaStream>) = remote(r.track())
        override fun onSignalingChange(s: PeerConnection.SignalingState) {}
        override fun onIceConnectionReceivingChange(b: Boolean) {}
        override fun onIceGatheringChange(s: PeerConnection.IceGatheringState) {}
        override fun onIceCandidatesRemoved(c: Array<out IceCandidate>) {}
        override fun onAddStream(s: MediaStream) {}
        override fun onRemoveStream(s: MediaStream) {}
        override fun onDataChannel(d: DataChannel) {}
        override fun onRenegotiationNeeded() {}
    })!!

    init {
        pc.addTrack(media.audio, listOf("s"))
        cam()?.let { pc.addTrack(it, listOf("s")) }
    }

    private open class Sdp : SdpObserver {
        override fun onCreateSuccess(d: SessionDescription) {}
        override fun onSetSuccess() {}
        override fun onCreateFailure(e: String?) {}
        override fun onSetFailure(e: String?) {}
    }
    // Предложения делает только «звонящий» этой пары, поэтому встречных не бывает; новое ждёт ответа на предыдущее.
    @Volatile private var waiting = false
    @Volatile private var again = false
    @Volatile private var closed = false
    private fun video(): RtpTransceiver? = pc.transceivers.firstOrNull { it.mediaType == MediaStreamTrack.MediaType.MEDIA_TYPE_VIDEO }
    private fun sends(d: RtpTransceiver.RtpTransceiverDirection?) = d == RtpTransceiver.RtpTransceiverDirection.SEND_RECV || d == RtpTransceiver.RtpTransceiverDirection.SEND_ONLY
    private fun receives(d: RtpTransceiver.RtpTransceiverDirection?) = d == RtpTransceiver.RtpTransceiverDirection.SEND_RECV || d == RtpTransceiver.RtpTransceiverDirection.RECV_ONLY
    /** Включить (track) или выключить (null) мою камеру для этого собеседника, не прерывая разговор. */
    fun setCam(track: VideoTrack?) {
        q = null; val v = video()
        if (track == null) { v?.sender?.setTrack(null, false); return }
        val had = sends(v?.currentDirection)
        if (v != null) { v.sender.setTrack(track, false); v.setDirection(RtpTransceiver.RtpTransceiverDirection.SEND_RECV) }
        else if (caller) pc.addTrack(track, listOf("s"))
        if (caller && !had) offer()
    }
    /** Скорость звука: вместе с экраном идёт музыка и речь из видео, ей нужно больше. null — как обычно. */
    fun voiceRate(bps: Int?) { try { val s = pc.senders.firstOrNull { it.track() is AudioTrack } ?: return; val p = s.parameters; if (p.encodings.isNotEmpty()) { p.encodings[0].maxBitrateBps = bps; s.setParameters(p) } } catch (e: Exception) { } }
    /** Собеседник включил камеру: если канала для видео ещё нет, «звонящий» предлагает его. */
    fun peerCam() {
        if (!caller) return
        val v = video()
        if (v == null) { pc.addTransceiver(MediaStreamTrack.MediaType.MEDIA_TYPE_VIDEO, RtpTransceiver.RtpTransceiverInit(RtpTransceiver.RtpTransceiverDirection.RECV_ONLY)); offer() }
        else if (!receives(v.currentDirection)) { v.setDirection(if (cam() != null) RtpTransceiver.RtpTransceiverDirection.SEND_RECV else RtpTransceiver.RtpTransceiverDirection.RECV_ONLY); offer() }
    }
    fun offer(restart: Boolean = false) {
        if (closed) return
        if (waiting && !restart) { again = true; return }
        waiting = true
        val c = MediaConstraints().apply { if (restart) mandatory.add(MediaConstraints.KeyValuePair("IceRestart", "true")) }
        pc.createOffer(object : Sdp() {
            override fun onCreateSuccess(d: SessionDescription) {
                if (closed) return; pc.setLocalDescription(Sdp(), d); send(JSONObject().put("t", "offer").put("s", d.description).put("n", ++num))
            }
        }, c)
    }
    fun onSignal(m: JSONObject) {
        when (m.getString("t")) {
            "offer" -> pc.setRemoteDescription(object : Sdp() {
                override fun onSetSuccess() {
                    remoteReady()
                    cam()?.let { t -> video()?.let { v -> v.sender.setTrack(t, false); v.setDirection(RtpTransceiver.RtpTransceiverDirection.SEND_RECV) } }
                    pc.createAnswer(object : Sdp() {
                    override fun onCreateSuccess(d: SessionDescription) {
                        if (closed) return; pc.setLocalDescription(Sdp(), d); send(JSONObject().put("t", "answer").put("s", d.description).apply { if (m.has("n")) put("n", m.getInt("n")) })
                    }
                }, MediaConstraints()) }
            }, SessionDescription(SessionDescription.Type.OFFER, m.getString("s")))
            "answer" -> if (!m.has("n") || m.getInt("n") == num) pc.setRemoteDescription(object : Sdp() { override fun onSetSuccess() { remoteReady(); waiting = false; if (again) { again = false; offer() } } }, SessionDescription(SessionDescription.Type.ANSWER, m.getString("s")))
            "ice" -> { val c = IceCandidate(m.getString("m"), m.getInt("i"), m.getString("s"))
                synchronized(early) { if (remoteSet) pc.addIceCandidate(c) else early.add(c) } }
        }
    }
    /** Проложить путь заново. Предложения делает только «звонящий» пары, второй просит его об этом (ri). */
    fun restartIce() {
        val t = System.currentTimeMillis(); if (closed || t - triedAt < 1000) return; triedAt = t
        if (!caller) { send(JSONObject().put("t", "ri")); return }
        try { pc.setConfiguration(conf()) } catch (e: Exception) { }; offer(true)
    }
    /** Раз в секунду: пути нет дольше 1,5 с — прокладываем, не вышло — ещё раз через 4 с. */
    fun heal() { val t = System.currentTimeMillis(); if (bad > 0 && t - bad > (if (ok) 1500 else 4000) && t - triedAt > 4000) restartIce() }
    // ---- качество видео ----
    private var q: SendQ? = null; private var rx = 0.0; private var rxAt = 0L; private var seenAt = 0L; private var told = false; @Volatile private var qBusy = false
    /** Собеседник сообщил, сколько кадров до него доходит. */
    fun peerSees(f: Double) { rx = f; rxAt = System.currentTimeMillis() }
    /** Раз в 2 секунды, главный поток: сколько кадров уходит и доходит — и какой размер картинки отправлять. info: что видим и сколько кадров даёт наша камера. */
    fun quality(peers: Int, near: Boolean, seeing: Boolean, scr: Boolean, ui: (() -> Unit) -> Unit, info: (String, Double) -> Unit) {
        if (closed || qBusy) return; qBusy = true
        pc.getStats { rep -> ui { qBusy = false; if (!closed) try { judge(rep, peers, near, seeing, scr, info) } catch (e: Exception) { } } }
    }
    private var qf = 0.0; private var qt = 0.0
    private fun judge(rep: RTCStatsReport, peers: Int, near: Boolean, seeing: Boolean, scr: Boolean, info: (String, Double) -> Unit) {
        var out: Map<String, Any>? = null; var inn: Map<String, Any>? = null; var ms: Map<String, Any>? = null; var bw: Double? = null; val all = rep.statsMap; val now = System.currentTimeMillis()
        fun num(m: Map<String, Any>?, k: String) = (m?.get(k) as? Number)?.toDouble() ?: 0.0
        all.values.forEach { s -> val m = s.members; when (s.type) {
            "outbound-rtp" -> if (m["kind"] == "video") out = m
            "inbound-rtp" -> if (m["kind"] == "video") inn = m
            "media-source" -> if (m["kind"] == "video") ms = m
            "candidate-pair" -> if (m["nominated"] == true) num(m, "availableOutgoingBitrate").let { if (it > 0) bw = it }
        } }
        var text = ""
        if (seeing && inn != null && bad == 0L) {                      // собеседник должен знать, если до нас доходит меньше 30
            val f = num(inn, "framesPerSecond"); val h = minOf(num(inn, "frameHeight"), num(inn, "frameWidth")).toInt(); if (h > 0) text = "${h}p · ${Math.round(f)}"
            if (seenAt == 0L) seenAt = now; if (now - seenAt > 6000) { if (f < 27 || told) send(JSONObject().put("t", "vq").put("f", Math.round(f))); told = f < 27 }
        } else seenAt = 0
        val src = num(ms, "framesPerSecond"); val h = minOf(num(ms, "width"), num(ms, "height")).toInt()
        if (cam() == null || out == null || h <= 0 || bad > 0) { q = null; info(text, 0.0); return }
        val fe = num(out, "framesEncoded"); val te = num(out, "totalEncodeTime"); val enc = if (fe > qf) (te - qt) * 1000 / (fe - qf) else 0.0; qf = fe; qt = te
        info(text, src); val first = q == null; val set = (q ?: SendQ().also { q = it }).tick(src, num(out, "framesPerSecond"), if (now - rxAt < 7000) rx else null, h, peers, out!!["qualityLimitationReason"] == "bandwidth", bw, enc, scr) ?: return
        val s = video()?.sender ?: return; val p = s.parameters; if (p.encodings.isEmpty()) { q = null; return }
        p.degradationPreference = RtpParameters.DegradationPreference.MAINTAIN_RESOLUTION
        p.encodings[0].let { it.scaleResolutionDownBy = set.scale; it.maxBitrateBps = set.rate; it.maxFramerate = 30 }; if (!s.setParameters(p)) q = null
        if (first) pc.setBitrate(null, minOf(if (near) 4_000_000 else 1_200_000, set.rate), null)                                 // не начинать с мутной картинки
    }
    /** Разговор завершается: больше ничего не предлагать собеседнику. */
    fun quiet() { closed = true }
    fun close() { closed = true; pc.close(); pc.dispose() }
}
