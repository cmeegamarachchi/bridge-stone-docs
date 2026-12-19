# M7. The superintendent's view

| | |
|---|---|
| **Sign in as** | Blair Upton (superintendent of Train Control) |
| **Time** | 15 minutes |
| **Requirements** | REQ-14 to REQ-16, REQ-70, REQ-108, REQ-117, CHK-05 |
| **Before you start** | [M6. Publish and versions](06-publish-and-versions.md) |
| **Changes the data** | Yes. You change the superintendent's own cell on 26 January 2027. |

## What you will learn

- What the superintendent may do that a supervisor may not.
- How the superintendent's own row works, and how a public holiday shows on a Monday-to-Friday rotation.
- How to check and publish the **Department staff**.

## The idea

Each department has one **superintendent** at a time. In Train Control it is **Blair Upton**. The superintendent:

- sees and edits **every team's** roster in the department, and publishes any of them;
- writes day notes for **everyone in the department**;
- records swaps between teams ([M4](04-cover-extra-shifts-and-swaps.md));
- is **not a member of a team**. Their row is under **Department staff**, above the teams, and they follow their own rotation. Blair follows **Monday to Friday** on the **Business day** shift (`B`, 08:00 to 16:00).

The people outside the teams are published as their own part, **Department staff**, like a team.

A Monday-to-Friday rotation is **off on public holidays**. On such a day the cell shows the department's **public holiday code** (`PH` in Train Control) instead of `B`.

## Try it

Sign in as **Blair Upton**. Open the Train Control roster for **4 Jan – 17 Jan 2027**, **2 weeks**.

### Step 1. See what Blair may do

1. No row is hatched: Blair may edit every team.
2. Click **Publish**. The **Team** list has **Department staff**, **Team 1**, **Team 2**, **Team 3** and **Team 4**. Click **Cancel**.
3. Click the header of any day. **For** offers **Everyone in the department** as well as each team. Close the dialog.

### Step 2. Check the department staff

1. Click **Checks**. In the list at the top, choose **Department staff**.
2. **Block publication (0)**. Under **Warnings**, the **CHK-13** findings say "Blair Upton is on the business day shift with no allocation." Blair's working days still hold the expected code `B`.
3. Close the panel.

### Step 3. Fix a public holiday

1. Click **Later** (›) twice, so that the period is **18 Jan – 31 Jan 2027**.
2. **Tuesday 26 January** is **Australia Day**, a public holiday: its column header has a mark, and its tooltip says "Public holiday: Australia Day".
3. Blair's cell on 26 January shows `D` in **bold**: someone set it by hand when the workbook was imported. Hold the mouse over it: **Set by a supervisor**.
4. Click **Checks** (choose **Department staff** if needed). There is a warning: **CHK-05 Not rostered on this shift**, "Blair Upton has D but is not rostered on the day shift. Mark it as a swap or an extra shift." Blair's rotation has no shift on a public holiday, and `D` is a Day-shift code.
5. Close the panel. Click Blair's cell on 26 January and press **Delete**.
6. The cell shows `PH`. Its tooltip says **Public holiday**: the value now comes from the calendar and the department's public holiday code. The **Checks** button shows **No problems**.

### Step 4. Publish the department staff

1. Click **Publish**. Choose **Department staff** in **Team**.
2. Set **From** to **4 January 2027** and **Until (included)** to **31 January 2027**.
3. The dialog says **Version 2: 1 person, 28 days of which 28 changed since the last publication.** The warnings are Blair's **CHK-13** findings.
4. Tick the box, and click **Publish**. A message says **Published version 2**.

## What just happened

- You saw that the superintendent edits and publishes every team, and writes notes for the whole department.
- You saw the superintendent's own row, outside the teams, on a Monday-to-Friday rotation.
- You removed a hand-set code on a public holiday. The cell went back to the public holiday code, and the warning disappeared.
- You published the **Department staff** as their own part of the roster.

## When something goes wrong

| What you see | What it means | What to do |
|---|---|---|
| **Department staff** is not in the **Team** list | You are not the superintendent of this department. | Ask the superintendent, or an administrator. |
| A Monday-to-Friday person shows `B` on a public holiday | The day is not in the organisation's calendar as a public holiday. | Ask the administrator to add it ([N1](../minor/01-organisation-and-calendar.md)). |
| A public holiday shows nothing instead of `PH` | The department has no public holiday code. | Ask the administrator to set it in the department settings ([N5](../minor/05-departments-and-settings.md)). |

## Remember

- The superintendent edits and publishes **every team** of the department, and the **Department staff**.
- The superintendent is not in a team, and follows their own rotation.
- A Monday-to-Friday rotation is off on public holidays; the cell shows the department's public holiday code.

## Next

[M8. My roster: the worker's view](08-my-roster.md)
