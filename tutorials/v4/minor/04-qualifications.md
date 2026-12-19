# N4. Qualifications

| | |
|---|---|
| **Sign in as** | Site Administrator |
| **Time** | 15 minutes |
| **Requirements** | REQ-07, REQ-11, REQ-33 to REQ-39, REQ-78 to REQ-84, CHK-02, CHK-08, CHK-09; [sections 11.2](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#112-qualifications) and [18](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md#18-qualification-currency) |
| **Before you start** | [N3. Work arrangements and rotations](03-work-arrangements-and-rotations.md) |
| **Changes the data** | Yes. You add a qualification to the catalogue. |

## What you will learn

- The organisation's **qualification catalogue**, and how a department chooses the qualifications it uses.
- A worker's **qualification status**: Planned, In training, Qualified, Handing back.
- The three optional limits a department can set for a qualification: **currency**, **depth** and a **team target**.

## The idea

The organisation keeps one **catalogue** of qualifications, for example **CAPE** (the Cape board) or **CERT4-RNC** (Cert IV in Rail Network Control). Each department **chooses** the ones it uses. Two departments can use the same qualification.

A **place** can need qualifications, and a **code** can need extra ones ([N7](07-places-and-needs.md), [N8](08-allocation-codes.md)). A person may have a code only if they hold every qualification it needs **at Qualified** on that date (CHK-02, blocking).

A worker's qualification has a **status**, each from a date. The history is kept.

| Status | Meaning | May have codes that need it? |
|---|---|---|
| **Planned** | Training is planned. On the roster it shows as `(P)`. | No |
| **In training** | The person is training. On the roster it shows as `(T)`. | No: they get a training code, for example `TR NW D` |
| **Qualified** | The person holds it. | Yes |
| **Handing back** | The person is giving it up. On the roster it shows as `(H)`. | No |

Rosters does not manage expiry or renewal (REQ-39), and does not decide when a trainee is ready (REQ-76). Someone updates the status when the client's own process says so ([N9](09-people.md)).

When a department uses a qualification, it can set three **optional** limits. An empty limit is not checked: Rosters never invents a number.

| Limit | What it does | Check |
|---|---|---|
| **Currency limit (worked shifts)** | A person who has worked this many shifts since they last had a code that needs the qualification gets a warning: they may be "out of practice". Only codes that **count as a worked shift** add to the count. | CHK-08, warning |
| **Depth: fewest qualified on shift**, and **amber at** | The roster's **Qualified people on shift** rows count, for each shift, how many people on shift hold it. Below the minimum is a warning; at or below amber shows amber. | CHK-09, warning |
| **Qualified people per team (target)** | The number of qualified people each team should have. Reported against the actual number. | Report only |

## Try it

### Step 1. Read the catalogue

1. Sign in as **Site Administrator**. Under **Administration**, click **Qualifications**.
2. The page says "What people can be qualified for. Departments choose which ones they use and set their own limits." It lists nine: **CAPE**, **CERT4-RNC**, **COMMISSIONING**, **DAMPIER**, **EAST**, **NETWORK**, **NORTH**, **OJT** (On Job Trainer) and **WEST**.

### Step 2. Add a qualification

Port Control's desk will need its own qualification.

1. Click **New qualification**.
2. **Code**: `PORT`. **Name**: `Port desk`. Leave **Description** empty.
3. Click **Save**. **PORT** is in the list.

Nothing uses it yet. [N5](05-departments-and-settings.md) lets Port Control choose it.

### Step 3. Read how Train Control uses its qualifications

1. Under **Administration**, click **Departments**, then **Train Control**.
2. Click the tab **Qualifications**. The section **Qualifications this department uses** says "Limits stay empty until the department decides them. An empty limit is not checked."
3. The table shows, for each qualification, **Currency limit (shifts)**, **Depth (min / amber)** and **Team target**:
   - the six boards (**CAPE**, **DAMPIER**, **EAST**, **NETWORK**, **NORTH**, **WEST**): currency **18**, depth **2 / 2**, no team target;
   - **CERT4-RNC**, **COMMISSIONING** and **OJT**: no limits. CERT4-RNC is a certificate that no code needs; it is recorded for information (REQ-36).
4. Click **Change CAPE** (the pencil). The dialog **CAPE in this department** shows the four fields: **Currency limit (worked shifts)**, "A person who works this many shifts without a code that needs it gets a warning (CHK-08).", **Depth: fewest qualified on shift**, **Depth: amber at**, **Qualified people per team (target)**. Click **Cancel**.

> Do not click **Use a qualification** for PORT here. PORT is for Port Control.

### Step 4. See currency and depth on the roster

1. Open the **Train Control** roster for **18 Jan – 31 Jan 2027** and click **Checks**.
2. Under **Warnings**, find **CHK-08 Currency** on **Wed, 20 Jan**: "Tristan Mercer has not worked a code that needs Dampier in 18 worked shifts."
3. Close the panel. Go to **4 Jan – 17 Jan 2027**. In **Qualified people on shift**, **NETWORK D** shows **2** in amber on 4 and 5 January: at the amber level, not below the minimum, so there is no warning.

## What just happened

- You read the catalogue, and added **PORT** to it.
- You saw how Train Control uses its qualifications, with a currency limit of 18 worked shifts and depth levels of 2.
- You saw a currency warning and an amber depth count on the roster.

## When something goes wrong

| What you see | What it means | What to do |
|---|---|---|
| **Use a qualification** is missing | The department already uses every qualification in the catalogue. | Add the qualification to the catalogue first. |
| No currency or depth warnings ever appear | The department has left the limits empty. | That is by design until the client gives the numbers. |
| A qualified person gets "not qualified" (CHK-02) | Their status on that date is not **Qualified**, or a code needs an extra qualification. | Check the person's qualifications ([N9](09-people.md)) and the code's ([N8](08-allocation-codes.md)). |

## Remember

- One catalogue for the organisation. Each department chooses what it uses.
- Only **Qualified** allows codes that need the qualification.
- Currency, depth and team targets are optional, per department. Empty means not checked.

## Next

[N5. Departments and their settings](05-departments-and-settings.md)
