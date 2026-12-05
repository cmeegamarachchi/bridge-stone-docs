# 71. A late absence and a new revision

| | |
|---|---|
| **Sign in as** | Taylor Reid (supervisor), then Priya Nair (worker) |
| **Time** | 30 minutes |
| **Use cases** | [MAJ-08 Respond to a late absence](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/major/MAJ-08-respond-to-a-late-absence.md), [MAJ-09 Revise a published plan](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/major/MAJ-09-revise-a-published-plan.md) |
| **Acceptance test** | PAT-10 Late absence after publication |
| **Before you start** | [70. Record absences](70-record-absences.md) (you need Mei Chen's sick leave on Tuesday 22 December) |
| **Changes the data** | Yes. You publish revision 2 of the IS Team plan for 21 December to 3 January. Optionally, revision 3 of the plan for 7 to 20 December. |

## What you will learn

- How the system tells a supervisor that a published plan is affected by an absence.
- How to create a revision, and what is copied into it.
- How to replace a worker, and what "withdrawn" means.
- What happens to the old revision when the new one is published.

## The idea

A published plan never changes. When an absence affects it, the system only **marks** the affected assignments. The supervisor then fixes the plan in four steps:

```mermaid
flowchart LR
    A["Absence recorded<br/>(tutorial 70)"] --> B["Published assignment<br/>marked 'Affected by absence'<br/>Desk counted as uncovered"]
    B --> C["Supervisor creates<br/>a revision<br/>(a draft copy)"]
    C --> D["Supervisor withdraws<br/>the affected assignment<br/>and assigns someone else"]
    D --> E["Supervisor publishes<br/>the revision"]
    E --> F["Old revision:<br/>Superseded<br/>(still readable)"]
```

### What a revision is

A **revision** is a new draft plan, made from the published plan:

- It has the same team, pods, period and shift instances.
- It gets a copy of every planned assignment. Each copy remembers that it came "from the published revision".
- Its revision number is one higher.
- While you work on it, the **published revision stays in force**. Workers still see the published one.
- There can be only one open revision of a published plan. If you click **Create revision** again, you get the same draft.

When you **remove** a copied assignment in a revision, it is not deleted. It is marked **cancelled**, so that the revision shows what was withdrawn. (A new assignment that you added in the draft is simply deleted.)

The copied assignment of the absent worker is a **hard failure** (PVR-04) in the draft. So you cannot publish the revision until you remove or change it.

## Try it

### Step 1. See the warning

1. Sign in as **Taylor Reid**.
2. The **Overview** shows a red box: **Published assignments affected by absences**. "The published plan has not changed. Create a revision to replace these workers (PFR-27)."
3. The box lists **Mei Chen**, IS-01, Night Tue 22 Dec, with the badge **Unavailable** and a button **Open plan**. (It may also list Liam O'Connor's night of 18 December. See step 9.)
4. On Mei's row, click **Open plan**.

### Step 2. Read the published plan

1. The plan is the IS Team, **21 Dec 2026 – 3 Jan 2027**, **Published**, **Revision 1**.
2. Above the grid, the counts include a red badge: **1 assignment affected by absence**.
3. A red box says: "A new absence affects 1 published assignment. The published plan does not change by itself: create a revision, replace the absent worker, and publish it (MAJ-08)."
4. Find the cell **IS-01**, **Tue 22 Dec**, **N**. Mei Chen's name is red, with an "unavailable" icon. The cell has a warning triangle and the badge **Uncovered**. The bar is red. Mei's time does not count as cover.

### Step 3. Create a revision

1. Click **Create revision**.
2. A message says "Revision 2 is a new draft". The page opens the new plan: **Draft**, **Revision 2**.
3. Scroll down to **Revisions**. It shows revision 2 (Draft, "Created by Taylor Reid") and revision 1 (**Published**).
4. Click **Validate**. The result says **1 hard failure**:
   - **Must fix before publishing (1)**: "Mei Chen is unavailable Tue 22 Dec 12:00–Wed 23 Dec 12:00, which overlaps the IS-01 assignment Tue 22 Dec 18:00–Wed 23 Dec 06:00."
   - **Coverage gaps (10)**: the 9 gaps that were confirmed when revision 1 was published, plus IS-01 on the Night of 22 December.

### Step 4. Withdraw the absent worker

1. Click the hard failure. The cell **IS-01**, **Tue 22 Dec**, **N** opens.
2. **At this desk** shows Mei Chen, 18:00 – 06:00 +1, with the badge **Affected by absence** and the text "from the published revision".
3. Click the bin icon (**Remove**) on Mei's row.
4. The message says "Assignment withdrawn (kept in the revision as cancelled)".

### Step 5. Choose a replacement

The list of workers for this night:

| Worker | Expected on Tue 22 Dec | Badge | Why |
|---|---|---|---|
| Hannah Schultz | Business Day | **Eligible**, orange **Business Day** | Wrong shift: her pattern is office hours. |
| Liam O'Connor | Off | **Eligible**, orange **Off** | Crew B is off. |
| Priya Nair | Off | **Eligible**, orange **Off** | Crew A is off. |
| Jarrah Williams | Day | **Not eligible** | His ISC ended on 20 December. |
| Mei Chen | Night | **Not eligible** | She is absent. |

Nobody is eligible **without** a warning: every controller who can do the night is off. Taylor must call someone in.

> **Note.** Hannah works IS-02 from 07:30 to 16:00 that day. A night shift from 18:00 does not overlap, so the system allows it. The prototype does **not** check rest time between shifts (it is a future enhancement). The supervisor must use their own judgement.

1. On **Liam O'Connor**, click **Assign**.
2. A warning message says that Tue 22 Dec is an Off day for Liam.
3. The cell is **Covered** again.

### Step 6. Validate and publish

1. Click **Validate**. The badge says **Can be published**. There is one warning (Liam's off-day work) and **9** coverage gaps.
2. Click **Publish**. The dialog **Publish revision 2** opens.
3. Click **Confirm all gaps**. In **Reason for publishing with gaps**, write, for example:

   `As revision 1: IS-02 is not staffed on Christmas Day; Jarrah's controller authorisation expired on 20 December, so crew D's controller shifts stay open. Liam is called in for Mei's night on 22 December.`

4. The dialog says "1 other warning will be recorded with the publication."
5. Click **Publish**. The message says "Revision 2 published".

### Step 7. See the history

1. Scroll down to **Revisions**:
   - **Revision 2**: **Published**, by Taylor Reid, with your reason and "9 confirmed gaps".
   - **Revision 1**: **Superseded**, with its own reason and gaps.
2. Click **Revision 1**. It opens. It still shows Mei on the Night of 22 December. It is read only. Nothing in it changed.
3. Click **Overview**. Mei is no longer in the red box.

This is acceptance test **PAT-10**: the late absence is flagged, the supervisor revises and republishes, and the earlier revision is Superseded and still readable.

### Step 8. See it as a worker

1. Liam has no account, so switch to **Priya Nair**, who is in the same team.
2. Open **Team plan**, and choose the plan for **21 Dec 2026 – 3 Jan 2027**. The page shows **Revision 2**. On **Tue 22 Dec**, **N**, IS-01 shows **Liam O'Connor**.
3. Priya never saw the draft of revision 2. She saw revision 1 until the moment Taylor published revision 2.

### Step 9 (practice). Fix Liam's sick night

The sample data has a second late absence. Liam O'Connor is sick for his Night shift on **Friday 18 December**, in the IS plan for **7 to 20 December** (revision 2). Fix it on your own.

> **Note.** If the real date is late in the week, that night may already be over. The **Overview** then no longer lists it. You can still do the exercise, because the system allows revisions of plans with past days. In real life, there is nothing to fix after the shift.

1. As **Taylor Reid**, open the IS plan **7 Dec – 20 Dec 2026** (**Published**, revision 2).
2. Click **Create revision**. Revision 3 opens.
3. Open **IS-01**, **Fri 18 Dec**, **N**. Remove Liam's assignment.
4. Assign **Priya Nair** (crew A is off on 18 December, so you get an off-day warning).
5. Click **Validate**. There are **no** coverage gaps now.
6. Click **Publish**. The dialog says **No coverage gaps**. No reason is needed. Click **Publish**.
7. **Revisions** now shows revision 3 **Published**, revision 2 **Superseded** and revision 1 **Superseded**.

## What just happened

- The absence did not change the published plan. It only marked the assignment and counted its time as uncovered.
- **Create revision** made a draft copy. The published revision stayed in force while you worked.
- Removing the copied assignment marked it **cancelled** in the revision. Nothing was lost.
- Publishing the revision made the previous revision **Superseded**. Both are kept, and the audit log has every step.

## When something goes wrong

| Message or problem | What it means | What to do |
|---|---|---|
| "Only the published revision can be revised." | You tried to revise a superseded or draft revision. | Open the current published revision. |
| **Create revision** opens an existing draft | There is already an open revision of this plan. | Continue with it, or cancel it to start again. |
| "This revision is out of date: ..." when you publish | Another revision of the same plan was published first. | Cancel your draft and create a new revision from the current published plan. |
| The red box on the **Overview** still lists an assignment after you fixed it | You have not published the revision yet. | Publish it. |
| "Only a draft can be cancelled. To withdraw a published plan, publish a revision that removes its assignments." | You cannot cancel a published plan. | Create a revision, remove the assignments, and publish it. |

## Remember

- An absence never changes a published plan. A person fixes it with a **revision**.
- A revision is a draft copy. The published revision stays in force until the new one is published.
- Removing a copied assignment withdraws it (cancelled). It is not deleted.
- Publishing a revision supersedes the old one. All revisions stay readable.

## Next

[72. The pre-start briefing](72-the-pre-start-briefing.md)
