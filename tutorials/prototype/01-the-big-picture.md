# 01. The big picture

| | |
|---|---|
| **Sign in as** | Nobody. This tutorial has no screen steps. |
| **Time** | 20 minutes |
| **Before you start** | [00. Getting started](00-getting-started.md) |

## What you will learn

- The problem that Rosters solves.
- The main ideas of the system, and how they connect.
- The three roles: administrator, supervisor and worker.
- Five promises that the system always keeps.

Every other tutorial uses these ideas. If a later tutorial uses a word that you do not know, come back here or look in the [glossary](A2-glossary.md).

## 1. The problem

A control room runs 24 hours a day, 7 days a week. It has **desks**. A desk is a position where one person works during a shift, for example "Pilbara North Rail Controller". Some desks must have a person at all times. Others need a person only during the day, or not at all.

The people who work at the desks belong to **teams**. Each person follows a fixed **roster pattern**, for example "three days, three nights, then six days off". Different groups of people start the pattern on different days, so that there is always someone at work.

A **supervisor** must decide, for every shift, **who sits at which desk**. The decision must follow rules. The person must hold the right qualifications for the desk. The person must not be on leave. The person must not be at two desks at the same time. If the supervisor cannot fill a desk, everyone must know about the gap.

Rosters helps the supervisor make this plan, checks it against the rules, and shows it to the people who need it.

## 2. Where, when, what and who

The system keeps four kinds of information apart. This is the most important idea in the system.

| Question | Information | Example |
|---|---|---|
| **Where** is the work done? | The **organisation**, its **pods** (groups of desks) and its **desks**. | The Rail Control Pod has desks RC-01, RC-02 and RC-03. |
| **When** is the work done? | **Shift definitions**, **work arrangements** (repeating cycles) and **anchor dates**. | Day is 06:00 to 18:00. The 3D-3N-6O cycle is 12 days long. |
| **What** does each desk need? | **Coverage requirements** (which shifts need a person) and **qualification requirements** (what the person must hold). | RC-01 needs a person on every Day and every Night. The person must hold OCI, RSW, TMS and NCA. |
| **Who** does the work? | **Workers**, their **team memberships**, their **qualifications** and their **work arrangements**. | Daniel Murphy is in the Rail Controllers, holds NCA, and works 3D-3N-6O in crew A. |

The **shift plan** brings these four together. It says: in this period, for this team, this worker sits at this desk, at these times.

> **Important.** Teams and pods are **not** linked. A team is a group of people. A pod is a group of desks. Only a shift plan links a team to the pods that it staffs, for one planning period. This lets several teams use the same desks, and lets one team staff desks in more than one pod.

### How the ideas connect

The diagram shows the main ideas and how they connect. Read an arrow as "has" or "uses". The words on the lines tell you more.

```mermaid
classDiagram
    direction LR
    class Organisation {
        name
        time zone
    }
    class Pod
    class Desk {
        code
    }
    class Team
    class Worker {
        employee number
    }
    class ShiftDefinition {
        code
        start time
        end time
    }
    class WorkArrangement {
        cycle of days
    }
    class ShiftPlan {
        period
        revision
        status
    }
    class Assignment {
        start
        end
    }
    Organisation --> Pod : has
    Pod --> Desk : has
    Organisation --> Team : has
    Team --> Worker : members, with dates
    Desk --> ShiftDefinition : coverage requirement, with dates
    Desk --> Qualification : qualification requirement, with dates
    Worker --> Qualification : holds, with dates
    Worker --> WorkArrangement : follows, with dates and anchor
    WorkArrangement --> ShiftDefinition : each day is a shift or Off
    ShiftPlan --> Team : for one team
    ShiftPlan --> Pod : covers one or more
    ShiftPlan --> Assignment : holds
    Assignment --> Worker
    Assignment --> Desk
```

Notice the words "with dates". Most links are true only for a period. A worker is in a team **from** one date **until** another date. A qualification is valid from one date until another date. This is called **effective dating**. Section 6 explains why it matters.

## 3. Shifts: definitions and instances

A **shift definition** is a reusable shift with a code, a start time and an end time. The sample data has three:

| Code | Name | Times |
|---|---|---|
| D | Day | 06:00 to 18:00 |
| N | Night | 18:00 to 06:00 the next morning |
| BD | Business Day | 07:30 to 16:00 (office hours) |

A **shift instance** is one occurrence of a shift definition on one date, for example "Night, Friday 18 December". The **shift date** is the date on which the shift **starts**. So the Night of Friday 18 December belongs to Friday, although it ends on Saturday morning.

There is only one shift instance for each shift and date. Every team's plan uses the same one.

## 4. Rosters: work arrangements, anchor dates and crews

A **work arrangement** is a repeating cycle of days. Each day is either a shift or **Off**. The sample data has two:

| Name | Cycle |
|---|---|
| 3D-3N-6O | D, D, D, N, N, N, Off, Off, Off, Off, Off, Off (12 days) |
| 5D-2O | BD, BD, BD, BD, BD, Off, Off (7 days, Monday to Friday) |

Each worker has a work arrangement and an **anchor date**. The anchor date is a date on which the worker is on **day 1** of the cycle. From the anchor date, the system can work out the worker's **expected shift** for any date: the shift (or Off) that the cycle gives for that date.

