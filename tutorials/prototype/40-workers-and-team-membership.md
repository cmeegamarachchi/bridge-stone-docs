# 40. Workers and team membership

| | |
|---|---|
| **Sign in as** | Jordan Lee (administrator) |
| **Time** | 25 minutes |
| **Use cases** | [MIN-04 Add a worker](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/minor/MIN-04-add-a-worker-and-record-qualifications.md), [MIN-05 Transfer a worker to another team](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/minor/MIN-05-transfer-a-worker-to-another-team.md) |
| **Acceptance test** | PAT-02 Worker team transfer |
| **Before you start** | [10. Organisation, teams, pods and desks](10-organisation-teams-pods-and-desks.md) (you need the team **Graduate Controllers**) |
| **Changes the data** | Yes. You add a new worker, Noah Singh, who starts on 4 January 2027 and moves to the Rail Controllers on 18 January 2027. No tutorial plan is affected, because all tutorial plans end before 18 January. |

## What you will learn

- What a worker record is, and how it differs from a user account.
- Why team membership is a separate record with dates.
- How to add a worker and put the worker in a team.
- How to transfer a worker to another team, and keep the history.

## The idea

A **worker** is a person who can be put on the roster. A worker has an **employee number** (unique in the organisation), a first and last name, an optional display name, and **employment dates**.

A worker is **not** a login. A login is an **account** ([tutorial 50](50-accounts-and-roles.md)). Many workers never sign in. An account can be linked to a worker, so that the person can read their own roster.

### Team membership is a record with dates

The worker record does not hold a team. Instead, a separate **team membership** record says "this worker is in this team, from this date until this date (or open)".

```mermaid
flowchart LR
    W["Worker<br/>Noah Singh, RT025<br/>employed from 4 Jan 2027"]
    M1["Team membership<br/>Graduate Controllers<br/>4 Jan – 17 Jan 2027"]
    M2["Team membership<br/>Rail Controllers<br/>from 18 Jan 2027"]
    W --> M1
    W --> M2
```

The rules are:

- While employed, a worker belongs to **exactly one** team at any time.
- Memberships of one worker **must not overlap**.
- A membership must be **inside** the employment dates.
- A **transfer** ends the current membership on the day before, and starts the new one, in one step.
- The old membership is **kept**. So the system can always answer "which team was this worker in on that date?". Old plans still show the team that the worker was in then.

### Why this matters for planning

A worker can be put in a plan only if they belong to the plan's team **at the start of the assignment** (rule PVR-06, a hard rule). So:

- Before 4 January, Noah cannot be in any plan (he is not employed).
- From 4 to 17 January, Noah can be in a **Graduate Controllers** plan only.
- From 18 January, Noah can be in a **Rail Controllers** plan.

The sample data has a real example of this rule. **Ben Taylor** is a Rail Controller. He holds the first aid qualifications that the safety desk HS-01 needs. But he cannot be put in a **Health and Safety** plan, because he is not in that team.

## Try it

### Step 1. Read the workers

1. Sign in as **Jordan Lee**.
2. In the left menu, click **Workers**. The table lists 24 workers, with **Name** (and employee number), **Team today**, **Employed since** and **Status**.
3. Type `Olivia` in the search box. **Olivia Brooks** (RT017) is a new starter. Her employment, team membership and work arrangement all start on **Monday 14 December 2026** ("today" in the sample data).
4. Click her row. A panel opens with three tabs: **Teams**, **Qualifications** and **Roster**.
5. On the **Teams** tab you see one record: **Yard Planners**, "From 14 Dec 2026". The text says: "Team history is kept: past plans still show the team the worker was in then (PFR-35)."
6. Close the panel.

### Step 2. Add a worker

The first graduate, **Noah Singh**, starts on **Monday 4 January 2027**.

1. Click **Add worker**.
2. Fill in the form:

   | Field | Value |
   |---|---|
   | First name | `Noah` |
   | Last name | `Singh` |
   | Employee number | `RT025` |
   | Display name | leave empty |
   | Employed from | `2027-01-04` |
   | Employed until | leave empty |

3. Click **Save**.

The new row shows **Team today**: **No team**. That is correct. Noah has no membership yet, and he is not employed today.

### Step 3. Put the worker in a team

1. Click the row **Noah Singh**. The panel opens on the **Teams** tab. It is empty.
2. Click **Add membership**.
3. Choose the **Team** **Graduate Controllers**. **From** is already `2027-01-04` (the employment start). Leave **Until** empty.
4. Click **Save**.

The record "Graduate Controllers, From 4 Jan 2027" appears with the badge **Starts later**.

### Step 4. Transfer the worker

Noah's training is planned to take two weeks. From **Monday 18 January 2027** he will join the Rail Controllers.

1. In Noah's panel, on the **Teams** tab, click **Transfer**.
2. The dialog says: "Ends the current membership the day before and starts the new one, in one step (MIN-05)."
3. Choose the **New team** **Rail Controllers**.
4. Set **First day in the new team** to `2027-01-18`.
5. Enter the **Reason** `Graduate training completed; joins crew D.`
6. Click **Transfer**.

The **Teams** tab now shows two records:

| Record | Dates | Badge |
|---|---|---|
| Rail Controllers | From 18 Jan 2027 | **Starts later** |
| Graduate Controllers | 4 Jan – 17 Jan 2027 | **Starts later** |

The system ended the first membership on **17 January**, the day before the new one. There is no gap and no overlap.

### Step 5. Ask the history question

The system can say which team Noah is in on any date:

| Date | Team |
|---|---|
| 1 January 2027 | none (not yet employed) |
| 10 January 2027 | Graduate Controllers |
| 20 January 2027 | Rail Controllers |

You can see this on the **Teams** tab: each record has its dates. In [tutorial 91](91-history-and-the-audit-log.md) you find the transfer, with its reason, in the audit log.

## What just happened

- You created a worker who starts in the future.
- You created a team membership, and then a transfer. The transfer changed the end date of the old membership and created a new one, in one step.
- Nothing was overwritten. Both memberships are in the history, and the audit log records the transfer and its reason.

## When something goes wrong

| Message | What it means | What to do |
|---|---|---|
| "The team membership must be inside ...'s employment dates." | The membership starts before employment starts, or ends after it ends. | Change the dates. |
| "... is already in Rail Controllers on 18 Jan 2027." | You tried to transfer a worker to the team they are already in. | Choose another team. |
| "... already has a team membership starting on or after ..." | Another membership starts on or after the transfer date. | Check the **Teams** tab. Transfer from a later date, or end the other record first. |
| "... is inactive and cannot get new members." | The team is inactive. | Choose an active team. |
| The system refuses an employee number | Employee numbers must be unique. | Use another number. |

## Remember

- A worker is a person on the roster. An account is a login. They are separate.
- Team membership is its own record with dates. A worker is in exactly one team at a time while employed.
- A **transfer** ends the old membership the day before and starts the new one. History is kept.
- A worker can only be in a plan for the team they belong to at the start of the assignment.

## Next

[41. A worker's qualifications and roster](41-worker-qualifications-and-roster.md)
