# N1. The organisation and its calendar

| | |
|---|---|
| **Sign in as** | Site Administrator |
| **Time** | 10 minutes |
| **Requirements** | REQ-04, REQ-08, REQ-09, REQ-108; [section 8](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#8-organisation) |
| **Before you start** | [01. The big picture](../01-the-big-picture.md) |
| **Changes the data** | Yes. You add an information entry to the calendar. |

## What you will learn

- What the organisation holds, and why its time zone matters.
- The two kinds of calendar entry: **public holiday** and **information**.
- How a public holiday changes a Monday-to-Friday roster, and how an information entry shows on the roster.

## The idea

The **organisation** is the top of the structure. Every other record belongs to it, and no organisation ever sees another's data. It holds what every department shares: the shifts, the work arrangements, the rotations, the qualification catalogue ([N2](02-shifts.md) to [N4](04-qualifications.md)) and the **calendar**.

The organisation has a **time zone**. All dates and times on the screens use it, whatever the time zone of your computer. It also decides **which day a shift belongs to**: a night shift belongs to the date it starts, in the organisation's time zone.

The **calendar** has two kinds of entry:

| Kind | Effect |
|---|---|
| **Public holiday** | People on a **weekly** rotation (for example Monday to Friday) are off. Their cell shows the department's public holiday code, for example `PH`. Rotations that repeat in a cycle (for example 3 days, 3 nights, 6 off) do not change: control rooms work on public holidays. |
| **Information (shown on the roster)** | No effect on any rule. The entry shows above the roster grid, for example school holidays, when many people ask for leave. |

## Try it

### Step 1. Read the organisation

1. Sign in as **Site Administrator**.
2. In the left menu, under **Administration**, click **Organisation**.
3. The page shows the name, **Remote Operations Centre**, its description, and **Time zone**: **Australia/Perth**.
4. Click **Change**. The dialog has **Name**, **Description** and **Time zone** ("An IANA name, for example Australia/Perth."). Click **Cancel**: do not change the time zone of the sample data.

### Step 2. Read the calendar

The section **Calendar** shows one year at a time. Use the arrows (**Previous year**, **Next year**) to move.

1. Move to **2026**. The list has public holidays (New Year's Day, Australia Day, Good Friday, ..., Christmas Day, Boxing Day, Boxing Day (additional day)) and information entries (**School holidays**).
2. Move to **2027**. It starts with **School holidays** from 29 Dec 2026 to 31 Jan 2027, then New Year's Day, Australia Day (26 January) and the rest.

### Step 3. Add an information entry

The signalling system will be upgraded on 12 and 13 January 2027. Supervisors should see it on the roster.

1. Click **Add**. The dialog **Add to the calendar** opens.
2. **Kind**: **Information (shown on the roster)**.
3. **Name**: `Signalling upgrade`.
4. **First day**: 12 January 2027. **Last day (included)**: 13 January 2027. (For one day, leave **Last day** empty.)
5. Click **Save**. A message says **Add to the calendar: saved**, and the entry is in the 2027 list.

Try to add the same entry again, with the same name and dates. The dialog says "Signalling upgrade is already in the calendar for these dates." Click **Cancel**.

### Step 4. See it on the roster

1. In the left menu, click **Roster**. Open **Train Control** for **11 Jan – 24 Jan 2027** (see [M1](../major/01-read-the-roster-grid.md), step 2).
2. Hold the mouse over the column header of **12 January**: the tooltip lists "School holidays" and "Signalling upgrade".
3. Click the header: the dialog lists both entries.

### Step 5. A public holiday on a weekly rotation

1. Move to **18 Jan – 31 Jan 2027**. **Tuesday 26 January** is **Australia Day**.
2. Find **Alex Abbott** in **O&M Perth** (choose the department in the toolbar list). Alex works Monday to Friday. On 26 January the cell shows **PH**: O&M Perth's public holiday code.
3. In Train Control, the teams on "3 days, 3 nights, 6 off" work on 26 January as on any other day.

To remove a calendar entry, click the bin icon next to it on the **Organisation** page. A removed entry is recorded in the audit log ([N11](11-audit-log.md)).

## What just happened

- You read the organisation's name and time zone.
- You added an **information** entry, saw that a duplicate is refused, and saw the entry on the roster.
- You saw that a **public holiday** gives a weekly-rotation worker the public holiday code, and does not change cycle rotations.

## When something goes wrong

| Message | What it means | What to do |
|---|---|---|
| "… is already in the calendar for these dates." | The same entry exists. | Nothing to do, or change the name or dates. |
| "The last date is before the first date." | The dates are in the wrong order. | Swap them. |
| A public holiday shows nothing instead of `PH` | The department has no public holiday code. | Set it in the department settings ([N5](05-departments-and-settings.md)). |

## Remember

- The organisation's **time zone** decides every date and time, and which day a shift belongs to.
- **Public holiday**: weekly rotations are off, and show the department's public holiday code.
- **Information**: shown above the roster, with no effect on rules.

## Next

[N2. Shifts](02-shifts.md)
