# 72. The pre-start briefing

| | |
|---|---|
| **Sign in as** | Taylor Reid (supervisor), or anyone who can read published plans |
| **Time** | 10 minutes |
| **Use case** | [MAJ-10 View the published plan for a pre-start briefing](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/major/MAJ-10-view-the-published-plan-for-a-briefing.md) |
| **Acceptance test** | PAT-13 (the privacy part) |
| **Before you start** | [64. Publish a plan](64-publish-a-plan.md) |
| **Changes the data** | No |

## What you will learn

- How to show who is at which desk for one shift, from the published plans.
- How the briefing shows gaps and unavailable workers, without private details.
- How to print it or show it on a wall screen.

## The idea

Before each shift, the shift leader holds a short **pre-start briefing**. Everyone looks at one board: for this shift, who is at which desk, and which desks have nobody.

The **Briefing** page is that board. It is **read only**. It uses only the **current published** revision of each team's plan. It never shows drafts. For each desk, it shows:

- the coverage state (**Covered**, **Partly covered**, **Uncovered** or **Not required**);
- the assigned workers and their times;
- "Nobody" and the times when a required desk has nobody;
- "(unavailable)" next to a worker who is absent. It never shows the absence type or notes.

The heading shows the shift, the date and times, and each plan used: team, revision number and publication time. So everyone knows which version they are looking at.

## Try it

### Step 1. Open today's Day shift

1. Sign in as **Taylor Reid**.
2. In the left menu, click **Briefing**. The page title is **Pre-start briefing**.
3. The controls are already set: **Shift date** is today (Monday 14 December), **Shift** is the first shift, and every pod is ticked.
4. Choose the **Shift** **Day (06:00)**.

The board shows a large heading, **Day · Mon 14 Dec 2026**, 06:00 – 18:00. On the right, one badge per published plan, for example "Rail Controllers · revision 1, published ...". Then one card per desk:

| Desk | What you see | Why |
|---|---|---|
| RC-01 | Aisha Rahman 06:00 – 18:00, **Covered** | From the Rail Controllers plan. |
| RC-02 | Daniel Murphy, **Covered** | |
| RC-03 | **Uncovered**, "Nobody 06:00 – 18:00" | A confirmed gap in the Rail plan. |
| YD-01, YD-02 | Kiri Walker, Sanjay Patel, **Covered** | From the Yard Planners plan. |
| IS-01 | Priya Nair, **Covered** | From the IS Team plan. |
| IS-02 | **Not required** | IS-02 needs the Business Day shift, not Day. |
| HS-01 | **Uncovered**, "Nobody 06:00 – 18:00" | There is **no** published Health and Safety plan for this week. |

A badge at the top says how many desks are not fully covered.

> **Note.** HS-01 shows something important. The last Health and Safety plan ended on 13 December, and Taylor has not made the next one. The briefing makes this visible to everyone at once. Taylor should create the plan ([tutorial 60](60-create-a-shift-plan.md)).

### Step 2. See an unavailable worker

1. Set **Shift date** to **Fri 18 Dec** and **Shift** to **Night (18:00)**.
2. Untick every pod except **Systems Pod**, to make the board smaller.
3. **IS-01** shows **Liam O'Connor (unavailable)** with an icon, and "Nobody 18:00 – 06:00 +1". The card is **Uncovered**.

The board does not say why Liam is unavailable. That is private. If you did step 9 of [tutorial 71](71-late-absence-and-revision.md), the board shows **Priya Nair** instead, and the plan badge says **revision 3**.

### Step 3. A shift with no plan

1. Set **Shift date** to **Sun 10 Jan 2027** and **Shift** to **Night (18:00)**. Tick **Rail Control Pod** only.
2. The heading shows the badge **No published plan for this shift**. RC-01 and RC-02 are **Uncovered**. The Rail Controllers have no plan after 3 January yet.

### Step 4. Print or show on a screen

- Click **Print** to print the board. The controls are not printed.
- Click **Full screen** to show only the board, for a wall screen. Press **Esc** to leave.

## What just happened

- The board combined the published plans of every team for one shift.
- It showed gaps and unavailable workers, but no private details.
- It showed which revision of each plan it used.

## Remember

- The briefing shows **published** plans only, for **one shift**.
- "Nobody" means a required desk has no one for those times.
- "(unavailable)" means the worker is absent. The reason is private.
- Each plan's revision number is on the board, so everyone uses the same version.
- A person sees only the plans they may read. A worker, for example, sees only their own team's plan, so other teams' desks look uncovered to them.

## Next

[80. My roster and my team's plan](80-my-roster-and-team-plan.md)
