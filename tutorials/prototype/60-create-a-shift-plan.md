# 60. Create a shift plan

| | |
|---|---|
| **Sign in as** | Casey Morgan (supervisor) |
| **Time** | 20 minutes |
| **Use case** | [MAJ-01 Create a shift plan for a team](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/major/MAJ-01-create-a-shift-plan.md) |
| **Acceptance test** | PAT-06 Shift planning and publication |
| **Before you start** | [01. The big picture](01-the-big-picture.md), [22. Expected shifts](22-expected-shifts.md) |
| **Changes the data** | Yes. You create a draft plan for the Rail Controllers, 21 December 2026 to 3 January 2027. Tutorials 61 to 64 continue with this plan. |

## What you will learn

- What a shift plan contains: a team, pods, a period and shift instances.
- How the system suggests the shifts that the team is expected to work.
- How to read the planner grid.

## The idea

A **shift plan** is one team's plan of who sits at which desk, for a **planning period**. It has:

| Part | Meaning |
|---|---|
| **Team** | The one team whose workers the plan uses. Only workers who are in this team can be assigned. |
| **Pods to cover** | One or more pods. The plan shows, and can use, only the desks in these pods. |
| **Planning period** | A first day and a last day (included), at most two months. Usually a fortnight. |
| **Shift instances** | The shifts in the period that the plan staffs, for example "Day, Mon 21 Dec". |
| **Assignments** | Which worker sits at which desk, for which part of which shift. |
| **Revision and status** | A new plan is **revision 1**, status **Draft**. |

### Suggested shifts

When you create a plan, the system can **suggest** shifts. It looks at every worker who is in the team during the period. It adds each date and shift on which **at least one** of them is expected to work. This is only a help. You can add or remove shifts later.

For the Rail Controllers, all workers are on 3D-3N-6O, and on every date one crew works Day and one works Night. So the system suggests Day **and** Night on all 14 days: 28 shift instances.

### The planner grid

The planner shows **desks as rows** and **shift instances as columns**. Each cell is one desk on one shift. It shows:

- a coverage badge: **Covered**, **Partly covered**, **Uncovered** or **Not required**;
- a thin bar that shows which part of the shift has someone (green), and which part is missing (red);
- the names of the assigned workers, and their times if they cover only part of the shift;
- assignments from **other teams' published plans** on the same desk, hatched and with a lock, read only;
- warning icons for absences.

The server works out every badge. The screen only shows it.

## Try it

### Step 1. Look at the overview

1. Sign in as **Casey Morgan**.
2. The **Overview** shows a card for each of Casey's teams. The **Rail Controllers** card lists one plan: **Published**, 7 Dec – 20 Dec 2026, revision 1, with "47 assignments · 23 confirmed gaps".
3. There is no Rail Controllers plan after 20 December. That is the next job.

### Step 2. Create the plan

