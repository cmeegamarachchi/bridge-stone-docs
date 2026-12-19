# Rosters prototype: tutorials

> **Out of date.** These tutorials describe the first prototype, which no longer exists. For the current version of Rosters, see the [version 4 tutorials](../v4/README.md).

These tutorials teach you how to use the Rosters prototype. You use the real application and the real sample data. Each tutorial explains one idea, and then you try it on the screen.

The tutorials are for anyone who must learn the application: client staff, testers, business analysts and engineers. You do not need to know how the system is built. The English is simple on purpose. Sentences are short, and every special word is explained the first time it is used. The [glossary](A2-glossary.md) has all of the words in one place.

## How the tutorials are organised

The tutorials follow the order in which a real site is built and used. First, you learn **where** work happens. Then you learn **when** it happens, **what** each desk needs, and **who** does it. After that, you learn **who may do what** in the system. Only then do you plan, publish and run the shifts.

```mermaid
flowchart LR
    S["Part 1<br/>The site<br/>(where)"] --> T["Part 2<br/>Time<br/>(when)"]
    T --> D["Part 3<br/>What each desk needs"]
    D --> P["Part 4<br/>The people<br/>(who)"]
    P --> A["Part 5<br/>Access<br/>(who may do what)"]
    A --> PL["Part 6<br/>Planning"]
    PL --> R["Part 7<br/>Running the shifts"]
    R --> W["Part 8<br/>The worker's view"]
    W --> O["Part 9<br/>Oversight and history"]
```

Parts 1 to 5 are mostly the work of the **administrator**. Parts 6 and 7 are the work of the **supervisor**. Part 8 is for **workers**. Part 9 is for anyone who checks the work afterwards, for example an **auditor**.

## All tutorials

