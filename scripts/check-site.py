#!/usr/bin/env python3
"""Site checks, run by CI and by hand:  python3 scripts/check-site.py

1. Every local href/src in site/**/*.html points at a file that exists
   (root-relative paths resolve against site/; /assets/icons.svg#id must name a symbol in it).
2. Nothing loads from another host: no external scripts, styles, fonts, frames or images in
   any page or stylesheet. Plain links (<a href>) are fine.
3. No inline code: no <script> without src (JSON-LD data blocks excepted), no <style>, no
   style="" or on*="" attributes. The CSP in vercel.json allows none of them.
4. Every page has the same header and footer links (aria-current and ../ prefixes aside).
5. Wording: every page carries the disclaimer; no "early signs", "stop burnout",
   "detect(s)" or em dashes in visible text.
"""
import pathlib, re, sys

root = pathlib.Path(__file__).resolve().parent.parent
site = root / "site"
pages = sorted(site.rglob("*.html"))
icons = set(re.findall(r'<symbol id="([^"]+)"', (site / "assets/icons.svg").read_text()))
bad = []

def rel(p):
    return p.relative_to(root)

def resolves(page, ref):
    path, _, frag = ref.partition("#")
    path = path.split("?")[0]
    if not path:
        return True
    target = site / path.lstrip("/") if path.startswith("/") else page.parent / path
    if target.is_dir():
        target = target / "index.html"
    if not target.exists():
        return False
    if target.resolve() == (site / "assets/icons.svg").resolve() and frag:
        return frag in icons
    return True

BANNED = [r"early signs?", r"stop(?:ping)? burnout", r"\bdetects?\b", "—"]
DISCLAIMER = "We are students, not medical professionals"

def chrome(text, tag):
    m = re.search(rf"<{tag}\b.*?</{tag}>", text, re.S)
    if not m:
        return None
    links = re.findall(r"<a\b[^>]*>.*?</a>", m.group(0), re.S)
    return [re.sub(r'\s+aria-current="page"', "", a).replace('"../', '"') for a in links]

reference = {}
for page in pages:
    text = page.read_text()
    for ref in re.findall(r'(?:href|src|srcset)="([^"]+)"', text):
        if re.match(r"(https?:|mailto:|tel:|data:|#)", ref):
            continue
        if not resolves(page, ref):
            bad.append(f"{rel(page)}: missing {ref}")
    for tag in re.findall(r"<(?:script|link|img|iframe|source|video|audio|embed|object)\b[^>]*>", text):
        if re.search(r'rel="(?:canonical|alternate)"', tag):
            continue  # names the page's own address; loads nothing
        for url in re.findall(r'(?:src|href|srcset|data)="(https?://[^"]+)"', tag):
            bad.append(f"{rel(page)}: external resource {url}")
    for tag in re.findall(r"<script\b[^>]*>", text):
        if "src=" not in tag and 'type="application/ld+json"' not in tag:
            bad.append(f"{rel(page)}: inline script")
    if re.search(r"<style\b", text):
        bad.append(f"{rel(page)}: <style> block")
    for attr in re.findall(r'\s(style|on[a-z]+)="', text):
        bad.append(f"{rel(page)}: inline {attr}= attribute")
    for tag in ("header", "footer"):
        links = chrome(text, tag)
        if links is None:
            bad.append(f"{rel(page)}: no <{tag}>")
        elif reference.setdefault(tag, (page, links))[1] != links:
            bad.append(f"{rel(page)}: <{tag}> links differ from {rel(reference[tag][0])}")
    visible = re.sub(r"\s+", " ", re.sub(r"<script\b.*?</script>|<[^>]+>", " ", text, flags=re.S))
    if DISCLAIMER not in visible:
        bad.append(f"{rel(page)}: missing the disclaimer")
    for pat in BANNED:
        if re.search(pat, visible, re.I):
            bad.append(f"{rel(page)}: banned wording /{pat}/")

for css in site.rglob("*.css"):
    text = css.read_text()
    for url in re.findall(r"url\(\s*['\"]?(https?:[^)'\"]+)", text):
        bad.append(f"{rel(css)}: external url() {url}")
    for url in re.findall(r"@import\s+(?:url\()?['\"]?(https?:[^)'\";]+)", text):
        bad.append(f"{rel(css)}: external @import {url}")

for js in site.rglob("*.js"):
    for url in re.findall(r"""(?:import\s[^;]*from\s+|import\(|fetch\()\s*['"`](https?://[^'"`]+)""", js.read_text()):
        bad.append(f"{rel(js)}: external import/fetch {url}")

print("\n".join(bad) or f"ok ({len(pages)} pages)")
sys.exit(1 if bad else 0)
