# Needs: pip install playwright pillow (dev only, not a project dependency).
# Renders the seamless strip that fills the giant footer name: glossy shapes on teal,
# the same family as the picture behind "Let's build websites that work.".
# Shapes are drawn three times (x - W, x, x + W) so the right edge continues into the left one.
from playwright.sync_api import sync_playwright
from PIL import Image
import io, sys

W, H = 2400, 400
OUT = sys.argv[1] if len(sys.argv) > 1 else "public/footer-fill.webp"  # run from the project root
SHADOW = "box-shadow:0 22px 26px -12px #00322ccc"
def ball(x, y, d, light, mid, dark):
    return f'<div style="position:absolute;left:{x}px;top:{y}px;width:{d}px;height:{d}px;border-radius:50%;background:radial-gradient(circle at 32% 28%,{light} 0%,{mid} 48%,{dark} 100%);{SHADOW}"></div>'
def tube(x, y, w, h, turn, light, mid, dark):
    bands = f'<i style="position:absolute;right:{h*.55:.0f}px;top:0;bottom:0;width:{h*.2:.0f}px;background:#00000030"></i><i style="position:absolute;right:{h*.98:.0f}px;top:0;bottom:0;width:{h*.07:.0f}px;background:{light}b3"></i>'
    return f'<div style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:{h}px;rotate:{turn}deg;overflow:hidden;border-radius:{h//2}px;background:linear-gradient(180deg,{mid} 0%,{light} 26%,{mid} 46%,{dark} 100%);{SHADOW}">{bands}</div>'
def ring(x, y, d, t, light, mid, dark):
    mask = f"radial-gradient(circle,transparent {d/2-t:.0f}px,#000 {d/2-t+1:.0f}px)"
    return f'<div style="position:absolute;left:{x}px;top:{y}px;width:{d}px;height:{d}px;filter:drop-shadow(0 18px 12px #00322c99)"><div style="width:100%;height:100%;border-radius:50%;background:conic-gradient(from 210deg,{mid},{light},{mid},{dark},{mid});-webkit-mask:{mask}"></div></div>'
def block(x, y, s, turn, light, mid, dark):
    return f'<div style="position:absolute;left:{x}px;top:{y}px;width:{s}px;height:{s}px;rotate:{turn}deg;border-radius:{s*.24:.0f}px;background:linear-gradient(145deg,{light} 0%,{mid} 45%,{dark} 100%);box-shadow:inset 0 4px 0 {light},inset 0 -9px 0 #00000026,0 22px 26px -12px #00322ccc"></div>'

GOLD = ("#ffe9a3", "#f2b630", "#8a5a06")
PINK = ("#ffb3d1", "#ff4f9a", "#a3125a")
PURPLE = ("#b6a4ff", "#6b4cff", "#2a158c")
BLUE = ("#9dbbff", "#2f6bff", "#0b2b8c")
ORANGE = ("#ffb892", "#ff5a1f", "#8f2800")
FOREST = ("#6fe0b0", "#128a62", "#033a28")
CORAL = ("#ffc4b0", "#ff6b57", "#9a1f12")

# (function, args) - x positions are in the strip; every shape is also drawn one strip to the left and right
SHAPES = [
    (ring, (20, 60, 280, 78, BLUE)),
    (ball, (330, 40, 120, *GOLD)),
    (tube, (330, 230, 400, 118, -14, *PINK)),
    (block, (560, 30, 170, 16, *PURPLE)),
    (ball, (620, 190, 70, *ORANGE)),
    (tube, (780, 60, 430, 124, 18, *FOREST)),
    (ring, (1000, 170, 250, 70, *ORANGE)),
    (ball, (790, 270, 110, *BLUE)),
    (block, (1280, 40, 160, -18, *GOLD)),
    (tube, (1280, 250, 420, 116, 12, *PURPLE)),
    (ball, (1500, 60, 150, *PINK)),
    (ring, (1680, 100, 270, 76, *PINK)),
    (block, (1990, 190, 170, 20, *BLUE)),
    (ball, (1830, 280, 90, *GOLD)),
    (tube, (1960, 20, 380, 112, -10, *CORAL)),
    (ball, (2190, 250, 130, *FOREST)),
]
items = []
for fn, args in SHAPES:
    for shift in (-W, 0, W):
        a = []
        for v in args:
            a.extend(v) if isinstance(v, tuple) else a.append(v)
        a[0] += shift
        items.append(fn(*a))
page = f'<body style="margin:0"><div style="position:relative;width:{W}px;height:{H}px;overflow:hidden;background:linear-gradient(90deg,#0fb7a8,#07998c 50%,#0fb7a8)">{"".join(items)}</div>'
with sync_playwright() as p:
    b = p.chromium.launch(args=["--no-proxy-server"])
    pg = b.new_page(viewport={"width": W, "height": H}, device_scale_factor=1)
    pg.set_content(page); pg.wait_for_timeout(500)
    png = pg.screenshot()
    b.close()
im = Image.open(io.BytesIO(png)).convert("RGB")
im.save(OUT, quality=84) if OUT.endswith(".webp") else im.save(OUT)
print("saved", OUT, im.size)
