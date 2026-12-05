# 91. History and the audit log

| | |
|---|---|
| **Sign in as** | Jordan Lee (administrator), or Quinn Harper (auditor) |
| **Time** | 20 minutes |
| **Use case** | [MIN-14 Review history and the audit trail](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/minor/MIN-14-review-history-and-the-audit-trail.md) |
| **Acceptance test** | PAT-14 Audit and history |
| **Before you start** | It helps if you have done some earlier tutorials, so that you can find your own changes. |
| **Changes the data** | No |

## What you will learn

- The three places where the system keeps history.
- How to read the audit log: who, when, what, before, after and why.
- How to answer typical questions about the past.

## The idea

The system never forgets. It keeps history in three ways:

| Kind of history | Where you see it | Example |
|---|---|---|
| **Records with dates** | The lists of team memberships, qualifications, work arrangements, requirements and supervisor allocations. Old records show **Ended**. | Noah's two team memberships. Wiremu's two first aid records. |
| **Plan revisions** | The **Revisions** section of every plan. Superseded revisions stay readable, with their reason and confirmed gaps. | The IS Team plan for 7 to 20 December has revisions 1 and 2 (and 3, if you did tutorial 71, step 9). |
| **The audit log** | **Audit log** in the left menu. One entry for every change. | "shift plan published", by Taylor Reid, with the reason. |

The **audit log** is **append-only**: the application can add entries, but nobody can change or delete them. Not even an administrator. Each entry is written in the same step as the change itself, so a change without an entry cannot happen.

Each entry has:

| Field | Meaning |
|---|---|
| **When** | The time of the change, in the organisation's time zone. |
| **Who** | The account that made the change. |
| **What** | The action (for example "shift plan published") and the kind of record (for example `ShiftPlan`). |
| **Before** and **After** | The values that changed, where this applies. Click the row to see them. |
| **Reason** | The reason, where one was given: for example for a transfer, or for publishing with gaps. |

> **Privacy.** For absences, the audit log records the absence type, but **never** the notes.

## Try it

### Step 1. Open the audit log

1. Sign in as **Jordan Lee**.
2. In the left menu, click **Audit log**. The page says: "Every change: who made it, when, the values before and after, and the reason. Entries are never changed or deleted."
3. The newest entries are at the top, 50 per page. Use **Older** and **Newer** to move between pages. The bottom left shows, for example, "1–50 of 1234".

### Step 2. Find a publication and its reason

1. At the top right, choose the area **Shift plans**.
2. Find an entry **shift plan published**. The **Reason** column shows the reason that the supervisor gave for the gaps.
3. Click the row. The **After** values show the revision number, the number of assignments, the number of warnings and the number of confirmed gaps.
4. Find an entry **shift plan superseded**. Its **Before** says status `published`, and its **After** says status `superseded`, and which plan replaced it.

### Step 3. Find a transfer

1. Choose the area **Team memberships**.
2. If you did [tutorial 40](40-workers-and-team-membership.md), find **team membership transferred** for Noah Singh. Click it. **Before** shows the old team. **After** shows the new team and its first day. The reason is "Graduate training completed; joins crew D."

### Step 4. Find withdrawn assignments and absences

1. Choose the area **Assignments**. If you did [tutorial 71](71-late-absence-and-revision.md), find **assignment cancelled**: Mei's assignment, withdrawn in the revision.
2. Choose the area **Absences**. Find **absence created**. Click it. **After** shows the worker, the type (for example "Sick Leave"), the times, and how many published assignments were affected. There is no note.

### Step 5. Answer questions about the past

Use the three kinds of history to answer these questions. They are the questions of acceptance test **PAT-14**.

| Question | Where to look |
|---|---|
| Which team was Noah Singh in on 10 January 2027? | **Workers** › Noah Singh › **Teams** tab. |
| Which qualifications did Wiremu Parata hold on 1 December 2026? | **Workers** › Wiremu Parata › **Qualifications** tab. (Answer: no FAD. His old certificate ended on 15 November, and the new one started on 7 December.) |
| What was Crew D's expected shift on a date? | **Expected shifts**, or the worker's **Roster** tab. |
| Which desks needed cover on the Night of 11 January 2027? | **Desks** › each desk › **Coverage requirements**. (If you did tutorial 31, IS-02 is one of them.) |
| Who was assigned to IS-01 on the Night of 22 December, in each revision? | **Shift plans** › IS Team, 21 Dec – 3 Jan › **Revisions**. Open revision 1 (Mei) and revision 2 (Liam). |
| Who published the Rail Controllers plan, and which gaps did they confirm? | The plan's **Revisions** section: name, time, reason, and the list of confirmed gaps. The **Audit log** has the same, with the time. |

## What just happened

- You found every kind of change in the audit log, with its author, time and reason.
- You answered questions about the past from records with dates and from old revisions.
- You did not need to ask anyone. The history is in the system.

## Remember

- Three kinds of history: **records with dates**, **plan revisions** and the **audit log**.
- The audit log is append-only. Nobody can change or delete an entry.
- Absence notes never appear in the audit log.
- To answer "who decided this, and why?", look at the plan's **Revisions** and the **Audit log**.

## Next

You have finished the tutorials. Use the appendices as a reference:

- [A1. The sample data at a glance](A1-sample-data-at-a-glance.md)
- [A2. Glossary](A2-glossary.md)
- [A3. The ten planning rules](A3-the-ten-planning-rules.md)
- [A4. Acceptance tests and where to see them](A4-acceptance-tests.md)
