import math, os
from lib import *

OUTDIR = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "public", "lottie"))
os.makedirs(OUTDIR, exist_ok=True)


def box(w, h, r, fo=None, so=None, sw=1.5, sc=WHITE, fc=WHITE, dash=None, p=(0, 0)):
    items = [rc(w, h, r, p)]
    if so is not None:
        items.append(st(sc, sw, so, dash))
    if fo is not None:
        items.append(fl(fc, fo))
    return items


def badge(c, name, p, t, n, size=24, tk=1.0, out=35):
    """A gold circle with a dark check that pops in at frame t."""
    # The first group in a layer is drawn on top, so the check comes before the circle.
    c.add(name, [tick(0, 0, tk * size / 24), st(INK, 2.4)], [el(size), fl(GOLD)],
          p=p, s=pop(t), o=life(t, n - out, n, d=2))


# ---------------------------------------------------------------- AOP
def aop():
    n = 330
    c = Comp("aop-hero", n)
    BY = [78, 126, 174, 222]
    RATING = ["D", "C", "B", "A"]  # worst first, so the longest fix bar sits on the worst finding
    LENGTH = [130, 96, 60, 26]
    ts = [20 + 150 * (y - 52) / 196 for y in BY]

    # The SAP core, drawn once and never touched.
    c.add("core panel", box(130, 210, 14, fo=6, so=30), p=(95, 150))
    for y in (105, 135, 165):
        c.add("core layer", box(86, 14, 7, fo=28), p=(95, y))
    # The extensions that are assessed, linked to the core by dashed lines.
    for y in BY:
        c.add("link", [poly([(160, y), (198, y)]), st(WHITE, 1.5, 28, dash=(3, 4))])
        c.add("extension", box(140, 38, 8, fo=8, so=28), p=(270, y))
    # The fix order on the right.
    for y in BY:
        c.add("track", [poly([(390, y), (520, y)]), st(WHITE, 10, 8)])

    # The scan sweeps down the extensions.
    c.add("scan", box(170, 24, 12, fo=14, fc=GOLD), box(170, 2, 1, fo=100, fc=GOLD),
          p=AP([(20, (270, 52)), (170, (270, 248))]), o=life(14, 170, n, d=6))
    for k, y in enumerate(BY):
        t = ts[k]
        c.add("found", box(140, 38, 8, so=100, sc=GOLD, sw=2), p=(270, y),
              o=A([(0, 0), (t, 0), (t + 6, 100), (t + 34, 40), (n - 35, 40), (n - 15, 0), (n, 0)], "lin"))
        rating = RATING[k]
        dot = {"A": [el(14), st(WHITE, 2, 90)], "B": [el(14), fl(WHITE, 60)],
               "C": [el(14), fl(GOLD, 65)], "D": [el(14), fl(GOLD, 100)]}[rating]
        c.add("rating " + rating, dot, p=(322, y), s=pop(round(t) + 2), o=life(round(t) + 2, n - 35, n, d=4))
        tb = round(t) + 14
        col = [GOLD, GOLD, WHITE, WHITE][k]
        oc = [100, 100, 65, 65][k]
        c.add("fix", [poly([(390, y), (390 + LENGTH[k], y)]), st(col, 10, oc), tm(A([(tb, 0), (tb + 40, 100)], "out"))],
              o=life(tb - 2, n - 35, n, d=2))
    badge(c, "first fix done", (538, BY[0]), 210, n, size=18, tk=0.8)
    badge(c, "core untouched", (95, 205), 236, n)
    return c, 285


