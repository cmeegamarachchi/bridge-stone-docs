# Rosters prototype: implementation plan

| | |
|---|---|
| **Status** | Draft for review |
| **Date** | 26 November 2026 |
| **Based on** | [Prototype domain model (hybrid)](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/domain-model/prototype/hybrid.md), [prototype requirements catalogue](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/prototype/_index.md), [use cases](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/README.md), [architecture](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/architecture.md) |
| **Audience** | Engineers who build the prototype, and people who review the plan |

This plan describes how to build the Rosters prototype: functions for administrators, supervisors and workers, sample data to work with, and one visual theme for every screen.

> **Implementation status (26 November 2026).** Phases 0 to 7 are implemented in one pass. All 14 acceptance tests (PAT-01 to PAT-14) pass as DB-backed API tests in `backend/tests/integration/api/test_acceptance.py`. On 27 November 2026 the backend was reorganised into four layers (`data_access`, `business`, `features`, `api`; see `backend/README.md`), so the module paths in this plan are out of date. Differences from this plan:
>
> - **One migration** (`0002_prototype_domain`) instead of five. Date ranges are `valid_from` / `valid_to` columns (end included), with exclusion constraints over `daterange(valid_from, valid_to, '[]')`.
> - **Sample data** is Python in `rosters/seed/`, not YAML. On 27 November 2026 the Example Ops Centre seed was replaced by the RioTinto data set ([sample-data-riotinto-control-room.md](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/sample-data-riotinto-control-room.md)), at the client's request; this changes decision 6. The use cases still tell their story with the Example Ops Centre. Its plans and absences are part of the data set, and the tests start from them. The larger Pilbara scenario is not built yet.
> - **API types** are hand-written in `frontend/src/api/types.ts`. openapi-typescript is not added yet.
> - **No Playwright suite** in the repository yet. The screens were checked by hand.
> - **One open revision per published plan**: "Create revision" returns the existing draft revision if there is one. So two drafts of the same plan cannot exist, and the stale-predecessor check (decision 3) only protects against two people publishing at the same moment.

