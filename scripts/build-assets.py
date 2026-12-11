"""
Rebuilds the two generated assets. Run from the repo root:

    pip install fonttools brotli uharfbuzz pillow
    python3 scripts/build-assets.py

* app/fonts/geist-latin.woff2: Geist cut down to the Latin characters and the
  weights the site uses, so the first paint waits for about half the bytes.
* public/brand/footer-name*.svg: "MOHSIN RAZA" as plain outlines, used to mask
  the moving illustration in the footer. Change the name here if it changes.
"""
from io import BytesIO
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

SOURCE = Path("node_modules/geist/dist/fonts/geist-sans/Geist-Variable.ttf")

# Basic Latin, Latin-1, curly quotes and dashes, euro, trade mark, arrows, minus
CHARACTERS = [
    *range(0x20, 0x7F), *range(0xA0, 0x100),
    0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026,
    0x20AC, 0x2122, 0x2190, 0x2191, 0x2192, 0x2193, 0x2212,
]


def web_font() -> None:
    font = instantiateVariableFont(TTFont(SOURCE), {"wght": (400, 800)})
    options = Options()
    options.layout_features += ["tnum"]
    options.name_IDs = ["*"]  # keeps the copyright and licence entries
    subsetter = Subsetter(options)
    subsetter.populate(unicodes=CHARACTERS)
    subsetter.subset(font)
    font.flavor = "woff2"
    out = Path("app/fonts/geist-latin.woff2")
    font.save(out)
    print(out, out.stat().st_size, "bytes")


def outline(lines, view_box, out) -> None:
    """Each line is (text, font size, baseline), stretched to exactly 1000 wide."""
    font = instantiateVariableFont(TTFont(SOURCE), {"wght": 800})
    data = BytesIO()
    font.save(data)
    face = hb.Face(data.getvalue())
    shaper = hb.Font(face)
    glyphs, names, upm = font.getGlyphSet(), font.getGlyphOrder(), face.upem

    paths = []
    for text, size, baseline in lines:
        buffer = hb.Buffer()
        buffer.add_str(text)
        buffer.guess_segment_properties()
        hb.shape(shaper, buffer)
        scale = size / upm
        tracking = -0.04 * size
        placed = list(zip(buffer.glyph_infos, buffer.glyph_positions))
        total = sum(p.x_advance * scale + tracking for _, p in placed)
        stretch = 1000 / total
        pen = SVGPathPen(glyphs, ntos=lambda n: f"{n:.1f}".rstrip("0").rstrip("."))
        x = 0.0
        for info, position in placed:
            matrix = (scale * stretch, 0, 0, -scale, (x + position.x_offset * scale) * stretch, baseline)
            glyphs[names[info.codepoint]].draw(TransformPen(pen, matrix))
            x += position.x_advance * scale + tracking
        paths.append(pen.getCommands())

    Path(out).write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{view_box}" preserveAspectRatio="none">'
        f'<path d="{"".join(paths)}"/></svg>\n'
    )
    print(out, Path(out).stat().st_size, "bytes")


if __name__ == "__main__":
    web_font()
    outline([("MOHSIN RAZA", 148.8, 108)], "0 0 1000 112", "public/brand/footer-name.svg")
    outline([("MOHSIN", 255, 185), ("RAZA", 382, 471)], "0 0 1000 476", "public/brand/footer-name-stacked.svg")
