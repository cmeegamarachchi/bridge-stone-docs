# Rosters tutorials (version 4)

These tutorials teach you to use **Rosters**, the workforce planning application. Each tutorial explains one idea, and then you try it in the running application with the sample data.

They describe version 4 of Rosters: departments, teams, places and **allocation codes**. This version was built from the [version 4 requirements](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md). The older tutorials in [`../prototype/`](../prototype/README.md) describe the first prototype (desks, pods and shift plans). That prototype no longer exists.

**With screenshots:** [`html/index.html`](html/index.html) is the same tutorials as one page, with a screenshot beside each step. Download the repository and open the file in a browser. It is built by [`tools/tutorial-html/`](../../tools/tutorial-html/README.md).

## Two sets: major and minor

The tutorials are in two sets.

| Set | What it covers | Who it is for |
|---|---|---|
| **[Major](major/)** | The daily work with rosters: read the roster grid, give codes, record cover, run the checks, publish, and read your own roster. | Supervisors, superintendents and workers. Everyone who uses a roster. |
| **[Minor](minor/)** | The setup that the daily work depends on: the organisation and its calendar, shifts and rotations, qualifications, departments, teams, places, codes, people, accounts and roles, and the audit log. | Administrators, and anyone who must understand why the roster looks the way it does. |

Start with the two introductions. Then follow the set you need. The minor set does not depend on the major set, but tutorial 01 of the major set (reading the grid) helps with both.

## Introductions

| # | Tutorial | Time |
|---|---|---|
| 00 | [Getting started](00-getting-started.md): start the application, sign in, change person, reset the data | 15 min |
| 01 | [The big picture](01-the-big-picture.md): departments, teams, places, codes, rotations, the grid, checks and publication | 20 min |

## Major set: the daily work with rosters

| # | Tutorial | Sign in as | Time |
|---|---|---|---|
| M1 | [Read the roster grid](major/01-read-the-roster-grid.md) | Iris Hurst (supervisor) | 20 min |
| M2 | [Give codes](major/02-give-codes.md) | Iris Hurst | 25 min |
| M3 | [Notes, planned hours and day notes](major/03-notes-hours-and-day-notes.md) | Iris Hurst | 15 min |
| M4 | [Cover: extra shifts and swaps](major/04-cover-extra-shifts-and-swaps.md) | Iris Hurst, then Blair Upton | 20 min |
| M5 | [The checks](major/05-the-checks.md) | Iris Hurst | 20 min |
| M6 | [Publish and versions](major/06-publish-and-versions.md) | Iris Hurst, then Rowan Orme | 25 min |
| M7 | [The superintendent's view](major/07-the-superintendent.md) | Blair Upton (superintendent) | 15 min |
| M8 | [My roster: the worker's view](major/08-my-roster.md) | Ash Ives (worker) | 10 min |

## Minor set: setup and administration

The minor set follows one story: the administrator sets up a new department, **Port Control**, from nothing, while reading how the sample departments are set up.

| # | Tutorial | Sign in as | Time |
|---|---|---|---|
| N1 | [The organisation and its calendar](minor/01-organisation-and-calendar.md) | Site Administrator | 10 min |
| N2 | [Shifts](minor/02-shifts.md) | Site Administrator | 10 min |
| N3 | [Work arrangements and rotations](minor/03-work-arrangements-and-rotations.md) | Site Administrator | 20 min |
| N4 | [Qualifications](minor/04-qualifications.md) | Site Administrator | 15 min |
| N5 | [Departments and their settings](minor/05-departments-and-settings.md) | Site Administrator | 15 min |
| N6 | [Teams, supervisors and the superintendent](minor/06-teams-and-appointments.md) | Site Administrator | 15 min |
| N7 | [Places and needs](minor/07-places-and-needs.md) | Site Administrator | 20 min |
| N8 | [Allocation codes](minor/08-allocation-codes.md) | Site Administrator | 25 min |
| N9 | [People](minor/09-people.md) | Site Administrator | 20 min |
| N10 | [Accounts and roles](minor/10-accounts-and-roles.md) | Site Administrator, then Robin Tester | 20 min |
| N11 | [The audit log](minor/11-audit-log.md) | Site Administrator | 10 min |

## Appendices

| | Appendix |
|---|---|
| A1 | [Sample data at a glance](A1-sample-data-at-a-glance.md): departments, teams, people, accounts, places, codes and dates |
| A2 | [Glossary](A2-glossary.md): every special word, in one place |
| A3 | [The checks](A3-the-checks.md): CHK-01 to CHK-14, what each finds, and whether it blocks publication |

## Reading paths

| You are | Read |
|---|---|
| A **supervisor** | 00, 01, then M1 to M6. M7 shows what your superintendent sees. |
| A **superintendent** | 00, 01, M1 to M7. |
| A **worker** | 00, M8. M1 explains the grid if your role lets you open it. |
| An **administrator** | 00, 01, M1, then N1 to N11. |
| A **tester** or **business analyst** | Everything, in order. Appendix A3 lists the checks to test. |
| An **engineer** new to the project | 00, 01, M1, M2, M5, M6, N8, N10. Then the [domain model](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/domain-model/v4/model.md). |

## How the tutorials are written

- Each tutorial starts with a table: who to sign in as, how long it takes, the requirements it shows, what to read first, and whether it changes the data.
- **The idea** explains the concept. **Try it** has numbered steps. Words in **bold** are labels on the screen: buttons, fields and headings.
- **What just happened** and **Remember** repeat the main points. **When something goes wrong** lists the messages you may see.
- Requirement IDs (`REQ-62`), check IDs (`CHK-02`) and model decisions (`M-6`) refer to the [requirements](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md) and the [domain model](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/domain-model/v4/model.md) in the roster-manager project.

## The dates in the tutorials

The tutorials use the **dates in the client's workbooks**:

- Everything up to **Sunday 27 December 2026** is **published** history.
- From **Monday 28 December 2026** to the end of 2027, the roster is a **draft**.
- Most tutorials work in **January 2027**, in the draft.

When Rosters loads the sample data, it **moves every date by whole weeks**, so that the sample stays current. Monday 14 December 2026 in the workbooks becomes the Monday of the week in which you load the data. A Monday stays a Monday, and the roster is the same, only later. Public holidays move too, and keep their names. If you load the data in the week of 14 December 2026, nothing moves.

To see how far the dates moved, sign in as **Site Administrator**, open **Audit log** and choose **Sample data**. The entry **Sample Data Loaded** says, for example, "Dates moved forward by 14 days (2 weeks)". Then do one of these:

- **Add that many days** to every date in the tutorials. For example, with 14 days, 15 January 2027 becomes 29 January 2027.
- **Load the workbooks' own dates**, so that the tutorials match exactly. This deletes your data and loads it again:
  ```bash
  docker compose down -v
  docker compose up --build -d --scale seed=0
  docker compose run --rm seed python -m rosters.seed --no-shift
  ```

The application uses your computer's real date as **today**. The tutorials were written on **Saturday 19 December 2026**, so a few things, for example the **Today** button and the dates that a new record starts **from**, depend on when you follow them. Each tutorial says how to get to the right dates.

Some tutorials change the data. To start again with clean data, see [Getting started](00-getting-started.md), section 5.
