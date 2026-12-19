// Takes the tutorial screenshots on the scratch copy (./scratch.sh start, and the frontend's
// `npm run dev`), following the tutorials in order: the major set, then the minor set. It changes
// the scratch data as the tutorials do, so start from fresh data each time. Writes out/shots/*.png.
import fs from "fs";
import { open, BASE } from "./lib.mjs";
const OUT = new URL("./out/shots", import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const LOG = new URL("./out/shots.log", import.meta.url).pathname; fs.writeFileSync(LOG, "");
const log = (...a) => { const s = a.join(" "); console.log(s); fs.appendFileSync(LOG, s + "\n"); };
let browser, page;
const W = { width: 1440, height: 900 };
async function as(user) { if (browser) await browser.close(); ({ browser, page } = await open(user, W)); }
const settle = async (ms = 700) => { await page.waitForLoadState("networkidle"); await page.waitForTimeout(ms); };
const quiet = async () => { await page.locator("[data-sonner-toast]").first().waitFor({ state: "detached", timeout: 8000 }).catch(() => {}); };
const shot = async (id) => { await page.mouse.move(1430, 890); await page.waitForTimeout(250); await page.screenshot({ path: `${OUT}/${id}.png` }); log("shot", id); };
const esc = async () => { await page.keyboard.press("Escape"); await page.waitForTimeout(300); };
const D = () => page.getByRole("dialog").last();
const L = (name) => D().getByLabel(name, { exact: true });
const save = async (name = "Save") => { await D().getByRole("button", { name, exact: true }).click(); await settle(); };
const step = async (label, fn) => { try { await fn(); } catch (e) { log("!! FAILED", label, e.message.split("\n")[0]); await esc(); await esc(); } };
const api = async (p) => (await page.request.get(`${BASE}/api/v1${p}`)).json();
const dep = async (code) => (await api("/departments")).find((d) => d.code === code).id;
const row = (name) => page.locator("tr", { has: page.locator("th[scope=row]", { hasText: name }) }).first();
const cell = (name, i) => row(name).locator("td").nth(i);
const roster = async (code, from, weeks = 2) => { await page.goto(`${BASE}/roster/${await dep(code)}?from=${from}&weeks=${weeks}`); await settle(1000); };

// ---------------------------------------------------------------- getting started
await as("iris");
await step("signin", async () => { await page.goto(`${BASE}/sign-in`); await settle(); await shot("g-signin"); });
await step("overview", async () => { await page.goto(`${BASE}/`); await settle(); await shot("g-overview"); });

// ---------------------------------------------------------------- M1
await step("m1", async () => {
  await roster("TC", "2027-01-04"); await shot("m1-grid");
  await page.getByText("Needs by board").first().scrollIntoViewIfNeeded(); await page.waitForTimeout(400); await shot("m1-needs");
  await roster("TC", "2026-12-14");
  await row("Ezra Gibbs").scrollIntoViewIfNeeded(); await page.waitForTimeout(400); await shot("m1-history");
});

// ---------------------------------------------------------------- M2
await step("m2", async () => {
  await roster("TC", "2027-01-04");
  await cell("Finley Rudd", 6).click(); await page.keyboard.type("ba1"); await page.waitForTimeout(500); await shot("m2-entry");
  await page.keyboard.press("Enter"); await settle(); await quiet();
  await cell("Iris Hurst", 5).click(); await cell("Iris Hurst", 10).click({ modifiers: ["Shift"] });
  await page.keyboard.press("s"); await page.waitForTimeout(500); await shot("m2-range");
  await page.keyboard.press("Enter"); await settle(); await quiet();
  await cell("Oren Sutton", 5).click(); await page.keyboard.press("Enter"); await page.waitForTimeout(1500); await shot("m2-picklist");
  await page.locator("[role=dialog] button:not([disabled])", { hasText: "BA2 D" }).first().click(); await settle(); await quiet();
  // Step 5: type AL into Morgan Holt's cell, then Ctrl+Z puts D back (and the data is unchanged).
  await cell("Morgan Holt", 6).click(); await page.keyboard.type("al"); await page.waitForTimeout(400);
  await page.keyboard.press("Enter"); await settle();
  await page.keyboard.press("Control+z"); await settle(); await shot("m2-undo"); await quiet();
});

// ---------------------------------------------------------------- M3
await step("m3", async () => {
  await cell("Finley Rudd", 6).click(); await page.keyboard.press("F2"); await page.waitForTimeout(800);
  await page.getByRole("textbox", { name: "Note" }).fill("Breaks for Cape and Dampier"); await shot("m3-panel");
  await page.getByRole("button", { name: "Save note and hours" }).click(); await settle(); await esc(); await quiet();
  await cell("Hayden Hale", 9).click(); await page.keyboard.press("F2"); await page.waitForTimeout(800);
  await page.getByRole("spinbutton", { name: "Planned hours" }).fill("10");
  await page.getByRole("textbox", { name: "Note" }).fill("Leaves at 04:00");
  await page.getByRole("button", { name: "Save note and hours" }).click(); await settle(); await esc(); await quiet();
  await page.locator("thead th[scope=col]").nth(7).click(); await page.waitForTimeout(800);
  await page.getByRole("textbox", { name: "New note" }).fill("Network outage 10:00 to 12:00: manual working");
  await page.getByRole("button", { name: "Add note" }).click(); await settle(); await quiet(); await shot("m3-daynote"); await esc();
});

// ---------------------------------------------------------------- M4
await step("m4 extra", async () => {
  await cell("Avery Galloway", 11).click(); await page.keyboard.type("dr d"); await page.waitForTimeout(400);
  await page.keyboard.press("Enter"); await page.waitForTimeout(1500); await shot("m4-prompt");
  await page.getByRole("button", { name: "Mark as extra shifts" }).click(); await settle(); await quiet();
});

// ---------------------------------------------------------------- M5
await step("m5", async () => {
  await page.getByRole("button", { name: /Checks/ }).first().click(); await page.waitForTimeout(2500); await shot("m5-checks");
  await page.getByRole("combobox", { name: "Check" }).selectOption({ label: "Team 1" }); await page.waitForTimeout(2500); await shot("m5-team"); await esc();
});

// ---------------------------------------------------------------- M6 (Iris)
await step("m6", async () => {
  await page.getByRole("button", { name: "Publish" }).first().click(); await page.waitForTimeout(800);
  await page.getByLabel("From").fill("2027-01-09"); await page.getByLabel("Until (included)").fill("2027-01-14"); await page.waitForTimeout(3000);
  await shot("m6-publish");
  await page.getByRole("dialog").getByRole("checkbox").click();
  await page.getByRole("textbox", { name: "Comment" }).fill("Team 1, 9 to 14 January");
  await page.getByRole("dialog").getByRole("button", { name: "Publish", exact: true }).click(); await settle(1500); await quiet();
  await page.getByRole("button", { name: "Versions" }).click(); await page.waitForTimeout(1500); await shot("m6-versions"); await esc();
  await cell("Oren Sutton", 5).click(); await page.keyboard.type("ba1 d"); await page.waitForTimeout(400); await page.keyboard.press("Enter"); await settle(); await quiet();
  await page.getByRole("button", { name: "Publish" }).first().click(); await page.waitForTimeout(800);
  await page.getByLabel("From").fill("2027-01-09"); await page.getByLabel("Until (included)").fill("2027-01-09"); await page.waitForTimeout(3000);
  await shot("m6-republish");
  await page.getByRole("dialog").getByRole("checkbox").click();
  await page.getByRole("dialog").getByRole("button", { name: "Publish", exact: true }).click(); await settle(1500); await quiet();
});

// ---------------------------------------------------------------- M4 part 2 (Blair swap)
await as("blair");
await step("m4 swap", async () => {
  await roster("TC", "2027-01-04");
  await cell("Finley Rudd", 6).click(); await page.keyboard.press("F2"); await page.waitForTimeout(800);
  await page.getByRole("combobox", { name: "Person" }).selectOption({ label: "Lennox Blake" });
  await page.getByLabel("Their day").fill("2027-01-15"); await page.waitForTimeout(400); await shot("m4-swap");
  await page.getByRole("button", { name: "Swap", exact: true }).click(); await settle(); await esc(); await quiet();
  await row("Lennox Blake").scrollIntoViewIfNeeded(); await page.waitForTimeout(400); await shot("m4-covering");
});

// ---------------------------------------------------------------- M6 part 4 (Rowan)
await as("rowan");
await step("m6 blocked", async () => {
  await roster("TC", "2027-01-04");
  await page.getByRole("button", { name: "Publish" }).first().click(); await page.waitForTimeout(800);
  await page.getByLabel("From").fill("2027-01-04"); await page.getByLabel("Until (included)").fill("2027-01-08"); await page.waitForTimeout(3000);
  await shot("m6-blocked"); await esc();
  await cell("Frankie Nash", 0).click(); await cell("Frankie Nash", 1).click({ modifiers: ["Shift"] });
  await page.keyboard.type("tr nw"); await page.waitForTimeout(400); await page.keyboard.press("Enter"); await settle(); await quiet();
  await page.getByRole("button", { name: "Publish" }).first().click(); await page.waitForTimeout(800);
  await page.getByLabel("From").fill("2027-01-04"); await page.getByLabel("Until (included)").fill("2027-01-08"); await page.waitForTimeout(3000);
  await page.getByRole("dialog").getByRole("checkbox").click();
  await page.getByRole("dialog").getByRole("button", { name: "Publish", exact: true }).click(); await settle(); await quiet();
});

// ---------------------------------------------------------------- M7 (Blair)
await as("blair");
await step("m7", async () => {
  await roster("TC", "2027-01-18");
  await cell("Blair Upton", 8).click(); await page.keyboard.press("Delete"); await settle(); await quiet();
  await shot("m7-grid");
  await page.getByRole("button", { name: "Publish" }).first().click(); await page.waitForTimeout(800);
  await page.getByRole("dialog").getByRole("combobox", { name: "Team" }).selectOption({ label: "Department staff" });
  await page.getByLabel("From").fill("2027-01-04"); await page.getByLabel("Until (included)").fill("2027-01-31"); await page.waitForTimeout(3000);
  await shot("m7-publish");
  await page.getByRole("dialog").getByRole("checkbox").click();
  await page.getByRole("dialog").getByRole("button", { name: "Publish", exact: true }).click(); await settle(); await quiet();
});

// ---------------------------------------------------------------- M8 (Ash)
await as("ash.ives");
await step("m8", async () => {
  await page.goto(`${BASE}/`); await settle(); await shot("m8-overview");
  await page.goto(`${BASE}/me/roster`); await settle(); await shot("m8-me");
  await roster("TC", "2026-12-14"); await shot("m8-away");
});

// ---------------------------------------------------------------- minor set (Site Administrator)
await as("admin");
await step("n1", async () => {
  await page.goto(`${BASE}/admin/organisation`); await settle(); await shot("n1-org");
  await page.getByRole("button", { name: "Add", exact: true }).click(); await page.waitForTimeout(300);
  await L("Kind").selectOption({ label: "Information (shown on the roster)" });
  await L("Name").fill("Signalling upgrade"); await L("First day").fill("2027-01-12"); await L("Last day (included)").fill("2027-01-13");
  await shot("n1-add"); await save(); await quiet();
  await roster("TC", "2027-01-11");
  await page.locator("thead th[scope=col]").nth(1).click(); await page.waitForTimeout(800); await shot("n1-day"); await esc();
});
await step("n2", async () => {
  await page.goto(`${BASE}/admin/rotations`); await settle(); await shot("n2-shifts");
  await page.getByRole("button", { name: "New shift" }).click(); await page.waitForTimeout(300);
  await L("Code").fill("A"); await L("Name").fill("Afternoon"); await L("Starts").fill("14:00"); await L("Ends").fill("22:00");
  await page.waitForTimeout(300); await shot("n2-new"); await save(); await quiet();
  await page.getByRole("button", { name: "Retire A" }).click(); await page.waitForTimeout(300); await save("Retire"); await quiet();
});
await step("n3", async () => {
  await page.getByText("Work arrangements", { exact: true }).first().scrollIntoViewIfNeeded(); await page.waitForTimeout(300); await shot("n3-arrangements");
  await page.getByRole("button", { name: "New arrangement" }).click(); await page.waitForTimeout(300);
  await L("Name").fill("2 days, 2 nights, 4 off"); await L("Pattern").fill("D D N N - - - -"); await page.waitForTimeout(400);
  await shot("n3-new"); await save(); await quiet();
  await page.getByRole("button", { name: "New rotation" }).click(); await page.waitForTimeout(300);
  await L("Name").fill("Port Team 1"); await L("Work arrangement").selectOption({ label: "2 days, 2 nights, 4 off (D D N N - - - -)" });
  await save(); await quiet();
  await page.getByRole("button", { name: "Change Team 1 from a date" }).click(); await page.waitForTimeout(400);
  await L("From").fill("2027-02-01"); await page.waitForTimeout(1500); await shot("n3-preview"); await esc();
});
await step("n4", async () => {
  await page.goto(`${BASE}/admin/qualifications`); await settle(); await shot("n4-catalogue");
  await page.getByRole("button", { name: "New qualification" }).click(); await page.waitForTimeout(300);
  await L("Code").fill("PORT"); await L("Name").fill("Port desk"); await save(); await quiet();
  await page.goto(`${BASE}/admin/departments/${await dep("TC")}`); await settle();
  await page.getByRole("tab", { name: "Qualifications" }).click(); await settle(); await shot("n4-tc");
});
await step("n5", async () => {
  await page.goto(`${BASE}/admin/departments`); await settle(); await shot("n5-list");
  await page.goto(`${BASE}/admin/departments/${await dep("TC")}`); await settle();
  await page.getByRole("button", { name: "Settings" }).click(); await page.waitForTimeout(400); await shot("n5-settings"); await esc();
  await page.goto(`${BASE}/admin/departments`); await settle();
  await page.getByRole("button", { name: "New department" }).click(); await page.waitForTimeout(300);
  await L("Name").fill("Port Control"); await L("Short code").fill("PC"); await L("Places are called").selectOption({ label: "Desks" });
  await shot("n5-new"); await save(); await quiet();
  const pc = await dep("PC");
  await page.goto(`${BASE}/admin/departments/${pc}`); await settle();
  await page.getByRole("tab", { name: "Qualifications" }).click(); await settle();
  await page.getByRole("button", { name: "Use a qualification" }).click(); await page.waitForTimeout(300);
  await L("Qualification").selectOption({ label: "PORT: Port desk" }); await save(); await quiet();
});
await step("n6", async () => {
  await page.goto(`${BASE}/admin/departments/${await dep("TC")}`); await settle(); await shot("n6-teams");
  await page.goto(`${BASE}/admin/departments/${await dep("PC")}`); await settle();
  await page.getByRole("tab", { name: "Teams" }).click(); await settle();
  await page.getByRole("button", { name: "New team" }).click(); await page.waitForTimeout(300);
  await L("Name").fill("Team 1"); await L("Default rotation").selectOption({ label: "Port Team 1" }); await L("Funded headcount").fill("4");
  await save(); await quiet();
  await page.goto(`${BASE}/roster/${await dep("PC")}`); await settle(1000); await shot("n6-vacant");
});
await step("n7", async () => {
  await page.goto(`${BASE}/admin/departments/${await dep("TC")}`); await settle();
  await page.getByRole("tab", { name: "Boards" }).click(); await settle(); await shot("n7-boards");
  await page.goto(`${BASE}/admin/departments/${await dep("PC")}`); await settle();
  await page.getByRole("tab", { name: "Desks" }).click(); await settle();
  await page.getByRole("button", { name: "New desk" }).click(); await page.waitForTimeout(300);
  await L("Name").fill("Port desk"); await L("Short name").fill("PD"); await save(); await quiet();
  for (const s of ["D: Day", "N: Night"]) {
    await page.getByRole("button", { name: "Need", exact: true }).first().click(); await page.waitForTimeout(300);
    await L("Shift").selectOption({ label: s }); await L("People").fill("1"); await save(); await quiet();
  }
  await page.getByRole("button", { name: "Qualification", exact: true }).first().click(); await page.waitForTimeout(300); await save(); await quiet();
  for (const s of ["D", "N"]) {
    await page.getByRole("button", { name: `${s} settings` }).first().click(); await page.waitForTimeout(300);
    await L("Most people allowed").fill("1"); await save(); await quiet();
  }
  await shot("n7-port");
  await page.goto(`${BASE}/roster/${await dep("PC")}`); await settle(1000); await shot("n7-roster");
});
await step("n8", async () => {
  await page.goto(`${BASE}/admin/departments/${await dep("TC")}`); await settle();
  await page.getByRole("tab", { name: "Codes" }).click(); await settle(); await shot("n8-codes");
  await page.goto(`${BASE}/admin/departments/${await dep("PC")}`); await settle();
  await page.getByRole("tab", { name: "Codes" }).click(); await settle();
  await page.getByRole("button", { name: "New code" }).click(); await page.waitForTimeout(300);
  await L("Kind").selectOption({ label: "Work" }); await L("Shift").selectOption({ label: "D: Day" }); await L("Desk").selectOption({ label: "Port desk" }); await page.waitForTimeout(1200);
  await shot("n8-proposed");
  await D().getByRole("button", { name: "Use", exact: true }).click(); await L("Description").fill("Port desk"); await save(); await quiet();
  await page.getByRole("button", { name: "Codes matching PD D" }).click(); await page.waitForTimeout(300);
  await D().getByText("Night", { exact: true }).click().catch(async () => D().getByRole("checkbox").last().click());
  await save("Create codes"); await quiet();
  await page.getByRole("button", { name: "New code" }).click(); await page.waitForTimeout(300);
  await L("Kind").selectOption({ label: "Work" }); await L("Shift").selectOption({ label: "D: Day" }); await L("Desk").selectOption({ label: "Port desk" }); await page.waitForTimeout(800);
  await L("Code").fill("PORT"); await L("Description").fill("Port desk"); await save(); await shot("n8-warning");
  await D().getByRole("button", { name: "Cancel" }).click(); await settle();
  await page.getByRole("button", { name: "New code" }).click(); await page.waitForTimeout(300);
  await L("Kind").selectOption({ label: "Training" }); await page.waitForTimeout(300); await L("Shift").selectOption({ label: "D: Day" });
  await L("Trains on code").selectOption({ label: "PD D: Port desk" }); await L("Code").fill("TR PD D"); await L("Description").fill("Port desk training"); await save(); await quiet();
  for (const [c, d] of [["AL", "Annual leave"], ["PH", "Public holiday"]]) {
    await page.getByRole("button", { name: "New code" }).click(); await page.waitForTimeout(300);
    await L("Kind").selectOption({ label: "Leave" }); await page.waitForTimeout(300);
    await L("Code").fill(c); await L("Description").fill(d); await save(); await quiet();
  }
  await page.getByRole("button", { name: "Settings" }).click(); await page.waitForTimeout(300);
  await L("Public holiday code").selectOption({ label: "PH: Public holiday" }); await save(); await quiet();
  await shot("n8-port");
});
await step("n9", async () => {
  await page.goto(`${BASE}/workers`); await settle();
  await page.getByRole("combobox", { name: "Department" }).selectOption({ label: "Train Control" }); await settle(); await shot("n9-people");
  await page.getByText("Ezra Gibbs").first().click(); await page.waitForTimeout(1000); await shot("n9-ezra"); await esc();
  await page.getByRole("combobox", { name: "Department" }).selectOption({ label: "Port Control" }); await settle();
  for (const [n, sap] of [["Robin Tester", "P900001"], ["Sky Example", "P900002"]]) {
    await page.getByRole("button", { name: "New person" }).click(); await page.waitForTimeout(300);
    await L("Name").fill(n); await L("SAP number").fill(sap); await L("Job title").fill("Controller"); await L("Team").selectOption({ label: "Team 1" });
    if (n === "Robin Tester") await shot("n9-new");
    await save(); await quiet();
  }
  for (const [n, status] of [["Robin Tester", "Qualified"], ["Sky Example", "In training"]]) {
    await page.getByText(n).first().click(); await page.waitForTimeout(800);
    await D().getByRole("button", { name: "Change" }).last().click(); await page.waitForTimeout(300);
    await L("Qualification").selectOption({ label: "PORT: Port desk" }); await L("Status").selectOption({ label: status }); await save(); await quiet();
    await esc(); await esc();
  }
  await page.goto(`${BASE}/admin/departments/${await dep("PC")}`); await settle();
  await page.getByRole("button", { name: "Appoint" }).nth(1).click(); await page.waitForTimeout(1200);
  await L("Person").selectOption({ label: "Robin Tester (Controller)" }); await save(); await quiet();
  await page.goto(`${BASE}/roster/${await dep("PC")}`); await settle(1000); await shot("n9-roster");
});
await step("n10", async () => {
  await page.goto(`${BASE}/admin/access`); await settle(); await shot("n10-accounts");
  await page.getByRole("button", { name: "New account" }).click(); await page.waitForTimeout(300);
  await L("Username or email").fill("robin.tester@rosters.test"); await L("Display name").fill("Robin Tester"); await L("Linked worker").selectOption({ label: "Robin Tester (Port Control)" });
  await save(); await quiet();
  await page.locator("tr", { hasText: "robin.tester" }).getByRole("button", { name: "Roles" }).click(); await page.waitForTimeout(300);
  await D().getByText("Supervisor", { exact: true }).click(); await settle(); await D().getByText("Worker", { exact: true }).click(); await settle();
  await shot("n10-roles"); await D().getByRole("button", { name: "Done" }).click(); await settle(); await quiet();
  await page.getByRole("tab", { name: "Roles" }).click(); await settle();
  await page.getByRole("button", { name: "New role" }).click(); await page.waitForTimeout(300);
  await L("Name").fill("Auditor"); await L("Description").fill("Reads rosters and the audit log. Changes nothing.");
  await D().getByLabel("Scope for Audit.Read", { exact: true }).selectOption({ label: "Whole organisation" });
  await D().getByLabel("Scope for Roster.Read", { exact: true }).selectOption({ label: "Whole organisation" });
  await shot("n10-role"); await save(); await quiet();
  await page.getByRole("tab", { name: "Accounts" }).click(); await settle();
  await page.getByRole("button", { name: "New account" }).click(); await page.waitForTimeout(300);
  await L("Username or email").fill("auditor@rosters.test"); await L("Display name").fill("Audit Reader"); await save(); await quiet();
  await page.locator("tr", { hasText: "auditor@rosters.test" }).getByRole("button", { name: "Roles" }).click(); await page.waitForTimeout(300);
  await D().getByText("Auditor", { exact: true }).click(); await settle(); await D().getByRole("button", { name: "Done" }).click(); await settle();
});
await as("robin.tester");
await step("n10 robin", async () => {
  await page.goto(`${BASE}/roster/${await dep("PC")}?from=2026-12-14&weeks=2`); await settle(1000);
  const r = await api(`/departments/${await dep("PC")}/roster?first=2026-12-14&last=2026-12-27`);
  const robin = r.groups.flatMap((g) => g.rows).find((x) => x.name === "Robin Tester");
  const idx = robin.cells.findIndex((c) => c.code === "D");
  await row("Robin Tester").locator("td[role=gridcell]").nth(idx).click(); await page.keyboard.type("pd d"); await page.waitForTimeout(400);
  await page.keyboard.press("Enter"); await settle(); await quiet(); await shot("n10-robin");
});
await as("auditor");
await step("n10 auditor", async () => { await roster("TC", "2026-12-14"); await shot("n10-auditor"); });
await as("admin");
await step("n11", async () => {
  await page.goto(`${BASE}/audit`); await settle(); await shot("n11-audit");
  await page.getByRole("combobox", { name: "Area" }).selectOption({ label: "Codes" }); await settle();
  const tr = page.locator("tbody tr").filter({ hasText: "Code Created" });
  for (let i = 0; i < 8; i++) {
    await tr.nth(i).click(); await page.waitForTimeout(400);
    if ((await page.locator("main").innerText()).includes("trains_on_id")) break;
    await tr.nth(i).click(); await page.waitForTimeout(200);
  }
  await shot("n11-entry");
});
await browser.close();
log("done");
