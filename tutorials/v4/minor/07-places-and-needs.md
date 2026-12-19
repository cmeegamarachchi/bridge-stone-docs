# N7. Places and needs

| | |
|---|---|
| **Sign in as** | Site Administrator |
| **Time** | 20 minutes |
| **Requirements** | REQ-122 to REQ-130, REQ-134 to REQ-136, REQ-56 to REQ-60, CHK-01, CHK-03; [sections 4.5 to 4.7](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#45-needs-set-on-places-counted-through-codes), [13.2](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#132-places) and [14](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#14-needs-and-coverage) |
| **Before you start** | [N6. Teams, supervisors and the superintendent](06-teams-and-appointments.md) |
| **Changes the data** | Yes. You create the **Port desk** in Port Control. |

## What you will learn

- What a **place** is: a board or a desk, with a short name.
- How **needs** and **most allowed** belong to places, for each shift.
- How a place's **qualifications** apply to every code at it.
- What a **default code** is, for people whose **home place** it is.

## The idea

A **place** is where work is done: a board in Train Control, a desk elsewhere. It has a name and a **short name**, used to build its codes' names (`DR` for Dampier, so `DR D` and `DR N`).

The place holds the staffing rules, **for each shift**:

- **Needs**: how many people must staff it on a shift, on which weekdays, from which date. A **temporary** need has an end date, for example 2 people instead of 1 for three days during an upgrade. An open need is a warning (CHK-03).
- **Most allowed**: how many people may staff it on a shift at most. More is a **blocking** finding (CHK-01).
- **Qualifications needed**: every code at the place needs them. A change applies from a date to every code at the place.
- **Default code**: given to people whose **home place** this is, on this shift, when the department fills defaults ([N5](05-departments-and-settings.md)). For example, in O&M Perth, OC Comms Support gives `COMMS D` on a Day shift.

A code has no need of its own. Who staffs a place is counted from codes: a person staffs a place on a shift if their code is of kind **Work**, at that place, on that shift (REQ-135). A training code never staffs a place.

Only an administrator creates, changes or retires places (REQ-134).

## Try it

### Step 1. Read Train Control's boards

1. Sign in as **Site Administrator**. Open **Departments**, **Train Control**, and the tab **Boards**.
2. Each board is a card. Look at **Cape** (`CL`):
   - **Needs**: **1 on D** and **1 on N**, from 1 Jan 2025, **Active**, each with **End**;
   - **Qualifications needed**: **CAPE**;
   - **Per shift**: **D** "Most allowed: 1 · Default code: —", **B** "Most allowed: —", **N** "Most allowed: 1";
   - **Codes**: `CL D` and `CL N`.
3. Look at **Commissioning** (`COM`): "This board has no need." and "No qualification needed." Its codes can be used, but nothing requires them.
4. Look at **Supervisor's desk**. Its codes, `S` and `AS`, are **Other work**: supervision, not a board shift.

Each card has buttons: **Change** (name, short name), **Retire**, and **D settings**, **B settings**, **N settings** for each shift.

### Step 2. Create the Port desk

1. Open **Departments**, **Port Control**, and the tab **Desks**.
2. Click **New desk**.
3. **Name**: `Port desk`. **Short name**: `PD` ("Used in code names."). **From**: leave today's date.
4. Click **Save**. The card **Port desk** (`PD`) appears, with no needs and no qualifications.

### Step 3. Add its needs

1. On the card, click **Need**. The dialog **A need at Port desk** says "How many people this place needs on a shift. A temporary need has an end date."
2. **Shift**: **D: Day**. **People**: `1`. Leave all **Weekdays** switched on. Leave **Temporary** off.
3. Click **Save**.
4. Do the same for **N: Night**, 1 person.

The card lists **1 on D** and **1 on N**.

> **Temporary need.** Switch on **Temporary** to give the need an end: **From** and **Until (included)**. On its dates, a temporary need **takes the place of** the usual need for that shift (it is not added to it), and raises the most allowed to at least its own number. When it ends, the usual need applies again by itself (REQ-57).

### Step 4. Add its qualification

1. Click **Qualification** on the card. The dialog **A qualification for Port desk** says "Only qualifications the department uses can be chosen."
2. **Qualification**: **PORT: Port desk**. **From**: today.
3. Click **Save**. **Qualifications needed** lists **PORT**.

### Step 5. Set most allowed

1. Click **D settings**. The dialog **Port desk on D** has **Most people allowed** ("More gives a blocking finding (CHK-01). Empty: no limit.") and **Default code** ("Given to people whose home place this is, on this shift, when the department fills defaults.").
2. **Most people allowed**: `1`. Leave **Default code** at **None** (Port Control groups by team and does not fill defaults).
3. Click **Save**. Do the same in **N settings**.

The card now says **D** "Most allowed: 1" and **N** "Most allowed: 1".

### Step 6. See the needs on the roster

1. Open **Roster**, **Port Control**.
2. Below the team, **Needs by desk** has two rows, **Port desk D** and **Port desk N**. Each day shows `0/1` in red: nobody staffs the desk yet. [N8](08-allocation-codes.md) creates the codes that will.

## What just happened

- You read how Train Control's boards hold needs, limits and qualifications, per shift.
- You created the Port desk with a need of 1 on each shift, at most 1, and the PORT qualification.
- You saw the open needs on Port Control's roster.

## When something goes wrong

| What you see | What it means | What to do |
|---|---|---|
| The qualification you want is not in the list | The department does not use it. | Add it on the department's **Qualifications** tab ([N5](05-departments-and-settings.md)). |
| A need stays red although someone works that shift | Their code is not a **Work** code at this place on that shift (for example a training code, or a code without a place). | Give a Work code at the place ([N8](08-allocation-codes.md)). |
| Too many people is **blocking** (CHK-01) | More people staff the place than **Most people allowed**. | Move someone to another place, or change the limit if the client agrees. |

## Remember

- Needs, most allowed, qualifications and default codes belong to **places**, for each shift.
- Who staffs a place is counted from **Work** codes at the place, on the shift.
- An open need is a warning. More than most allowed is blocking.

## Next

[N8. Allocation codes](08-allocation-codes.md)
