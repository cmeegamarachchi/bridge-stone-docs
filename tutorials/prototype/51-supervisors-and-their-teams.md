# 51. Supervisors and their teams

| | |
|---|---|
| **Sign in as** | Jordan Lee (administrator), then Casey Morgan (supervisor) |
| **Time** | 20 minutes |
| **Use case** | [MIN-13 Allocate a supervisor to teams](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/minor/MIN-13-allocate-a-supervisor-to-teams.md) |
| **Acceptance test** | PAT-11 Supervisor access |
| **Before you start** | [50. Accounts and roles](50-accounts-and-roles.md) |
| **Changes the data** | Yes. Casey Morgan also supervises the team **Graduate Controllers** (from [tutorial 10](10-organisation-teams-pods-and-desks.md)). |

## What you will learn

- How the Supervisor role and the supervisor allocation work together.
- How to allocate a supervisor to a team, and how to end an allocation.
- What a supervisor can see and do for their own teams, and for other teams.

## The idea

The **Supervisor** role gives five permissions with the scope **Supervised teams** ([tutorial 50](50-accounts-and-roles.md)). But which teams are "supervised"? That comes from a separate record: the **supervisor team assignment** (in the screens: **allocation**). It says "this account supervises this team, from this date until this date (or open)".

```mermaid
flowchart LR
    A["Account<br/>Casey Morgan"] -->|has role| R["Supervisor<br/>(permissions with scope<br/>'Supervised teams')"]
    A -->|supervises, from 1 Jul 2026| T1["Rail Controllers"]
    A -->|supervises, from 1 Jul 2026| T2["Yard Planners"]
```

Both are needed. A role without an allocation gives no team. An allocation without a role gives no permission.

The allocations in the sample data:

| Supervisor | Teams |
|---|---|
| Casey Morgan | Rail Controllers, Yard Planners |
| Taylor Reid | IS Team, Health and Safety, Admin |

A team can have more than one supervisor, and a supervisor can have many teams.

### What a supervisor can do

| For their own teams | For other teams |
|---|---|
| See the workers, their qualifications and expected shifts | No |
| Create, change and publish plans, and see drafts | No: other teams' drafts are not even listed |
| Record and change absences, and see the absence type and notes | No |
| Read published plans | Yes, read only |
| See all pods, desks and coverage | Yes (the whole organisation) |

The scope is checked **for a date**. For a plan, the date is the first day of the planning period. If Casey's allocation to a team ended yesterday, Casey can no longer create or change that team's plans.

## Try it

### Step 1. Read the allocations

1. Sign in as **Jordan Lee**.
2. In the left menu, click **Users and roles**, then the tab **Supervisors**.
3. There is one card per team. Each card lists its supervisors, with dates. **Rail Controllers** has **Casey Morgan**, "From 1 Jul 2026". The new team **Graduate Controllers** says "No supervisor allocated."

### Step 2. Allocate a supervisor

1. Click **Allocate supervisor**.
2. The dialog says: "The account needs a role with a 'Supervised teams' scope, for example Supervisor (MIN-13)."
3. Choose the **Account** **Casey Morgan (Supervisor)**.
4. Choose the **Team** **Graduate Controllers**.
5. Leave **From** as today and **Until** empty.
6. Click **Save**.

The **Graduate Controllers** card now lists Casey Morgan with the badge **Active**.

> **Note.** To stop an allocation, click **End** on it and give the last day. The record stays in the history, so you can always see who supervised a team on a past date. Do not end any allocation now.

### Step 3. See the scope as the supervisor

1. Switch to **Casey Morgan**.
2. The **Overview** shows one card per supervised team: **Graduate Controllers**, **Rail Controllers** and **Yard Planners**. Graduate Controllers says "No plans in the next six weeks".
3. In the left menu, click **Shift plans**. Click **New plan**. Open the **Team** list. It has only Casey's three teams. Click **Cancel**.

### Step 4. Try to plan for another team

1. Still as Casey, look at the **Shift plans** list. Choose **IS Team** in the team filter.
2. You see the IS Team's published and superseded plans. You do **not** see the IS Team's **draft** for 4 to 17 January. For Casey, it does not exist.
3. Click the IS Team's published plan for 7 to 20 December. The page shows the grid, but there is no **Create revision** button. Click a cell: the panel says that this revision cannot change.

This is acceptance test **PAT-11**. Casey can view other teams' published assignments, but cannot change them or plan for those teams.

### Step 5. See what is shared

1. Still as Casey, click **Coverage** in the left menu. Casey sees every pod, including the **Systems Pod** of the IS Team.
2. Click **Absences**. Casey sees only absences of Casey's teams. The sample absences (Liam and Hannah) are in the IS Team, so the list is empty for Casey.

## What just happened

- You gave Casey a new team by adding an allocation. You did not change Casey's role.
- The menu, the team lists and the plans changed at once.
- Casey could read other teams' published plans and coverage, but could not see their drafts or change anything.

## When something goes wrong

| Problem | What it means | What to do |
|---|---|---|
| A supervisor cannot see a team's plans to change them | The supervisor has no current allocation to that team. | Allocate the supervisor, or check the dates of the allocation. |
| A supervisor can see the team but cannot publish | The account's role lacks `ShiftPlan.Publish` for supervised teams. | Check the account's roles. |
| The **Team** list in **New plan** is empty | The account supervises no active team today. | Allocate a team. |

## Remember

- Supervisor = the **role** (what) plus **allocations** (which teams, which dates).
- Supervisors change only their own teams. They can read other teams' published plans and all coverage.
- Other teams' drafts are invisible.
- Allocations have dates. End one instead of deleting it.

## Next

- Administrators: [70. Record absences](70-record-absences.md), section "Absence types".
- Supervisors: [60. Create a shift plan](60-create-a-shift-plan.md).