1. In the left menu, click **Shift plans**, then **New plan**.
2. The dialog **Create a shift plan** opens.
3. Choose the **Team** **Rail Controllers**.
4. Under **Pods to cover**, tick **Rail Control Pod**. The hint says: "Teams and pods are separate. Only a plan links a team to the pods it staffs."
5. Check the dates. **First day** is the Monday of next week, **Monday 21 December 2026**. **Last day** is **Sunday 3 January 2027**. These are the default values. If they are different, enter them.
6. Leave **Add suggested shifts** ticked. Its text says: "Every shift on which any team member's work arrangement says they work (PFR-18)." Suggested shifts are the grid's **columns** only. They do not assign anyone.
   Leave **Auto-assign workers** clear for this tutorial. Tutorial 61 assigns workers by hand. See [Automatic assignment](#automatic-assignment) below for what the option does.
7. Click **Create plan**.

The planner opens. The title is **Rail Controllers** with the period. Below it you see the badges **Draft**, **Revision 1** and **Rail Control Pod**.

### Step 3. Read the grid

1. The grid has three rows: **RC-01**, **RC-02** and **RC-03**, under the pod heading **Rail Control Pod**.
2. It has 28 columns: for each date, a **D** column (06:00) and an **N** column (18:00). Weekends have a darker background.
3. In each column heading, a small number on the right shows how many team members are expected on that shift. Move the mouse over it: "2 team members are expected on this shift". On **Mon 21 Dec**, the D column says **1** (Callum, crew D) and the N column says **2** (Matteo and Ngaire, crew C).
4. Look at the cells:
   - **RC-01** and **RC-02**: **Uncovered** on every Day and every Night.
   - **RC-03**: **Uncovered** on every Day, and **Not required** on every Night, because RC-03 needs a person on Day only.
5. Above the grid, the counts say **0 covered**, **0 partly covered**, **70 uncovered**. (14 Days × 3 desks + 14 Nights × 2 desks = 70.)

To the right of the counts is the legend. It explains each badge and symbol.

### Step 4. Learn the buttons

At the top right of the planner:

| Button | What it does |
|---|---|
| **Add shift** | Adds one shift instance. You choose the shift and the **shift date**. The hint says: "A night belongs to the date on which it starts." |
| **Suggested shifts** | Adds every suggested shift that is not in the plan yet. Here it says "All suggested shifts are already in the plan". |
| **Auto-assign** | Fills the empty desks of the draft automatically. See [Automatic assignment](#automatic-assignment). |
| **Validate** | Checks the whole plan against all ten rules ([tutorial 63](63-validate-and-check-coverage.md)). |
| **Publish** | Opens the publication dialog ([tutorial 64](64-publish-a-plan.md)). |
| **Cancel draft** | Cancels the draft. It stays in the history as **Cancelled**. |

Click **Suggested shifts** now. A message says that all suggested shifts are already in the plan.

### Step 5. See the plan in the list

1. Click **Shift plans** in the top bar (or the left menu).
2. The new plan is in the list: **21 Dec 2026 – 3 Jan 2027**, Rail Controllers, Rail Control Pod, revision **1**, **Draft**, **0** assignments.
3. Click it to open it again.

## Automatic assignment

Assignment is manual in the prototype. **Auto-assign** (a button in the planner, or **Auto-assign workers** when you create a plan) is an extra help. It fills only desks that have nobody, in shift order:

| Step | What it does |
|---|---|
| 1. Same desk for the block | A worker who already sits at this desk earlier in the same **working block** keeps it. A working block is a run of working days without an Off day. On 3D-3N-6O, it is the 3 Days and the 3 Nights. |
| 2. Least recently assigned | Otherwise, it chooses from the team members who are expected on this shift. The one whose last assignment in a published plan is furthest in the past wins. If two are equal, the one with fewer assignments wins. |
| 3. Call-out | If an expected worker is **absent**, it can call out a team member who is on an **Off day**, for that one shift. It calls out at most one person for each absent worker. It does not call people out only because a crew is too small. |

Every assignment passes the same hard rules as an assignment you make yourself (PVR-01 to PVR-09). It also keeps at least 12 hours between a worker's shifts. A call-out keeps its **PVR-05** warning ("Off day"), so you can see it in the grid. Desks that nobody can staff stay **Uncovered**. The message lists the call-outs and the desks that are still uncovered. The plan stays a **Draft**: you review it, change it if you want, then validate and publish it.

Example: Callum starts his block on Monday 21 December, at RC-01. He is on leave on Tuesday 22 December. Auto-assign keeps him at RC-01 on 21 December and calls out a team member on an Off day for RC-01 on 22 December. On 23 December, Callum is back at RC-01.

## What just happened

- The system checked that Casey supervises the Rail Controllers on 21 December. Then it created the plan as revision 1, Draft.
- It looked at the expected shifts of the seven Rail Controllers and suggested 28 shift instances. For each one, it used the existing shift instance or created it. All teams share the same instances.
- It wrote an audit entry: Casey created the plan, at this time.
- Workers cannot see this plan. It is a draft.

## When something goes wrong

| Message or problem | What it means | What to do |
|---|---|---|
| "A plan needs an end date." | The **Last day** is empty. | Enter a last day. |
| "A planning period can be at most two months." | The period is too long. | Make the period shorter. Use several plans. |
| "Choose at least one pod to cover." | No pod is ticked. | Tick at least one pod. |
| "... is inactive and cannot get new plans." | The team is inactive. | Ask an administrator. |
| The team you want is not in the **Team** list | You do not supervise it today. | Ask an administrator to allocate you ([tutorial 51](51-supervisors-and-their-teams.md)). |
| You add a shift and it is refused | The shift date is outside the period (rule PVR-08). | Choose a date inside the period. The Night of the last day is inside, although it ends the next morning. |
| A published plan already exists for this team and period | You will not be able to publish a second one while the first is published. | Do not create a new plan. Open the published plan and use **Create revision** ([tutorial 71](71-late-absence-and-revision.md)). |

## Remember

- A plan is for **one team**, covers **one or more pods**, and has a **period** of at most two months.
- A new plan is **revision 1**, **Draft**. Workers cannot see drafts.
- **Suggested shifts** come from the team's expected shifts. You decide.
- The grid is desks × shift instances. The server works out every badge.

## Next

[61. Assign workers to desks](61-assign-workers-to-desks.md)