| # | Tutorial | Main role | Use cases | Acceptance tests |
|---|---|---|---|---|
| | **Start here** | | | |
| 00 | [Getting started](00-getting-started.md) | Everyone | | |
| 01 | [The big picture](01-the-big-picture.md) | Everyone | | |
| | **Part 1. The site (where)** | | | |
| 10 | [Organisation, teams, pods and desks](10-organisation-teams-pods-and-desks.md) | Administrator | MIN-01 | PAT-01 |
| | **Part 2. Time (when)** | | | |
| 20 | [Shift definitions](20-shift-definitions.md) | Administrator | MIN-06 | PAT-01 |
| 21 | [Work arrangements and crews](21-work-arrangements-and-crews.md) | Administrator | MIN-07, MIN-08 | PAT-04 |
| 22 | [Expected shifts](22-expected-shifts.md) | Administrator, supervisor | MIN-09 | PAT-04 |
| | **Part 3. What each desk needs** | | | |
| 30 | [Qualifications](30-qualifications.md) | Administrator | MIN-03 | PAT-03 |
| 31 | [Coverage requirements](31-coverage-requirements.md) | Administrator | MIN-02 | PAT-01, PAT-08 |
| | **Part 4. The people (who)** | | | |
| 40 | [Workers and team membership](40-workers-and-team-membership.md) | Administrator | MIN-04, MIN-05 | PAT-02 |
| 41 | [A worker's qualifications and roster](41-worker-qualifications-and-roster.md) | Administrator | MIN-04, MIN-08 | PAT-03, PAT-04 |
| | **Part 5. Access (who may do what)** | | | |
| 50 | [Accounts and roles](50-accounts-and-roles.md) | Administrator | MIN-11, MIN-12 | PAT-12, PAT-13 |
| 51 | [Supervisors and their teams](51-supervisors-and-their-teams.md) | Administrator, supervisor | MIN-13 | PAT-11 |
| | **Part 6. Planning** | | | |
| 60 | [Create a shift plan](60-create-a-shift-plan.md) | Supervisor | MAJ-01 | PAT-06 |
| 61 | [Assign workers to desks](61-assign-workers-to-desks.md) | Supervisor | MAJ-02 | PAT-03, PAT-04, PAT-07 |
| 62 | [Rotate workers within a shift](62-rotate-workers-within-a-shift.md) | Supervisor | MAJ-03 | PAT-09 |
| 63 | [Validate the plan and check coverage](63-validate-and-check-coverage.md) | Supervisor | MAJ-04, MAJ-05 | PAT-07, PAT-08 |
| 64 | [Publish a plan](64-publish-a-plan.md) | Supervisor | MAJ-06 | PAT-06, PAT-08 |
| | **Part 7. Running the shifts** | | | |
| 70 | [Record absences](70-record-absences.md) | Supervisor, administrator | MAJ-07, MIN-10 | PAT-05 |
| 71 | [A late absence and a new revision](71-late-absence-and-revision.md) | Supervisor | MAJ-08, MAJ-09 | PAT-10 |
| 72 | [The pre-start briefing](72-the-pre-start-briefing.md) | Supervisor, shift leader | MAJ-10 | PAT-13 |
| | **Part 8. The worker's view** | | | |
| 80 | [My roster and my team's plan](80-my-roster-and-team-plan.md) | Worker | MAJ-11 | PAT-13 |
| | **Part 9. Oversight and history** | | | |
| 90 | [Read-only roles](90-read-only-roles.md) | Auditor | MIN-12 | PAT-12 |
| 91 | [History and the audit log](91-history-and-the-audit-log.md) | Administrator, auditor | MIN-14 | PAT-14 |
| | **Appendices** | | | |
| A1 | [The sample data at a glance](A1-sample-data-at-a-glance.md) | Everyone | | |
| A2 | [Glossary](A2-glossary.md) | Everyone | | |
| A3 | [The ten planning rules](A3-the-ten-planning-rules.md) | Supervisor | | PVR-01 to PVR-10 |
| A4 | [Acceptance tests and where to see them](A4-acceptance-tests.md) | Testers | | PAT-01 to PAT-14 |

## Reading paths

You do not need to read every tutorial. Choose the path for your role. Always read **00** and **01** first.

| If you are... | Read these tutorials, in this order |
|---|---|
| An **administrator** (you set up the site) | 00, 01, 10, 20, 21, 22, 30, 31, 40, 41, 50, 51, 70 (section 2), 91 |
| A **supervisor** (you plan your teams' shifts) | 00, 01, 22, 51 (the idea, and steps 3 to 5), 60, 61, 62, 63, 64, 70, 71, 72 |
| A **worker** (you read your own roster) | 00, 01 (sections 1 to 3), 80 |
| An **auditor** or a manager who only reads | 00, 01, 90, 91 |
| A **tester** who checks the acceptance tests | All, in order. Then use [A4](A4-acceptance-tests.md). |

If you only have one hour, do this short tour: 00, 01, 60, 61, 64, 71 and 80. It shows the main loop of the system: plan, publish, react to an absence, publish again, and see the result as a worker.

## The sample data and the story

All tutorials use the same sample data. The application loads it when it starts. It describes an invented iron ore control room called **RioTinto**, in Perth, Western Australia. The control room runs 24 hours a day, 7 days a week. It has 24 workers in 5 teams, 12 desks in 5 pods, and 6 user accounts. All people and data are invented.

The story happens around one date: **today is Monday 14 December 2026**. Some plans are in the past, one is current, one is in the future, and one is still a draft. The [sample data at a glance](A1-sample-data-at-a-glance.md) has the people, desks, crews and plans on one page. Keep it open while you work.

> **Important: your dates are different.** When the application loads the sample data, it moves every date by whole weeks, so that "today" in the data is the Monday of the **current** week. The tutorials always use the dates of the sample data document (today = Monday 14 December 2026). To translate a tutorial date into your date, add the same number of weeks to it. The weekdays, the crews and the patterns stay the same. [Getting started](00-getting-started.md), section 4, explains this with an example.

## How each tutorial is written

Every tutorial has the same parts:

| Part | What it gives you |
|---|---|
| **Summary table** | Who to sign in as, how long it takes, and which use cases and acceptance tests it covers. |
| **What you will learn** | The goals, in a short list. |
| **The idea** | The concept, explained without the screen. Diagrams where they help. |
| **Try it** | Numbered steps on the screen. Words in **bold** are labels that you see in the application. |
| **What just happened** | What the system did, and why. |
| **When something goes wrong** | Messages you may see, what they mean, and what to do. |
| **Remember** | The main points, in a few lines. |
| **Next** | Where to go next. |

Some tutorials change the data. The changes are small, and later tutorials expect them, or say clearly when they do not. If you want to start again with clean data, see [Getting started](00-getting-started.md), section 6.

## Other documents

These tutorials explain the application. Other documents explain the requirements and the design. They are in the [roster-manager](https://github.com/cmeegamarachchi/roster-manager) project, next to the code:

- [Use cases](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/README.md): what people do with the system, one use case per file. The tutorials refer to them as `MAJ-xx` and `MIN-xx`.
- [Prototype specification v0.2](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/rfc/Rosters_Request_for_Proposal_prototype_v0.2.md): the requirements.
- [Prototype requirements catalogue](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/prototype/_index.md): one file per requirement (`PFR-xx`, `PVR-xx`, `PAT-xx`).
- [Sample data document](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/sample-data-riotinto-control-room.md): every record of the sample data.
- [Domain model tutorial](https://github.com/cmeegamarachchi/roster-manager/tree/main/docs/domain-model/prototype/hybrid-tutorial/): for engineers. It explains the classes behind the screens.
