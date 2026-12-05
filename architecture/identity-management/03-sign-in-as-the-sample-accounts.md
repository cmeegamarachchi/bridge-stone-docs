# Sign in as the sample accounts with Entra ID (test data set)

| | |
|---|---|
| **For** | Testers and engineers who want to use the sample data (the RioTinto data set) with real Entra ID sign-on |
| **Time** | 20 minutes (method A) |
| **Before you start** | Follow [02. Set up Entra ID sign-on](02-entra-id-setup-tutorial.md), steps 1, 2, 4 and 5. Step 3 (create accounts) is not needed: the sample accounts exist already. |
| **Use only in** | Development and test tenants. Never in production. |

## What you will learn

- Why a real Entra ID user cannot sign in as a sample account without extra set-up.
- Method A (recommended): map test users to sample accounts with the **Email** field, in the Entra admin center only.
- Method B: map them with a custom attribute, `testupn`, with Microsoft Graph.
- How to go back to normal sign-in.

## 1. The idea

The sample data has six accounts. The [tutorials](../../tutorials/prototype/README.md) and the automated tests use them:

| Rosters account (username) | Name | Rosters role |
|---|---|---|
| `jordan.lee@riotinto.test` | Jordan Lee | Administrator |
| `casey.morgan@riotinto.test` | Casey Morgan | Supervisor (Rail Controllers, Yard Planners) |
| `taylor.reid@riotinto.test` | Taylor Reid | Supervisor (IS Team, Health and Safety, Admin) |
| `priya.nair@riotinto.test` | Priya Nair | Worker (linked to RT001) |
| `daniel.murphy@riotinto.test` | Daniel Murphy | Worker (linked to RT006) |
| `quinn.harper@riotinto.test` | Quinn Harper | Auditor (custom role) |

The full data set is in [sample-data-riotinto-control-room.md](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/sample-data-riotinto-control-room.md).

