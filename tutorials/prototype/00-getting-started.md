# 00. Getting started

| | |
|---|---|
| **Sign in as** | Anyone |
| **Time** | 15 minutes |
| **Before you start** | Nothing |

## What you will learn

- How to start the application and open it in a browser.
- How to sign in as one of the sample people, and how to change to another person.
- How the screen is organised.
- How the dates in the tutorials match the dates on your screen, and how a script translates them for you.
- How to start again with clean data.

## 1. Start the application

The application runs in Docker, inside the development container. If someone has already started it for you, go to step 4.

1. Open a terminal in the folder of the [roster-manager](https://github.com/cmeegamarachchi/roster-manager) project (the application, not this documentation repository).
2. Create the settings file once:
   ```bash
   cp .env.example .env
   ```
3. Start everything:
   ```bash
   docker compose up --build -d
   ```
   This starts the database, the server and the web pages. It also loads the sample data. The first start takes a few minutes.
4. Open **http://localhost:8080** in your browser.

If the page does not open, see [development setup](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/development-setup.md), section 6. It explains how the port is forwarded from the container to your computer.

## 2. Sign in

The prototype does not use your company login yet. That is an open decision (D-06). Instead, the first page lists the sample accounts. You choose who you want to be.

1. On the page **Choose who you are**, look at the list. Each account shows its name and its role.
2. Click a name. The application opens the **Overview** page for that person.

The six sample accounts are:

| Account | Role | What this person does | Use in tutorials |
|---|---|---|---|
| **Jordan Lee** | Administrator | Sets up the site: structure, people, rosters and access. | Parts 1 to 5, Part 9 |
| **Casey Morgan** | Supervisor | Plans for the **Rail Controllers** and the **Yard Planners**. | Part 6 |
| **Taylor Reid** | Supervisor | Plans for the **IS Team**, **Health and Safety** and **Admin**. | Part 7 |
| **Priya Nair** | Worker | A systems controller in the IS Team (employee RT001). | Part 8 |
| **Daniel Murphy** | Worker | A rail controller in the Rail Controllers (employee RT006). | Part 8 |
| **Quinn Harper** | Auditor (a custom role) | Reads plans, coverage, desks and the audit log. Changes nothing. | Part 9 |

> **Note.** A **role** is a set of permissions, for example "may publish plans". An **account** is a login. An account can be linked to a **worker**, who is a person on the roster. Priya and Daniel have both: an account and a worker record. Jordan, Casey, Taylor and Quinn are not on the roster. [Tutorial 50](50-accounts-and-roles.md) explains this in detail.

### Change to another person

Many tutorials ask you to change person, for example "sign in as Casey Morgan".

1. Click your name at the bottom of the left menu.
2. Choose **Switch user**.
3. Click the other account.

The same menu has **Sign out**, and a **Theme** choice: **Light**, **Dark** or **System**.

## 3. The screen

Every page has the same layout:

- **The left menu** lists the areas that you can use. It has up to four groups: **Home**, **My work**, **Planning** and **Administration**.
- **The top bar** shows where you are, for example "Shift plans › Rail Controllers".
- **The page** has a title, a short description, and buttons for the actions on that page.

The menu is different for each person. It shows an area only when your role has a permission for it. For example, Priya sees **My roster** and **Team plan**, but not **Administration**.

| Menu group | Areas | Who sees them |
|---|---|---|
| Home | **Overview** | Everyone |
| My work | **My roster**, **Team plan** | Accounts that are linked to a worker |
| Planning | **Shift plans**, **Coverage**, **Absences**, **Briefing**, **Expected shifts** | Supervisors, administrators, and read-only roles (some areas) |
| Administration | **Organisation**, **Desks**, **Workers**, **Qualifications**, **Shifts and cycles**, **Users and roles**, **Audit log** | Administrators (the auditor sees **Audit log**) |

> **Important.** Hiding a menu item is only a help. The server checks every request. If a person opens a page by typing its address, the server still refuses what the person may not see or do.

### Status badges

The application shows every state with an **icon and a word**, never with colour alone. You will see these badges often:

| Badge | Meaning |
|---|---|
| **Covered** | A required desk has someone for the whole shift. |
| **Partly covered** | A required desk has someone for only part of the shift. |
| **Uncovered** | A required desk has nobody for the shift. |
| **Not required** | The desk does not need anyone on this shift. It is never a gap. |
| **Draft**, **Published**, **Superseded**, **Cancelled** | The status of a shift plan. |
| **Eligible**, **Not eligible** | Whether a worker can be put at a desk. |
| **Unavailable**, **Affected by absence** | A worker is absent, or an assignment clashes with an absence. |
| **Active**, **Inactive**, **Ended**, **Starts later** | The status of a record, or of a record with dates. |

### Times and time zones

All times on the screen are in the organisation's time zone, **Australia/Perth**. This is true even if your computer is in another time zone. Perth has no daylight saving time, so every 12-hour shift is exactly 12 hours.

## 4. The dates in the tutorials

The sample data tells a story around one date: **today is Monday 14 December 2026**. The tutorials use the dates of that story.

When the application loads the sample data, it **moves every date by whole weeks**. It does this so that "today" in the data is the Monday of the current week. Then the data always looks fresh: there is always a current plan, a future plan and a draft.

So your screen shows other dates than the tutorials. To translate:

1. Find the Monday of the week in which the sample data was loaded. This is "today" in the data. Call it **your Monday**.
2. Count the weeks between Monday 14 December 2026 and your Monday.
3. Move every tutorial date by that number of weeks.

**Example.** The data was loaded on Friday 27 November 2026. That week's Monday is 23 November 2026. That is 3 weeks **before** 14 December 2026. So every tutorial date moves 3 weeks earlier:

| Tutorial date | Your date |
|---|---|
| Mon 14 Dec 2026 ("today") | Mon 23 Nov 2026 |
| Mon 21 Dec 2026 | Mon 30 Nov 2026 |
| Fri 25 Dec 2026 | Fri 4 Dec 2026 |
| Mon 4 Jan 2027 | Mon 14 Dec 2026 |

The weekdays never change. The crews (groups of workers who work together) stay in step. So the tutorial says "Thursday 24 December", and you look at the Thursday three weeks earlier.

When a tutorial asks you to **type** a date, for example `2027-01-04`, type the **translated** date. Then your new records fit the sample data in the same way as in the tutorial.

### Let a script translate the dates

You do not have to count weeks yourself. The script [`docs/tutorials/util/tutorial_date.py`](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/tutorials/util/tutorial_date.py) does it for you. It is in the [roster-manager](https://github.com/cmeegamarachchi/roster-manager) project, not in this documentation repository. It asks the running database when the sample data was loaded, finds **your Monday**, and moves the dates. It uses only the Python standard library, so you do not need to install anything.

Run it in a terminal in the roster-manager project folder, while the application is running:

```bash
python3 docs/tutorials/util/tutorial_date.py
```

Without dates, it shows the offset and the dates that the tutorials use most:

```text
Tutorial today : Mon 14 Dec 2026 (2026-12-14)
Your today     : Mon 23 Nov 2026 (2026-11-23)
Found from     : sample data loaded on Fri 27 Nov 2026 (2026-11-27); read from the database, Australia/Perth time
Offset         : 3 week(s) earlier than the tutorials

Tutorial date                 Your date                     Note
Mon 14 Dec 2026 (2026-12-14)  Mon 23 Nov 2026 (2026-11-23)  "today" in the tutorials
Fri 18 Dec 2026 (2026-12-18)  Fri 27 Nov 2026 (2026-11-27)  Liam O'Connor's sick night (tutorial 71)
...
```

To translate dates from a tutorial, give them after the command. You can write a date in several ways. If you leave out the year, the script takes the year that is closest to the tutorial's "today". If you give a weekday, the script checks that it is correct.

```bash
python3 docs/tutorials/util/tutorial_date.py 2027-01-04 "Thursday 24 December" "Fri 25 Dec 2026"
```

Other options:

| Option | What it does |
|---|---|
| `--reverse` (or `-r`) | Translates the other way: from a date on your screen to the tutorial date. For example `--reverse 2026-11-23` gives Mon 14 Dec 2026. |
| `--seeded-on DATE` | Uses this load date. It does not ask the database. Use it when the application is not running. |
| `--offset-weeks N` | Moves the dates by `N` weeks. A negative number moves them earlier. |
| `--help` | Shows all options. |

> **Note.** The script finds the load date from the first entry in the audit log that the **Sample data** account wrote. If you reset the data (section 6), run the script again: the dates can change.

> **Note.** The application's own "today" is the real date. If you load the data on a Monday, the data's today and the real today are the same day. If you load it later in the week, the real today is a few days later. This makes no difference to the tutorials.

> **Note.** In this example, the dates move into the past, so "Christmas Day" in the sample data falls on 4 December. Some reasons in the data mention Christmas. Read them as a story, not as a calendar.

## 5. Look around

Do this short tour now. It takes five minutes and shows you the three main kinds of user.

1. Sign in as **Jordan Lee** (administrator). The **Overview** shows counts (5 teams, 5 pods, 12 desks, 24 workers, 6 accounts) and **Setup health**: configuration that could make plans wrong. Look at **Desks without coverage**: HS-02 and AD-03. These desks never need a person, so this is correct. [Tutorial 31](31-coverage-requirements.md) explains it.
2. Switch to **Taylor Reid** (supervisor). The **Overview** shows a red box: **Published assignments affected by absences**. Liam O'Connor is sick for his night shift on Friday 18 December. Below it, you see the plans of Taylor's three teams. [Tutorial 71](71-late-absence-and-revision.md) explains what to do. (The box shows only assignments that have not ended yet. If the real date is late in the week, Liam's night may already be over, and the box is not there.)
3. Switch to **Priya Nair** (worker). The **Overview** shows **Your week**: one tile per day, with her expected shift and her desk. [Tutorial 80](80-my-roster-and-team-plan.md) explains it.

## 6. Start again with clean data

Some tutorials change the data. If you want to start again with the original sample data, delete the database and start the application again:

```bash
docker compose down -v
docker compose up --build -d
```

`down -v` deletes the database volume. This is the **only** way to reset the data. The application never deletes audit entries (the record of every change), so it cannot "undo" a tutorial.

## Remember

- Open **http://localhost:8080** and choose a person from the list.
- Use **Switch user** (click your name at the bottom of the left menu) to change person.
- The menu shows only what your role allows. The server checks everything again.
- The tutorials use the sample data dates (today = Monday 14 December 2026). Move them by whole weeks to match your screen. Run `python3 docs/tutorials/util/tutorial_date.py` to translate them.

## Next

Read [01. The big picture](01-the-big-picture.md). It explains the ideas that every other tutorial uses.
