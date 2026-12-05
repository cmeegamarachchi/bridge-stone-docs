# Development sign-in: use Rosters as any account without Entra ID

| | |
|---|---|
| **For** | Engineers and testers who work on Rosters on their own computer |
| **Time** | 5 minutes |
| **You need** | The roster-manager project and its development container. No Entra ID set-up. |
| **Use only in** | Development and test. Rosters refuses this mode everywhere else (section 8). |

## Summary

In development mode, Rosters does not use Entra ID: you choose any account of the sample data from a list and use Rosters with exactly that account's permissions.
Start the stack without `compose.entra.yaml`, open <http://localhost:8080>, and choose an account; **Switch user** in the user menu changes to another one.

Run these commands in the **roster-manager** folder, in the development container:

```bash
# Start the stack in development mode (and stop oauth2-proxy if it still runs).
unset COMPOSE_FILE
docker compose up --build -d --remove-orphans

# Check: this lists the accounts. {"detail":"Not found"} means the stack is still in Entra ID mode.
curl -s http://localhost:8080/auth/dev/accounts

# Back to Entra ID sign-on later:
docker compose -f compose.yaml -f compose.override.yaml -f compose.entra.yaml up -d --build --force-recreate
```

The rest of this guide explains each step in detail.

## What you will learn

- How to start the stack **without** Entra ID sign-on.
- How to sign in as **any** account of the sample data, and switch between accounts, in the browser.
- How to do the same from the command line, so scripts and AI assistants (for example Claude Code) can call the API as any person.
- How to go back to Entra ID sign-on.
- Why this mode cannot reach production.

## 1. The idea

Rosters has two ways to know who is using it. The setting `ROSTERS_AUTH_MODE` chooses one:

| | `dev` (development sign-in) | `proxy` (Entra ID sign-on) |
|---|---|---|
| Who decides who you are | **You**: you choose an account from a list | Microsoft Entra ID, through oauth2-proxy ([guide 01](01-entra-id-architecture.md)) |
| Start command | `docker compose up --build -d` | The same command with `compose.entra.yaml` ([guide 02](02-entra-id-setup-tutorial.md)) |
| Change to another person | **Switch user** in the user menu | Sign out, then sign in as another Entra ID user |
| Allowed in | Development and test only | Every environment |

In both modes, **the permissions come from the Rosters account**. When you choose "Casey Morgan" in development mode, Rosters loads Casey's roles and teams from the database, exactly as it does when Casey signs in through Entra ID. So what you see in development mode is what that person sees in production. Only the way you prove who you are is different.

Choosing an account is a kind of **impersonation**: you act as that person, with their permissions and nothing more. The audit log records the actions under that account.

The sample data has these accounts ([full data set](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/sample-data-riotinto-control-room.md)):

| Account (username) | Name | Rosters role | Good for testing |
|---|---|---|---|
| `jordan.lee@riotinto.test` | Jordan Lee | Administrator | Accounts, roles, site configuration |
| `casey.morgan@riotinto.test` | Casey Morgan | Supervisor (Rail Controllers, Yard Planners) | Planning, validation, publication |
| `taylor.reid@riotinto.test` | Taylor Reid | Supervisor (IS Team, Health and Safety, Admin) | Team scopes: a supervisor who must **not** see Casey's teams |
| `priya.nair@riotinto.test` | Priya Nair | Worker (linked to RT001) | The worker's own roster, privacy rules |
| `daniel.murphy@riotinto.test` | Daniel Murphy | Worker (linked to RT006) | A second worker |
| `quinn.harper@riotinto.test` | Quinn Harper | Auditor (custom role) | Read-only access, the audit log |

## 2. How it works

