# 00. Getting started

| | |
|---|---|
| **Sign in as** | Anyone |
| **Time** | 15 minutes |
| **Before you start** | Nothing |
| **Changes the data** | No |

## What you will learn

- How to start the application and open it in a browser.
- How to sign in as one of the sample people, and how to change to another person.
- How the screen is organised, and why each person sees a different menu.
- How to start again with clean data.

## 1. Start the application

The application runs in Docker, inside the development container of the [roster-manager](https://github.com/cmeegamarachchi/roster-manager) project. If someone has already started it for you, go to step 4.

1. Open a terminal in the **roster-manager** project folder (the application, not this documentation repository).
2. Create the settings file once:
   ```bash
   cp .env.example .env
   ```
3. Start everything:
   ```bash
   docker compose up --build -d
   ```
   This starts the database, the server and the web pages. The first time, it also loads the **sample data**: the client's three workbooks (Train Control, Integrated Systems and O&M Perth), with made-up names. The first start takes a few minutes.
4. Open **http://localhost:8080** in your browser.

If the page does not open, see the [development setup](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/development-setup.md). It explains how the port is forwarded from the container to your computer.

## 2. Sign in

On your own computer, Rosters does not ask for your company login. Instead, you choose which sample person you want to be. (On a real server, people sign in with their Microsoft account. That is set up separately.)

The first time, the application opens as **Site Administrator**. To be someone else:

1. Click your name at the bottom of the left menu.
2. Choose **Switch user**. The page **Choose who you are** lists every sample account, with its roles.
3. Click a name. The application opens the **Overview** page for that person.

The accounts that the tutorials use:

| Account | Roles | What this person does | Used in |
|---|---|---|---|
| **Site Administrator** | Administrator | Sets up the organisation, departments, people and access. Not on any roster. | N1 to N11 |
| **Blair Upton** | Superintendent, Worker | The superintendent of **Train Control**: edits, checks and publishes every team's roster there. | M4, M7 |
| **Iris Hurst** | Supervisor, Worker | The supervisor of Train Control **Team 1**. | M1 to M6 |
| **Rowan Orme** | Supervisor, Worker | The supervisor of Train Control **Team 3**. | M6 |
| **Winter Fry**, **Jordan Nye** | Supervisor, Worker | The supervisors of Train Control Teams 2 and 4. | — |
| **Alex Jagger** | Superintendent, Worker | The superintendent of **Integrated Systems**. | — |
| **Alex Abbott** | Supervisor, Worker | The supervisor of **O&M Perth**. | — |
| **Ash Ives** | Worker | A controller in Train Control Team 1. | M8 |
| **Peyton Tate**, **Kerry Abbott**, **Shay Lowe**, **Harper Lowe**, **Oakley Walsh** | Worker | Workers in the three departments. | — |

All names in the sample data are made up.

> **Note.** A **role** is a set of permissions, for example "may publish rosters". An **account** is a login. An account can be **linked** to a **worker**, a person on the roster. Blair, Iris and Ash have both: an account and a worker. The Site Administrator is not on any roster. [N10](minor/10-accounts-and-roles.md) explains this in detail.

The same menu under your name has **Sign out** and a **Theme** choice: **Light**, **Dark** or **System**.

## 3. The screen

Every page has the same layout:

- **The left menu** lists the areas that you can use.
- **The top bar** shows where you are, for example "Roster › Train Control".
- **The page** has a title, a short description, and buttons for the actions on that page.

The menu has up to four groups:

| Menu group | Areas | Who sees them |
|---|---|---|
| Home | **Overview** | Everyone |
| My work | **My roster** | Accounts linked to a worker |
| Rosters | **Roster**, **People** | People who may read a roster or read workers |
| Administration | **Organisation**, **Shifts and rotations**, **Qualifications**, **Departments**, **Users and roles**, **Audit log** | Administrators |

The menu shows an area only when your role has a permission for it. For example, Ash Ives sees **Overview**, **My roster**, **Roster** and **People**, but not **Administration**.

The menu only makes the screen simpler. It does not protect anything. The server checks every request, and it refuses a request that your roles do not allow.

## 4. The Overview page

The **Overview** page is the start page.

- **Your next seven days** shows your own published roster for the coming week, if your account is linked to a worker.
- **Departments** lists the departments you can see, with buttons: **Roster** opens the roster grid, **People** opens the list of workers, and **Setup** (administrators only) opens the department's setup.

Try it:

1. Sign in as **Iris Hurst**. The page says "Hello, Iris" and shows Iris's next seven days.
2. Switch user to **Site Administrator**. The page has no "next seven days", because this account is not linked to a worker. The **Departments** section shows all three departments, each with a **Setup** button.

## 5. Start again with clean data

Some tutorials change the data. To go back to the sample data as it was:

1. In the roster-manager folder, stop everything and delete the database:
   ```bash
   docker compose down -v
   ```
   The `-v` deletes the database volume. **Everything** in the database is deleted: your changes, and also any work that is not part of the sample data.
2. Start again:
   ```bash
   docker compose up --build -d
   ```
   The sample data loads again, as on the first start.

Why is this the only way? Rosters keeps an **audit log** of every change, and nobody can delete entries from it, not even the application. So you cannot "undo" a tutorial inside the application. (**Undo** in the roster grid takes back only your own changes from the last day, one at a time.) To start again, you need a new database.

## Remember

- Choose who you are with **Switch user**. Each sample account has a role.
- The menu depends on your permissions. The server checks every request.
- The tutorials use the workbooks' dates: published up to Sunday 27 December 2026, draft after it. Rosters moves the sample data by whole weeks to match today: see **The dates in the tutorials** in the [tutorials overview](README.md).
- `docker compose down -v` and `docker compose up --build -d` give you clean data.

## Next

[01. The big picture](01-the-big-picture.md)
