# A1. Sample data at a glance

The sample data comes from the client's three workbooks: **Train Control**, **Integrated Systems** and **O&M Perth**. Every name and SAP number in it is made up: the real ones never enter the project. The dates on this page are the workbooks' own. When Rosters loads the data, it moves every date by whole weeks to match today: see **The dates in the tutorials** in the [tutorials overview](README.md).

This page describes the data as it is **after a fresh load**. Tutorials that change the data (see the table at the top of each one) add to it.

## The organisation

| | |
|---|---|
| **Name** | Remote Operations Centre |
| **Time zone** | Australia/Perth. Every time on the screen is Perth time. |
| **Published** | Everything up to **Sunday 27 December 2026**. |
| **Draft** | From **Monday 28 December 2026** to the end of 2027. |

### Calendar

- **Public holidays** in 2026 and 2027, for example Christmas Day (25 Dec 2026), Boxing Day (26 Dec), Boxing Day (additional day) (28 Dec), New Year's Day (1 Jan 2027) and Australia Day (26 Jan 2027).
- **School holidays**, as information only. For example 29 December 2026 to 31 January 2027.

### Shifts

| Code | Name | Times | Planned hours |
|---|---|---|---|
| `D` | Day | 06:00 to 18:00 | 12 |
| `N` | Night | 18:00 to 06:00 (next day) | 12 |
| `B` | Business day | 08:00 to 16:00 | 8 |

### Work arrangements and rotations

| Work arrangement | Kind | Rotations that use it (external ID) | Start of the pattern |
|---|---|---|---|
| 3 days, 3 nights, 6 off | Cycle of 12 days | Team 1 (XC220-01), Team 2 (XC220-02), Team 3 (XC220-03), Team 4 (XC220-04) | 28 Dec, 31 Dec, 3 Jan, 25 Dec |
| 6 days on, 6 off | Cycle of 12 days | Days, Teams 1 + 2 (XB219-01); Days, Teams 3 + 4 (XB219-02) | 28 Dec, 3 Jan |
| 8 days on, 6 off | Cycle of 14 days | 8 on, 6 off (1) (OM-8D6X-00); 8 on, 6 off (8) (OM-8D6X-07) | 28 Dec, 4 Jan |
| Monday to Friday | Weekly | Monday to Friday (XN013-01) | Every week |

For example, Train Control **Team 1** works days on 9 to 11 January 2027 and nights on 12 to 14 January.

### Roles

The four built-in roles: **Administrator**, **Superintendent**, **Supervisor** and **Worker**. See [N10](minor/10-accounts-and-roles.md).

## The departments

| | Train Control (`TC`) | Integrated Systems (`IS`) | O&M Perth (`OM`) |
|---|---|---|---|
| **Places are called** | boards | desks | desks |
| **Grid rows grouped by** | team | team | home place |
| **Teams** | Team 1 to Team 4 | Team 1 to Team 4 | one team, O&M Perth |
| **People** | 59 | 7 | 14 |
| **Superintendent** | Blair Upton | Alex Jagger | none |
| **Supervisors** | Iris Hurst (Team 1), Winter Fry (Team 2), Rowan Orme (Team 3), Jordan Nye (Team 4) | none | Alex Abbott |
| **Fill in home-place default codes** | No | Yes | Yes |
| **Training restarts currency** | Yes | No | No |
| **Public holiday code** | `PH` | none | `PH` |
| **Equity period** | 365 days | 365 days | 365 days |
| **Least rest, most shifts in a row** | empty (CHK-12 off) | empty | empty |

### Train Control

**Places (boards).** Each board needs 1 person on the day shift and 1 on the night shift, and allows at most 1. Each needs its own qualification.

| Board | Short name | Qualification | Codes |
|---|---|---|---|
| Cape | CL | CAPE | `CL D`, `CL N` |
| Dampier | DR | DAMPIER | `DR D`, `DR N` |
| East | EP | EAST | `EP D`, `EP N` |
| Network | NW | NETWORK | `NW D`, `NW N` |
| North | NR | NORTH | `NR D`, `NR N` |
| West | WP | WEST | `WP D`, `WP N` |
| Commissioning | COM | none on the place; no need; at most 1 | `COM D`, `COM N` |
| Supervisor's desk | S | no need yet (Q23, Q61) | `S`, `AS` |

**Qualification settings.** The six board qualifications have a currency limit of 18 worked shifts and a depth minimum of 2 (amber at 2). CERT4-RNC, COMMISSIONING and OJT have no limits.

**Other codes.**

