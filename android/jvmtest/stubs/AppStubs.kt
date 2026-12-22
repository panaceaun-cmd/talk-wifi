package com.talkwifi
import org.webrtc.*
object BuildConfig { const val UPDATE_REPO = ""; const val VERSION_NAME = "0" }
object Rtc { fun factory(c: android.content.Context) = PeerConnectionFactory() }
class LocalMedia(c: android.content.Context, v: Boolean) { val audio = AudioTrack(); var video: VideoTrack? = null; fun mute(b: Boolean) {}; fun switchCamera() {}; fun close() {} }
