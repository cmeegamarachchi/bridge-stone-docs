# N11. The audit log

| | |
|---|---|
| **Sign in as** | Site Administrator |
| **Time** | 10 minutes |
| **Requirements** | REQ-119, REQ-52; [section 23](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#23-publication-history-and-access) |
| **Before you start** | Any tutorial that changes data, for example [N10](10-accounts-and-roles.md) |
| **Changes the data** | No |

## What you will learn

- What the audit log records, and why nobody can change it.
- How to filter it by area, and read the values before and after a change.

## The idea

Every change in Rosters writes an **audit entry** in the same step as the change itself: who made it, when, what it was, the values **before** and **after**, and a **reason** when one was given. If the change fails, no entry is written; if the entry cannot be written, the change fails too.

The audit log is **append-only**: entries are never changed or deleted. Even the application cannot delete them, because the database refuses it. That is why the only way to remove tutorial changes is a new database ([00](../00-getting-started.md), section 5).

The audit log is also the history of things that keep only their current value. A code's settings, for example, keep only the current setting; the audit log says what it was before, and who changed it.

The sample data was loaded through the same services as any other change, so the log starts with the entries of **Sample data**.

## Try it

1. Sign in as **Site Administrator**. Click **Audit log**.
2. The page says "Every change: who made it, when, the values before and after, and the reason. Entries are never changed or deleted."
3. The table has **When**, **Who**, **What** and **Reason**. The newest entries are first. If you followed N10, the first rows are by **Site Administrator**: **Role Assigned** and **User Created**, each with a small tag naming the kind of record (`UserAccount`), and below them **Role Created** for the role you made.
4. Click a row. It opens and shows **Before** and **After**: the values of each field. For a new record there is only **After**.
5. In the **Area** list, choose **Codes**. Only code changes are shown: the codes you created in [N8](08-allocation-codes.md), then the codes that **Sample data** created. Open the entry for `TR PD D`: **After** lists the settings it was created with: `code` TR PD D, `kind` training, `trains_on_id` (the id of `PD D`), and the others.
6. Choose **Roster edits and publications**. You see the roster changes of the major set, if you followed it: **Roster Codes Set**, **Roster Undone** (from [M2](../major/02-give-codes.md), Step 5), **Roster Swap**, **Roster Published**, each by the person who did it.
7. At the bottom, **Newer** and **Older** move 50 entries at a time.

The areas: **All changes**, **Roster edits and publications**, **People**, **Teams**, **Supervisors and superintendents**, **Departments**, **Places and needs**, **Codes**, **Rotations**, **Shifts**, **Calendar**, **Qualifications**, **Roles** and **Accounts**.

## What just happened

- You read the audit log, filtered it by area, and opened an entry to see its values before and after.

## When something goes wrong

| What you see | What it means | What to do |
|---|---|---|
| **Audit log** is not in the menu | Your roles have no **Audit.Read**. | Ask an administrator ([N10](10-accounts-and-roles.md)). |
| You want to undo a change | The audit log is a record, not an undo. | In the roster grid, **Undo** (**Ctrl+Z**) takes back your own recent changes ([M2](../major/02-give-codes.md)); it is recorded as **Roster Undone**. Anywhere else, make the opposite change. It is recorded too. |

## Remember

- Every change writes an audit entry, in the same step: who, when, what, before, after, reason.
- Nobody can change or delete audit entries.
- The audit log is the history of settings that keep only their current value.

## Next

The end of the minor set. See the appendices: [A1. Sample data at a glance](../A1-sample-data-at-a-glance.md), [A2. Glossary](../A2-glossary.md), [A3. The checks](../A3-the-checks.md).
