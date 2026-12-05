# 90. Read-only roles

| | |
|---|---|
| **Sign in as** | Quinn Harper (auditor) |
| **Time** | 10 minutes |
| **Use case** | [MIN-12 Create a custom role](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/minor/MIN-12-create-a-custom-role.md) (the result) |
| **Acceptance test** | PAT-12 Custom roles |
| **Before you start** | [50. Accounts and roles](50-accounts-and-roles.md) |
| **Changes the data** | No |

## What you will learn

- What a person with a read-only role can see.
- What such a person cannot see or do, even when they try.

## The idea

Some people need to **read** the roster but must never change it: managers, auditors, people who prepare reports. An administrator gives them a **custom role** with only "read" permissions.

The sample data has the custom role **Auditor**, given to **Quinn Harper**:

| Permission | Scope | Gives |
|---|---|---|
| `ShiftPlan.Read` | Whole organisation | Published and old revisions of every team's plans. The **Briefing**. |
| `Coverage.Read` | Whole organisation | The **Coverage** page. |
| `Desk.Read` | Whole organisation | Pods and desks (inside plans and coverage). |
| `Audit.Read` | Whole organisation | The **Audit log**. |

In [tutorial 50](50-accounts-and-roles.md) you made a similar role, **Roster Viewer**, without `Audit.Read`.

## Try it

### Step 1. The menu

1. Sign in as **Quinn Harper**.
2. The **Overview** shows a set of tiles: one for each area that Quinn can open, with a short description.
3. The left menu has **Overview**; under **Planning**: **Shift plans**, **Coverage** and **Briefing**; under **Administration**: only **Audit log**.

### Step 2. Plans

1. Click **Shift plans**. The list has every team's **Published** and **Superseded** plans. There are no **Draft** or **Cancelled** plans. Quinn cannot see work that is not finished.
2. Open the **IS Team** plan **7 Dec – 20 Dec 2026** with the status **Superseded** (revision 1). Quinn can read the old revision: the grid, the revision history, the reasons and the confirmed gaps.
3. Click **Validate**. Quinn can check a plan against the rules. This changes nothing.
4. There is no **Create revision** and no **Publish**. Click a cell: the panel shows the assignments, and says that the revision cannot change.

### Step 3. Try something that is not allowed

1. In the browser's address bar, replace the end of the address with `/absences`, and press Enter.
2. The page opens, but it cannot load any data. It shows an error from the server. Quinn has no `Absence.Manage` permission.

The menu hides what Quinn cannot use, but the menu is not the protection. The **server** refuses every request that Quinn's role does not allow.

### Step 4. Coverage and audit

1. Click **Coverage**. Quinn sees the coverage of all pods from published plans, like a supervisor.
2. Click **Audit log**. [Tutorial 91](91-history-and-the-audit-log.md) explains it.

## Remember

- A read-only role is a custom role with only read permissions.
- `ShiftPlan.Read` shows published and old revisions, never drafts.
- The server checks every request. Typing an address does not give more access.

## Next

[91. History and the audit log](91-history-and-the-audit-log.md)
