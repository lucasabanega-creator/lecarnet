"""Rebuild the exact typographic social card. Requires Pillow and a serif font."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

root = Path(__file__).resolve().parents[1]
serif_paths = [
    "/System/Library/Fonts/Palatino.ttc",
    "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
]
sans_paths = [
    "/System/Library/Fonts/Helvetica.ttc",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
]
serif = next((p for p in serif_paths if Path(p).is_file()), None)
sans = next((p for p in sans_paths if Path(p).is_file()), None)
if not serif or not sans:
    raise RuntimeError("A serif and sans font are required to build the social card")

canvas = Image.new("RGB", (1200, 630), "#FFFFFF")
draw = ImageDraw.Draw(canvas)
ink, tobacco, hairline = "#1A1816", "#5F5A53", "#CFC7BB"
draw.line((70, 62, 1130, 62), fill=hairline, width=1)
draw.line((70, 533, 1130, 533), fill=hairline, width=1)

def tracked(text, xy, font, tracking, color):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=font, fill=color)
        x += draw.textlength(ch, font=font) + tracking

tracked("CASA BANEGA", (70, 98), ImageFont.truetype(serif, 54), 7, ink)
font = ImageFont.truetype(serif, 49)
draw.text((70, 265), "Una perspectiva sobre la cultura", font=font, fill=ink)
draw.text((70, 333), "y el arte de vivir.", font=font, fill=ink)
tracked("LUCAS BANEGA / BUENOS AIRES", (70, 565),
        ImageFont.truetype(sans, 16), 3, tobacco)
output = root / "public" / "social-card.png"
canvas.save(output, optimize=True)
print(f"Generated {output.name}: 1200×630")
