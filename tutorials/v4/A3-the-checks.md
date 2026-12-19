# A3. The checks

A **check** is a rule that Rosters applies to the roster. The requirements list 14 (CHK-01 to CHK-14, [section 16](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md)); 13 are built. [M5. The checks](major/05-the-checks.md) shows them on the roster.

- **Blocking**: the roster cannot be published until it is fixed.
- **Warning**: the supervisor must read and acknowledge it when publishing, and may then publish.

A supervisor can always enter a code, even one that breaks a rule. The check shows the problem at once. Only publication is stopped. Publication runs every check again.

No check reads the **name** of a code. Every check works from the code's settings: its kind, place, shift and qualifications.

## The list

| Check | Title on the screen | What it finds | Severity | Example message |
|---|---|---|---|---|
| **CHK-01** | Too many people | More people staff a place on a shift than its **most allowed**. Or more people have a code without a place than the code allows. | Blocking | "Cape has 2 people on the day shift; it allows 1." |
| **CHK-02** | Not qualified | A person has a code, but does not hold every qualification it needs at **Qualified** on that date. The code needs its place's qualifications plus its own extra ones. | Blocking | "Frankie Nash is not qualified on Network, which NW D needs." |
| **CHK-03** | Open need | A place's **need** is not met on a shift. | Warning | "West needs 1 on the day shift; 0 staffed." |
| **CHK-04** | Overlapping shifts | A person's shift runs into their next day's shift, for example a night shift followed by a day shift. (One code per day is also enforced: a cell can never hold two codes.) | Blocking | "…'s shift runs into the next day's shift." |
| **CHK-05** | Not rostered on this shift | A person has a code with a shift on a day their rotation does not have that shift, and the cell has no **cover mark**. | Warning | "… has DR D but is not rostered on the day shift. Mark it as a swap or an extra shift." |
| **CHK-06** | Cover mark | A cover mark names the person's own team, or a team that is not in the department. | Blocking | "A cover mark must name another team, not the worker's own." |
| **CHK-07** | Training without the place staffed | A person has a training code that trains on a work code, and nobody else staffs that code's place on that shift. | Warning | "Nobody staffs North while Ryder Ashby trains on NR N." |
| **CHK-08** | Currency | A person has not worked a code that needs one of their qualifications within the department's **currency limit**. Runs only where the limit is set. In Train Control: 18 worked shifts for each board. | Warning | "Tristan Mercer has not worked a code that needs Dampier in 18 worked shifts." |
| **CHK-09** | Qualification depth | Fewer people on a shift hold a qualification than the department's **depth minimum**. Runs only where the minimum is set. In Train Control: 2. | Warning | "1 on the day shift hold Network; the minimum is 2." |
| **CHK-10** | (not built) | A team day or development day on a day a team is rostered to work. It needs events, which are a later add-on (Q73). In the first release, a team-day code that leaves a place short shows as CHK-03. | Warning | |
| **CHK-11** | Rotation change | Fewer than **3 days off** between a person's last shift on their old rotation and their first shift on the new one. | Warning | "… has 1 days off between rotations; at least 3 are expected." |
| **CHK-12** | Rest and consecutive shifts | Less rest between two shifts than the department's **least rest**, or more shifts in a row than its **most shifts in a row**. Only codes that **count as a worked shift** are counted. **Off**: the client has not given these numbers, and Rosters does not guess them (Q34). | Warning | "… has 10 hours of rest before this shift; the minimum is 12." |
| **CHK-13** | Not yet allocated | A cell still holds an **expected code** (`D`, `N`, `B`): the person is on shift, but nobody has said what they do. | Warning | "… is on the day shift with no allocation." |
| **CHK-14** | Too many away | More people have a leave code on a date than the code allows. Runs only where a leave code has a most allowed. In Integrated Systems: `L` (Leave), at most 1. A warning, because leave is approved outside Rosters. | Warning | "2 people have L; it allows 1." |

The messages with "…" show the shape of the message; the name and numbers depend on the roster.

## Where the limits come from

| Limit | Set in | Tutorial |
|---|---|---|
| Need, most allowed (CHK-01, CHK-03) | The place, for each shift | [N7](minor/07-places-and-needs.md) |
| Most allowed of a code without a place, or of a leave code (CHK-01, CHK-14) | The code | [N8](minor/08-allocation-codes.md) |
| Qualifications needed (CHK-02) | The place, plus the code's extras | [N7](minor/07-places-and-needs.md), [N8](minor/08-allocation-codes.md) |
| Currency limit, depth minimum (CHK-08, CHK-09) | The department's qualification settings | [N4](minor/04-qualifications.md), [N5](minor/05-departments-and-settings.md) |
| Least rest, most shifts in a row (CHK-12) | The department's settings. Empty in the sample data. | [N5](minor/05-departments-and-settings.md) |
| 3 days off between rotations (CHK-11) | Fixed (the client's answer to Q8) | [N9](minor/09-people.md) |

## Testing the checks

For testers: a quick way to see each check in the sample data, as **Iris Hurst** in Train Control's draft.

| Check | How to see it |
|---|---|
| CHK-01 | Give Avery Galloway `CL D` on 9 January 2027. Give `BA3 D` to clear it. ([M2](major/02-give-codes.md)) |
| CHK-02 | Already there, 4 to 17 January: Frankie Nash on 4 and 5 January. ([M5](major/05-the-checks.md)) |
| CHK-03 | Already there: West day shift on 6 and 7 January. |
| CHK-05 | Give a Team 1 worker a work code on a day off, for example Ash Ives `DR D` on 15 January. When **Work on a day off** asks, click **Not now**. ([M4](major/04-cover-extra-shifts-and-swaps.md)) |
| CHK-07 | Already there: Ryder Ashby, `TR NR N`, 11 January. |
| CHK-08 | Look at 18 to 31 January: Tristan Mercer, Dampier, 20 January. |
| CHK-09 | **Qualified people on shift**: Network day shift is 2 (amber) on 4 and 5 January. Change a qualified person's code to make it 1. |
| CHK-13 | Any cell that still shows `D` or `N`. |
| CHK-14 | As the administrator or Alex Jagger, give `L` to two people in Integrated Systems on the same date. |
| CHK-12 | As the administrator, set Train Control's **Least rest (hours)** to 12 ([N5](minor/05-departments-and-settings.md)). As Iris, give Ash Ives `DR D` on 15 January, the day after Ash's last night shift: "Ash Ives has 0 hours of rest before this shift; the minimum is 12." Empty the setting again afterwards. |
