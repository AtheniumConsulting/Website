import math, os
from lib import *
from scenes import box, badge, OUTDIR

# The three service area diagrams. They share lib.py and the helpers in scenes.py, which stays as it is.
# Every element traces to a line in the page copy, and the art has no text and no numbers.
# Each loop is 330 frames. The still frame for reduced motion is 290, after the last element settles and before the fade.
N = 330
STILL = 290


def hold(t, n=N, d=6):
    """Opacity that is clear until frame t, then fully visible until the loop fades near its end."""
    return A([(0, 0), (t, 0), (t + d, 100), (n - 35, 100), (n - 15, 0), (n, 0)], "lin")


def core_stack(c, p, w, h, ys, bar, t_in=None):
    """The SAP core as a panel with layers. It is drawn once and never changes."""
    c.add("core panel", box(w, h, 14, fo=6, so=30), p=p)
    for y in ys:
        c.add("core layer", box(bar, 14, 7, fo=28), p=(p[0], y))


def star(r_out=10, r_in=3.6):
    pts = []
    for k in range(8):
        r = r_out if k % 2 == 0 else r_in
        a = -math.pi / 2 + k * math.pi / 4
        pts.append((r * math.cos(a), r * math.sin(a)))
    return poly(pts, closed=True)


# ---------------------------------------------------------------- Move to S/4HANA
# Copy: "Plan the move from SAP ECC with a readiness assessment first, then reach S/4HANA on a route that keeps your core clean."
# "A new implementation, a conversion of your current system and a mix of both" are the three routes.
# "Custom code stays out of the core and moves onto SAP Business Technology Platform."
def move():
    c = Comp("move-to-s4hana", N)
    # The current estate, with its core and custom code inside it.
    c.add("estate panel", box(120, 180, 14, fo=6, so=30), p=(90, 150))
    for y in (95, 118):
        c.add("estate layer", box(76, 12, 6, fo=28), p=(90, y))
    custom = (160, 186, 212)
    for k, y in enumerate(custom):
        t = 138 + k * 14
        c.add("custom code", box(56, 14, 4, fo=22, fc=GOLD, so=90, sc=GOLD, sw=2), p=(90, y),
              o=A([(0, 100), (t, 100), (t + 4, 0), (N - 30, 0), (N - 8, 100)], "lin"))
    # 1 The readiness assessment sweeps the estate, then the gate is lit.
    c.add("scan", box(24, 176, 12, fo=14, fc=GOLD), box(2, 176, 1, fo=100, fc=GOLD),
          p=AP([(14, (36, 150)), (70, (144, 150))]), o=life(12, 70, N, d=4))
    c.add("gate link", [poly([(152, 150), (190, 150)]), st(WHITE, 1.5, 28, dash=(3, 4))])
    c.add("gate", [el(30), st(WHITE, 2, 40)], p=(205, 150))
    badge(c, "ready", (205, 150), 78, N, size=26)
    # 2 Three routes, then the one that fits is lit and travelled.
    start, end = (222, 150), (410, 115)
    upper = curve(start, (316, 40), end)
    lower = curve(start, (316, 226), end)
    mid = [start, end]
    for r in (upper, mid, lower):
        c.add("route", [poly(r), st(WHITE, 1.5, 30, dash=(3, 4))])
    c.add("chosen", [poly(mid), st(GOLD, 2.5), tm(A([(92, 0), (130, 100)], "out"))], o=hold(91))
    c.add("journey", [el(9), fl(GOLD)], p=travel(mid, 120, 196, 12), o=A([(0, 0), (120, 0), (123, 100), (192, 100), (198, 0), (N, 0)], "lin"))
    # 3 The target core arrives clean.
    c.add("target panel", box(120, 150, 14, fo=6, so=30), p=(470, 115))
    for k, y in enumerate((80, 108, 136)):
        c.add("target layer", box(86, 14, 7, fo=28), p=(470, y), o=hold(200 + k * 8, d=6))
    badge(c, "clean core", (522, 52), 228, N, size=24)
    # 4 The custom code moves onto the platform beside the core and never into it.
    c.add("platform", box(150, 30, 10, fo=8, so=30), p=(470, 232))
    c.add("platform link", [poly([(150, 216), (395, 232)]), st(WHITE, 1.5, 28, dash=(3, 4))])
    for k in range(3):
        t0 = 138 + k * 14
        c.add("moved code", box(40, 14, 4, fo=90, fc=GOLD, so=0), p=travel([(110, custom[k]), (150, 216), (424 + 46 * k, 232)], t0, t0 + 54, 20),
              o=A([(0, 0), (t0, 0), (t0 + 3, 100), (N - 30, 100), (N - 12, 0), (N, 0)], "lin"))
    return c