| Kind | Codes |
|---|---|
| Expected | `D`, `N`, `B` |
| Work without a place | `BA1 D`, `BA1 N`, `BA2 D`, `BA2 N`, `BA3 D`, `BA3 N` (breaks), `OTH D`, `OTH N` |
| Training | `TR CL D` … `TR WP N` (one for each board and shift), `TRG` |
| Other work | `AS`, `S`, `LD`, `MTG`, `PW`, `SEC`, `SITE`, `TD`, `WFH` |
| Leave | `AL`, `AW`, `DIL`, `OL`, `PH`, `SL` |
| Retired | `DBA`, `NBA` (legacy break assist) |

### Integrated Systems

One place, **IS desk** (`IS`): needs 1 on the day shift and 1 on the night shift. Its default codes are `IS D` and `IS N`. Other codes: `D`, `N`, `B` (expected), `CALL` (on call, night), `T` (training), `L` and `S` (leave), `X` (day off).

### O&M Perth

| Place | Short name | Need | Default codes |
|---|---|---|---|
| OC Comms Support | COMMS | 1 on day, 1 on night; at most 1 | `COMMS 8`, `COMMS D`, `COMMS N` |
| OC Testers | TEST | none | `TEST 8`, `TEST D`, `TEST N` |
| Log Analysis | LOG | none | `LOG 8`, `LOG D` |

Other codes: `D`, `N`, `B` (expected), `CALL` (on call), `UT` (training), `IO`, `O`, `OP`, `STS` (other work), `L`, `LWP`, `PH`, `PL`, `UN` (leave), `R`, `R&R`, `R&R+` (days off).

## The accounts

All accounts end in `@rosters.test`. On the development server you choose one on the sign-in page ([00](00-getting-started.md)).

| Account | Roles | Who they are | Used in |
|---|---|---|---|
| **Site Administrator** (`admin`) | Administrator | Not a worker | N1 to N11 |
| **Iris Hurst** | Supervisor, Worker | Supervisor of Train Control Team 1 | M1 to M6 |
| **Winter Fry** | Supervisor, Worker | Supervisor of Train Control Team 2 | |
| **Rowan Orme** | Supervisor, Worker | Supervisor of Train Control Team 3 | M6 |
| **Jordan Nye** | Supervisor, Worker | Supervisor of Train Control Team 4 | |
| **Blair Upton** | Superintendent, Worker | Superintendent of Train Control | M4, M7 |
| **Ash Ives** | Worker | Controller, Train Control Team 1 | M8 |
| **Peyton Tate** | Worker | Controller, Train Control Team 1 | |
| **Alex Jagger** | Superintendent, Worker | Superintendent of Integrated Systems | |
| **Kerry Abbott** | Worker | Analyst, Integrated Systems Team 1, home place IS desk | |
| **Shay Lowe** | Worker | Analyst, Integrated Systems Team 2, home place IS desk | |
| **Alex Abbott** | Supervisor, Worker | Supervisor of O&M Perth | |
| **Harper Lowe** | Worker | Tester, O&M Perth, home place OC Testers | |
| **Oakley Walsh** | Worker | Tester, O&M Perth, home place OC Testers | |

## Facts the tutorials use

| Fact | Tutorial |
|---|---|
| Train Control, 4 to 17 January 2027: four **CHK-02** findings (Frankie Nash on 4 and 5 Jan, Tristan Mercer on 8 Jan, Lane Ames on 10 Jan) | M5 |
| **West** day shift is open on 6 and 7 January (CHK-03) | M1, M5 |
| **Network** day-shift depth is 2 (amber) on 4 and 5 January | M1 |
| **Dampier** day shift is 0 of 1 on 15 January | M2 |
| Hayden Hale and Peyton Tate have `AL` on 19 to 21 December 2026. Ash Ives sees them as **Away** | M8 |

## What the tutorials add

| Added by | What |
|---|---|
| M2 to M6 | Codes, notes, cover marks and a published version in Train Control, January 2027 |
| N1 | A calendar entry, **Signalling upgrade** (information) |
| N2 | The shift **Afternoon** (`A`), retired from a date, with an expected code `A` in every department |
| N3 | The work arrangement **2 days, 2 nights, 4 off** and the rotation **Port Team 1** |
| N4 | The qualification **PORT** |
| N5 to N8 | The department **Port Control** (`PC`) with **Team 1**, the **Port desk** (`PD`) and the codes `PD D`, `PD N`, `TR PD D`, `AL` and `PH` |
| N9 | Two made-up people in Port Control Team 1: **Robin Tester** (P900001, its supervisor) and **Sky Example** (P900002) |
| N10 | Accounts for Robin Tester and **Audit Reader**, and the **Auditor** role |

To remove them, load fresh data ([00](00-getting-started.md), section 5).
