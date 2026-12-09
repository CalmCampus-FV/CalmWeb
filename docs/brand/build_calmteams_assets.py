#!/usr/bin/env python3
"""Builds the CalmTeams by CalmCampus brand assets ("5f Moving forward") into public/assets/brand/.

Not part of CI and not deployed. Run it again after changing a number below; the output is deterministic.

Needs, in a throwaway venv outside the repo:
    python3 -m venv /tmp/ct-venv
    /tmp/ct-venv/bin/pip install fonttools brotli pillow uharfbuzz
and, for the PNG and ICO files, Node with the repo's Playwright Chromium (npm ci; npx playwright install chromium).

    /tmp/ct-venv/bin/python docs/brand/build_calmteams_assets.py

The text is outlined from the site's own fonts (Caprasimo for "CalmTeams", Figtree at weight 500 for
"by CalmCampus"), shaped with HarfBuzz so the fonts' kerning applies. The SVGs hold only paths and circles:
no fonts, styles, scripts or metadata.
"""
import base64, io, json, pathlib, subprocess, tempfile

import uharfbuzz as hb
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
FONTS = ROOT / "public/assets/fonts"
OUT = ROOT / "public/assets/brand"
TITLE = "CalmTeams by CalmCampus"

# Colours: the CalmCampus tokens (src/styles/tokens.css).
CREAM, CREAM_100, INK = "#f5ead8", "#f9f4ed", "#201e1d"
SAGE, SAGE_300, TERRACOTTA = "#7a8a5e", "#ccdbb2", "#c67139"
NEUTRAL_300, NEUTRAL_800 = "#dcd3c4", "#474238"

# The mark, in a 100 by 100 box. The two rings' centre lines touch at (90, 50): 50 + 40 = 68 + 22.
OUTER = dict(cx=50, r=40, w=8)
INNER = dict(cx=68, r=22, w=6)
DOT = dict(cx=80, r=7)  # right edge 87 = inner ring's inner edge (68 + 22 - 3)
MARK_TOP, MARK_BOTTOM = 6, 94  # visible extent (outer ring's outer edge)

# Lockup proportions, in units where the wordmark is set at 100.
WORD_SIZE = 100
MARK_TO_CAP = 2.2  # mark height / wordmark cap height
BYLINE_X_TO_WORD_X = 0.35  # byline x-height / wordmark x-height
BYLINE_GAP = 0.40  # wordmark baseline to byline cap top, in wordmark cap heights
TEXT_GAP = 0.30  # mark to text, in mark heights (horizontal lockup)
STACK_GAP = 0.20  # mark to wordmark cap top, in mark heights (stacked lockup)
PAD = 4


def fmt(v):
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


class Face:
    def __init__(self, path, wght=None):
        font = TTFont(path)
        if wght is not None:
            font = instancer.instantiateVariableFont(font, {"wght": wght})
        buf = io.BytesIO()
        font.flavor = None
        font.save(buf)
        self.font = TTFont(io.BytesIO(buf.getvalue()))
        self.hb = hb.Font(hb.Face(buf.getvalue()))
        self.upm = self.font["head"].unitsPerEm
        self.cap = self.font["OS/2"].sCapHeight / self.upm
        self.xh = self.font["OS/2"].sxHeight / self.upm
        self.glyphs = self.font.getGlyphSet()
        self.order = self.font.getGlyphOrder()

    def text(self, s, size, x, baseline):
        """Outlined text with its left ink edge at x: (path data, ink bounds)."""
        buf = hb.Buffer()
        buf.add_str(s)
        buf.guess_segment_properties()
        hb.shape(self.hb, buf, {"kern": True, "liga": True})
        k = size / self.upm
        placed, pen_x = [], 0
        for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
            placed.append((self.order[info.codepoint], pen_x + pos.x_offset, pos.y_offset))
            pen_x += pos.x_advance
        bounds = BoundsPen(self.glyphs)
        for name, gx, gy in placed:
            self.glyphs[name].draw(TransformPen(bounds, (1, 0, 0, 1, gx, gy)))
        xmin, ymin, xmax, ymax = bounds.bounds
        dx = x - xmin * k
        svg = SVGPathPen(self.glyphs, ntos=fmt)
        for name, gx, gy in placed:
            self.glyphs[name].draw(TransformPen(svg, (k, 0, 0, -k, dx + gx * k, baseline - gy * k)))
        ink = (x, baseline - ymax * k, dx + xmax * k, baseline - ymin * k)
        return svg.getCommands(), ink


