# 21. Work arrangements and crews

| | |
|---|---|
| **Sign in as** | Jordan Lee (administrator) |
| **Time** | 30 minutes |
| **Use cases** | [MIN-07 Define a work arrangement](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/minor/MIN-07-define-a-work-arrangement.md), [MIN-08 Give a worker a work arrangement](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/minor/MIN-08-give-a-worker-a-work-arrangement.md) |
| **Acceptance test** | PAT-04 Work arrangement and staggered teams |
| **Before you start** | [20. Shift definitions](20-shift-definitions.md) |
| **Changes the data** | Yes. You add one work arrangement. Nobody uses it, so no plan changes. |

## What you will learn

- What a work arrangement (a repeating cycle) is.
- What an anchor date is, and how the system works out a worker's expected shift.
- What a crew is, and how four crews give 24/7 cover.
- Why a work arrangement is frozen once a worker has it.

## The idea

### A cycle of days

A **work arrangement** is an ordered list of **cycle days**. Each cycle day is either a shift definition (a working day) or **Off**. The list repeats for ever. The number of days in the list is the **cycle length**.

The sample data has two work arrangements:

| Name | Cycle (position 1 to N) | Length | Who has it |
|---|---|---|---|
| **3D-3N-6O** | D D D N N N O O O O O O | 12 | 20 workers: the control room crews |
| **5D-2O** | BD BD BD BD BD O O | 7 | 4 workers: Hannah (IS Team) and the 3 Admin workers |

The name is only a label. The cycle is what counts. The length of each working day comes from its shift definition, not from the work arrangement.

### The anchor date

Each worker gets a work arrangement **for a period** (from a date, until a date or open), together with an **anchor date**. The anchor date is a date on which the worker is on **cycle day 1**.

From the anchor date, the system works out the **position** in the cycle for any date `d`:

```
position = ((d − anchor date) mod cycle length) + 1
```

"mod" means "the remainder after division". You do not need to calculate this yourself. The system does it. But one example helps you understand it.

**Example.** Daniel Murphy has 3D-3N-6O with anchor date **Monday 30 November 2026**. What is his expected shift on **Thursday 24 December**?

1. From 30 November to 24 December is **24** days.
2. 24 divided by 12 is 2, remainder **0**.
3. Position = 0 + 1 = **1**. Cycle day 1 is **D**.
4. So Daniel is expected on the **Day** shift on 24 December.

And on **Sunday 27 December**? That is 27 days. 27 divided by 12 is 2, remainder 3. Position 4 is **N**. Daniel is expected on **Night**.

> **Question from a reader: does the anchor date repeat?** Yes, in effect. The anchor date is **a** date on which the worker is on cycle day 1. Every date that is a whole number of cycles later (or earlier) is also cycle day 1. For Daniel, 30 November, 12 December, 24 December and 5 January are all cycle day 1. So you can choose any of these dates as the anchor. The result is the same. The anchor date may also be before or after the start of the worker's period.

### Crews

Workers with the **same** work arrangement and the **same** anchor date are on, and off, together. They form a **crew** (some sites say **panel**). There is no "crew" record in the system. A crew is only a group of workers who share an anchor date.

The sample data has four crews on 3D-3N-6O. Their anchor dates are 3 days apart:

| Crew | Anchor date | Workers (team) |
|---|---|---|
| A | Mon 30 Nov 2026 | Priya (IS), Daniel and Aisha (Rail), Kiri and Sanjay (Yard), Fatima (Safety) |
| B | Thu 3 Dec 2026 | Liam (IS), Ben and Grace (Rail), Emily (Yard), Josh (Safety) |
| C | Sun 6 Dec 2026 | Mei (IS), Matteo and Ngaire (Rail), Tuan (Yard), Lucy (Safety) |
| D | Wed 9 Dec 2026 | Jarrah (IS), Callum (Rail), Olivia (Yard), Wiremu (Safety) |

Because the anchors are 3 days apart and each crew works 3 days and then 3 nights, on **every date exactly one crew works Day and exactly one crew works Night**. The other two crews are Off.

| Date | Day shift | Night shift | Off |
|---|---|---|---|
| Mon 14 Dec | A | D | B, C |
| Tue 15 to Thu 17 Dec | B | A | C, D |
| Fri 18 to Sun 20 Dec | C | B | A, D |
| Mon 21 to Wed 23 Dec | D | C | A, B |
| Thu 24 to Sat 26 Dec | A | D | B, C |
| Sun 27 to Tue 29 Dec | B | A | C, D |

