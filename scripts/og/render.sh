#!/usr/bin/env bash
# Renders the social preview images into public/ with headless Chrome.
# Usage: scripts/og/render.sh   (set CHROME=/path/to/chrome to use another browser)
set -euo pipefail
cd "$(dirname "$0")/../.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
TEMPLATE="file://$PWD/scripts/og/template.html"

render() { # variant width height output
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --virtual-time-budget=4000 --window-size="$2,$3" --screenshot="$PWD/public/$4" "$TEMPLATE?v=$1" 2>/dev/null
  echo "public/$4 ($2×$3)"
}
render wide 1200 630 og-image.png
render square 1200 1200 og-image-square.png