CAPRASIMO = Face(FONTS / "caprasimo-latin.woff2")
FIGTREE = Face(FONTS / "figtree-latin.woff2", wght=500)


def mark(x, y, scale, outer, inner, dot, dot_ring=False, outer_w=None, inner_w=None, dot_r=None, dot_cx=None):
    """The mark's 100 by 100 box placed at (x, y) and scaled."""
    ow, iw = outer_w or OUTER["w"], inner_w or INNER["w"]
    dr = dot_r or DOT["r"]
    dcx = dot_cx if dot_cx is not None else DOT["cx"]
    parts = [
        f'<circle cx="{OUTER["cx"]}" cy="50" r="{OUTER["r"]}" fill="none" stroke="{outer}" stroke-width="{fmt(ow)}"/>',
        f'<circle cx="{INNER["cx"]}" cy="50" r="{INNER["r"]}" fill="none" stroke="{inner}" stroke-width="{fmt(iw)}"/>',
    ]
    if dot_ring:  # an outline ring with the dot's outer edge, so the background shows through
        sw = 2.5
        parts.append(f'<circle cx="{fmt(dcx)}" cy="50" r="{fmt(dr - sw / 2)}" fill="none" stroke="{dot}" stroke-width="{sw}"/>')
    else:
        parts.append(f'<circle cx="{fmt(dcx)}" cy="50" r="{fmt(dr)}" fill="{dot}"/>')
    if (x, y, scale) == (0, 0, 1):
        return "\n  ".join(parts)
    inner_svg = "\n    ".join(parts)
    return f'<g transform="translate({fmt(x)} {fmt(y)}) scale({fmt(scale)})">\n    {inner_svg}\n  </g>'


def svg_doc(vb, body, w=None, h=None):
    x, y, vw, vh = vb
    w, h = w or vw, h or vh
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{fmt(x)} {fmt(y)} {fmt(vw)} {fmt(vh)}" '
        f'width="{fmt(w)}" height="{fmt(h)}" role="img">\n  <title>{TITLE}</title>\n  {body}\n</svg>\n'
    )


# Sizes derived from the proportions.
CAP = CAPRASIMO.cap * WORD_SIZE
MARK_H = MARK_TO_CAP * CAP
MARK_SCALE = MARK_H / (MARK_BOTTOM - MARK_TOP)
BYLINE_SIZE = BYLINE_X_TO_WORD_X * CAPRASIMO.xh * WORD_SIZE / FIGTREE.xh
BYLINE_CAP = FIGTREE.cap * BYLINE_SIZE


def mark_box(x_left, y_top):
    """Translate for the mark so its visible extent starts at (x_left, y_top)."""
    return x_left - MARK_TOP * MARK_SCALE, y_top - MARK_TOP * MARK_SCALE


def outer_bounds(*boxes):
    x0 = min(b[0] for b in boxes) - PAD
    y0 = min(b[1] for b in boxes) - PAD
    x1 = max(b[2] for b in boxes) + PAD
    y1 = max(b[3] for b in boxes) + PAD
    # Whole units, so the logo sits on the pixel grid at common sizes.
    import math

    x0, y0, x1, y1 = math.floor(x0), math.floor(y0), math.ceil(x1), math.ceil(y1)
    return (x0, y0, x1 - x0, y1 - y0)


