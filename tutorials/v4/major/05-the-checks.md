# M5. The checks

| | |
|---|---|
| **Sign in as** | Iris Hurst (supervisor of Train Control Team 1) |
| **Time** | 20 minutes |
| **Requirements** | CHK-01 to CHK-14, REQ-117; [section 16](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#16-checks); model decision M-6 |
| **Before you start** | [M2. Give codes](02-give-codes.md) |
| **Changes the data** | Yes, briefly. You give one code and change it again. |

## What you will learn

- The difference between a **blocking** finding and a **warning**.
- How to open the checks for the whole department, for one team, or for the department staff.
- How to go from a finding to its cell.
- How a change shows its findings at once.

## The idea

A **check** is a rule about the roster. Each problem that a check finds is a **finding**. A finding has the check's ID, a title, the date, and a message in plain words, for example:

> **CHK-02** · Not qualified · Mon, 4 Jan · **Blocks publication**
> Frankie Nash is not qualified on Network, which NW D needs.

There are two kinds of finding:

| Kind | Meaning | Checks |
|---|---|---|
| **Blocks publication** | The roster cannot be published while it is there. It must be fixed. | CHK-01 too many people, CHK-02 not qualified, CHK-04 overlapping shifts, CHK-06 cover mark |
| **Warning** | The supervisor must read it before publishing, and may then publish anyway. | CHK-03 open need, CHK-05 not rostered on this shift, CHK-07 training without the place staffed, CHK-08 currency, CHK-09 qualification depth, CHK-11 rotation change, CHK-12 rest and consecutive shifts, CHK-13 not yet allocated, CHK-14 too many away |

[Appendix A3](../A3-the-checks.md) explains every check.

The checks run in three places:

1. **After every change**, for the cells you changed. The **Checks** button shows the result.
2. **In the checks panel**, for everything on screen.
3. **When you publish**, again, for the part you publish ([M6](06-publish-and-versions.md)). Rosters never trusts an earlier result.

A change is never refused because of a finding. The draft may be wrong while you work. Only publication is stopped.

Some checks need a limit that the client has not decided, for example the least rest between shifts (CHK-12). While such a limit is empty, the check does not run. Rosters never invents a number.

## Try it

Open the Train Control roster for **4 Jan – 17 Jan 2027**, **2 weeks**.

### Step 1. Open the checks for the whole department

1. Click **Checks** in the toolbar. A panel opens: **Checks**, "4 Jan – 17 Jan 2027. Select a finding to go to its cell."
2. The list at the top says **The whole department**.
3. **Block publication (4)** lists four **CHK-02** findings, each marked **Blocks publication**:
   - Frankie Nash on **Mon, 4 Jan** and **Tue, 5 Jan**: "Frankie Nash is not qualified on Network, which NW D needs."
   - Tristan Mercer on **Fri, 8 Jan**: not qualified on West, which WP D needs.
   - Lane Ames on **Sun, 10 Jan**: not qualified on North, which NR N needs.
4. **Warnings** lists about 200 warnings. Most are **CHK-13 Not yet allocated**: "Rowan Orme is on the day shift with no allocation." The cell still holds an expected code (`D`), so nobody has said what the person does yet. Others are:
   - **CHK-03 Open need**, for example on Wed, 6 Jan: "West needs 1 on the day shift; 0 staffed."
   - **CHK-07 Training without the place staffed**, on Mon, 11 Jan: "Nobody staffs North while Ryder Ashby trains on NR N." A trainee never staffs the board; someone else must.

The exact numbers depend on what you changed in earlier tutorials.

### Step 2. Go to a finding

1. Click the first finding, **Frankie Nash** on Mon, 4 Jan.
2. The panel closes, and the grid selects Frankie Nash's cell on 4 January (`NW D`).

Frankie is **in training** on Network, not **Qualified**, so `NW D` is not allowed. A training code, `TR NW D`, would be. Frankie is in Team 3, so Iris cannot change it. [M6](06-publish-and-versions.md) shows Team 3's supervisor fixing it.

### Step 3. Check one team

1. Click **Checks** again.
2. In the list at the top, choose **Team 1**.
3. **Block publication (0)**: "Nothing blocks publication." **Warnings**: only **CHK-13** findings, for the days Team 1 works (9 to 14 January).

A team's checks show its members' own findings. Findings about a place (open needs, too many people, depth) show only for the dates and shifts on which a member of the team is rostered. On 6 January Team 1 is off, so the open need on West is not Team 1's problem. (This is model decision M-6.)

**Department staff** shows the findings of the people outside the teams: here, the superintendent.

Close the panel.

### Step 4. See a change's findings at once

The board **Cape** allows at most 1 person on a day shift, and on **Saturday 9 January** someone already has Cape.

1. Click **Avery Galloway**'s cell on **Saturday 9 January** (`D`).
2. Type `cl d` and press **Enter**.
3. The cell shows `CL D`. The **Checks** button now shows a red **1**. In **Needs by board**, **Cape D** on 9 January shows `2/1` in amber.
4. Click **Checks**. Under **Block publication**: **CHK-01 Too many people**, "Cape has 2 people on the day shift; it allows 1."
5. Close the panel. With Avery's cell still selected, type `ba3 d` and press **Enter**. The **Checks** button shows **No problems**, and Cape D is back to `1/1`.
6. Press **Delete** to send the cell back to the rotation (`D`).

## What just happened

- You saw the department's blocking findings and warnings, and the same for one team.
- You went from a finding to its cell.
- You made a change that broke a rule. Rosters accepted it, showed the blocking finding at once, and cleared it when you fixed the cell.

## When something goes wrong

| What you see | What it means | What to do |
|---|---|---|
| A long list of **CHK-13** warnings | Many cells still hold the expected code (`D`, `N`). | Give each person a code. Publication is still possible, after reading the warnings. |
| A finding for a team you do not supervise | You are looking at **The whole department**. | Choose your team in the list. |
| A check you expect does not appear | Its limit may be empty (for example rest between shifts), so it does not run. | Ask the administrator whether the department has set the limit ([N5](../minor/05-departments-and-settings.md), [N4](../minor/04-qualifications.md)). |

## Remember

- **Blocks publication**: fix it before publishing. **Warning**: read it, then you may publish.
- Changes are never refused because of a finding. The **Checks** button shows the result of each change.
- A team's checks show place findings only on the shifts its members work.
- Checks with an empty limit do not run.

## Next

[M6. Publish and versions](06-publish-and-versions.md)
