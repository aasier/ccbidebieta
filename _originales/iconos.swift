// Desde la raíz del proyecto en macOS, ejecutar swift _originales/iconos.swift
import AppKit

func png(_ source: String, size: Int, margin: Int = 0) throws -> Data {
    guard let image = NSImage(contentsOfFile: source),
          let bitmap = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: size, pixelsHigh: size,
                    bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false,
                    colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0),
          let context = NSGraphicsContext(bitmapImageRep: bitmap) else {
        fatalError("No se pudo leer \(source)")
    }
    let frame = NSRect(x: 0, y: 0, width: size, height: size)
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = context
    context.imageInterpolation = .high
    if margin > 0 {
        NSColor.white.setFill()
        frame.fill()
    }
    image.draw(in: frame.insetBy(dx: CGFloat(margin), dy: CGFloat(margin)))
    NSGraphicsContext.restoreGraphicsState()
    guard let data = bitmap.representation(using: .png, properties: [:]) else {
        fatalError("Error al exportar \(source)")
    }
    return data
}

func save(_ data: Data, _ name: String) throws {
    try data.write(to: URL(fileURLWithPath: name), options: .atomic)
}

// El margen mantiene la prenda dentro de las máscaras de los lanzadores.
for size in [192, 512] {
    try save(png("_originales/maillot.png", size: size, margin: size * 9 / 64),
             "android-chrome-\(size)x\(size).png")
}
try save(png("_originales/maillot.png", size: 180, margin: 15), "apple-touch-icon.png")

// Directorio ICO seguido de los PNG de cada tamaño.
let sizes = [16, 32, 48]
var directory = Data([0, 0, 1, 0, UInt8(sizes.count), 0])
var payload = Data()
for size in sizes {
    let image = try png("favicon.svg", size: size)
    if size <= 32 { try save(image, "favicon-\(size)x\(size).png") }
    directory.append(contentsOf: [UInt8(size), UInt8(size), 0, 0, 1, 0, 32, 0])
    for value in [image.count, 6 + 16 * sizes.count + payload.count] {
        withUnsafeBytes(of: UInt32(value).littleEndian) { directory.append(contentsOf: $0) }
    }
    payload.append(image)
}
try save(directory + payload, "favicon.ico")
