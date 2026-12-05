# 61. Assign workers to desks

| | |
|---|---|
| **Sign in as** | Casey Morgan (supervisor) |
| **Time** | 30 minutes |
| **Use case** | [MAJ-02 Assign a worker to a desk](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/major/MAJ-02-assign-a-worker-to-a-desk.md) |
| **Acceptance tests** | PAT-03 Qualification validation, PAT-04 Work arrangement (warnings), PAT-07 Conflict detection |
| **Before you start** | [60. Create a shift plan](60-create-a-shift-plan.md) (you need the draft Rail Controllers plan for 21 December to 3 January) |
| **Changes the data** | Yes. You add assignments to the draft plan. The optional step 7 creates a second draft and cancels it. |

## What you will learn

- How to open a cell and read the list of workers.
- What each check on a worker means: qualifications, expected shift, availability and conflicts.
- The difference between **Not eligible** (a hard rule) and **Eligible** with a warning.
- How to remove an assignment.

## The idea

When you click a cell of the planner, a panel opens for that **desk and shift**. It lists **every worker in the plan's team**, in this order:

1. **Eligible** workers with no warnings (usually the crew that is on shift);
2. **Eligible** workers with warnings (for example, workers who are Off);
3. **Not eligible** workers.

For each worker, the panel shows small checks. Each check is one group of rules:

| Check | Rule | Hard or warning | Shown as |
|---|---|---|---|
| **Qualifications** | PVR-03: holds every qualification the desk requires, for the whole assignment | Hard | ✓ green, or ✗ red |
| **On shift** (or the expected shift, for example **Off** or **Night**) | PVR-05: works their expected shift | Warning | ✓ green, or ✗ orange |
| **Available** | PVR-04: not absent during the assignment | Hard | ✓ green, or ✗ red |
| **No conflicts** | PVR-01: not at another desk at the same time. PVR-02: nobody else at this desk at the same time. | Hard | ✓ green, or ✗ red |
| **Other rules** | PVR-06 to PVR-09: team, shift, period, pod | Hard | Shown only if broken |

A worker who fails any **hard** rule is **Not eligible**. The **Assign** button is greyed out. A worker who fails only a **warning** is **Eligible**. You can assign them, and the system tells you about the warning.

Click **Why?** on any worker to see the full reasons.

> **Important.** The panel and the validation use the **same** rules. If the panel says a worker is eligible, validation will agree, unless the data changes later (for example, a new absence).

## Try it

### Step 1. Open a cell

1. Sign in as **Casey Morgan**. Open the draft **Rail Controllers** plan for **21 Dec 2026 – 3 Jan 2027** (from **Shift plans**).
2. Click the cell **RC-01**, **Mon 21 Dec**, **D**.
3. A panel opens on the right. Its title is **RC-01 · Day Mon 21 Dec**, with the badge **Uncovered**. Below the title: "Pilbara North Rail Controller · 06:00 – 18:00 · missing ...".
4. The section **At this desk** says "Nobody yet."
5. The section **Assign a worker** lists the seven Rail Controllers:

| Worker | Expected | Badge | Checks that fail |
|---|---|---|---|
| Callum Fraser | Day | **Eligible** | none |
| Aisha Rahman | Off | **Eligible** | **Off** (orange) |
| Ben Taylor | Off | **Eligible** | **Off** (orange) |
| Daniel Murphy | Off | **Eligible** | **Off** (orange) |
| Grace Kim | Off | **Eligible** | **Off** (orange) |
| Matteo Bianchi | Night | **Eligible** | **Night** (orange): wrong shift |
| Ngaire Thompson | Night | **Not eligible** | **Qualifications** (red), **Night** (orange) |

Callum is first, because crew D is on Day today and he has no warnings.

### Step 2. Find out why a worker is not eligible

1. On **Ngaire Thompson**, click **Why?**.
2. The reasons appear, for example:
   - "RC-01 requires Network Control Authorisation (NCA); Ngaire Thompson's record expired on 31 Oct 2026." This is a hard rule (PVR-03).
   - "Ngaire Thompson's work arrangement expects Night on Mon 21 Dec, not Day." This is a warning (PVR-05).
3. Click **Hide reasons**.

This is acceptance test **PAT-03**: a worker without a valid qualification cannot be assigned.

### Step 3. Assign a worker

1. On **Callum Fraser**, click **Assign**.
2. A message says "Callum Fraser assigned to RC-01".
3. **At this desk** now shows Callum, 06:00 – 18:00. The title badge is **Covered**.
4. Close the panel. In the grid, the cell shows **Covered** (a green tick), a full green bar, and **Callum Fraser**.

### Step 4. See a conflict