The pattern repeats every 12 days. [Appendix A1](A1-sample-data-at-a-glance.md) has the full calendar to 17 January.

```mermaid
gantt
    title Four crews on 3D-3N-6O (first 12 days after crew A's anchor)
    dateFormat YYYY-MM-DD
    axisFormat %d %b
    section Crew A
    Day   :a1, 2026-11-30, 3d
    Night :a2, after a1, 3d
    Off   :done, a3, after a2, 6d
    section Crew B
    Off   :done, b0, 2026-11-30, 3d
    Day   :b1, after b0, 3d
    Night :b2, after b1, 3d
    Off   :done, b3, after b2, 3d
    section Crew C
    Off   :done, c0, 2026-11-30, 6d
    Day   :c1, after c0, 3d
    Night :c2, after c1, 3d
    section Crew D
    Night :d0, 2026-11-30, 3d
    Off   :done, d1, after d0, 6d
    Day   :d2, after d1, 3d
```

### The business week

5D-2O has a cycle of 7 days. If the anchor date is a **Monday**, positions 1 to 5 are Monday to Friday, and positions 6 and 7 are Saturday and Sunday. All 5D-2O workers in the sample data have the anchor date Monday 30 November 2026.

The prototype has no holiday calendar. On a public holiday that falls on a weekday, the cycle still expects BD. The supervisor records the holiday as an absence, or leaves the desk empty that day.

### Frozen once used

When a worker has a work arrangement, its cycle is **frozen**. It cannot change, because that would change the expected shifts of the past. To change a pattern, **copy** it, change the copy, and give the workers the copy from a new date.

## Try it

### Step 1. Read the work arrangements

1. Sign in as **Jordan Lee**.
2. In the left menu, click **Shifts and cycles**. Scroll to **Work arrangements**.
3. You see two cards: **3D-3N-6O** and **5D-2O**. Each card shows:
   - the cycle as a strip of coloured chips, one per day (D, N, BD or O);
   - the text "12 days cycle · 20 workers" (or "7 days cycle · 4 workers");
   - a **Frozen** badge with a lock, because workers have it.

### Step 2. Try to change a frozen arrangement

1. Click the pencil icon on **3D-3N-6O**.
2. The dialog says: "Workers already have this arrangement, so its cycle is frozen. Copy it to make a new one."
3. You can change the name and the description, but there are no buttons to change the days.
4. Close the dialog.

### Step 3. Create a new work arrangement

The site wants to test a shorter panel: two days, two nights, four off.

1. Click **New arrangement**.
2. Enter the **Name** `2D-2N-4O panel` and the **Description** `Two days, two nights, four off. Being tested; nobody has it yet.`
3. Build the cycle, one day at a time:
   - Choose **Day** in the list and click **Add shift day**. Do this twice.
   - Choose **Night** and click **Add shift day**. Do this twice.
   - Click **Add Off day** four times.
4. The strip now shows **D D N N O O O O**, and the title says "Cycle (8 days)". If you make a mistake, click **Remove last**.
5. Click **Save**.

The new card shows "8 days cycle · 0 workers", without the **Frozen** badge. You can still change its days.

### Step 4. Copy an arrangement

1. On the **3D-3N-6O** card, click the copy icon (next to the pencil).
2. The dialog opens with the name `3D-3N-6O (copy)` and the same 12 days.
3. This is how you would start a changed version of a frozen pattern. For now, click **Cancel**. You do not need the copy.

## What just happened

- You saw that the cycle is the important part of a work arrangement, and that it is frozen when workers have it.
- You created a new arrangement. Nobody has it, so it has no effect on expected shifts or plans.
- You learned how the anchor date makes crews take turns. In [tutorial 41](41-worker-qualifications-and-roster.md) you give a worker a work arrangement and an anchor date.

## When something goes wrong

| Message | What it means | What to do |
|---|---|---|
| "A work arrangement needs at least one day." | The cycle is empty. | Add at least one day. |
| "... is already given to workers, so its cycle is frozen. Copy it as a new work arrangement instead (PFR-13)." | You tried to change the days of a frozen arrangement. | Copy it, and change the copy. |

## Remember

- A work arrangement is a repeating **cycle of days**. Each day is a shift or **Off**.
- The **anchor date** is a date on which the worker is on cycle day 1. Every whole cycle later is day 1 again.
- Workers with the same arrangement and anchor date form a **crew**. Staggered anchor dates make crews take turns.
- A work arrangement is **frozen** once workers have it. Copy it to make a changed version.

## Next

[22. Expected shifts](22-expected-shifts.md)
