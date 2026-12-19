# M6. Publish and versions

| | |
|---|---|
| **Sign in as** | Iris Hurst (supervisor of Team 1), then Rowan Orme (supervisor of Team 3) |
| **Time** | 25 minutes |
| **Requirements** | REQ-117, REQ-118, REQ-85, REQ-86, REQ-88; [section 23](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#23-publication-history-and-access); model decisions M-6, M-9 |
| **Before you start** | [M5. The checks](05-the-checks.md) |
| **Changes the data** | Yes. You publish two versions of Team 1 and one of Team 3. |

## What you will learn

- How to publish a part of the roster: one team, for a range of dates.
- Why publication checks everything again, and why you must confirm the warnings.
- What a **version** is, and how a change to a published day shows.
- What happens when a blocking finding stops publication, and how to fix it.

## The idea

The draft is the supervisors' working copy. Nobody else sees it. **Publishing** makes a part of it visible to the people in it: from then on, their **My roster** page shows it ([M8](08-my-roster.md)).

You publish **one team** (or the **Department staff**, the people outside the teams) for a **range of dates**. A supervisor publishes the teams they supervise. The superintendent may publish every team of the department. Nothing is ever published automatically: a person always does it, and the system records who.

When you publish, Rosters runs **every check again** for that team and those dates:

- If there is a **blocking** finding, publication is refused. Fix it first.
- If there are **warnings**, you must confirm that you have read them. The system records which warnings you confirmed. If the warnings change while you are reading them (for example someone else changes the roster), the system refuses and shows them again.

Each publication is a new **version**, with a number for each team. A version **never changes**. If a published day changes later, the cell shows that it has changed since it was published. The next publication records a new version; the old one is kept. The 2026 history of the sample data is version 1 of each team: it was **imported** from the workbooks.

## Try it

### Part 1: publish Team 1 (as Iris)

1. Sign in as **Iris Hurst**. Open the Train Control roster for **4 Jan – 17 Jan 2027**, **2 weeks**.
2. Click **Publish**. The dialog **Publish the roster** opens: "Publishing makes this part of the roster visible to everyone in it, as a new version. Earlier versions are kept."
3. **Team** shows **Team 1**: the only team Iris may publish.
4. Set **From** to **9 January 2027** and **Until (included)** to **14 January 2027**: Team 1's block of work.
5. The dialog checks at once. It says, for example: **Version 2: 14 people, 84 days of which 84 changed since the last publication.** ("84 days" counts one day for each person: 14 people × 6 days. All of them changed, because these dates were never published.)
6. There is no **Fix these first** section: nothing blocks. Under **Warnings (40)** are the **CHK-13** findings: people on shift with no allocation yet. The exact number depends on the codes you gave in earlier tutorials.
7. The **Publish** button is not available yet. Tick **I have read these 40 warnings and publish anyway.**
8. In **Comment**, type `Team 1, 9 to 14 January`.
9. Click **Publish**. A message says **Published version 2**.

Hold the mouse over **Oren Sutton**'s cell on **Saturday 9 January** (`BA2 D`, from [M2](02-give-codes.md)): the third line now says **Published**. Cells of other teams, and Team 1's cells outside 9 to 14 January, still say **Not published yet**.

### Part 2: read the versions

1. Click **Versions**. A panel opens: "Every publication and import, newest first. Versions never change."
2. The first entry is yours:
   - **Version 2** · **Team 1** · **Published**;
   - **9 Jan – 14 Jan 2027 · 84 days, 84 changed · 40 warnings acknowledged**;
   - **Iris Hurst**, with the date and time;
   - your comment.
3. Below are the **Imported** versions: **Version 1** of each team, **1 Jan – 27 Dec 2026**, by **Sample data**, "Imported from the workbook (model.md M-9)."
4. Close the panel.

### Part 3: change a published day, and publish again

1. Click **Oren Sutton**'s cell on **Saturday 9 January**, type `ba1 d` and press **Enter**.
2. The cell shows `BA1 D` with a small **dot** in its top right corner. The tooltip says **Changed since it was published**. Anyone who reads the published roster still sees `BA2 D` until Iris publishes again.
3. Click **Publish**. Set **From** and **Until (included)** both to **9 January 2027**.
4. The dialog says **Version 3: 14 people, 14 days of which 1 changed since the last publication.**
5. Tick the warnings, and click **Publish**. A message says **Published version 3**.

The dot is gone. **Versions** now lists version 3 above version 2. Version 2 still says Oren had `BA2 D` on 9 January: that is what was published at the time.

### Part 4: a blocking finding (as Rowan)

1. Switch user to **Rowan Orme**, the supervisor of Team 3. Open the roster for **4 Jan – 17 Jan 2027**, **2 weeks**.
2. Click **Publish**. **Team** shows **Team 3**. Set **From** to **4 January 2027** and **Until (included)** to **8 January 2027**.
3. The dialog shows **Fix these first (2)**: two **CHK-02** findings, "Frankie Nash is not qualified on Network, which NW D needs.", on 4 and 5 January. The **Publish** button stays unavailable.
4. Click **Cancel**.

Frankie Nash is in training on Network. On those days Frankie should train, with someone else on the board.

5. Click Frankie Nash's cell on **Monday 4 January**, hold **Shift** and click the cell on **Tuesday 5 January**.
6. Type `tr nw`. The box shows `TR NW D` (Network board training) and `TR NW N`. Press **Enter**: both days get `TR NW D`.
7. Click **Publish** again, with the same team and dates. **Fix these first** is gone. The warnings now include:
   - **CHK-03 Open need**: "Network needs 1 on the day shift; 0 staffed." A trainee does not staff the board;
   - **CHK-07 Training without the place staffed**: "Nobody staffs Network while Frankie Nash trains on NW D."

In real work, Rowan would now give `NW D` to a qualified person on those days. For this tutorial:

8. Tick the warnings and click **Publish**. A message says **Published version 2** (version 2 of Team 3).

## What just happened

- You published one team for a range of dates. Rosters checked everything again and recorded which warnings you confirmed.
- Each publication became a version. A later change showed a dot, and publishing again made a new version; the older version stayed as it was.
- A blocking finding stopped publication until it was fixed.

## When something goes wrong

| Message | What it means | What to do |
|---|---|---|
| **Fix these first (n)** | Blocking findings in the team and dates you chose. | Fix each one (go to the cell from the **Checks** panel), then try again. |
| "The roster has problems that stop publication." | A blocking finding appeared while the dialog was open. | Read the new list, fix it, and try again. |
| "The warnings have changed since you checked. Review them again." | The roster changed while you were reading the warnings. | The dialog shows the current warnings. Tick the box again and publish. |
| "Choose at most 400 days." | The range is too long for one publication. | Publish in parts. |
| The **Team** list does not have the team you want | You may publish only the teams you supervise. | Ask that team's supervisor, or the superintendent. |

## Remember

- You publish **one team** (or the department staff) for a **range of dates**.
- Publication runs every check again. Blocking findings stop it. Warnings must be confirmed, and the confirmation is recorded.
- Each publication is a **version** that never changes. A changed published day shows a dot until it is published again.
- Workers see only what is published.

## Next

[M7. The superintendent's view](07-the-superintendent.md)
