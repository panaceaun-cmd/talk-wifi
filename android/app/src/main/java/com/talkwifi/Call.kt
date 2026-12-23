package com.talkwifi

import android.content.Context
import org.json.JSONObject
import org.webrtc.*

/** Одно WebRTC-соединение с одним собеседником (DTLS-SRTP). Сигнализация — по зашифрованной связи Nearby. */
class Call(
    ctx: Context, private val net: Net, private val peer: String,
    private val isCaller: Boolean, media: LocalMedia,
    private val cam: () -> VideoTrack?,                        // моя камера, если включена
    private val onVideo: (VideoTrack) -> Unit
) {
    private val f = Rtc.factory(ctx)
    private val early = ArrayList<IceCandidate>()              // адреса, пришедшие раньше описания собеседника
    private var remoteSet = false
    private fun remoteReady() { synchronized(early) { remoteSet = true; early.forEach { pc.addIceCandidate(it) }; early.clear() } }
    private var gotRemote: VideoTrack? = null
    private fun remote(t: MediaStreamTrack?) { (t as? VideoTrack)?.let { if (it !== gotRemote) { gotRemote = it; onVideo(it) } } }

    private val pc: PeerConnection = f.createPeerConnection(PeerConnection.RTCConfiguration(emptyList()).apply {
        sdpSemantics = PeerConnection.SdpSemantics.UNIFIED_PLAN
        continualGatheringPolicy = PeerConnection.ContinualGatheringPolicy.GATHER_CONTINUALLY
    }, object : PeerConnection.Observer {
        override fun onIceCandidate(c: IceCandidate) = net.send(peer, JSONObject().put("t", "ice").put("m", c.sdpMid).put("i", c.sdpMLineIndex).put("s", c.sdp))
        override fun onIceConnectionChange(s: PeerConnection.IceConnectionState) {
            if ((s == PeerConnection.IceConnectionState.FAILED || s == PeerConnection.IceConnectionState.DISCONNECTED) && isCaller) offer(true)   // автовосстановление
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
        media.video?.let { pc.addTrack(it, listOf("s")) }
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
        val v = video()
        if (track == null) { v?.sender?.setTrack(null, false); return }
        val had = sends(v?.currentDirection)
        if (v != null) { v.sender.setTrack(track, false); v.setDirection(RtpTransceiver.RtpTransceiverDirection.SEND_RECV) }
        else if (isCaller) pc.addTrack(track, listOf("s"))
        if (isCaller && !had) offer()
    }
    /** Собеседник включил камеру: если канала для видео ещё нет, «звонящий» предлагает его. */
    fun peerCam() {
        if (!isCaller) return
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
                pc.setLocalDescription(Sdp(), d); net.send(peer, JSONObject().put("t", "offer").put("s", d.description))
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
                        pc.setLocalDescription(Sdp(), d); net.send(peer, JSONObject().put("t", "answer").put("s", d.description))
                    }
                }, MediaConstraints()) }
            }, SessionDescription(SessionDescription.Type.OFFER, m.getString("s")))
            "answer" -> pc.setRemoteDescription(object : Sdp() { override fun onSetSuccess() { remoteReady(); waiting = false; if (again) { again = false; offer() } } }, SessionDescription(SessionDescription.Type.ANSWER, m.getString("s")))
            "ice" -> { val c = IceCandidate(m.getString("m"), m.getInt("i"), m.getString("s"))
                synchronized(early) { if (remoteSet) pc.addIceCandidate(c) else early.add(c) } }
        }
    }
    fun restartIce() { if (isCaller) offer(true) }
    /** Разговор завершается: больше ничего не предлагать собеседнику. */
    fun quiet() { closed = true }
    fun close() { closed = true; pc.close(); pc.dispose() }
}
