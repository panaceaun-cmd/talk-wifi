package com.google.android.gms.nearby.connection
class Task { fun addOnFailureListener(f: (Exception) -> Unit): Task = this; fun addOnSuccessListener(f: (Any?) -> Unit): Task = this }
object ConnectionType { const val BALANCED = 0; const val DISRUPTIVE = 1; const val NON_DISRUPTIVE = 2 }
class ConnectionOptions { class Builder { fun setConnectionType(t: Int) = this; fun build() = ConnectionOptions() } }
class Status(val isSuccess: Boolean, val statusCode: Int)
object ConnectionsStatusCodes { const val STATUS_CONNECTION_REJECTED = 8004; const val STATUS_ALREADY_ADVERTISING = 8001; const val STATUS_ALREADY_DISCOVERING = 8002 }
class ConnectionInfo(val endpointName: String, val authenticationDigits: String)
class ConnectionResolution(val status: Status)
class DiscoveredEndpointInfo(val endpointName: String)
class PayloadTransferUpdate(val payloadId: Long = 0, val status: Int = 1) { object Status { const val SUCCESS = 1; const val FAILURE = 2; const val IN_PROGRESS = 3; const val CANCELED = 4 } }
class Payload(private val b: ByteArray) { val id: Long = System.nanoTime(); fun asBytes(): ByteArray? = b; companion object { @JvmStatic fun fromBytes(b: ByteArray) = Payload(b) } }
abstract class ConnectionLifecycleCallback { abstract fun onConnectionInitiated(id: String, info: ConnectionInfo); abstract fun onConnectionResult(id: String, r: ConnectionResolution); abstract fun onDisconnected(id: String); open fun onBandwidthChanged(id: String, b: BandwidthInfo) {} }
class BandwidthInfo(val quality: Int) { object Quality { const val LOW = 1; const val MEDIUM = 2; const val HIGH = 3 } }
abstract class PayloadCallback { abstract fun onPayloadReceived(id: String, p: Payload); abstract fun onPayloadTransferUpdate(id: String, u: PayloadTransferUpdate) }
abstract class EndpointDiscoveryCallback { abstract fun onEndpointFound(id: String, info: DiscoveredEndpointInfo); abstract fun onEndpointLost(id: String) }
class Strategy { companion object { @JvmField val P2P_CLUSTER = Strategy() } }
class AdvertisingOptions { class Builder { fun setStrategy(s: Strategy) = this; fun setConnectionType(t: Int) = this; fun build() = AdvertisingOptions() } }
class DiscoveryOptions { class Builder { fun setStrategy(s: Strategy) = this; fun build() = DiscoveryOptions() } }
class ConnectionsClient {
  fun startAdvertising(n: String, s: String, c: ConnectionLifecycleCallback, o: AdvertisingOptions) = Task()
  fun startDiscovery(s: String, c: EndpointDiscoveryCallback, o: DiscoveryOptions) = Task()
  fun requestConnection(n: String, id: String, c: ConnectionLifecycleCallback, o: ConnectionOptions) = Task()
  fun acceptConnection(id: String, c: PayloadCallback) = Task()
  fun rejectConnection(id: String) = Task()
  fun disconnectFromEndpoint(id: String) {}
  fun stopAdvertising() {}
  fun stopDiscovery() {}
  fun stopAllEndpoints() {}
  fun sendPayload(id: String, p: Payload) = Task()
}
