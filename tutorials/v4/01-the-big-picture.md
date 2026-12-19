# 01. The big picture

| | |
|---|---|
| **Sign in as** | Anyone (no steps) |
| **Time** | 20 minutes |
| **Requirements** | [Section 1 (summary)](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#1-summary), [section 4 (the allocation code and the place)](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#4-the-allocation-code-and-the-place) |
| **Before you start** | [00. Getting started](00-getting-started.md) |
| **Changes the data** | No |

## What you will learn

- The parts of Rosters, and how they fit together.
- Why the **allocation code** is the centre of everything.
- How a cell in the roster gets its value.
- What **checks**, **publication** and **versions** are.

## The idea in one paragraph

Rosters plans **who works when, and on what**, in operations that run 24 hours a day. An organisation has **departments**. Each department has **teams** of **workers**, and **places** where work is done (in Train Control the places are called **boards**, in the other departments **desks**). Each worker follows a **rotation**, which says on which days they work a day shift, a night shift, or have a day off. On each day, the supervisor gives each worker an **allocation code**, a short code such as `DR D` ("Dampier board, day shift") or `AL` ("annual leave"). The code says what the person does. Everything else, for example who staffs each board, who is qualified, and how often each person worked a board, is worked out from the codes. The supervisor **checks** the roster and **publishes** it. Each publication is kept as a **version** that never changes.

## The structure

```mermaid
flowchart TD
    ORG["Organisation<br/>time zone, calendar,<br/>shifts, work arrangements, rotations,<br/>qualification catalogue"]
    ORG --> DEP["Department<br/>for example Train Control"]
    DEP --> TEAM["Teams<br/>Team 1 to Team 4"]
    DEP --> PLACE["Places<br/>Cape, Dampier, ... (boards)"]
    DEP --> CODE["Allocation codes<br/>CL D, DR N, TR NW D, AL, ..."]
    TEAM --> WORKER["Workers<br/>each follows a rotation"]
    PLACE -. "a work code is at a place" .- CODE
    WORKER --> CELL["The roster grid<br/>one code per worker per day"]
    CODE --> CELL
```

| Part | What it is | Example in the sample data |
|---|---|---|
| **Organisation** | The top of the structure. It has a time zone, a calendar of public holidays, the shifts, the work arrangements, the rotations and the qualification catalogue. Every department uses the same set. | Remote Operations Centre, time zone Australia/Perth |
| **Department** | A part of the organisation with its own teams, places and codes, and its own roster. A **superintendent** is responsible for it. | Train Control, Integrated Systems, O&M Perth |
| **Team** | A group of workers in one department, with one **supervisor**. | Train Control Team 1, supervised by Iris Hurst |
| **Worker** | A person on the roster. A worker belongs to one team at a time, follows one rotation at a time, and holds qualifications. | Ash Ives, a controller in Team 1 |
| **Shift** | A named time of day. | D Day 06:00–18:00, N Night 18:00–06:00, B Business day 08:00–16:00 |
| **Work arrangement** | A pattern of shifts and days off that repeats. | "3 days, 3 nights, 6 off" |
| **Rotation** | A work arrangement placed on the calendar: it says on which date the pattern starts. Workers follow a rotation. | Team 1 (XC220-01): 3 days, 3 nights, 6 off, day 1 on 28 December 2026 |
| **Place** | Where work is done: a board or a desk. A place can **need** a number of people on a shift, and can allow **at most** a number. | Dampier board: needs 1 on Day and 1 on Night, at most 1 |
| **Qualification** | What a worker may be qualified for. A worker's qualification has a status: Planned, In training, Qualified or Handing back. | DAMPIER, NETWORK, CERT4-RNC |
| **Allocation code** | What a worker does on a day. | `DR D`, `TR NW D`, `MTG`, `AL` |

## The allocation code is the centre

An allocation code carries everything the system needs to know about one day of work:

- its **kind** (see below);
- its **shift**, if it has one: `DR D` is on the Day shift, so it runs 06:00 to 18:00 for 12 hours;
- its **place**, if it has one: `DR D` is at the Dampier board, so a person with `DR D` **staffs** Dampier on that shift;
- the **qualifications** it needs: the place's own (DAMPIER), plus any extra ones set on the code;
- whether it **counts as a worked shift** (for currency) and **counts towards equity** (how often each person worked each board).

So the supervisor only gives codes. The system counts who staffs each place, checks qualifications, and keeps the history. No rule reads the name of a code: the name `DR D` is only a label. Everything comes from the code's settings.

### Kinds of code

| Kind | Meaning | Examples |
|---|---|---|
| **Expected** | The rotation says the person works this shift, but nobody has said what they do yet. The name is the shift's: `D`, `N`, `B`. | `D` "Day (not yet allocated)" |
| **Work** | Work at a place, or work without a place. | `DR D` (Dampier, Day), `BA1 N` (Breaks 1, Night), `COMMS D` |
| **Training** | Training, on a work code or in general. A training code never staffs a place. | `TR NW D` (trains on `NW D`), `T`, `UT` |
| **Other work** | Work that is not at a board: supervision, meetings, projects. | `S` (Supervisor), `MTG`, `TD` (team day) |
| **On call** | On call. | `CALL` |
| **Leave** | Leave and other days away. | `AL`, `SL`, `L`, `PH` |
| **Day off** | A day off that is shown with a code. | `X`, `R`, `R&R` |

## How a cell gets its value

The **roster grid** has one row for each worker and one column for each date. Each **cell** shows one code (or nothing). A cell gets its value in this order:

1. If a supervisor gave the cell a code (or made it blank on purpose), the cell shows that. It is **set by a supervisor**.
2. Otherwise, if the worker's rotation has a shift on that day:
   - if the worker has a **home place** with a **default code** for that shift, the cell shows the default code (O&M Perth and Integrated Systems use this);
   - else it shows the **expected code** of the shift, for example `D`.
3. Otherwise the rotation has a day off, and the cell is empty.

Only the first case is stored. The others are worked out every time. So if a rotation changes, every cell that a supervisor has not set follows the new rotation at once.

## Checks

A **check** is a rule that the system applies to the roster. There are 14 (CHK-01 to CHK-14). Each finding is either:

- **blocking**: the roster cannot be published until it is fixed, for example "Frankie Nash is not qualified on Network, which NW D needs" (CHK-02); or
- **a warning**: the supervisor may publish anyway, after reading it, for example "West needs 1 on the day shift; 0 staffed" (CHK-03).

The draft may be wrong while you work: a supervisor can always enter a code, even one that breaks a rule. The check shows the problem at once. Only **publication** is stopped. [Appendix A3](A3-the-checks.md) lists all checks.

Some checks need a limit that the client has not given yet, for example the most shifts in a row. Rosters never invents such a limit. While a limit is empty, its check does not run.

## Draft, publication and versions

- The **draft** is the roster that supervisors are working on. Workers do not see it.
- **Publishing** makes a part of the roster (one team, for a range of dates) visible to everyone in it. Publication runs every check again. Nothing is ever published automatically: a person always does it.
- Each publication is a **version**. A version never changes. If the supervisor changes a published day, the cell shows that it has **changed since it was published**, and the next publication is a new version. The old one is kept.
- The history of what was published is kept as **occurrences**: one per worker per day, with the code, place, shift and hours as they were. Equity and currency are counted from them.

## Who may do what

Access is given by **roles**. A role is a list of permissions, each with a **scope**: where it applies.

| Role | What it allows |
|---|---|
| **Administrator** | Everything, in the whole organisation. |
| **Superintendent** | Edit, check and publish every team's roster in the departments they are superintendent of. |
| **Supervisor** | See the whole department's draft. Edit and publish the roster of the teams they supervise. |
| **Worker** | See their own team's published roster and their own roster. |

Supervisors and superintendents are **appointments**: Iris is a supervisor because Iris is appointed to Team 1. If the appointment moves to someone else, the access moves with it.

Leave is private. Only people with the permission **Leave.ReadType** see which kind of leave a person has. Everyone else sees **Away**.

## Planned, not actual

The roster is a **plan**. It does not record who actually came to work, or when they left. If a shift was planned as `DR D`, Rosters counts it as a Dampier day shift, even if the person went home early, unless the supervisor recorded different planned hours.

## Remember

- Departments have teams, places and codes. Workers follow rotations.
- The **allocation code** says what a person does on a day. Everything else is worked out from codes.
- A cell is **set by a supervisor**, or comes from the **rotation** (expected code or default code), or is a day off.
- **Blocking** findings stop publication. **Warnings** must be read, then you may publish.
- Each publication is a **version** that never changes.

## Next

- Supervisors and workers: [M1. Read the roster grid](major/01-read-the-roster-grid.md)
- Administrators: [M1](major/01-read-the-roster-grid.md), then [N1. The organisation and its calendar](minor/01-organisation-and-calendar.md)
