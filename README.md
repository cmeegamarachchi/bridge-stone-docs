# Rosters: documentation

This repository holds the user tutorials for **Rosters**. Rosters is a system for workforce planning and shift allocation in operations that run 24 hours a day, 7 days a week. The first client is a remote operations centre at a mining operation, with three departments: Train Control, Integrated Systems and O&M Perth.

The code is in a separate repository: **[cmeegamarachchi/roster-manager](https://github.com/cmeegamarachchi/roster-manager)**. That repository also keeps the documents that are close to the code: the requirements, the domain model, the architecture and the sample data. The documents here link to them.

## What is in this repository

| Folder | What it contains | Who it is for |
|---|---|---|
| [`tutorials/v4/`](tutorials/v4/README.md) | Step-by-step tutorials for **version 4** of Rosters, in two sets: **major** (the daily work with rosters) and **minor** (setup and administration). Each tutorial explains one idea, and then you try it in the running application with the sample data. Start with the [tutorial index](tutorials/v4/README.md). | Client staff, testers, business analysts and engineers who must learn the application |
| [`tools/tutorial-html/`](tools/tutorial-html/README.md) | The scripts that take the screenshots and build the HTML version of the tutorials (`tutorials/v4/html/`). | Whoever updates the tutorials |
| [`tutorials/prototype/`](tutorials/prototype/README.md) | The tutorials for the first prototype (desks, pods and shift plans). **Out of date**: that prototype no longer exists. Kept for reference. | Nobody, for new work |
| [`plans/`](plans/prototype-implementation-plan.md) | The [prototype implementation plan](plans/prototype-implementation-plan.md): how the first prototype was built. **Out of date**, kept for reference. | People who want the history |

## Before you start

The tutorials use the real application. To follow them, you need the roster-manager project running on your computer:

1. Clone [roster-manager](https://github.com/cmeegamarachchi/roster-manager) and open it in its development container.
2. Follow [Getting started](tutorials/v4/00-getting-started.md). It starts the application and loads the sample data.

Commands in the tutorials, for example `docker compose up`, run in the **roster-manager** project folder, not in this repository. File paths in the documents, for example `backend/rosters/seed/data/`, are also paths in roster-manager.

## Related documents in roster-manager

- [Version 4 requirements](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/requirments/v4/05.domain-requirements-for-review-v4.md): requirements (`REQ-xx`), checks (`CHK-xx`), open questions (`Qxx`) and findings from the client's workbooks (`F-xx`).
- [Domain model](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/domain-model/v4/model.md), with the model decisions that the requirements do not make (`M-1` to `M-10`).
- [Architecture](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/architecture.md) and [development setup](https://github.com/cmeegamarachchi/roster-manager/blob/main/docs/development-setup.md).
- [Sample data](https://github.com/cmeegamarachchi/roster-manager/tree/main/backend/rosters/seed/data): the client's three workbooks, with made-up names. [Appendix A1](tutorials/v4/A1-sample-data-at-a-glance.md) describes it.

## Keeping the documents up to date

The tutorials describe the screens and the behaviour of roster-manager. When the application changes, update the tutorials here. The roster-manager project does not link to this repository, so nothing there reminds you.

- Refer to requirement IDs (`REQ-62`), check IDs (`CHK-02`), question IDs (`Q34`) and model decisions (`M-4`), as the existing documents do.
- Link to a document in roster-manager with its full GitHub address (`https://github.com/cmeegamarachchi/roster-manager/blob/main/...`), not with a relative path.
- Keep the English simple: short sentences, and explain each special word the first time you use it. Many readers do not speak English as their first language.
- Use made-up names only. No real staff name or SAP number may appear here.
- Refer to people by name, or as "they". Do not guess anyone's pronouns.
