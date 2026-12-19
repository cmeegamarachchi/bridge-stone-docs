# N3. Work arrangements and rotations

| | |
|---|---|
| **Sign in as** | Site Administrator |
| **Time** | 20 minutes |
| **Requirements** | REQ-06, REQ-43, REQ-44, REQ-46, REQ-139 to REQ-144, REQ-21 to REQ-23; [section 12](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#12-shifts-work-arrangements-and-rotations) |
| **Before you start** | [N2. Shifts](02-shifts.md) |
| **Changes the data** | Yes. You add a work arrangement and a rotation for Port Control. |

## What you will learn

- The difference between a **work arrangement** (a pattern) and a **rotation** (a pattern placed on the calendar).
- The two kinds of arrangement: **cycle** and **weekly**.
- How to create a rotation, and how to change one **from a date**, with a preview of who moves with it.

## The idea

A **work arrangement** is a pattern of shifts and days off that repeats. For example "3 days, 3 nights, 6 off" is `D D D N N N - - - - - -`, 12 days long. There are two kinds:

- a **cycle** repeats from a start day, whatever the weekday;
- a **weekly** arrangement has seven days, Monday to Sunday, and is **off on public holidays** ([N1](01-organisation-and-calendar.md)).

A **rotation** places an arrangement on the calendar: it says on which date **day 1 of the pattern** falls (the **anchor**). Team 1 and Team 2 of Train Control follow the same arrangement, but with different anchors, so they work on different days.

```text
3 days, 3 nights, 6 off:   D D D N N N - - - - - -
Team 1 (day 1 on Mon 28 Dec 2026):  28 29 30 = D, 31 1 2 = N, 3 to 8 Jan off, 9 Jan = day 1 again
Team 2 (day 1 on Thu 31 Dec 2026):  31 1 2 = D, 3 4 5 = N, ...
```

The organisation defines the arrangements and the rotations, and every department uses the same set. So "Team 1" in Train Control, Integrated Systems and O&M Perth can follow the same rotation.

**Workers** follow rotations, not teams. A team has a **default rotation**, which a new member gets unless they are given another ([N6](06-teams-and-appointments.md), [N9](09-people.md)). A worker on another rotation is marked on the roster with a "Different rotation" icon.

A rotation's **SAP rule** is an optional external ID, for example `XC220-01`, the work schedule rule in SAP.

Only an administrator changes a rotation. A change of its arrangement or its anchor applies **from a date**, to everyone who follows it. Until the day before, nothing changes. Published rosters never change.

## Try it

### Step 1. Read the work arrangements

1. Sign in as **Site Administrator**. Click **Shifts and rotations**.
2. The section **Work arrangements** lists four:

| Name | Kind | Pattern |
|---|---|---|
| 3 days, 3 nights, 6 off | 12-day cycle | D D D N N N · · · · · · |
| 6 days on, 6 off | 12-day cycle | D D D D D D · · · · · · |
| 8 days on, 6 off | 14-day cycle | D D D D D D D D · · · · · · |
| Monday to Friday | Weekly | B B B B B · · |

The last column counts the rotations that use each one.

3. Click **Change 3 days, 3 nights, 6 off**. The dialog says "A rotation uses this arrangement, so its days cannot change." Click **Cancel**.

### Step 2. Read the rotations

The section **Rotations** lists every rotation: its name, its SAP rule, its arrangement and anchor ("3 days, 3 nights, 6 off, day 1 on Mon, 28 Dec 2026"), the pattern, how many people follow it, and its status.

- **Team 1** to **Team 4** (`XC220-01` to `XC220-04`): the four Train Control teams' rotation, also used by Integrated Systems.
- **Days, Teams 1 + 2** and **Days, Teams 3 + 4** (`XB219-01`, `XB219-02`): six days on, six off, for Integrated Systems people who work days only.
- **8 on, 6 off (1)** and **(8)**: O&M Perth.
- **Monday to Friday** (`XN013-01`): superintendents and office staff.

### Step 3. Create a work arrangement

Port Control, the new department of the minor set, will work two days and two nights.

1. Click **New arrangement**.
2. **Name**: `2 days, 2 nights, 4 off`.
3. **Kind**: **Cycle: repeats from the rotation's start day**.
4. **Pattern**: `D D N N - - - -`. A strip under the field shows the eight days.
5. Click **Save**.

### Step 4. Create a rotation

1. Click **New rotation**.
2. **Name**: `Port Team 1`. Leave **SAP rule** empty.
3. **Work arrangement**: **2 days, 2 nights, 4 off (D D N N - - - -)**.
4. **Day 1 of the pattern falls on**: leave today's date. (For a weekly arrangement this field is not used: Monday is always day 1.)
5. **In use from**: leave today's date.
6. Click **Save**. The list shows **Port Team 1**, "2 days, 2 nights, 4 off, day 1 on …", and nobody follows it yet.

### Step 5. Preview a change from a date

Suppose Train Control Team 1 moves to a new pattern from 1 February 2027. Do not save it; only look at the preview.

1. Click **Change Team 1** (the pencil). The dialog says "To change its pattern or start day, use Change from a date." It changes only the name, SAP rule and description. Click **Cancel**.
2. Click **Change Team 1 from a date**. The dialog says "Until the day before, the rotation stays as it is. From the date, it follows the new pattern, and so does everyone who follows it."
3. Set **From** to 1 February 2027.
4. Under **Who moves with it**, the dialog counts the people who follow the rotation on that date, by department: **Integrated Systems: 1 person**, **O&M Perth: 1 person**, **Train Control: 14 people**.
5. Click **Cancel**.

The preview shows why a rotation is shared with care: a change moves everyone who follows it, in every department.

## What just happened

- You read the four work arrangements and the rotations that place them on the calendar.
- You created an arrangement and a rotation for Port Control.
- You saw that a rotation changes from a date, for everyone who follows it, and that the dialog shows who before you save.

## When something goes wrong

| Message | What it means | What to do |
|---|---|---|
| "Type at least one day." | The pattern is empty. | Type shift codes and `-`, separated by spaces. |
| `There is no shift "X".` | The pattern uses a code that is not a shift. | Use only shift codes (`D`, `N`, `B`) and `-`. |
| "A weekly arrangement has seven days, Monday to Sunday." | A weekly pattern must have exactly seven days. | Add or remove days, or choose **Cycle**. |
| "A rotation uses this arrangement, so its days cannot change." | Changing it would change every roster that uses it. | Create a new arrangement, and change the rotation to it from a date. |

## Remember

- **Work arrangement** = the pattern. **Rotation** = the pattern with day 1 on a date.
- **Cycle** arrangements repeat from day 1. **Weekly** ones run Monday to Sunday and are off on public holidays.
- Workers follow rotations. A team's default rotation is only a proposal for new members.
- A rotation changes **from a date**, for everyone who follows it. The dialog shows who.

## Next

[N4. Qualifications](04-qualifications.md)
