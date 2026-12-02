"use client";

import { useEffect } from "react";
import type { AnimationItem } from "lottie-web";

// Page behaviour from design Option 9: menu, scroll header, reveal, pointer depth,
// network canvas, before and after toggle, governed stack and the Lottie layers.
// It acts on the markup rendered by the page, and every setup returns its cleanup.

type Cleanup = () => void;

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => matchMedia("(pointer:fine)").matches;

function setupHeader(): Cleanup {
  const btn = document.querySelector<HTMLButtonElement>(".menu-btn");
  const menu = document.getElementById("mnav");
  const site = document.querySelector<HTMLElement>(".site");
  const cleanups: Cleanup[] = [];

  if (btn && menu) {
    const setOpen = (open: boolean) => {
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.classList.toggle("open", open);
    };
    const onClick = () => setOpen(btn.getAttribute("aria-expanded") !== "true");
    // The header persists between pages, so close the menu when a link in it is used.
    const onMenuClick = (e: MouseEvent) => {
      if ((e.target as Element).closest("a")) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        btn.focus();
      }
    };
    const onPop = () => setOpen(false);
    btn.addEventListener("click", onClick);
    menu.addEventListener("click", onMenuClick);
    addEventListener("keydown", onKey);
    addEventListener("popstate", onPop);
    cleanups.push(() => {
      btn.removeEventListener("click", onClick);
      menu.removeEventListener("click", onMenuClick);
      removeEventListener("keydown", onKey);
      removeEventListener("popstate", onPop);
    });
  }

  if (site) {
    let ticking = false;
    const update = () => {
      ticking = false;
      site.classList.toggle("sc", window.pageYOffset > 8);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    addEventListener("scroll", onScroll, { passive: true });
    update();
    cleanups.push(() => removeEventListener("scroll", onScroll));
  }

  return () => cleanups.forEach((fn) => fn());
}

function setupReveal(): Cleanup {
  const rm = reduced();
  const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
  const frames = new Set<number>();
  let timer = 0;
  let observer: IntersectionObserver | null = null;

  const count = (el: HTMLElement) => {
    const target = el.getAttribute("data-count");
    if (target === null || rm) return;
    const n = parseFloat(target);
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / 900);
      const v = Math.round(n * (1 - Math.pow(1 - p, 3)));
      el.textContent = p < 1 ? String(v) : target;
      if (p < 1) frames.add(requestAnimationFrame(step));
    };
    frames.add(requestAnimationFrame(step));
  };

  if (!rm && "IntersectionObserver" in window) {
    document.documentElement.setAttribute("data-rv", "");
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.add("in");
          el.querySelectorAll<HTMLElement>("[data-count]").forEach(count);
          observer?.unobserve(el);
        });
      },
      { threshold: 0.15 },
    );
    els.forEach((el) => observer?.observe(el));
    // Safety net, so nothing stays hidden if an observer callback never fires.
    timer = window.setTimeout(() => els.forEach((el) => el.classList.add("in")), 4000);
  }

  return () => {
    observer?.disconnect();
    clearTimeout(timer);
    frames.forEach(cancelAnimationFrame);
    document.documentElement.removeAttribute("data-rv");
  };
}

function setupHeroPointer(): Cleanup {
  const hero = document.querySelector<HTMLElement>(".hero");
  if (!hero || reduced() || !finePointer()) return () => {};
  let raf = 0;
  const onMove = (e: PointerEvent) => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      hero.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
  };
  const onLeave = () => {
    hero.style.setProperty("--px", "0");
    hero.style.setProperty("--py", "0");
  };
  hero.addEventListener("pointermove", onMove);
  hero.addEventListener("pointerleave", onLeave);
  return () => {
    cancelAnimationFrame(raf);
    hero.removeEventListener("pointermove", onMove);
    hero.removeEventListener("pointerleave", onLeave);
  };
}

