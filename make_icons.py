"""Rysuje ikony apki: python make_icons.py"""
from PIL import Image, ImageDraw
BG, INK, CREAM, RED, GREEN = '#f7c42e', '#17130c', '#f3e3b8', '#c9202c', '#0b7a4b'

def icon(size, scale, path):
    n = 2048
    im = Image.new('RGB', (n, n), BG)
    d = ImageDraw.Draw(im)
    R = n / 2 * scale
    box = lambda r: [n/2 - R*r, n/2 - R*r, n/2 + R*r, n/2 + R*r]
    d.ellipse(box(1), fill=INK)
    for r, a, b in [(.88, RED, GREEN), (.72, INK, CREAM)]:
        for i in range(12):
            d.pieslice(box(r), i*30 - 105, i*30 - 75, fill=b if i % 2 else a)
    d.ellipse(box(.34), fill=GREEN)
    d.ellipse(box(.19), fill=RED)
    im.resize((size, size), Image.LANCZOS).save(path, optimize=True)

icon(192, .9, 'icons/icon-192.png')
icon(512, .9, 'icons/icon-512.png')
icon(180, .86, 'icons/apple-180.png')
icon(512, .72, 'icons/maskable-512.png')
