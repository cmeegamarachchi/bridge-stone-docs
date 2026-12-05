# 50. Accounts and roles

| | |
|---|---|
| **Sign in as** | Jordan Lee (administrator), then the new account |
| **Time** | 30 minutes |
| **Use cases** | [MIN-11 Manage user accounts](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/minor/MIN-11-manage-user-accounts.md), [MIN-12 Create a custom role](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/minor/MIN-12-create-a-custom-role.md) |
| **Acceptance tests** | PAT-12 Custom roles, PAT-13 Worker view |
| **Before you start** | [01. The big picture](01-the-big-picture.md) |
| **Changes the data** | Yes. You add a custom role **Roster Viewer** and an account **Robin Shaw**. No plan changes. |

## What you will learn

- The difference between an account, a worker and a role.
- What a permission and a scope are.
- What the three built-in roles allow.
- How to create a custom role, create an account, and give the account a role.

## The idea

### Accounts, workers and roles

| Record | What it is | Example |
|---|---|---|
| **Account** | A login: a username (or email), a display name, and a status. | `casey.morgan@riotinto.test`, Casey Morgan |
| **Worker** | A person on the roster ([tutorial 40](40-workers-and-team-membership.md)). | Priya Nair, RT001 |
| **Role** | A named set of **grants**. Each grant is a **permission** with a **scope**. | Supervisor |

An account can be **linked** to a worker. Then the person sees **My roster** and **Team plan**. An account without a link is for people who are not on the roster, such as administrators and most supervisors.

A **new account has no roles**. It can sign in, but it can see and do nothing. You must give it at least one role.

### Permissions and scopes

A **permission** names an action, for example `ShiftPlan.Publish` ("publish shift plans"). A **scope** says **where** the permission applies:

| Scope | Meaning |
|---|---|
| **Whole organisation** | Everything. |
| **Supervised teams** | Only the teams that the account supervises on the date in question ([tutorial 51](51-supervisors-and-their-teams.md)). |
| **Own team** | Only the team of the linked worker, on the date in question. |
| **Self** | Only the linked worker's own records. |

The permission catalogue has 15 permissions:

| Permission | What it allows |
|---|---|
| `Worker.Read` | See workers, their teams, qualifications and expected shifts. |
| `Worker.Manage` | Create and change workers, team memberships and qualifications. |
| `Desk.Read` | See pods and desks. |
| `Desk.Manage` | Create and change pods, desks and desk requirements. |
| `Coverage.Read` | See desk coverage and gaps. |
| `ShiftPlan.Read` | See **published** shift plans. |
| `ShiftPlan.Create` | Create shift plans and see drafts. |
| `ShiftPlan.Update` | Change draft plans and create revisions. |
| `ShiftPlan.Publish` | Publish shift plans. |
| `Absence.Manage` | Record absences, and see absence types and notes. |
| `Role.Manage` | Create custom roles and give roles to users. |
| `Audit.Read` | See the audit log. |
| `Organisation.Manage` | Change the organisation, teams and pods. |
| `Configuration.Manage` | Change shift definitions, work arrangements, qualifications, absence types and coverage requirements. |
| `User.Manage` | Create user accounts and allocate supervisors to teams. |

> **Note.** `ShiftPlan.Read` alone shows only **published** and old revisions. To see a **draft**, a person needs `ShiftPlan.Create` or `ShiftPlan.Update` for the plan's team. This keeps drafts private to the people who plan.

### The built-in roles

The system has three built-in roles. You cannot change or delete them.

| Role | Grants |
|---|---|
| **Administrator** | Every permission, whole organisation. |
| **Supervisor** | Whole organisation: `Desk.Read`, `Coverage.Read`, `ShiftPlan.Read`. Supervised teams: `Worker.Read`, `ShiftPlan.Create`, `ShiftPlan.Update`, `ShiftPlan.Publish`, `Absence.Manage`. |
| **Worker** | Own team: `ShiftPlan.Read`. Self: `Worker.Read`. |

So a supervisor can **read** every team's published plans and all coverage, but can **change** only the plans of their own teams. A worker can read only their own team's published plans.

The sample data also has one **custom** role, **Auditor** (Quinn Harper): `ShiftPlan.Read`, `Coverage.Read`, `Desk.Read` and `Audit.Read`, whole organisation.

## Try it

### Step 1. Read the accounts

1. Sign in as **Jordan Lee**.
2. In the left menu, click **Users and roles**. The page has three tabs: **Accounts**, **Roles** and **Supervisors**.
3. On **Accounts**, you see six accounts. The column **Linked worker** shows **Priya Nair** and **Daniel Murphy** for their accounts, and "—" for the others.

