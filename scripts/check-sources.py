#!/usr/bin/env python3
"""Check that every source in research/index.csv can still be reached:  python3 scripts/check-sources.py

- A DOI is checked against the DOI registry (doi.org's handle API), which says whether the DOI
  exists without depending on the publisher's website (many publishers refuse automated requests).
- The URL column is fetched directly when it is not a doi.org link (the site links to the URL
  when there is one). An unregistered DOI only fails when the row has no other working URL.
- 404, 410, DNS errors and timeouts count as broken; 401, 403 and 429 mean the site refuses
  automated requests and are reported as "could not check" without failing.

Exit code 1 when a source is broken. With --markdown, prints a report for a GitHub issue.
"""
import csv, json, pathlib, sys, urllib.error, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor

ROOT = pathlib.Path(__file__).resolve().parent.parent
UA = "Mozilla/5.0 (compatible; source-link-check)"
BLOCKED = {401, 403, 405, 429}


def fetch(url, method="GET"):
    req = urllib.request.Request(url, method=method, headers={"User-Agent": UA, "Accept": "*/*"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status, r.read(200_000) if method == "GET" else b""
    except urllib.error.HTTPError as e:
        return e.code, b""
    except Exception as e:  # DNS failure, timeout, TLS error
        return None, str(e).encode()


def check(row):
    """Returns (id, label, status, detail) with status "ok", "broken" or "unchecked"."""
    sid, doi, url = row["id"], row["DOI"].strip(), row["URL"].strip()
    dead_doi = ""
    label = f'{row["authors"].split(",")[0]} {row["year"]}'
    if doi:
        code, body = fetch(f"https://doi.org/api/handles/{urllib.parse.quote(doi, safe='/')}")
        registered = code == 200 and json.loads(body or b"{}").get("responseCode") == 1
        has_url = url and not url.startswith("https://doi.org/")
        if code == 404 and not has_url:
            return sid, label, "broken", f"DOI {doi} is not registered and the row has no other URL"
        if not registered:
            note = f"DOI {doi} is not registered" if code == 404 else f"DOI registry answered {code}"
            if not has_url:
                return sid, label, "unchecked", note
            dead_doi = note
    if url and not url.startswith("https://doi.org/"):
        code, detail = fetch(url)
        if code is None:
            return sid, label, "broken", f"{url}: {detail.decode(errors='replace')[:120]}"
        if code in BLOCKED:
            return sid, label, "unchecked", f"{url} refuses automated requests ({code})"
        if code >= 400:
            return sid, label, "broken", f"{url} answered {code}"
    if not doi and not url:
        return sid, label, "broken", "no DOI and no URL"
    if dead_doi:
        return sid, label, "unchecked", f"{dead_doi}; the URL works and is what the site links to"
    return sid, label, "ok", ""


rows = list(csv.DictReader(open(ROOT / "research/index.csv", encoding="utf-8")))
with ThreadPoolExecutor(8) as pool:
    results = sorted(pool.map(check, rows), key=lambda r: int(r[0]))
broken = [r for r in results if r[2] == "broken"]
unchecked = [r for r in results if r[2] == "unchecked"]

if "--markdown" in sys.argv:
    print(f"The weekly source check found **{len(broken)} broken** of {len(results)} sources in `research/index.csv`.\n")
    print("Fix the row (new DOI or URL), and the page that cites it if the source changed. Close this issue when done.\n")
    for sid, label, _, detail in broken:
        print(f"- [ ] Row {sid} ({label}): {detail}")
    if unchecked:
        print("\nCould not be checked automatically (the site refuses bots); not counted as broken:\n")
        for sid, label, _, detail in unchecked:
            print(f"- Row {sid} ({label}): {detail}")
else:
    for sid, label, status, detail in results:
        if status != "ok":
            print(f"{status:9} row {sid} ({label}): {detail}")
    print(f"{len(results) - len(broken) - len(unchecked)} ok, {len(unchecked)} could not be checked, {len(broken)} broken")

sys.exit(1 if broken else 0)