# ---------------------------------------------------------------- Extend and Innovate
# Copy: "We start by measuring how clean your core is. Then we move extensions onto SAP BTP, where they connect to the core without changing it."
# "Governance keeps it that way. A clear architecture, a design authority and the capacity to build what the business needs next."
# "Make your estate ready for Business AI."
def extend():
    c = Comp("extend-and-innovate", N)
    ROWS = (98, 150, 202)
    COLS = (355, 455)
    core_stack(c, (105, 150), 130, 200, (100, 130, 160, 190), 86)
    # 1 The core is measured, and it stays as it is.
    c.add("measure", box(122, 24, 12, fo=14, fc=GOLD), box(122, 2, 1, fo=100, fc=GOLD),
          p=AP([(12, (105, 60)), (70, (105, 240))]), o=life(10, 70, N, d=4))
    badge(c, "clean", (160, 62), 74, N, size=22)
    # 2 The extensions sit on the platform and connect to the core without entering it.
    c.add("platform", box(250, 220, 16, fo=6, so=30), p=(405, 150))
    for y in ROWS:
        for x in COLS:
            c.add("extension", box(92, 40, 8, fo=8, so=40), p=(x, y))
    for k, y in enumerate(ROWS):
        t = 86 + k * 24
        c.add("link", [poly([(170, y), (309, y)]), st(WHITE, 1.5, 28, dash=(3, 4))])
        c.add("link lit", [poly([(170, y), (309, y)]), st(GOLD, 2), tm(A([(t, 0), (t + 14, 100)], "out"))], o=hold(t - 1, d=2))
        c.add("side link", [poly([(401, y), (409, y)]), st(WHITE, 1.5, 40)])
        for j, x in enumerate(COLS):
            t2 = t + 10 + j * 14
            c.add("extension built", box(92, 40, 8, fo=24, fc=GOLD, so=100, sc=GOLD, sw=2), p=(x, y),
                  s=pop(t2, 12, 108), o=life(t2, N - 35, N, d=2))
    # 3 Governance holds it in place.
    c.add("authority", box(250, 220, 16, so=100, sc=GOLD, sw=2), p=(405, 150))
    c.layers[-1]["shapes"][0]["it"].insert(-1, tm(A([(196, 0), (246, 100)], "io")))
    c.layers[-1]["ks"]["o"] = hold(195, d=2)
    # 4 The estate is ready for Business AI.
    c.add("ready", [star(), fl(GOLD)], p=(503, 62), s=pop(252, 14, 130), o=life(252, N - 35, N, d=2))
    return c


