# 20. Shift definitions

| | |
|---|---|
| **Sign in as** | Jordan Lee (administrator) |
| **Time** | 15 minutes |
| **Use case** | [MIN-06 Define shift definitions](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/minor/MIN-06-define-shift-definitions.md) |
| **Acceptance test** | PAT-01 Organisational structure |
| **Before you start** | [01. The big picture](01-the-big-picture.md) |
| **Changes the data** | Yes. You add one shift definition and then make it inactive. |

## What you will learn

- What a shift definition is, and how it differs from a shift instance.
- How a shift that crosses midnight works, and which date it belongs to.
- Why the times of a shift lock after it is used.

## The idea

A **shift definition** is a reusable shift. It has:

- a **code**, a short label used in work arrangement cycles (for example `D`);
- a **name** (for example `Day`);
- a **start time** and an **end time**, in the organisation's local time.

The length is worked out from the two times. If the end time is **at or before** the start time, the shift ends on the next day. That is how a night shift works.

A **shift instance** is one occurrence of a shift definition on one date. The system creates shift instances when they are first needed, for example when a supervisor adds a shift to a plan. All plans share them: there is only one "Night, Friday 18 December" in the whole organisation.

```mermaid
flowchart LR
    SD["Shift definition<br/>N, Night, 18:00 to 06:00"]
    SD --> I1["Shift instance<br/>Night, Thu 17 Dec<br/>17 Dec 18:00 to 18 Dec 06:00"]
    SD --> I2["Shift instance<br/>Night, Fri 18 Dec<br/>18 Dec 18:00 to 19 Dec 06:00"]
    SD --> I3["Shift instance<br/>Night, Sat 19 Dec<br/>..."]
```

### The shift date

The **shift date** of an instance is the date on which it **starts**. So:

- "Night, Friday 18 December" starts at 18:00 on Friday and ends at 06:00 on Saturday.
- It belongs to **Friday**, in plans, in rosters and in coverage.
- A plan for 7 to 20 December includes the Night of Sunday 20 December, although that night ends on Monday 21 December.

### Why the times lock

When a shift instance exists for a shift definition, its start and end times **cannot change**. If they could, every past plan that used the shift would silently change its meaning. The night of 18 December would suddenly have different hours.

If you need different times, create a **new** shift definition. This is why the sample data has a separate **Business Day** shift (BD, 07:30 to 16:00) for office hours, instead of changing Day.

You can still change the **name** of a shift, or make it **inactive**. An inactive shift cannot be added to plans or cycles, and the coverage page no longer shows it.

## Try it

### Step 1. Read the shift definitions

1. Sign in as **Jordan Lee**.
2. In the left menu, click **Shifts and cycles**.
3. The first section, **Shift definitions**, shows three cards:

| Card | What it shows |
|---|---|
| **D** Day | 06:00 – 18:00 · 12 h |
| **N** Night | 18:00 – 06:00 **+1** · 12 h |
| **BD** Business Day | 07:30 – 16:00 · 8.5 h |

The **+1** on the Night card means "ends on the next day". Each card has a **lock** icon. It means "times locked: in use". Plans already use these shifts.

### Step 2. Try to change a locked shift

1. Click the pencil icon on the **Day** card.
2. The dialog says: "This shift is in use, so its times cannot change. Create a new shift for different times."
3. The **Starts** and **Ends** fields are greyed out. You can still change the name and **Active**.
4. Close the dialog without saving.

### Step 3. Create a new shift

The control room is thinking about an 8-hour afternoon shift for a future pattern. Create it to see how it works.

1. Click **New shift**.
2. Enter **Code** `A` and **Name** `Afternoon`.
3. Set **Starts** to `14:00` and **Ends** to `22:00`.
4. Click **Save**.

The new card shows **A** Afternoon, 14:00 – 22:00 · 8 h, without a lock, because nothing uses it yet.

### Step 4. Make it inactive

Nobody uses the Afternoon shift yet. If you leave it active, the **Coverage** and **Briefing** pages show an Afternoon column on every day. So make it inactive for now:

1. Click the pencil icon on the **Afternoon** card.
2. Switch off **Active** and click **Save**.

The card now has an **Inactive** badge. It stays in the list, and you can make it active again later.

## What just happened

- You saw that shift times are protected once they are used.
- You created a shift definition. No shift instances exist for it, because no plan has used it.
- You made it inactive. It is kept, but it is not offered in plans or work arrangements.

## When something goes wrong

| Message | What it means | What to do |
|---|---|---|
| "A shift must have a different start and end time." | The start and end are the same. A shift cannot be 0 or 24 hours. | Choose two different times. |
| "... is already used by shift instances, so its times cannot change. Create a new shift definition instead." | You tried to change the times of a shift that is in use. | Create a new shift with the new times. |

## Remember

- A **shift definition** is reusable. A **shift instance** is one occurrence on one date. All plans share instances.
- If the end time is at or before the start time, the shift ends the next day.
- A night belongs to the date on which it **starts**.
- Times lock once a shift is used. For new times, create a new shift.

## Next

[21. Work arrangements and crews](21-work-arrangements-and-crews.md)
