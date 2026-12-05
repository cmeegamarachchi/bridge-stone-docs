# 22. Expected shifts

| | |
|---|---|
| **Sign in as** | Jordan Lee (administrator), then Casey Morgan (supervisor) |
| **Time** | 20 minutes |
| **Use case** | [MIN-09 Look up a worker's expected shifts](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/minor/MIN-09-look-up-expected-shifts.md) |
| **Acceptance test** | PAT-04 Work arrangement and staggered teams |
| **Before you start** | [21. Work arrangements and crews](21-work-arrangements-and-crews.md) |
| **Changes the data** | No |

## What you will learn

- How to see the expected shift of every worker in a team, for four weeks.
- How to recognise the crews on the screen.
- The difference between **Off**, **absent** and **no work arrangement**.
- The two kinds of deviation that the system reports: **off-day work** and **wrong shift**.

## The idea

A worker's **expected shift** for a date is what their work arrangement gives for that date: a shift (for example Day) or **Off**. The system works it out from the work arrangement and the anchor date, as you saw in [tutorial 21](21-work-arrangements-and-crews.md).

The expected shift is a **plan of the pattern**, not a plan of the desks. It says "Daniel normally works Day on 24 December". It does not say at which desk. The shift plan says that.

### Three different states

| State | Meaning | How it is shown | Example |
|---|---|---|---|
| **On shift** | The cycle gives a shift on this date. | A chip with the shift code, for example **D** or **N** | Daniel on 24 December: D |
| **Off** | The cycle gives no shift on this date. The worker is free, but **can** be asked to work. | A grey **O** chip | Daniel on 18 December: Off |
| **No work arrangement** | The system does not know the worker's pattern on this date. | A **?** chip, with the warning colour | A new worker before an arrangement is given |

**Absent** is not in this table, because an absence is a different record. A worker can be expected on Day **and** be absent (for example on annual leave). The expected shifts page shows the pattern only. It does not show absences. [Tutorial 70](70-record-absences.md) explains absences.

> **Important.** "No work arrangement" is **not** Off. The system never treats unknown data as "free". If a worker has no work arrangement, every assignment for that worker gets a warning.

### Deviations

Workers should normally work only their expected shift. When a supervisor assigns a worker to something else, the system gives a **warning** (rule PVR-05). There are two kinds:

| Deviation | Meaning | Example |
|---|---|---|
| **Off-day work** | The worker is assigned on a date that their cycle says is Off. | Daniel on a Night on 18 December, an Off day for crew A. |
| **Wrong shift** | The worker is assigned to another shift than the expected one. | Matteo on a Day on 21 December, when crew C is expected on Night. Or Hannah (5D-2O, BD) on a 12-hour Day shift. |

These are warnings, not hard rules. Sometimes a supervisor must call in a worker on an Off day. The system allows it, but makes it visible.

## Try it

### Step 1. See a team's expected shifts

1. Sign in as **Jordan Lee**.
2. In the left menu, under **Planning**, click **Expected shifts**.
3. At the top right, choose the team **Rail Controllers**. The page shows 28 days, starting on the Monday of the current week (Monday 14 December in the tutorial dates).
4. Each row is a worker. Under the name you see the work arrangement, **3D-3N-6O**. Each column is a date. Today's column is highlighted.
5. Move the mouse over a chip. A small label says, for example, "Day · cycle day 3".

### Step 2. Find the crews

Look at the rows of the Rail Controllers. Two rows always look the same:

| Rows that match | Crew | On Mon 14 Dec |
|---|---|---|
| Aisha Rahman, Daniel Murphy | A | D (cycle day 3) |
| Ben Taylor, Grace Kim | B | O (cycle day 12) |
| Matteo Bianchi, Ngaire Thompson | C | O (cycle day 9) |
| Callum Fraser | D | N (cycle day 6) |

Now read one column from top to bottom, for example **Thursday 24 December**. Exactly one crew (A: Aisha, Daniel) shows **D**, and one crew (D: Callum) shows **N**. Every column is like this. That is the staggered pattern of PAT-04.

### Step 3. See a business week

1. Choose the team **IS Team**.
2. Find **Hannah Schultz**. Her arrangement is **5D-2O**. She shows **BD** from Monday to Friday and **O** on Saturday and Sunday.
3. The other four IS workers are one per crew: Priya (A), Liam (B), Mei (C), Jarrah (D). So the IS Team has exactly one controller on Day and one on Night every day.

### Step 4. Notice what the page does not show

1. Still in the **IS Team**, find **Liam O'Connor** on **Friday 18 December**. The chip is **N**.
2. Liam is sick on that night (the sample data has a sick leave absence for him). But this page still says N, because his **pattern** says Night. The absence is a separate record.

### Step 5. Move in time

1. Click the right arrow (**Later**). The page shows the next 28 days.
2. Click the left arrow (**Earlier**) twice. You see the 28 days before the current week.
3. The pattern continues in both directions. The system can work out the expected shift for any date, also before the anchor date.

### Step 6. See the page as a supervisor

1. Switch to **Casey Morgan**.
2. Open **Expected shifts**. The page starts with one of Casey's teams.
3. Casey can read the expected shifts of the teams that Casey supervises: the **Rail Controllers** and the **Yard Planners**. Supervisors use this page when they plan.

## What just happened

- You saw the expected shifts that the system works out from each worker's arrangement and anchor date.
- You recognised crews: workers whose rows are identical.
- You saw that on every date, one crew is on Day and one is on Night.
- You saw that an absence does not change the expected shift. The two are separate.

## Remember

- The expected shift comes from the work arrangement and the anchor date. Nobody types it in.
- **Off** means "free by the pattern". **Absent** means "cannot work". **No work arrangement** means "unknown". They are three different things.
- Assigning a worker off-pattern gives a **warning**: off-day work or wrong shift. It does not block.

## Next

- Administrators: [30. Qualifications](30-qualifications.md).
- Supervisors: [60. Create a shift plan](60-create-a-shift-plan.md).
