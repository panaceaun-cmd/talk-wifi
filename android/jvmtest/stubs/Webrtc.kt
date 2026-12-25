package org.webrtc
open class MediaStreamTrack { enum class MediaType { MEDIA_TYPE_AUDIO, MEDIA_TYPE_VIDEO }; fun setEnabled(b: Boolean) = true; fun dispose() {} }
class AudioTrack : MediaStreamTrack()
class VideoTrack : MediaStreamTrack()
class MediaStream
class RtpReceiver { fun track(): MediaStreamTrack? = null }
class RTCStats { val type = ""; val members: Map<String, Any> = HashMap() }
class RTCStatsReport { val statsMap: Map<String, RTCStats> = HashMap() }
fun interface RTCStatsCollectorCallback { fun onStatsDelivered(r: RTCStatsReport) }
class RtpParameters { enum class DegradationPreference { MAINTAIN_FRAMERATE, MAINTAIN_RESOLUTION }; @JvmField var degradationPreference: DegradationPreference? = null; class Encoding { @JvmField var scaleResolutionDownBy: Double? = null; @JvmField var maxBitrateBps: Int? = null; @JvmField var maxFramerate: Int? = null }; @JvmField val encodings: List<Encoding> = ArrayList() }
class RtpSender { fun track(): MediaStreamTrack? = null; val parameters = RtpParameters(); fun setParameters(p: RtpParameters) = true; fun setTrack(t: MediaStreamTrack?, own: Boolean) = true }
class RtpTransceiver { enum class RtpTransceiverDirection { SEND_RECV, SEND_ONLY, RECV_ONLY, INACTIVE }; class RtpTransceiverInit(d: RtpTransceiverDirection); val receiver = RtpReceiver(); val sender = RtpSender(); val mediaType = MediaStreamTrack.MediaType.MEDIA_TYPE_AUDIO; val currentDirection: RtpTransceiverDirection? = null; fun setDirection(d: RtpTransceiverDirection) = true }
class IceCandidate(@JvmField val sdpMid: String, @JvmField val sdpMLineIndex: Int, @JvmField val sdp: String)
class SessionDescription(@JvmField val type: Type, @JvmField val description: String) { enum class Type { OFFER, ANSWER } }
interface SdpObserver { fun onCreateSuccess(d: SessionDescription); fun onSetSuccess(); fun onCreateFailure(e: String?); fun onSetFailure(e: String?) }
class MediaConstraints { @JvmField val mandatory = ArrayList<KeyValuePair>(); class KeyValuePair(a: String, b: String) }
/** Имитация прямого канала: обычное соединение внутри машины. «Описание» — это «FAKE порт». -Dtw.nodirect=1 — сети не пускают напрямую. */
class DataChannel { enum class State { CONNECTING, OPEN, CLOSING, CLOSED }; class Init { @JvmField var ordered = true; @JvmField var maxRetransmits = -1 }; class Buffer(@JvmField val data: java.nio.ByteBuffer, @JvmField val binary: Boolean); interface Observer { fun onBufferedAmountChange(n: Long); fun onStateChange(); fun onMessage(b: Buffer) }
  @Volatile private var o: Observer? = null; @Volatile private var st = State.CONNECTING; private var sk: java.net.Socket? = null; private val out = java.util.concurrent.Executors.newSingleThreadExecutor { r -> Thread(r).apply { isDaemon = true } }
  fun registerObserver(x: Observer) { o = x }; fun unregisterObserver() { o = null }; fun state() = st
  fun send(b: Buffer): Boolean { val x = ByteArray(b.data.remaining()); b.data.get(x); out.execute { try { sk!!.getOutputStream().apply { write(x); write(10) } } catch (e: Exception) { } }; return true }
  fun close() { st = State.CLOSED; try { sk?.close() } catch (e: Exception) { } }
  fun run(s: java.net.Socket) { sk = s; st = State.OPEN; o?.onStateChange(); Thread { try { val r = s.getInputStream().bufferedReader(); while (true) { val l = r.readLine() ?: break; while (o == null && st == State.OPEN) Thread.sleep(5); o?.onMessage(Buffer(java.nio.ByteBuffer.wrap(l.toByteArray()), false)) } } catch (e: Exception) { }; st = State.CLOSED; o?.onStateChange() }.apply { isDaemon = true }.start() } }
