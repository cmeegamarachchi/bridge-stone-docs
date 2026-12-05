# A3. The ten planning rules

The system checks every assignment, and every plan, against ten rules. The same rules are used in three places:

- when you open a cell and see the list of workers (**Eligible** or **Not eligible**);
- when you click **Validate**;
- when you **Publish** (the plan is validated again).

**Hard** rules block an assignment and block publication. **Warnings** do not block. Coverage gaps (PVR-10) must be confirmed, with a reason, when you publish.

| Rule | Name | Kind | In plain words | Where you see it in the worker list | Example in the sample data | How to fix it |
|---|---|---|---|---|---|---|
| PVR-01 | No overlapping worker assignments | Hard | A worker cannot be at two desks at the same time. This is checked in the plan and against all published plans. | **No conflicts** ✗ | Callum at RC-01 and RC-02 on the same Day ([61](61-assign-workers-to-desks.md)). | Choose another worker, or change the times. |
| PVR-02 | No overlapping desk assignments | Hard | A desk can have only one worker at a time. This is checked in the plan and against other teams' published plans. | **No conflicts** ✗ | Ben at HS-01 when Fatima is already there in the Health and Safety plan ([61](61-assign-workers-to-desks.md), step 7). | Choose another desk or time. |
| PVR-03 | Mandatory desk qualifications held | Hard | The worker holds every qualification that the desk requires, for the whole assignment. | **Qualifications** ✗ | Ngaire at RC-01 (NCA expired). Jarrah at IS-01 on the Night of 20 Dec (ISC ends before the night ends). | Choose a qualified worker. The administrator records a renewal. |
| PVR-04 | No assignment during absence | Hard | The worker is not absent during the assignment. | **Available** ✗ | Hannah at IS-02 on 5 Jan (annual leave). Liam on the Night of 18 Dec (sick). | Remove or replace the assignment. In a published plan, create a revision ([71](71-late-absence-and-revision.md)). |
| PVR-05 | Expected shift under work arrangement | **Warning** | The worker works their expected shift. Otherwise: **off-day work** or **wrong shift**. | Orange **Off**, or the expected shift name | Daniel on an Off day. Hannah (Business Day) on a Night. | Nothing needs fixing. It is recorded with the publication. |
| PVR-06 | Worker belongs to the plan's team | Hard | The worker is in the plan's team at the start of the assignment. | **Other rules** ✗ (usually the worker is not in the list at all) | Ben (Rail Controllers) in a Health and Safety plan. | Use a plan of the worker's team, or transfer the worker ([40](40-workers-and-team-membership.md)). |
| PVR-07 | Assignment within shift instance | Hard | The assignment's times are inside the shift. | **Other rules** ✗ | 05:00 to 12:00 in a Day shift (06:00 to 18:00). | Change the times. |
| PVR-08 | Shift instance within planning period | Hard | The shift date is inside the plan's period. A night that starts on the last day is inside. | **Other rules** ✗ | Adding Mon 4 Jan to a plan that ends on Sun 3 Jan. | Use the plan for that period. |
| PVR-09 | Desk within covered pods | Hard | The desk is in one of the plan's pods. | **Other rules** ✗ | A desk of another pod. | Use a plan that covers that pod. |
| PVR-10 | Required desk coverage | **Warning** (must be confirmed) | Every required desk in the plan's pods is covered for the whole of each of the plan's shifts. | Not in the worker list. In **Coverage gaps**. | RC-03 on most Day shifts. | Assign someone, or confirm the gap and give a reason when you publish ([64](64-publish-a-plan.md)). |

## Things the rules do not check

The prototype does **not** check these. They are future enhancements. The supervisor must use their own judgement.

- Rest time between shifts (for example, a Night straight after a Day).
- Minimum or maximum working hours, overtime and fatigue.
- Fairness between workers.
- Worker preferences and shift swaps.
- Breaks, relief workers and non-desk activities.
- More than one worker at a desk.
