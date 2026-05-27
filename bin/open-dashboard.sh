#!/bin/bash
# Start PM OS dashboard in the background and open the browser.
# Usage: double-click "Open PM OS Dashboard.command" or run: bin/open-dashboard.sh

set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DASHBOARD="$ROOT/dashboard"
LOG="/tmp/pm-os-dashboard.log"
PIDFILE="/tmp/pm-os-dashboard.pid"

if [ -x "$HOME/.local/node-v22.11.0-darwin-arm64/bin/npm" ]; then
  export PATH="$HOME/.local/node-v22.11.0-darwin-arm64/bin:$PATH"
fi

if ! command -v npm &>/dev/null; then
  osascript -e 'display alert "PM OS" message "Node.js/npm not found. Run bin/setup.sh or install Node 20+."'
  exit 1
fi

# Already running
if [ -f "$PIDFILE" ] && kill -0 "$(cat "$PIDFILE")" 2>/dev/null; then
  open "http://localhost:3000"
  exit 0
fi

if lsof -ti :3000 &>/dev/null; then
  open "http://localhost:3000"
  exit 0
fi

if [ ! -d "$DASHBOARD/node_modules" ]; then
  (cd "$DASHBOARD" && npm install) >>"$LOG" 2>&1
fi

cd "$DASHBOARD"
nohup npm run dev >>"$LOG" 2>&1 &
echo $! >"$PIDFILE"

for _ in $(seq 1 30); do
  if curl -sf "http://localhost:3000" >/dev/null 2>&1; then
    open "http://localhost:3000"
    exit 0
  fi
  sleep 0.5
done

open "http://localhost:3000"
osascript -e 'display alert "PM OS" message "Dashboard is starting. If the page is empty, wait a few seconds and refresh."'
