# A2. Glossary

The words that the tutorials use, in alphabetical order. The tutorial in brackets explains the word in detail.

| Word | Meaning |
|---|---|
| **Absence** (absence block) | A period, with a start and end date and time, when a worker cannot be put at a desk. It has a type and optional private notes. The end time is not included. ([70](70-record-absences.md)) |
| **Absence type** | The kind of absence, for example Annual Leave or Sick Leave. Its category is **planned** or **unplanned**. ([70](70-record-absences.md)) |
| **Account** | A login: a username and a display name. It can be linked to a worker. A new account has no roles. ([50](50-accounts-and-roles.md)) |
| **Active**, **inactive** | An inactive record gets nothing new (no new plans, members, assignments or uses), but it stays in the history. Records are never deleted. ([10](10-organisation-teams-pods-and-desks.md)) |
| **Administrator** | A built-in role with every permission for the whole organisation. |
| **Affected by absence** | A published assignment that overlaps an absence that was recorded later. The plan does not change. The time counts as uncovered. ([71](71-late-absence-and-revision.md)) |
| **Allocation** (supervisor team assignment) | A record that an account supervises a team, from a date until a date. ([51](51-supervisors-and-their-teams.md)) |
| **Anchor date** | A date on which a worker is on cycle day 1 of their work arrangement. Every whole cycle later is day 1 again. ([21](21-work-arrangements-and-crews.md)) |
| **Assignment** | One worker at one desk, for all or part of one shift instance, in one plan. It is **planned** work only, not proof of attendance. ([61](61-assign-workers-to-desks.md)) |
| **Audit log** | The list of every change: who, when, what, before, after and why. Nobody can change or delete it. ([91](91-history-and-the-audit-log.md)) |
| **Briefing** | The read-only board of one shift, from the published plans, for the pre-start meeting. ([72](72-the-pre-start-briefing.md)) |
| **Cancelled** | A draft plan that is not needed, or a withdrawn assignment in a revision, or an absence that no longer applies. It stays in the history. |
| **Confirm a gap** | When you publish, you tick each coverage gap to say that you know about it, and give a reason. This does not fill the gap. ([64](64-publish-a-plan.md)) |
| **Coverage** | Whether a required desk has someone for the whole of a shift. The states are **Covered**, **Partly covered**, **Uncovered** and **Not required**. ([63](63-validate-and-check-coverage.md)) |
| **Coverage gap** | A required desk with nobody for all or part of a shift (rule PVR-10, a warning). |
| **Coverage requirement** | A record that a desk needs one person for the whole of every occurrence of a shift definition, between two dates. ([31](31-coverage-requirements.md)) |
| **Crew** (panel) | Workers who have the same work arrangement and the same anchor date, so they are on, and off, together. There is no crew record. ([21](21-work-arrangements-and-crews.md)) |
| **Cycle day**, **cycle length** | One position in a work arrangement (1 to N). The cycle length is N. |
| **Desk** | A position for one worker at a time. It belongs to one pod. ([10](10-organisation-teams-pods-and-desks.md)) |
| **Deviation** | Work that does not match the expected shift: **off-day work** or **wrong shift** (rule PVR-05, a warning). ([22](22-expected-shifts.md)) |
| **Draft** | A plan that is still being made. Only people who plan for the team can see it. |
| **Effective dating** | Records that are true only between two dates (from, until). You end a record and add a new one; you do not overwrite it. |
| **Eligible**, **not eligible** | Whether a worker can be put at a desk for a time. Not eligible means a hard rule fails. Eligible can still have warnings. ([61](61-assign-workers-to-desks.md)) |
| **Expected shift** | The shift (or Off) that a worker's work arrangement gives for a date. ([22](22-expected-shifts.md)) |
| **Finding** | One result of validation: a rule, a severity (hard or warning) and a message. ([63](63-validate-and-check-coverage.md)) |
| **Grant** | One permission with one scope, inside a role. ([50](50-accounts-and-roles.md)) |
| **Hard rule** | A rule that blocks an assignment and blocks publication when it is broken. ([A3](A3-the-ten-planning-rules.md)) |
| **No work arrangement** | The system does not know the worker's pattern for a date. Shown as **?**. It is not the same as Off. ([22](22-expected-shifts.md)) |
| **Not required** | A desk that has no coverage requirement for a shift. It may be staffed, but it is never a gap. |
| **Off** | A day on which the work arrangement gives no shift. The worker can still be called in, with a warning. |
| **Organisation** | The whole site. The prototype has one, RioTinto. |
| **Permission** | A named action, for example `ShiftPlan.Publish`. ([50](50-accounts-and-roles.md)) |
| **Planning period** | The first and last day (both included) of a plan. At most two months. |
| **Pod** | A group of desks. ([10](10-organisation-teams-pods-and-desks.md)) |
| **Publish** | Make a plan official, so that workers can see it. Only a person can publish. The system validates again first. ([64](64-publish-a-plan.md)) |
| **Published** | The official revision of a plan. It never changes. |
| **Qualification** | An entry in the catalogue, for example NCA. Desks require them, and workers hold them, each with dates. ([30](30-qualifications.md)) |
| **Revision** | A version of a plan. A new revision is a draft copy of the published one. When it is published, the old one is superseded. ([71](71-late-absence-and-revision.md)) |
| **Role** | A named set of grants. Built-in roles: Administrator, Supervisor, Worker. Others are custom roles. ([50](50-accounts-and-roles.md)) |
| **Rotation** | Several part-shift assignments that together cover a desk, for example two workers who swap desks at midday. ([62](62-rotate-workers-within-a-shift.md)) |
| **Scope** | Where a permission applies: whole organisation, supervised teams, own team or self. ([50](50-accounts-and-roles.md)) |
| **Setup health** | The administrator's list of configuration that could make plans wrong. ([10](10-organisation-teams-pods-and-desks.md)) |
| **Shift date** | The date on which a shift instance **starts**. A night belongs to the date on which it starts. |
| **Shift definition** | A reusable shift with a code, a start time and an end time. Its times lock once it is used. ([20](20-shift-definitions.md)) |
| **Shift instance** | One occurrence of a shift definition on one date. All plans share it. ([20](20-shift-definitions.md)) |
| **Shift plan** | One team's plan of who sits at which desk, for a period, covering one or more pods. ([60](60-create-a-shift-plan.md)) |
| **Suggested shifts** | The shift instances on which at least one team member is expected to work. The system offers them when you create a plan. |
| **Superseded** | A revision that a newer published revision replaced. It stays readable. |
| **Supervisor** | A built-in role. With allocations to teams, it lets a person plan, publish and record absences for those teams. ([51](51-supervisors-and-their-teams.md)) |
| **Team** | A group of workers who are managed together. A worker is in one team at a time. ([10](10-organisation-teams-pods-and-desks.md)) |
| **Team membership** | A record that a worker is in a team, from a date until a date. ([40](40-workers-and-team-membership.md)) |
| **Transfer** | Ending a worker's team membership the day before, and starting a new one, in one step. ([40](40-workers-and-team-membership.md)) |
| **Unavailable** | What shared views show for an absent worker. The reason is private. |
| **Validate** | Check the whole plan against the ten rules with current data. ([63](63-validate-and-check-coverage.md)) |
| **Warning** | A rule result that does not block publication: off-day work, wrong shift, and coverage gaps. |
| **Work arrangement** | A repeating cycle of days, each a shift or Off. Frozen once a worker has it. ([21](21-work-arrangements-and-crews.md)) |
| **Worker** | A person on the roster. Not a login. ([40](40-workers-and-team-membership.md)) |
| **Worker (role)** | A built-in role for accounts linked to a worker. It shows the own team's published plans and the own roster. ([80](80-my-roster-and-team-plan.md)) |
