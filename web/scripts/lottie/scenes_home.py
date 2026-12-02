"""The Home hero ground lines. Quiet gold packets travel along three faint routes, like data crossing the yard.
It imports lib.py and does not touch scenes.py. Run it from the repository root:
    python web/scripts/lottie/scenes_home.py"""
import json, os
import lib
from lib import *

OUTDIR = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "public", "lottie"))
os.makedirs(OUTDIR, exist_ok=True)

lib.W, lib.H = 1440, 260
N = 900
X0, X1 = -120, 1560

# Three routes at different depths. Each steps once or twice, like a pipe run or a circuit trace.
# Fields: points, travel frames, packet start frames, opacity of the route, opacity of its packets.
ROUTES = [
    ([(X0, 118), (430, 118), (446, 132), (980, 132), (996, 118), (X1, 118)], 420, (0, 440), 9, 70),
    ([(X0, 160), (300, 160), (316, 174), (1120, 174), (1136, 160), (X1, 160)], 540, (60, 360), 12, 85),
    ([(X0, 206), (640, 206), (656, 192), (1010, 192), (1026, 206), (X1, 206)], 660, (200,), 15, 100),
]


def home():
    c = Comp("home-hero", N)
    for pts, dur, starts, ro, po in ROUTES:
        c.add("route", [poly(pts), st(WHITE, 1, ro)])
        # Small nodes where the route steps.
        for p in pts[1:-1]:
            c.add("node", [el(5), fl(WHITE, ro + 8)], p=p)
        for t0 in starts:
            path = travel(pts, t0, t0 + dur, steps=40)
            # The tail is added first, so the head draws on top of it.
            c.add("tail", [rc(84, 2, 1, (-47, 0)), fl(GOLD, round(po * 0.3))], p=path)
            c.add("packet", [rc(10, 3, 1.5, (0, 0)), fl(GOLD, po)], p=path)
    return c, 330


if __name__ == "__main__":
    comp, still = home()
    out = os.path.join(OUTDIR, "home-hero.json")
    data = comp.json()
    data["_par"] = "xMidYMax slice"  # fill the width and stay anchored to the bottom of the hero
    with open(out, "w", encoding="utf-8") as f:
        json.dump(data, f, separators=(",", ":"))
    print("home-hero", comp.n, "frames", "still", still, os.path.getsize(out), "bytes")