class PeerConnection {
  enum class SdpSemantics { UNIFIED_PLAN }
  enum class ContinualGatheringPolicy { GATHER_CONTINUALLY }
  enum class IceConnectionState { CONNECTED, COMPLETED, FAILED, DISCONNECTED }
  enum class SignalingState; enum class IceGatheringState
  class IceServer { class B { fun setUsername(u: String) = this; fun setPassword(u: String) = this; fun createIceServer() = IceServer() }; companion object { @JvmStatic fun builder(u: String) = B(); @JvmStatic fun builder(u: List<String>) = B() } }
  class RTCConfiguration(l: List<IceServer>) { @JvmField var sdpSemantics = SdpSemantics.UNIFIED_PLAN; @JvmField var continualGatheringPolicy = ContinualGatheringPolicy.GATHER_CONTINUALLY }
  interface Observer { fun onIceCandidate(c: IceCandidate); fun onIceConnectionChange(s: IceConnectionState); fun onTrack(t: RtpTransceiver) {}; fun onAddTrack(r: RtpReceiver, s: Array<out MediaStream>) {}; fun onSignalingChange(s: SignalingState); fun onIceConnectionReceivingChange(b: Boolean); fun onIceGatheringChange(s: IceGatheringState); fun onIceCandidatesRemoved(c: Array<out IceCandidate>); fun onAddStream(s: MediaStream); fun onRemoveStream(s: MediaStream); fun onDataChannel(d: DataChannel); fun onRenegotiationNeeded() }
  val transceivers: List<RtpTransceiver> = ArrayList(); val senders: List<RtpSender> = ArrayList()
  fun addTransceiver(t: MediaStreamTrack.MediaType, i: RtpTransceiver.RtpTransceiverInit) = RtpTransceiver()
  var obs: Observer? = null; private var srv: java.net.ServerSocket? = null; private var port = 0; private var ch: DataChannel? = null
  fun createDataChannel(n: String, i: DataChannel.Init): DataChannel { val d = DataChannel(); ch = d; val s = java.net.ServerSocket(0, 1, java.net.InetAddress.getByName("127.0.0.1")); srv = s; Thread { try { d.run(s.accept()) } catch (e: Exception) { } }.apply { isDaemon = true }.start(); return d }
  fun setConfiguration(c: RTCConfiguration) = true
  fun addTrack(t: MediaStreamTrack, l: List<String>) {}
  fun createOffer(o: SdpObserver, c: MediaConstraints) { srv?.let { o.onCreateSuccess(SessionDescription(SessionDescription.Type.OFFER, "FAKE ${it.localPort}")) } }
  fun createAnswer(o: SdpObserver, c: MediaConstraints) { if (port > 0) o.onCreateSuccess(SessionDescription(SessionDescription.Type.ANSWER, "FAKE 0")) }
  fun setLocalDescription(o: SdpObserver, d: SessionDescription) { if (port > 0 && System.getProperty("tw.nodirect") == null) { val p = port; port = 0; Thread { try { val s = java.net.Socket("127.0.0.1", p); val c = DataChannel(); ch = c; c.run(s); obs?.onDataChannel(c) } catch (e: Exception) { } }.start() } }
  fun setRemoteDescription(o: SdpObserver, d: SessionDescription) { if (d.description.startsWith("FAKE ")) { port = d.description.substring(5).trim().toInt(); o.onSetSuccess() } }
  fun addIceCandidate(c: IceCandidate) = true
  fun close() { ch?.close(); try { srv?.close() } catch (e: Exception) { } }
  fun getStats(c: RTCStatsCollectorCallback) {}
  fun setBitrate(a: Int?, b: Int?, c: Int?) = true
  fun dispose() {}
}
class PeerConnectionFactory { fun createPeerConnection(c: PeerConnection.RTCConfiguration, o: PeerConnection.Observer): PeerConnection? = PeerConnection().also { it.obs = o } }

object ColorDrawer { @JvmField var sat = 1f; @JvmField var bri = 1f; @JvmField var con = 1f }

