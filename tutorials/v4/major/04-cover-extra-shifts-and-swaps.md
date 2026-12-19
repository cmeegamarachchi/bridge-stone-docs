# M4. Cover: extra shifts and swaps

| | |
|---|---|
| **Sign in as** | Iris Hurst (supervisor of Team 1), then Blair Upton (superintendent) |
| **Time** | 20 minutes |
| **Requirements** | REQ-98 to REQ-101, CHK-05, CHK-06; [section 20](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#20-cover-swaps-extra-shifts-and-acting-supervisors) |
| **Before you start** | [M2. Give codes](02-give-codes.md), [M3](03-notes-hours-and-day-notes.md) (for the cell details panel) |
| **Changes the data** | Yes. You record an extra shift and a swap in January 2027. |

## What you will learn

- What a **cover mark** is, and the two kinds: **extra shift** and **swap**.
- How Rosters asks for a mark when you give work on a day off.
- How to record a swap between two people, even in different teams.
- How a person who covers another team shows in that team's roster.

## The idea

A person's rotation says when they work. Sometimes they work on a day when their rotation says they are off:

- an **extra shift**, also called **VAS** (voluntary additional shift): the person works an extra shift on a day off, to cover another team. Extra shifts cost money, so Rosters counts them;
- a **swap**: two people exchange shifts. Person A works B's shift, and B works A's shift, on the same day or on two different days.

In both cases the person gets the **code for the work they do**, for example `DR D`, in **their own row**. The cell also gets a **cover mark** that names the **team covered**. There are no special VAS codes. The mark changes nothing about the code: the code still staffs its place, on its shift, and needs its qualifications.

Without a mark, a work code on a day off is a finding: "… is not rostered on the day shift. Mark it as a swap or an extra shift." (CHK-05, a warning). A mark must name another team of the same department (CHK-06, blocking).

A person with a cover mark also shows in the covered team's part of the grid, in an extra row with a **Covering** icon. That row shows only the covered days.

## Try it

Open the Train Control roster for **4 Jan – 17 Jan 2027**, **2 weeks**.

### Part 1: an extra shift (as Iris)

Team 1 is off from **Friday 15 January**. Team 3 works days from that date. Nobody has Dampier that day: in **Needs by board**, **Dampier D** shows `0/1` on 15 January. **Avery Galloway** (Team 1) offered to work the day.

1. Sign in as **Iris Hurst**.
2. Click **Avery Galloway**'s cell on **Friday 15 January**. It is empty: a day off.
3. Type `dr d` and press **Enter**.
4. A dialog opens: **Work on a day off**. "1 cell now has work on a rostered day off. Mark it as an extra shift (VAS)? For a swap, open the cell's details instead." It lists "Avery Galloway, Fri 15 Jan".
5. Click **Mark as extra shifts**. A message says **Marked 1 extra shift**.

The cell shows `DR D` with a small **V**. Hold the mouse over it: the last line says **Extra shift (VAS)**. **Dampier D** on 15 January now shows `1/1`.

6. With the cell selected, press **F2**. The **Cover** section says **Extra shift (VAS), covering Team 3.** The team was proposed by the roster: Team 3 is the team whose rotation has a Day shift on 15 January. Close the panel.
7. Scroll down to **Team 3**. At the bottom of the team there is a row **Avery Galloway** with a **Covering** icon. It shows `DR D` on 15 January only. Its other days are hatched; their tooltip says "Not covering this team on this day: see their own team's row".

> **Choose the team yourself.** Before you click **Mark as extra shifts**, you can instead choose **Not now**. Then open the cell's details (**F2**). Under **Cover**, the list **Team covered** starts with **Proposed by the roster**. Choose another team, and click **Mark extra shift**.

> **Not now.** If you choose **Not now**, the code stays, without a mark. The checks then show the warning "Avery Galloway has DR D but is not rostered on the day shift. Mark it as a swap or an extra shift."

### Part 2: a swap between teams (as Blair)

A swap between two teams changes both teams' rosters, so the person who records it must be allowed to edit both. Iris may edit only Team 1. The superintendent, **Blair Upton**, may edit every team.

**Finley Rudd** (Team 1) works **Sunday 10 January**. **Lennox Blake** (Team 3) works **Friday 15 January**, on Cape (`CL D`). They have agreed to swap: Lennox works Finley's Sunday, and Finley works Lennox's Friday.

1. Switch user to **Blair Upton**. Open the Train Control roster for 4 Jan – 17 Jan 2027, 2 weeks. The badge says Draft, and no team is hatched: Blair may edit them all.
2. Click **Finley Rudd**'s cell on **Sunday 10 January**, and press **F2**.
3. Under **Swap with**, choose **Lennox Blake** in the person list.
4. In the date field next to it, set **15 January 2027**. A line says "They have CL D on Fri, 15 Jan."
5. Click **Swap**. A message says **Swapped**. Close the panel.

Now hold the mouse over the four cells:

| Cell | Now shows | Why |
|---|---|---|
| Finley, Sun 10 Jan | empty: **Set blank by a supervisor** | Finley no longer works that Sunday. |
| Finley, Fri 15 Jan | `CL D`, **Swap** | Finley works Lennox's Friday, on Cape. |
| Lennox, Sun 10 Jan | Finley's code, **Swap** | Lennox works Finley's Sunday. |
| Lennox, Fri 15 Jan | empty: **Set blank by a supervisor** | Lennox no longer works that Friday. |

The worked cells show two small arrows. Open the details (**F2**) of Finley on 15 January: **Swap, covering Team 3.** Finley also has a **Covering** row in Team 3, and Lennox has one in Team 1.

> **On the same day.** If both people work on the same day, choose the same date. Their two codes change places, for example one goes from Day to Night and the other from Night to Day.

### Part 3: remove a mark

In the cell details, **Remove the mark** removes the cover mark. For a swap it removes the mark from both halves. The codes stay as they are. To send the codes back to the rotation too, select the cells and press **Delete** (back to the rotation's value).

> **Undo.** Right after you mark an extra shift or record a swap, **Undo** (**Ctrl+Z**, or **Undo** on the message) puts every cell back as it was before: codes and marks. See [M2](02-give-codes.md), Step 5.

## What just happened

- You gave work on a day off, and Rosters asked for an **extra shift** mark. It proposed the team covered from the rotations.
- You recorded a **swap** across two teams as the superintendent. Each person got the other's code, in their own row, with a swap mark; their own day became blank.
- Covered work shows in the covered team's part of the grid.

## When something goes wrong

| Message | What it means | What to do |
|---|---|---|
| "Work on a day off" | A work code went onto a day when the rotation has no shift. | **Mark as extra shifts**, or **Not now** and record a swap in the details. |
| "Both workers need a code on their day to swap." | One of the two cells has no code (a day off, or blank). | Choose the date on which the other person works. |
| "A swap is between two workers." | You chose the same person. | Choose another person. |
| "An extra shift needs a code with a shift in the cell first." | The cell has no code, or a code without a shift. | Give the work code first. |
| "You do not have permission for this (Roster.Edit)" | The swap would change a team you may not edit. | Ask the superintendent, or the other team's supervisor. |
| "A cover mark must name another team, not the worker's own." (CHK-06) | The team covered is the person's own team. | Choose another team. |

## Remember

- Cover = the work code in the person's own row, plus a mark naming the team covered.
- **Extra shift (VAS)**: work on a day off. **Swap**: two people exchange shifts.
- The mark changes nothing about the code. Every check applies as usual.
- Covered work also shows in the covered team's rows.

## Next

[M5. The checks](05-the-checks.md)
