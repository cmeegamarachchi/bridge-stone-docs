# 70. Record absences

| | |
|---|---|
| **Sign in as** | Jordan Lee (administrator) for section 2, then Taylor Reid (supervisor) |
| **Time** | 25 minutes |
| **Use cases** | [MIN-10 Manage absence types](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/minor/MIN-10-manage-absence-types.md), [MAJ-07 Record a worker absence](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/major/MAJ-07-record-a-worker-absence.md) |
| **Acceptance test** | PAT-05 Absence management |
| **Before you start** | [61. Assign workers to desks](61-assign-workers-to-desks.md) |
| **Changes the data** | Yes. You record a sick leave for Mei Chen on Tuesday 22 December. [Tutorial 71](71-late-absence-and-revision.md) continues from it. |

## What you will learn

- What an absence is, and how it differs from an Off day.
- What absence types and their categories are.
- How to record, change and cancel an absence.
- What happens to draft and published plans when you record an absence.
- Who can see the type and notes of an absence.

## 1. The idea

An **absence** (in the specification: an **absence block**) is a period when a worker **cannot** be put at a desk. It has a worker, an **absence type**, a start and an end (date **and** time), and optional notes.

| | Off day | Absence |
|---|---|---|
| Comes from | The work arrangement | A record that someone enters |
| Means | Free by the pattern. Can be called in (with a warning). | Cannot work. Cannot be assigned at all. |
| Rule | PVR-05, a **warning** | PVR-04, a **hard** rule |

The end of an absence is **not included**: an absence from 22 December 12:00 **until** 23 December 12:00 ends exactly at 12:00 on the 23rd.

### Absence types

Each absence has a type. The sample data has four:

| Type | Category |
|---|---|
| Annual Leave | Planned |
| Training | Planned |
| Sick Leave | Unplanned |
| Other Unavailability | Unplanned |

Both categories make a worker unavailable in the same way. The category is information for people, for example for reports.

### What an absence does to plans

| Plan | Effect |
|---|---|
| **Draft** | The worker is **Not eligible** during the absence. An existing assignment becomes a hard failure (you saw this in [tutorial 63](63-validate-and-check-coverage.md)). |
| **Published** | The plan **does not change**. The system finds every published assignment that overlaps the absence and marks it **Affected by absence**. Its time counts as **uncovered**. The supervisor decides what to do ([tutorial 71](71-late-absence-and-revision.md)). |

### Privacy

The type and the notes of an absence are private. Only people with the permission `Absence.Manage` for that worker can see them: the worker's supervisors and the administrators. Everyone else, in every shared view (plans, the briefing, workers' views, findings), sees only that the worker is **unavailable**. The audit log records the type, but never the notes.

## 2. Absence types (administrator)

1. Sign in as **Jordan Lee**.
2. In the left menu, click **Shifts and cycles**. Scroll to **Absence types**. The text says: "Both categories make a worker unavailable in the same way. The category is information for people."
3. You see the four types, each with its category.
4. (Optional.) Click **New type**. Enter the **Name** `Jury Duty` and choose the **Category** **Unplanned**. Click **Save**.

To stop using a type, open it with the pencil icon and switch off **Active**. Old absences of that type keep it. You cannot choose an inactive type for a new absence.

## 3. Read the absences (supervisor)

1. Switch to **Taylor Reid**.
2. In the left menu, click **Absences**. The page says: "Times when a worker cannot work. Assignments that clash are flagged; published plans never change by themselves."
3. The table shows the two sample absences:

| Worker | Type | When | Notes |
|---|---|---|---|
| Liam O'Connor | Sick Leave (unplanned) | Fri 18 Dec 2026, 12:00 → Sat 19 Dec 2026, 12:00 | Phoned in sick. |
| Hannah Schultz | Annual Leave (planned) | Tue 5 Jan 2027, 00:00 → Thu 7 Jan 2027, 00:00 | Family wedding. |

