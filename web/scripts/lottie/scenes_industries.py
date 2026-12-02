"""The Industries hero illustration: one flat, text-free value chain diagram.
It draws three lanes that match the three industry sections on the page. Each lane runs
from left to right and ends on one shared panel, which stands for the SAP system that accounts for the work.
Nothing in it carries a number, a name or a claim that the page copy does not make.
Run from the repository root with Python 3 (standard library only):

    python web/scripts/lottie/scenes_industries.py
"""
import os
from lib import *

OUTDIR = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "public", "lottie"))
os.makedirs(OUTDIR, exist_ok=True)

N = 330
STILL = 270            # every stage, link and landing is shown and the fade out has not begun
YS = [60, 150, 240]    # lane centres
CORE_X = 462           # the shared panel
PORT_X = CORE_X - 50   # where each lane lands on the panel
HALF = 28              # half the width of a stage tile


def box(w, h, r, fo=None, so=None, sw=1.5, sc=WHITE, fc=WHITE, dash=None, p=(0, 0)):
    items = [rc(w, h, r, p)]
    if so is not None:
        items.append(st(sc, sw, so, dash))
    if fo is not None:
        items.append(fl(fc, fo))
    return items


def line(pts, w=2, o=85, c=WHITE):
    return [poly(pts), st(c, w, o)]


# ---------------------------------------------------------------- glyphs, each drawn about its own centre
def g_tank():
    return [box(38, 26, 12, so=85, sw=2), [rc(26, 12, 4, (0, 5)), fl(GOLD, 70)]]


def g_tanker():
    return [box(46, 22, 11, so=85, sw=2, p=(-6, -4)), box(16, 16, 3, so=85, sw=2, p=(27, -1)),
            line([(-20, -4), (8, -4)], 2, 100, GOLD),
            [el(9, 9, (-17, 11)), fl(WHITE, 85)], [el(9, 9, (5, 11)), fl(WHITE, 85)], [el(9, 9, (27, 11)), fl(WHITE, 85)]]


def g_pump():
    return [box(30, 54, 5, so=85, sw=2, p=(-6, 2)), [rc(18, 12, 2, (-6, -12)), fl(GOLD, 60)],
            line([(-26, 29), (14, 29)]), line([(9, -6), (20, -6), (24, 0), (24, 16)]),
            [rc(6, 5, 1, (24, 19)), fl(WHITE, 85)]]


def g_bank():
    return [line([(-18, 15), (18, 15)]), line([(-10, -3), (-10, 11)]), line([(0, -3), (0, 11)]), line([(10, -3), (10, 11)]),
            [poly([(-18, -5), (0, -17), (18, -5)], True), st(WHITE, 2, 85), fl(GOLD, 60)]]


def g_asset():
    """A tagged asset, drawn as a code mark."""
    return [[rc(4, 4, 1, (10, 10)), fl(GOLD)], box(11, 11, 2, so=85, sw=2, p=(-9, -9)),
            box(11, 11, 2, so=85, sw=2, p=(9, -9)), box(11, 11, 2, so=85, sw=2, p=(-9, 9)),
            [rc(4, 4, 1, (-9, -9)), fl(WHITE, 85)], [rc(4, 4, 1, (9, -9)), fl(WHITE, 85)], [rc(4, 4, 1, (-9, 9)), fl(WHITE, 85)]]


def g_fuel():
    drop = [(0, -17), (9, -3), (11, 5), (7, 12), (0, 15), (-7, 12), (-11, 5), (-9, -3)]
    return [[poly(drop, True), st(WHITE, 2, 85), fl(GOLD, 60)]]


def g_cog():
    return [[el(10), st(WHITE, 2, 85)], [el(22), st(WHITE, 5, 85, dash=(4, 3.6))]]


def g_pack():
    return [line([(-15, -4), (15, -4)]), line([(0, -12), (0, -4)], 2, 100, GOLD), box(30, 24, 3, so=85, sw=2)]


def g_truck():
    return [box(34, 22, 3, so=85, sw=2, p=(-8, -3)), box(14, 14, 3, so=85, sw=2, p=(16, 1)),
            [el(8, 8, (-16, 11)), fl(WHITE, 85)], [el(8, 8, (4, 11)), fl(WHITE, 85)], [el(8, 8, (17, 11)), fl(WHITE, 85)],
            line([(-22, -3), (6, -3)], 2, 100, GOLD)]


