#!/usr/bin/env python3
"""Checks on the built site (dist/), run by CI and by `npm run verify`:

1. Every local href/src points at a file that exists in dist/
   (/assets/icons.svg#id must name a symbol in the sprite).
2. Nothing loads from another host: no external scripts, styles, fonts, frames or images in
   any page or stylesheet. Plain links (<a href>) are fine. One exception: Trustpilot's widget script
   (ALLOWED_SCRIPT), as a <script src> with exactly that address.
3. No inline code: no <script> without src (JSON-LD data blocks excepted), no <style>, no
   style="" or on*="" attributes. The CSP in vercel.json allows none of them.
4. Languages: <html lang> matches the folder (/fr/..., /nl/..., English at the root), and every
   language alternate (hreflang) points at a page that exists.
5. Wording: every page carries the disclaimer in its language; no banned wording and no em dashes
   in visible text.
6. SEO: every page has a title, description and og:image; normal pages are indexable with the right
   canonical address and are all in the sitemap; the 404 page is noindex; the sitemap lists no missing page.
7. Brand: the CalmTeams SVGs hold only shapes (no script, style, metadata, fonts or outside addresses)
   and each is titled "CalmTeams by CalmCampus".
"""
import pathlib, re, sys

root = pathlib.Path(__file__).resolve().parent.parent
dist = root / "dist"
if not dist.is_dir():
    sys.exit("dist/ not found: run `npm run build` first")
pages = sorted(p for p in dist.rglob("*.html"))
icons = set(re.findall(r'<symbol id="([^"]+)"', (dist / "assets/icons.svg").read_text()))
bad = []

# The opening words of the disclaimer, per language. A translation must start the disclaimer with these.
DISCLAIMER = {
    "en": "We are students, not medical professionals",
    "fr": "Nous sommes des étudiants, pas des professionnels de la santé",
    "nl": "Wij zijn studenten, geen zorgprofessionals",
}
# The only file a page may load from another host: Trustpilot's Review Collector (src/components/TrustpilotWidget.astro).
ALLOWED_SCRIPT = "https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js"
# Medical-claim wording we never use, in any language, plus the em dash.
BANNED = {
    "en": [r"early signs?", r"stop(?:ping)? burnout", r"\bdetects?\b"],
    "fr": [r"signes? précoces?", r"(?:stopper|arrêter|empêcher) le burn-?out", r"\bdétecte(?:r|nt)?\b"],
    "nl": [r"vroege (?:signalen|tekenen)", r"burn-?out (?:stoppen|voorkomen)", r"\bdetecteer(?:t|en)?\b"],
    "*": ["—"],
}


def rel(p):
    return p.relative_to(root)


def lang_of(page):
    first = page.relative_to(dist).parts[0]
    return first if first in DISCLAIMER and first != "en" else "en"


def resolves(page, ref):
    path, _, frag = ref.partition("#")
    path = path.split("?")[0]
    if not path:
        return True
    target = dist / path.lstrip("/") if path.startswith("/") else page.parent / path
    if target.is_dir():
        target = target / "index.html"
    if not target.exists():
        return False
    if target.resolve() == (dist / "assets/icons.svg").resolve() and frag:
        return frag in icons
    return True


for page in pages:
    text = page.read_text()
    is404 = page == dist / "404.html"
    if not is404 and (page.name != "index.html" or page.parent == dist / "_astro"):
        bad.append(f"{rel(page)}: pages must be folder/index.html")
    # SEO: normal pages are indexable with a canonical address; the 404 page is not indexed.
    robots = re.search(r'<meta name="?robots"? content="([^"]*)"', text)
    if is404:
        if not robots or "noindex" not in robots.group(1):
            bad.append(f"{rel(page)}: the 404 page must be noindex")
    else:
        if robots and "noindex" in robots.group(1):
            bad.append(f"{rel(page)}: noindex on a page that should be in search results")
        canon = re.search(r'<link rel="?canonical"? href="?(https://calmcampus\.app/[^"\s>]*)', text)
        expected = "https://calmcampus.app/" + str(page.parent.relative_to(dist)).replace(".", "").strip("/")
        expected = expected.rstrip("/") + "/"
        if not canon or canon.group(1) != expected:
            bad.append(f"{rel(page)}: canonical should be {expected}")
        for tag in ("<title>", 'name="description"', 'property="og:image"'):
            if tag not in text and tag.replace('"', "") not in text:
                bad.append(f"{rel(page)}: missing {tag}")
    for ref in re.findall(r'(?:href|src|srcset)="([^"]+)"', text):
        if re.match(r"(https?:|mailto:|tel:|data:|#)", ref):
            continue
        if not resolves(page, ref):
            bad.append(f"{rel(page)}: missing {ref}")
    for tag in re.findall(r"<(?:script|link|img|iframe|source|video|audio|embed|object)\b[^>]*>", text):
        if re.search(r'rel="?(?:canonical|alternate)', tag):
            continue  # names a page address; loads nothing
        for url in re.findall(r'(?:src|href|srcset|data)="?(https?://[^"\s>]+)', tag):
            if tag.startswith("<script") and url == ALLOWED_SCRIPT:
                continue
            bad.append(f"{rel(page)}: external resource {url}")
    for tag in re.findall(r"<script\b[^>]*>", text):
        if "src=" not in tag and not re.search(r'type="?application/ld\+json', tag):
            bad.append(f"{rel(page)}: inline script")
    if re.search(r"<style\b", text):
        bad.append(f"{rel(page)}: <style> block")
    for attr in re.findall(r'\s(style|on[a-z]+)=', text):
        bad.append(f"{rel(page)}: inline {attr}= attribute")

    lang = lang_of(page)
    m = re.search(r'<html[^>]*\slang="?([a-z-]+)', text)
    if not m or m.group(1) != lang:
        bad.append(f"{rel(page)}: <html lang> should be {lang}")
    for alt in re.findall(r'<link rel="?alternate"? hreflang="?[a-z-]+"? href="?https://calmcampus\.app(/[^"\s>]*)', text):
        if not resolves(page, alt):
            bad.append(f"{rel(page)}: language alternate {alt} does not exist")

    visible = re.sub(r"\s+", " ", re.sub(r"<script\b.*?</script>|<[^>]+>", " ", text, flags=re.S))
    visible = visible.replace("&#39;", "'").replace("&amp;", "&")
    if DISCLAIMER[lang] not in visible:
        bad.append(f"{rel(page)}: missing the disclaimer")
    for pat in BANNED[lang] + BANNED["*"]:
        if re.search(pat, visible, re.I):
            bad.append(f"{rel(page)}: banned wording /{pat}/")