The plan follows the existing architecture: the Docker Compose stack, the layering in the backend, and the invariants in [CLAUDE.md](https://github.com/cmeegamarachchi/roster-manager/blob/main/CLAUDE.md). It does not change the architecture. Where the plan makes a choice that the documents do not make, section 12 lists it.

---

## 1. Where we start

### 1.1 What exists

| Area | State |
|---|---|
| Stack | Complete: proxy, web, api, worker, scheduler, db, redis, migrate. |
| Database | Two tables: `organisation` and `audit_event` (append-only, row-level security). |
| Domain | `Interval` and `shift_interval` in `domain/time/`. A structured rule engine in `domain/rules/` (original RFP, T-10). It is **not** used for the prototype (hybrid 15). |
| Access | `ROSTERS_AUTH_MODE=dev` only, with one fixed user. A `Role` enum with the **original** RFP roles (`site_administrator`, `supervisors_leader`, ...). |
| API | `/api/v1/me`, `/api/v1/jobs/{id}`, health. |
| Frontend | Layout, side navigation, `StatusBadge`, an overview page. The feature registry lists the **original** RFP screens (Rule Library, Competency, Integrations, ...). All are placeholders. The theme is the default grey shadcn theme. |

### 1.2 What we can reuse

[simulate.py](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/domain-model/prototype/examples/rio-tinto-pilbara-ops-centre/simulate.py) is a complete, executable reading of the hybrid model. It has every entity, the `ExpectedShift` hierarchy, all ten validation rules, coverage, eligibility, affected assignments, permission checks and the PFR-41 operations. The tutorial examples in [hybrid-tutorial/examples](https://github.com/cmeegamarachchi/roster-manager/tree/main/docs/domain-model/prototype/hybrid-tutorial/examples/) run the PAT scenarios against it.

So the domain layer is a **port**, not new design work: move the pure parts of `simulate.py` into `rosters/domain`, split them by module, and turn the tutorial examples into unit tests.

### 1.3 What must change

- The `Role` enum and `require_roles` follow the original RFP. The prototype uses **roles as data with permission grants**, and custom roles (PFR-29 to PFR-33). Access checks become permission checks with a scope.
- The feature registry lists original-RFP screens. It is replaced by the prototype screens (section 8.3).
- `audit.record` stores `CurrentUser.subject`. The model wants an `ActorRef`: account ID plus display name at that time (hybrid 3.4).

---

## 2. Scope

### 2.1 In scope

All 41 `PFR-*` requirements, the 10 `PVR-*` rules, the 10 `PNFR-*` requirements and the 14 acceptance tests `PAT-01` to `PAT-14`, through the 25 use cases:

| Actor | Use cases |
|---|---|
| Administrator | MIN-01 to MIN-14 (structure, coverage, qualifications, workers, transfers, shifts, work arrangements, absence types, accounts, roles, supervisor allocation, audit) |
| Supervisor | MAJ-01 to MAJ-10, MIN-09, MIN-14 (plan, assign, rotate, validate, assess coverage, publish, absences, revisions, briefing view, expected shifts, history) |
| Worker | MAJ-11 (own roster, own team's published plan) |
| Read-only user (custom role) | MAJ-10, MIN-14 (read plans, coverage and history) |

### 2.2 Not in scope

From the specification, section 18, and section 11 of each use case: automatic plan generation (the CP-SAT example stays an example), SAP and other integrations, actual attendance, breaks, fatigue rules, notifications, detection of two people editing one draft, and real sign-on (OIDC waits for decision D-06).

---

## 3. Target structure

The layers stay as they are. Dependencies point downwards only.

```mermaid
flowchart TB
    UI["frontend/src/features/*<br/>admin, planning, absences, briefing, my-roster, audit"]
    API["api/routers/*<br/>thin: parse, resolve account, call service"]
    SVC["services/*<br/>organisation, workforce, configuration, availability,<br/>planning, access, audit, seed"]
    DOM["domain/*<br/>pure: time, organisation, shifts, coverage,<br/>availability, planning (rules), access"]
    PER["persistence/*<br/>SQLAlchemy models, range types, repositories"]
    UI -- "HTTP /api/v1" --> API
    API --> SVC
    SVC --> DOM
    SVC --> PER
```

### 3.1 Backend packages

| Package | Contents | Hybrid sections |
|---|---|---|
| `domain/time/` | `Interval` (add `minus`, `union`), `DateRange` (end date included), `shift_interval`, shift date | 3 |
| `domain/organisation/` | Value types for teams, pods, desks, workers, memberships, qualifications. `team_on(worker, date)`. | 5 |
| `domain/shifts/` | `ShiftDefinition`, `ShiftInstance`, `WorkArrangement`, `CycleDay`, `WorkerWorkArrangement`, the `ExpectedShift` hierarchy and `expected_shift()` | 6 |
| `domain/coverage/` | `DeskCoverageRequirement`, `CoveringInterval`, `DeskCoverage`, `assess_coverage()` | 7 |
| `domain/availability/` | `AbsenceType`, `AbsenceBlock`, `UnavailabilitySignal` | 8 |
| `domain/planning/` | `ShiftPlan`, `Assignment`, `PublicationRecord`, `ValidationContext`, the `ValidationRule` hierarchy (`rules/pvr_01.py` to `pvr_10.py`), `ValidationResult`, `Finding`, `eligibility()`, `affected_assignments()` | 8.3, 9 |
| `domain/access/` | Permission catalogue, `PermissionGrant`, scope enum, built-in role grants, a pure `check_permission()` that takes resolved facts (supervised teams, own team) | 10 |
| `services/<module>/` | One service per module. Each operation from hybrid section 12 is one function: one transaction, a permission check, an audit entry. | 12 |
| `services/planning/context.py` | Builds the `ValidationContext` from the database (hybrid 9.6). The **only** place that loads rule inputs. | 9.6 |
| `services/seed/` | Loads a sample-data scenario (section 7). | |
| `persistence/types.py` | `InclusiveDateRange` and `UtcInterval` SQLAlchemy types (section 4.2) | 15 |

Leave `domain/rules/` (the original rule engine) in place, but do not build the PVR rules on it (hybrid 15).

### 3.2 Rule of the port

`simulate.py` uses one in-memory `World` object. The domain package must not. Each pure function takes only the values it needs (for example, `expected_shift(arrangement, cycle, date)`), and the service collects those values from the database. This keeps `domain/` free of I/O and makes every function testable without a database (PNFR-09).

---

## 4. Database

### 4.1 Migrations

Write every migration by hand (autogenerate misses RLS, triggers and exclusion constraints). One migration for each module, in dependency order:

| Migration | Tables | Database-enforced invariants |
|---|---|---|
| `0002_organisation` | `organisation` (+ `description`, `status`), `team`, `pod`, `desk`, `worker`, `team_membership`, `qualification`, `worker_qualification`, `desk_qualification_requirement` | Unique names and codes per organisation. No overlapping memberships for one worker. No overlapping records for one worker and qualification, or for one desk and qualification. |
| `0003_shifts` | `shift_definition`, `shift_instance`, `work_arrangement`, `cycle_day`, `worker_work_arrangement` | Unique `(shift_definition_id, shift_date)`. No overlapping work-arrangement periods for one worker. |
| `0004_coverage_availability` | `desk_coverage_requirement`, `absence_type`, `absence_block` | No overlapping requirements for one desk and shift definition. |
| `0005_planning` | `shift_plan`, `shift_plan_pod`, `shift_plan_instance`, `assignment`, `publication_record` (with `validation` and `acknowledged_gaps` as `jsonb`) | At most one `published` plan per team for any overlapping period: `EXCLUDE USING gist (team_id WITH =, period WITH &&) WHERE (status = 'published')`. |
| `0006_access` | `user_account`, `role`, `role_grant`, `role_assignment`, `supervisor_team_assignment`; `audit_event` gets `actor_label` | Unique username. No overlapping supervisor periods for one account and team. Built-in roles cannot be deleted (trigger). |

Every table except `organisation` gets `organisation_id`, `ENABLE` and `FORCE ROW LEVEL SECURITY`, and the same tenant policy as `audit_event`. Put the policy SQL in one helper function in `migrations/helpers.py`, so that no table is missed. A test lists all tables and fails if one has no policy.

Worker and desk overlaps **between assignments** are not database constraints. The rules must report them (PVR-01, PVR-02, hybrid 15).

### 4.2 Ranges

| Domain type | PostgreSQL type | Conversion |
|---|---|---|
| `DateRange` (end date **included**, PFR-34) | `daterange` | PostgreSQL stores `[start, end + 1)`. `InclusiveDateRange` adds one day when it writes and subtracts one day when it reads. An empty end is an unbounded range. |
| `Interval` (`[start, end)`) | `tstzrange` | Direct. Always UTC. |

### 4.3 Concurrency

`PublishShiftPlan` locks the predecessor row (`SELECT ... FOR UPDATE`) before it checks that the predecessor is still `published`. So two revisions of one plan cannot both be published (hybrid 9.1, decision 3). The exclusion constraint in 4.1 is the second line of defence.

---

## 5. Access and sign-in

### 5.1 Permissions instead of roles

- Replace `Role` and `require_roles` with `require_permission(permission)`. The dependency loads the account's active roles and grants on every request (PNFR-05).
- Scope checks (`supervised_teams`, `own_team`, `self`) need the target, so they run **in the service**, not in the router. The router only checks that the account has the permission with some scope.
- `/api/v1/me` returns the account, the linked worker, the organisation time zone, and the list of permissions with their scopes. The UI uses this list only to shape the menu.
- Update [CLAUDE.md](https://github.com/cmeegamarachchi/roster-manager/blob/main/CLAUDE.md) (it names `require_roles`) when this lands.

### 5.2 Development sign-in

The prototype must show three kinds of user, but real sign-on waits for D-06. So extend dev mode, and nothing else:

- `GET /auth/dev/accounts` lists active seeded accounts. `POST /auth/dev/sign-in` with an account ID sets an `HttpOnly`, `SameSite=Strict` cookie, signed with `ROSTERS_SESSION_SECRET`. `POST /auth/sign-out` clears it.
- `current_user` reads the cookie, loads the account and rejects an inactive account (PFR-28). With no cookie, it uses the account whose username is `ROSTERS_DEV_USER_EMAIL`, as today.
- These routes exist only when `ROSTERS_AUTH_MODE=dev`. Settings already refuse dev mode outside development and test.
- The frontend shows a **sign-in page** with one card for each seeded account (Alex, administrator; Sam, supervisor of IS; Kai, supervisor of YP; Priya, worker; Morgan, read-only auditor). The user menu has **Switch user**.

When D-06 is decided, the OIDC flow replaces the dev routes. `current_user` keeps the same output.

### 5.3 Privacy

Absence type and notes need `Absence.Manage` for the worker's team (hybrid 10.2). The API uses **two response schemas**: `AbsenceDetail` (type and notes) and `Unavailability` (worker and interval only). Shared views (published plan, worker views, coverage, findings) use only `Unavailability`. Negative API tests check that no shared response contains an absence type or notes (PFR-40, PAT-13).

---

## 6. Services and API

Every operation runs in one `organisation_session`, checks the permission and scope, and writes its audit entry in the same transaction (PNFR-04, PFR-36). Validation messages explain the reason in words (PNFR-07). Each service logs the operation name, the account and the result with the existing correlation ID (PNFR-10).

All routes are under `/api/v1`. Times go out as UTC instants. The UI shows them in the organisation's time zone (PNFR-06).

| Area | Routes (summary) | Operations (hybrid 12) | Permission |
|---|---|---|---|
| Organisation | `organisation`, `teams`, `pods`, `desks` (list, create, update, activate/deactivate) | CreateOrganisation, CreateTeam, CreatePod, CreateDesk | `Organisation.Manage`, `Desk.Read` |
| Coverage requirements | `desks/{id}/coverage-requirements` (list, add, end) | SetDeskCoverageRequirement, EndDeskCoverageRequirement | `Configuration.Manage` |
| Qualifications | `qualifications`, `desks/{id}/qualification-requirements`, `workers/{id}/qualifications` | AssignWorkerQualification | `Configuration.Manage`, `Worker.Manage` |
| Workers | `workers` (list, create, update), `workers/{id}/memberships` (add, `transfer`), `workers/{id}/team-history` | CreateWorker, AssignWorkerToTeam, GetWorkerTeamHistory | `Worker.Manage`, `Worker.Read` |
| Shifts and arrangements | `shift-definitions`, `work-arrangements`, `workers/{id}/work-arrangements`, `workers/{id}/expected-shifts?from&to`, `teams/{id}/expected-shifts?from&to` | CreateShiftDefinition, CreateWorkArrangement, AssignWorkArrangement, GetExpectedShift, GetWorkerRoster | `Configuration.Manage`, `Worker.Read` |
| Absences | `absence-types`, `absences` (list, create, update, cancel), `absences/{id}/affected-assignments` | CreateAbsenceBlock, GetAssignmentsAffectedByAbsence | `Configuration.Manage`, `Absence.Manage` |
| Shift plans | `shift-plans` (list, create), `shift-plans/{id}` (read), `/instances` (add, remove, `suggested`), `/assignments` (add, update, remove), `/eligible-workers?desk&instance&from&to`, `/validation`, `/coverage`, `/publish`, `/revise`, `/cancel` | CreateShiftPlan … ReviseShiftPlan | `ShiftPlan.*` |
| Planner board | `shift-plans/{id}/board`: one read model with desks (rows), instances (columns), assignments as segments, other teams' published assignments, coverage per cell, unavailability, affected assignments | read model over the above | `ShiftPlan.Read` |
| Published views | `published-plan?team&date&shift` (briefing), `me/roster?from&to`, `me/team-plan?from&to` | GetPublishedPlanView | `ShiftPlan.Read` |
| Coverage | `coverage?pods&from&to` | AssessCoverage | `Coverage.Read` |
| Access | `accounts`, `roles` (custom roles and grants), `accounts/{id}/roles`, `supervisor-assignments`, `permissions` (catalogue) | CreateRole, AssignPermissionsToRole, AssignRoleToUser, AssignSupervisorToTeam | `User.Manage`, `Role.Manage` |
| History | `audit?entity&from&to&actor`, `shift-plans/{id}/revisions` | GetHistoricalShiftPlan | `Audit.Read`, `ShiftPlan.Read` |
| Overview | `overview`: role-dependent summary (section 8.4) | read model | any |

### 6.1 Important behaviour

- **Adding an assignment** runs the hard `assignment`-scope rules on the candidate. Any hard finding rejects it with `422` and the findings. Warnings are returned with the `201` (hybrid 12, decision 1).
- **Publishing** returns `409` with a reason for: a stale predecessor; any hard finding; acknowledged gaps that do not match the current PVR-10 findings (hybrid 9.3). The UI then reloads the validation and asks again.
- **Drafts are hidden** from accounts that only have `ShiftPlan.Read` (PFR-32).
- **Revising** copies planned assignments with `copied_from_id`. Removing a copy marks it `cancelled`; removing a new assignment deletes it (hybrid 9.2).

### 6.2 Jobs

The prototype's validation, coverage and eligibility work on one team and two weeks. They run in milliseconds, so they stay **synchronous**. The prototype adds no Celery tasks. The job infrastructure stays as it is for later work (generated plans, imports). If measured validation time for a plan goes over 1 second, move `ValidationResult` for a whole plan to the `planning` queue, keyed by plan ID and plan `modified_at`.

---

## 7. Sample data

### 7.1 Two scenarios

| Scenario | Size | Purpose |
|---|---|---|
| `example-ops-centre` (**default**) | 2 teams, 2 pods, 3 desks, 8 workers, 5 accounts | The site that every use case and the tutorial use. Demos and acceptance tests follow the use-case worked examples step by step. |
| `pilbara-ops-centre` | 2 teams, 3 pods, 6 desks, 17 workers | A larger site, from [scenario.yaml](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/domain-model/prototype/examples/rio-tinto-pilbara-ops-centre/scenario.yaml), for screens that need more rows: the planner grid, coverage, worker lists. |

Both are YAML files in `backend/rosters/services/seed/scenarios/`, in the format of `scenario.yaml`. The default scenario is written from the [use cases' example organisation](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/README.md#the-example-organisation-used-in-every-use-case) and `tiny_site.py`.

All data is invented. The Pilbara worked example uses a real company name as its organisation name. The seeded copy uses a neutral name ("Pilbara Ops Centre"), because the app shows the name on every screen.

### 7.2 What the default scenario contains

It is not only configuration. It also has **plan history**, so every screen has something to show on the first start. "Today" in the use cases is Monday 14 December 2026.

| Data | Content | Shows |
|---|---|---|
| Configuration | Teams IS and YP; IS Pod and Dampier Pod; desks IS-01, IS-02, DMP-01; Day and Night shifts; qualifications OCI, ISC, ISS, DSY; work arrangements `2D-2N-4O panel` (crews A to D), `4D-4O days`, `5D-2O business week`; coverage requirements; the four standard absence types | Admin screens (MIN-01 to MIN-10) |
| Workers | Priya, Liam, Mei, Jarrah, Sofia, Tom, Hannah (IS), Kiri (YP), with memberships, qualifications (one expired: PVR-03 `expired`), work arrangements and anchor dates | Worker screens, expected shifts (MIN-09) |
| Accounts | Alex (Administrator), Sam (Supervisor of IS), Kai (Supervisor of YP), Priya (Worker, linked), Morgan (custom role "Auditor": read plans, coverage and audit) | Sign-in picker, roles (MIN-11 to MIN-13, PAT-12) |
| Past plans | IS, 7 to 20 December: revision 1 **superseded**, revision 2 **published** | History, revisions (MIN-14, PAT-14) |
| Current plans | IS, 21 December to 3 January: **published**, with one acknowledged gap. YP, same period: **published**. | Briefing, worker views, other teams' assignments (MAJ-10, MAJ-11) |
| Late absence | Mei, Sick Leave, on a night in the current IS plan: an **affected assignment** that is not yet fixed | Affected assignments on the supervisor overview (PFR-27) |
| Next plan | IS, 4 to 17 January: a **draft**, partly filled, with one warning (an off-day assignment) and some gaps | Planner (MAJ-01 to MAJ-06) |
| Absences | Annual leave for Sofia (planned) inside the next plan | Absence conflicts (PAT-05) |
| Audit | One entry for every seeded change, so the audit screen is not empty | MIN-14 |

The seed leaves out the records that a use case creates in its worked example, so that the demo can play the use case from the start. For example, it does not create the "Roster Viewer" role (MIN-12) or Liam's sick call on 5 January (MAJ-08). Morgan's "Auditor" role is a different custom role.

### 7.3 How the seed runs

- `python -m rosters.seed --scenario example-ops-centre [--reset] [--shift-to-today]`.
- It writes through the **services**, not with raw SQL. So the seed runs the same rules and writes the same audit entries as a user. It acts as a seed account `system-seed` (display name "Sample data").
- It is idempotent. Every record has a business key in the YAML (code, employee number, username). A second run changes nothing.
- `--shift-to-today` moves every date by the same number of whole weeks, so that "today" in the data is the current week. Whole weeks keep the weekdays and the crew pattern the same.
- `compose.override.yaml` (development only) adds a one-off `seed` service that runs after `migrate`. Production compose has no seed.
- Integration tests and the acceptance tests (section 9) load the same scenario.

---

## 8. User interface

### 8.1 Visual theme

One theme for every screen. It is defined once, as design tokens in `src/index.css`, and screens use only the tokens. No screen sets its own colours.

| Element | Decision |
|---|---|
| Brand colour | A deep teal primary (`oklch(0.45 0.09 200)`, lighter in dark mode), for actions, the active menu item and focus rings. Neutral slate greys for surfaces. Control rooms often run dark, so dark mode is a full theme, not an afterthought. |
| Type | Inter (variable) for text. Tabular numbers (`font-variant-numeric: tabular-nums`) for all times and dates, so that columns line up. Sizes: page title 24px, section title 16px semibold, body 14px, table and grid text 13px. |
| Density | Admin tables and the planner grid are compact (32px rows). Worker and briefing views are spacious and large, for phones and wall screens. |
| Shape | 10px radius on cards and dialogs, 6px on badges and grid cells. Thin borders, no heavy shadows. |
| Status vocabulary | One `StatusBadge` for all states. Every state has an **icon and a label**, and colour is extra (PFR-37). |

Status tokens (each has a light and a dark value):

| Group | States |
|---|---|
| Coverage | `covered` (check), `partially_covered` (half circle), `uncovered` (alert), `not_required` (dash) |
| Findings | `hard` (blocking: octagon), `warning` (triangle) |
| Plans | `draft` (pencil), `published` (badge check), `superseded` (history), `cancelled` (cross) |
| People | `on_shift`, `off_day`, `no_arrangement` (distinct from Off: principle 6), `unavailable` (no type shown), `affected` (an assignment hit by an absence) |
| Records | `active`, `inactive`, `ended` |

Shifts have their own small colour key: Day (amber), Night (indigo), Off (grey). It is used in cycle editors, rosters and grid headers, always with the shift code as text.

### 8.2 Shared components

Build these first (phase 0). Every screen uses them, so that all screens look the same.

| Component | Use |
|---|---|
| `PageHeader` | Title, one-line description, primary action, secondary actions. Every page. |
| `StatusBadge` (extended) | All states in 8.1. |
| `DataTable` | Sort, filter, search, empty state and row actions. All admin lists. |
| `EntitySheet` | A side panel to view and edit one record, with tabs (for example worker: details, teams, qualifications, work arrangements, expected shifts). |
| `FormDialog` | Create and edit forms, with server errors shown at the field. |
| `DateRangeField` | Start and an **included** end date, with "no end" (PFR-34). Explains "ends on" in words. |
| `EffectiveDatedList` | A timeline of date-ranged records (memberships, qualifications, requirements) with "end" and "add next" actions. Never edits in place (principle 4). |
| `CycleEditor` / `CycleStrip` | Edit and show a work-arrangement cycle as coloured day chips (D D N N O O O O). |
| `ShiftChip` | A shift code with its colour and times. |
| `FindingList` | Validation findings grouped by rule, with severity, message and a link to the cell. |
| `WorkerCard` | Name, initials avatar, team, and an availability icon. |
| `StatCard` | A number, a label and a link. Overview pages. |
| `EmptyState`, `ErrorState`, loading skeletons | Every list and page. |

Add these shadcn primitives with `npx shadcn@latest add`: `dialog`, `select`, `tabs`, `popover`, `calendar`, `command`, `checkbox`, `textarea`, `alert`, `alert-dialog`, `toggle-group`, `hover-card`, `progress`.

Add two libraries:

- **TanStack Query** for server data: caching, reloading after a change, and loading and error states in one way everywhere.
- **openapi-typescript**: generates `src/api/schema.d.ts` from `/api/openapi.json`, as the architecture asks (section 5.2). `npm run api:types` regenerates it. CI fails if it is out of date.

### 8.3 Screens and navigation

The registry in `features/registry.ts` is replaced. Each entry names the **permission** that shows it in the menu (not a role), because custom roles exist.

| Menu group | Screen | Path | Shown with | Use cases |
|---|---|---|---|---|
| — | Overview | `/` | everyone | |
| **Planning** | Shift plans | `/plans` | `ShiftPlan.Read` | MAJ-01, MIN-14 |
| | Planner | `/plans/:id` | `ShiftPlan.Read` (edit with `ShiftPlan.Update`) | MAJ-02 to MAJ-06, MAJ-09 |
| | Coverage | `/coverage` | `Coverage.Read` | MAJ-05 |
| | Absences | `/absences` | `Absence.Manage` | MAJ-07, MAJ-08 |
| | Briefing | `/briefing` | `ShiftPlan.Read` | MAJ-10 |
| | Expected shifts | `/expected-shifts` | `Worker.Read` | MIN-09 |
| **My work** | My roster | `/me/roster` | linked worker | MAJ-11 |
| | Team plan | `/me/team-plan` | linked worker | MAJ-11 |
| **Administration** | Organisation | `/admin/organisation` | `Organisation.Manage` | MIN-01 |
| | Pods and desks | `/admin/desks` | `Desk.Manage` | MIN-01, MIN-02, MIN-03 |
| | Workers | `/admin/workers` | `Worker.Manage` | MIN-04, MIN-05, MIN-08 |
| | Qualifications | `/admin/qualifications` | `Configuration.Manage` | MIN-03 |
| | Shifts and work arrangements | `/admin/shifts` | `Configuration.Manage` | MIN-06, MIN-07 |
| | Absence types | `/admin/absence-types` | `Configuration.Manage` | MIN-10 |
| | Users and roles | `/admin/access` | `User.Manage`, `Role.Manage` | MIN-11, MIN-12, MIN-13 |
| | Audit log | `/audit` | `Audit.Read` | MIN-14 |

The original-RFP screens (Rule Library, Competency, Disruptions, Integrations, and so on) leave the menu. Keep their entries in a separate `futureAreas` list, not shown, so the work is not lost.

### 8.4 Key screens

**Overview (one page, content by permission).**

- Administrator: setup health from the server, for example desks with no coverage requirement, workers with no work arrangement on a future date, qualifications that expire in the next 30 days, accounts with no role. Each is a `StatCard` that links to the fix.
- Supervisor: for each supervised team, the current and next plan with status, the number of gaps and warnings in the next 14 days, and **assignments affected by absences** that need a revision (MAJ-08).
- Worker: the next three shifts (from published assignments), today's expected shift, and a link to the team plan.

**Planner** (PFR-37, PFR-38, PFR-39). The main supervisor screen.

- Header: team, pods, period, revision, `StatusBadge`, and actions **Validate**, **Publish**, **Revise** (on a published plan), **Cancel draft**.
- Grid: desks as rows, grouped by pod. Shift instances as columns, grouped by date, with Day and Night under each date. Weekends are shaded. The header row and desk column stay fixed while the grid scrolls.
- Cell: the coverage badge; the assignment segments as bars drawn to scale inside the shift (a rotation 06:00 to 12:00 and 12:00 to 18:00 shows two bars); other teams' published assignments in a hatched, read-only style; an absence-affected assignment with the `affected` icon; a cell with no requirement shows `not_required` and is muted.
- Click a cell to open the **assign panel** (a sheet). It shows `Eligibility` for every member of the team, eligible first, with columns for qualification, expected shift, absence, conflicts and the overall result (PFR-38). Choose a worker, change the times for a partial shift, and save. A rejected assignment shows the hard findings in the panel.
- Side panel **Findings**: `FindingList` from the last validation. Click a finding to highlight its cell. Hard findings are counted on the Publish button.
- **Publish dialog**: shows the PVR-10 gaps. Each gap needs a tick, and a reason is required when there are gaps. A `409` reloads the findings and explains what changed.
- **Instances**: "Add suggested instances" uses the server's suggestion (PFR-18). Instances can be added or removed one by one.

**Briefing** (PFR-40). Choose a date, a shift and pods. A large, high-contrast read-only board: each desk, the assigned workers with times, uncovered desks clearly marked, the revision number and publication time. An unavailable worker shows only "Unavailable". A full-screen button for a wall screen.

**My roster** (MAJ-11). Mobile first. A list of dates, or a two-week calendar on wide screens. Each day shows the expected shift (`ShiftChip`, or Off, or "No work arrangement") and the published assignment (desk and times), side by side. When they differ (called in on a day off), both are shown (MAJ-11 7f). When no plan is published yet, a note says so (7b).

**Workers** (admin). A `DataTable` of workers, and an `EntitySheet` with tabs: details; team history with **Transfer** (one transaction, MIN-05); qualifications as an `EffectiveDatedList`; work arrangements with the anchor date and a 28-day preview of expected shifts, so the administrator can check the crew before saving (MIN-08).

**Shifts and work arrangements** (admin). Shift definitions in a table; times are locked after first use (decision 7). Work arrangements with the `CycleEditor`; a frozen arrangement shows a lock and offers "Copy as new arrangement".

**Audit log**. A filtered table (date, actor, entity, operation) with a before and after view of the values. A plan's history page shows its revisions as a timeline, with publication records and acknowledged gaps.

### 8.5 Rules for the frontend

- The UI never calculates coverage, eligibility, expected shifts or permissions. It shows what the API returns (architecture principle 2).
- Times come from the API in UTC. One helper formats them in the organisation's time zone from `/me`. Nights show their end on the next day ("18:00 – 06:00 +1").
- Each feature lives in `features/<name>/` with `index.tsx`, is registered, and is mapped in `App.tsx`.
- Responsive: admin and planner screens for desktop and tablet; worker and briefing views also for phones.
- Accessible: keyboard use for the grid and dialogs, visible focus, labels on every control, and no state by colour alone.

---

## 9. Testing

| Level | What | Where |
|---|---|---|
| Domain unit tests | Each PVR rule (pass, fail, edge cases: touching intervals, nights over the period end, dates before the anchor). `expected_shift`, `assess_coverage`, `eligibility`, `affected_assignments`, `check_permission`. The tutorial examples, turned into tests. | `tests/unit/domain/` |
| Persistence tests | Range conversion (included end date), each exclusion constraint, RLS on every table, append-only audit. | `tests/integration/` (DB) |
| Service tests | Every hybrid 12 operation: transaction, permission and scope, audit entry. Stale publication. Gap acknowledgement mismatch. | `tests/integration/services/` (DB) |
| API tests | Status codes, schemas, and **negative access tests**: worker reading another team's plan or a draft; read-only role trying to publish; any shared view containing absence details. | `tests/api/` |
| Acceptance tests | `PAT-01` to `PAT-14`, one test each, run on the seeded default scenario through the API, following the use cases' worked examples. | `tests/acceptance/` (DB) |
| UI checks | `npm run lint`, `npm run build`, and a Playwright smoke test for three journeys: Alex adds a desk requirement; Sam assigns, validates and publishes; Priya sees her roster. | `frontend/e2e/` |

CI runs all of these. The DB-backed levels start `db` and `redis` in the job.

---

## 10. Phases

Each phase ends with something that a person can use and test. Later phases depend on earlier ones. Sizes are rough: S is up to 3 days, M up to 1 week, L up to 2 weeks, for one engineer.

### Phase 0: foundations (M)

- Theme tokens, Inter, dark mode, shared components (8.2), new registry and menu by permission.
- TanStack Query and generated API types.
- Development sign-in with the account picker (5.2), on a temporary in-memory account list until phase 2.
- Migration helper for RLS, and the "every table has a policy" test.

**Done when:** a developer can switch between three dummy users and see a different menu, in light and dark mode, with the new theme.

### Phase 1: domain (M)

- Port `simulate.py` into `rosters/domain` (3.1, 3.2). `Interval.minus`, `DateRange`.
- Unit tests for every rule and derived concept, including the tutorial scenarios.

**Done when:** all domain tests pass with no database, and PAT-03, PAT-04, PAT-05, PAT-07, PAT-08 and PAT-09 pass as pure unit tests.

### Phase 2: database, access and sample data (L)

- Migrations 0002 to 0006, range types, repositories.
- Access service: accounts, roles, grants, scopes, `require_permission`, `/me` with permissions. Sign-in uses real accounts.
- Seed loader and both scenarios (section 7), first with configuration, workers and accounts only.

**Done when:** `docker compose up --build` starts with seeded data, and the five sample accounts can sign in.

### Phase 3: administrator (L)

- Services, API and screens for MIN-01 to MIN-13: organisation, pods and desks, coverage requirements, qualifications, workers and transfers, shift definitions, work arrangements, worker arrangements with the expected-shift preview, absence types, accounts, custom roles, supervisor allocation.
- Overview for administrators.

**Done when:** PAT-01, PAT-02, PAT-11 and PAT-12 pass, and Alex can set up a new desk with requirements from the UI.

### Phase 4: supervisor planning (L)

- Plan services: create, instances and suggestions, assignments, eligibility, validation, coverage, publication, revision, cancel.
- Board read model and the planner screen (8.4), assign panel, findings panel, publish dialog. Shift plans list. Coverage screen. Expected shifts lookup.
- Seed: past, current and next plans.

**Done when:** PAT-06, PAT-07, PAT-08 and PAT-09 pass through the API, and Sam can plan, validate and publish 4 to 17 January in the UI.

### Phase 5: absences and revisions (M)

- Absence services and screen (create, change, cancel), affected assignments, privacy schemas.
- Overview for supervisors with affected assignments. Revise flow from an affected assignment.
- Seed: absences and Mei's sick call in the current plan.

**Done when:** PAT-05 and PAT-10 pass, and the MAJ-08 worked example can be played in the UI from start to end.

### Phase 6: workers and briefing (M)

- My roster, Team plan, Briefing, worker overview. Mobile layouts. Full-screen briefing.

**Done when:** PAT-13 passes, including the negative tests in 5.3.

### Phase 7: history, audit and finish (M)

- Audit log screen, plan revision timeline, historical plan view.
- Acceptance suite complete, Playwright smoke tests, documentation (`docs/development-setup.md`, CLAUDE.md, a short demo script that follows the use cases).
- Measure validation time on the Pilbara scenario (6.2).

**Done when:** PAT-14 passes, all 14 acceptance tests pass in CI, and the demo script runs without problems on a fresh `docker compose up`.

```mermaid
gantt
    dateFormat YYYY-MM-DD
    axisFormat %d %b
    section Base
    0 Foundations          :p0, 2026-11-30, 5d
    1 Domain               :p1, 2026-11-30, 5d
    2 Database, access, seed :p2, after p1, 8d
    section Features
    3 Administrator        :p3, after p2, 8d
    4 Supervisor planning  :p4, after p2, 10d
    5 Absences, revisions  :p5, after p4, 5d
    6 Workers, briefing    :p6, after p4, 5d
    7 History and finish   :p7, after p5, 5d
```

Phases 0 and 1 can run at the same time (frontend and backend). Phases 3 and 4 can run at the same time after phase 2, if there are two engineers. The dates are an example for two engineers, not a commitment.

---

## 11. Traceability

| Requirements | Phase | Main parts |
|---|---|---|
| PFR-01 to PFR-11 | 3 | Organisation and workforce services; admin screens |
| PFR-12 to PFR-16 | 1, 3 | `domain/shifts`; shifts and arrangements screens |
| PFR-17 to PFR-22, PVR-01 to PVR-10 | 1, 4 | `domain/planning`; plan services; planner |
| PFR-23 | 1, 4 | `domain/coverage`; coverage screen and grid |
| PFR-24 to PFR-27 | 1, 5 | `domain/availability`; absences; affected assignments |
| PFR-28 to PFR-33, PNFR-05 | 2, 3 | Access service; sign-in; users and roles screen |
| PFR-34, PFR-35, PNFR-03, PNFR-08 | 2 | Range types; exclusion constraints; history reads |
| PFR-36 | 2 to 7 | Audit in every service; audit screen |
| PFR-37 to PFR-39 | 4 | Planner, assign panel, findings |
| PFR-40 | 6 | Briefing, team plan |
| PFR-41, PNFR-09 | 1, 4 | One rule set, used by add, eligibility, validation and publication |
| PNFR-01 | all | Domain without frameworks; generated API types |
| PNFR-02, PNFR-04 | 2 | Foreign keys; one transaction per operation |
| PNFR-06 | 1, 8.5 | UTC storage; organisation time zone at the edges |
| PNFR-07 | 1 | `Finding.message` |
| PNFR-10 | 2 | Operation logs with correlation IDs |

---

## 12. Decisions in this plan

These choices are not made in the source documents. Please confirm them, or change them, before phase 2 starts.

| # | Decision | Reason |
|---|---|---|
| 1 | Port `simulate.py` into `rosters/domain` instead of designing the domain again. | It already implements the whole model and is checked by the tutorial and the Pilbara run. |
| 2 | Replace the original-RFP `Role` enum and screens with the prototype permission model and screens. Keep the original screens in a hidden list. | Custom roles (PFR-33) need permissions as data. The original screens are out of the prototype's scope. |
| 3 | Extend dev sign-in with an account picker and a signed cookie. No OIDC. | Three kinds of user must be shown. D-06 is still open. |
| 4 | Validation, coverage and eligibility are synchronous. No new jobs. | The prototype's data is small (6.2). Measure in phase 7. |
| 5 | The seed writes through the services and writes audit entries, as a "Sample data" account. | The sample data then obeys every rule, and the audit screen is realistic. |
| 6 | ~~Default sample data is the use cases' Example Ops Centre.~~ Changed on 27 November 2026: the only sample data is the RioTinto data set, at the client's request. The larger Pilbara scenario is optional and uses a neutral organisation name. | Originally: the use cases become demo scripts, and a real company name should not appear in the product. The client asked for its own control room structure instead. |
| 7 | Add TanStack Query, openapi-typescript and Playwright to the frontend. | One way to load data and show loading and errors; typed API (architecture 5.2); end-to-end checks of the three roles. |
| 8 | Teal brand colour, Inter, compact admin density, dark mode as a full theme. | One look for all screens. Easy to change later, because screens use only tokens. |