def g_shelf():
    return [line([(-18, 3), (18, 3)]), line([(-18, 17), (18, 17)]), line([(-18, -13), (-18, 17)]), line([(18, -13), (18, 17)]),
            [rc(8, 10, 2, (-8, -3)), fl(WHITE, 70)], [rc(8, 10, 2, (4, -3)), fl(GOLD, 70)],
            [rc(8, 10, 2, (-4, 12)), fl(GOLD, 70)], [rc(8, 10, 2, (8, 12)), fl(WHITE, 70)]]


# Fuel runs from tank to bank. Mining and FMCG each run through three stages.
LANES = [
    {"xs": [46, 126, 206, 286], "icons": [(g_tank, 100), (g_tanker, 72), (g_pump, 72), (g_bank, 100)], "t0": 20},
    {"xs": [46, 166, 286], "icons": [(g_asset, 100), (g_fuel, 100), (g_cog, 100)], "t0": 44},
    {"xs": [46, 166, 286], "icons": [(g_pack, 100), (g_truck, 90), (g_shelf, 100)], "t0": 68},
]


def build():
    c = Comp("industries-hero", N)

    # The shared SAP panel is drawn once and never touched.
    c.add("core panel", box(100, 258, 16, fo=6, so=30), p=(CORE_X, 150))
    for y in YS:
        c.add("core bar", box(46, 10, 5, fo=22), p=(CORE_X + 10, y))
        c.add("port", [el(12), st(WHITE, 2, 45)], p=(PORT_X, y))

    for lane, y in zip(LANES, YS):
        xs, t0 = lane["xs"], lane["t0"]
        # A stage is lit when the fuel, asset or goods reach it, so the times follow the spacing.
        span = 62
        ts = [t0 + span * k / (len(xs) - 1) for k in range(len(xs))]
        t_land = round(ts[-1]) + 52

        for k, x in enumerate(xs):
            c.add("stage", box(56, 56, 12, fo=6, so=26), p=(x, y))
        for k, (g, sc) in enumerate(lane["icons"]):
            c.add("glyph", *g(), p=(xs[k], y), s=V([sc, sc, 100]))

        # Each gap between two stages carries a dashed link, a gold trail that follows the gold packet, and the packet.
        # The links stop at the edge of each tile, so no line runs behind a glyph and the art needs no solid fill.
        gaps = [(xs[k] + HALF + 3, xs[k + 1] - HALF - 3, round(ts[k]) + 8) for k in range(len(xs) - 1)]
        gaps.append((xs[-1] + HALF + 3, PORT_X - 8, round(ts[-1]) + 8))
        for a, b, tb in gaps:
            dt = max(14, round((b - a) * 0.5))
            c.add("link", [poly([(a, y), (b, y)]), st(WHITE, 2, 28, dash=(3, 4))])
            c.add("trail", [poly([(a, y), (b, y)]), st(GOLD, 2.5, 80), tm(A([(tb, 0), (tb + dt, 100)], "lin"))],
                  o=life(tb - 2, N - 35, N, d=2))
            c.add("packet", [el(8), fl(GOLD)], p=AP([(tb, (a, y)), (tb + dt, (b, y))], "lin"),
                  o=A([(0, 0), (tb, 0), (tb + 2, 100), (tb + dt - 2, 100), (tb + dt + 2, 0), (N, 0)], "lin"))
        for k, x in enumerate(xs):
            t = round(ts[k])
            c.add("stage lit", box(56, 56, 12, so=100, sc=GOLD, sw=2), p=(x, y),
                  o=A([(0, 0), (t - 4, 0), (t, 100), (t + 34, 40), (N - 35, 40), (N - 15, 0), (N, 0)], "lin"))

        # The landing on the shared panel.
        c.add("port lit", [el(12), fl(GOLD)], p=(PORT_X, y), s=pop(t_land - 4), o=life(t_land - 4, N - 35, N, d=2))
        c.add("core bar lit", box(46, 10, 5, fo=75, fc=GOLD), p=(CORE_X + 10, y),
              o=A([(0, 0), (t_land - 2, 0), (t_land + 8, 100), (N - 35, 100), (N - 15, 0), (N, 0)], "lin"))
    return c


if __name__ == "__main__":
    comp = build()
    path = os.path.join(OUTDIR, "industries-hero.json")
    comp.save(path)
    print("industries-hero", comp.n, "frames", "still", STILL, os.path.getsize(path), "bytes")
