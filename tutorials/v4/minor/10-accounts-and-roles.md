# N10. Accounts and roles

| | |
|---|---|
| **Sign in as** | Site Administrator, then Robin Tester, then the auditor you create |
| **Time** | 20 minutes |
| **Requirements** | REQ-109, REQ-119, REQ-120; [section 23](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#23-publication-history-and-access); model decision M-4 |
| **Before you start** | [N9. People](09-people.md) |
| **Changes the data** | Yes. You create two accounts and a custom role. |

## What you will learn

- The difference between an **account**, a **worker** and a **role**.
- How a role is a list of **permissions**, each with a **scope**.
- How to create an account, link it to a worker, and give it roles.
- How to create a custom role, for example a read-only auditor.

## The idea

- An **account** is a login: a username (an email address) and a display name. On a real server, people sign in with their Microsoft account, and Rosters finds the account by its username.
- An account can be **linked** to a **worker**. Then the person sees their own roster, and the scopes "own team", "own department", "supervised teams" and "superintended departments" follow from that worker's membership and appointments.
- A **role** is a list of **permissions**, each with a **scope**: where it applies. An account can have several roles.

The permissions:

| Permission | Allows |
|---|---|
| Organisation.Manage | Shifts, work arrangements, rotations, the calendar and the qualification catalogue. |
| Department.Manage | Departments, their places, codes, needs, teams, supervisors and superintendents. |
| Worker.Read / Worker.Manage | See / change workers, their teams, rotations, home places and qualifications. |
| Roster.Read | See published rosters. |
| Roster.ReadDraft | See draft changes to rosters, and their checks. |
| Roster.Edit | Change codes, cover marks and notes in the roster grid. |
| Roster.Publish | Publish rosters. |
| Leave.ReadType | See which kind of leave a worker has, not only "Away". |
| Report.Read | See equity, currency and other reports. |
| User.Manage / Role.Manage | Create accounts and link them to workers / create roles and give them to accounts. |
| Audit.Read | See the audit log. |

The scopes: **Whole organisation**, **Superintended departments** (the departments the person is superintendent of), **Supervised teams**, **Own department**, **Own team** and **Self**.

The four built-in roles:

| Role | Grants |
|---|---|
| **Administrator** | Every permission, whole organisation. |
| **Superintendent** | In superintended departments: Roster.Read, ReadDraft, Edit, Publish, Leave.ReadType, Report.Read, Worker.Read. |
| **Supervisor** | In their own department: Roster.Read, ReadDraft, Leave.ReadType, Report.Read, Worker.Read. In supervised teams: Roster.Edit, Roster.Publish. |
| **Worker** | Own team: Roster.Read. Self: Roster.Read, Worker.Read. |

So the **Supervisor** role alone gives no team to edit. The **appointment** to a team ([N6](06-teams-and-appointments.md)) does that. If the appointment moves to someone else, the access moves with it.

The menu only shows what a person may use. The server checks every request.

## Try it

### Step 1. Read the accounts

1. Sign in as **Site Administrator**. Under **Administration**, click **Users and roles**.
2. The tab **Accounts** lists every account with its roles, its linked worker and its status. For example **Iris Hurst**, iris.hurst@rosters.test, **Supervisor** and **Worker**, linked to the worker Iris Hurst.
3. **Sample data** (system-seed) is **Inactive**: the account that loaded the sample data. It cannot sign in.

### Step 2. Create Robin's account

1. Click **New account**. The dialog says "A new account has no roles. Assign a role to give access."
2. **Username or email**: `robin.tester@rosters.test`. **Display name**: `Robin Tester`.
3. **Linked worker**: **Robin Tester (Port Control)**. "Link the account when the user is also on the roster: they can then see their own roster."
4. Click **Save**.
5. On Robin's row, click **Roles**. The dialog **Roles of Robin Tester** says "Changes apply at once, on the next request."
6. Tick **Supervisor** and **Worker**. Click **Done**.

### Step 3. Sign in as Robin

1. Switch user to **Robin Tester**.
2. **Overview** says "Hello, Robin". **Departments** shows **Port Control**, "1 team · 2 people".
3. Click **Roster**. Port Control's roster opens as a **Draft**. Team 1 is not hatched: Robin supervises it.
4. Click **Checks**. Robin sees the open needs on the Port desk (**CHK-03**) and the cells not yet allocated (**CHK-13**).
5. Click Robin's own cell on a **D** day, type `pd d` and press **Enter**. The **Port desk D** need on that day shows `1/1`.

Robin can do all this because of two things together: the **Supervisor** role, and the appointment to Team 1.

### Step 4. Create a custom role: an auditor

An auditor reads the published rosters and the audit log in the whole organisation, and changes nothing.

1. Switch user to **Site Administrator**. Open **Users and roles**, tab **Roles**.
2. The page lists the four built-in roles (marked **Built in**), each with its description, the number of accounts, and its permissions grouped by scope.
3. Click **New role**. The dialog **New custom role** says "Choose each permission and where it applies. “Supervised teams” and “Superintended departments” follow the appointments made on each department's page."
4. **Name**: `Auditor`. **Description**: `Reads rosters and the audit log. Changes nothing.`
5. For each permission there is a list, starting at **Not allowed**. Set:
   - **Roster.Read**: **Whole organisation**;
   - **Audit.Read**: **Whole organisation**.
6. Click **Save**. **Auditor** is in the list.

### Step 5. Give it to an account, and try it

1. Tab **Accounts**, **New account**: **Username or email** `auditor@rosters.test`, **Display name** `Audit Reader`, **Linked worker**: **Not linked**. Click **Save**.
2. On its row, click **Roles**, tick **Auditor**, and click **Done**.
3. Switch user to **Audit Reader**.
4. The menu has **Overview**, **Roster** and **Audit log**. No **My roster** (the account is not linked to a worker), and no **Administration**.
5. Open **Roster**, **Train Control**. The badge says **Published**: without Roster.ReadDraft, the auditor sees only the published roster. There is no **Publish** button, and cells cannot be changed. Leave shows as **Away**: the role has no Leave.ReadType.
6. Open **Audit log**: the auditor sees every change ([N11](11-audit-log.md)).

## What just happened

- You created an account for Robin, linked it to Robin's worker, and gave it the Supervisor and Worker roles. With the appointment from [N9](09-people.md), Robin could edit Team 1 at once.
- You created a custom **Auditor** role with two permissions, gave it to a new account, and saw what it may and may not see.

## When something goes wrong

| What you see | What it means | What to do |
|---|---|---|
| A new user sees only **Overview** | The account has no roles. | Click **Roles** on the account and tick a role. |
| A supervisor cannot edit their team | The account is not linked to their worker, or the worker is not appointed to the team on that date. | Link the account; check the appointment ([N6](06-teams-and-appointments.md)). |
| **Linked worker** does not list a person | The person is not in a department you can see. | Add the person first ([N9](09-people.md)). |
| "You do not have permission for this (…)" | The server refused a request: the role does not allow it, in that scope. | Give a role that does, or ask someone who has it. |

## Remember

- **Account** = login. **Worker** = person on the roster. **Role** = permissions with scopes.
- Link an account to a worker so the person sees their own roster, and so team and department scopes work.
- Supervisor and superintendent access follows **appointments**, not only roles.
- Custom roles combine any permissions and scopes. The server checks every request.

## Next

[N11. The audit log](11-audit-log.md)
