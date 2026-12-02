# Product hero Lottie generator

Draws the three product hero animations in `web/public/lottie`: `aop-hero.json`, `epod-hero.json` and `wsraas-hero.json`.

- `lib.py` holds a small Lottie writer limited to what `lottie_light` supports.
- `scenes.py` holds the three scenes and writes the files.

Run it from the repository root with Python 3. It uses the standard library only.

    python web/scripts/lottie/scenes.py

The reduced motion still frames are 285 for AOP, 310 for ePOD and 262 for WSRaaS. They are set in `STILL_FRAME` in `web/src/components/page-effects.tsx`. Update that map if a scene changes length or timing.

`scenes_industries.py` draws the Industries hero, `industries-hero.json`, with the same `lib.py`. Run `python web/scripts/lottie/scenes_industries.py`. Its still frame is 270.
