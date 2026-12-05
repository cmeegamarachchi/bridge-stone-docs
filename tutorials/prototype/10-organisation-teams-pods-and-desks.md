# 10. Organisation, teams, pods and desks

| | |
|---|---|
| **Sign in as** | Jordan Lee (administrator) |
| **Time** | 25 minutes |
| **Use case** | [MIN-01 Set up the organisation structure](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/minor/MIN-01-set-up-the-organisation-structure.md) |
| **Acceptance test** | PAT-01 Organisational structure |
| **Before you start** | [01. The big picture](01-the-big-picture.md) |
| **Changes the data** | Yes. You add one team, one pod and one desk. Later tutorials use them. They do not change any plan. |

## What you will learn

- The difference between the **physical structure** (pods and desks) and the **workforce structure** (teams and workers).
- How to read and change the organisation.
- How to create a team, a pod and a desk.
- What "inactive" means, and why the system never deletes these records.

## The idea

The system keeps two structures apart:

```mermaid
flowchart TB
    O["Organisation<br/>RioTinto, Australia/Perth"]
    subgraph Physical["Physical structure: where the work is done"]
        P1["Rail Control Pod"] --> D1["RC-01"] & D2["RC-02"] & D3["RC-03"]
        P2["Systems Pod"] --> D4["IS-01"] & D5["IS-02"]
        P3["... 3 more pods"]
    end
    subgraph Workforce["Workforce structure: who does the work"]
        T1["Rail Controllers"] --> W1["Daniel, Aisha, Ben, ..."]
        T2["IS Team"] --> W2["Priya, Liam, Mei, ..."]
        T3["... 3 more teams"]
    end
    O --> P1 & P2 & P3
    O --> T1 & T2 & T3
    SP["Shift plan<br/>for one team and a period"] -. "covers" .-> P1
    SP -. "for" .-> T1
```

- The **organisation** is the whole site. The prototype has one. Its **time zone** decides how every time is shown.
- A **pod** is a group of related desks, for example all the desks of one function or one port.
- A **desk** is a position for **one** worker at a time. It belongs to exactly one pod. It has a short **code** (for example RC-01) and a **name**.
- A **team** is a group of workers who are managed together. In this site, a team is a function, such as the Rail Controllers. A team contains several crews.

There is no link between a team and a pod. The dotted lines show the only link: a **shift plan** is for one team, and it covers one or more pods.

### Inactive, not deleted

You cannot delete a team, a pod or a desk. You can make it **inactive**. An inactive record:

- stays in the history, so old plans still show it with its name;
- gets nothing new: an inactive team gets no new plans or members, and an inactive desk gets no new assignments;
- is never a coverage gap (for desks).

## Try it

### Step 1. Read the organisation

1. Sign in as **Jordan Lee**.
2. In the left menu, under **Administration**, click **Organisation**.
3. At the top, you see **RioTinto**, its description and its time zone, **Australia/Perth**. The text says "all times are shown in this zone".
4. Below, you see two lists side by side: **Teams** (5) and **Pods** (5). Notice that nothing connects them.

| Teams | Pods |
|---|---|
| Admin | Admin Pod |
| Health and Safety | Port Yards Pod |
| IS Team | Rail Control Pod |
| Rail Controllers | Safety Pod |
| Yard Planners | Systems Pod |

> **Note.** The **Change** button next to the organisation lets you change its name and description. The time zone cannot change in the prototype.

### Step 2. Create a team

The control room starts a graduate programme. Graduates will join a separate team before they move to a real team.

1. In the **Teams** section, click **New team**.
2. Enter the **Name** `Graduate Controllers`.
3. Enter the **Description** `New controllers in training. They move to an operational team when they are signed off.`
4. Click **Save**.

The new team appears in the list with the badge **Active**.

### Step 3. Create a pod

The graduates train on a simulator, in a room of their own.

1. In the **Pods** section, click **New pod**.
2. Enter the **Name** `Training Pod` and the **Description** `Simulator room for training.`
3. Click **Save**.

### Step 4. Create a desk

1. In the left menu, click **Desks**. The page shows one group of desk cards per pod.
2. Look at one card, for example **RC-01**. It shows:
   - the desk code and name;
   - a shield icon with the shifts that need a person (**D** and **N**). These are the **coverage requirements** ([tutorial 31](31-coverage-requirements.md));
   - a cap icon with the qualifications that the desk requires (**OCI**, **RSW**, **TMS**, **NCA**) ([tutorial 30](30-qualifications.md)).
3. Click **New desk** at the top right.
4. Enter the **Code** `TR-01` and the **Name** `Simulator Desk`.
5. Choose the **Pod** `Training Pod`.
6. Enter the **Description** `Training position on the rail simulator. No fixed cover.`
7. Click **Save**.

The new card appears under **Training Pod**. It says **No coverage requirement**. That is correct: nobody must sit at the simulator, so TR-01 is never a gap.

### Step 5. See the effect on the overview

1. Click **Overview** in the left menu.
2. The counts now show **6** teams, **6** pods and **13** desks.
3. Under **Setup health**, **Desks without coverage** now lists TR-01 as well as HS-02 and AD-03.

**Setup health** is a list of things that **could** be wrong. Here, all three desks are correct: they do not need fixed cover. The administrator checks the list and decides.

### Step 6 (optional). Make a record inactive

Do not do this to a real desk now, because later tutorials use all of them. If you want to see how it works, use TR-01:

1. On **Desks**, click the **TR-01** card. A panel opens on the right.
2. Click **Change**. The dialog says "An inactive desk gets no new assignments and is never a coverage gap."
3. Switch off **Active** and click **Save**. The badge changes to **Inactive**.
4. Click **Change** again, switch **Active** back on, and click **Save**. Then TR-01 is active again, like the other desks.

## What just happened

- You created three records: a team, a pod and a desk. Each one was written to the audit log, with your name and the time ([tutorial 91](91-history-and-the-audit-log.md)).
- The new team has no members and no plans yet. The new pod and desk do not appear in any existing plan, because a plan shows only the pods that it covers.
- The **Coverage** page shows every active pod. TR-01 will show there as **Not required**.

## When something goes wrong

| Message or problem | What it means | What to do |
|---|---|---|
| The system refuses a team or pod name | Team names and pod names must be unique in the organisation. | Choose another name. |
| The system refuses a desk code | Desk codes must be unique. | Choose another code. |
| "... is inactive and cannot get new plans" (when a supervisor creates a plan) | The team is inactive. | Make the team active again, if it is still needed. |
| A desk does not appear in a plan | The plan does not cover the desk's pod, or the desk is inactive. | Check the plan's pods ([tutorial 60](60-create-a-shift-plan.md)). |

## Remember

- Pods and desks are **where**. Teams and workers are **who**. They are not linked. Only a plan links a team to pods.
- A desk is for one worker at a time, and belongs to one pod.
- Nothing is deleted. Make it **inactive** instead. History keeps its meaning.
- **Setup health** on the administrator's overview shows things to check. It does not mean that they are wrong.

## Next

[20. Shift definitions](20-shift-definitions.md)
