# N9. People

| | |
|---|---|
| **Sign in as** | Site Administrator |
| **Time** | 20 minutes |
| **Requirements** | REQ-26 to REQ-32, REQ-34, REQ-128, REQ-141 to REQ-144, CHK-11; [section 11.1](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#111-workers) |
| **Before you start** | [N8. Allocation codes](08-allocation-codes.md) |
| **Changes the data** | Yes. You add two people to Port Control, give one a qualification, and appoint the supervisor. |

## What you will learn

- What Rosters keeps about a **worker**, and how it keeps the history.
- How to add a person to a team, and what they follow.
- How to move a person, change their rotation, home place and qualifications, all **from a date**.

## The idea

A **worker** is a person on the roster. A worker has a name, an optional **SAP number**, a job title and optional **tags** (for example "Health and Safety Representative"). Everything else is **dated**: it applies from a date, until a date if it ends, and the history is kept.

| Dated record | Rule |
|---|---|
| **Membership** | One department and team at a time. A move ends the current membership the day before. Past rosters do not change, and the person's codes stay on their own row (REQ-28, REQ-31). |
| **Rotation** | One at a time. Empty means the team's default rotation. When it changes, Rosters suggests a start date at the beginning of a working block, and a check warns if there are fewer than 3 days off between the two rotations (CHK-11). |
| **Home place** | At most one. It decides how the grid groups the person (if the department groups by home place) and their default code. It is not a qualification. |
| **Qualifications** | A status for each qualification, from a date: Planned, In training, Qualified, Handing back, or no longer held ([N4](04-qualifications.md)). |

Nothing is ever deleted. A person who leaves has an end date; their history and published rosters stay.

## Try it

### Step 1. Read the People page

1. Sign in as **Site Administrator**. In the left menu, under **Rosters**, click **People**.
2. The page says "Who is in the department on a date, with their team, rotation, home place and qualifications."
3. Choose **Integrated Systems** in the department list. The table lists its seven people, with **Name** and SAP number, **Job**, **Team**, **Rotation**, **Home place**, **Qualifications** and **Status**.
4. **Jesse Knox** is in **Team 1** but follows **XB219-02**, not the team's rotation (`XC220-01`): a small icon says **Not the team's rotation**. Under the job title is a **tag**, a note from the workbook.
5. The **On** date at the top chooses the day the list shows. People who join later, or have left, appear only on their dates.

### Step 2. Read a person's history

1. Choose **Train Control**, and click **Ezra Gibbs**. A panel opens.
2. **Department and team**: **Train Control, Team 1** from 24 Dec 2026, and **Train Control, Team 2** from 1 Jan to 23 Dec 2026.
3. **Rotation**: **XC220-01** from 24 Dec 2026, and **XC220-02** before it. When Ezra moved to Team 1, Ezra's rotation moved too.
4. **Qualifications**: CAPE, CERT4-RNC, DAMPIER and NORTH, each **Qualified** from 1 Jan 2026.
5. At the top are **Details**, **Move** and **Leaves**. Each section has **Change**. Close the panel.

### Step 3. Add two people to Port Control

1. Choose **Port Control** in the department list, then click **New person**. The dialog is **New person in Port Control**.
2. **Name**: `Robin Tester`. **SAP number**: `P900001`. **Job title**: `Controller`.
3. **Team**: **Team 1**. **Rotation**: **The team's rotation** ("Empty: the team's."), so Robin follows **Port Team 1**.
4. **Starts**: leave today's date.
5. Click **Save**.
6. Do the same for `Sky Example`, SAP number `P900002`, **Controller**, **Team 1**.

The list now shows both, in **Team 1**, rotation **Port Team 1**.

All names in the sample data are made up. Never type a real person's name or SAP number into the tutorials' data if it may leave your computer.

### Step 4. Give a qualification

1. Click **Robin Tester**. In **Qualifications**, click **Change**.
2. The dialog **Robin Tester's qualification** says "A new status from a date. Empty ends the qualification."
3. **Qualification**: **PORT: Port desk**. **Status**: **Qualified**. **From**: today.
4. Click **Save**. The panel lists **PORT**, **Qualified**.
5. Close the panel. Click **Sky Example**, and give **PORT** with status **In training**.

### Step 5. Appoint the supervisor

1. Open **Departments**, **Port Control**, tab **Teams**.
2. In **Team 1**'s **Supervisor** section, click **Appoint**.
3. **Person**: **Robin Tester (Controller)**. **From**: today.
4. Click **Save**. Team 1's supervisor is **Robin Tester**, **Active**.

### Step 6. See them on the roster

1. Open **Roster**, **Port Control**.
2. **Team 1** has **Robin Tester** first, with a supervisor icon, and "Controller · PORT" under the name; then **Sky Example**, "Controller · PORT (T)"; then two **Vacant** rows: the funded headcount is 4.
3. Their cells follow **Port Team 1**: `D D N N`, then four days off, from the rotation's day 1.

### Other changes, from a date

You do not need these now. Each one is on a person's panel:

| Button | What it does |
|---|---|
| **Details** | Name, SAP number, job title, **Tags** ("Separated by commas, for example: peer supporter, 2IC."), **Active**. |
| **Move** | "To another team or department, from a date. The current membership ends the day before; a new department ends their home place." |
| **Leaves** | "Their membership, rotation and home place end on the last day. The history and published rosters are kept." |
| **Rotation › Change** | "The current rotation ends the day before the new one starts." Rosters suggests the start of a working block. |
| **Home place › Change** | "Where they usually work. With defaults switched on, it gives their default code." |

## What just happened

- You read the people of a department on a date, and one person's dated history.
- You added two people to Port Control's Team 1. They follow the team's rotation.
- You gave one a qualification, and appointed them supervisor of the team.

## When something goes wrong

| What you see | What it means | What to do |
|---|---|---|
| A person you just added is not in the list | They start after the **On** date. | Change **On** to their start date. |
| "No rotation: not known" on the roster, and `?` in the cells | The person follows no rotation, and the team has no default. | Give them a rotation (**Rotation › Change**). |
| **CHK-11 Rotation change** warning | Fewer than 3 days off between the last shift of the old rotation and the first of the new. | Choose the start date that Rosters suggests, or a later one. |

## Remember

- Membership, rotation, home place and qualifications are **dated**. Changes apply from a date; history is kept.
- An empty rotation means the team's default rotation.
- Moving a person never moves their past codes.
- A supervisor must be a member of the team, so add people before you appoint.

## Next

[N10. Accounts and roles](10-accounts-and-roles.md)