Taylor sees the type and the notes because Taylor supervises the IS Team. (Casey Morgan's list would be empty. See [tutorial 51](51-supervisors-and-their-teams.md).)

## 4. See an absence in a draft

Hannah is on leave on Tuesday 5 and Wednesday 6 January. The IS Team's draft plan for 4 to 17 January respects this.

1. Open **Shift plans** and click the IS Team plan **4 Jan – 17 Jan 2027** (**Draft**).
2. Click the cell **IS-02**, **Tue 5 Jan**, **BD**. It is **Uncovered**.
3. In the list of workers:
   - **Hannah Schultz** is **Not eligible**. The check **Available** is red. **Why?** says that she is unavailable during the assignment.
   - **Priya Nair** is **Not eligible**. **No conflicts** is red: she is already at IS-01 on the Day shift.
   - **Mei Chen** is **Eligible**, with the orange check **Off**: Tuesday 5 January is an Off day for crew C.
4. (Optional.) Assign **Mei Chen** to cover Hannah's leave. The warning message says it is an Off day for her. This is a normal call-in. Do the same for **Wed 6 Jan** if you want.

This is acceptance test **PAT-05**: a worker on leave is shown as unavailable, and cannot be assigned.

## 5. Record a new absence

It is Monday 14 December. Mei Chen tells Taylor that she has a medical procedure next week. She will not be able to work from **Tuesday 22 December 12:00** until **Wednesday 23 December 12:00**. Mei is crew C. That Tuesday she is on **Night** at IS-01 in the **published** IS plan for 21 December to 3 January.

1. On the **Absences** page, click **Record absence**.
2. The dialog **Record an absence** says: "The absence type and notes are private: shared views show only that the worker is unavailable (PFR-40)."
3. Fill in the form:

   | Field | Value |
   |---|---|
   | Worker | **Mei Chen · IS Team** |
   | Type | **Sick Leave (unplanned)** |
   | From | `2026-12-22` `12:00` |
   | Until (not included) | `2026-12-23` `12:00` |
   | Notes (private) | `Medical procedure.` |

4. Click **Record absence**.
5. A warning message says "1 published assignment(s) affected". Above the table, a red box says: **This absence affects 1 published assignment(s).** "Open the plan, create a revision and replace the worker (MAJ-08)." It has a button **Open affected plan**.

Mei's Night of Monday 21 December ends at 06:00 on Tuesday, before her absence starts. Her Night of Wednesday 23 December starts at 18:00, after it ends. So only the Night of Tuesday 22 December is affected.

Do not click **Open affected plan** yet. [Tutorial 71](71-late-absence-and-revision.md) starts from here.

## 6. Change or cancel an absence

Each row of the table has two buttons: **Change** and **Cancel**.

- **Change** opens the same dialog. You can change the type, the times and the notes, but not the worker. The system checks the affected published assignments again and shows the red box if there are any.
- **Cancel** marks the absence **Cancelled**. It is not deleted. Switch on **Show cancelled** to see cancelled absences. A cancelled absence no longer makes the worker unavailable, and it cannot change again.

Do not change or cancel Mei's absence now.

## 7. See what others see

1. Switch to **Priya Nair** (worker in the IS Team). Open **Team plan**. Choose the plan for **21 Dec 2026 – 3 Jan 2027** if more than one is shown.
2. Find **IS-01**, **Tue 22 Dec**, **N**. Mei's name has an "unavailable" icon and the cell has the warning "Affected by absence". There is no type and no note. Priya does not know why Mei is away.

## What just happened

- You recorded an absence with a type, times and private notes.
- The system found the one published assignment that the absence overlaps, and marked it. It did **not** change the published plan.
- In the draft, the absent worker was not eligible.
- Other people see only "unavailable".

## When something goes wrong

| Message or problem | What it means | What to do |
|---|---|---|
| "... is inactive." | The absence type is inactive. | Choose another type. |
| "A cancelled absence cannot change." | You tried to change a cancelled absence. | Record a new absence. |
| The worker is not in the **Worker** list | You do not supervise the worker's team. | Ask the worker's supervisor or an administrator. |
| The absence affects more assignments than you expected | The times overlap more shifts, for example because the end time is not included and you set it too late. | Use **Change** to correct the times. |

## Remember

- An **absence** means "cannot work". It is a **hard** rule. **Off** is only a warning.
- The end time of an absence is **not included**.
- An absence never changes a published plan. It marks the affected assignments. A person decides what to do.
- Absence type and notes are private. Everyone else sees only "unavailable".
- A cancelled absence stays in the history.

## Next

[71. A late absence and a new revision](71-late-absence-and-revision.md)
