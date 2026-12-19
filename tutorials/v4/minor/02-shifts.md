# N2. Shifts

| | |
|---|---|
| **Sign in as** | Site Administrator |
| **Time** | 10 minutes |
| **Requirements** | REQ-05, REQ-41, REQ-42, REQ-45, REQ-60; [section 12](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#12-shifts-work-arrangements-and-rotations) |
| **Before you start** | [N1. The organisation and its calendar](01-organisation-and-calendar.md) |
| **Changes the data** | Yes. You add a shift and retire it. |

## What you will learn

- What a **shift** is, and how a night shift that ends the next day works.
- Why a shift's times lock once rosters use it.
- That every shift has an **expected code**.

## The idea

A **shift** is a named time of day with planned hours. The organisation defines the shifts, and every department uses the same set. The sample data has three:

| Code | Name | Time | Hours |
|---|---|---|---|
| **D** | Day | 06:00 – 18:00 | 12 h |
| **B** | Business day | 08:00 – 16:00 | 8 h |
| **N** | Night | 18:00 – 06:00 | 12 h |

If the end time is at or before the start time, the shift **ends the next day**. A night shift **belongs to the date on which it starts**: the Night of Friday 15 January runs from 18:00 on Friday to 06:00 on Saturday, and it is Friday's cell.

Once rosters use a shift, its **times cannot change**. If they could, every past roster would silently change its meaning. For different times, create a new shift from a date. You can still change the name and the planned hours.

Each shift has an **expected code**, with the shift's own code as its name (`D`, `B`, `N`), in every department. It is what a cell shows when the rotation puts a person on that shift and nobody has said yet what they do ("Day (not yet allocated)").

Needs follow shifts: a place needs people **on a shift**, not in a time window of its own (REQ-60).

## Try it

### Step 1. Read the shifts

1. Sign in as **Site Administrator**.
2. Under **Administration**, click **Shifts and rotations**.
3. The first section, **Shifts**, says "Each shift has an expected code, given to people their rotation puts on it." It lists **D**, **B** and **N**, each **Active**, with a **lock** icon: "Times locked: in use".

### Step 2. Try to change a locked shift

1. Click the pencil icon of **D** (**Change D**).
2. The dialog says "Shifts are in use, so the times cannot change. Create a new shift instead." **Starts** and **Ends** are greyed out. **Code**, **Name** and **Planned hours** can still change.
3. Click **Cancel**.

### Step 3. Create a shift

The organisation is thinking about an 8-hour afternoon shift.

1. Click **New shift**. The dialog says "A night shift ends the next day."
2. **Code**: `A`. **Name**: `Afternoon`.
3. **Starts**: `14:00`. **Ends**: `22:00`. **Planned hours** follows the times: **8**. (Type your own number if the planned hours differ, for example for a paid break.)
4. **In use from** is today. Leave it.
5. Click **Save**. A message says **New shift: saved**.

The list now has **A** Afternoon, 14:00 – 22:00, 8 h, without a lock: no roster uses it yet.

Open **Departments**, then any department, then **Codes** ([N8](08-allocation-codes.md)): the department now has an expected code **A**, "Afternoon (not yet allocated)", marked **Shift's code**.

### Step 4. Retire it

Nobody will use the Afternoon shift yet, so retire it.

1. Back on **Shifts and rotations**, click the calendar icon with a cross on the row of **A** (**Retire A**).
2. The dialog says "It stays in the history and in published rosters. From the day after, it can no longer be used."
3. **Last day in use (included)**: leave today's date.
4. Click **Retire**.

Retired records are never deleted. They stay in the history, and published rosters that used them keep them.

## What just happened

- You saw that shift times lock once rosters use them.
- You created a shift. Its planned hours followed its times. Every department got its expected code.
- You retired it from a date.

## When something goes wrong

| Message | What it means | What to do |
|---|---|---|
| "Shifts are in use, so the times cannot change. Create a new shift instead." | Rosters use the shift. | Create a new shift with the new times, and retire the old one when it is no longer used. |

## Remember

- A shift that ends at or before its start ends the next day, and belongs to the date it starts.
- Times lock once rosters use the shift. Create a new shift for new times.
- Every shift has an **expected code** in every department.
- Retire, never delete: history keeps what was used.

## Next

[N3. Work arrangements and rotations](03-work-arrangements-and-rotations.md)
