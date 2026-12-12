// Exact colour of pixels in a PNG screenshot: swift sample-pixels.swift <png> <x> <y> [<x> <y> ...]
// Coordinates are image pixels (a Retina capture is 2 x the size in points). Output: x y #RRGGBB alpha.
import AppKit
let a = CommandLine.arguments
guard a.count >= 4, let data = FileManager.default.contents(atPath: a[1]), let rep = NSBitmapImageRep(data: data) else {
    FileHandle.standardError.write("usage: sample-pixels.swift <png> <x> <y> [<x> <y> ...]\n".data(using: .utf8)!); exit(1)
}
print("image \(rep.pixelsWide)x\(rep.pixelsHigh)")
var i = 2
while i + 1 < a.count {
    if let x = Int(a[i]), let y = Int(a[i + 1]), x >= 0, y >= 0, x < rep.pixelsWide, y < rep.pixelsHigh,
       let c = rep.colorAt(x: x, y: y)?.usingColorSpace(.sRGB) {
        let h = { (v: CGFloat) in String(format: "%02X", Int((v * 255).rounded())) }
        print("\(x) \(y) #\(h(c.redComponent))\(h(c.greenComponent))\(h(c.blueComponent)) alpha \(String(format: "%.2f", c.alphaComponent))")
    } else { print("\(a[i]) \(a[i + 1]) outside image") }
    i += 2
}
