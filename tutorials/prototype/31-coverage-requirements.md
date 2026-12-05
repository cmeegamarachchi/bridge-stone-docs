# 31. Coverage requirements

| | |
|---|---|
| **Sign in as** | Jordan Lee (administrator) |
| **Time** | 20 minutes |
| **Use case** | [MIN-02 Set desk coverage requirements](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/minor/MIN-02-set-desk-coverage-requirements.md) |
| **Acceptance tests** | PAT-01 Organisational structure, PAT-08 Coverage gaps |
| **Before you start** | [20. Shift definitions](20-shift-definitions.md) |
| **Changes the data** | Yes. You add a temporary night requirement on IS-02 for 11 to 13 January 2027. Taylor Reid's draft plan for the IS Team will then show three more gaps. |

## What you will learn

- What a coverage requirement is, and what "required", "optional" and "gap" mean.
- How to add a temporary requirement with an end date.
- A known limitation of the prototype: Business Day requirements on weekends.

## The idea

A **coverage requirement** says: "this desk must have one person for the **whole** of every occurrence of this shift definition, between these dates".

| Term | Meaning |
|---|---|
| **Required** | A requirement applies to the desk on this shift instance. If nobody is there for part of the shift, that part is a **gap**. |
| **Optional** (shown as **Not required**) | No requirement applies. Someone **may** work there, but an empty desk is never a gap. |
| **Coverage gap** | A required desk that has nobody for all of a shift (**Uncovered**) or part of it (**Partly covered**). |

The sample data has these requirements, all from 1 July 2026 and open:

| Desk | Needs a person on | Meaning |
|---|---|---|
| RC-01, RC-02, YD-01, IS-01, HS-01 | D and N | 24/7 |
| RC-03, YD-02 | D | Days only |
| IS-02, AD-01, AD-02 | BD | Business days |
| HS-02, AD-03 | nothing | Never a gap |

In the prototype, a requirement always needs exactly **one** person. A desk can hold only one person at a time.

### Requirements have dates

A requirement applies to a shift instance when the **shift date** is inside the requirement's dates. This is how you handle a temporary need. **Do not** change the desk, and **do not** add a requirement and delete it later. Instead, add a requirement **with an end date**. The history then shows exactly when the extra cover was needed.

A desk cannot have two requirements for the **same** shift definition in overlapping periods.

### A known limitation: Business Day on weekends

A requirement applies to **every** occurrence of its shift definition, including Saturday and Sunday. The prototype cannot say "weekdays only". So:

- **In a plan**, there is no weekend gap. A new plan gets only the shifts its team is expected to work, and the 5D-2O workers have no BD shift on weekends. So the plan has no weekend BD shift, and validation reports no weekend gap.
- **On the Coverage page**, there are weekend gaps. That page checks every shift on every date, also when no plan uses the date. So IS-02, AD-01 and AD-02 show as **Uncovered** on every Saturday and Sunday.

A fix needs a change to the model (for example, weekdays on a requirement). That is a decision for the product owner.

## Try it

### Step 1. Read the requirements of a desk

1. Sign in as **Jordan Lee**.
2. In the left menu, click **Desks**.
3. Look at the shield icon on each card. **RC-01** shows **D** and **N**. **RC-03** shows only **D**. **HS-02** says **No coverage requirement**.
4. Click the **IS-02** card. The panel opens on the tab **Coverage requirements**. The text says: "The desk needs one person for the whole of every occurrence of these shifts, on these dates (PFR-06)."
5. You see one record: **Business Day**, "From 1 Jul 2026", **Active**.

### Step 2. Add a temporary requirement

The IS Team plans a systems upgrade. During the upgrade, the analyst desk IS-02 needs night cover for three nights: **Monday 11 to Wednesday 13 January 2027**.

1. With the **IS-02** panel open, click **Add requirement**.
2. The dialog says: "For a temporary need, give an end date. Do not change the desk."
3. Choose the **Shift** **Night**.
4. Set **From** to `2027-01-11` and **Until (included)** to `2027-01-13`.
5. Click **Save**.

The list now has two records:

| Record | Dates | Badge |
|---|---|---|
| Night | 11 Jan – 13 Jan 2027 | **Starts later** |
| Business Day | From 1 Jul 2026 | **Active** |

On the desk card, the shield now shows a second chip, **N**, with the label "Night until 2027-01-13" when you move the mouse over it.

### Step 3. See the effect on a plan

The IS Team has a draft plan for 4 to 17 January 2027 (Taylor Reid's draft, PL-IS-3).

1. Switch to **Taylor Reid**.
2. In the left menu, click **Shift plans**. Click the **IS Team** plan with the period **4 Jan – 17 Jan 2027** and the status **Draft**.
3. Scroll to the columns for **Mon 11 Jan**, **Tue 12 Jan** and **Wed 13 Jan**. Look at the **IS-02** row in the **N** (Night) columns.
4. These three cells now say **Uncovered**. Before your change they said **Not required**.
5. Click **Validate**. Under **Coverage gaps**, you now see three new findings, for example "IS-02 is uncovered Mon 11 Jan 18:00–Tue 12 Jan 06:00 (Night Mon 11 Jan)."

The administrator changed **what the desk needs**. The supervisor's plan did not change, but the check of the plan did. Taylor now knows that someone with the ISS qualification must be found for those nights.

### Step 4. See the weekend limitation

1. Switch back to **Jordan Lee** (or stay as Taylor: supervisors can also read coverage).
2. In the left menu, click **Coverage**.
3. Clear every pod except the **Admin Pod** (untick the other pods).
4. Look at **AD-01** and **AD-02** on **Saturday** and **Sunday**. They are **Uncovered** in the **BD** columns. This is the limitation described above. No plan exists for the Admin team, so they are also uncovered on weekdays.

## What just happened

- You added a coverage requirement with an end date. It starts later, so today nothing changes.
- The draft plan of another person showed new gaps at once. The system checks plans against **current** data.
- You saw that the Coverage page can show gaps that a plan does not have, because the page checks every shift on every date.

## When something goes wrong

| Problem | What it means | What to do |
|---|---|---|
| The system refuses the requirement | The desk already has a requirement for this shift that overlaps the dates. | End the old requirement first, or change the dates. |
| A desk shows gaps on days that nobody works | The requirement applies to every occurrence of the shift, including weekends. | This is the known limitation. A supervisor confirms the gap, or the product owner decides on a model change. |
| A desk never shows a gap | It has no coverage requirement. That may be correct (HS-02, AD-03, TR-01). | If the desk must be staffed, add a requirement. |

## Remember

- A coverage requirement is: this desk, this shift, these dates, one person for the whole shift.
- Without a requirement, the desk is optional and never a gap.
- For a temporary need, add a requirement **with an end date**.
- The system checks plans against current requirements. A change by the administrator shows up in every affected plan.

## Next

[40. Workers and team membership](40-workers-and-team-membership.md)
