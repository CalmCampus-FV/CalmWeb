#!/usr/bin/env bash
# Renders research/dossier/dossier.html to public/evidence-dossier.pdf.
# Needs WeasyPrint 70 or later: `brew install weasyprint` (macOS) or `pip install weasyprint`.
set -euo pipefail
cd "$(dirname "$0")/.."

command -v weasyprint >/dev/null || {
  echo "weasyprint not found: brew install weasyprint, or pip install weasyprint" >&2
  exit 1
}

# The dossier uses no em or en dashes (commas, colons, hyphens or "to" instead).
if grep -nE '—|–|&[mn]dash;' research/dossier/dossier.html; then
  echo "em or en dash in research/dossier/dossier.html" >&2
  exit 1
fi

weasyprint research/dossier/dossier.html public/evidence-dossier.pdf
echo "wrote public/evidence-dossier.pdf"
