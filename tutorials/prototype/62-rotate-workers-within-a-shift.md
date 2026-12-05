# 62. Rotate workers within a shift

| | |
|---|---|
| **Sign in as** | Casey Morgan (supervisor) |
| **Time** | 20 minutes |
| **Use case** | [MAJ-03 Rotate workers between desks within one shift](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/major/MAJ-03-rotate-a-worker-between-desks.md) |
| **Acceptance test** | PAT-09 Within-shift rotation |
| **Before you start** | [61. Assign workers to desks](61-assign-workers-to-desks.md) |
| **Changes the data** | Yes. You add four part-shift assignments on Thursday 24 December. |

## What you will learn

- How an assignment can cover only **part** of a shift.
- How two workers can swap desks in the middle of a shift, and still cover both desks.
- How times work in a night shift.
- How to change the times of an assignment.

## The idea

An assignment does not have to cover the whole shift. It can cover any part of it, as long as it stays **inside** the shift (rule PVR-07). A worker can have several assignments in one shift, at different desks, if they do not overlap.

This is how the system shows **desk rotation**: for example, two controllers swap desks at midday, so that each spends half a shift on each desk.

```mermaid
gantt
    title Thursday 24 December, Day shift (06:00 to 18:00)
    dateFormat HH:mm
    axisFormat %H:%M
    section RC-01
    Daniel :d1, 06:00, 6h
    Aisha  :a2, 12:00, 6h
    section RC-02
    Aisha  :a1, 06:00, 6h
    Daniel :d2, 12:00, 6h
```

Coverage adds up the assignments of a desk. If they cover the whole shift with no gap, the desk is **Covered**. If a part is missing, the desk is **Partly covered**, and the system lists the missing times.

### Times in a night shift

The Night shift runs from 18:00 to 06:00 the next morning. When you enter a time that is **before** the start of the shift, the system understands it as **the next morning**. So in "Night, Thu 24 Dec":

- `18:00` to `00:00` is Thursday evening to midnight;
- `00:00` to `06:00` is Friday morning.

## Try it

### Step 1. See an example that already exists

The IS Team's published plan has a rotation. Casey can read it.

1. Sign in as **Casey Morgan**. Open **Shift plans** and choose the team filter **IS Team**.
2. Open the plan **7 Dec – 20 Dec 2026** with the status **Published** (revision 2).
3. Find the cell **IS-01**, **Wed 16 Dec**, **D**. It shows two names, each with times:
   - **Liam O'Connor** 06:00–12:00
   - **Mei Chen** 12:00–18:00
4. The badge is **Covered**. The bar is full. Two assignments together cover the desk.

### Step 2. Start a rotation

Now plan a rotation in your own draft. On **Thursday 24 December**, crew A is on Day: **Daniel Murphy** and **Aisha Rahman**. Both can work RC-01 and RC-02. They will swap desks at 12:00.

1. Open your draft **Rail Controllers** plan for **21 Dec 2026 – 3 Jan 2027**.
2. Click the cell **RC-01**, **Thu 24 Dec**, **D**.
3. In **Assign a worker**, switch on **Part of the shift (rotation)**. Two fields appear: **From** and **To**. The text says: "Times before 06:00 are on the next morning. The assignment must stay inside the shift (PVR-07)."
4. Set **From** to `06:00` and **To** to `12:00`.
5. On **Daniel Murphy**, click **Assign**.
6. The title badge changes to **Partly covered**. Below the title: "missing 12:00 – 18:00". **At this desk** shows Daniel, 06:00–12:00.

> **Note:** The list of workers is always checked for the times in **From** and **To**. These still say 06:00 to 12:00. So now the other workers, for example Aisha, show as not eligible. The reason is PVR-02: "RC-01 is already staffed by Daniel Murphy ... the assignments overlap". This is correct, because Daniel already works at this desk at these times. Nothing is wrong. In Step 3 you change the times, and the list is checked again.

### Step 3. Complete the first desk

1. In the same panel, keep **Part of the shift (rotation)** on. Set **From** to `12:00` and **To** to `18:00`.
2. The list is checked again for the new times. Daniel is still **Eligible** for 12:00–18:00 at this desk, because his own assignment ends at 12:00.
3. On **Aisha Rahman**, click **Assign**.
4. The badge is now **Covered**. Two assignments cover RC-01.

### Step 4. Do the second desk

1. Close the panel. Click **RC-02**, **Thu 24 Dec**, **D**.
2. Switch on **Part of the shift (rotation)**. Set `06:00` to `12:00`. Assign **Aisha Rahman**.
3. Set `12:00` to `18:00`. Assign **Daniel Murphy**.
4. The badge is **Covered**.

Look at the grid. Both RC-01 and RC-02 on Thursday Day show **Covered**, and each cell shows two names with times. Neither worker is at two desks at the same time.

This is acceptance test **PAT-09**: a rotation covers both desks, and nobody is double booked.

### Step 5. Try a change that breaks a rule

1. Click **RC-01**, **Thu 24 Dec**, **D** again.
2. On Daniel's row in **At this desk**, click the clock icon (**Change times**).
3. Change **To** from `12:00` to `13:00`. Click **Save**.
4. The system refuses. The message box says that the change breaks a hard rule: Daniel would be at RC-01 and RC-02 from 12:00 to 13:00 (PVR-01).
5. Change **To** back to `12:00`, or close the panel. Nothing was changed.

### Step 6. RC-03 on Thursday

Thursday 24 December has three desks to cover on Day, and crew A has only two controllers. Daniel and Aisha are both busy all day. So **RC-03** stays **Uncovered**. You will confirm this gap when you publish.

## What just happened

- You made four part-shift assignments. Each one is inside the Day shift.
- The coverage of each desk is the sum of its assignments. No gap, so **Covered**.
- When you tried to make two assignments of the same worker overlap, the server refused. The rules for part-shift assignments are the same as for whole shifts.

## When something goes wrong

| Message or problem | What it means | What to do |
|---|---|---|
| "The end time must be after the start time." | **To** is at or before **From**, in a day shift. | Enter a later end time. |
| The assignment is refused because it is not inside the shift (PVR-07) | The times go outside the shift, for example 05:00 to 12:00 in a Day shift. | Keep the times between the start and the end of the shift. |
| "The change breaks a hard rule." | The new times overlap another assignment of the same worker, or another worker at the same desk. | Change the other assignment first, or choose other times. |
| A desk shows **Partly covered** after a rotation | There is a missing time between two assignments. | Read "missing ..." under the title, and add an assignment for that time. |

## Remember

- An assignment can cover all **or part** of a shift. It must stay inside the shift.
- Several assignments can cover one desk together. That is a rotation.
- In a night shift, a time before the start time is on the next morning.
- Use the clock icon to change times. The server checks the rules again.

## Next

[63. Validate the plan and check coverage](63-validate-and-check-coverage.md)