# ---------------------------------------------------------------- Run and Support
# Copy: "A remote support hub and service desk handle your incidents, requests, changes and problems.
# Calls move up through levels as they need deeper skill. We measure and report on service levels, and keep the core clean as we fix."
def run():
    c = Comp("run-and-support", N)
    HUB = (130, 137)
    # Four kinds of call arrive at the hub, each a different shape.
    c.add("hub", box(76, 170, 14, fo=6, so=30), p=HUB)
    c.add("hub ring", [el(34), st(WHITE, 2, 45)], p=(130, 108))
    c.add("hub core", [el(10), fl(GOLD, 80)], p=(130, 108))
    for y in (150, 166, 182):
        c.add("hub desk line", [poly([(110, y), (150, y)]), st(WHITE, 2, 28)])
    ys = (62, 112, 162, 212)
    shapes = (
        [el(16), fl(WHITE, 90)],
        [rc(15, 15, 3), fl(WHITE, 90)],
        [poly([(0, -9), (9, 0), (0, 9), (-9, 0)], closed=True), fl(WHITE, 90)],
        [poly([(0, -9), (9, 8), (-9, 8)], closed=True), fl(WHITE, 90)],
    )
    for k, y in enumerate(ys):
        t = 14 + k * 24
        c.add("call", shapes[k], p=AP([(t, (36, y)), (t + 26, (96, y))], "out"),
              o=A([(0, 0), (t, 0), (t + 3, 100), (t + 23, 100), (t + 27, 0), (N, 0)], "lin"))
        c.add("hub pulse", [el(40), st(GOLD, 2)], p=(130, 108), s=A([(0, [100, 100, 100]), (t + 24, [60, 60, 100]), (t + 40, [150, 150, 100])], "out"),
              o=A([(0, 0), (t + 24, 0), (t + 26, 80), (t + 42, 0), (N, 0)], "lin"))
    # The levels, drawn as steps. A call climbs them as it needs deeper skill.
    base = 232
    HS = (30, 62, 94, 126)
    XS = (230, 276, 322, 368)
    for x, h in zip(XS, HS):
        c.add("level", box(38, h, 6, fo=10, so=30), p=(x, base - h / 2))
    tops = [base - h - 9 for h in HS]
    path = [(188, tops[0]), (XS[0], tops[0]), (XS[1], tops[1]), (XS[2], tops[2]), (XS[3], tops[3])]
    c.add("ticket", [el(11), fl(GOLD)], p=travel(path, 112, 190, 20), o=A([(0, 0), (112, 0), (115, 100), (N - 35, 100), (N - 15, 0), (N, 0)], "lin"))
    for k, (x, h) in enumerate(zip(XS, HS)):
        t = 112 + 78 * (sum(math.dist(path[i], path[i + 1]) for i in range(k + 1)) / sum(math.dist(path[i], path[i + 1]) for i in range(4)))
        c.add("level lit", box(38, h, 6, fo=24, fc=GOLD, so=100, sc=GOLD, sw=2), p=(x, base - h / 2),
              o=A([(0, 0), (t, 0), (t + 5, 100), (N - 35, 100), (N - 15, 0), (N, 0)], "lin"))
    badge(c, "resolved", (XS[3], tops[3] - 26), 194, N, size=22)
    # The core stays clean as the fix lands.
    c.add("core panel", box(88, 120, 12, fo=6, so=30), p=(478, 135))
    for y in (105, 135, 165):
        c.add("core layer", box(56, 12, 6, fo=28), p=(478, y))
    c.add("fix link", [poly([(392, tops[3] - 4), (434, 130)]), st(WHITE, 1.5, 28, dash=(3, 4))])
    c.add("fix", [el(8), fl(GOLD)], p=travel([(392, tops[3] - 4), (434, 130)], 196, 214, 6),
          o=A([(0, 0), (196, 0), (198, 100), (214, 100), (218, 0), (N, 0)], "lin"))
    badge(c, "core clean", (520, 84), 222, N, size=22)
    # Service levels are measured and reported.
    c.add("measure track", [poly([(92, 268), (524, 268)]), st(WHITE, 3, 16)])
    for k in range(9):
        x = 92 + k * 54
        c.add("measure mark", [poly([(x, 262), (x, 274)]), st(WHITE, 2, 30)])
    c.add("measured", [poly([(92, 268), (524, 268)]), st(GOLD, 3), tm(A([(226, 0), (286, 100)], "io"))], o=hold(224, d=2))
    return c


if __name__ == "__main__":
    for name, fn in (("move-to-s4hana", move), ("extend-and-innovate", extend), ("run-and-support", run)):
        comp = fn()
        out = os.path.join(OUTDIR, name + ".json")
        comp.save(out)
        print(name, comp.n, "frames", "still", STILL, os.path.getsize(out), "bytes")
