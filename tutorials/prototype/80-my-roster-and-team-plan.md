# 80. My roster and my team's plan

| | |
|---|---|
| **Sign in as** | Priya Nair (worker), then Daniel Murphy (worker) |
| **Time** | 15 minutes |
| **Use case** | [MAJ-11 A worker views their own roster](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/major/MAJ-11-worker-views-own-roster.md) |
| **Acceptance test** | PAT-13 Worker view |
| **Before you start** | [00. Getting started](00-getting-started.md), [01. The big picture](01-the-big-picture.md) (sections 1 to 3) |
| **Changes the data** | No |

## What you will learn

- Where to see your expected shifts and your desks.
- Where to see your team's published plan.
- What you can **not** see as a worker, and why.

## The idea

As a worker, you have two questions: "When do I work?" and "Where do I sit?".

| Question | Answer comes from | Shown on |
|---|---|---|
| When do I work? | Your **work arrangement**: your expected shift for each date (for example Day, Night or Off). | **Overview** and **My roster** |
| Where do I sit? | Your **published assignments**: the desk and the times in your team's published plan. | **Overview**, **My roster** and **Team plan** |

You see **published** plans only. Your supervisor works on a **draft** first. You do not see the draft. When the supervisor publishes, you see the new plan at once.

You see your colleagues' assignments in your team's plan. If a colleague is absent, you see only that they are **unavailable**. You never see the type of absence or any notes.

## Try it

### Step 1. Your week

1. Sign in as **Priya Nair**.
2. The **Overview** says "Good morning, Priya" (or afternoon, or evening). The section **Your week** shows seven tiles, starting today:

| Tile | Expected | Assignment |
|---|---|---|
| Today (Mon 14 Dec) | Day | IS-01 · 06:00 – 18:00 |
| Tue 15 Dec | Night | IS-01 · 18:00 – 06:00 +1 |
| Wed 16 Dec | Night | IS-01 · 18:00 – 06:00 +1 |
| Thu 17 Dec | Night | IS-01 · 18:00 – 06:00 +1 |
| Fri 18 Dec | Off | No assignment |
| Sat 19 Dec | Off | No assignment |
| Sun 20 Dec | Off | No assignment |

(If you did step 9 of [tutorial 71](71-late-absence-and-revision.md), Fri 18 Dec shows IS-01, Night: Priya was called in for Liam.)

3. Below, **Next assignments** lists the next published assignments, with date, desk and times.

### Step 2. My roster

1. Click **My roster** (or the button **My roster** in **Your week**).
2. The page shows a fortnight: two rows of seven days. The box at the top says: "Only published plans show here. Drafts your supervisor is still working on do not."
3. Each day card shows the expected shift (a chip and a word) and, if any, the desk and times.
4. Use the arrows to move one fortnight at a time. Click **Today** to come back.
5. Click the right arrow once, to the fortnight **28 Dec 2026 – 10 Jan 2027**. Until Sunday 3 January, the cards show desks from the published plan (for example IS-01, Night, on 28 and 29 December). From Monday 4 January, the expected shifts are still there (crew A: Day on 5 to 7 January, Night on 8 to 10 January), but there are no desks. The cards say "No published plan yet." The IS Team's plan for those weeks is still a **draft**, so Priya does not see it.

If a card ever says "Assigned on a day your roster says Off.", you were called in on an Off day. That is allowed, but it is shown clearly.

### Step 3. Team plan

1. Click **Team plan**. The page says: "Your team's current published plan: every desk and shift. A colleague who is away shows only as unavailable."
2. Above the grid you see **Published**, the revision number and the publication time. If more than one plan touches the fortnight, there is one button per plan. Choose the plan for **7 Dec – 20 Dec 2026**.
3. The grid is the same as the supervisor's planner, but you cannot change it.
4. Find **IS-01**, **Fri 18 Dec**, **N**. If the night has not been fixed, Liam's name has an "unavailable" icon, and the cell has a warning triangle. You do not see "Sick Leave" or the note "Phoned in sick." You see only that he is unavailable.
5. Find **IS-01**, **Wed 16 Dec**, **D**. Two names share the shift: Liam 06:00–12:00 and Mei 12:00–18:00. That is a rotation.

### Step 4. What Priya cannot see

1. Look at the left menu. There is **Overview**, **My roster**, **Team plan** and **Briefing**. There is no **Shift plans**, **Absences** or **Administration**.
2. If you type the address of an administration page in the browser, the page cannot load data. The server refuses.
3. The IS Team's draft plan for 4 to 17 January is not visible anywhere.

This is acceptance test **PAT-13**: a worker sees their team's published plan and their own assignments, but not drafts or other workers' absence details.

### Step 5. Another worker, another team

1. Switch to **Daniel Murphy** (Rail Controllers, crew A).
2. **Your week** shows Day on Monday 14 December (RC-02), Night on 15 to 17 December, and Off from 18 December.
3. Open **Team plan**. Daniel sees the **Rail Controllers** plans, not the IS Team's. A worker sees only their own team.
4. If you did [tutorial 64](64-publish-a-plan.md), **My roster** shows Daniel's rotation on Thursday 24 December: RC-01 06:00 – 12:00 and RC-02 12:00 – 18:00.

## What just happened

- The system showed each worker their expected shifts from their work arrangement, and their published assignments.
- It showed only published plans of the worker's own team.
- Absent colleagues appeared only as unavailable.

## When something goes wrong

| Problem | What it means | What to do |
|---|---|---|
| "No published plan yet." | Your supervisor has not published a plan for that day. | Wait, or ask your supervisor. |
| "No work arrangement" on a day | The system does not know your roster pattern for that day. | Tell your supervisor or the administrator. |
| "Your account is not linked to a worker." | Your account is not linked to a worker record. | Ask the administrator to link it ([tutorial 50](50-accounts-and-roles.md)). |
| Your roster looks different from what your supervisor told you | You are looking at the published plan. Your supervisor may be working on a new revision. | When the supervisor publishes, you see the new revision. |

## Remember

- **My roster**: your expected shifts and your published desks, a fortnight at a time.
- **Team plan**: your team's published plan, read only.
- You never see drafts, and never see why a colleague is absent.

## Next

- Auditors and managers: [90. Read-only roles](90-read-only-roles.md).
- Everyone: [A1. The sample data at a glance](A1-sample-data-at-a-glance.md).
