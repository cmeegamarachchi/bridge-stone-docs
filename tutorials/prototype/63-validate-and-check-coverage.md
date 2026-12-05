# 63. Validate the plan and check coverage

| | |
|---|---|
| **Sign in as** | Casey Morgan (supervisor) |
| **Time** | 40 minutes (most of it is filling the plan) |
| **Use cases** | [MAJ-04 Validate a shift plan](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/major/MAJ-04-validate-a-shift-plan.md), [MAJ-05 Assess desk coverage](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/major/MAJ-05-assess-desk-coverage.md) |
| **Acceptance tests** | PAT-07 Conflict detection, PAT-08 Coverage gaps |
| **Before you start** | [62. Rotate workers within a shift](62-rotate-workers-within-a-shift.md) |
| **Changes the data** | Yes. You fill the rest of the draft plan. You record an absence and then cancel it. |

## What you will learn

- What **Validate** does, and why you should run it again before you publish.
- How to read the three groups of findings: must fix, warnings and coverage gaps.
- What the four coverage states mean, and how a part-shift gap is reported.
- How the **Coverage** page differs from a plan's own gaps.

## The idea

### Validation

**Validate** checks the **whole plan** against all ten rules, with the **current** data. Data can change after you add an assignment:

- someone records an absence;
- a qualification expires or is ended;
- another team publishes a plan that uses the same desk;
- the administrator adds a coverage requirement.

So an assignment that was fine yesterday can break a rule today. Validate tells you. The results are called **findings**. Each finding has a rule, a severity and a message. They are in three groups:

| Group | Contains | Effect |
|---|---|---|
| **Must fix before publishing** | Hard rule failures (PVR-01 to PVR-04, PVR-06 to PVR-09) | The plan cannot be published. |
| **Warnings** | Off-day work and wrong shift (PVR-05) | Recorded when you publish. They do not block. |
| **Coverage gaps** | Required desks without full cover (PVR-10) | You must confirm each one, and give a reason, when you publish. |

### Coverage states

For each desk and shift instance, the system gives one state:

| State | Meaning |
|---|---|
| **Covered** | Required, and assignments cover the whole shift with no gap. |
| **Partly covered** | Required, and some of the shift has nobody. The missing times are listed. |
| **Uncovered** | Required, and nobody is assigned. |
| **Not required** | No requirement. Assignments are shown, but an empty desk is never a gap. |

An assignment that clashes with an **absence** does not count. The time it was meant to cover is reported as missing.

### Two views of coverage

| | A plan's coverage (in the planner) | The **Coverage** page |
|---|---|---|
| Which assignments count | The plan's own, plus all other **published** plans | **Published** plans only |
| Which shifts | Only the shift instances in the plan | Every active shift on every date |
| Used for | Planning and publishing this plan | Seeing the whole site, for any week |

So the Coverage page can show gaps that no plan has. For example, the Admin team has no plan at all, so its desks are uncovered every business day.

## Try it

### Step 1. Fill the plan

Fill the rest of your draft plan, using what you learned in tutorials 61 and 62. In each cell, choose the first **Eligible** worker **with no warnings**. If there is none, leave the cell empty. The result looks like this ("gap" means empty):

| Date | RC-01 D | RC-02 D | RC-03 D | RC-01 N | RC-02 N |
|---|---|---|---|---|---|
| Mon 21 Dec | Callum | gap | gap | Matteo | gap |
| Tue 22 Dec | Callum | gap | gap | Matteo | gap |
| Wed 23 Dec | Callum | gap | gap | Matteo | gap |
| Thu 24 Dec | Daniel 06–12, Aisha 12–18 | Aisha 06–12, Daniel 12–18 | gap | Callum | gap |
| Fri 25 Dec | Aisha | Daniel | gap | Callum | gap |
| Sat 26 Dec | Aisha | Daniel | gap | Callum | gap |
| Sun 27 Dec | Ben | Grace | gap | Aisha | Daniel |
| Mon 28 Dec | Ben | Grace | gap | Aisha | Daniel |
| Tue 29 Dec | Ben | Grace | gap | Aisha | Daniel |
| Wed 30 Dec | Matteo | gap | Ngaire | Ben | Grace |
| Thu 31 Dec | Matteo | gap | Ngaire | Ben | Grace |
| Fri 1 Jan | Matteo | gap | Ngaire | Ben | Grace |
| Sat 2 Jan | Callum | gap | gap | Matteo | gap |
| Sun 3 Jan | Callum | gap | gap | Matteo | gap |

That is 45 assignments and 27 gaps. On Wednesday 30 December to Friday 1 January, Ngaire is on shift and can work **RC-03**, because RC-03 does not need NCA.

If you do not want to fill all 14 days now, fill at least Monday 21 to Sunday 27 December. The rest will be reported as gaps. The steps below still work, but your numbers will be different.

When you finish, the counts above the grid say **43 covered**, **0 partly covered** and **27 uncovered** (if you filled everything).

### Step 2. Validate

1. Click **Validate** at the top right.
2. Below the grid, the **Validation** section shows "Checked" and the time. On the right, a badge says **Can be published**.
3. Read the groups:
   - There is no **Must fix before publishing** group. There are no hard failures.
   - There is no **Warnings** group. Nobody works off-pattern.
   - **Coverage gaps (27)** lists one finding per gap, for example "RC-02 is uncovered Mon 21 Dec 06:00–18:00 (Day Mon 21 Dec)."
