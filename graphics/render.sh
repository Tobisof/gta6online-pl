#!/usr/bin/env bash
# Renderuje grafiki z graphics/src/*.html do PNG (headless Chrome).
set -euo pipefail
cd "$(dirname "$0")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
render() { # src out width height
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --virtual-time-budget=6000 --window-size="$3,$4" --screenshot="$PWD/$2" "file://$PWD/src/$1" >/dev/null 2>&1
  echo "$2 ($3x$4)"
}
render banner.html    youtube/banner-2560x1440.png    2560 1440
render thumbnail.html youtube/thumbnail-1280x720.png  1280 720
render avatar.html    youtube/avatar-800x800.png      800  800
render og.html        ../assets/og-image.png          1200 630
magick youtube/avatar-800x800.png -resize 256x256 ../assets/avatar.png
