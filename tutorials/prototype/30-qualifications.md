# 30. Qualifications

| | |
|---|---|
| **Sign in as** | Jordan Lee (administrator) |
| **Time** | 20 minutes |
| **Use case** | [MIN-03 Manage qualifications and desk requirements](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/minor/MIN-03-manage-qualifications-and-desk-requirements.md) |
| **Acceptance test** | PAT-03 Qualification validation |
| **Before you start** | [10. Organisation, teams, pods and desks](10-organisation-teams-pods-and-desks.md) |
| **Changes the data** | Yes. You add one qualification and two requirements on the new desk TR-01. No plan changes. |

## What you will learn

- What the qualification catalogue is.
- How a desk requires qualifications, and why each requirement has dates.
- The rule that the system checks: a worker must hold **every** required qualification for the **whole** assignment.
- What an inactive qualification is.

## The idea

There are three separate records:

```mermaid
flowchart LR
    Q["Qualification<br/>(catalogue entry)<br/>NCA, Network Control Authorisation"]
    DQ["Desk qualification requirement<br/>RC-01 requires NCA<br/>from 1 Jul 2026, open"]
    WQ["Worker qualification<br/>Daniel holds NCA<br/>from 1 Jul 2026, open"]
    DQ --> Q
    WQ --> Q
```

- A **qualification** is an entry in the organisation's catalogue. It has a **code** (for example NCA), a **name** and a description. The sample data has 18.
- A **desk qualification requirement** says that a desk needs a qualification **during a date range**. Every requirement is **mandatory** in the prototype.
- A **worker qualification** says that a worker holds a qualification during a date range. [Tutorial 41](41-worker-qualifications-and-roster.md) covers it.

### The rule

A worker is qualified for a desk only if they hold **every** qualification that the desk requires, for the **whole** of the assignment. This is rule **PVR-03**, a hard rule.

"The whole of the assignment" matters for night shifts. Jarrah Williams holds ISC (needed for IS-01) **until Sunday 20 December**. The Night of 20 December ends at 06:00 on **Monday 21 December**. At that moment Jarrah no longer holds ISC. So Jarrah is qualified for the Day of 20 December, but **not** for the Night of 20 December.

### Requirements have dates

A requirement starts on one date and may end on another. This lets the site change what a desk needs without rewriting history. For example, if RC-01 needs a new authorisation from 1 March, you add a requirement that starts on 1 March. Plans before 1 March are not affected.

To stop a requirement, you **end** it. You give the last day on which it applies. The record stays in the history.

### Inactive qualifications

An **inactive** qualification cannot be given to a worker or required by a desk again. Existing records keep their meaning. The sample data has one: **LTC Legacy Train Control**, replaced by TMS.

### Held but not required

A worker can hold a qualification that no desk requires. It has no effect on planning. Priya Nair holds **CYB** Cyber Incident Response, but no desk requires it.

## Try it

### Step 1. Read the catalogue

1. Sign in as **Jordan Lee**.
2. In the left menu, click **Qualifications**.
3. The table lists 18 qualifications. Type `LTC` in the search box. **LTC Legacy Train Control** has the badge **Inactive**.
4. Clear the search.

### Step 2. Add a qualification

The simulator room needs a new qualification.

1. Click **New qualification**.
2. Enter the **Code** `SIM`, the **Name** `Rail Simulator Trainer` and the **Description** `Can run training sessions on the rail simulator.`
3. Click **Save**.

### Step 3. See what a desk requires

1. In the left menu, click **Desks**.
2. Click the **RC-01** card. A panel opens on the right, with two tabs.
3. Click the tab **Qualifications**. The text says: "Every worker at this desk must hold these qualifications for the whole assignment (PVR-03)."
4. You see four records: OCI, RSW, TMS and NCA. Each shows its dates ("From 1 Jul 2026", which means it has no end) and the badge **Active**.
5. Close the panel.

### Step 4. Make TR-01 require qualifications

1. Click the **TR-01** card (the simulator desk from [tutorial 10](10-organisation-teams-pods-and-desks.md)).
2. Click the tab **Qualifications**. There are no records yet.
3. Click **Require qualification**.
4. Choose **OCI · Operations Centre Induction**. Leave **From** as today, and leave **Until (included)** empty. Click **Save**.
5. Click **Require qualification** again. Open the list and look for LTC. It is **not** in the list, because it is inactive.
6. Choose **SIM · Rail Simulator Trainer**. Set **From** to `2027-01-04`. Leave **Until** empty. Click **Save**.

The list now has two records:

| Record | Badge |
|---|---|
| SIM · Rail Simulator Trainer, "From 4 Jan 2027" | **Starts later** |
| OCI · Operations Centre Induction, "From" today | **Active** |

So from 4 January 2027, a worker at TR-01 must hold both OCI and SIM.

### Step 5 (optional). End a requirement

1. On the OCI record, click **End**.
2. The dialog says: "The record stays in the history. The end date is the last day it applies."
3. Read the dialog and click **Cancel**. Leave the requirement in place.

## What just happened

- You added a qualification to the catalogue, and two requirements to a desk. One starts today. One starts in the future.
- No worker holds SIM yet. That is fine: TR-01 has no coverage requirement, so nobody must sit there. If a supervisor tried to put a worker without SIM at TR-01 after 4 January, the system would show the worker as **Not eligible**.

## When something goes wrong

| Message | What it means | What to do |
|---|---|---|
| "... is inactive and cannot be required by a desk." | You chose an inactive qualification. | Choose an active one, or make the qualification active again. |
| The system refuses a requirement | The desk already requires this qualification in an overlapping period. | End the old requirement first, or choose dates that do not overlap. |

## Remember

- Three records: the **qualification** (catalogue), the **desk requirement** (with dates) and the **worker qualification** (with dates).
- Every requirement is mandatory. A worker needs **all** of them, for the **whole** assignment, also across midnight.
- Records with dates are never edited in place. You **end** a record and add a new one.
- Inactive qualifications cannot be used again, but old records keep their meaning.

## Next

[31. Coverage requirements](31-coverage-requirements.md)
