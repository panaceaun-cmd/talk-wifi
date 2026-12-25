package com.talkwifi
import org.webrtc.*
object BuildConfig { const val UPDATE_REPO = ""; const val VERSION_NAME = "0" }
object Rtc { fun factory(c: android.content.Context) = PeerConnectionFactory() }
class LocalMedia(c: android.content.Context, v: Boolean) { val audio = AudioTrack(); var video: VideoTrack? = if (v) VideoTrack() else null; fun startVideo(): Boolean { video = VideoTrack(); return true }; fun stopVideo() { video = null }; fun mute(b: Boolean) {}; fun switchCamera() {}; fun camFps(s: Double) {}; fun close() {} }

class ScreenShare(c: android.content.Context, d: android.content.Intent, private val onStop: () -> Unit) { val track = VideoTrack(); val sound = true; fun turn() {}; fun stop() {} }

object ScreenSound { var on = true; var micOff = false }
