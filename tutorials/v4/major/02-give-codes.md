# M2. Give codes

| | |
|---|---|
| **Sign in as** | Iris Hurst (supervisor of Train Control Team 1) |
| **Time** | 30 minutes |
| **Requirements** | REQ-63, REQ-65, REQ-66, REQ-50, REQ-53, REQ-70, CHK-13 |
| **Before you start** | [M1. Read the roster grid](01-read-the-roster-grid.md) |
| **Changes the data** | Yes. You give codes to Team 1 in January 2027. |

## What you will learn

- How to select cells with the mouse and the keyboard.
- How to give a code by typing it, and how to give one code to a range of days, or to chosen weekdays only.
- How to use the **pick list**, which shows only the codes a person may have, and says why the others are not allowed.
- How to make a cell blank, and how to send it back to the rotation's value.
- How to undo a change with **Ctrl+Z** or the **Undo** button.

## The idea

Each day, the rotation says **when** a person works: Day, Night or off. The supervisor says **what** they do, by giving a code. On a working day the cell starts with the **expected code** (`D` or `N`). The supervisor replaces it with a code such as `DR D` (Dampier, Day) or `BA1 N` (Breaks 1, Night).

A code with a shift belongs to that shift. On a day when Iris works a Day shift, the codes of the Day shift fit. A Night code would put Iris on a shift that Iris's rotation does not have. That needs a cover mark, which [M4](04-cover-extra-shifts-and-swaps.md) explains.

The draft may be wrong while you work. A supervisor can always give a code, even one that breaks a rule. The **checks** report the problem at once, and only publication is stopped ([M5](05-the-checks.md)). Only input that can never be right is refused, for example a retired code, or a code of another department.

## Try it

Open the Train Control roster for **4 Jan – 17 Jan 2027**, **2 weeks** (see [M1](01-read-the-roster-grid.md), step 2).

### Step 1. Type a code into one cell

1. Click **Finley Rudd**'s cell on **Sunday 10 January**. It shows `D`. The status line at the bottom of the grid says **1 × 1 selected**.
2. Type `b`. A small box opens under the cell: **1 person · Sun, 10 Jan**, with the codes that match. Codes that **start** with what you typed come first (`B`, `BA1 D`, `BA1 N`, ...). Codes whose **description** contains it come after (for example `NW D`, "Network Board").
3. Type `a1`. The list now shows `BA1 D` and `BA1 N`.
4. Press **Enter**. The top match, `BA1 D`, goes into the cell.

Hold the mouse over the cell:

```
BA1 D
Set by a supervisor
Not published yet
```

The **Checks** button in the toolbar now shows **No problems**: the system checked the cell you changed, and found nothing.

> **Tip.** Press **Esc** to close the box without changing anything.

### Step 2. Give one code to a range of days

Iris will supervise from the supervisor's desk for the whole block.

