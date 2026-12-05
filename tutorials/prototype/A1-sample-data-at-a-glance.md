# A1. The sample data at a glance

This page summarises the sample data that the tutorials use. The full data is in the [sample data document](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/sample-data-riotinto-control-room.md). All people and data are invented.

All dates are the dates of the sample data, with **today = Monday 14 December 2026**. Your dates are moved by whole weeks. See [Getting started](00-getting-started.md), section 4.

## Organisation

**RioTinto**, a hypothetical iron ore operations centre in Perth. Time zone **Australia/Perth** (no daylight saving). It runs 24 hours a day, 7 days a week.

## Accounts

| Account | Role | Linked worker | Supervises |
|---|---|---|---|
| Jordan Lee | Administrator | none | (all teams, as administrator) |
| Casey Morgan | Supervisor | none | Rail Controllers, Yard Planners |
| Taylor Reid | Supervisor | none | IS Team, Health and Safety, Admin |
| Priya Nair | Worker | RT001 Priya Nair | |
| Daniel Murphy | Worker | RT006 Daniel Murphy | |
| Quinn Harper | Auditor (custom) | none | |

## Pods and desks

| Pod | Desk | Name | Needs a person on | Requires |
|---|---|---|---|---|
| Rail Control Pod | RC-01 | Pilbara North Rail Controller | Day, Night | OCI, RSW, TMS, NCA |
| | RC-02 | Pilbara South Rail Controller | Day, Night | OCI, RSW, TMS, NCA |
| | RC-03 | Rail Network Coordinator | Day | OCI, RSW, RNC |
| Port Yards Pod | YD-01 | Dampier Stockyard Planner | Day, Night | OCI, YPS, DSY |
| | YD-02 | Cape Lambert Stockyard Planner | Day | OCI, YPS, CLS |
| Systems Pod | IS-01 | Systems Controller | Day, Night | OCI, ISC |
| | IS-02 | Integration Support Analyst | Business Day | OCI, ISS |
| Safety Pod | HS-01 | Health and Safety Coordinator | Day, Night | OCI, ERP, FAD |
| | HS-02 | Fitness for Work Assessor | nothing | OCI, FIT |
| Admin Pod | AD-01 | Operations Administrator | Business Day | OCI |
| | AD-02 | Rostering and Timekeeping Officer | Business Day | OCI, RPS |
| | AD-03 | Document Controller | nothing | OCI, DOC |

## Shifts and work arrangements

| Shift | Code | Times |
|---|---|---|
| Day | D | 06:00 – 18:00 |
| Night | N | 18:00 – 06:00 next day |
| Business Day | BD | 07:30 – 16:00 |

| Work arrangement | Cycle | Anchor dates |
|---|---|---|
| 3D-3N-6O | D D D N N N O O O O O O | Crew A 30 Nov, B 3 Dec, C 6 Dec, D 9 Dec 2026 |
| 5D-2O | BD BD BD BD BD O O | Mon 30 Nov 2026 (so Monday to Friday) |

## Workers by team and crew

| Team | Crew A | Crew B | Crew C | Crew D | Business week (5D-2O) |
|---|---|---|---|---|---|
| IS Team | Priya Nair (RT001) | Liam O'Connor (RT002) | Mei Chen (RT003) | Jarrah Williams (RT004) | Hannah Schultz (RT005) |
| Rail Controllers | Daniel Murphy (RT006), Aisha Rahman (RT007) | Ben Taylor (RT008), Grace Kim (RT009) | Matteo Bianchi (RT010), Ngaire Thompson (RT011) | Callum Fraser (RT012) | |
| Yard Planners | Kiri Walker (RT013), Sanjay Patel (RT014) | Emily Watson (RT015) | Tuan Nguyen (RT016) | Olivia Brooks (RT017), from 14 Dec | |
| Health and Safety | Fatima Al-Sayed (RT018) | Josh Campbell (RT019) | Lucy Anderson (RT020) | Wiremu Parata (RT021) | |
| Admin | | | | | Rachel Green (RT022), Ahmed Hassan (RT023), Chloe Martin (RT024) |

