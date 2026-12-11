"""
Rebuilds the two generated assets. Run from the repo root:

    pip install fonttools brotli uharfbuzz pillow
    python3 scripts/build-assets.py

* app/fonts/geist-latin.woff2: Geist cut down to the Latin characters and the
  weights the site uses, so the first paint waits for about half the bytes.
* public/brand/footer-name*.svg: "Mohsin Raza" as plain outlines, used to mask
  the moving illustration in the footer. Change the name here if it changes.
* public/brand/logo.svg and logo-light.svg: the logo as one standalone file.
"""
from io import BytesIO
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.boundsPen import BoundsPen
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


# Letter shapes and spacing measured from the reference footer name (Laiba Babar):
# weight 800, tracking -0.052 em, letters about 15 % narrower than Geist's own.
# Fitted to the edges of every letter group in the reference, off by 2 px at most.
NAME_TRACKING = -0.052
NAME_SQUEEZE = 0.85


class Face:
    """One weight of Geist, shaped with HarfBuzz and drawn glyph by glyph."""

    def __init__(self, weight: int) -> None:
        self.font = instantiateVariableFont(TTFont(SOURCE), {"wght": weight})
        data = BytesIO()
        self.font.save(data)
        self.face = hb.Face(data.getvalue())
        self.shaper = hb.Font(self.face)
        self.glyphs = self.font.getGlyphSet()
        self.names = self.font.getGlyphOrder()
        self.upm = self.face.upem

    def run(self, text: str, tracking: float):
        """Glyph names and x positions in font units, plus the ink box of the whole run."""
        buffer = hb.Buffer()
        buffer.add_str(text)
        buffer.guess_segment_properties()
        hb.shape(self.shaper, buffer)
        placed, x = [], 0.0
        left = right = top = bottom = None
        for info, position in zip(buffer.glyph_infos, buffer.glyph_positions):
            name = self.names[info.codepoint]
            gx = x + position.x_offset
            placed.append((name, gx))
            pen = BoundsPen(self.glyphs)
            self.glyphs[name].draw(pen)
            if pen.bounds:
                x0, y0, x1, y1 = pen.bounds
                left = gx + x0 if left is None else min(left, gx + x0)
                right = gx + x1 if right is None else max(right, gx + x1)
                top = y1 if top is None else max(top, y1)
                bottom = y0 if bottom is None else min(bottom, y0)
            x += position.x_advance + tracking * self.upm
        return placed, (left, right, top, bottom)

    def path(self, placed, matrix_for) -> str:
        pen = SVGPathPen(self.glyphs, ntos=lambda n: f"{n:.1f}".rstrip("0").rstrip("."))
        for name, gx in placed:
            self.glyphs[name].draw(TransformPen(pen, matrix_for(gx)))
        return pen.getCommands()


def outline(lines, gap, out) -> None:
    """
    "lines" are stacked top to bottom, each scaled evenly to exactly 1000 wide, so
    nothing is stretched. The picture's height follows from the letters; the
    numbers to copy into BigName.tsx and big-name.module.css are printed.
    """
    face = Face(800)
    pad = 2.0
    cursor = pad
    paths, boxes = [], []
    for text in lines:
        placed, (left, right, top, bottom) = face.run(text, NAME_TRACKING)
        k = 1000 / ((right - left) * NAME_SQUEEZE)
        baseline = cursor + top * k
        paths.append(face.path(placed, lambda gx, k=k, left=left, baseline=baseline: (
            NAME_SQUEEZE * k, 0, 0, -k, (gx - left) * NAME_SQUEEZE * k, baseline)))
        boxes.append((round(cursor, 1), round(baseline - bottom * k, 1)))
        cursor = baseline - bottom * k + gap
    height = round(cursor - gap + pad, 1)
    Path(out).write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 {height:g}" preserveAspectRatio="none">'
        f'<path d="{"".join(paths)}"/></svg>\n'
    )
    print(out, Path(out).stat().st_size, "bytes; height", height, "lines (top, bottom):", boxes)


# Geometry shared with components/brand/paths.ts
TILE = "M12 0H34L48 14V36A12 12 0 0 1 36 48H12A12 12 0 0 1 0 36V12A12 12 0 0 1 12 0Z"
MONOGRAM = (
    "M9.8 14H14.9L18 18.4L21.1 14H26.2V34H21.8V20.6L18 26L14.2 20.6V34H9.8ZM25.8 14H31A7 7 0 0 1 31 28H25.8V23.6H31"
    "A2.6 2.6 0 0 0 31 18.4H25.8Z"
)
LEG = "M28.2 28H33.6L38.2 34H32.8Z"
TAGLINE = "Full-stack developer & AI developer"


def logo_files() -> None:
    """public/brand/logo.svg and logo-light.svg: monogram, name and the line under it, as outlines."""
    name, sub = Face(700), Face(500)

    def line(face, text, size, tracking, x, baseline):
        placed, (left, right, _, _) = face.run(text, tracking)
        scale = size / face.upm
        d = face.path(placed, lambda gx: (scale, 0, 0, -scale, x + (gx - left) * scale, baseline))
        return d, x + (right - left) * scale

    name_d, name_end = line(name, "Mohsin Raza", 22.7, -0.035, 61, 24)
    sub_d, sub_end = line(sub, TAGLINE, 13.2, 0, 61, 41)
    width = round(max(name_end, sub_end) + 2)
    for file, tile, mono, ink, mute in (
        ("logo.svg", "#0b0b0b", "#ffffff", "#0b0b0b", "#595957"),
        ("logo-light.svg", "#ffffff", "#0b0b0b", "#ffffff", "#9c9b97"),
    ):
        Path("public/brand", file).write_text(
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} 48" width="{width * 2}" height="96" '
            f'role="img" aria-label="Mohsin Raza, full-stack developer and AI developer">'
            f'<path d="{TILE}" fill="{tile}"/><g><path d="{MONOGRAM}" fill="{mono}"/><path d="{LEG}" fill="#2f6bff"/></g>'
            f'<path d="{name_d}" fill="{ink}"/><path d="{sub_d}" fill="{mute}"/></svg>\n'
        )
        print("public/brand/" + file, "viewBox 0 0", width, 48)


if __name__ == "__main__":
    web_font()
    outline(["Mohsin Raza"], 0, "public/brand/footer-name.svg")
    outline(["Mohsin", "Raza"], 28, "public/brand/footer-name-stacked.svg")
    logo_files()
