# M3. Notes, planned hours and day notes

| | |
|---|---|
| **Sign in as** | Iris Hurst (supervisor of Train Control Team 1) |
| **Time** | 15 minutes |
| **Requirements** | REQ-67, REQ-68, REQ-61, REQ-75, REQ-84 |
| **Before you start** | [M2. Give codes](02-give-codes.md) |
| **Changes the data** | Yes. You add a cell note, planned hours and a day note in January 2027. |

## What you will learn

- How to open a cell's details with **F2**.
- How to add a **note** to one cell, and when to use **planned hours**.
- How to add a **day note** for a whole date, for your team or for the department.
- Who can see notes.

## The idea

The code says what a person does. Sometimes the supervisor needs to say a little more:

- a **cell note**, for one person on one day: "late start", "to start on North", or the trainer's name for a trainee. Rosters does not record who trains whom; a note is the place for it;
- **planned hours**, when a person works a different number of hours than the code's shift, for example a short day. The code stays the same. Reports use these hours instead of the shift's hours;
- a **day note**, for a whole date: "Network outage 10:00 to 12:00", "Fire drill". A day note is for the whole department, or for one team.

Notes are part of the draft. Only people who may read the draft see them: supervisors and superintendents. Workers do not see notes.

Rosters plans; it does not record what actually happened. Planned hours are still a plan, for example "leaves at 04:00 for a medical appointment". They are not a time sheet.

## Try it

Open the Train Control roster for **4 Jan – 17 Jan 2027**, **2 weeks**.

### Step 1. Open a cell's details

1. Click **Finley Rudd**'s cell on **Sunday 10 January**.
2. Press **F2** (or click **Cell details** in the toolbar). A panel opens on the right. It shows:
   - the name and the date;
   - the code, with a badge: **Draft**, **Published** or **Changed**;
   - where the value comes from, as in the tooltip;
   - the fields **Note** and **Planned hours**, and the button **Save note and hours**;
   - the **Cover** section and **Swap with** ([M4](04-cover-extra-shifts-and-swaps.md));
   - **Back to the rotation's value**.

### Step 2. Add a note

1. In **Note**, type `Breaks for Cape and Dampier`.
2. Click **Save note and hours**. A message says **Cell saved**.
3. Close the panel (press **Esc**).

The cell now has a small **note** icon in its top left corner. Hold the mouse over it: the tooltip ends with "Note: Breaks for Cape and Dampier".

### Step 3. Record planned hours

Hayden Hale works a night shift on **Wednesday 13 January**, but must leave at 04:00, so the shift is 10 hours, not 12.

1. Click **Hayden Hale**'s cell on **Wednesday 13 January** (`N`) and press **F2**.
2. In **Planned hours**, type `10`.
3. In **Note**, type `Leaves at 04:00`.
4. Click **Save note and hours** and close the panel.

The cell shows a small **10h** in its bottom right corner. The tooltip shows "Planned hours: 10" and "Note: Leaves at 04:00".

To remove planned hours, open the details again, empty the field and save. The cell then uses the shift's hours again.

### Step 4. Add a day note

1. Click the column header of **Monday 11 January**. A dialog opens: **Mon, 11 Jan 2027**, "Calendar entries and notes for this day."
2. It lists the calendar entry **School holidays**, and **No notes.**
3. In **New note**, type `Network outage 10:00 to 12:00: manual working`.
4. **For** shows **Team 1**. A supervisor writes day notes for the teams they supervise. Only someone who may edit the whole department, such as the superintendent, also sees **Everyone in the department**.
5. Click **Add note**. The note appears in the list, with "Team 1" under it.
6. Close the dialog.

Hold the mouse over the header of 11 January: the tooltip now ends with "Note: Network outage 10:00 to 12:00: manual working".

To remove a day note, open the day again and click the bin icon next to it. You can remove only notes that you may edit.

## What just happened

- You added a note to one cell, and planned hours to another. The codes did not change.
- You added a day note for Team 1.
- All three are part of the draft: supervisors and superintendents see them; workers do not.

## When something goes wrong

| Message | What it means | What to do |
|---|---|---|
| The fields are greyed out, with "You cannot change this person's roster." | The person is in a team you do not supervise. | Ask that team's supervisor or the superintendent. |
| **Everyone in the department** is not offered | Only people who may edit the whole department write notes for everyone. | Write the note for your team, or ask the superintendent. |
| "You do not have permission for this (Roster.Edit)" | You tried to add or remove a note for a team you do not supervise. | Choose your own team in **For**. |

## Remember

- **F2** opens a cell's details: note, planned hours, cover and swap.
- Planned hours change the hours, not the code. Use them only when they differ from the shift.
- Click a column header for the day's calendar entries and day notes.
- Notes are for people who read the draft. Workers do not see them.

## Next

[M4. Cover: extra shifts and swaps](04-cover-extra-shifts-and-swaps.md)