1. Click **Iris Hurst**'s cell on **Saturday 9 January**.
2. Hold **Shift** and click Iris's cell on **Thursday 14 January**. The status line says **1 × 6 selected**. (You can also drag with the mouse, or hold **Shift** and use the arrow keys.)
3. Type `s`. The box says **1 person · Sat, 9 Jan – Thu, 14 Jan**. Above the codes it shows seven weekday buttons, **Mon** to **Sun**, all switched on.
4. Press **Enter**. `S` (Supervisor, at the Supervisor's desk) goes into all six days.

`S` has no shift, so it fits both the Day and the Night shifts.

> **Weekdays.** To repeat a code only on some weekdays, for example training every Thursday and Friday for a month, select the whole range, type the code, switch off the weekdays you do not want, and press **Enter**. Days that are switched off are not changed.

### Step 3. Choose from the pick list

When you are not sure which code fits, use the pick list.

1. Click **Oren Sutton**'s cell on **Saturday 9 January** (`D`).
2. Press **Enter** (or double-click the cell). A dialog opens: **Choose a code**, "What Oren Sutton may have on Sat, 9 Jan 2027."
3. The codes are grouped by board, in capitals (**CAPE**, **COMMISSIONING**, **DAMPIER**, ...), then **NO BOARD** for codes without a board.
4. Some codes are greyed out, with a reason:
   - "Not qualified: …" names the qualification that Oren does not hold at **Qualified**;
   - "Not rostered on this shift: needs a swap or extra-shift mark." is on the Night codes, because Oren works a Day shift on 9 January.
5. Click **BA2 D**. The dialog closes and the cell shows `BA2 D`.

The pick list never offers a code that would give a person a shift their rotation does not have. To do that on purpose, type the code (see [M4](04-cover-extra-shifts-and-swaps.md)).

### Step 4. Make a cell blank, then send it back to the rotation

Sometimes a person who is rostered does not work, and there is no leave code for it, for example a day off agreed with the supervisor.

1. Click **Morgan Holt**'s cell on **Sunday 10 January** (`D`) and press **Enter**.
2. At the bottom of the pick list, click **Blank (day off)**. The cell is now empty. The tooltip says **No code** and **Set blank by a supervisor**.
3. With the cell still selected, press **Delete**. A message says **Back to the rotation's value**. The cell shows `D` again: **Expected from the rotation, not yet given a place**.

**Delete** removes what a supervisor set and returns the cell to what the rotation gives. The pick list has the same action: **Back to the rotation**.

### Step 5. Undo a change

**Delete** goes back to the rotation's value, not to what the cell had before. To take back a change exactly, use **Undo**.

1. Click **Morgan Holt**'s cell on **Sunday 10 January** (`D`). Type `al` and press **Enter**. The cell shows `AL` (Annual Leave).
2. Press **Ctrl+Z** (on a Mac, **⌘Z**). A message says **Undone**. The cell shows `D` again.
3. Do not press **Ctrl+Z** again: it would undo your change before that, the **Delete** from Step 4. The **Undo** button in the toolbar is grey only when this page has nothing left to undo.

Undo puts back everything the change touched, exactly as it was: the code, the note, the planned hours and any cover mark. For a swap, it puts back every cell of the swap. You can also click **Undo** in the toolbar, or **Undo** on the message that some changes show (for example **Back to the rotation's value**).

Each press undoes one change, the last one first. Some rules:

- You can undo only **your own** changes, made **in this page**. The page remembers your last 20 changes, and forgets them when you reload it.
- A change can be undone for **one day**.
- If **anyone** changed one of those cells after you, nothing is undone. The message says **Not undone: 1 of the cells changed since that change. Reload the roster to see them.** Undo never overwrites a later change.
- Undo changes the **draft** only. It does not take back a publication.
- The audit log records each undo as **Roster Undone** ([N11](../minor/11-audit-log.md)).

### Step 6. Select across teams

1. Click **Tatum Tull**'s cell on **Sunday 10 January** (the last row of Team 1).
2. Hold **Shift** and click **Winter Fry**'s cell on the same day (the first row of Team 2). The status line says **2 × 1 selected**.
3. Type `o`. The box says **1 person · Sun, 10 Jan · 1 row(s) you cannot change are left out**. Iris may not change Team 2, so a code would go only to Tatum.
4. Press **Esc** twice to close the box and clear the selection.

## What just happened

- You gave codes by typing, to one cell and to a range of days.
- You saw the pick list, which offers only codes the person may have on that day, and explains the others.
- You made a cell blank, and sent it back to the rotation's value with **Delete**.
- You took back a change exactly with **Undo** (**Ctrl+Z**).
- Each change was checked at once. The **Checks** button showed the result for the cells you changed.

## When something goes wrong

| Message | What it means | What to do |
|---|---|---|
| The box shows no codes | No code of the department starts with, or contains, what you typed. Retired codes (for example `DBA`, `NBA`) are never offered. | Check the spelling. Open the legend (**Codes**) to see every code. |
| "Work on a day off" | You gave a work code on a day when the person's rotation has no shift. | See [M4](04-cover-extra-shifts-and-swaps.md): mark it as an extra shift, record a swap, or choose **Not now**. |
| "… row(s) you cannot change are left out" | Part of your selection is in a team you do not supervise. | Nothing: those rows are not changed. |
| "You do not have permission for this (Roster.Edit)" | You tried to change a row or a date that your role does not allow. | Ask the superintendent, who may edit every team. |
| "Not undone: … of the cells changed since that change" | Someone (perhaps you) changed one of the cells after the change you tried to undo. | Reload the roster, look at the cells, and change them by hand. |
| "That change can no longer be undone" | The change is more than a day old, or someone else made it. | Change the cells by hand. |
| The **Undo** button is grey after a reload | The page forgets its list of changes when it reloads. | Change the cells by hand. |

## Keyboard summary

| Keys | What they do |
|---|---|
| Arrows | Move |
| Shift + arrows, or drag | Select a range |
| Type a code | Give it to the selection |
| Enter, or double-click | Pick from the allowed codes |
| Delete | Back to the rotation's value |
| Ctrl+Z (⌘Z on a Mac) | Undo your last change |
| F2 | Note, hours, swap, extra shift ([M3](03-notes-hours-and-day-notes.md), [M4](04-cover-extra-shifts-and-swaps.md)) |
| Esc | Clear the selection |

The keyboard icon in the toolbar shows the same list.

## Remember

- Select, then type. **Enter** in the box gives the top match.
- A range gets the code on every selected day, or only on the weekdays you leave switched on.
- The pick list shows only allowed codes, grouped by board, with a reason for each code that is not allowed.
- **Blank (day off)** makes a cell empty on purpose. **Delete** sends it back to the rotation.
- Edits are never refused because of a check. The checks tell you at once.

## Next

[M3. Notes, planned hours and day notes](03-notes-hours-and-day-notes.md)