4. Click one gap finding. The grid scrolls to the cell, opens it, and highlights it. Each finding is linked to its cell.

### Step 3. Make a part-shift gap

1. Click **RC-01**, **Thu 24 Dec**, **D**. On Aisha's row (12:00–18:00), click the clock icon.
2. Change **To** to `16:00`. Click **Save**.
3. The badge changes to **Partly covered**. Below the title: "missing 16:00 – 18:00". In the grid, the bar has a red part at the end.
4. Click **Validate**. The gaps now include "RC-01 is partially covered; missing Thu 24 Dec 16:00–18:00 (Day Thu 24 Dec)."
5. Change Aisha's **To** back to `18:00`, and click **Save**. RC-01 is **Covered** again.

This is acceptance test **PAT-08**: an empty desk is **Uncovered**, a half-covered desk is **Partly covered** with the missing time, and a desk without a requirement is not reported.

### Step 4. Make a hard failure on purpose

Now see what happens when the data changes after you made the plan. You will record an absence for Callum, who is assigned on Saturday 2 January.

1. In the left menu, click **Absences**, then **Record absence**.
2. Choose the **Worker** **Callum Fraser · Rail Controllers** and the **Type** **Training (planned)**.
3. Set **From** to `2027-01-02` `00:00` and **Until (not included)** to `2027-01-03` `00:00`.
4. Click **Record absence**. (The plan is a draft, so no published assignment is affected.)
5. Go back to your plan. In the grid, Callum's cell on **Sat 2 Jan**, **D** now shows a small "unavailable" icon next to his name.
6. Click **Validate**. The badge now says **1 hard failure**. A new group appears: **Must fix before publishing (1)**: "Callum Fraser is unavailable Sat 02 Jan 00:00–Sun 03 Jan 00:00, which overlaps the RC-01 assignment Sat 02 Jan 06:00–18:00."
7. This plan cannot be published now. To fix it, you would remove Callum's assignment on that day, or the absence would have to change.

Undo the test absence:

8. Go to **Absences**. On Callum's row, click **Cancel**. A message says "Absence cancelled. It stays in the history."
9. Go back to the plan and click **Validate**. The badge says **Can be published** again.

### Step 5. Read the Coverage page

1. In the left menu, click **Coverage**. The page shows one week, from Monday, for all pods. At the top: three counts, **Covered**, **Partly covered** and **Uncovered**.
2. The page uses **published** plans only. Click the right arrow (**Next week**) to see 21 to 27 December. The **Rail Control Pod** rows are **Uncovered**: your draft does not count yet.
3. Click the left arrow to go back to the current week (14 to 20 December). Look at these cells:

| Where | What you see | Why |
|---|---|---|
| **Rail Control Pod**, RC-03 on most days | **Uncovered** | The published Rail plan (7 to 20 December) has gaps on RC-03. They were confirmed with a reason. |
| **Systems Pod**, IS-01, **Fri 18 Dec**, **N** | Liam O'Connor's name, and "Missing 18:00 – 06:00 +1" | Liam is assigned, but he is sick. An assignment that clashes with an absence does not count. |
| **Admin Pod**, AD-01 and AD-02 | **Uncovered** every day in the **BD** columns | The Admin team has no plan. On weekends, it is also the known limitation of [tutorial 31](31-coverage-requirements.md). |
| **Safety Pod**, HS-02 | **Not required** | HS-02 has no coverage requirement. |

4. Untick some pods to make the grid smaller. For example, tick only **Port Yards Pod**.
5. Click the left arrow once more (7 to 13 December). On **YD-01**, **Wed 9 Dec** to **Fri 11 Dec**, **D**, the page says **Uncovered**. But the published Yard Planners plan has **no** gap there. Why? Crew D's planner, Olivia, starts only on 14 December. So no Yard Planner was expected on those Day shifts, the plan did not get those shifts, and validation had nothing to check. The Coverage page checks every shift on every date, so it shows the gap.

## What just happened

- Validation checked all ten rules on all assignments with current data, and grouped the findings.
- A change in the data (an absence) turned a valid assignment into a hard failure. Validation found it.
- The Coverage page showed the whole site from published plans, including gaps that no plan contains.
- Nothing here is calculated by the screen. Every state comes from the server.

## When something goes wrong

| Problem | What it means | What to do |
|---|---|---|
| A hard failure appears that was not there before | The data changed: a new absence, an ended qualification, a team change, or another team's publication. | Click the finding to open the cell. Remove or change the assignment. |
| The Coverage page does not show your plan | Your plan is a draft. The Coverage page shows published plans only. | Publish the plan ([tutorial 64](64-publish-a-plan.md)), or look at the counts in the planner. |
| The Coverage page shows gaps on days that no team works | The requirement applies to every occurrence of the shift. | Check whether this is the known weekend limitation, or a desk without a plan. |

## Remember

- **Validate** checks the whole plan with **current** data. Run it again before you publish.
- **Must fix** blocks publication. **Warnings** do not. **Coverage gaps** must be confirmed.
- **Partly covered** lists the missing times. Absent workers do not count as cover.
- The **Coverage** page shows published plans only, for every shift on every date.

## Next

[64. Publish a plan](64-publish-a-plan.md)
