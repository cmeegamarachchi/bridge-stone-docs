# Set up sign-on with Microsoft Entra ID

| | |
|---|---|
| **For** | Engineers and administrators who set up Rosters for a new environment |
| **Time** | About 1 hour the first time |
| **You need** | An Entra ID account that can create app registrations (role **Application Developer** or higher) and assign users to enterprise applications (**Cloud Application Administrator** or higher), the roster-manager project, and Docker |
| **Read first** | [01. Sign-on with Microsoft Entra ID: architecture](01-entra-id-architecture.md) |

## What you will do

1. Register Rosters in Entra ID (the **app registration**).
2. Define the app roles, and choose who can sign in.
3. Create a Rosters account for each person who will sign in (or, for testing, map test users to the sample accounts).
4. Configure roster-manager: `.env` and two secret files.
5. Start the stack with Entra ID sign-on.
6. Sign in and check the claims that reach the application.
7. Set up sign-out.
8. Move to production.

The examples use the local address `http://localhost:8080`. For a server, use its address, for example `https://rosters.contoso.com`, everywhere you see `http://localhost:8080`.

Commands run in the **roster-manager** project folder, inside its development container.

## 1. Register the application in Entra ID

Open the **Microsoft Entra admin center** (<https://entra.microsoft.com>) and sign in.

1. Go to **Entra ID** > **App registrations** > **New registration**.
2. Fill in the form:

   | Field | Value |
   |---|---|
   | **Name** | `Rosters (local)`. Use one registration for each environment, for example `Rosters (test)` and `Rosters (production)`. |
   | **Supported account types** | **Accounts in this organizational directory only (Single tenant)** |
   | **Redirect URI** | Platform **Web**, address `http://localhost:8080/oauth2/callback` |

3. Select **Register**.
4. On the **Overview** page, copy two values. You need them in step 4:
   - **Application (client) ID**: this is `ROSTERS_ENTRA_CLIENT_ID`.
   - **Directory (tenant) ID**: this is `ROSTERS_ENTRA_TENANT_ID`.

### 1.1 Add the sign-out address

1. Go to **Authentication** (in the app registration).
2. Under **Web** > **Redirect URIs**, select **Add URI** and add `http://localhost:8080/signed-out`. Entra ID only sends people to an address that is in this list, also after sign-out.
3. Optional: set **Front-channel logout URL** to `http://localhost:8080/oauth2/sign_out`. Then, when the person signs out of another Microsoft application, Entra ID also ends the Rosters session.
4. Leave **Access tokens** and **ID tokens** (under "Implicit grant and hybrid flows") **off**. oauth2-proxy uses the safer authorization code flow.
5. Select **Save**.

### 1.2 Create a client secret

oauth2-proxy proves to Entra ID that it is Rosters with a **client secret**.

1. Go to **Certificates & secrets** > **Client secrets** > **New client secret**.
2. Enter a description, for example `oauth2-proxy local`, and choose an expiry date. Write the date in your team calendar: when the secret expires, nobody can sign in.
3. Select **Add**.
4. Copy the **Value** at once. (Not the **Secret ID**.) Entra ID shows the value only now.

### 1.3 Add the optional claims

By default, the ID token does not contain the e-mail address.

1. Go to **Token configuration** > **Add optional claim**.
2. Choose token type **ID**, and select `email` and `upn`.
3. Select **Add**. If Entra ID asks to add the Microsoft Graph permission `email`, select the check box and **Add**.

### 1.4 Optional: the groups claim

Only do this if the application must know the person's groups. App roles (step 2) are usually better.

1. Go to **Token configuration** > **Add groups claim**.
2. Select **Groups assigned to the application**. This sends only the groups that you assign to Rosters in step 2.3, and so avoids the limit of 200 groups.
3. Under **ID**, keep **Group ID**. Select **Add**.

## 2. Define the app roles and choose who can sign in

### 2.1 Create the app roles

App roles are names that Entra ID puts in the `roles` claim. Rosters receives them in the `X-Auth-Request-Roles` header and shows them in `/api/v1/me`. Today they do **not** give permissions in Rosters (decision D-06), but defining them now means that the data is ready.

1. In the app registration, go to **App roles** > **Create app role**.
2. Create one role for each Rosters role:

   | Display name | Allowed member types | Value | Description |
   |---|---|---|---|
   | Rosters Administrator | Users/Groups | `Rosters.Administrator` | Sets up the site, people and access. |
   | Rosters Supervisor | Users/Groups | `Rosters.Supervisor` | Plans and publishes the plans of their teams. |
   | Rosters Worker | Users/Groups | `Rosters.Worker` | Reads their own roster and team plan. |
   | Rosters Auditor | Users/Groups | `Rosters.Auditor` | Reads plans, coverage and the audit log. |

3. Keep **Do you want to enable this app role?** selected, and select **Apply** for each role.

A role value cannot contain spaces. Do not use commas in role values: Rosters reads a list of roles from a header in which commas separate the values.

### 2.2 Allow only assigned people

1. Go to **Entra ID** > **Enterprise applications**, and open **Rosters (local)**. (Entra ID created this "enterprise application" with the app registration. It holds the settings for **your** tenant.)
2. Go to **Properties**. Set **Assignment required?** to **Yes**. Select **Save**.

Now Entra ID gives a token only to people and groups that you assign. Everyone else sees an error on the Microsoft page and never reaches Rosters.

### 2.3 Assign people and roles

1. In the enterprise application, go to **Users and groups** > **Add user/group**.
2. Select the users (or groups), then select a role, for example **Rosters Supervisor**.
3. Select **Assign**.

To assign a **group** to a role, the tenant needs Microsoft Entra ID P1 or P2. Without it, assign users one by one.

## 3. Create the Rosters accounts

Entra ID says **who** the person is. Rosters decides **what** they may do. Rosters looks for an **active account** whose **username** is the person's sign-in name (`preferred_username`, usually the UPN, for example `casey.morgan@contoso.com`). Upper and lower case do not matter. Rosters does not create accounts automatically.

Create the accounts **before** you turn on Entra ID sign-on, while you can still use the development sign-in:

1. Start the stack as usual (`docker compose up --build -d`) and open <http://localhost:8080>.
2. Sign in as **Jordan Lee** (administrator).
3. Go to **Administration** > **Users and roles**. Create an account for each person:
   - **Username**: the person's sign-in name in Entra ID. To find it: Entra admin center > **Users** > the person > **User principal name**.
   - **Display name**: the person's name.
4. Give each account a Rosters role, for example **Supervisor**, and, for supervisors, their teams. [Tutorial 50](../../tutorials/prototype/50-accounts-and-roles.md) and [tutorial 51](../../tutorials/prototype/51-supervisors-and-their-teams.md) show how.

Create at least one account with the **Administrator** role for yourself. Without it, nobody can manage accounts after the change.

The sample accounts (for example `casey.morgan@riotinto.test`) are not in your Entra tenant, so nobody can sign in as them with Entra ID.

If your users sign in with a name that is different from their account username, change the claim that Rosters compares: set `ROSTERS_PROXY_USERNAME_CLAIM=email` (or `upn`) in `.env`.

### 3.1 For testing only: sign in as the sample accounts

The sample data already has accounts such as `casey.morgan@riotinto.test` (supervisor) and `jordan.lee@riotinto.test` (administrator). The tutorials use them. To sign in **as** these accounts with real Entra ID users, give each test user a custom attribute, `testupn`, that holds the sample username. Then tell Rosters to compare this attribute instead of the sign-in name.

| Entra ID test user | `testupn` | Rosters account |
|---|---|---|
| `test.supervisor@contoso.com` | `casey.morgan@riotinto.test` | Casey Morgan, Supervisor |
| `test.admin@contoso.com` | `jordan.lee@riotinto.test` | Jordan Lee, Administrator |

You do not need to create Rosters accounts for this: the sample accounts exist already.

> **Warning.** Use this only in development and test tenants. Anyone who can change `testupn` on a user can sign in as **any** Rosters account. In production, Rosters must compare the sign-in name (`preferred_username`), which only Entra ID controls.

**How it works.** Entra ID can store extra values on users in a **directory extension attribute**. An attribute belongs to one app registration. Its full name is `extension_<client ID without dashes>_testupn`. You add it to the ID token as an optional claim. In the token, its name is short: `extn.testupn`. Rosters receives the whole ID token (`X-Auth-Request-Id-Token`), so it can read any claim, including this one. Nothing changes in nginx or oauth2-proxy.

The commands below use the Azure CLI (`az`), signed in to your tenant with `az login --tenant <tenant ID>`. The Azure CLI is also in **Azure Cloud Shell** in the Azure portal. You can send the same requests with **Graph Explorer** (<https://developer.microsoft.com/graph/graph-explorer>). Your Entra role must allow the changes: **Application Administrator** (or owner of the app registration) for steps 2 and 4, and **User Administrator** for step 3.

1. **Find the IDs.** Set two shell variables. The *object ID* of the app registration is different from its client ID; this command finds it.

   ```bash
   CLIENT_ID=<Application (client) ID from step 1>
   APP_OBJECT_ID=$(az ad app show --id "$CLIENT_ID" --query id -o tsv)
   ATTRIBUTE="extension_${CLIENT_ID//-/}_testupn"
   echo "$ATTRIBUTE"
   ```

   `${CLIENT_ID//-/}` is a bash feature: it removes every `-` from the value. The output looks like `extension_0a1b2c3d4e5f60718293a4b5c6d7e8f9_testupn`.

2. **Create the attribute** on the app registration. Do this once.

   ```bash
   az rest --method POST \
     --uri "https://graph.microsoft.com/v1.0/applications/$APP_OBJECT_ID/extensionProperties" \
     --headers Content-Type=application/json \
     --body '{"name": "testupn", "dataType": "String", "targetObjects": ["User"]}'
   ```

   The answer contains `"name": "extension_..._testupn"`. It must be the same as `$ATTRIBUTE`.

3. **Set the value on each test user.** The value is the username of the Rosters account (at most 256 characters).

   ```bash
   az rest --method PATCH \
     --uri "https://graph.microsoft.com/v1.0/users/test.supervisor@contoso.com" \
     --headers Content-Type=application/json \
     --body "{\"$ATTRIBUTE\": \"casey.morgan@riotinto.test\"}"
   ```

   To check the value:

   ```bash
   az rest --method GET \
     --uri "https://graph.microsoft.com/v1.0/users/test.supervisor@contoso.com?\$select=userPrincipalName,$ATTRIBUTE"
   ```

   To remove the value later, send the PATCH request with `null` instead of the username.

4. **Add the attribute to the ID token.** The **Token configuration** page cannot do this for an ID token, so change the optional claims of the app registration directly. This request **replaces** all optional claims, so it also repeats `email` and `upn` from step 1.3.

   ```bash
   az rest --method PATCH \
     --uri "https://graph.microsoft.com/v1.0/applications/$APP_OBJECT_ID" \
     --headers Content-Type=application/json \
     --body "{\"optionalClaims\": {\"idToken\": [
       {\"name\": \"email\", \"essential\": false},
       {\"name\": \"upn\", \"essential\": false},
       {\"name\": \"$ATTRIBUTE\", \"source\": \"user\", \"essential\": false}
     ]}}"
   ```

   Instead, you can edit the **Manifest** page of the app registration. Add this entry to `optionalClaims` > `idToken`, with your own attribute name:

   ```json
   { "name": "extension_0a1b2c3d4e5f60718293a4b5c6d7e8f9_testupn", "source": "user", "essential": false }
   ```

5. **Tell Rosters to compare the attribute.** Add this line to `.env`, then restart the API (`docker compose -f compose.yaml -f compose.override.yaml -f compose.entra.yaml up -d api`):

   ```bash
   ROSTERS_PROXY_USERNAME_CLAIM=extn.testupn
   ```

   Also leave `ROSTERS_ORGANISATION_ID` unset (or set it to the sample organisation, `00000000-0000-4000-8000-000000000001`), because the sample accounts are in the sample organisation.

6. **Check.** Sign out, then sign in as `test.supervisor@contoso.com` (a new sign-in gets a new ID token with the claim). Open `/api/v1/me`:
   - `username` is `casey.morgan@riotinto.test`, and `roles` is `["Supervisor"]`: Rosters chose the sample account.
   - `identity.username` is still `test.supervisor@contoso.com`: this is who signed in at Entra ID. The audit log records the Rosters account (Casey Morgan).

With `ROSTERS_PROXY_USERNAME_CLAIM=extn.testupn`, a user **without** `testupn` cannot sign in to Rosters: they get `403` "Your sign-in has no extn.testupn claim to match an account". To go back to normal sign-in, remove the line from `.env` and restart the API.

## 4. Configure roster-manager

### 4.1 Values in `.env`

Open `.env` in the roster-manager folder (copy it from `.env.example` if it does not exist). Set these values:

```bash
ROSTERS_PUBLIC_URL=http://localhost:8080
ROSTERS_ENTRA_TENANT_ID=<Directory (tenant) ID from step 1>
ROSTERS_ENTRA_CLIENT_ID=<Application (client) ID from step 1>
# Only for plain HTTP on your computer. Remove this line on a server with HTTPS.
ROSTERS_AUTH_COOKIE_SECURE=false
```

| Value | Meaning |
|---|---|
| `ROSTERS_PUBLIC_URL` | The address that people type, without `/` at the end. oauth2-proxy tells Entra ID to return to `<ROSTERS_PUBLIC_URL>/oauth2/callback`, so it must match the redirect URI of step 1 exactly. |
| `ROSTERS_ENTRA_TENANT_ID` | Your tenant. Only people from this tenant can sign in, and they sign in to the Rosters organisation in `ROSTERS_ORGANISATION_ID`. |
| `ROSTERS_ENTRA_CLIENT_ID` | The app registration. |
| `ROSTERS_AUTH_COOKIE_SECURE` | `false` lets the session cookie work over plain HTTP. Leave it out (it is then `true`) on every server. |
| `ROSTERS_ORGANISATION_ID` | Optional. The Rosters organisation for your tenant. The default is the sample organisation, `00000000-0000-4000-8000-000000000001`. |

### 4.2 The two secret files

Secrets are files in the `secrets/` folder. Git ignores this folder; never commit it.

```bash
mkdir -p secrets
# The client secret from step 1.2. printf does not add a new line at the end.
printf '%s' '<the client secret Value>' > secrets/entra_client_secret
# A random key that oauth2-proxy uses to protect its cookie (32 bytes, base64).
python3 -c 'import os, base64; print(base64.urlsafe_b64encode(os.urandom(32)).decode(), end="")' \
  > secrets/oauth2_proxy_cookie_secret
chmod 600 secrets/*
```

> **Python note.** `os.urandom(32)` returns 32 random bytes from the operating system, which is safe for keys. `base64.urlsafe_b64encode` turns the bytes into text that oauth2-proxy can read. `end=""` stops `print` from adding a new line.

Do not reuse the cookie key in another environment. If you change it, everyone must sign in again.

## 5. Start the stack with Entra ID sign-on

Add `compose.entra.yaml` to the command:

```bash
docker compose -f compose.yaml -f compose.override.yaml -f compose.entra.yaml up --build -d
```

`compose.override.yaml` is the development configuration. `docker compose` reads it automatically only when you give no `-f` option, so you must name it here.

Check that everything is running:

```bash
docker compose -f compose.yaml -f compose.override.yaml -f compose.entra.yaml ps
docker compose -f compose.yaml -f compose.override.yaml -f compose.entra.yaml logs oauth2-proxy
```

The oauth2-proxy log should contain lines like these:

```text
Performing OIDC Discovery...
mapping path "/" => static response 202
OAuthProxy configured for Microsoft Entra ID Client ID: <your client ID>
Cookie settings: name:_rosters_auth secure(https):false httponly:true expiry:12h0m0s ... samesite:lax refresh:after 30m0s
```

The warning `You are using alpha configuration` is normal.

To type less, you can save the file list in an environment variable for this terminal:

```bash
export COMPOSE_FILE=compose.yaml:compose.override.yaml:compose.entra.yaml
docker compose ps
```

To go back to the development sign-in, start the stack without `compose.entra.yaml` (and `unset COMPOSE_FILE`).

## 6. Sign in and check the claims

1. Open a **private browser window** and go to <http://localhost:8080>.
2. The browser goes to the Microsoft sign-in page. Sign in with an account that you assigned in step 2.3.
3. The first time, Entra ID may ask you to accept the permissions. Accept.
4. Rosters opens. The user menu shows your Rosters account. **Switch user** is not there any more: you are signed in with Entra ID.

Now look at what reached the application. In the same window, open <http://localhost:8080/api/v1/me>. Near the end you see:

```json
"identity": {
  "subject": "9f1c2a4e-...",
  "tenant_id": "72f988bf-...",
  "username": "casey.morgan@contoso.com",
  "email": "casey.morgan@contoso.com",
  "roles": ["Rosters.Supervisor"],
  "groups": []
},
"sign_out_url": "/oauth2/sign_out"
```

- `roles` are the app roles of step 2.3.
- `roles` at the top level of the answer (for example `["Supervisor"]`) and `permissions` are the **Rosters** roles and permissions. These decide what you can do.

### 6.1 Check that the headers cannot be forged

From a terminal, send a request with a forged header, without a session:

```bash
curl -i http://localhost:8080/api/v1/me -H 'X-Auth-Request-Preferred-Username: casey.morgan@contoso.com'
```

The answer must be `401` with `{"detail":"Not signed in"}`. nginx asked oauth2-proxy, got "no session", and never sent the request to the API.

### 6.2 What the other answers mean

| You see | Meaning | What to do |
|---|---|---|
| A Microsoft page: "AADSTS50105 ... not assigned to a role for the application" | Assignment is required, and you are not assigned. | Step 2.3. |
| `{"detail":"There is no active Rosters account for ..."}` | Entra ID signed you in, but Rosters has no active account with that username. | Step 3. Check the spelling of the username. |
| `{"detail":"Your organisation is not set up to use Rosters."}` | The tenant ID in the token is not the one in `ROSTERS_ENTRA_TENANT_ID`. | Check `.env`, then restart the API. |

## 7. Set up sign-out

By default, **Sign out** ends only the Rosters session. Entra ID still knows you, so the next visit signs you in again without a password. To sign out of Entra ID as well, give oauth2-proxy the Entra logout address.

1. Build the address. This command prints the value; replace the tenant ID and the public address:

   ```bash
   python3 - <<'PY'
   from urllib.parse import quote
   tenant = "<your tenant ID>"
   public = "http://localhost:8080"
   logout = (
       f"https://login.microsoftonline.com/{tenant}/oauth2/v2.0/logout"
       f"?post_logout_redirect_uri={quote(public + '/signed-out', safe='')}"
   )
   print("ROSTERS_SIGN_OUT_URL=/oauth2/sign_out?rd=" + quote(logout, safe=""))
   PY
   ```

2. Add the printed line to `.env`.
3. Restart the API: `docker compose -f compose.yaml -f compose.override.yaml -f compose.entra.yaml up -d api`.
4. In Rosters, select **Sign out**. You go to Microsoft, then to the **You have signed out** page.

> **Python note.** `quote(text, safe="")` encodes every special character for use inside a URL, for example `:` becomes `%3A` and `/` becomes `%2F`. The Entra logout address is a value **inside** the `rd` parameter, so it must be encoded; its own `post_logout_redirect_uri` value is encoded once more. The `f"..."` strings are *f-strings*: Python replaces `{tenant}` with the value of the variable.

oauth2-proxy only redirects to `login.microsoftonline.com` after sign-out (`OAUTH2_PROXY_WHITELIST_DOMAINS` in `compose.entra.yaml`). The `/signed-out` address must be a redirect URI of the app registration (step 1.1).

## 8. Move to production

In staging and production, Entra ID sign-on is always on:

```bash
docker compose -f compose.yaml -f compose.prod.yaml -f compose.entra.yaml up -d
```

Before the first start:

1. **App registration.** Create a separate registration for each environment (step 1), with the HTTPS addresses: `https://rosters.contoso.com/oauth2/callback` and `https://rosters.contoso.com/signed-out`.
2. **`.env`.** Set `ROSTERS_PUBLIC_URL=https://rosters.contoso.com`, the tenant ID and the client ID. **Remove** `ROSTERS_AUTH_COOKIE_SECURE`. Set `ROSTERS_ORGANISATION_ID` to the real organisation, and `ROSTERS_SIGN_OUT_URL` (step 7) with the HTTPS address.
3. **Secrets.** Put `entra_client_secret` and `oauth2_proxy_cookie_secret` in `secrets/`, next to the other production secrets (`db_password`, `session_secret`, `tls_cert.pem`, `tls_key.pem`).
4. **Accounts.** Create the accounts (step 3). In production there is no development sign-in, so the first administrator account must exist before people sign in. Create it with a seed or a database script that writes through the feature services, as `rosters.seed` does.
5. **Outbound access.** The `oauth2-proxy` container must reach `https://login.microsoftonline.com` (on the `egress` network). If a firewall controls outbound traffic, allow this address.
6. **Client secret expiry.** Add a reminder before the secret expires. To change it: create a new secret in Entra ID, replace `secrets/entra_client_secret`, and restart oauth2-proxy (`docker compose ... up -d --force-recreate oauth2-proxy`). Delete the old secret in Entra ID after the change.

The API refuses to start in production if `ROSTERS_PROXY_TENANT_ORGANISATIONS` is empty. `compose.entra.yaml` sets it from `ROSTERS_ENTRA_TENANT_ID`, so this happens only if you forget `compose.entra.yaml`.

## 9. Troubleshooting

| Problem | Likely cause | What to do |
|---|---|---|
| `docker compose` stops with `required variable ROSTERS_PUBLIC_URL is missing a value` | `.env` does not have the value. | Step 4.1. The message names the missing value. |
| oauth2-proxy log: `error performing OIDC discovery` or the container restarts | The tenant ID is wrong, or the container cannot reach `login.microsoftonline.com`. | Check `ROSTERS_ENTRA_TENANT_ID`. Check outbound network access. |
| Microsoft page: `AADSTS50011: The redirect URI ... does not match` | `ROSTERS_PUBLIC_URL` and the redirect URI in Entra ID are different (scheme, port, or `/` at the end). | Make them the same (step 1 and step 4.1). |
| Microsoft page: `AADSTS7000215: Invalid client secret` | The secret file has the **Secret ID**, a new line at the end, or an expired secret. | Step 1.2 and step 4.2 (use `printf '%s'`). Restart oauth2-proxy. |
| After sign-in, the browser goes back to Microsoft again and again | The session cookie is not saved: `Secure` cookie over plain HTTP. | On `http://`, set `ROSTERS_AUTH_COOKIE_SECURE=false`. On a server, use HTTPS. |
| oauth2-proxy log: an error that the e-mail address is missing | The person has no `email` claim (no mailbox, or step 1.3 not done). | Do step 1.3. If people have no mailboxes, change `emailClaim: email` to `emailClaim: preferred_username` in `compose.entra.yaml`. |
| `403` "There is no active Rosters account for ..." | No account with that username, or the account is inactive. | Step 3. |
| `identity.roles` is empty | The person has no app role assignment, or step 2.1 was not done. | Step 2.3. Sign out and sign in again: the roles are read at sign-in. |
| `identity.groups` is empty | No groups claim (step 1.4), or more than 200 groups. | Step 1.4 with **Groups assigned to the application**. |
| nginx log: `upstream sent too big header` | Very large tokens (many groups). | Increase `proxy_buffer_size` in `deploy/nginx/identity/entra/server.conf`. Better: use app roles instead of groups. |
| `403` "Your sign-in has no extn.testupn claim to match an account" | Step 3.1: the user has no `testupn` value, the optional claim is missing (step 3.1.4), or the session is older than the change. | Check the value (step 3.1.3) and the optional claims. Sign out and sign in again. |
| You changed the app roles, but Rosters shows the old ones | The session still has the old token. | Sign out and sign in again, or wait for the refresh (30 minutes). |

To see what oauth2-proxy does, read its log:

```bash
docker compose -f compose.yaml -f compose.override.yaml -f compose.entra.yaml logs -f oauth2-proxy
```

## 10. Summary of the values

| Where | Name | Example |
|---|---|---|
| Entra ID, redirect URIs | callback, signed-out page | `http://localhost:8080/oauth2/callback`, `http://localhost:8080/signed-out` |
| Entra ID, app roles | values | `Rosters.Administrator`, `Rosters.Supervisor`, `Rosters.Worker`, `Rosters.Auditor` |
| Entra ID, enterprise application | Assignment required | Yes |
| `.env` | `ROSTERS_PUBLIC_URL` | `http://localhost:8080` |
| `.env` | `ROSTERS_ENTRA_TENANT_ID`, `ROSTERS_ENTRA_CLIENT_ID` | GUIDs from the app registration |
| `.env` | `ROSTERS_AUTH_COOKIE_SECURE` | `false` (plain HTTP only) |
| `.env` | `ROSTERS_SIGN_OUT_URL` | Output of step 7 |
| Entra ID, app registration (test only) | directory extension attribute, optional claim | `extension_<client ID without dashes>_testupn`, in the token `extn.testupn` |
| `.env` (optional) | `ROSTERS_ORGANISATION_ID`, `ROSTERS_PROXY_USERNAME_CLAIM` | `00000000-0000-4000-8000-000000000001`, `preferred_username` (test only: `extn.testupn`) |
| `secrets/` | `entra_client_secret`, `oauth2_proxy_cookie_secret` | Step 4.2 |
| Command | Development | `docker compose -f compose.yaml -f compose.override.yaml -f compose.entra.yaml up --build -d` |
| Command | Production | `docker compose -f compose.yaml -f compose.prod.yaml -f compose.entra.yaml up -d` |