function rng(seed: number) {
  let s = seed;
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Dot = { x: number; y: number; vx: number; vy: number; g: boolean };

function setupNet(cv: HTMLCanvasElement, seed: number): Cleanup {
  const ctx = cv.getContext("2d");
  const parent = cv.parentElement;
  if (!ctx || !parent) return () => {};
  const rm = reduced();
  const fine = finePointer();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const rand = rng(seed);
  const LINK = 150;
  let W = 0;
  let H = 0;
  let dots: Dot[] = [];
  let mouse: { x: number; y: number } | null = null;
  let running = false;
  let raf = 0;
  let resizeTimer = 0;
  const cleanups: Cleanup[] = [];

  const size = () => {
    W = cv.offsetWidth;
    H = cv.offsetHeight;
    if (!W || !H) return;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.max(16, Math.min(72, Math.round((W * H) / 15000)));
    dots = [];
    for (let i = 0; i < n; i++) {
      dots.push({
        x: rand() * W,
        y: rand() * H,
        vx: (rand() - 0.5) * 0.28,
        vy: (rand() - 0.5) * 0.28,
        g: rand() < 0.08,
      });
    }
  };

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < dots.length; i++) {
      const a = dots[i];
      for (let j = i + 1; j < dots.length; j++) {
        const c = dots[j];
        const dx = a.x - c.x;
        const dy = a.y - c.y;
        const dd = Math.sqrt(dx * dx + dy * dy);
        if (dd < LINK) {
          ctx.strokeStyle = "rgba(255,255,255," + ((1 - dd / LINK) * 0.16).toFixed(3) + ")";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(c.x, c.y);
          ctx.stroke();
        }
      }
      if (mouse) {
        const dx = a.x - mouse.x;
        const dy = a.y - mouse.y;
        const dd = Math.sqrt(dx * dx + dy * dy);
        if (dd < 220) {
          ctx.strokeStyle = "rgba(251,169,26," + ((1 - dd / 220) * 0.5).toFixed(3) + ")";
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
          a.x += dx * 0.004;
          a.y += dy * 0.004;
        }
      }
    }
    for (const a of dots) {
      ctx.fillStyle = a.g ? "#FBA91A" : "rgba(255,255,255,.55)";
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.g ? 2.4 : 1.5, 0, 6.2832);
      ctx.fill();
    }
  };

  const step = () => {
    for (const a of dots) {
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > W) a.vx *= -1;
      if (a.y < 0 || a.y > H) a.vy *= -1;
    }
  };

  const loop = () => {
    if (!running) return;
    step();
    draw();
    raf = requestAnimationFrame(loop);
  };

  size();
  draw();
  if (rm) return () => {};

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      running = entries[0].isIntersecting;
      cancelAnimationFrame(raf);
      if (running) loop();
    });
    io.observe(cv);
    cleanups.push(() => io.disconnect());
  }

  if (fine) {
    const onMove = (e: PointerEvent) => {
      const bb = cv.getBoundingClientRect();
      mouse = { x: ((e.clientX - bb.left) * W) / bb.width, y: ((e.clientY - bb.top) * H) / bb.height };
    };
    const onLeave = () => {
      mouse = null;
    };
    parent.addEventListener("pointermove", onMove);
    parent.addEventListener("pointerleave", onLeave);
    cleanups.push(() => {
      parent.removeEventListener("pointermove", onMove);
      parent.removeEventListener("pointerleave", onLeave);
    });
  }

  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      size();
      draw();
    }, 150);
  };
  addEventListener("resize", onResize);
  cleanups.push(() => removeEventListener("resize", onResize));

  return () => {
    running = false;
    cancelAnimationFrame(raf);
    clearTimeout(resizeTimer);
    cleanups.forEach((fn) => fn());
  };
}

const BEFORE_AFTER = {
  before: ["Custom code sits inside the core. Every upgrade carries risk.", "Modified, so upgrades carry risk"],
  after: ["Extensions sit on SAP BTP. The core is standard.", "Standard, so upgrades stay simple"],
} as const;

function setupBeforeAfter(): Cleanup {
  const panel = document.getElementById("bapanel");
  const caption = document.getElementById("bacap");
  const coreSub = document.getElementById("coresub");
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>(".tog button"));
  if (!panel || !caption || !coreSub) return () => {};
  const rm = reduced();
  let played = false;
  let timer = 0;
  let observer: IntersectionObserver | null = null;

  const set = (key: keyof typeof BEFORE_AFTER) => {
    // Swap only these two classes. Replacing the whole class list would remove the reveal class.
    panel.classList.remove("before", "after");
    panel.classList.add(key);
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.getAttribute("data-st") === key)));
    caption.textContent = BEFORE_AFTER[key][0];
    coreSub.textContent = BEFORE_AFTER[key][1];
  };

  const handlers = buttons.map((b) => {
    const onClick = () => {
      set(b.getAttribute("data-st") as keyof typeof BEFORE_AFTER);
      played = true;
    };
    b.addEventListener("click", onClick);
    return () => b.removeEventListener("click", onClick);
  });

  if (!rm && "IntersectionObserver" in window) {
    set("before");
    observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          observer?.disconnect();
          timer = window.setTimeout(() => {
            if (!played) set("after");
          }, 1400);
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(panel);
  }

  return () => {
    observer?.disconnect();
    clearTimeout(timer);
    handlers.forEach((fn) => fn());
  };
}