## Who can work which desk

| Desk | Qualified workers |
|---|---|
| RC-01, RC-02 | Daniel, Aisha, Ben, Grace, Matteo, Callum. **Not** Ngaire (her NCA expired on 31 Oct 2026). |
| RC-03 | Daniel, Ben, Ngaire, Callum |
| YD-01 | Kiri, Emily, Tuan, Olivia (from 14 Dec) |
| YD-02 | Kiri, Sanjay, Emily, Olivia (from 14 Dec). **Not** Tuan (no CLS). |
| IS-01 | Priya, Liam, Mei, Hannah, and Jarrah only for shifts that end by midnight at the end of 20 Dec |
| IS-02 | Priya, Mei, Hannah |
| HS-01 | Fatima, Josh, Lucy, Wiremu (from 7 Dec), and Ben (but Ben is a Rail Controller, so he cannot be in a Health and Safety plan) |
| HS-02 | Fatima, Lucy |
| AD-01 | Everyone (OCI only) |
| AD-02 | Rachel, Ahmed |
| AD-03 | Rachel, Chloe |

## Crew calendar, 14 December 2026 to 17 January 2027

Each cell is the expected shift and the cycle day. The 5D-2O column is for Hannah and the Admin workers.

| Date | Crew A | Crew B | Crew C | Crew D | 5D-2O |
|---|---|---|---|---|---|
| Mon 14 Dec | D (3) | O (12) | O (9) | N (6) | BD |
| Tue 15 Dec | N (4) | D (1) | O (10) | O (7) | BD |
| Wed 16 Dec | N (5) | D (2) | O (11) | O (8) | BD |
| Thu 17 Dec | N (6) | D (3) | O (12) | O (9) | BD |
| Fri 18 Dec | O (7) | N (4) | D (1) | O (10) | BD |
| Sat 19 Dec | O (8) | N (5) | D (2) | O (11) | O |
| Sun 20 Dec | O (9) | N (6) | D (3) | O (12) | O |
| Mon 21 Dec | O (10) | O (7) | N (4) | D (1) | BD |
| Tue 22 Dec | O (11) | O (8) | N (5) | D (2) | BD |
| Wed 23 Dec | O (12) | O (9) | N (6) | D (3) | BD |
| Thu 24 Dec | D (1) | O (10) | O (7) | N (4) | BD |
| Fri 25 Dec | D (2) | O (11) | O (8) | N (5) | BD |
| Sat 26 Dec | D (3) | O (12) | O (9) | N (6) | O |
| Sun 27 Dec | N (4) | D (1) | O (10) | O (7) | O |
| Mon 28 Dec | N (5) | D (2) | O (11) | O (8) | BD |
| Tue 29 Dec | N (6) | D (3) | O (12) | O (9) | BD |
| Wed 30 Dec | O (7) | N (4) | D (1) | O (10) | BD |
| Thu 31 Dec | O (8) | N (5) | D (2) | O (11) | BD |
| Fri 1 Jan | O (9) | N (6) | D (3) | O (12) | BD |
| Sat 2 Jan | O (10) | O (7) | N (4) | D (1) | O |
| Sun 3 Jan | O (11) | O (8) | N (5) | D (2) | O |
| Mon 4 Jan | O (12) | O (9) | N (6) | D (3) | BD |
| Tue 5 Jan | D (1) | O (10) | O (7) | N (4) | BD |
| Wed 6 Jan | D (2) | O (11) | O (8) | N (5) | BD |
| Thu 7 Jan | D (3) | O (12) | O (9) | N (6) | BD |
| Fri 8 Jan | N (4) | D (1) | O (10) | O (7) | BD |
| Sat 9 Jan | N (5) | D (2) | O (11) | O (8) | O |
| Sun 10 Jan | N (6) | D (3) | O (12) | O (9) | O |
| Mon 11 Jan | O (7) | N (4) | D (1) | O (10) | BD |
| Tue 12 Jan | O (8) | N (5) | D (2) | O (11) | BD |
| Wed 13 Jan | O (9) | N (6) | D (3) | O (12) | BD |
| Thu 14 Jan | O (10) | O (7) | N (4) | D (1) | BD |
| Fri 15 Jan | O (11) | O (8) | N (5) | D (2) | BD |
| Sat 16 Jan | O (12) | O (9) | N (6) | D (3) | O |
| Sun 17 Jan | D (1) | O (10) | O (7) | N (4) | O |

