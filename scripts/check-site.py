#!/usr/bin/env python3
"""Checks on the built site (dist/), run by CI and by `npm run verify`:

1. Every local href/src points at a file that exists in dist/
   (/assets/icons.svg#id must name a symbol in the sprite).
2. Nothing loads from another host: no external scripts, styles, fonts, frames or images in
   any page or stylesheet. Plain links (<a href>) are fine.
3. No inline code: no <script> without src (JSON-LD data blocks excepted), no <style>, no
   style="" or on*="" attributes. The CSP in vercel.json allows none of them.
4. Languages: <html lang> matches the folder (/fr/..., /nl/..., English at the root), and every
   language alternate (hreflang) points at a page that exists.
5. Wording: every page carries the disclaimer in its language; no banned wording and no em dashes
   in visible text.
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
    if page.name != "index.html" or page.parent == dist / "_astro":
        bad.append(f"{rel(page)}: pages must be folder/index.html")
    for ref in re.findall(r'(?:href|src|srcset)="([^"]+)"', text):
        if re.match(r"(https?:|mailto:|tel:|data:|#)", ref):
            continue
        if not resolves(page, ref):
            bad.append(f"{rel(page)}: missing {ref}")
    for tag in re.findall(r"<(?:script|link|img|iframe|source|video|audio|embed|object)\b[^>]*>", text):
        if re.search(r'rel="?(?:canonical|alternate)', tag):
            continue  # names a page address; loads nothing
        for url in re.findall(r'(?:src|href|srcset|data)="?(https?://[^"\s>]+)', tag):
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

for css in dist.rglob("*.css"):
    text = css.read_text()
    for url in re.findall(r"url\(\s*['\"]?(https?:[^)'\"]+)", text):
        bad.append(f"{rel(css)}: external url() {url}")
    for url in re.findall(r"@import\s+(?:url\()?['\"]?(https?:[^)'\";]+)", text):
        bad.append(f"{rel(css)}: external @import {url}")

for js in dist.rglob("*.js"):
    for url in re.findall(r"""(?:import\s[^;]*from\s*|import\(|fetch\()\s*['"`](https?://[^'"`]+)""", js.read_text()):
        bad.append(f"{rel(js)}: external import/fetch {url}")

print("\n".join(bad) or f"ok ({len(pages)} pages)")
sys.exit(1 if bad else 0)