def horizontal(word_fill, byline_fill, ring_colours, dot_ring=False):
    mx, my = mark_box(0, 0)
    block = CAP + BYLINE_GAP * CAP + BYLINE_CAP  # wordmark cap top to byline baseline
    top = (MARK_H - block) / 2
    tx = MARK_H + TEXT_GAP * MARK_H
    word_d, word_ink = CAPRASIMO.text("CalmTeams", WORD_SIZE, tx, top + CAP)
    by_d, by_ink = FIGTREE.text("by CalmCampus", BYLINE_SIZE, tx, top + block)
    vb = outer_bounds((0, 0, MARK_H, MARK_H), word_ink, by_ink)
    body = "\n  ".join(
        [
            mark(mx, my, MARK_SCALE, *ring_colours, dot_ring=dot_ring),
            f'<path fill="{word_fill}" d="{word_d}"/>',
            f'<path fill="{byline_fill}" d="{by_d}"/>',
        ]
    )
    return svg_doc(vb, body)


def stacked():
    word_w = CAPRASIMO.text("CalmTeams", WORD_SIZE, 0, 0)[1][2]
    by_w = FIGTREE.text("by CalmCampus", BYLINE_SIZE, 0, 0)[1][2]
    width = max(word_w, by_w, MARK_H)
    cx = width / 2
    mx, my = mark_box(cx - MARK_H / 2, 0)
    base = MARK_H + STACK_GAP * MARK_H + CAP
    word_d, word_ink = CAPRASIMO.text("CalmTeams", WORD_SIZE, cx - word_w / 2, base)
    by_d, by_ink = FIGTREE.text("by CalmCampus", BYLINE_SIZE, cx - by_w / 2, base + BYLINE_GAP * CAP + BYLINE_CAP)
    vb = outer_bounds((cx - MARK_H / 2, 0, cx + MARK_H / 2, MARK_H), word_ink, by_ink)
    body = "\n  ".join(
        [
            mark(mx, my, MARK_SCALE, SAGE_300, SAGE, TERRACOTTA),
            f'<path fill="{INK}" d="{word_d}"/>',
            f'<path fill="{NEUTRAL_800}" d="{by_d}"/>',
        ]
    )
    return svg_doc(vb, body)


def mark_only(outer, inner, dot, **kw):
    return svg_doc((MARK_TOP - PAD, MARK_TOP - PAD, 88 + 2 * PAD, 88 + 2 * PAD), mark(0, 0, 1, outer, inner, dot, **kw))


ICON_RX = 0.224  # corner radius, as a share of the side (iOS style)
ICON_SHARE = 0.62  # mark width, as a share of the side
ICON_NUDGE = -0.01  # the rings and dot weigh to the right: move the mark left by 1% of the side


def icon(side=512, rounded=True, share=ICON_SHARE, **mark_kw):
    extent = 88 if "outer_w" not in mark_kw else 80 + mark_kw["outer_w"]
    scale = share * side / extent
    x = side / 2 + ICON_NUDGE * side - 50 * scale
    y = side / 2 - 50 * scale
    rx = f' rx="{fmt(ICON_RX * side)}"' if rounded else ""
    body = f'<rect width="{side}" height="{side}"{rx} fill="{INK}"/>\n  ' + mark(
        x, y, scale, SAGE_300, CREAM, TERRACOTTA, **mark_kw
    )
    return svg_doc((0, 0, side, side), body)


# Small icon for 16 to 48 px: heavier rings and dot. The dot moves left so it still touches the inner ring.
SMALL = dict(outer_w=11, inner_w=9, dot_r=8.5, dot_cx=INNER["cx"] + INNER["r"] - 9 / 2 - 8.5)

SVGS = {
    "calmteams-mark.svg": mark_only(SAGE_300, SAGE, TERRACOTTA),
    "calmteams-horizontal.svg": horizontal(INK, NEUTRAL_800, (SAGE_300, SAGE, TERRACOTTA)),
    "calmteams-stacked.svg": stacked(),
    "calmteams-horizontal-dark.svg": horizontal(CREAM, NEUTRAL_300, (SAGE_300, SAGE, TERRACOTTA)),
    "calmteams-horizontal-sage-mono.svg": horizontal(CREAM, CREAM, (CREAM, CREAM, CREAM), dot_ring=True),
    "calmteams-mark-outline-black.svg": mark_only(INK, INK, INK, dot_ring=True, outer_w=5, inner_w=4),
    "calmteams-icon.svg": icon(),
    "calmteams-icon-small.svg": icon(share=0.74, **SMALL),
}


