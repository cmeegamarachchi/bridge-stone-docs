# 64. Publish a plan

| | |
|---|---|
| **Sign in as** | Casey Morgan (supervisor), then Daniel Murphy (worker) |
| **Time** | 15 minutes |
| **Use case** | [MAJ-06 Publish a shift plan](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/major/MAJ-06-publish-a-shift-plan.md) |
| **Acceptance tests** | PAT-06 Shift planning and publication, PAT-08 Coverage gaps |
| **Before you start** | [63. Validate the plan and check coverage](63-validate-and-check-coverage.md) |
| **Changes the data** | Yes. You publish the Rail Controllers plan for 21 December to 3 January. |

## What you will learn

- What happens when you publish.
- How to confirm coverage gaps and give a reason.
- Why a publication can be refused even after you validated.
- What changes for workers and for the Coverage page.

## The idea

**Publishing** makes a plan official. Workers can then see it. A published revision **never changes**.

Publishing is always done by a **person**. The system never publishes a plan by itself. When you publish, the system:

1. **validates the plan again**, against the data as it is **now**;
2. **refuses** if there is any hard failure;
3. shows every **coverage gap** and asks you to **confirm each one**, and to give a **reason**;
4. checks that the gaps you confirmed are **exactly** the current gaps (if the data changed while the dialog was open, it refuses and shows the new list);
5. checks that no other published plan of the same team overlaps the period;
6. records who published, when, the revision number, the warnings, the confirmed gaps and the reason, in the plan and in the audit log;
7. if the plan is a revision, marks the previous revision **Superseded**.

All of this happens in one step. Either everything happens, or nothing does.

## Try it

### Step 1. Open the publication dialog

1. Sign in as **Casey Morgan**. Open your draft **Rail Controllers** plan for **21 Dec 2026 – 3 Jan 2027**.
2. Click **Publish**.
3. The dialog **Publish revision 1** opens. It says: "Publishing makes this plan official for workers. It is checked again now, against current data. Nothing is published automatically: you are recorded as the person who published it (Casey Morgan)."
4. The dialog validates the plan. If there were hard failures, it would list them and say "Fix them before publishing", and **Publish** would stay greyed out.

### Step 2. Confirm the gaps

1. The dialog shows **Confirm each coverage gap (27)** (or another number, if you did not fill every day). Each gap has a checkbox and a message, for example "RC-03 is uncovered Mon 21 Dec 06:00–18:00 (Day Mon 21 Dec)."
2. Read the list. Each gap is a time when a required desk will have nobody. You are confirming that you know this.
3. Tick the gaps one by one, or click **Confirm all gaps**.
4. In **Reason for publishing with gaps**, write why. For example:

   `There are not enough controllers for three desks. RC-03 is staffed only when a coordinator is free. Crews C and D are one controller short on RC-02. Track possessions are not planned on those shifts.`

5. **Publish** stays greyed out until every gap is ticked **and** the reason is filled in.

### Step 3. Publish

1. Click **Publish**.
2. A message says "Revision 1 published". The dialog closes.
3. The status badge at the top is now **Published**. Next to it: "Published", the date and time, "by Casey Morgan".
4. The buttons **Add shift**, **Suggested shifts**, **Publish** and **Cancel draft** are gone. There is a new button, **Create revision**.
5. Click any cell. The panel says: "This revision is not a draft, so it cannot change. Create a revision to make changes."

### Step 4. Read the publication record

1. Scroll down to **Revisions**. It says "Published revisions never change (PFR-19)."
2. Revision 1 shows **Published**, the time and your name, and your reason in quotes.
3. Click "27 confirmed gaps". The list opens: each gap with desk, shift and times.

This is acceptance test **PAT-06** (publication records the revision, publisher and time) and **PAT-08** (the confirmed gaps are recorded).

### Step 5. See the effects

1. Click **Coverage**, and click **Next week** to see 21 to 27 December. The Rail Control Pod now shows your assignments. The gaps you confirmed are still **Uncovered**. Confirming a gap does not fill it. It records that you know.
2. Click **Overview**. The **Rail Controllers** card now lists two published plans.
3. Switch to **Daniel Murphy** (worker). Open **My roster**. It shows the current fortnight, 14 to 27 December. From **Thursday 24 December**, Daniel sees his new published assignments:
   - **Thu 24 Dec**: RC-01 06:00 – 12:00 and RC-02 12:00 – 18:00 (the rotation);
   - **Fri 25** and **Sat 26 Dec**: RC-02, Day;
   - **Sun 27 Dec**: RC-02, Night.
4. Click the right arrow (**Next fortnight**). **Mon 28** and **Tue 29 Dec** show RC-02, Night.

Before you published, these days said "No published plan yet."

## What just happened

- The system validated again, recorded the confirmed gaps and your reason, and made the plan official, in one step.
- The plan is now fixed. To change it, you create a revision ([tutorial 71](71-late-absence-and-revision.md)).
- Workers, the Coverage page and the Briefing page now use this plan.

## When something goes wrong

| Message | What it means | What to do |
|---|---|---|
| "This plan has N hard failures. Fix them before publishing." | Validation found hard rule failures. | Close the dialog (**Not now**). Click **Validate**, click each finding, and fix it. |
| "The coverage gaps have changed since you reviewed them. Review and confirm the current gaps." | The data changed while the dialog was open, for example a new absence. | The dialog loads the new list. Read it, confirm again, and publish. |
| "Give a reason for publishing with coverage gaps." | You confirmed gaps but gave no reason. | Write a reason. |
| "Revision N of this team's plan for ... is already published and overlaps this period. Revise that plan instead." | Another plan of the same team is published for an overlapping period. Only one published revision may be in effect. | Cancel this draft. Open the published plan and use **Create revision**. |
| "This revision is out of date: revision N is no longer the published plan, because another revision was published first. Create a new revision from the current published plan." | Two revisions were made from the same published plan, and the other one was published first. | Cancel this draft. Create a new revision from the current published plan. |
| "Only a draft can be published." | The plan is already published, superseded or cancelled. | Nothing to do, or create a revision. |

## Remember

- Only a person publishes. The system records who, when, and why.
- Publishing **validates again**. Hard failures block it.
- Every coverage gap must be **confirmed**, and a **reason** given. Confirming a gap does not fill it.
- A published revision never changes. A change is a new revision.
- After publishing, workers see the plan, and the Coverage page counts it.

## Next

[70. Record absences](70-record-absences.md)