```mermaid
sequenceDiagram
    autonumber
    participant B as Browser
    participant N as nginx
    participant A as api (ROSTERS_AUTH_MODE=dev)
    participant D as Database

    B->>N: GET /auth/dev/accounts
    N->>A: (no sign-on check, X-Auth-Request-* headers removed)
    A->>D: Active accounts with a role
    A-->>B: List of accounts
    B->>N: POST /auth/dev/sign-in {"account_id": "..."}
    N->>A: POST /auth/dev/sign-in
    A-->>B: 204 + Set-Cookie rosters_session (signed)
    B->>N: GET /api/v1/me (with cookie)
    N->>A: GET /api/v1/me
    A->>A: Check the cookie signature
    A->>D: Load the account, its roles and teams
    A-->>B: The person, roles and permissions
```

- **nginx** uses the configuration without sign-on (`deploy/nginx/identity/none/`). It does not ask oauth2-proxy anything, and it removes any `X-Auth-Request-*` header that a browser sends, so nobody can pretend to be signed in with Entra ID.
- **`GET /auth/dev/accounts`** lists the active accounts that have at least one role.
- **`POST /auth/dev/sign-in`** with an account ID sets the cookie `rosters_session`. The cookie holds the organisation ID and the account ID, signed with the session secret (HMAC-SHA256). The API checks the signature on every request, so you cannot change the account by editing the cookie. The cookie is `HttpOnly` and `SameSite=Strict`.
- **Without any cookie**, the API uses the account named in `ROSTERS_DEV_USER_EMAIL` (default `casey.morgan@riotinto.test`). So a quick `curl` without signing in works as Casey Morgan.
- **`POST /auth/sign-out`** sets an **empty** cookie. An empty cookie means "signed out", so the API then answers `401` and does **not** fall back to the default account.
- In proxy mode, both `/auth/dev/...` routes answer `404`.

The code is in roster-manager: `backend/rosters/api/features/session/routes.py` (the routes) and `backend/rosters/api/common/auth.py` (the cookie and the current user).

> **Python note.** HMAC is a "keyed hash": `hmac.new(key, message, hashlib.sha256).hexdigest()` gives a code that only someone with the key can compute. The API computes the code again for every cookie and compares it with `hmac.compare_digest`, which takes the same time for every input, so an attacker cannot guess the code one character at a time.

## 3. Start the stack in development mode

Run these commands in the **roster-manager** folder, in the development container:

```bash
unset COMPOSE_FILE                          # only needed if you set it for Entra ID (guide 02, step 5)
docker compose up --build -d --remove-orphans
```

- Without `-f` options, `docker compose` reads `compose.yaml` **and** `compose.override.yaml`. The override sets `ROSTERS_AUTH_MODE=dev` and `ROSTERS_ENVIRONMENT=development` for the API, and starts the `seed` service, which loads the sample data.
- `--remove-orphans` stops the `oauth2-proxy` container if it still runs from an Entra ID start. The stack does not use it now.
- If the stack ran with Entra ID before, Compose recreates `api` and `proxy` by itself, because their configuration changes. Your data stays: the database volume is the same in both modes.

Check that development sign-in is on:

```bash
curl -s http://localhost:8080/auth/dev/accounts
```

