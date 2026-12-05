# Sign-on with Microsoft Entra ID: architecture

| | |
|---|---|
| **For** | Engineers who run, change or review the Rosters stack |
| **Read before** | [02. Set up Entra ID sign-on](02-entra-id-setup-tutorial.md) |
| **Requirements** | SEC-05 Delegated corporate sign-on, T-02 Account lifecycle, D-06 Identity federation (open decision) |
| **Code** | [roster-manager](https://github.com/cmeegamarachchi/roster-manager): `compose.entra.yaml`, `deploy/nginx/identity/`, `backend/rosters/api/common/identity.py`, `backend/rosters/api/common/auth.py` |

## 1. Summary

People sign in to Rosters with their company account in **Microsoft Entra ID**. (Entra ID is the new name of Azure Active Directory.)

The application does not do the sign-in itself. Two components in front of it do this work:

- **nginx** is the web server that receives every request. Rosters already used it as the "proxy" container.
- **oauth2-proxy** is a small open-source program. It talks to Entra ID and remembers who is signed in.

For each request, nginx asks oauth2-proxy: "Is this person signed in?"

- If the answer is **yes**, oauth2-proxy also sends the person's details: name, e-mail address, roles, groups and the complete ID token. nginx copies these details into HTTP headers and sends the request to the application.
- If the answer is **no**, nginx sends the browser to the Microsoft sign-in page.

The application reads the headers, finds the person's Rosters account and continues as before. Permissions still come from the **Rosters roles** of the account. The Entra roles reach the application, but they do not give permissions yet, because the mapping of Entra roles to Rosters roles is the open decision **D-06**.

## 2. Words used in this document

| Word | Meaning |
|---|---|
| **Identity provider (IdP)** | The system that knows the people and checks their passwords. Here: Microsoft Entra ID. |
| **Tenant** | One organisation's directory in Entra ID. It has an ID (a GUID), the **tenant ID**. |
| **App registration** | The record in Entra ID that describes Rosters: its ID (the **client ID**), its secret and its addresses. |
| **OpenID Connect (OIDC)** | The standard protocol that oauth2-proxy uses to sign people in with Entra ID. |
| **ID token** | A signed document (a JWT) from Entra ID that says who the person is. Each statement in it is a **claim**, for example `name` or `roles`. |
| **Claim** | One fact about the person in the ID token, for example `preferred_username = casey.morgan@contoso.com`. |
| **App role** | A role that you define in the app registration, for example `Rosters.Supervisor`. Entra ID puts the roles of a person in the `roles` claim. |
| **Session** | What oauth2-proxy remembers about a signed-in person between requests. |
| **`auth_request`** | The nginx feature that asks another service (here oauth2-proxy) whether a request may continue. |

## 3. Components

```mermaid
flowchart LR
    B["Browser"]
    subgraph edge["edge network"]
        N["proxy<br/>(nginx)"]
    end
    subgraph app["app network (internal)"]
        O["oauth2-proxy"]
        W["web<br/>(React build)"]
        A["api<br/>(FastAPI)"]
    end
    subgraph sessions["sessions network (internal)"]
        R[("redis<br/>db 1: sessions")]
    end
    E["Microsoft Entra ID<br/>login.microsoftonline.com"]

    B -- "HTTPS" --> N
    N -- "auth_request /oauth2/auth" --> O
    N -- "/oauth2/*" --> O
    N -- "pages + X-Auth-Request-* headers" --> W
    N -- "/api/*, /auth/* + X-Auth-Request-* headers" --> A
    O -- "sessions" --> R
    O -- "OIDC (egress network)" --> E
    B -. "sign-in page" .-> E
```

| Component | What it does for sign-on |
|---|---|
| **proxy** (nginx) | Asks oauth2-proxy about every request. Sends people who are not signed in to the sign-in page. Copies the person's details into headers. Removes any copy of these headers that the browser sent. |
| **oauth2-proxy** | Signs people in with Entra ID. Checks the ID token (signature, issuer, audience, expiry). Keeps the session in Redis. Renews the tokens every 30 minutes. Answers nginx with `202` and the details, or `401`. |
| **redis** | Stores the sessions (database 1; Celery uses database 0). |
| **api** | Reads the headers, finds the account and loads its Rosters roles. |
| **web** | The React application. When a session ends, it shows a "Sign in with your organisation account" button. |

The `app` and `sessions` networks are **internal**: no traffic from outside reaches them. Only nginx publishes a port. This is important for security (section 7).

## 4. What happens in each case

### 4.1 First visit: sign-in

```mermaid
sequenceDiagram
    autonumber
    participant B as Browser
    participant N as nginx
    participant O as oauth2-proxy
    participant E as Entra ID
    participant W as web

    B->>N: GET /plans
    N->>O: GET /oauth2/auth (headers only)
    O-->>N: 401 (no session)
    N-->>B: 302 to /oauth2/start?rd=/plans
    B->>N: GET /oauth2/start?rd=/plans
    N->>O: GET /oauth2/start
    O-->>B: 302 to login.microsoftonline.com/.../authorize
    B->>E: Sign in (password, MFA)
    E-->>B: 302 to /oauth2/callback?code=...
    B->>N: GET /oauth2/callback?code=...
    N->>O: GET /oauth2/callback
    O->>E: Exchange the code for tokens
    E-->>O: ID token, access token, refresh token
    O->>O: Check the ID token, save the session in Redis
    O-->>B: Set-Cookie _rosters_auth (ticket only), 302 to /plans
    B->>N: GET /plans (with cookie)
    N->>O: GET /oauth2/auth
    O-->>N: 202 + X-Auth-Request-* headers
    N->>W: GET /plans
    W-->>B: The application
```

### 4.2 A request from a signed-in person

1. The browser calls, for example, `GET /api/v1/me`. It sends the `_rosters_auth` cookie.
2. nginx asks oauth2-proxy (`/oauth2/auth`). oauth2-proxy finds the session in Redis.
3. oauth2-proxy answers `202 Accepted` with the headers of section 5.
4. nginx copies the headers onto the request and sends it to the API.
5. The API finds the account (section 6) and answers.

Every 30 minutes, oauth2-proxy uses the refresh token to get new tokens from Entra ID. If the person's Entra account is disabled, the refresh fails and the session ends. So a person who leaves the company loses access within 30 minutes, even if nobody changes Rosters. (Deactivating the account **in Rosters** works at once, on the next request.)

### 4.3 The session ends while the application is open

The session can end, for example after 12 hours (`cookie_expire`) or when the refresh fails.

- A request from the **address bar** (a page) gets a `302` redirect to the sign-in page.
- A request from the **application code** (`/api/...` or `/auth/...`, sent with `fetch`) gets `401` with the body `{"detail":"Not signed in"}`. A redirect would not work here: `fetch` cannot follow a redirect to another site's sign-in page.

When the application receives `401`, it shows the sign-in page. That page has one button: **Sign in with your organisation account**. The button opens `/oauth2/start`.

### 4.4 Sign-out

**Sign out** in the user menu opens the address in `ROSTERS_SIGN_OUT_URL` (the API returns it in `/api/v1/me` as `sign_out_url`):

1. `/oauth2/sign_out` deletes the oauth2-proxy session and the cookie.
2. If the address has `?rd=<Entra logout address>`, oauth2-proxy then sends the browser to Entra ID, which ends the Entra session too.
3. Entra ID sends the browser to `/signed-out`. nginx shows this small page without sign-in, so the person is not signed in again immediately.

Without the `rd` part, only the Rosters session ends. The next visit then signs the person in again without a password (Entra ID still knows them).

## 5. The headers that the application receives

oauth2-proxy sends these headers to nginx in its `202` answer (`injectResponseHeaders` in `compose.entra.yaml`). nginx copies each one onto the request (`deploy/nginx/identity/entra/server.conf`).

| Header | Claim | Example | Notes |
|---|---|---|---|
| `X-Auth-Request-User` | `sub` | `2uXg2fa2CE...` | oauth2-proxy's user. A pairwise ID: different for each application. |
| `X-Auth-Request-Preferred-Username` | `preferred_username` | `casey.morgan@contoso.com` | The sign-in name, usually the UPN. Rosters matches it to the account username. |
| `X-Auth-Request-Name` | `name` | `Casey Morgan` | |
| `X-Auth-Request-Object-Id` | `oid` | `9f1c...` | |
| `X-Auth-Request-Tenant-Id` | `tid` | `72f9...` | Rosters uses it to choose the organisation. |
| `X-Auth-Request-Roles` | `roles` | `Rosters.Supervisor, Rosters.Auditor` | The app roles of the person. Several values are joined with `, `. |
| `X-Auth-Request-Groups` | `groups` | `5e3a..., 0b7d...` | Group object IDs, only if the groups claim is set up. |
| `X-Auth-Request-Id-Token` | the whole ID token | `eyJ0eXAi...` | **Every** claim that Entra ID presented. The API reads all claims from it. |

A header is left out when its claim is not in the token.

**There is no e-mail header.** oauth2-proxy stores the user ID claim (`userIDClaim: oid`) in the **e-mail** field of its session, and also writes it as `email` in its log. An `X-Auth-Request-Email` header would therefore carry the object ID, not the e-mail address. The `email` claim reaches the application in the ID token. nginx still sets `X-Auth-Request-Email` from oauth2-proxy's (now empty) answer, so it removes any `X-Auth-Request-Email` header that a browser sends.

The ID token header is how **all** claims reach the application. The separate headers are easier to read in logs and in other tools. When the ID token is there, the API takes every value from it (Entra ID signed it), and uses the separate headers only for values that the token does not have.

**Size.** The ID token and a long group list can make large headers. The configuration allows them: nginx reads answers of up to 32 KB from oauth2-proxy, and uvicorn (the API server) accepts up to 64 KB of headers (`--h11-max-incomplete-event-size 65536`).

## 6. How the API turns the headers into a user

The code is in `backend/rosters/api/common/identity.py` and `backend/rosters/api/common/auth.py`. The API runs with `ROSTERS_AUTH_MODE=proxy`.

```mermaid
flowchart TD
    H["Request headers"] --> P["identity_from_headers()"]
    P -->|no identity| U1["401 Not signed in"]
    P --> T{"Tenant ID in<br/>ROSTERS_PROXY_TENANT_ORGANISATIONS?"}
    T -->|no| F1["403 Your organisation is not set up"]
    T -->|yes: organisation ID| C["Read the claim named in<br/>ROSTERS_PROXY_USERNAME_CLAIM"]
    C --> A{"Active account with<br/>this username?<br/>(case-insensitive)"}
    A -->|no| F2["403 There is no active Rosters account"]
    A -->|yes| L["Load the account, its Rosters roles and scopes"]
    L --> CU["CurrentUser with identity = IdentityClaims"]
```

1. **Read the identity.** `identity_from_headers()` builds an `IdentityClaims` object from the headers and the ID token. Without a subject (`oid`), there is no identity, and the answer is `401`.
2. **Choose the organisation.** The tenant ID is looked up in the setting `ROSTERS_PROXY_TENANT_ORGANISATIONS`, a JSON map from tenant ID to Rosters organisation ID. An unknown tenant gets `403`.
3. **Choose the account.** The value of the claim named in `ROSTERS_PROXY_USERNAME_CLAIM` (default `preferred_username`) must match the **username** of an active account in that organisation. Upper and lower case do not matter. No match gives `403`.
4. **Load the permissions.** As in development, the account's roles and scopes come from the Rosters database on every request.
5. **Keep the identity.** The `IdentityClaims` object is stored on the `CurrentUser` as `identity`. `GET /api/v1/me` returns it as `identity`, so you can see the Entra roles and groups.

Why `403` and not `401` in steps 2 and 3? The person **is** signed in to Entra ID. `401` would make the browser sign in again, receive the same answer, and loop. `403` shows the message instead.

Rosters does **not** create accounts automatically. An administrator must create the account first, with the person's sign-in name as the username. Automatic creation ("just-in-time provisioning") is part of decision D-06.

### 6.1 The classes

```mermaid
classDiagram
    class IdentityClaims {
        +str subject
        +str|None tenant_id
        +str|None username
        +str|None email
        +str|None name
        +tuple~str~ roles
        +tuple~str~ groups
        +dict claims
        +claim(name) str|None
    }
    class CurrentUser {
        +UUID account_id
        +str username
        +UUID organisation_id
        +tuple~str~ roles
        +AccessFacts facts
        +IdentityClaims|None identity
        +can(permission, target, day) bool
        +require(permission, target, day)
    }
    CurrentUser --> "0..1" IdentityClaims : identity
```

- `IdentityClaims` (in `features/common/current_user.py`) is what Entra ID said: the main claims as fields, and **every** claim of the ID token in `claims`.
- `CurrentUser.roles` and `CurrentUser.facts` are the **Rosters** roles and permissions. `can()` and `require()` use only these. They never look at `identity`.
- In development mode (`ROSTERS_AUTH_MODE=dev`), `identity` is `None`. [Guide 04](04-development-sign-in-and-impersonation.md) describes that mode.

A short look at the code that reads a list claim, for example the roles:

```python
def _values(headers: Mapping[str, str], name: str, claim: Any) -> tuple[str, ...]:
    """A multi-valued claim: from the ID token when it has it, else the comma-joined header."""
    if isinstance(claim, list):
        return tuple(str(v) for v in claim)
    if isinstance(claim, str) and claim:
        return (claim,)
    header = headers.get(name, "")
    return tuple(v.strip() for v in header.split(",") if v.strip())
```

> **Python note.** `tuple[str, ...]` means "a tuple of any length that contains strings". A tuple is like a list that cannot change. `tuple(str(v) for v in claim)` builds a tuple from a *generator expression*: the part in brackets runs the loop and gives one value at a time. `isinstance(claim, list)` checks the type at run time; the ID token is JSON, so a claim can be a list, a string or missing (`None`).

> **Python note.** `IdentityClaims` is a `@dataclass(frozen=True)`. A dataclass gets its constructor and comparison methods from the field list. `frozen=True` means that you cannot change a field after construction, like a C# `record` with `init`-only properties. To get a copy with one change, the code uses `dataclasses.replace(user, identity=identity)`.

## 7. Security

### 7.1 Why the application can trust the headers

The API believes the `X-Auth-Request-*` headers without checking a signature. This is safe only because of three facts. Do not change one of them without a new design:

1. **Only nginx can reach the API.** The API is on the internal `app` network. No port of the API is published.
2. **nginx always replaces the headers.** In the Entra configuration, nginx sets each header from oauth2-proxy's answer. Setting a header in nginx removes the browser's header of the same name. If oauth2-proxy has no value, nginx sends no header. In the configuration without sign-on (`deploy/nginx/identity/none/`), nginx removes all of these headers.
3. **oauth2-proxy has checked the ID token** (signature, issuer, audience and expiry) before it saves the session. The API reads the token only to get the claims.

You can check this yourself: step 6.1 of the [set-up guide](02-entra-id-setup-tutorial.md#61-check-that-the-headers-cannot-be-forged) sends a forged header.

### 7.2 Tokens stay on the server

The session, with the Entra tokens, is in Redis. The browser cookie (`_rosters_auth`) holds only a ticket that points to the session. So no Entra token reaches the browser (SEC-05). The cookie is `HttpOnly` (JavaScript cannot read it) and `Secure` (HTTPS only) outside local development.

The cookie is `SameSite=Lax`, not `Strict`. When Entra ID sends the browser back to `/oauth2/callback`, the request comes from another site, and the browser must send the cookie that oauth2-proxy uses against cross-site request forgery (CSRF). Rosters' own requests still use one origin, and all changes are `POST`, `PUT` or `DELETE`, which `Lax` does not send from other sites.

### 7.3 Other protections

- `/oauth2/auth` is **internal** in nginx: a browser gets `404` for it.
- oauth2-proxy trusts `X-Forwarded-*` headers only from private addresses (`OAUTH2_PROXY_TRUSTED_PROXY_IPS`).
- After sign-out, oauth2-proxy redirects only to `login.microsoftonline.com` (`OAUTH2_PROXY_WHITELIST_DOMAINS`) or to a path on the same site.
- The rate limit of `/auth/` also applies to `/oauth2/`.
- Who can sign in is controlled **in Entra ID**: with **Assignment required** on the enterprise application, only assigned people and groups get a token. oauth2-proxy accepts every e-mail domain (`OAUTH2_PROXY_EMAIL_DOMAINS=*`).

## 8. Configuration files

| File (in roster-manager) | What it contains |
|---|---|
| `compose.entra.yaml` | The `oauth2-proxy` service, its alpha configuration (provider, claims, headers), the `sessions` network, and the API settings for proxy mode. Add it to any `docker compose` command to turn on Entra ID sign-on. |
| `deploy/nginx/identity/entra/http.conf` | The `oauth2_proxy` upstream, and the map that separates API requests from page requests. |
| `deploy/nginx/identity/entra/server.conf` | `auth_request`, the header copies, and the `/oauth2/`, `/oauth2/auth`, `@sign_in` and `/signed-out` locations. |
| `deploy/nginx/identity/none/` | The configuration without sign-on (development). It removes the identity headers. |
| `deploy/nginx/common.conf` | Includes `/etc/nginx/identity/server.conf`. Compose mounts `identity/none` or `identity/entra` at `/etc/nginx/identity`. |
| `backend/rosters/config/settings.py` | `auth_mode`, `proxy_tenant_organisations`, `proxy_username_claim`, `sign_out_url`. |
| `.env.example` | The `ROSTERS_ENTRA_*`, `ROSTERS_PUBLIC_URL` and related values. |

oauth2-proxy uses two kinds of configuration:

- The **alpha configuration** (a YAML file, written by Compose from `compose.entra.yaml`): the provider, the claims and the headers. "Alpha" is oauth2-proxy's name for its newer configuration format. It is the only format that can send any claim (for example `roles` or `tid`) as a header.
- **Environment variables** `OAUTH2_PROXY_*`: cookie, session store, redirect address and the other options that the alpha format does not cover.

The image version is fixed (`quay.io/oauth2-proxy/oauth2-proxy:v7.15.6`). Update it on purpose, and test sign-in after each update. The alpha format can change between versions.

## 9. Settings of the API

| Setting | Default | Meaning |
|---|---|---|
| `ROSTERS_AUTH_MODE` | `proxy` | `proxy`: trust the sign-on headers. `dev`: development sign-in (refused outside development and test). |
| `ROSTERS_PROXY_TENANT_ORGANISATIONS` | `{}` | JSON map from Entra tenant ID to Rosters organisation ID. `compose.entra.yaml` builds it from `ROSTERS_ENTRA_TENANT_ID` and `ROSTERS_ORGANISATION_ID`. Outside development, the API does not start if the map is empty. |
| `ROSTERS_PROXY_USERNAME_CLAIM` | `preferred_username` | The claim that must match the account username: `preferred_username`, `email`, `upn` or any other text claim in the ID token. |
| `ROSTERS_SIGN_OUT_URL` | `/oauth2/sign_out` | Where **Sign out** goes (section 4.4). |

## 10. Decisions and open questions

**Decided in this change**

- Sign-on runs in front of the application (nginx `auth_request` with oauth2-proxy), not inside the API. This replaces the earlier plan in which the API would be the OIDC client itself.
- All claims reach the application: the main claims as separate headers, and all claims in the ID token header.
- The session is stored in Redis, so that no token reaches the browser.
- The subject is the Entra object ID (`oid`), which does not change. The account is found by the sign-in name, because that is what administrators know and type.
- Entra roles and groups do **not** give Rosters permissions yet.

**Open (decision D-06)**

- Should Entra app roles or groups give Rosters roles? A Rosters grant has a **scope** (for example "supervised teams"), and Entra roles do not carry scopes. One possible design: Entra roles give the role, and Rosters keeps the scope data (supervised teams). `CurrentUser.identity.roles` already has the data for this.
- Should Rosters create accounts automatically on the first sign-in?
- Which claim links an account to a worker (for example an employee ID claim)?
- More than one tenant (for example a contractor's tenant): the tenant map already supports this in the API. oauth2-proxy would need the multi-tenant set-up (issuer `common`, `entra_id_allowed_tenants`).

## 11. Limits that you should know

- **Group overage.** If a person is in more than 200 groups, Entra ID leaves the groups out of the token. oauth2-proxy can then ask Microsoft Graph, but only with the `User.Read` permission. Prefer **app roles**, or the groups claim option "Groups assigned to the application", which avoids the problem.
- **No e-mail claim.** If a person has no mailbox and no **Email** value, the ID token has no `email` claim. Sign-in still works (oauth2-proxy identifies people by `oid`), but `ROSTERS_PROXY_USERNAME_CLAIM=email` cannot find their account.
- **The headers also go to the `web` container.** nginx sets them at server level, so the static web server receives them too. It ignores them.

## 12. References

- oauth2-proxy: [Microsoft Entra ID provider](https://oauth2-proxy.github.io/oauth2-proxy/configuration/providers/ms_entra_id), [alpha configuration](https://oauth2-proxy.github.io/oauth2-proxy/configuration/alpha-config), [nginx integration](https://oauth2-proxy.github.io/oauth2-proxy/configuration/integrations/nginx), [endpoints](https://oauth2-proxy.github.io/oauth2-proxy/features/endpoints).
- Microsoft: [ID token claims reference](https://learn.microsoft.com/entra/identity-platform/id-token-claims-reference), [add app roles](https://learn.microsoft.com/entra/identity-platform/howto-add-app-roles-in-apps), [optional claims](https://learn.microsoft.com/entra/identity-platform/optional-claims).
- roster-manager: [architecture](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/architecture.md), sections 5.1 and 5.3.
