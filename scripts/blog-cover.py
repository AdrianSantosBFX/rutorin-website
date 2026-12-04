"""Create a 1200 x 630 Rutorin blog cover. Requires Pillow.

Example:
    python scripts/blog-cover.py vtuber-brand-audit "VTuber brand audit" "Free checklist for your channel"
"""

import argparse
import re
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[1]
SIZE = (1200, 630)
TEXT_WIDTH = 575


def wrap_lines(draw, text, font):
    lines = []
    line = ""
    for word in text.split():
        candidate = f"{line} {word}".strip()
        if line and draw.textlength(candidate, font=font) > TEXT_WIDTH:
            lines.append(line)
            line = word
        else:
            line = candidate
    return [*lines, line]


def make_cover(title, subtitle):
    canvas = Image.new("RGB", SIZE, "#0b1e4c")
    draw = ImageDraw.Draw(canvas)

    for row in range(SIZE[1]):
        blend = row / (SIZE[1] - 1)
        color = tuple(round(start + (stop - start) * blend)
                      for start, stop in zip((11, 30, 76), (22, 55, 113)))
        draw.line((0, row, SIZE[0], row), fill=color)

    for inset in (0, 38, 76):
        draw.ellipse((634 + inset, 73 + inset, 1146 - inset, 585 - inset),
                     outline="#3864a4", width=2)
    for x, y in ((718, 133), (1074, 116), (1097, 461), (717, 494)):
        draw.line((x - 9, y, x + 9, y), fill="#83c8ff", width=2)
        draw.line((x, y - 9, x, y + 9), fill="#83c8ff", width=2)

    with Image.open(ROOT / "assets/mascote/ruto.webp") as source:
        mascot = source.convert("RGBA")
        mascot = mascot.crop(mascot.getbbox())
        mascot.thumbnail((465, 355), Image.Resampling.LANCZOS)
    canvas.paste(mascot, (896 - mascot.width // 2, 324 - mascot.height // 2), mascot)

    draw.rounded_rectangle((70, 97, 121, 104), radius=3, fill="#83c8ff")
    draw.text((70, 128), "RUTORIN BLOG", font=ImageFont.load_default(size=25), fill="#addaff")
    for size in range(86, 39, -2):
        font = ImageFont.load_default(size=size)
        lines = wrap_lines(draw, title, font)
        if len(lines) <= 3 and all(draw.textlength(line, font=font) <= TEXT_WIDTH for line in lines):
            break
    else:
        raise ValueError("Shorten the cover title so it fits in three lines.")

    y = 196
    for line in lines:
        draw.text((70, y), line, font=font, fill="#ffffff", stroke_width=1)
        y += size + 3

    caption_font = ImageFont.load_default(size=29)
    caption = wrap_lines(draw, subtitle, caption_font)
    if len(caption) > 2 or any(draw.textlength(line, font=caption_font) > TEXT_WIDTH for line in caption):
        raise ValueError("Shorten the cover subtitle so it fits in two lines.")

    for line in caption:
        draw.text((70, y + 23), line, font=caption_font, fill="#c4dcf8")
        y += 36

    return canvas


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("slug", help="Output filename without the .jpg extension")
    parser.add_argument("title", help="Short headline printed on the cover")
    parser.add_argument("subtitle", help="Short supporting line printed on the cover")
    args = parser.parse_args()

    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", args.slug):
        parser.error("Use lowercase letters, digits, and hyphens in the slug.")
    if not args.title.strip() or not args.subtitle.strip():
        parser.error("The title and subtitle must contain text.")

    try:
        image = make_cover(args.title, args.subtitle)
    except ValueError as error:
        parser.error(str(error))

    output = ROOT / "assets/blog" / f"{args.slug}.jpg"
    image.save(output, format="JPEG", quality=89, optimize=True, progressive=True)
    print(output.relative_to(ROOT))


if __name__ == "__main__":
    main()
