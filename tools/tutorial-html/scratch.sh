#!/bin/bash
# The scratch copy of Rosters that the screenshots are taken on.
#
#   ./scratch.sh start   (Re)create the database rosters_tutorial, load the sample data, and run the API on port 8000.
#   ./scratch.sh stop    Stop that API and drop the database.
#
# Never touches the development database `rosters`. Runs in the roster-manager dev container, with
# `docker compose up -d db redis` running there. Set ROSTER_MANAGER if roster-manager is not at
# /workspaces/roster-manager.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
RM="${ROSTER_MANAGER:-/workspaces/roster-manager}"
PIDFILE="$HERE/out/api.pid"
DB=rosters_tutorial

stop_api() {
  if [ -f "$PIDFILE" ] && kill -0 "$(cat "$PIDFILE")" 2>/dev/null; then kill "$(cat "$PIDFILE")"; sleep 2; fi
  rm -f "$PIDFILE"
}
psql() { (cd "$RM" && docker compose exec -T db psql -U postgres -q -v ON_ERROR_STOP=1 "$@"); }

case "${1:-}" in
  start)
    stop_api
    if curl -s -o /dev/null localhost:8000/api/v1/me; then
      echo "Port 8000 is used by another program (perhaps the hot-reload API). Stop it first." >&2; exit 1
    fi
    psql -c "DROP DATABASE IF EXISTS $DB WITH (FORCE);" -c "CREATE DATABASE $DB OWNER rosters;" -c "REVOKE ALL ON DATABASE $DB FROM PUBLIC;"
    cd "$RM/backend"
    export ROSTERS_ENVIRONMENT=development ROSTERS_AUTH_MODE=dev ROSTERS_DB_NAME=$DB
    ROSTERS_DB_PASSWORD="$(grep '^ROSTERS_DB_PASSWORD=' ../.env | cut -d= -f2-)"; export ROSTERS_DB_PASSWORD
    .venv/bin/alembic upgrade head >/dev/null
    .venv/bin/python -m rosters.seed --no-shift | tail -1   # the dates the tutorials use
    mkdir -p "$HERE/out"
    nohup .venv/bin/uvicorn rosters.api.main:app --port 8000 > "$HERE/out/api.log" 2>&1 &
    echo $! > "$PIDFILE"
    sleep 4
    "$HERE/check-api.sh"
    ;;
  stop)
    stop_api
    psql -c "DROP DATABASE IF EXISTS $DB WITH (FORCE);"
    echo "Stopped the scratch API and dropped $DB."
    ;;
  *) echo "Usage: $0 start|stop" >&2; exit 2 ;;
esac