# ---------------------------------------------------------------- ePOD
def epod():
    n = 360
    c = Comp("epod-hero", n)
    # Laptop with the dispatcher dashboard.
    c.add("laptop", box(290, 186, 10, fo=5, so=35), p=(170, 138))
    c.add("laptop base", box(330, 8, 4, fo=22), p=(170, 240))
    c.add("header", box(266, 14, 7, fo=10), p=(170, 62))
    c.add("map", box(170, 140, 8, fo=7), p=(122, 150))
    route = [(52, 205), (82, 182), (108, 190), (132, 150), (160, 138), (176, 112), (194, 100)]
    c.add("route", [poly(route), st(WHITE, 2.5, 30, dash=(4, 5))])
    c.add("pin", [el(16), st(WHITE, 2, 70)], p=(194, 100))
    c.add("tile one", box(84, 64, 8, fo=9, so=22), p=(261, 112))
    bars = [(-20, 22), (0, 32), (20, 40)]
    c.add("bars", *[[rc(10, h, 3, (x, 134 - h / 2)), fl(WHITE, 35)] for x, h in bars], p=(261, 0))
    c.add("tile two", box(84, 64, 8, fo=9, so=22), p=(261, 188))
    c.add("tile two label", box(40, 6, 3, fo=25), p=(253, 172))
    c.add("progress track", [poly([(233, 200), (289, 200)]), st(WHITE, 8, 15)])

    # The driver phone.
    c.add("phone", box(110, 214, 18, fo=5, so=45, sw=2), p=(440, 150))
    c.add("notch", box(36, 5, 2.5, fo=30), p=(440, 56))
    c.add("phone header", box(86, 12, 6, fo=12), p=(440, 78))
    c.add("signature box", box(86, 50, 8, fo=6, so=25, dash=(3, 3)), p=(440, 204))

    # Dynamic: the truck follows the route and the driver signs.
    c.add("route done", [poly(route), st(GOLD, 3.5), tm(A([(10, 0), (190, 100)], "lin"))], o=life(8, n - 35, n, d=2))
    c.add("truck", [el(5), fl(INK)], [el(12), fl(GOLD)], p=travel(route, 10, 190), o=life(8, 238, n, d=2))
    for k, y in enumerate((104, 126, 148)):
        t = 20 + 12 * k
        c.add("line item", box(86, 16, 5, fo=10), p=(440, y), o=life(t, n - 35, n, d=12))
        c.add("line dot", [el(5), fl(GOLD)], p=(405, y), o=life(t, n - 35, n, d=12))
    sig = []
    for k in range(91):
        u = k / 90
        # Cursive loops: the pen travels forward while it circles, and the loops shrink toward the end.
        sig.append((410 + 62 * u + 7 * math.sin(2 * math.pi * 4.5 * u) * (1 - 0.3 * u),
                    204 + 9 * math.cos(2 * math.pi * 4.5 * u) * (1 - 0.45 * u) + 5 * (u - 0.5)))
    c.add("signature", [poly(sig), st(GOLD, 2.2), tm(A([(105, 0), (170, 100)], "io"))], o=life(103, n - 35, n, d=2))
    c.add("flourish", [poly([(412, 218), (468, 218)]), st(GOLD, 1.5, 70), tm(A([(172, 0), (184, 100)], "out"))],
          o=life(171, n - 35, n, d=2))
    badge(c, "signed", (493, 50), 182, n)

    # The proof travels to the laptop.
    arc = curve((385, 100), (290, 34), (205, 98))
    for d, peak in ((8, 30), (4, 60), (0, 100)):
        t0, t1 = 190 + d, 240 + d
        c.add("proof", [el(10), fl(GOLD, 100)], p=travel(arc, t0, t1),
              o=A([(0, 0), (t0, 0), (t0 + 2, peak), (t1, peak), (t1 + 4, 0), (n, 0)], "lin"))
    # Arrival: the pin turns gold, the screen flashes and the fulfilment bar fills.
    badge(c, "delivered", (194, 100), 241, n, size=16, tk=0.7)
    c.add("screen flash", box(290, 186, 10, so=100, sc=GOLD, sw=2), p=(170, 138),
          o=A([(0, 0), (240, 0), (247, 100), (272, 0), (n, 0)], "lin"))
    c.add("fulfilment", [poly([(233, 200), (289, 200)]), st(GOLD, 8), tm(A([(0, 45), (240, 45), (285, 100)], "out"))],
          o=life(2, n - 35, n, d=2))
    return c, 310


