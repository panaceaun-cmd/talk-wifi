package com.talkwifi

import android.content.Context
import android.os.Handler
import org.json.JSONObject
import org.webrtc.*
import java.nio.ByteBuffer

/** Узлы, которые подсказывают телефону его внешний адрес (сам разговор и файлы через них не идут). Без интернета не нужны. */
object Ice {
    @Volatile private var turn: List<PeerConnection.IceServer> = emptyList()
    @Volatile private var turnAt = 0L
    /** Временный пропуск к ретранслятору своего сервера (на 6 часов): видео и файлы, когда напрямую не пускают. Содержимое он не видит. */
    fun onTurn(j: JSONObject) {
        val a = j.optJSONArray("iceServers") ?: return; val l = ArrayList<PeerConnection.IceServer>()
        for (i in 0 until a.length()) { val o = a.getJSONObject(i); if (!o.has("username")) continue
            val u = o.get("urls").let { x -> if (x is org.json.JSONArray) (0 until x.length()).map { x.getString(it) } else listOf(x.toString()) }.filter { it.startsWith("turn") && ":53?" !in it }
            if (u.isNotEmpty()) l += PeerConnection.IceServer.builder(u).setUsername(o.getString("username")).setPassword(o.getString("credential")).createIceServer() }
        if (l.isNotEmpty()) { turn = l; turnAt = System.currentTimeMillis() }
    }
    fun servers(): List<PeerConnection.IceServer> = if (!Core.inetOn) emptyList() else
        listOf("stun:stun.cloudflare.com:3478", "stun:stun.l.google.com:19302").map { PeerConnection.IceServer.builder(it).createIceServer() } + (if (System.currentTimeMillis() - turnAt < 5.8 * 3600 * 1000) turn else emptyList())
}

/**
 * Прямой канал для файлов через интернет (WebRTC DataChannel). Знакомство идёт по зашифрованной связи, поэтому подменить собеседника нельзя;
 * сами файлы через посторонние узлы не проходят. Соответствует pipe.js. События приходят в главный поток.
 */
class Pipe(ctx: Context, private val main: Handler, opener: Boolean, private val sig: (JSONObject) -> Unit, private val onOpen: () -> Unit, private val onEnd: () -> Unit, private val onText: (String) -> Unit) {
    private var dc: DataChannel? = null
    private val early = ArrayList<IceCandidate>()
    private var remoteSet = false
    @Volatile private var closed = false
    private fun ui(f: () -> Unit) = main.post { if (!closed) f() }
    private open class Sdp : SdpObserver {
        override fun onCreateSuccess(d: SessionDescription) {}
        override fun onSetSuccess() {}
        override fun onCreateFailure(e: String?) {}
        override fun onSetFailure(e: String?) {}
    }
    private val pc: PeerConnection = Rtc.factory(ctx).createPeerConnection(PeerConnection.RTCConfiguration(Ice.servers()).apply {
        sdpSemantics = PeerConnection.SdpSemantics.UNIFIED_PLAN; continualGatheringPolicy = PeerConnection.ContinualGatheringPolicy.GATHER_CONTINUALLY
    }, object : PeerConnection.Observer {
        override fun onIceCandidate(c: IceCandidate) { ui { sig(JSONObject().put("t", "pi").put("m", c.sdpMid).put("i", c.sdpMLineIndex).put("s", c.sdp)) } }
        override fun onIceConnectionChange(s: PeerConnection.IceConnectionState) {
            if (s == PeerConnection.IceConnectionState.FAILED) ui { end() }
            else if (s == PeerConnection.IceConnectionState.DISCONNECTED) main.postDelayed({ if (!closed && state == s) end() }, 2500); state = s
        }
        override fun onDataChannel(d: DataChannel) { ui { use(d) } }
        override fun onSignalingChange(s: PeerConnection.SignalingState) {}
        override fun onIceConnectionReceivingChange(b: Boolean) {}
        override fun onIceGatheringChange(s: PeerConnection.IceGatheringState) {}
        override fun onIceCandidatesRemoved(c: Array<out IceCandidate>) {}
        override fun onAddStream(s: MediaStream) {}
        override fun onRemoveStream(s: MediaStream) {}
        override fun onRenegotiationNeeded() {}
    })!!
    @Volatile private var state: PeerConnection.IceConnectionState? = null
    init {
        main.postDelayed({ if (!closed && !open) end() }, 15000)
        if (opener) { use(pc.createDataChannel("f", DataChannel.Init())); pc.createOffer(object : Sdp() { override fun onCreateSuccess(d: SessionDescription) { ui { pc.setLocalDescription(Sdp(), d); sig(JSONObject().put("t", "po").put("s", d.description)) } } }, MediaConstraints()) }
    }
    @Volatile var open = false; private set
    val wasOpen get() = opened
    @Volatile private var opened = false
    private fun use(d: DataChannel) {
        dc = d
        d.registerObserver(object : DataChannel.Observer {
            override fun onBufferedAmountChange(n: Long) {}
            override fun onStateChange() { val s = d.state(); ui { if (s == DataChannel.State.OPEN && !open) { open = true; opened = true; onOpen() } else if (s == DataChannel.State.CLOSED) end() } }
            override fun onMessage(b: DataChannel.Buffer) { if (!b.binary) { val x = ByteArray(b.data.remaining()); b.data.get(x); ui { onText(String(x)) } } }
        })
        if (d.state() == DataChannel.State.OPEN && !open) { open = true; opened = true; onOpen() }
    }
    fun send(s: String) { try { dc?.send(DataChannel.Buffer(ByteBuffer.wrap(s.toByteArray()), false)) } catch (e: Exception) { } }
    private fun ready() { remoteSet = true; early.forEach { pc.addIceCandidate(it) }; early.clear() }
    fun onSignal(m: JSONObject) {
        when (m.getString("t")) {
            "po" -> pc.setRemoteDescription(object : Sdp() { override fun onSetSuccess() { ui { ready(); pc.createAnswer(object : Sdp() { override fun onCreateSuccess(d: SessionDescription) { ui { pc.setLocalDescription(Sdp(), d); sig(JSONObject().put("t", "pa").put("s", d.description)) } } }, MediaConstraints()) } } }, SessionDescription(SessionDescription.Type.OFFER, m.getString("s")))
            "pa" -> pc.setRemoteDescription(object : Sdp() { override fun onSetSuccess() { ui { ready() } } }, SessionDescription(SessionDescription.Type.ANSWER, m.getString("s")))
            "pi" -> { val c = IceCandidate(m.getString("m"), m.getInt("i"), m.getString("s")); if (remoteSet) pc.addIceCandidate(c) else early.add(c) }
        }
    }
    private fun end() { if (closed) return; close(); onEnd() }
    fun close() { if (closed) return; closed = true; open = false; Thread { try { dc?.unregisterObserver(); dc?.close(); pc.close(); pc.dispose() } catch (e: Exception) { } }.start() }
}
