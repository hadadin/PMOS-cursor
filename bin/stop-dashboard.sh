#!/bin/bash
# Stop the background PM OS dashboard server.

PIDFILE="/tmp/pm-os-dashboard.pid"

if [ -f "$PIDFILE" ]; then
  PID=$(cat "$PIDFILE")
  if kill -0 "$PID" 2>/dev/null; then
    kill "$PID" 2>/dev/null || true
  fi
  rm -f "$PIDFILE"
fi

# Also free port 3000 if something else from this project is listening
lsof -ti :3000 2>/dev/null | xargs kill 2>/dev/null || true

echo "PM OS dashboard stopped."
