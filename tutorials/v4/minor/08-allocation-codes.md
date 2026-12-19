# N8. Allocation codes

| | |
|---|---|
| **Sign in as** | Site Administrator |
| **Time** | 25 minutes |
| **Requirements** | REQ-47 to REQ-55, REQ-123, REQ-131, REQ-136 to REQ-138, REQ-73, REQ-80, REQ-81, REQ-104, REQ-108; [sections 4](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#4-the-allocation-code-and-the-place) and [13.1](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#131-allocation-codes); Appendix A of the requirements |
| **Before you start** | [N7. Places and needs](07-places-and-needs.md), [01. The big picture](../01-the-big-picture.md) (kinds of code) |
| **Changes the data** | Yes. You create Port Control's codes and set its public holiday code. |

## What you will learn

- Every setting of an allocation code, and what it changes.
- How Rosters **proposes a code's name** from its place and shift, and warns about a name that does not follow the rule.
- How to create the **matching codes** for the other shifts at once.
- How to create training and leave codes, and how to retire a code.

## The idea

Each department has its own list of **allocation codes**. A code is unique within its department; two departments may use the same code with different meanings. Each code has:

| Setting | Meaning |
|---|---|
| **Code** and **Description** | The short name on the grid (`PD D`) and its meaning ("Port desk"). |
| **Kind** | Work, Training, Other work, On call, Leave or Day off ([01](../01-the-big-picture.md)). Expected codes are created by the shifts. |
| **Shift** | The shift the code belongs to, if any. Its times and hours come from the shift. A code without a shift (for example `AL`, `S`) fits any day. |
| **Desk** (the department's word for a place) | For **Work** and **Other work** codes only: the place where the work is done. A Work code at a place on a shift **staffs** it. |
| **Trains on code** | For **Training** codes: the work code this training is for (`TR PD D` trains on `PD D`). It never staffs the place. |
| **Most people on this code** | For codes without a place: a limit per shift or date (CHK-01). For a leave code: the most people away at once (CHK-14). |
| **Counts as a worked shift** | Adds to currency counts (REQ-80). The kind gives a default. |
| **Counts towards equity** | Adds to equity totals (REQ-131). The kind gives a default. |
| **Colour** | One of the theme's colours. The code is always shown too: colour is never the only signal. |
| **Extra qualifications** | Needed on top of the place's own. |

**Names.** When you choose a place and a shift, Rosters proposes the name: the place's short name and the shift's code (`PD` + `D` = `PD D`). If you choose another name, it warns you, and you must give a **reason** to keep it. No rule ever reads the name: it is only a label for people. The rule keeps names predictable.

Changes to a code are recorded in the audit log. Published rosters keep the code as it was when they were published.

## Try it

### Step 1. Read Train Control's codes

1. Sign in as **Site Administrator**. Open **Departments**, **Train Control**, and the tab **Codes**.
2. The table has **Code**, **Description**, **Kind**, **Board**, **Shift**, **Counts as** and **Status**. For example:
   - `CL D`, Cape, **Work**, board Cape, shift D, "worked shift, equity";
   - `BA1 D`, Breaks 1, **Work**, no board, shift D, "equity";
   - `D`, "Day (not yet allocated)", **Expected shift**, marked **Shift's code**;
   - `AS`, Acting Supervisor, **Other work**, at the Supervisor's desk, with "Name kept: Acting supervisor at the supervisor's desk (Appendix A)." This is a name kept with a reason.
3. Switch on **Show retired**. Two more codes appear: `DBA` and `NBA`, old codes from the workbook that are no longer used. Switch it off.

### Step 2. Create a work code from its place and shift

1. Open **Port Control**, tab **Codes**, and click **New code**. The dialog says "Every change is recorded. Published rosters keep the code as it was when they were published."
2. **Kind**: **Work**. **Shift**: **D: Day**. **Desk**: **Port desk**.
3. Under **Code**, the hint says **Proposed: PD D**. Click **Use**: the code is `PD D`.
4. **Description**: `Port desk`.
5. Leave **Counts as a worked shift** and **Counts towards equity** at **The kind's default**. Choose a **Colour** if you like.
6. Click **Save**. The table has `PD D`, Work, Port desk, D, "worked shift, equity".

### Step 3. Create the matching code for the night

1. On the row of `PD D`, click the copy icon (**Codes matching PD D**). The dialog says "The same work at Port desk on other shifts, named the usual way." It offers **B** (Business day) and **N** (Night).
2. Tick **N** and click **Create codes**. The table has `PD N`.

### Step 4. See the name warning

1. Click **New code**. **Kind**: **Work**. **Shift**: **D: Day**. **Desk**: **Port desk**.
2. In **Code**, type `PORT`. **Description**: `Port desk`.
3. Click **Save**. The dialog does not close. It lists:
   - "The name does not start with the place's short name PD."
   - "The name does not end with the shift's letter D."

   and asks: "Give a reason to keep this name, or choose another." A field **Reason to keep the name** appears.
4. Click **Cancel**. (With a reason, the code would be saved, and the reason would show under its description.)

### Step 5. Create a training code

1. Click **New code**. **Kind**: **Training**.
2. **Shift**: **D: Day**.
3. **Trains on code**: **PD D: Port desk** ("The work this training is for. Counts towards currency there when the department says so.").
4. **Code**: `TR PD D`. **Description**: `Port desk training`.
5. Click **Save**.

The training code has no desk: it never staffs the Port desk, even on the day shift. A trainee on `TR PD D` needs someone else on `PD D` (CHK-07).

### Step 6. Create leave codes, and the public holiday code

1. Click **New code**. **Kind**: **Leave**. **Shift**: **None**. **Code**: `AL`. **Description**: `Annual leave`. Click **Save**.
2. Again: **Kind**: **Leave**, **Code**: `PH`, **Description**: `Public holiday`. Click **Save**.
3. Click **Settings** (at the top of the department page). **Public holiday code**: **PH: Public holiday**. Click **Save**.

Port Control's people on a weekly rotation will now show `PH` on public holidays ([N1](01-organisation-and-calendar.md)).

### Step 7. See the codes in the grid's legend

Open **Roster**, **Port Control**, and click **Codes** in the toolbar. The legend lists every code with its colour and description.

> **Retire a code.** The calendar icon with a cross on a code's row (**Retire …**) asks for the **Last day in use (included)**. From the next day the code cannot be given; past rosters keep it. Retiring a place retires its codes too.

## What just happened

- You read Train Control's codes: kinds, places, shifts, what each counts as, and names kept with a reason.
- You created Port Control's codes: `PD D` from the proposed name, `PD N` as a matching code, `TR PD D`, `AL` and `PH`.
- You saw the name warning, and set the department's public holiday code.

## When something goes wrong

| Message | What it means | What to do |
|---|---|---|
| "The name does not start with the place's short name …" / "The name does not end with the shift's letter …" | The name does not follow the naming rule. | Click **Use** for the proposed name, or give a **Reason to keep the name**. |
| "Only Work and Other work codes can be at a place (REQ-123)." | A training, leave, on-call or day-off code cannot have a place. | Leave the place empty. For training, use **Trains on code**. |
| "An on-call code does not count as a worked shift (section 4.3)." | On call is not a worked shift. | Set **Counts as a worked shift** to **No** or the kind's default. |
| The new code is not in the pick list on the roster | The person is not qualified, or the code's shift is not the person's shift that day. | See the reasons in the pick list ([M2](../major/02-give-codes.md)). |

## Remember

- A code carries kind, shift, place, qualifications, limits, and what it counts as. Rules read these, never the name.
- Rosters proposes the name from the place's short name and the shift. Another name needs a reason.
- **Codes matching** creates the same work for the other shifts.
- A training code trains on a work code; it never staffs the place.
- Retire codes; never delete them.

## Next

[N9. People](09-people.md)
