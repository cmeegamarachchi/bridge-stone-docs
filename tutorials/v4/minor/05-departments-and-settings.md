# N5. Departments and their settings

| | |
|---|---|
| **Sign in as** | Site Administrator |
| **Time** | 15 minutes |
| **Requirements** | REQ-01 to REQ-03, REQ-10 to REQ-18, REQ-90, REQ-108, REQ-129, CHK-12; [sections 5](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#5-built-for-every-department) and [9](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#9-departments) |
| **Before you start** | [N4. Qualifications](04-qualifications.md) |
| **Changes the data** | Yes. You create the department **Port Control**. |

## What you will learn

- What a department has, and how the three sample departments differ.
- How to create a department without any change to the software.
- What each department setting does, and why several of them start empty.

## The idea

A **department** has its own teams, places, codes and roster. Every rule that comes from one department's way of working is a **setting**, not a special case in the software (REQ-01). So an administrator can set up a new department alone (REQ-02).

The three sample departments show how far the settings go:

| | Train Control | Integrated Systems | O&M Perth |
|---|---|---|---|
| Places are called | Boards | Desks | Desks |
| Roster grouped by | Team | Team | Home place |
| Fill home places' default codes | No | Yes | Yes |
| Training restarts currency | Yes | No | No |
| Public holiday code | `PH` | None | `PH` |
| Superintendent | Blair Upton | Alex Jagger | None |

The settings:

| Setting | What it does |
|---|---|
| **Places are called** | The word on screen for a place: **Places**, **Boards**, **Desks** or **Positions**. |
| **Roster grouped by** | **Team**: the grid shows teams. **Home place**: the grid groups people under their home place, as O&M Perth's own sheet does. |
| **Fill home places' default codes** | People with a home place get its default code on their rostered shifts, instead of the expected code ([N7](07-places-and-needs.md)). |
| **Training restarts currency** | A training shift on a place counts as working it, for currency ([N4](04-qualifications.md)). |
| **Equity period (days)** | How far back equity totals count (365 in the sample data). |
| **Least rest (hours)**, **Most shifts in a row** | Limits for CHK-12. **Empty: not checked.** The client has not given these numbers, so they stay empty, and CHK-12 does not run. |
| **Public holiday code** | The code given on a weekly rotation's working day that is a public holiday ([N1](01-organisation-and-calendar.md)). |

## Try it

### Step 1. Read the departments

1. Sign in as **Site Administrator**. Under **Administration**, click **Departments**.
2. The page says "Each department has its own teams, places, codes and roster." The table lists each department with its superintendent, teams, people, what its places are called, and its status: **Integrated Systems** (Alex Jagger, 4 teams, 7 people, Desks), **O&M Perth** (no superintendent, 1 team, 14 people, Desks), **Train Control** (Blair Upton, 4 teams, 59 people, Boards).
3. Click **Train Control**. The page has a **Settings** button and four tabs: **Teams**, **Boards**, **Codes** and **Qualifications**.
4. Click **Settings**. The dialog **Department settings** says "Limits stay empty until the department decides them: an empty limit is not checked." Compare the fields with the table above. Click **Cancel**.

### Step 2. Create Port Control

1. Go back to **Departments** and click **New department**.
2. **Name**: `Port Control`. **Short code**: `PC`.
3. **Places are called**: **Desks**.
4. **Roster grouped by**: **Team**.
5. **From**: leave today's date.
6. Click **Save**. The page of the new department opens. The **Teams** tab says "Nobody appointed." for the superintendent, and there are no teams yet.

### Step 3. Choose its qualification

1. Click the tab **Qualifications**, then **Use a qualification**.
2. **Qualification**: **PORT: Port desk** (from [N4](04-qualifications.md)). Leave every limit empty.
3. Click **Save**. The table shows **PORT** with no limits.

### Step 4. Look at the codes it already has

Click the tab **Codes**. Port Control already has the codes **B**, **D** and **N**: the **expected codes** of the organisation's shifts, marked **Shift's code**. Every department gets them. (If you created the Afternoon shift in [N2](02-shifts.md) today, **A** is there too, until its last day.) [N8](08-allocation-codes.md) adds the rest.

The **Public holiday code** setting needs a leave code, so you set it after [N8](08-allocation-codes.md).

## What just happened

- You compared the three departments' settings.
- You created **Port Control**, a department with desks, grouped by team, using the **PORT** qualification, with no software change.
- You saw that limits the client has not decided stay empty, and their checks do not run.

## When something goes wrong

| What you see | What it means | What to do |
|---|---|---|
| The public holiday list is empty | The department has no leave codes yet. | Create one ([N8](08-allocation-codes.md)), then come back. |
| CHK-12 never shows | **Least rest** and **Most shifts in a row** are empty. | That is by design until the client gives the values. |

## Remember

- A department's way of working is in its **settings**. A new department needs no software change.
- Empty limits are **not checked**. Rosters never invents a number.
- Every department gets the expected codes of the organisation's shifts.

## Next

[N6. Teams, supervisors and the superintendent](06-teams-and-appointments.md)
