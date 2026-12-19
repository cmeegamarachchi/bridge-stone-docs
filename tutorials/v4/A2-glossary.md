# A2. Glossary

The special words that the tutorials use, in alphabetical order. The tutorial in brackets explains the word in detail. IDs such as `REQ-62` and `CHK-02` refer to the [requirements](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md).

| Word | Meaning |
|---|---|
| **Account** | A login: a username (an email address) and a display name. It can be linked to one worker. A new account has no roles. ([N10](minor/10-accounts-and-roles.md)) |
| **Acknowledge** (warnings) | When you publish, you confirm that you have read every warning. The system records which ones. If they change while you read them, it refuses and shows them again. ([M6](major/06-publish-and-versions.md)) |
| **Administrator** | The built-in role with every permission in the whole organisation. |
| **Allocation code** (code) | What a worker does on a day, for example `DR D` (Dampier board, day shift) or `AL` (annual leave). It has a kind, and may have a shift and a place. Everything else is worked out from codes. ([01](01-the-big-picture.md), [N8](minor/08-allocation-codes.md)) |
| **Appointment** | A worker made supervisor of a team, or superintendent of a department, from a date. A new appointment ends the current one the day before. Access follows the appointment (model decision M-4). ([N6](minor/06-teams-and-appointments.md)) |
| **Audit log** | The list of every change: who, when, what, the values before and after, and the reason. Nobody can change or delete it. ([N11](minor/11-audit-log.md)) |
| **Away** | What people without the permission **Leave.ReadType** see instead of a person's leave code (REQ-109). ([M8](major/08-my-roster.md)) |
| **Blocking** | A finding that stops publication until it is fixed. ([M5](major/05-the-checks.md), [A3](A3-the-checks.md)) |
| **Board** | What Train Control calls its places, for example the Dampier board. |
| **Catalogue** (qualifications) | The organisation's one list of qualifications. Each department chooses the ones it uses. ([N4](minor/04-qualifications.md)) |
| **Cell** | One worker on one date in the roster grid. It shows one code, or nothing. ([M1](major/01-read-the-roster-grid.md)) |
| **Changed** (since published) | A published cell that a supervisor has changed in the draft. The next publication records it in a new version. ([M6](major/06-publish-and-versions.md)) |
| **Check** | A rule that the system applies to the roster: CHK-01 to CHK-14. Each finding is blocking or a warning. ([M5](major/05-the-checks.md), [A3](A3-the-checks.md)) |
| **Cover mark** | A mark on a cell that says the person covers another team that day: an **extra shift** or a **swap**. It names the team covered. It does not change the code. ([M4](major/04-cover-extra-shifts-and-swaps.md)) |
| **Covering row** | An extra row, in the covered team's part of the grid, for a person with a cover mark. It shows only the covered days. ([M4](major/04-cover-extra-shifts-and-swaps.md)) |
| **Currency** | Whether a person is "in practice" on a qualification: how many worked shifts since they last had a code that needs it. Over the department's **currency limit**, a warning (CHK-08). ([N4](minor/04-qualifications.md)) |
| **Cycle** (work arrangement) | A pattern of a fixed number of days that repeats from its first day, for example 12 days for "3 days, 3 nights, 6 off". ([N3](minor/03-work-arrangements-and-rotations.md)) |
| **Day note** | A note on a whole date, for one team or for the whole department, for example "Fire drill". Shown above the roster. ([M3](major/03-notes-hours-and-day-notes.md)) |
| **Day off** (kind) | A code for a day off that is shown with a code, for example `X` or `R&R`. |
| **Default code** | The code a place gives, on a shift, to the people whose **home place** it is, when the department fills in defaults (REQ-129). ([N7](minor/07-places-and-needs.md)) |
| **Department** | A part of the organisation with its own teams, places, codes and roster. ([N5](minor/05-departments-and-settings.md)) |
| **Department staff** | The people of a department who are not in a team, for example the superintendent. They have their own part of the grid and are published on their own. ([M7](major/07-the-superintendent.md)) |
| **Depth** | How many people on a shift hold a qualification. Below the department's minimum is a warning (CHK-09); at or below **amber** shows amber. ([N4](minor/04-qualifications.md)) |
| **Desk** | What Integrated Systems and O&M Perth call their places. |
| **Draft** | The roster that supervisors are working on. Workers do not see it. |
| **Effective dating** (dated) | A record that applies from a date, until a date if it ends. You end it and add a new one; the old one stays in the history. |
| **Equity** | How often each person worked each place over the department's **equity period**, counted from the published roster. |
| **Expected code** | The code of a shift, for example `D`: the rotation says the person works this shift, but nobody has said what they do yet. Every department has one for each shift. ([01](01-the-big-picture.md), [N2](minor/02-shifts.md)) |
| **Extra shift** (VAS) | Voluntary additional shift: a person works on a day their rotation gives off, to cover another team. Marked with a cover mark. ([M4](major/04-cover-extra-shifts-and-swaps.md)) |
| **Finding** | One result of a check: the check, blocking or warning, a message, and the people and dates. |
| **Funded headcount** | How many people a team should have. If it has fewer, the grid shows **Vacant** rows. ([N6](minor/06-teams-and-appointments.md)) |
| **Grant** | One permission with one scope, in a role. ([N10](minor/10-accounts-and-roles.md)) |
| **Home place** | The place a worker normally works. It gives their default code and, where the department groups by home place, their part of the grid. It is not a qualification. ([N9](minor/09-people.md)) |
| **Information** (calendar) | A calendar entry shown above the roster, with no effect on rules, for example school holidays. ([N1](minor/01-organisation-and-calendar.md)) |
| **Kind** (code) | Expected, Work, Training, Other work, On call, Leave or Day off. It decides what the code counts as. ([01](01-the-big-picture.md)) |
| **Leave** (kind) | A code for leave and other days away, for example `AL`, `SL`, `PH`. Its real name is private (see **Away**). |
| **Matching code** | A code created from another one for another shift, for example `PD N` from `PD D`. ([N8](minor/08-allocation-codes.md)) |
| **Membership** | A worker's dated place in a department and team. One at a time. ([N9](minor/09-people.md)) |
| **Most allowed** | How many people may staff a place on a shift at most. More is blocking (CHK-01). ([N7](minor/07-places-and-needs.md)) |
| **My roster** | A person's own published roster. ([M8](major/08-my-roster.md)) |
| **Name warning** | A warning when a code's name does not match its place and shift. You can keep the name with a reason (REQ-137). ([N8](minor/08-allocation-codes.md)) |
| **Need** | How many people must staff a place on a shift, on which weekdays, from which date. Fewer is a warning (CHK-03). ([N7](minor/07-places-and-needs.md)) |
| **Occurrence** | The published record of one worker on one date, with the code, place, shift and hours as they were. Equity and currency are counted from occurrences. |
| **On call** (kind) | A code for being on call, for example `CALL`. |
| **Organisation** | The top of the structure: time zone, calendar, shifts, work arrangements, rotations and the qualification catalogue. ([N1](minor/01-organisation-and-calendar.md)) |
| **Other work** (kind) | Work that is not at a board or desk: supervision, meetings, projects, for example `S`, `MTG`. |
| **Permission** | A named action, for example **Roster.Publish**. ([N10](minor/10-accounts-and-roles.md)) |
| **Place** | Where work is done: a board or a desk. It has needs, most allowed, and qualifications for each shift. ([N7](minor/07-places-and-needs.md)) |
| **Planned, not actual** | The roster is a plan. It does not record who came to work. |
| **Planned hours** | The hours of a cell. They come from the code's shift unless a supervisor records different hours, for example for a short day. ([M3](major/03-notes-hours-and-day-notes.md)) |
| **Public holiday** | A calendar entry. A weekly-rotation worker gets the department's **public holiday code** on it; cycle rotations do not change. ([N1](minor/01-organisation-and-calendar.md)) |
| **Publish** | Make a team's roster, for a range of dates, visible to the people in it. Runs every check again. A person always does it. ([M6](major/06-publish-and-versions.md)) |
| **Qualification** | What a worker may be qualified for, for example DAMPIER. A worker's qualification has a status: **Planned** `(P)`, **In training** `(T)`, **Qualified**, **Handing back** `(H)`. Only Qualified counts (CHK-02). ([N4](minor/04-qualifications.md)) |
| **Retire** | End a record from a date. It stays in the history and in past rosters. Nothing is deleted. |
| **Role** | A list of grants. Built-in: Administrator, Superintendent, Supervisor, Worker. You can create others. ([N10](minor/10-accounts-and-roles.md)) |
| **Rotation** | A work arrangement placed on the calendar: it says on which date the pattern starts. Workers follow a rotation. ([N3](minor/03-work-arrangements-and-rotations.md)) |
| **Scope** | Where a grant applies: the organisation, a department, the teams you supervise, your own department, your own team, or yourself. ([N10](minor/10-accounts-and-roles.md)) |
| **Set by a supervisor** | A cell that a supervisor gave a code (or made blank on purpose). Shown in bold. Other cells come from the rotation. ([M1](major/01-read-the-roster-grid.md)) |
| **Shift** | A named time of day with planned hours, for example `D` Day 06:00 to 18:00, 12 hours. ([N2](minor/02-shifts.md)) |
| **Staff** (a place) | A person with a work code at a place staffs that place on the code's shift. Training codes never staff a place. |
| **Superintendent** | The person responsible for a department. May edit and publish every team in it. ([M7](major/07-the-superintendent.md)) |
| **Supervisor** | The person appointed to a team. May edit and publish that team's roster and see the whole department's draft. |
| **Swap** | Two people exchange shifts. Each gets the code for the work they do, with a cover mark. ([M4](major/04-cover-extra-shifts-and-swaps.md)) |
| **Team** | A group of workers in one department, with one supervisor, a default rotation, and an optional funded headcount. ([N6](minor/06-teams-and-appointments.md)) |
| **Trains on** | The work code a training code is for, for example `TR NW D` trains on `NW D`. ([N8](minor/08-allocation-codes.md)) |
| **Training** (kind) | A code for training, on a work code or in general. It never staffs a place. |
| **Undo** | Takes back your own last change in the roster grid, exactly as it was (**Ctrl+Z** or the **Undo** button). Only for a day, and never over someone's later change. ([M2](major/02-give-codes.md)) |
| **Vacant** | A row for a missing person in a team with a funded headcount. ([N6](minor/06-teams-and-appointments.md)) |
| **Version** | One publication of a team's roster for a range of dates. It never changes. ([M6](major/06-publish-and-versions.md)) |
| **Warning** | A finding that does not stop publication. You must acknowledge it. ([M5](major/05-the-checks.md)) |
| **Work** (kind) | Work at a place (it staffs the place), or work without a place, for example `DR D` or `BA1 N`. |
| **Work arrangement** | A pattern of shifts and days off: a **cycle** or **weekly**. ([N3](minor/03-work-arrangements-and-rotations.md)) |
| **Worker** | A person on the roster, and also the built-in role for workers. |