Workers who have the same arrangement and the same anchor date are on, and off, together. They form a **crew** (also called a panel). The sample data has four crews, A to D. Their anchor dates are 3 days apart. Because of this, on every date one crew works Day and another crew works Night.

> **Important.** "Off", "absent" and "no work arrangement" are three different things. **Off** means the cycle gives no shift on that date. **Absent** means the worker cannot work, for example because of leave or sickness. **No work arrangement** means the system does not know the worker's pattern. [Tutorial 22](22-expected-shifts.md) explains the difference.

## 5. The plan and its rules

A **shift plan** belongs to one team and covers one or more pods for a **planning period**, usually a fortnight. It holds **assignments**. An assignment puts one worker at one desk for all or part of one shift instance.

The supervisor builds the plan by hand. The system checks every assignment against **ten rules** (PVR-01 to PVR-10). There are two kinds of rule:

| Kind | What happens | Examples |
|---|---|---|
| **Hard rule** | The system refuses the assignment, and a plan that breaks the rule cannot be published. | A worker at two desks at the same time. A worker without a required qualification. A worker who is absent. |
| **Warning** | The system accepts it, but tells you. You can still publish. | A worker who works on an Off day. A required desk that has nobody (a **coverage gap**). |

Coverage gaps are warnings, because sometimes there are not enough people. But you must **confirm** each gap, and give a reason, before you publish. [Appendix A3](A3-the-ten-planning-rules.md) lists all ten rules.

A plan has a **status**:

```mermaid
stateDiagram-v2
    [*] --> Draft : create
    Draft --> Published : publish (a person)
    Draft --> Cancelled : cancel
    Published --> Superseded : a newer revision is published
    Published --> Draft2 : create a revision (copy)
    state "Draft, next revision (a new plan, the published one does not change yet)" as Draft2
    Draft2 --> Published : publish (the old revision becomes Superseded)
```

- **Draft**: the supervisor is still working on it. Workers cannot see it.
- **Published**: it is official. Workers can see it. It never changes.
- **Superseded**: a newer revision replaced it. You can still read it.
- **Cancelled**: a draft that was not needed. It stays in the history.

To change a published plan, the supervisor creates a **revision**: a new draft copied from the published plan. When the revision is published, the old one becomes Superseded.

## 6. Five promises

The system always keeps these five promises. You will see each of them in the tutorials.

1. **People decide.** The system never publishes a plan by itself. It checks, suggests and warns. A person publishes, and the system records who it was.
2. **History is kept.** A published plan never changes. A record with dates is never overwritten: you end it and add a new one. Every change is written in the **audit log**, which nobody can change or delete. So you can always answer the question "who was at this desk on that night, and who decided it?"
3. **The server checks everything.** The screen shows what the server says. It does not work out coverage, eligibility or permissions by itself. When data changes, for example a new absence, the server checks the plan again.
4. **A plan is not proof of work.** An assignment says who **should** be at a desk. It does not say who **was** at the desk. Actual attendance is a different record, outside the prototype.
5. **Private things stay private.** The type of a worker's absence (for example "Sick Leave") and its notes are visible only to people who manage that worker's absences. Everyone else sees only "unavailable".

## 7. The three roles

| Role | Main question | Main tutorials |
|---|---|---|
| **Administrator** | "Is the site set up correctly?" The administrator creates the structure, the shifts, the people, their rosters and qualifications, and the access. The administrator can also do everything a supervisor can do, for every team. | Parts 1 to 5 |
| **Supervisor** | "Who sits at which desk, for my teams?" The supervisor plans, checks and publishes the plans of the teams they supervise, and records absences for those teams. They can read other teams' published plans, but not change them. | Parts 6 and 7 |
| **Worker** | "Where do I work, and when?" A worker reads their own roster and their team's published plan. | Part 8 |

An administrator can also create **custom roles**. The sample data has one: **Auditor**, who can read plans, coverage, desks and the audit log, and change nothing. See Part 9.

## 8. A normal fortnight

This is how the pieces work together in real life:

1. The administrator has set up the site (Parts 1 to 5). This changes only when the organisation changes.
2. About three weeks before a planning period, each supervisor creates a plan for each of their teams. They assign workers, check the plan and publish it (Part 6).
3. Workers read their roster. Before each shift, the shift leader shows the published plan at the pre-start briefing (Parts 7 and 8).
4. When a worker will be absent, the supervisor records the absence. If it affects a published plan, the supervisor creates a revision, replaces the worker and publishes again (Part 7).
5. Later, anyone with permission can see what was planned and who decided it (Part 9).

## Remember

- Four kinds of information: **where** (pods, desks), **when** (shifts, cycles), **what** (requirements), **who** (workers). The plan brings them together.
- Teams and pods are not linked. Only a plan links them.
- A night shift belongs to the date on which it starts.
- Hard rules block. Warnings do not, but coverage gaps must be confirmed with a reason.
- Published plans never change. A change is a new revision.
- People decide. The system checks and records.

## Next

- Administrators: [10. Organisation, teams, pods and desks](10-organisation-teams-pods-and-desks.md).
- Supervisors: [22. Expected shifts](22-expected-shifts.md), then [60. Create a shift plan](60-create-a-shift-plan.md).
- Workers: [80. My roster and my team's plan](80-my-roster-and-team-plan.md).
