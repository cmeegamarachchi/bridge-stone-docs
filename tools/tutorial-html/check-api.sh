#!/bin/bash
# Refuses (exit 1) unless the API on port 8000 is the one scratch.sh started, on rosters_tutorial.
# The screenshot script runs this first, so it can never change the development database.
HERE="$(cd "$(dirname "$0")" && pwd)"
pid=$(cat "$HERE/out/api.pid" 2>/dev/null)
[ -n "$pid" ] && kill -0 "$pid" 2>/dev/null || { echo "No scratch API running: run ./scratch.sh start" >&2; exit 1; }
db=$(tr '\0' '\n' < "/proc/$pid/environ" | sed -n 's/^ROSTERS_DB_NAME=//p')
code=$(curl -s -o /dev/null -w "%{http_code}" localhost:8000/api/v1/me)
echo "scratch API pid $pid, database ${db:-rosters}, HTTP $code"
[ "$db" = "rosters_tutorial" ] && [ "$code" = "200" ]