def og_svg():
    """1200 by 630 share card: cream, a pale sage circle off the top right, a terracotta circle off the
    bottom, and the horizontal lockup about 720 wide at x = 96, vertically centred. No other text."""
    lock = SVGS["calmteams-horizontal.svg"]
    vb = [float(v) for v in lock.split('viewBox="')[1].split('"')[0].split()]
    width = 720
    height = width * vb[3] / vb[2]
    data = base64.b64encode(lock.encode()).decode()
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">'
        f'<rect width="1200" height="630" fill="{CREAM}"/>'
        f'<circle cx="1200" cy="-40" r="390" fill="{SAGE_300}"/>'
        f'<circle cx="955" cy="605" r="95" fill="{TERRACOTTA}"/>'
        f'<image x="96" y="{fmt((630 - height) / 2)}" width="{width}" height="{fmt(height)}" '
        f'href="data:image/svg+xml;base64,{data}"/></svg>'
    )


RENDER = r"""
import { createRequire } from "node:module";
import fs from "node:fs";
const { chromium } = createRequire(process.argv[2])("@playwright/test");
const jobs = JSON.parse(fs.readFileSync(process.argv[3], "utf8"));
const b = await chromium.launch();
for (const j of jobs) {
  const p = await b.newPage({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: 1 });
  const src = "data:image/svg+xml;base64," + Buffer.from(j.svg).toString("base64");
  await p.setContent(`<html><body style="margin:0;background:transparent"><img src="${src}" width="${j.w}" height="${j.h}" style="display:block"></body></html>`);
  await p.waitForFunction(() => document.images[0].complete);
  await p.screenshot({ path: j.out, omitBackground: true, clip: { x: 0, y: 0, width: j.w, height: j.h } });
  await p.close();
}
await b.close();
"""


def render(jobs):
    with tempfile.TemporaryDirectory() as tmp:
        script = pathlib.Path(tmp) / "render.mjs"
        script.write_text(RENDER)
        for j in jobs:
            j["out"] = str(pathlib.Path(tmp) / j["name"])
        (pathlib.Path(tmp) / "jobs.json").write_text(json.dumps(jobs))
        subprocess.run(["node", str(script), str(ROOT / "package.json"), str(pathlib.Path(tmp) / "jobs.json")], check=True)
        return {j["name"]: Image.open(j["out"]).copy() for j in jobs}


def save_png(img, path, mode="RGBA"):
    img.convert(mode).save(path, optimize=True)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, text in SVGS.items():
        (OUT / name).write_text(text)
    big, small = SVGS["calmteams-icon.svg"], SVGS["calmteams-icon-small.svg"]
    jobs = [dict(name=f"fav{s}.png", svg=small if s <= 48 else big, w=s, h=s) for s in (16, 32, 48, 192, 512)]
    jobs.append(dict(name="apple.png", svg=icon(side=180, rounded=False), w=180, h=180))
    jobs.append(dict(name="og.png", svg=og_svg(), w=1200, h=630))
    img = render(jobs)
    for s in (32, 48, 192, 512):
        save_png(img[f"fav{s}.png"], OUT / f"calmteams-favicon-{s}.png")
    save_png(img["apple.png"], OUT / "calmteams-app-icon-180.png", "RGB")
    og = img["og.png"].convert("RGB")
    og.save(OUT / "calmteams-og.png", optimize=True)
    if (OUT / "calmteams-og.png").stat().st_size > 120_000:
        og.quantize(256).save(OUT / "calmteams-og.png", optimize=True)
    ico = [img[f"fav{s}.png"].convert("RGBA") for s in (16, 32, 48)]
    ico[2].save(OUT / "calmteams-favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)], append_images=ico[:2])
    print("wrote", len(SVGS), "SVGs, 7 rasters to", OUT.relative_to(ROOT))


if __name__ == "__main__":
    main()
