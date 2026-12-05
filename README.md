# Rosters: documentation

This repository holds the user tutorials and the implementation plan for **Rosters**. Rosters is a system for workforce planning and shift allocation in operations that run 24 hours a day, 7 days a week. The first client is a control room of about 150 desks at a mining operation.

The code is in a separate repository: **[cmeegamarachchi/roster-manager](https://github.com/cmeegamarachchi/roster-manager)**. That repository also keeps the documents that are close to the code: the requirements, the use cases, the domain model, the architecture and the sample data. The documents here link to them.

## What is in this repository

| Folder | What it contains | Who it is for |
|---|---|---|
| [`tutorials/prototype/`](tutorials/prototype/README.md) | Step-by-step tutorials for the Rosters prototype. Each tutorial explains one idea, and then you try it in the running application with the sample data. Start with the [tutorial index](tutorials/prototype/README.md). | Client staff, testers, business analysts and engineers who must learn the application |
| [`tutorials/demo/`](tutorials/demo/01-six-minute-client-demo.md) | Scripts for short demonstrations to clients, with what to click and what to say. Start with the [six-minute demo](tutorials/demo/01-six-minute-client-demo.md): plan, publish, and a sick call on the night shift. | Presenters |
| [`architecture/`](architecture/identity-management/01-entra-id-architecture.md) | How parts of the system are built and configured. [`identity-management/`](architecture/identity-management/01-entra-id-architecture.md): sign-on with Microsoft Entra ID, its [architecture](architecture/identity-management/01-entra-id-architecture.md), a [set-up guide](architecture/identity-management/02-entra-id-setup-tutorial.md), how to [sign in as the sample accounts](architecture/identity-management/03-sign-in-as-the-sample-accounts.md) for tests, and the [development sign-in](architecture/identity-management/04-development-sign-in-and-impersonation.md) that lets you use Rosters as any account without Entra ID. | Engineers and administrators who run or set up Rosters |
| [`plans/`](plans/prototype-implementation-plan.md) | The [prototype implementation plan](plans/prototype-implementation-plan.md): how the prototype was built, in phases, and how it differs from the plan. | Engineers who build the prototype, and people who review the plan |

## Before you start

The tutorials use the real application. To follow them, you need the roster-manager project running on your computer:

1. Clone [roster-manager](https://github.com/cmeegamarachchi/roster-manager) and open it in its development container.
2. Follow [Getting started](tutorials/prototype/00-getting-started.md). It starts the application and loads the sample data.

Commands in the tutorials, for example `docker compose up` or `python3 docs/tutorials/util/tutorial_date.py`, run in the **roster-manager** project folder, not in this repository. File paths in the documents, for example `backend/rosters/seed/common.py`, are also paths in roster-manager.

## Related documents in roster-manager

- [Prototype specification v0.2](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/rfc/Rosters_Request_for_Proposal_prototype_v0.2.md): the requirements for the prototype.
- [Prototype requirements catalogue](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/prototype/_index.md): one file per requirement (`PFR-xx`, `PVR-xx`, `PNFR-xx`, `PAT-xx`).
- [Use cases](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/usecases/prototype/README.md): what people do with the system (`MAJ-xx`, `MIN-xx`).
- [Prototype domain model](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/domain-model/prototype/hybrid.md) and its [tutorial for engineers](https://github.com/cmeegamarachchi/roster-manager/tree/main/docs/domain-model/prototype/hybrid-tutorial/).
- [Architecture](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/architecture.md) and [development setup](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/development-setup.md).
- [Sample data](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/sample-data-riotinto-control-room.md): every record that the tutorials use.

## Keeping the documents up to date

The tutorials describe the screens and the behaviour of roster-manager. When the application changes, update the tutorials here. The roster-manager project does not link to this repository, so nothing there reminds you.

- Refer to requirement IDs (`PFR-23`, `PVR-02`, `PAT-06`) and use case IDs (`MAJ-01`, `MIN-04`), as the existing documents do.
- Link to a document in roster-manager with its full GitHub address (`https://github.com/cmeegamarachchi/roster-manager/blob/main/...`), not with a relative path.
- Keep the English simple: short sentences, and explain each special word the first time you use it. Many readers do not speak English as their first language.