You get a JSON list of accounts. If you get `{"detail":"Not found"}`, the API still runs in proxy mode: see [Troubleshooting](#9-troubleshooting).

### 3.1 The default account

Open `.env` and check `ROSTERS_DEV_USER_EMAIL`. It must be the username of an existing account, or be missing (the default is then Casey Morgan):

```bash
ROSTERS_DEV_USER_EMAIL=casey.morgan@riotinto.test
```

A `.env` from an early version of the project can have `ROSTERS_DEV_USER_EMAIL=supervisor@example.test`. No account has this username in the sample data, so requests without a cookie get `401`. The lines `ROSTERS_DEV_USER_NAME` and `ROSTERS_DEV_USER_ROLES` are from an older version. Rosters ignores them; you can delete them.

After a change in `.env`, recreate the API (it reads `.env` only when Docker creates it):

```bash
docker compose up -d --force-recreate --no-deps api
```

## 4. Sign in and switch users in the browser

1. Open <http://localhost:8080>. The **sign-in page** shows the list of accounts.
2. Select an account, for example **Casey Morgan**. Rosters opens with Casey's menu and permissions.
3. To become someone else: open the user menu (bottom left) and select **Switch user**. Choose another account.
4. **Sign out** in the user menu returns to the sign-in page.

To use two people at the same time (for example a supervisor publishes a plan and a worker reads it), use two browser profiles or one normal and one private window. Each has its own cookie.

## 5. Act as any account from the command line

The same two routes work with `curl`. This is the way to test the API as a person, in a script or with an AI assistant.

### 5.1 One person, step by step

```bash
BASE=http://localhost:8080
JAR=$(mktemp)                                    # a file for the cookie

# 1. Find the account ID of the person.
ID=$(curl -s "$BASE/auth/dev/accounts" | python3 -c '
import json, sys
accounts = json.load(sys.stdin)
print(next(a["id"] for a in accounts if a["username"] == "priya.nair@riotinto.test"))')

# 2. Sign in as that account. -c saves the cookie in the file.
curl -s -c "$JAR" -X POST "$BASE/auth/dev/sign-in" \
  -H 'Content-Type: application/json' -d "{\"account_id\": \"$ID\"}"

# 3. Call the API as that person. -b sends the cookie.
curl -s -b "$JAR" "$BASE/api/v1/me"

# 4. A route that the person may not use answers 403.
curl -s -o /dev/null -w '%{http_code}\n' -b "$JAR" "$BASE/api/v1/accounts"   # 403 for a worker
```

The answer of `/api/v1/me` shows the account: `username`, `roles` (for Priya: `["Worker"]`), and `permissions`. `identity` is `null`, because nobody signed in with Entra ID.

> **Python note.** `python3 -c '...'` runs a short Python program. `json.load(sys.stdin)` reads the JSON that `curl` sends through the pipe (`|`) and turns it into a Python list of dictionaries. `next(a["id"] for a in accounts if ...)` returns the first value that the *generator expression* in brackets produces: the ID of the first account with that username.

### 5.2 A small helper for many people

Put this function in your terminal (or in a script). It signs in and keeps one cookie file for each person:

```bash
# Usage: rosters_as <username> <curl arguments...>
rosters_as() {
  local user="$1"; shift
  local jar="/tmp/rosters-cookie-${user%%@*}"
  if [ ! -s "$jar" ]; then
    local id
    id=$(curl -s http://localhost:8080/auth/dev/accounts | python3 -c "
import json, sys
print(next(a['id'] for a in json.load(sys.stdin) if a['username'] == '$user'))")
    curl -s -c "$jar" -X POST http://localhost:8080/auth/dev/sign-in \
      -H 'Content-Type: application/json' -d "{\"account_id\": \"$id\"}"
  fi
  curl -s -b "$jar" "$@"
}

rosters_as jordan.lee@riotinto.test   http://localhost:8080/api/v1/accounts
rosters_as casey.morgan@riotinto.test http://localhost:8080/api/v1/me
```

`${user%%@*}` is a bash feature: it removes everything from the first `@`, so the file for `jordan.lee@riotinto.test` is `/tmp/rosters-cookie-jordan.lee`. Delete the files (`rm /tmp/rosters-cookie-*`) after `docker compose down -v`: account IDs change when the sample data is loaded again.

nginx limits `/auth/` requests to 5 a second for each address (with a burst of 10). One sign-in for each person, then many API calls, stays far below the limit.

### 5.3 With an AI assistant

An assistant that can run commands (for example Claude Code in the development container) can use section 5 directly. Ask, for example:

> Start the stack in development mode, sign in as Taylor Reid with the development sign-in, and check that Taylor cannot see the plans of Casey Morgan's teams.

The assistant needs no password and no Entra ID account. To click through the **pages** (not only the API), the assistant also needs a browser tool, for example Claude in Chrome. It then uses the sign-in page of section 4.

## 6. Without Docker for the API: hot reload

For fast changes to the backend, run the API on your computer with automatic reload, and keep the database and Redis in Docker. Development mode is set with environment variables, because the backend does not read `.env`. From the `backend/` folder:

```bash
docker compose up -d db redis
export ROSTERS_ENVIRONMENT=development ROSTERS_AUTH_MODE=dev
export ROSTERS_DB_PASSWORD="$(grep '^ROSTERS_DB_PASSWORD=' ../.env | cut -d= -f2-)"
.venv/bin/uvicorn rosters.api.main:app --reload --port 8000
```

Use `http://localhost:8000` in the commands of section 5. The frontend development server (`npm run dev` in `frontend/`, <http://localhost:5173>) sends `/api` and `/auth` to this API, so section 4 works there too.

This works even while the full stack runs with Entra ID: the API on port 8000 is in development mode and uses the same database. Use a different port (for example `--port 8001`) if 8000 is in use.

## 7. Go back to Entra ID sign-on

Start the stack with `compose.entra.yaml` again. `--force-recreate` makes sure every container reads `.env` and `secrets/` again ([guide 02, step 5.1](02-entra-id-setup-tutorial.md#51-restart-after-a-change)):

```bash
docker compose -f compose.yaml -f compose.override.yaml -f compose.entra.yaml up -d --build --force-recreate
```

The data is the same. Entra ID users find their accounts as before.

## 8. Why this cannot reach production

Development sign-in lets anyone become anyone. Several independent checks keep it out of staging and production:

1. **The settings refuse it.** When `ROSTERS_ENVIRONMENT` is not `development` or `test`, the API does not start with `ROSTERS_AUTH_MODE=dev` (`backend/rosters/config/settings.py`).
2. **Production never loads the override.** Production names its files (`-f compose.yaml -f compose.prod.yaml -f compose.entra.yaml`), so `compose.override.yaml`, which sets `ROSTERS_AUTH_MODE=dev`, is not read. The default mode is `proxy`.
3. **The routes are closed in proxy mode.** `/auth/dev/accounts` and `/auth/dev/sign-in` answer `404`.
4. **The cookie is signed.** Production refuses to start without a session secret of at least 32 characters. A cookie from a development computer does not have a valid signature for production.

Do not add a "switch user" to Entra ID sign-on for convenience. It would make every administrator able to act as any person, and the audit log could no longer show who really did something.

## 9. Troubleshooting

| Problem | Likely cause | What to do |
|---|---|---|
| `/auth/dev/accounts` answers `{"detail":"Not found"}` | The API runs in proxy mode: `compose.entra.yaml` is in the command, or `COMPOSE_FILE` is set. | `unset COMPOSE_FILE`, then section 3. |
| `http://localhost:8080` goes to the Microsoft sign-in page | nginx still uses the Entra ID configuration. | Section 3. Check `docker compose ps`: there must be no `oauth2-proxy`. |
| The sign-in page shows only **Sign in with your organisation account** | The page could not get the account list (`404`): proxy mode. | Section 3. |
| `curl` without a cookie answers `401` "Not signed in" | `ROSTERS_DEV_USER_EMAIL` names an account that does not exist, or your cookie file has the empty cookie of a sign-out. | Section 3.1. Delete the cookie file. |
| `POST /auth/dev/sign-in` answers `401` "Unknown account" | The account ID is from an older database (after `down -v`), or the account is inactive. | Read the IDs again from `/auth/dev/accounts`. |
| The account list is empty | The sample data is not loaded. | `docker compose logs seed`. To load it again: `docker compose down -v`, then section 3 (this deletes all data). |
| `429 Too Many Requests` | More than 5 `/auth/` requests a second from a script. | Sign in once per person and keep the cookie file (section 5.2). |
| The API does not start: `ROSTERS_AUTH_MODE=dev is not allowed outside development/test` | `ROSTERS_ENVIRONMENT` is not `development` or `test`. | Use `docker compose up` without `-f` options, which loads `compose.override.yaml`. |
