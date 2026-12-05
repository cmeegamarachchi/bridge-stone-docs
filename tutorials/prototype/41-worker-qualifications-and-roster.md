# 41. A worker's qualifications and roster

| | |
|---|---|
| **Sign in as** | Jordan Lee (administrator) |
| **Time** | 25 minutes |
| **Use cases** | [MIN-04 Record qualifications](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/minor/MIN-04-add-a-worker-and-record-qualifications.md), [MIN-08 Give a worker a work arrangement](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/minor/MIN-08-give-a-worker-a-work-arrangement.md) |
| **Acceptance tests** | PAT-03 Qualification validation, PAT-04 Work arrangement and staggered teams |
| **Before you start** | [21. Work arrangements and crews](21-work-arrangements-and-crews.md), [30. Qualifications](30-qualifications.md), [40. Workers and team membership](40-workers-and-team-membership.md) |
| **Changes the data** | Yes. You give Noah Singh qualifications and a work arrangement, and you record a renewal for Jarrah Williams from 11 January 2027. |

## What you will learn

- How a worker's qualifications are recorded with dates.
- Why a renewal is a **new** record, not a longer old one.
- How to give a worker a work arrangement and an anchor date, and put them in a crew.
- How to check the result in the 28-day preview.

## The idea

### Qualifications with dates

A **worker qualification** says that a worker holds a qualification **from** a date **until** a date (or open). The end date is **included**: the qualification is valid on that day.

The history must show exactly when each qualification was valid. So when a certificate is renewed, you **add a new record**. You do not make the old record longer. If there was a time between the old end and the new start, that time stays visible as a gap.

The sample data has three examples:

| Worker | Qualification | Records | What it tests |
|---|---|---|---|
| Jarrah Williams (IS Team, crew D) | ISC IS Controller Authorisation | 1 Jul 2026 – **20 Dec 2026** | Expires during the plans. Jarrah can work the Day of 20 December at IS-01, but **not** the Night of 20 December, because that night ends on 21 December. |
| Ngaire Thompson (Rail Controllers, crew C) | NCA Network Control Authorisation | 1 May 2024 – **31 Oct 2026** | Expired before the plans. Ngaire cannot work RC-01 or RC-02. She can work RC-03, which does not need NCA. |
| Wiremu Parata (Health and Safety, crew D) | FAD Advanced First Aid | 16 Nov 2023 – 15 Nov 2026, **and** from 7 Dec 2026 | A renewal with a gap. Wiremu could not work HS-01 from 16 November to 6 December. |

### A work arrangement for a worker

A worker gets a work arrangement **for a period** (from a date, until a date or open) and with an **anchor date** (a date that is cycle day 1 for this worker). The rules are:

- A worker's work arrangement periods must not overlap.
- To change a worker's pattern, end the current record and add a new one. The old one stays in the history.
- To put a worker in a **crew**, give them the same arrangement and anchor date as the other crew members.

The anchor dates of the four 3D-3N-6O crews are:

| Crew | Anchor date |
|---|---|
| A | Mon 30 Nov 2026 |
| B | Thu 3 Dec 2026 |
| C | Sun 6 Dec 2026 |
| D | Wed 9 Dec 2026 |

## Try it

### Step 1. Read the examples

1. Sign in as **Jordan Lee**.
2. In the left menu, click **Workers**. Click **Wiremu Parata**.
3. Click the tab **Qualifications**. The text says: "A renewal is a new record, so the history shows when each qualification was valid."
4. Find the two **FAD · Advanced First Aid** records:
   - "16 Nov 2023 – 15 Nov 2026" with the badge **Ended**;
   - "From 7 Dec 2026" with the badge **Active**.
5. Close the panel. Open **Jarrah Williams**. On the **Qualifications** tab, **ISC** shows "1 Jul – 20 Dec 2026" and the badge **Active**. It is still valid today, but it ends soon.
6. Click **Overview** in the left menu. Under **Setup health**, **Qualifications expiring soon** lists Jarrah's ISC.

### Step 2. Record a renewal

Jarrah passes the controller authorisation again. The new certificate is valid from **Monday 11 January 2027**.

