# M8. My roster: the worker's view

| | |
|---|---|
| **Sign in as** | Ash Ives (worker in Train Control Team 1), then Iris Hurst |
| **Time** | 10 minutes |
| **Requirements** | REQ-109, REQ-117, REQ-120; [section 23](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#23-publication-history-and-access) |
| **Before you start** | [00. Getting started](../00-getting-started.md). [M6](06-publish-and-versions.md) helps: it publishes Team 1 for 9 to 14 January 2027. |
| **Changes the data** | No |

## What you will learn

- What a worker sees: their own published roster, and their team's published roster.
- Why a worker does not see the draft, notes or the kind of leave.

## The idea

A worker sees only what is **published**. While the supervisor works on the draft, nothing changes for the worker. When the supervisor publishes, the worker's roster shows the new version at once.

A worker can open two views:

- **My roster**: their own days, four weeks at a time, with the code, the place, the shift times and the hours;
- **Roster**: their own team's published roster, read-only.

Some things are never shown to a worker:

- the **draft**, and its **checks**;
- **notes** on cells and days;
- the **kind of leave** of other people. Annual leave, sick leave and the other leave codes all show as **Away**. Only people with the permission **Leave.ReadType** (supervisors and superintendents, for their department) see the real code.

## Try it

### Step 1. The Overview page

1. Sign in as **Ash Ives**.
2. The left menu has only **Overview**, **My roster**, **Roster** and **People**.
3. **Overview** says "Hello, Ash". **Your next seven days** ("From the published roster.") lists Ash's coming days, each with its code and start time, for example `EP N` 18:00. A dash (—) means no published code on that day.

### Step 2. My roster

1. Click **My roster**. The page says "Your published roster. Changes your supervisor has not published yet are not shown."
2. It shows four weeks, starting on Monday of this week. Each day is a card. A working day shows:
   - the code, for example `CL D`;
   - the place, for example **Cape**;
   - the shift times, for example **06:00 – 18:00**;
   - the hours, for example **12 h**.
3. Use **Earlier** and **Later** to move four weeks at a time. **Today** brings you back to this week.

Move to the weeks around **28 December 2026**. From that date the roster is a draft, so Ash's days show a dash, unless Ash's supervisor has published them. If you followed [M6](06-publish-and-versions.md), Iris published Team 1 for **9 to 14 January 2027**, so those days show Ash's codes.

All times are in the organisation's time zone (Australia/Perth), whatever the time zone of your computer.

### Step 3. The team's roster, and "Away"

1. Click **Roster**. The badge says **Published**: Ash sees the published roster, not the draft. There is no **Publish** button.
2. Only **Team 1** is shown: Ash's own team.
3. Move to **14 Dec – 27 Dec 2026** (2 weeks).
4. Find **Hayden Hale** and **Peyton Tate** on **19 to 21 December**. Their cells say **Away**, in italics. Hold the mouse over one: "Away", "From the published roster", "Published".

Now see the same days as a supervisor:

5. Switch user to **Iris Hurst**. Open the roster for 14 Dec – 27 Dec 2026.
6. Hayden's and Peyton's cells on 19 to 21 December show `AL` (annual leave).

Iris may see the kind of leave of the people in the department. Ash may not.

### Step 4. People

1. Switch back to **Ash Ives** and click **People**. The list shows only Ash: a worker may read only their own record.

## What just happened

- You saw a worker's roster: only published days, four weeks at a time, with places and times.
- You saw the team's published roster as a worker, where leave shows as **Away**.
- You saw that a supervisor sees the real leave code.

## When something goes wrong

| What you see | What it means | What to do |
|---|---|---|
| A dash on a day you expect to work | That day is not published yet. | Ask your supervisor to publish it. |
| "No roster to show" | Your account is not linked to a worker. | Ask an administrator ([N10](../minor/10-accounts-and-roles.md)). |
| You see **Away** for a colleague | You may not see the kind of leave. | That is by design (REQ-109). |

## Remember

- Workers see only **published** rosters: their own, and their team's.
- Drafts, checks and notes are for supervisors and superintendents.
- Leave shows as **Away** to people without **Leave.ReadType**.

## Next

This is the end of the major set. Administrators continue with the [minor set](../minor/01-organisation-and-calendar.md).
