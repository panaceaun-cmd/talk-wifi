package org.webrtc
open class MediaStreamTrack { enum class MediaType { MEDIA_TYPE_AUDIO, MEDIA_TYPE_VIDEO }; fun setEnabled(b: Boolean) = true; fun dispose() {} }
class AudioTrack : MediaStreamTrack()
class VideoTrack : MediaStreamTrack()
class MediaStream
class RtpReceiver { fun track(): MediaStreamTrack? = null }
class RTCStats { val type = ""; val members: Map<String, Any> = HashMap() }
class RTCStatsReport { val statsMap: Map<String, RTCStats> = HashMap() }
fun interface RTCStatsCollectorCallback { fun onStatsDelivered(r: RTCStatsReport) }
class RtpParameters { enum class DegradationPreference { MAINTAIN_FRAMERATE }; @JvmField var degradationPreference: DegradationPreference? = null; class Encoding { @JvmField var scaleResolutionDownBy: Double? = null; @JvmField var maxBitrateBps: Int? = null; @JvmField var maxFramerate: Int? = null }; @JvmField val encodings: List<Encoding> = ArrayList() }
class RtpSender { val parameters = RtpParameters(); fun setParameters(p: RtpParameters) = true; fun setTrack(t: MediaStreamTrack?, own: Boolean) = true }
class RtpTransceiver { enum class RtpTransceiverDirection { SEND_RECV, SEND_ONLY, RECV_ONLY, INACTIVE }; class RtpTransceiverInit(d: RtpTransceiverDirection); val receiver = RtpReceiver(); val sender = RtpSender(); val mediaType = MediaStreamTrack.MediaType.MEDIA_TYPE_AUDIO; val currentDirection: RtpTransceiverDirection? = null; fun setDirection(d: RtpTransceiverDirection) = true }
class IceCandidate(@JvmField val sdpMid: String, @JvmField val sdpMLineIndex: Int, @JvmField val sdp: String)
class SessionDescription(@JvmField val type: Type, @JvmField val description: String) { enum class Type { OFFER, ANSWER } }
interface SdpObserver { fun onCreateSuccess(d: SessionDescription); fun onSetSuccess(); fun onCreateFailure(e: String?); fun onSetFailure(e: String?) }
class MediaConstraints { @JvmField val mandatory = ArrayList<KeyValuePair>(); class KeyValuePair(a: String, b: String) }
class DataChannel { enum class State { CONNECTING, OPEN, CLOSING, CLOSED }; class Init; class Buffer(@JvmField val data: java.nio.ByteBuffer, @JvmField val binary: Boolean); interface Observer { fun onBufferedAmountChange(n: Long); fun onStateChange(); fun onMessage(b: Buffer) }; fun registerObserver(o: Observer) {}; fun unregisterObserver() {}; fun state() = State.CONNECTING; fun send(b: Buffer) = true; fun close() {} }
class PeerConnection {
  enum class SdpSemantics { UNIFIED_PLAN }
  enum class ContinualGatheringPolicy { GATHER_CONTINUALLY }
  enum class IceConnectionState { CONNECTED, COMPLETED, FAILED, DISCONNECTED }
  enum class SignalingState; enum class IceGatheringState
  class IceServer { class B { fun setUsername(u: String) = this; fun setPassword(u: String) = this; fun createIceServer() = IceServer() }; companion object { @JvmStatic fun builder(u: String) = B(); @JvmStatic fun builder(u: List<String>) = B() } }
  class RTCConfiguration(l: List<IceServer>) { @JvmField var sdpSemantics = SdpSemantics.UNIFIED_PLAN; @JvmField var continualGatheringPolicy = ContinualGatheringPolicy.GATHER_CONTINUALLY }
  interface Observer { fun onIceCandidate(c: IceCandidate); fun onIceConnectionChange(s: IceConnectionState); fun onTrack(t: RtpTransceiver) {}; fun onAddTrack(r: RtpReceiver, s: Array<out MediaStream>) {}; fun onSignalingChange(s: SignalingState); fun onIceConnectionReceivingChange(b: Boolean); fun onIceGatheringChange(s: IceGatheringState); fun onIceCandidatesRemoved(c: Array<out IceCandidate>); fun onAddStream(s: MediaStream); fun onRemoveStream(s: MediaStream); fun onDataChannel(d: DataChannel); fun onRenegotiationNeeded() }
  val transceivers: List<RtpTransceiver> = ArrayList()
  fun addTransceiver(t: MediaStreamTrack.MediaType, i: RtpTransceiver.RtpTransceiverInit) = RtpTransceiver()
  fun createDataChannel(n: String, i: DataChannel.Init) = DataChannel()
  fun setConfiguration(c: RTCConfiguration) = true
  fun addTrack(t: MediaStreamTrack, l: List<String>) {}
  fun createOffer(o: SdpObserver, c: MediaConstraints) {}
  fun createAnswer(o: SdpObserver, c: MediaConstraints) {}
  fun setLocalDescription(o: SdpObserver, d: SessionDescription) {}
  fun setRemoteDescription(o: SdpObserver, d: SessionDescription) {}
  fun addIceCandidate(c: IceCandidate) = true
  fun close() {}
  fun getStats(c: RTCStatsCollectorCallback) {}
  fun setBitrate(a: Int?, b: Int?, c: Int?) = true
  fun dispose() {}
}
class PeerConnectionFactory { fun createPeerConnection(c: PeerConnection.RTCConfiguration, o: PeerConnection.Observer): PeerConnection? = PeerConnection() }
