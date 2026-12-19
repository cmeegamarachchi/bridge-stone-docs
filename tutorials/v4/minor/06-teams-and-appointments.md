# N6. Teams, supervisors and the superintendent

| | |
|---|---|
| **Sign in as** | Site Administrator |
| **Time** | 15 minutes |
| **Requirements** | REQ-13 to REQ-16, REQ-19 to REQ-24, REQ-69, REQ-70; [section 10](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#10-teams); model decision M-4 |
| **Before you start** | [N5. Departments and their settings](05-departments-and-settings.md) |
| **Changes the data** | Yes. You create Port Control's Team 1. |

## What you will learn

- What a team has: a default rotation, a funded headcount, and one supervisor at a time.
- Why supervisors and superintendents are **appointments**, with dates.
- How a funded headcount shows as **vacant** rows on the roster.

## The idea

A **team** belongs to one department. It has:

- a **default rotation**: new members follow it unless they are given another ([N3](03-work-arrangements-and-rotations.md));
- an optional **funded headcount**: how many people the team should have. If it has fewer, the roster shows the difference as **Vacant** rows at the bottom of the team;
- one **supervisor** at a time.

The department has one **superintendent** at a time. The superintendent is not a member of a team ([M7](../major/07-the-superintendent.md)).

Supervisors and superintendents are **appointments**: a worker, appointed from a date, until a date if it ends. When you appoint someone new, the current appointment ends the day before. The access follows the appointment: Iris may edit Team 1's roster because Iris is appointed to it, not because of Iris's account alone (model decision M-4). So a supervisor must be a **worker** in the team, and a superintendent a worker in the department.

A department can also have one supervisor for all its people: O&M Perth has one team, also called **O&M Perth**, supervised by **Alex Abbott**.

## Try it

### Step 1. Read Train Control's teams

1. Sign in as **Site Administrator**. Open **Departments**, then **Train Control**. The tab **Teams** is open.
2. **Superintendent**: "Oversees the whole department: edits and publishes every team's roster." **Blair Upton**, from 1 Jan 2026, **Active**, with an **End** button.
3. Under **Teams**, each team shows its status, its default rotation and its size, for example **Team 1** · **Active** · "Rotation XC220-01 · 13 people", and its **Supervisor**: **Iris Hurst**, from 2 Jan 2026.

### Step 2. Look at an appointment (do not save)

1. In **Team 1**'s **Supervisor** section, click **Appoint**.
2. The dialog **Appoint Team 1's supervisor** says "A person in the team. One supervisor at a time." **Person** lists the members of Team 1 on the **From** date. **From** says "The current appointment ends the day before."
3. Click **Cancel**. Iris stays the supervisor.

If you saved it, Iris's appointment would end the day before, and the new supervisor would edit Team 1's roster from the **From** date. Iris would still see the department, as a member of it, but could no longer edit Team 1.

### Step 3. Create Port Control's Team 1

1. Open **Departments**, then **Port Control**. The tab **Teams** shows no teams.
2. Click **New team**.
3. **Name**: `Team 1`.
4. **Default rotation**: **Port Team 1** (from [N3](03-work-arrangements-and-rotations.md)). "New members follow it unless they are given another."
5. **Funded headcount**: `4`. "Empty places are shown as vacancies on the roster."
6. **From**: leave today's date.
7. Click **Save**. The team shows "Rotation Port Team 1 · 0 people · funded for 4". **Supervisor**: "Nobody appointed."

You appoint its supervisor in [N9](09-people.md), after you add its people: a supervisor must be a member of the team.

### Step 4. See the vacancies

1. In the left menu, click **Roster**, and choose **Port Control** in the department list.
2. **Team 1** has four rows called **Vacant**, in italics: the funded headcount, with nobody in it yet.

## What just happened

- You read Train Control's appointments: one superintendent, one supervisor per team, each from a date.
- You saw that a new appointment ends the current one the day before.
- You created Port Control's Team 1 with a default rotation and a funded headcount of 4, and saw the four vacancies on the roster.

## When something goes wrong

| What you see | What it means | What to do |
|---|---|---|
| **Person** is empty in **Appoint** | Nobody is a member of the team (or department) on the **From** date. | Add people first ([N9](09-people.md)), or choose a later **From** date. |
| A supervisor cannot edit their team | They are not appointed on that date, or their account has no **Supervisor** role, or the account is not linked to their worker. | Check the appointment here, and the account in [N10](10-accounts-and-roles.md). |

## Remember

- A team has a **default rotation**, an optional **funded headcount**, and one **supervisor** at a time.
- Supervisors and superintendents are **appointments** of workers, from a date. A new one ends the current one the day before.
- Funded places without a person show as **Vacant** rows.

## Next

[N7. Places and needs](07-places-and-needs.md)