1. Go back to **Workers** and open **Jarrah Williams**. Click the tab **Qualifications**.
2. Click **Record qualification**.
3. Choose **ISC · IS Controller Authorisation**. Set **Valid from** to `2027-01-11`. Leave **Valid until (included)** empty.
4. Click **Save**.

Jarrah now has two ISC records: one ending on 20 December 2026, and one starting on 11 January 2027 (**Starts later**). Between them, from 21 December to 10 January, Jarrah does not hold ISC. Supervisors will see Jarrah as **Not eligible** for IS-01 in that time.

### Step 3. Give Noah his qualifications

Noah Singh (from [tutorial 40](40-workers-and-team-membership.md)) has finished his induction and his safeworking courses. His network authorisation will be valid only when he joins the Rail Controllers.

1. Open **Noah Singh** and click the tab **Qualifications**.
2. Click **Record qualification** four times, once for each of these. For each one, set **Valid from** to `2027-01-04` and leave **Valid until** empty:
   - **OCI · Operations Centre Induction**
   - **ERP · Emergency Response Procedures**
   - **RSW · Rail Safeworking Rules**
   - **TMS · Train Management System Operator**
3. Click **Record qualification** once more. Choose **NCA · Network Control Authorisation**, set **Valid from** to `2027-01-18`, and leave **Valid until** empty.

Noah now holds everything that RC-01 and RC-02 need (OCI, RSW, TMS, NCA), from 18 January 2027.

### Step 4. Give Noah a work arrangement

Noah will join **crew D** of the Rail Controllers, so that crew D has two controllers, like crews A, B and C.

1. In Noah's panel, click the tab **Roster**. It says: "No work arrangement: the worker has no expected shifts (not the same as Off)."
2. Below, the box **Next 28 days** shows a **?** chip on every day. That means "no work arrangement", not Off.
3. Click **Give work arrangement**.
4. Choose **3D-3N-6O**. The cycle strip appears, with day 1 marked.
5. Set **From** to `2027-01-04` and leave **Until** empty.
6. Set **Anchor date (cycle day 1)** to `2026-12-09`, the anchor date of crew D. The hint says: "It may be before or after the start date."
7. Click **Save**.

### Step 5. Check the preview

The **Roster** tab now shows the record "3D-3N-6O, anchor 9 Dec 2026" with the dates "From 4 Jan 2027". Look at **Next 28 days**:

- Up to Sunday 3 January, the chips are still **?**. Noah has no work arrangement before 4 January.
- From Monday 4 January, the pattern of crew D starts:

| Date | Expected | Cycle day |
|---|---|---|
| Mon 4 Jan | D | 3 |
| Tue 5 to Thu 7 Jan | N | 4 to 6 |
| Fri 8 to Wed 13 Jan | O | 7 to 12 |
| Thu 14 to Sat 16 Jan | D | 1 to 3 |
| Sun 17 Jan | N | 4 |

(If your preview ends before some of these dates, open **Expected shifts**, choose **Graduate Controllers**, and click **Later**.)

Noah's rows will look the same as **Callum Fraser**'s (crew D) on the **Expected shifts** page. That is how you can check that a new worker is in the right crew.

## What just happened

- You recorded a renewal as a new record. The gap between the two records is visible, and the system uses it when it checks eligibility.
- You gave a new worker qualifications that start on different dates.
- You put the worker in crew D by giving him crew D's anchor date. There is no crew record to change.

## When something goes wrong

| Message or problem | What it means | What to do |
|---|---|---|
| "... is inactive and cannot be given to a worker." | You chose an inactive qualification, such as LTC. | Choose an active qualification. |
| The system refuses a work arrangement | The new period overlaps an existing work arrangement of this worker. | **End** the current record first (the last day it applies), then add the new one from the next day. |
| A worker is in the wrong crew | The anchor date is wrong. | End the record and add a new one with the correct anchor date. Check the result on **Expected shifts**. |
| A new worker has **?** chips | The worker has no work arrangement on those dates. | Give a work arrangement that covers those dates. |

## Remember

- Qualifications have dates. The end date is included.
- A renewal is a **new** record. Gaps stay visible.
- A worker's roster is a work arrangement **plus** an anchor date, for a period. The same arrangement and anchor date make a crew.
- **?** means "no work arrangement". It is never treated as Off.

## Next

[50. Accounts and roles](50-accounts-and-roles.md)