1. Click the cell **RC-02**, **Mon 21 Dec**, **D**.
2. **Callum Fraser** is now **Not eligible**. His check **No conflicts** is red. Click **Why?**: "Callum Fraser is already assigned to RC-01 Mon 21 Dec 06:00–18:00 in this plan; the assignments overlap ...". A worker cannot be at two desks at the same time (PVR-01).
3. Close the panel. Click **RC-01**, **Mon 21 Dec**, **D** again (Callum's cell).
4. Now **every other** worker has a red **No conflicts** check. Click **Why?** on Aisha: "RC-01 is already staffed by Callum Fraser Mon 21 Dec 06:00–18:00 in this plan; ...". A desk holds one person at a time (PVR-02).

This is acceptance test **PAT-07**: the system prevents double booking of a worker and of a desk.

### Step 5. Assign with a warning, then remove it

There is nobody on shift for RC-02 on Monday Day. Casey could call in a worker from an Off crew. Try it to see the warning:

1. Click the cell **RC-02**, **Mon 21 Dec**, **D**.
2. On **Daniel Murphy** (Expected: Off), click **Assign**.
3. A warning message appears: "Assigned with 1 warning(s)" and "Mon 21 Dec is an Off day for Daniel Murphy (cycle day 10 of 3D-3N-6O)."
4. The assignment is added. A warning never blocks.

Casey decides not to call Daniel in on his days off. Remove the assignment:

5. In **At this desk**, on Daniel's row, click the bin icon (**Remove**).
6. A message says "Assignment removed". The cell is **Uncovered** again.

This is acceptance test **PAT-04** (the warning part): off-day work gives a warning, not a refusal.

### Step 6. Fill the night

1. Click the cell **RC-01**, **Mon 21 Dec**, **N**. The title says **RC-01 · Night Mon 21 Dec**, 18:00 – 06:00.
2. **Matteo Bianchi** is first and **Eligible**, with **On shift**. Click **Assign**.
3. Click the cell **RC-02**, **Mon 21 Dec**, **N**. Matteo now has a conflict. **Ngaire Thompson** is on shift, but **Not eligible**: she has no NCA. Nobody else on shift can do it.
4. Leave RC-02 empty on this night. It stays **Uncovered**. You will confirm this gap when you publish ([tutorial 64](64-publish-a-plan.md)).

Notice the **RC-03** cell in the **N** column. It says **Not required**. You can still assign someone there, but an empty RC-03 at night is never a gap.

### Step 7 (optional). A desk that another team uses

The sample data has no desk that two teams share in the same period. This optional step makes one, so you can see how the grid shows another team's published work. You create a second draft and cancel it at the end.

1. Go to **Shift plans** and click **New plan**.
2. Choose **Rail Controllers**. Tick **Safety Pod** only. Set **First day** to `2026-12-07` and **Last day** to `2026-12-13`. Leave **Add suggested shifts** ticked. Click **Create plan**.
3. The grid shows **HS-01** and **HS-02**. Most HS-01 cells show a safety worker's name **hatched, with a lock**. These come from the **Health and Safety** team's published plan. Move the mouse over one: "Health and Safety, revision 1 (read-only)".
4. Click **HS-01**, **Sat 12 Dec**, **D**. **At this desk** shows **Fatima Al-Sayed**, "Health and Safety · revision 1 (read-only)". You cannot change it.
5. Look at **Ben Taylor**. He holds the first aid qualifications for HS-01, but he is **Not eligible**. **No conflicts** is red: "HS-01 is already staffed by Fatima Al-Sayed ... in Health and Safety revision 1; ...". The desk conflict rule (PVR-02) also checks **other teams' published plans**.
6. Close the panel. Click **Cancel draft**, then **Cancel draft** again in the dialog. The plan becomes **Cancelled**. It stays in the history.

## What just happened

- Every time you opened a cell, the server checked each team member against the rules for that desk and shift, using current data.
- Hard rules made workers **Not eligible**. Warnings did not.
- When you assigned a worker, the server checked the rules again. If a hard rule had failed at that moment (for example, because someone else changed the data), it would have refused with "The assignment breaks a hard rule."
- When you removed a new assignment, it was deleted. (In a **revision**, removing a copied assignment marks it **cancelled** instead. See [tutorial 71](71-late-absence-and-revision.md).)
- Each assignment and each removal is in the audit log.

## When something goes wrong

| Message or problem | What it means | What to do |
|---|---|---|
| **Assign** is greyed out | The worker is **Not eligible**. | Click **Why?**. Choose another worker, or fix the cause (for example, a missing qualification is a job for the administrator). |
| "The assignment breaks a hard rule." | The data changed between opening the panel and clicking **Assign**. | Close and open the panel again. Read the new checks. |
| A worker you expect is not in the list | The worker is not in the plan's team on that date (PVR-06), or is inactive. | Check the worker's team membership with the administrator. |
| "Only a draft plan can change. Create a revision to change a published plan." | The plan is published. | Use **Create revision** ([tutorial 71](71-late-absence-and-revision.md)). |
| "The shift is not in this plan. Add the shift first." | The column does not exist in this plan. | Use **Add shift**. |

## Remember

- The panel lists every team member: eligible first, warnings next, not eligible last.
- Red checks are **hard** rules: the worker cannot be assigned. Orange checks are **warnings**: you may assign, and the system records it.
- **Why?** shows the exact reason.
- A worker cannot be at two desks at once, and a desk cannot have two workers at once, also across teams.
- An empty required desk is not an error. It is a **gap** that you confirm when you publish.

## Next

[62. Rotate workers within a shift](62-rotate-workers-within-a-shift.md)