## Plans in the sample data

| Plan | Team | Period | Status | Notes |
|---|---|---|---|---|
| PL-HS-1 | Health and Safety | 30 Nov – 13 Dec 2026 | Published, with gaps | Wiremu's first aid gap on the nights of 30 Nov to 2 Dec. **No** later Health and Safety plan exists. |
| PL-IS-1 | IS Team | 7 – 20 Dec 2026 | Revision 1 superseded, revision 2 published | Revision 2 has the rotation on Wed 16 Dec (Liam 06–12, Mei 12–18). Liam's Night on Fri 18 Dec is affected by his sick leave. |
| PL-RC-1 | Rail Controllers | 7 – 20 Dec 2026 | Published, with gaps | RC-03 is often empty. |
| PL-YP-1 | Yard Planners | 7 – 20 Dec 2026 | Published, with gaps | |
| PL-IS-2 | IS Team | 21 Dec 2026 – 3 Jan 2027 | Published, with gaps | IS-02 empty on 25 Dec. Crew D's IS-01 shifts empty after Jarrah's ISC ended. |
| PL-YP-2 | Yard Planners | 21 Dec 2026 – 3 Jan 2027 | Published, with gaps | |
| PL-IS-3 | IS Team | 4 – 17 Jan 2027 | **Draft** | First week filled. Hannah on leave on 5 and 6 Jan. Hannah called in on Sat 16 Jan. |

There is no plan for the **Admin** team, and no Rail Controllers plan after 20 December (until you make one in [tutorial 60](60-create-a-shift-plan.md)).

## Absences in the sample data

| Worker | Type | From | Until (not included) | Notes (private) |
|---|---|---|---|---|
| Liam O'Connor | Sick Leave | Fri 18 Dec 2026 12:00 | Sat 19 Dec 2026 12:00 | Phoned in sick. |
| Hannah Schultz | Annual Leave | Tue 5 Jan 2027 00:00 | Thu 7 Jan 2027 00:00 | Family wedding. |

## Records the tutorials add

| Tutorial | Adds |
|---|---|
| 10 | Team **Graduate Controllers**, pod **Training Pod**, desk **TR-01 Simulator Desk** |
| 20 | Shift **A Afternoon** 14:00 – 22:00 (inactive) |
| 21 | Work arrangement **2D-2N-4O panel** |
| 30 | Qualification **SIM**; TR-01 requires OCI and SIM |
| 31 | IS-02 needs a person on **Night**, 11 – 13 Jan 2027 |
| 40 | Worker **Noah Singh (RT025)**: Graduate Controllers 4 – 17 Jan 2027, Rail Controllers from 18 Jan 2027 |
| 41 | Noah's qualifications and 3D-3N-6O (crew D) from 4 Jan 2027; Jarrah's ISC renewal from 11 Jan 2027 |
| 50 | Role **Roster Viewer**; account **Robin Shaw** |
| 51 | Casey Morgan supervises Graduate Controllers |
| 60 to 64 | Rail Controllers plan, 21 Dec 2026 – 3 Jan 2027, published |
| 70 | Mei Chen sick leave, Tue 22 Dec 12:00 – Wed 23 Dec 12:00 |
| 71 | IS Team plan 21 Dec – 3 Jan, revision 2 (Liam replaces Mei). Optional: IS plan 7 – 20 Dec, revision 3 (Priya replaces Liam) |