### Step 2. Read the roles

1. Click the tab **Roles**.
2. Each role is a card. The built-in roles have the badge **Built in** with a lock. **Auditor** has the badge **Custom**.
3. Each card lists its permissions, grouped by scope. Look at **Supervisor**: under **Whole organisation** it has three permissions, and under **Supervised teams** it has five.

### Step 3. Create a custom role

The operations manager wants a few people to see all published plans and coverage on a wall screen and in meetings. They must not change anything, and they do not need the audit log.

1. On the **Roles** tab, click **New role**.
2. Enter the **Name** `Roster Viewer`.
3. Enter the **Description** `Reads published plans, coverage and desks. Changes nothing.`
4. In the list of permissions, choose a scope for three of them. Leave all others as **Not allowed**:

   | Permission | Scope |
   |---|---|
   | `ShiftPlan.Read` | **Whole organisation** |
   | `Coverage.Read` | **Whole organisation** |
   | `Desk.Read` | **Whole organisation** |

5. Click **Save**.

The new card **Roster Viewer** appears with the badge **Custom** and "0 account(s)".

### Step 4. Create an account

1. Click the tab **Accounts**, then **New account**.
2. The dialog says: "A new account has no roles. Assign a role to give access."
3. Enter the **Username or email** `robin.shaw@riotinto.test` and the **Display name** `Robin Shaw`.
4. Leave **Linked worker** as **Not linked**. Robin is a manager, not a worker on the roster.
5. Click **Save**.

The new row shows, in the **Roles** column: **No role: no access**.

### Step 5. Give the account a role

1. On the row **Robin Shaw**, click **Roles**.
2. The dialog says: "Changes apply at once, on the next request."
3. Tick **Roster Viewer**. Click **Done**.

The row now shows the role **Roster Viewer**.

### Step 6. Sign in as the new account

1. Click your name at the bottom of the left menu, and choose **Switch user**.
2. **Robin Shaw** is now in the list. Click it.
3. Look at the left menu. Robin sees **Overview**, and under **Planning**: **Shift plans**, **Coverage** and **Briefing**. There is no **Absences**, no **Expected shifts** and no **Administration**.
4. Click **Shift plans**. Robin sees the published, superseded and old plans of every team. The IS Team's **draft** for 4 to 17 January is **not** in the list.
5. Click a published plan, for example **Rail Controllers**, 7 to 20 December. Robin can read the grid. There are no buttons to change it: no **Add shift**, no **Publish**, no **Create revision**.
6. Click a cell. The panel says: "This revision is not a draft, so it cannot change. Create a revision to make changes." Robin cannot create a revision either.

This is acceptance test **PAT-12**: a read-only role can see what it is allowed to see, and cannot change rosters.

### Step 7. Link an account to a worker (read only)

You do not need to change anything here. Look at how linking works:

1. Switch back to **Jordan Lee**. Open **Users and roles**, tab **Accounts**.
2. Click the pencil icon on **Priya Nair**. The field **Linked worker** says **Priya Nair (RT001)**. Its hint says: "Link the account when the user is also on the roster: they can then see their own roster."
3. Click **Cancel**.

## What just happened

- You created a role from the permission catalogue, with a scope for each permission.
- You created an account. It had no access until you gave it a role.
- The menu and the pages changed for that account, and the server refused changes it does not allow.

## When something goes wrong

| Message or problem | What it means | What to do |
|---|---|---|
| An account can sign in but sees only **Overview** with "No access yet" | The account has no role. | Give it a role. |
| "Built-in roles cannot be changed." | You tried to change Administrator, Supervisor or Worker. | Create a custom role instead. |
| "You cannot remove the Administrator role from your own account." | This protects you from locking yourself out. | Ask another administrator. |
| "You cannot deactivate your own account." | The same protection. | Ask another administrator. |
| A custom role with **Supervised teams** scope does nothing | The account supervises no team. | Allocate the account to teams ([tutorial 51](51-supervisors-and-their-teams.md)). |

## Remember

- **Account** = login. **Worker** = person on the roster. **Role** = set of permissions with scopes.
- A new account has no roles and no access.
- A scope says where a permission applies: whole organisation, supervised teams, own team or self.
- `ShiftPlan.Read` shows published plans only. Drafts need `ShiftPlan.Create` or `ShiftPlan.Update`.
- Built-in roles cannot change. Make a custom role for other needs.

## Next

[51. Supervisors and their teams](51-supervisors-and-their-teams.md)
