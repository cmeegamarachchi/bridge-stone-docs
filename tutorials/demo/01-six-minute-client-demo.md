# Six-minute client demo: plan, publish, and a sick call on the night shift

## Summary

Casey Morgan, a supervisor, creates and publishes the Rail Controllers' plan for the next fortnight. Tonight at 23:00, controller Ben Taylor goes home sick, and Casey calls in Daniel Murphy for the rest of the night and publishes the change.

Start the stack in dev mode. Run the commands in the roster-manager folder:

```bash
cp -n .env.example .env                  # first time only: create the settings file

# If the Entra ID stack is running, stop it. -v also deletes the data, so the sample data loads fresh.
docker compose -f compose.yaml -f compose.override.yaml -f compose.entra.yaml down -v

docker compose up --build -d --remove-orphans   # dev mode: starts everything and loads the sample data
docker compose logs -f seed                      # wait for the seed to finish, then press Ctrl+C
python3 docs/tutorials/util/tutorial_date.py     # must say "Your today : Mon 30 Nov 2026"
```

Open <http://localhost:8080>. On **Choose who you are**, click **Casey Morgan**. In dev mode, **Switch user** (click your name at the bottom of the left menu) changes person in one click. You can use it to show **Daniel Murphy**'s **My roster** at the end. In dev mode, use the plain `docker compose` commands wherever this guide shows the Entra ID ones.

To reset after a rehearsal: `docker compose down -v`, then `docker compose up --build -d`. Do it before midnight Perth time (section 3).

The detailed guide follows.

