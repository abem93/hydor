// Read console readiness only; never request permissions or capture the screen.
import Foundation
import CoreGraphics
var result: [String: Any] = ["sessionAvailable": false, "readOnly": true]
if let state = CGSessionCopyCurrentDictionary() as? [String: Any] {
 result["sessionAvailable"] = true
 result["onConsole"] = (state["kCGSSessionOnConsoleKey"] as? Bool) ?? false
 result["loginDone"] = (state["kCGSessionLoginDoneKey"] as? Bool) ?? false
 result["lockFlagPresent"] = state["CGSSessionScreenIsLocked"] != nil
 result["locked"] = (state["CGSSessionScreenIsLocked"] as? Bool) ?? false
}
let display = CGMainDisplayID()
if display != 0 { result["mainDisplayAsleep"] = CGDisplayIsAsleep(display) != 0 } else { result["mainDisplayAsleep"] = NSNull() }
let data = try JSONSerialization.data(withJSONObject: result, options: [.sortedKeys])
print(String(data: data, encoding: .utf8)!)