# Every address in the sitemap is a built page, and every indexable page is in the sitemap.
listed = set()
for sm in dist.glob("sitemap-*.xml"):
    listed |= set(re.findall(r"<loc>https://calmcampus\.app(/[^<]*)</loc>", sm.read_text()))
listed -= {"/sitemap-0.xml"}
for loc in sorted(listed):
    if not (dist / loc.lstrip("/") / "index.html").exists():
        bad.append(f"sitemap lists {loc}, which is not a page")
for page in pages:
    if page.name == "index.html":
        loc = "/" + str(page.parent.relative_to(dist)).replace(".", "").strip("/")
        loc = loc.rstrip("/") + "/"
        if loc not in listed:
            bad.append(f"{rel(page)}: not in the sitemap")

for css in dist.rglob("*.css"):
    text = css.read_text()
    for url in re.findall(r"url\(\s*['\"]?(https?:[^)'\"]+)", text):
        bad.append(f"{rel(css)}: external url() {url}")
    for url in re.findall(r"@import\s+(?:url\()?['\"]?(https?:[^)'\";]+)", text):
        bad.append(f"{rel(css)}: external @import {url}")

# External module or fetch in JS: `... from "https://..."` (import and export), bare
# `import "https://..."`, `import("https://...")` and `fetch("https://...")`. Each alternative is a
# fixed word followed by one \s*, so matching stays linear even on long minified files.
EXTERNAL_JS = re.compile(r"""(?:\bfrom|\bimport\(?|\bfetch\()\s*['"`](https?://[^'"`]+)""")
for sample, want in [
    ('import x from "https://cdn.example/x.js";', "https://cdn.example/x.js"),
    ("import{a as b}from'https://cdn.example/a.js'", "https://cdn.example/a.js"),
    ('import {\n  a,\n  b\n} from "http://cdn.example/m.js"', "http://cdn.example/m.js"),
    ("export * from `https://cdn.example/e.js`", "https://cdn.example/e.js"),
    ('import "https://cdn.example/side.js"', "https://cdn.example/side.js"),
    ('const m = await import( "https://cdn.example/d.js")', "https://cdn.example/d.js"),
    ("fetch('https://api.example/v1')", "https://api.example/v1"),
    ('import x from "./x.js"; fetch("/api"); import("./y.js")', None),
    ('const s = "imported from somewhere"; import y from "/assets/y.js"', None),
    ("x".join(["import a"] * 20000) + ";", None),
]:
    found = EXTERNAL_JS.findall(sample)
    if found != ([want] if want else []): raise AssertionError(f"EXTERNAL_JS self-test failed on {sample[:60]!r}: {found}")

for js in dist.rglob("*.js"):
    for url in EXTERNAL_JS.findall(js.read_text()):
        bad.append(f"{rel(js)}: external import/fetch {url}")

# CalmTeams brand SVGs: shapes and outlined text only, shown through <img>.
for svg in sorted((dist / "assets/brand").glob("calmteams-*.svg")):
    text = svg.read_text()
    for pat in (r"<script", r"<style", r"<metadata", r"font-family", r"<text\b", r"<image\b"):
        if re.search(pat, text, re.I):
            bad.append(f"{rel(svg)}: contains {pat}")
    for url in re.findall(r"https?://[^\s\"'<>)]+", text):
        if url != "http://www.w3.org/2000/svg":
            bad.append(f"{rel(svg)}: outside address {url}")
    if "<title>CalmTeams by CalmCampus</title>" not in text:
        bad.append(f"{rel(svg)}: missing <title>CalmTeams by CalmCampus</title>")

print("\n".join(bad) or f"ok ({len(pages)} pages)")
sys.exit(1 if bad else 0)