| | |
|---|---|
| **For** | The presenter |
| **Audience** | A potential client who already knows rostering and shift scheduling. Do not explain crews, cycles or call-outs. Show what the system does with them. |
| **Length** | 6 minutes: overview (2), plan and publish (3), sick call (1) |
| **Sign in as** | **Casey Morgan** (supervisor) for all three parts. You need only one sign-in. |
| **Data** | The sample data (RioTinto control room), as it loads with no changes |
| **Written for** | A demo on **Sunday 6 December 2026**, with the data loaded the same day. To run it on another day, see [section 7](#7-running-the-demo-on-another-day). |

## 1. The story in one paragraph

Casey Morgan supervises the **Rail Controllers**. The team's current plan ends tonight, and there is **no plan for the next fortnight**. Casey creates the plan, fills it, and publishes it (part 2). Tonight at 23:00, **Ben Taylor**, the night controller on desk RC-01, phones in sick. Casey sends Ben home, calls in **Daniel Murphy**, who is on days off, for the rest of the night, and publishes the change (part 3).

## 2. The dates you will see

The sample data moves its dates to the week in which it was loaded. You loaded it on Sunday 6 December 2026, so the data's week is **Mon 30 Nov – Sun 6 Dec 2026**. Today is the last day of that week.

| What | Date on the screen |
|---|---|
| Today | **Sun 6 Dec 2026** |
| Tonight's Night shift | **Sun 6 Dec**, 18:00 – Mon 7 Dec 06:00 |
| Rail Controllers: current published plan | 23 Nov – **6 Dec** 2026 |
| Rail Controllers: the plan you create | **Mon 7 Dec – Sun 20 Dec 2026** (no plan exists yet) |

Tonight, on the Rail Control Pod:

| Desk | Night, Sun 6 Dec | Crew |
|---|---|---|
| RC-01 Pilbara North Rail Controller | **Ben Taylor** | B (on Nights) |
| RC-02 Pilbara South Rail Controller | Grace Kim | B (on Nights) |
| RC-03 Rail Network Coordinator | Not required at night | |

Crew A (**Daniel Murphy**, Aisha Rahman) and crew D (Callum Fraser) are on days off tonight. Crew C (Matteo Bianchi, Ngaire Thompson) worked the Day shift.

Check the dates before the demo. In the roster-manager folder, run:

```bash
python3 docs/tutorials/util/tutorial_date.py
```

It must say `Your today : Mon 30 Nov 2026`. If it shows another date, see [section 7](#7-running-the-demo-on-another-day).

## 3. Before the demo (15 minutes)

1. **Check that the application runs.** Open <http://localhost:8080>. Sign in with the Entra ID test user that is mapped to `casey.morgan@riotinto.test`. The **Overview** must greet **Casey**. (How to map test users: [Sign in as the sample accounts](../../architecture/identity-management/03-sign-in-as-the-sample-accounts.md).)
2. **Optional second window.** If you have a test user mapped to `daniel.murphy@riotinto.test`, sign in as Daniel in a **private window**. At the end, you can show that Daniel sees his call-in. With Entra ID sign-on there is no **Switch user**, so a second window is the fast way.
3. **Rehearse once, then reset.** The demo changes the data. A published plan cannot be removed. To get the clean data back:

   ```bash
   docker compose -f compose.yaml -f compose.override.yaml -f compose.entra.yaml down -v
   docker compose -f compose.yaml -f compose.override.yaml -f compose.entra.yaml up --build -d
   ```

   > **Important.** Reset **before midnight** (Perth time). After midnight it is Monday, and the reset moves every date by one week. Then all dates in this guide are wrong by 7 days.

4. **Prepare the screen.** Close other tabs. Zoom the browser to 110 % or 125 % so the client can read the grid. Choose the **Light** theme (click your name at the bottom of the left menu, then **Theme**).
5. Leave Casey on the **Overview** page.

## 4. Part 1: Overview (2 minutes)

**Message:** one place where the supervisor sees each team's plans, the coverage of every desk, and the problems that need action. The system checks the rules. The supervisor makes the decisions.

| # | Do this | Say this |
|---|---|---|
| 1 | Stay on **Overview**. Point to the **Rail Controllers** and **Yard Planners** cards. | "Casey supervises two teams. Each card shows the team's plans: published, draft, gaps that were accepted. The Rail Controllers have nothing after tonight. That is our job in a minute." |
| 2 | Click **Coverage** in the left menu. | "Coverage by desk and shift, for the whole control room. It is calculated by the server from the published plans. Every state has an icon and a word: **Covered**, **Partly covered**, **Uncovered**, **Not required**." |
| 3 | Point to an **Uncovered** cell, for example RC-03 on a Day shift. | "Gaps are not hidden. If a desk was published with nobody on it, everyone can see it." |
| 4 | Click **Briefing**. Set **Shift** to **Night (18:00)** for today. | "The pre-start briefing for tonight's shift: who sits at which desk, across all teams. You can print it or put it on a screen in the control room." Point to **Ben Taylor** on RC-01. "Remember Ben." |
| 5 | Click **Shift plans**. | "Every plan has revisions. A published plan never changes. A change is a new revision, and the old one stays readable. Everything is in the audit log." |

Points to make, if the client asks:

- **Rules built in:** qualifications with expiry dates, rosters (work arrangements such as 3D-3N-6O and 5-day weeks), absences, no double booking of a worker or a desk, also across teams.
- **Hard rules and warnings:** a hard rule blocks (for example, an expired licence). A warning lets the supervisor decide (for example, calling in someone on a day off).
- **Access:** each person sees what their role allows. A worker sees only their own team's published plans. Absence reasons are private.

## 5. Part 2: Create, fill and publish a plan (3 minutes)

**Message:** the supervisor builds the next fortnight in minutes. Every choice is checked live, the supervisor can fill by hand or let the system fill, and nothing is published until a person accepts every gap.

### 5.1 Create the plan (30 seconds)

1. Click **Shift plans**, then **New plan**.
2. **Team:** **Rail Controllers**. **Pods to cover:** tick **Rail Control Pod**.
3. Check the dates: **First day** **7 Dec 2026**, **Last day** **20 Dec 2026**. These are the default values.
4. Leave **Add suggested shifts** ticked. Leave **Auto-assign workers** clear.
5. Click **Create plan**.

**Say:** "The system read the team's rosters and added every shift on which someone is expected to work: Day and Night for 14 days, 28 shifts. Desks are rows, shifts are columns. RC-03 needs a person only on Days, so its Nights say **Not required**."

### 5.2 Assign by hand (1 minute)

1. Click the cell **RC-01**, **Mon 7 Dec**, **D**. A panel opens on the right.
2. **Say:** "Every team member, checked against every rule for this desk and this shift."

   | Worker | What you see | Say |
   |---|---|---|
   | Callum Fraser | **Eligible**, on shift | "Callum's crew is on Day. He is first." |
   | Aisha, Ben, Daniel, Grace | **Eligible**, orange **Off** | "They can do it, but it is a day off. That is a warning, not a block." |
   | Matteo Bianchi | **Eligible**, orange **Night** | "Wrong shift for his roster: a warning." |
   | Ngaire Thompson | **Not eligible**, red **Qualifications** | Click **Why?**. "Her Network Control Authorisation expired on 31 October. That is a hard rule. The system will not let anyone assign her." |

3. On **Callum Fraser**, click **Assign**. The cell is **Covered**.
4. (If you have time) Click **RC-02**, **Mon 7 Dec**, **D**. Callum is now **Not eligible**: red **No conflicts**. **Say:** "He cannot be at two desks at once. The same check covers other teams' published plans."

### 5.3 Fill the rest automatically (30 seconds)

1. Close the panel. Click **Auto-assign**.
2. A message says what it did: about **42** assignments, no call-outs, and the desks that are still uncovered.
3. **Say:** "Auto-assign keeps people at the same desk for their block, shares the work fairly, and passes the same hard rules as a manual assignment. It never publishes. The supervisor reviews and decides."
4. Scroll the grid. Point to the **Uncovered** cells that remain, mostly **RC-03** on Days.
5. **Say:** "These gaps are real. This team does not have enough qualified controllers for three desks. Ngaire is the only coordinator in her crew, and her authorisation has expired. The system shows that, it does not hide it."

### 5.4 Publish (1 minute)

1. Click **Publish**. The dialog **Publish revision 1** opens and checks the plan again, against the data as it is now.
2. It shows **Confirm each coverage gap (27)**. Click **Confirm all gaps**.
3. In **Reason for publishing with gaps**, type:

   `Not enough controllers for three desks. RC-03 is staffed only when a coordinator is free. Track possessions are not planned on those shifts.`

4. Click **Publish**. The message says **Revision 1 published**.
5. **Say:** "Nothing is published automatically. Casey is recorded as the person who published, with the time, the 27 accepted gaps and the reason. Workers now see the plan. A change from now on is a new revision. That is the next part."

## 6. Part 3: A controller falls sick on the night shift (1 minute)

**Say first:** "It is 23:00 tonight. Ben Taylor, on RC-01, phones Casey: he is unwell and must go home. Casey must cover the rest of the night, until 06:00."

> If the demo itself runs after 23:00, use a time a little after the real time instead. The steps are the same.

### 6.1 Record the absence (15 seconds)

1. Click **Absences**, then **Record absence**.
2. Fill in the form:

   | Field | Value |
   |---|---|
   | Worker | **Ben Taylor · Rail Controllers** |
   | Type | **Sick Leave (unplanned)** |
   | From | `2026-12-06` `23:00` |
   | Until (not included) | `2026-12-07` `12:00` |
   | Notes (private) | `Unwell, sent home.` |

3. Click **Record absence**. The message says **1 published assignment(s) affected**. A red box appears with **Open affected plan**.
4. **Say:** "The published plan does not change by itself. The system tells Casey which shift is affected. The type and the note are private: other people see only that Ben is unavailable."

### 6.2 Revise, call someone in, publish (45 seconds)

1. Click **Open affected plan**. It is the Rail plan **23 Nov – 6 Dec**, **Published**. Ben's night is marked **Affected by absence**.
2. Click **Create revision**. **Revision 2** opens as a **Draft**. The published revision stays in force while Casey works.
3. Click the cell **RC-01**, **Sun 6 Dec**, **N**.
4. Ben worked until 23:00, so keep that part. On Ben's row in **At this desk**, click the clock icon (**Change times**). Set **From** `18:00`, **To** `23:00`. Click **Save**.
5. In **Assign a worker**, switch on **Part of the shift (rotation)**. Set **From** `23:00`, **To** `06:00`.
6. **Say:** "Who can take it from 23:00?"

   | Worker | What you see |
   |---|---|
   | Aisha Rahman, Callum Fraser, **Daniel Murphy** | **Eligible**, orange **Off**: a call-in on a day off |
   | Matteo Bianchi | **Eligible**, orange **Day**: he worked the Day shift today |
   | Ben Taylor | **Not eligible**: unavailable |
   | Grace Kim | **Not eligible**: already on RC-02 |
   | Ngaire Thompson | **Not eligible**: qualification expired |

7. On **Daniel Murphy**, click **Assign**. A warning says that Sun 6 Dec is an Off day for Daniel. The cell is **Covered**: Ben 18:00 – 23:00, Daniel 23:00 – 06:00.
8. Click **Publish**, then **Confirm all gaps**. Type the reason `Ben sick from 23:00; Daniel called in.` Click **Publish**.
9. **Say:** "Revision 2 is published. Revision 1 is **Superseded**, but still there to read. The call-in, the warning and the reason are in the audit log."

### 6.3 (Optional) The worker's view

If you have Daniel signed in in a second window, refresh it and open **My roster**. Tonight shows **RC-01, 23:00 – 06:00**. Daniel did not see the draft. He sees the shift only once Casey publishes.

**Close:** "Plan, publish, react, republish. The supervisor decides, the system checks, and every step is recorded."

## 7. Running the demo on another day

The steps stay the same. Only the dates and names change.

- **Same day, after a reset:** nothing changes, as long as you reset before midnight Perth time.
- **Any other day:** reset the data on the day of the demo (section 3, step 3). Then:
  1. Run `python3 docs/tutorials/util/tutorial_date.py` to see the data's week.
  2. **Part 2:** create a Rail Controllers plan for the first fortnight that has no published Rail plan. The **New plan** dialog suggests the next Monday. If the dialog warns that a published plan already exists, choose the following fortnight.
  3. **Part 3:** open **Briefing**, choose today and **Night (18:00)**, and tick **Rail Control Pod**. Use the worker on **RC-01** as the sick controller. In the list of workers, call in someone who is **Eligible** with an orange **Off**. If tonight is not in a published Rail plan, use a night that is.

## 8. When something goes wrong

| Problem | What to do |
|---|---|
| The **Overview** does not greet Casey | You are signed in as another account. Sign out and sign in with the test user mapped to `casey.morgan@riotinto.test`. |
| The dates on the screen are one week later than in this guide | The data was reset after midnight. Add 7 days to every date in this guide, or follow section 7. |
| **New plan** says a published plan already overlaps the period | You published this plan in a rehearsal. Reset the data (section 3, step 3). |
| **Assign** is greyed out | The worker is **Not eligible**. Click **Why?** and use it as a talking point: the system blocks a hard rule. |
| **Change times** is refused for Ben | Check the times: **From** `18:00`, **To** `23:00`. The time must be inside the shift. |
| **Publish** stays greyed out | Tick every gap (**Confirm all gaps**) and type a reason. |
| "The coverage gaps have changed since you reviewed them" | The data changed while the dialog was open. Confirm the new list and publish again. |

## Related tutorials

The full tutorials explain each step in detail, with the sample data's own dates (today = Monday 14 December 2026):

- [60. Create a shift plan](../prototype/60-create-a-shift-plan.md) and [61. Assign workers to desks](../prototype/61-assign-workers-to-desks.md)
- [62. Rotate workers within a shift](../prototype/62-rotate-workers-within-a-shift.md)
- [64. Publish a plan](../prototype/64-publish-a-plan.md)
- [70. Record absences](../prototype/70-record-absences.md) and [71. A late absence and a new revision](../prototype/71-late-absence-and-revision.md)
- [72. The pre-start briefing](../prototype/72-the-pre-start-briefing.md)