After the sign-in, Rosters reads **one claim** of the ID token and looks for an account with that username ([architecture, section 6](01-entra-id-architecture.md#6-how-the-api-turns-the-headers-into-a-user)). The setting `ROSTERS_PROXY_USERNAME_CLAIM` names the claim. The default is `preferred_username`, the sign-in name of the person, for example `test.supervisor@contoso.com`.

A real user in your tenant cannot have the sign-in name `casey.morgan@riotinto.test`: the domain `riotinto.test` does not belong to your tenant. So the default cannot find the sample accounts.

The solution: put the sample username in **another claim** that you can set on a test user, and tell Rosters to compare that claim instead. Each test user then signs in as one sample account:

| Entra ID test user (sign-in name) | Value in the claim | Signs in to Rosters as |
|---|---|---|
| `test.admin@contoso.com` | `jordan.lee@riotinto.test` | Jordan Lee, Administrator |
| `test.supervisor@contoso.com` | `casey.morgan@riotinto.test` | Casey Morgan, Supervisor |
| `test.worker@contoso.com` | `priya.nair@riotinto.test` | Priya Nair, Worker |

Nothing changes in nginx or oauth2-proxy. Rosters receives the whole ID token, so it can read any claim.

> **Warning.** Anyone who can change this claim on a user can sign in as **any** Rosters account. Use these methods only in development and test tenants, with test users. In production, Rosters must compare the sign-in name (`preferred_username`), which only Entra ID controls.

| | Method A: Email field | Method B: `testupn` attribute |
|---|---|---|
| Claim | `email` | `extn.testupn` |
| Where you set it | Entra admin center only | Microsoft Graph (Azure CLI or Graph Explorer) |
| Works for users with an Exchange Online mailbox | No (Exchange controls their e-mail address) | Yes |
| Changes the app registration | No | Yes (an attribute and an optional claim) |

Use **method A** with test users that have no licence and no mailbox. Use **method B** only if your test users must have mailboxes.

## 2. Method A (recommended): the Email field

### A1. Create the test users

Do this for each sample account that you want to use.

1. Open the **Microsoft Entra admin center** (<https://entra.microsoft.com>).
2. Go to **Entra ID** > **Users** > **New user** > **Create new user**.
3. Fill in the form:

   | Field | Example |
   |---|---|
   | **User principal name** | `test.supervisor` @ your domain |
   | **Display name** | `Test Supervisor (Casey Morgan)` |
   | **Password** | Let Entra ID create one, and copy it. |

4. Select **Review + create** > **Create**.

Do **not** give these users a Microsoft 365 licence. A licence creates a mailbox, and then you cannot change the e-mail address (step A2).

### A2. Set the e-mail address

1. Open the test user, and select **Edit properties**.
2. Go to **Contact information**.
3. In **Email**, enter the sample username, for example `casey.morgan@riotinto.test`.
4. Select **Save**.

If the portal does not let you edit **Email**, the user has a mailbox; use a user without a licence, or method B. If the portal refuses the address because of its domain, use method B.

### A3. Give the test users access to Rosters

1. Go to **Entra ID** > **Enterprise applications** > your Rosters application > **Users and groups** > **Add user/group**.
2. Select the test users and an app role, for example **Rosters Supervisor** for the test supervisor ([guide 02, step 2.3](02-entra-id-setup-tutorial.md#23-assign-people-and-roles)).
3. Select **Assign**.

The app role does not give permissions in Rosters (decision D-06). The **sample account's** Rosters role decides what the person can do. Choose the matching app role anyway, so that the data is consistent.

### A4. Check that the ID token has the `email` claim

The ID token contains `email` only if the optional claim is set up: [guide 02, step 1.3](02-entra-id-setup-tutorial.md#13-add-the-optional-claims). Check that **Token configuration** of the app registration lists `email` for the **ID** token.

### A5. Tell Rosters to compare the e-mail address

1. Add this line to `.env` in roster-manager:

   ```bash
   ROSTERS_PROXY_USERNAME_CLAIM=email
   ```

2. Leave `ROSTERS_ORGANISATION_ID` out of `.env`. The default is the sample organisation, `00000000-0000-4000-8000-000000000001`, which has the sample accounts.
3. Recreate the API, so that it reads `.env` again ([guide 02, step 5.1](02-entra-id-setup-tutorial.md#51-restart-after-a-change)):

   ```bash
   docker compose -f compose.yaml -f compose.override.yaml -f compose.entra.yaml up -d --force-recreate --no-deps api
   ```

### A6. Sign in and check

1. Open a **private browser window** and go to <http://localhost:8080>.
2. Sign in as `test.supervisor@contoso.com` (the first time, Entra ID asks you to change the password).
3. Rosters opens as **Casey Morgan**. You can now follow the [prototype tutorials](../../tutorials/prototype/README.md) that sign in as Casey Morgan.
4. Open <http://localhost:8080/api/v1/me> and check:
   - `username` is `casey.morgan@riotinto.test`, and `roles` is `["Supervisor"]`: Rosters chose the sample account.
   - `identity.username` is `test.supervisor@contoso.com`: this is who signed in at Entra ID.
   - `identity.email` is `casey.morgan@riotinto.test`: this is the claim that Rosters compared.

The audit log records the Rosters account (Casey Morgan), not the Entra ID user.

To use another sample account, sign out and sign in as another test user. The development sign-in page and **Switch user** are not available with Entra ID sign-on.

## 3. Method B: the `testupn` attribute

Use this method if your test users have mailboxes, or if the portal does not accept the e-mail address.

First create the test users and give them access to Rosters, as in steps A1 and A3. (Here the test users may have a licence.) Then follow steps B1 to B6.

Entra ID can store extra values on users in a **directory extension attribute**. An attribute belongs to one app registration. Its full name is `extension_<client ID without dashes>_testupn`. You add it to the ID token as an optional claim. In the token, its name is short: `extn.testupn`. Rosters receives the whole ID token (`X-Auth-Request-Id-Token`), so it can read any claim, including this one. Nothing changes in nginx or oauth2-proxy.

The commands below use the Azure CLI (`az`), signed in to your tenant with `az login --tenant <tenant ID>`. The Azure CLI is also in **Azure Cloud Shell** in the Azure portal. You can send the same requests with **Graph Explorer** (<https://developer.microsoft.com/graph/graph-explorer>). Your Entra role must allow the changes: **Application Administrator** (or owner of the app registration) for steps B2 and B4, and **User Administrator** for step B3.

### B1. Find the IDs

Set two shell variables. The *object ID* of the app registration is different from its client ID; this command finds it.

```bash
CLIENT_ID=<Application (client) ID from guide 02, step 1>
APP_OBJECT_ID=$(az ad app show --id "$CLIENT_ID" --query id -o tsv)
ATTRIBUTE="extension_${CLIENT_ID//-/}_testupn"
echo "$ATTRIBUTE"
```

`${CLIENT_ID//-/}` is a bash feature: it removes every `-` from the value. The output looks like `extension_0a1b2c3d4e5f60718293a4b5c6d7e8f9_testupn`.

### B2. Create the attribute

Create the attribute on the app registration. Do this once.

```bash
az rest --method POST \
  --uri "https://graph.microsoft.com/v1.0/applications/$APP_OBJECT_ID/extensionProperties" \
  --headers Content-Type=application/json \
  --body '{"name": "testupn", "dataType": "String", "targetObjects": ["User"]}'
```

The answer contains `"name": "extension_..._testupn"`. It must be the same as `$ATTRIBUTE`.

### B3. Set the value on each test user

The value is the username of the Rosters account (at most 256 characters).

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

### B4. Add the attribute to the ID token

The **Token configuration** page cannot do this for an ID token, so change the optional claims of the app registration directly. This request **replaces** all optional claims, so it also repeats `email` and `upn` from guide 02, step 1.3.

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

### B5. Tell Rosters to compare the attribute

Add this line to `.env`, then recreate the API (`docker compose -f compose.yaml -f compose.override.yaml -f compose.entra.yaml up -d --force-recreate --no-deps api`):

```bash
ROSTERS_PROXY_USERNAME_CLAIM=extn.testupn
```

As in step A5, leave `ROSTERS_ORGANISATION_ID` out of `.env`, so that people sign in to the sample organisation.

### B6. Check

Sign out, then sign in as `test.supervisor@contoso.com` (a new sign-in gets a new ID token with the claim). Open `/api/v1/me`:

- `username` is `casey.morgan@riotinto.test`, and `roles` is `["Supervisor"]`: Rosters chose the sample account.
- `identity.username` is still `test.supervisor@contoso.com`: this is who signed in at Entra ID. The audit log records the Rosters account (Casey Morgan).

With `ROSTERS_PROXY_USERNAME_CLAIM=extn.testupn`, a user **without** `testupn` cannot sign in to Rosters: they get `403` "Your sign-in has no extn.testupn claim to match an account".

## 4. Go back to normal sign-in

1. Remove `ROSTERS_PROXY_USERNAME_CLAIM` from `.env` (the default is then `preferred_username`), or set it to `preferred_username`.
2. Recreate the API (step A5).
3. Delete the test users, or remove their assignment to the Rosters application.
4. Method B only: remove the `testupn` values (send the PATCH request of step B3 with `null`). You can keep the attribute and the optional claim: without values, they do nothing.

To go back to the **development** sign-in (choose a sample account from a list, without Entra ID), start the stack without `compose.entra.yaml` ([guide 04](04-development-sign-in-and-impersonation.md) explains it in full). `--remove-orphans` stops the `oauth2-proxy` container, which the stack no longer uses. If you set `COMPOSE_FILE` (guide 02, step 5), unset it first.

```bash
unset COMPOSE_FILE
docker compose up --build -d --remove-orphans
```

## 5. Reset the sample data

The sample data changes when you follow the tutorials. To load it fresh, delete the database volume and start again. The seed runs automatically and moves the dates so that "today" is this week's Monday:

```bash
docker compose -f compose.yaml -f compose.override.yaml -f compose.entra.yaml down -v
docker compose -f compose.yaml -f compose.override.yaml -f compose.entra.yaml up --build -d
```

The Entra ID set-up (test users, attributes, `.env`) does not change: the usernames of the sample accounts are always the same.

## 6. Troubleshooting

| Problem | Likely cause | What to do |
|---|---|---|
| `403` "There is no active Rosters account for ..." with your **real** sign-in name | `ROSTERS_PROXY_USERNAME_CLAIM` is not set, or the API container is older than the change in `.env` (`docker compose restart` does not read `.env` again). | Step A5 (or B5), with `--force-recreate`. Check: `docker compose ... exec api env \| grep ROSTERS_PROXY`. |
| `403` "There is no active Rosters account for" followed by a GUID, or "Your sign-in has no email claim to match an account" | The `email` optional claim is missing, the user has no **Email** value, or the session is older than the change. | Steps A2 and A4. Sign out and sign in again. |
| `403` "Your sign-in has no extn.testupn claim to match an account" | The user has no `testupn` value, the optional claim is missing, or the session is older than the change. | Steps B3 and B4. Sign out and sign in again. |
| `403` "There is no active Rosters account for casey.morgan@riotinto.test" | The sample data is not loaded, or `ROSTERS_ORGANISATION_ID` is not the sample organisation. | Remove `ROSTERS_ORGANISATION_ID` from `.env`. Check that the `seed` service ran: `docker compose ... logs seed`. |
| `403` "Your organisation is not set up to use Rosters." | The tenant ID in `.env` is not the tenant of the test user. | Check `ROSTERS_ENTRA_TENANT_ID`. |
| The **Email** field cannot be edited | The user has an Exchange Online mailbox. | Use a user without a licence (step A1), or method B. |
| After a change in Entra ID, Rosters still shows the old account | The session still has the old ID token. | Sign out and sign in again. |
