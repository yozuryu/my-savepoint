#!/bin/sh
# Screenshots of the mockup into samples/. Needs the repo root served on :8765 (python3 -m http.server 8765).
# usage: ./shoot.sh <name> <css width> "<query>"      e.g. ./shoot.sh 2017-a-450 450 "y=2017"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
cd "$(dirname "$0")"
Q=$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))' "still=1&$3")
URL="http://localhost:8765/backlog/memory-card-timeline/frame.html?w=$2&q=$Q"
WIN=$2; [ "$WIN" -lt 500 ] && WIN=500
H=$("$CHROME" --headless=new --disable-gpu --window-size=$WIN,900 --virtual-time-budget=9000 --dump-dom "$URL" 2>/dev/null | grep -o 'data-h="[0-9]*"' | grep -o '[0-9]*')
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 --window-size=$WIN,${H:-1600} --virtual-time-budget=9000 --screenshot="samples/$1.png" "$URL" >/dev/null 2>&1
sips -c $((H * 2)) $(($2 * 2)) "samples/$1.png" >/dev/null 2>&1
echo "$1 ${2}x${H}"
