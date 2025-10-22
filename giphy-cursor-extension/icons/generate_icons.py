#!/usr/bin/env python3
"""
Generate simple PNG icons for the Chrome extension
"""

import struct
import zlib

def create_png(width, height, color):
    """Create a simple PNG with a gradient and cursor symbol"""

    # Create RGBA image data
    pixels = []
    for y in range(height):
        row = []
        for x in range(width):
            # Create gradient background (purple to blue)
            r = int(102 + (118 - 102) * (x / width))  # 667eea to 764ba2
            g = int(126 + (75 - 126) * (x / width))
            b = int(234 + (162 - 234) * (x / width))
            a = 255

            # Draw a simple cursor arrow shape
            if width >= 32:  # For larger icons, draw a cursor
                # Simplified cursor arrow
                if (x < width * 0.6 and y < height * 0.8):
                    if (x > width * 0.2 and y > height * 0.2):
                        if (abs(x - y) < width * 0.1):
                            r, g, b = 255, 255, 255  # White cursor

            row.extend([r, g, b, a])
        pixels.extend(row)

    # PNG file structure
    def png_chunk(chunk_type, data):
        chunk_data = chunk_type + data
        crc = zlib.crc32(chunk_data) & 0xffffffff
        return struct.pack('>I', len(data)) + chunk_data + struct.pack('>I', crc)

    # PNG signature
    png_signature = b'\x89PNG\r\n\x1a\n'

    # IHDR chunk
    ihdr_data = struct.pack('>IIBBBBB', width, height, 8, 6, 0, 0, 0)
    ihdr_chunk = png_chunk(b'IHDR', ihdr_data)

    # IDAT chunk (compressed pixel data)
    raw_data = b''
    for y in range(height):
        raw_data += b'\x00'  # Filter type
        start = y * width * 4
        end = start + width * 4
        raw_data += bytes(pixels[start:end])

    compressed_data = zlib.compress(raw_data, 9)
    idat_chunk = png_chunk(b'IDAT', compressed_data)

    # IEND chunk
    iend_chunk = png_chunk(b'IEND', b'')

    return png_signature + ihdr_chunk + idat_chunk + iend_chunk

def main():
    """Generate all three icon sizes"""
    sizes = [16, 48, 128]

    for size in sizes:
        filename = f'icon{size}.png'
        png_data = create_png(size, size, (102, 126, 234))

        with open(filename, 'wb') as f:
            f.write(png_data)

        print(f'Created {filename} ({size}x{size})')

if __name__ == '__main__':
    main()
