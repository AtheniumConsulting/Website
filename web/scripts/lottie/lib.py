"""A very small Lottie writer for flat, text-free product illustrations.
Layers are painted bottom to top in the order they are added. Every layer is its own shape layer,
so each element can pop, fade or move on its own. Only features that lottie_light supports are used:
shape layers, rectangles, ellipses, paths, fills, strokes, dashes, trim paths and layer transforms."""
import json, math

FR = 60
W, H = 560, 300


def C(h):
    return [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)] + [1]


GOLD = C("#FBA91A")
WHITE = C("#FFFFFF")
INK = C("#0F1419")
DARK = C("#2D363F")

OUT = {"x": [0.215], "y": [0.61]}   # ease out
OUT_I = {"x": [0.355], "y": [1]}
IO = {"x": [0.42], "y": [0]}        # ease in out
IO_I = {"x": [0.58], "y": [1]}
LIN = {"x": [0], "y": [0]}
LIN_I = {"x": [1], "y": [1]}
EASES = {"out": (OUT, OUT_I), "io": (IO, IO_I), "lin": (LIN, LIN_I)}


def V(v):
    return {"a": 0, "k": v}


def A(keys, ease="io"):
    """Animated property from (frame, value) pairs. A scalar value becomes a one item list."""
    o, i = EASES[ease]
    ks = []
    for n, (t, v) in enumerate(keys):
        s = v if isinstance(v, list) else [v]
        k = {"t": t, "s": s}
        if n < len(keys) - 1:
            k["o"] = o
            k["i"] = i
        ks.append(k)
    return {"a": 1, "k": ks}


def AP(keys, ease="lin"):
    """Animated position from (frame, (x, y)) pairs."""
    return A([(t, [p[0], p[1], 0]) for t, p in keys], ease)


def pop(t, d=14, peak=118):
    """Scale from nothing, past full size, then to full size."""
    o, i = EASES["out"]
    return {"a": 1, "k": [
        {"t": t, "s": [0, 0, 100], "o": o, "i": i},
        {"t": t + int(d * 0.6), "s": [peak, peak, 100], "o": IO, "i": IO_I},
        {"t": t + d, "s": [100, 100, 100]},
    ]}


def life(t_in, t_out, n, peak=100, d=10):
    """Opacity that fades in at t_in and out at t_out, and is clear at the start and end of the loop."""
    keys = [(0, 0)]
    if t_in > 0:
        keys.append((t_in, 0))
    keys += [(t_in + d, peak), (t_out, peak), (min(n, t_out + 20), 0)]
    if keys[-1][0] < n:
        keys.append((n, 0))
    return A(keys, "lin")


def fl(c, o=100):
    return {"ty": "fl", "c": V(c), "o": V(o), "r": 1, "nm": "fill"}


def st(c, w=2, o=100, dash=None, cap=2):
    d = {"ty": "st", "c": V(c), "o": V(o), "w": V(w), "lc": cap, "lj": 2, "ml": 4, "nm": "stroke"}
    if dash:
        d["d"] = [{"n": "d", "nm": "dash", "v": V(dash[0])}, {"n": "g", "nm": "gap", "v": V(dash[1])}]
    return d


def tm(end):
    return {"ty": "tm", "s": V(0), "e": end if isinstance(end, dict) else V(end), "o": V(0), "m": 1, "nm": "trim"}


def rc(w, h, r=0, p=(0, 0)):
    return {"ty": "rc", "p": V(list(p)), "s": V([w, h]), "r": V(r), "nm": "rect"}


def el(w, h=None, p=(0, 0)):
    return {"ty": "el", "p": V(list(p)), "s": V([w, h if h is not None else w]), "nm": "ellipse"}


def poly(pts, closed=False):
    n = len(pts)
    return {"ty": "sh", "nm": "path", "ks": V({"c": closed, "v": [list(p) for p in pts],
                                               "i": [[0, 0]] * n, "o": [[0, 0]] * n})}


def tr():
    return {"ty": "tr", "p": V([0, 0]), "a": V([0, 0]), "s": V([100, 100]), "r": V(0), "o": V(100), "sk": V(0), "sa": V(0), "nm": "Transform"}


class Comp:
    def __init__(self, name, n):
        self.name, self.n, self.layers = name, n, []

    def add(self, name, *groups, p=(0, 0), s=None, o=None, r=None, a=(0, 0)):
        """Add a layer. Each group is a list of shapes followed by its fill or stroke (and trim)."""
        shapes = [{"ty": "gr", "nm": "g%d" % k, "it": list(g) + [tr()]} for k, g in enumerate(groups)]
        pos = p if isinstance(p, dict) else V([p[0], p[1], 0])
        self.layers.append({
            "ddd": 0, "ty": 4, "nm": name, "sr": 1, "ao": 0, "bm": 0, "ip": 0, "op": self.n, "st": 0,
            "ks": {"o": o or V(100), "r": r or V(0), "p": pos, "a": V([a[0], a[1], 0]), "s": s or V([100, 100, 100])},
            "shapes": shapes,
        })

    def json(self):
        layers = list(reversed(self.layers))  # the first layer in the file is drawn on top
        for i, l in enumerate(layers):
            l["ind"] = i + 1
        return {"v": "5.7.0", "fr": FR, "ip": 0, "op": self.n, "w": W, "h": H, "nm": self.name, "ddd": 0,
                "assets": [], "layers": layers, "_par": "xMidYMid meet"}

    def save(self, path):
        with open(path, "w", encoding="utf-8") as f:
            json.dump(self.json(), f, separators=(",", ":"))


def lerp_path(pts, u):
    """Point at fraction u of the way along a polyline."""
    seg = [math.dist(pts[i], pts[i + 1]) for i in range(len(pts) - 1)]
    total = sum(seg)
    d = max(0, min(1, u)) * total
    for i, s in enumerate(seg):
        if d <= s or i == len(seg) - 1:
            f = 0 if s == 0 else d / s
            return (pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f)
        d -= s


def travel(pts, t0, t1, steps=24):
    """Position keys that carry a layer along a polyline between two frames, at constant speed."""
    return AP([(round(t0 + (t1 - t0) * k / steps), lerp_path(pts, k / steps)) for k in range(steps + 1)])


def curve(p0, c, p2, steps=40):
    pts = []
    for k in range(steps + 1):
        u = k / steps
        pts.append(((1 - u) ** 2 * p0[0] + 2 * (1 - u) * u * c[0] + u ** 2 * p2[0],
                    (1 - u) ** 2 * p0[1] + 2 * (1 - u) * u * c[1] + u ** 2 * p2[1]))
    return pts


def tick(cx=0, cy=0, k=1.0):
    """A check mark as a short open path."""
    return poly([(cx - 4 * k, cy + 0.2 * k), (cx - 1.2 * k, cy + 3.2 * k), (cx + 4.6 * k, cy - 3.4 * k)])