function setupStack(): Cleanup {
  const stack = document.querySelector<HTMLElement>(".stack8");
  if (!stack) return () => {};
  if (!("IntersectionObserver" in window)) {
    stack.classList.add("in");
    return () => {};
  }
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        stack.classList.add("in");
        observer.disconnect();
      }
    },
    { threshold: 0.2 },
  );
  observer.observe(stack);
  const timer = window.setTimeout(() => stack.classList.add("in"), 4500);
  return () => {
    observer.disconnect();
    clearTimeout(timer);
  };
}

// Frame shown when the reader asks for reduced motion.
const STILL_FRAME: Record<string, number> = { beam: 60, orbit: 150, seal: 120, track: 345, scan: 120, ripple: 60,
  "home-hero": 330, "aop-hero": 285, "epod-hero": 310, "wsraas-hero": 262, "move-to-s4hana": 290, "extend-and-innovate": 290, "run-and-support": 290,
  "industries-hero": 270 };

function setupLottie(): Cleanup {
  const rm = reduced();
  const items = new Map<Element, AnimationItem>();
  let observer: IntersectionObserver | null = null;
  let cancelled = false;

  (async () => {
    const lottie = (await import("lottie-web/build/player/lottie_light")).default;
    const hosts = Array.from(document.querySelectorAll<HTMLElement>("[data-lot]"));
    if (cancelled) return;
    if (!rm && "IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const anim = items.get(entry.target);
          if (!anim) return;
          if (entry.isIntersecting) {
            // An animation marked data-lot-loop="false" plays once, the first time it is seen, and holds its still frame.
            if (entry.target.getAttribute("data-lot-loop") === "false") {
              const still = STILL_FRAME[entry.target.getAttribute("data-lot") ?? ""];
              if (still) anim.playSegments([0, still], true);
              else anim.play();
              observer?.unobserve(entry.target);
            } else anim.play();
          } else anim.pause();
        });
      });
    }
    await Promise.all(
      hosts.map(async (host) => {
        const name = host.getAttribute("data-lot");
        if (!name) return;
        const res = await fetch(`/lottie/${name}.json`);
        if (!res.ok || cancelled) return;
        const data = await res.json();
        if (cancelled) return;
        const anim = lottie.loadAnimation({
          container: host,
          renderer: "svg",
          loop: host.getAttribute("data-lot-loop") !== "false",
          autoplay: false,
          animationData: data,
          rendererSettings: { preserveAspectRatio: data._par || "xMidYMid meet" },
        });
        items.set(host, anim);
        if (rm) anim.goToAndStop(STILL_FRAME[name] ?? 0, true);
        else if (observer) observer.observe(host);
        else anim.play();
      }),
    );
  })().catch(() => {
    // The layers are decoration. The page reads correctly without them.
  });

  return () => {
    cancelled = true;
    observer?.disconnect();
    items.forEach((anim) => anim.destroy());
    items.clear();
  };
}

// The shared header renders on every page, so it owns its menu and scroll behaviour.
export function HeaderEffects() {
  useEffect(() => setupHeader(), []);

  return null;
}

// The scroll reveal on its own, for pages that have no canvas or Lottie layers and need not download them.
export function RevealEffects() {
  useEffect(() => setupReveal(), []);

  return null;
}

export function PageEffects() {
  useEffect(() => {
    const cleanups: Cleanup[] = [setupReveal(), setupHeroPointer()];
    document.querySelectorAll<HTMLCanvasElement>("canvas.net").forEach((cv, i) => {
      cleanups.push(setupNet(cv, 7 + i * 11));
    });
    cleanups.push(setupBeforeAfter(), setupStack(), setupLottie());
    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