# ---------------------------------------------------------------- WSRaaS
def wsraas():
    n = 300
    c = Comp("wsraas-hero", n)
    XS = [70, 210, 350, 490]
    Y = 113
    ts = [20 + 210 * (x - 70) / 420 for x in XS]

    for x in XS:
        c.add("stage", box(96, 96, 16, fo=6, so=26), p=(x, Y))
    for k in range(3):
        c.add("connector", [poly([(XS[k] + 52, Y), (XS[k] + 88, Y)]), st(WHITE, 2, 30, dash=(3, 4))])

    # 1 The tanker arrives.
    c.add("tanker", box(46, 22, 11, so=85, sw=2, p=(-6, -4)), box(16, 16, 3, so=85, sw=2, p=(27, -1)),
          [poly([(-20, -4), (8, -4)]), st(GOLD, 2)],
          [el(9, 9, (-17, 11)), fl(WHITE, 85)], [el(9, 9, (5, 11)), fl(WHITE, 85)], [el(9, 9, (27, 11)), fl(WHITE, 85)],
          p=A([(0, [54, Y, 0]), (34, [70, Y, 0]), (n - 34, [70, Y, 0]), (n, [54, Y, 0])], "io"))
    # 2 The tank fills with the delivery, then draws down.
    c.add("tank", box(64, 40, 20, so=85, sw=2), p=(210, Y))
    c.add("level", [rc(40, 30, 6, (0, -15)), fl(GOLD, 70)], p=(210, Y + 16),
          s=A([(0, [100, 18, 100]), (60, [100, 18, 100]), (100, [100, 82, 100]), (160, [100, 82, 100]),
               (195, [100, 64, 100]), (n - 30, [100, 64, 100]), (n, [100, 18, 100])], "io"))
    # 3 The pump.
    c.add("pump", box(30, 54, 5, so=85, sw=2, p=(-6, 2)), [rc(18, 12, 2, (-6, -12)), fl(GOLD, 60)],
          [poly([(-26, 29), (14, 29)]), st(WHITE, 2, 85)],
          [poly([(9, -6), (20, -6), (24, 0), (24, 16)]), st(WHITE, 2, 85)], [rc(6, 5, 1, (24, 19)), fl(WHITE, 85)],
          p=(350, Y))
    c.add("drop", [el(5, 7), fl(GOLD)], p=AP([(150, (374, 141)), (172, (374, 157))]),
          o=A([(0, 0), (150, 0), (152, 100), (170, 100), (176, 0), (n, 0)], "lin"))
    # 4 The sale.
    c.add("receipt", box(38, 54, 4, so=85, sw=2), *[[poly([(-10, y), (10, y)]), st(WHITE, 2, 45)] for y in (-12, -3, 6)],
          p=(490, Y))
    badge(c, "sale recorded", (504, Y + 18), round(ts[3]) - 2, n, size=18, tk=0.8)

    # The fuel moves from stage to stage.
    for k in range(3):
        t0 = round(ts[k]) + 6
        c.add("fuel", [el(7), fl(GOLD)], p=AP([(t0, (XS[k] + 52, Y)), (t0 + 30, (XS[k] + 88, Y))], "lin"),
              o=A([(0, 0), (t0, 0), (t0 + 4, 100), (t0 + 26, 100), (t0 + 32, 0), (n, 0)], "lin"))
    for k, x in enumerate(XS):
        t = ts[k]
        c.add("stage lit", box(96, 96, 16, so=100, sc=GOLD, sw=2), p=(x, Y),
              o=A([(0, 0), (t - 6, 0), (t, 100), (t + 30, 35), (n - 35, 35), (n - 15, 0), (n, 0)], "lin"))

    # The reconciliation follows the same path, one stage at a time.
    c.add("track", [poly([(70, 225), (490, 225)]), st(WHITE, 3, 16)])
    c.add("followed", [poly([(70, 225), (490, 225)]), st(GOLD, 3), tm(A([(20, 0), (230, 100)], "lin"))],
          o=life(18, n - 35, n, d=2))
    for k, x in enumerate(XS):
        c.add("node", [el(18), st(WHITE, 2, 45)], p=(x, 225))
        badge(c, "node lit", (x, 225), round(ts[k]), n, size=18, tk=0.8)
    return c, 262


if __name__ == "__main__":
    still = {}
    for name, fn in (("aop-hero", aop), ("epod-hero", epod), ("wsraas-hero", wsraas)):
        comp, s = fn()
        comp.save(os.path.join(OUTDIR, name + ".json"))
        still[name] = s
        print(name, comp.n, "frames", "still", s, os.path.getsize(os.path.join(OUTDIR, name + ".json")), "bytes")
