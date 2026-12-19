# M1. Read the roster grid

| | |
|---|---|
| **Sign in as** | Iris Hurst (supervisor of Train Control Team 1) |
| **Time** | 20 minutes |
| **Requirements** | REQ-62 to REQ-64, REQ-69 to REQ-71, REQ-55, REQ-144; [section 15](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#15-the-roster-grid) |
| **Before you start** | [01. The big picture](../01-the-big-picture.md) |
| **Changes the data** | No |

## What you will learn

- How to open a department's roster and move to the dates you want.
- What the rows, columns, cells and marks of the grid mean.
- How to see where a cell's value comes from, and whether it is published.
- How to read the **needs** rows and the **qualified people on shift** rows below the teams.

## The idea

Each department has **one roster grid**, with no gaps and no separate plans. It has:

- one **row** for each worker, grouped by team (or, in O&M Perth, by home place). The superintendent has their own row, under **Department staff**, above the teams. Each team starts with its supervisor;
- one **column** for each date;
- one **cell** for each worker and date, which shows one code or nothing.

Below the teams, the grid adds count rows that the system works out from the codes:

- **Needs by board**: for each board and shift, how many people staff it, out of how many it needs;
- **Qualified people on shift**: for each qualification with depth levels, how many people on that shift hold it.

A supervisor sees the **draft**: the roster with every change, published or not. A worker sees only what is published (see [M8](08-my-roster.md)).

## Try it

### Step 1. Open the roster

1. Sign in as **Iris Hurst**.
2. In the left menu, click **Roster**. The **Train Control** roster opens, because Iris works there.
3. The badge under the title says **Draft: you see unpublished changes**.

The toolbar at the top has:

| Control | What it does |
|---|---|
| **Department** list | Opens another department's roster. Iris can see only Train Control. |
| **‹ Today ›** | **Earlier** and **Later** move the period. **Today** goes back to the week before today. |
| **Period** | **2 weeks**, **4 weeks** or **6 weeks**. |
| **Checks** | Opens the checks for the period (see [M5](05-the-checks.md)). After you change cells, the button shows the result of the checks for those cells. |
| **Publish** | Publishes a part of the roster (see [M6](06-publish-and-versions.md)). |
| **Versions** | Lists every publication. |
| **Undo** | Takes back your last change in this page (see [M2](02-give-codes.md)). Grey when there is nothing to undo. |
| **Cell details** | Opens the details of the selected cell (see [M3](03-notes-hours-and-day-notes.md)). |
| **Codes** | The legend: every code of the department with its colour and description. |
| Keyboard icon | The keyboard shortcuts. |

### Step 2. Go to January 2027

The tutorials use the fortnight from **Monday 4 January 2027** to **Sunday 17 January 2027**.

1. Set **Period** to **2 weeks**.
2. Click **Later** (›) until the title says **4 Jan – 17 Jan 2027**. Each click moves one week.

> **Shortcut.** You can also add `?from=2027-01-04&weeks=2` to the address in the browser, after `/roster/<department id>`.

### Step 3. Read the rows

Scroll down the grid.

- **Department staff** has one row: **Blair Upton**, the superintendent, with a role icon. Blair's cells show `B`: Blair works Monday to Friday, business days.
- **Team 1** starts with **Iris Hurst**, with a supervisor icon. Then come the 13 controllers of Team 1.
- **Team 2** to **Team 4** follow.

Under each name, a small line shows the job title and the person's qualifications. For **Avery Galloway** it says "Controller · CAPE CERT4-RNC DAMPIER EAST NETWORK (T)". A `(T)` means **in training** for that qualification, and a `(P)` means training is **planned**. Hold the mouse over the line to see the full list.

Rows of other teams are **hatched** (lightly striped). Iris can see them, but cannot change them. Iris edits only Team 1. The superintendent edits all teams.

### Step 4. Read the column headers

Each column header shows the week number (on Mondays), the day of the month and the weekday. A small mark shows a **public holiday** or an **information** entry from the organisation's calendar. In January 2027 every day has the information entry "School holidays".

Hold the mouse over the header of **Monday 11 January**. The tooltip shows the date and "School holidays". Click the header: a dialog opens with the calendar entries and the **notes** for that day. [M3](03-notes-hours-and-day-notes.md) explains day notes. Close it.

### Step 5. Read the cells

Look at **Iris Hurst**'s own row from **Saturday 9** to **Thursday 14 January**. It shows `D D D N N N`. Team 1 follows the rotation "3 days, 3 nights, 6 off", and its block in January starts on Saturday 9.

Hold the mouse over Iris's cell on **Saturday 9 January**. The tooltip has three lines:

```
D
Expected from the rotation, not yet given a place
Not published yet
```

- The first line is the code. `D` is the **expected code** of the Day shift. It says "Iris works a day shift" but not yet what Iris does.
- The second line says **where the value comes from**.
- The third line says whether it is **published**.

The text is grey because the value comes from the rotation. A code that a supervisor gave is **bold**. Now hold the mouse over a bold code in another Team 1 row, for example **Avery Galloway** on **Sunday 10 January** (`EP D`, the East board on Day). The second line says **Set by a supervisor**.

All the sources:

| Second line of the tooltip | Meaning |
|---|---|
| Set by a supervisor | A supervisor gave this code. |
| Set blank by a supervisor | A supervisor made the cell empty on purpose, for example a day off on a working day. |
| Expected from the rotation, not yet given a place | The rotation has a shift; nobody has said what the person does. |
| The home place's default code | The person's home place gives this code on this shift (O&M Perth, Integrated Systems). |
| Public holiday | A Monday-to-Friday worker's working day is a public holiday. |
| Day off in the rotation | The rotation has no shift on this day. |
| No rotation: not known | The person follows no rotation, so the system cannot say. The cell shows `?`. |
| Not in this team or department on this day | The person was not a member on this day (the cell is hatched). |
| From the published roster | Only in the published view, for people who may not read the draft (see [M8](08-my-roster.md)). |

And the states (third line):

| Third line | Meaning |
|---|---|
| Published | The same as in the last publication. |
| Changed since it was published | Different from what was published. The cell has a small **dot** in its top right corner. |
| Not published yet | Never published. Everything from 28 December 2026 is still a draft. |

Other marks on a cell: a small **note** icon (top left) when the cell has a note, **V** (bottom left) for an **extra shift**, two arrows for a **swap**, and a number with **h** (bottom right) for **planned hours** that differ from the shift. The tooltip lists them too.

### Step 6. Read the needs rows

Scroll down below Team 4 to **Needs by board**. Each row is one board and one shift, for example **Cape D**. Each cell shows `staffed/needed`:

- `1/1` (green): the need is met.
- `0/1` (red): the need is **open**. Find **West D** on **Wednesday 6** and **Thursday 7 January**: `0/1`. Nobody has a West code on those day shifts.
- A number in amber means **more** people than needed.
- A number without a slash means the board has no need on that shift.

Hold the mouse over a cell, for example **Cape D** on Monday 4 January: "1 of 1 needed, at most 1".

The counts come only from codes: a person staffs West on a day shift if, and only if, they have a **Work** code at West on the Day shift (`WP D`). A training code such as `TR WP D` never staffs a board.

### Step 7. Read the qualified people on shift

Below the needs is **Qualified people on shift**. Each row is one qualification and one shift, for example **NETWORK D**. Each cell counts the people on that shift who hold the qualification at **Qualified**.

Train Control set two levels for its board qualifications: at least **2** qualified people on shift, and amber at **2** or below.

- A count above the amber level is green.
- A count at or below the amber level is **amber**. Find **NETWORK D** on **Monday 4** and **Tuesday 5 January**: **2**.
- A count below the minimum is **red**, and the checks give a warning (CHK-09).

### Step 8. Look at published history and a person who moved team

1. Click **Earlier** (‹) until the title says **14 Dec – 27 Dec 2026**. These dates are **published**. Hold the mouse over any code: the third line says **Published**.
2. Find **Ezra Gibbs**. Ezra has **two rows**: one in **Team 1** and one in **Team 2**. Ezra moved from Team 2 to Team 1 on **24 December 2026**.
3. In Ezra's Team 2 row, the days from 24 December are hatched. In the Team 1 row, the days before 24 December are hatched. Hold the mouse over a hatched cell: **Not in this team or department on this day**.

A person's codes always stay on their own row. When they move, their past stays where it was, and their future starts in the new team.

## What just happened

- You opened Train Control's draft roster and moved to January 2027.
- You saw where a cell's value comes from: a supervisor, the rotation, a home place, or nothing.
- You saw that **needs** and **qualified people on shift** are counted from the codes.
- You saw published history and a person who moved between teams.

## When something goes wrong

| What you see | What it means | What to do |
|---|---|---|
| "No roster to show. You are not in a department yet." | Your account is not linked to a worker in any department, and you have no department-wide access. | Ask an administrator to link your account ([N10](../minor/10-accounts-and-roles.md)). |
| The badge says **Published**, not Draft | Your role may not read drafts (for example a worker). | That is expected. You see only what is published. |
| A whole row is hatched | You may see this team but not change it. | Edit only your own team's rows. The superintendent edits all. |

## Remember

- One grid per department: workers in rows, dates in columns, one code per cell.
- **Bold** = set by a supervisor. **Grey** = from the rotation. **Hatched** = you cannot change it, or the person was not a member on that day.
- Hold the mouse over a cell to see the code, where it comes from, and whether it is published.
- **Needs by board** and **Qualified people on shift** are counted from the codes. Red means a need is open or a level is not met.

## Next

[M2. Give codes](02-give-codes.md)
