// Builds one HTML page from the v4 tutorials (Markdown) with the screenshots beside the steps.
// Usage: node build.mjs [tutorials/v4 folder] [screenshots folder] [output folder]
// Defaults: ../../tutorials/v4, out/shots (from shots.mjs) and ../../tutorials/v4/html.
import fs from "fs";
import path from "path";
import { marked } from "marked";

const here = (p) => path.resolve(path.dirname(new URL(import.meta.url).pathname), p);
const [SRC = here("../../tutorials/v4"), SHOTS = here("out/shots"), OUT = here("../../tutorials/v4/html")] = process.argv.slice(2);
const RM = "https://github.com/cmeegamarachchi/roster-manager/blob/main/";
const DOCS = "https://github.com/cmeegamarachchi/bridge-stone-docs/blob/main/";

// id, file, short label, set
const PAGES = [
  ["home", "README.md", "Start here", "intro"],
  ["g0", "00-getting-started.md", "00 Getting started", "intro"],
  ["g1", "01-the-big-picture.md", "01 The big picture", "intro"],
  ["m1", "major/01-read-the-roster-grid.md", "M1 Read the roster grid", "major"],
  ["m2", "major/02-give-codes.md", "M2 Give codes", "major"],
  ["m3", "major/03-notes-hours-and-day-notes.md", "M3 Notes, hours, day notes", "major"],
  ["m4", "major/04-cover-extra-shifts-and-swaps.md", "M4 Cover: extra shifts, swaps", "major"],
  ["m5", "major/05-the-checks.md", "M5 The checks", "major"],
  ["m6", "major/06-publish-and-versions.md", "M6 Publish and versions", "major"],
  ["m7", "major/07-the-superintendent.md", "M7 The superintendent", "major"],
  ["m8", "major/08-my-roster.md", "M8 My roster", "major"],
  ["n1", "minor/01-organisation-and-calendar.md", "N1 Organisation and calendar", "minor"],
  ["n2", "minor/02-shifts.md", "N2 Shifts", "minor"],
  ["n3", "minor/03-work-arrangements-and-rotations.md", "N3 Arrangements and rotations", "minor"],
  ["n4", "minor/04-qualifications.md", "N4 Qualifications", "minor"],
  ["n5", "minor/05-departments-and-settings.md", "N5 Departments and settings", "minor"],
  ["n6", "minor/06-teams-and-appointments.md", "N6 Teams and appointments", "minor"],
  ["n7", "minor/07-places-and-needs.md", "N7 Places and needs", "minor"],
  ["n8", "minor/08-allocation-codes.md", "N8 Allocation codes", "minor"],
  ["n9", "minor/09-people.md", "N9 People", "minor"],
  ["n10", "minor/10-accounts-and-roles.md", "N10 Accounts and roles", "minor"],
  ["n11", "minor/11-audit-log.md", "N11 The audit log", "minor"],
  ["a1", "A1-sample-data-at-a-glance.md", "A1 Sample data", "appendix"],
  ["a2", "A2-glossary.md", "A2 Glossary", "appendix"],
  ["a3", "A3-the-checks.md", "A3 The checks", "appendix"],
];
const byFile = Object.fromEntries(PAGES.map(([id, f]) => [f, id]));

// Screenshots: placed at the end of the section whose heading starts with the given text.
const FIGS = {
  g0: [["2. Sign in", "g-signin", "The sign-in page of the development server: choose a person from the sample data."],
       ["4. The Overview page", "g-overview", "Iris Hurst's Overview page."]],
  m1: [["Step 3", "m1-grid", "Train Control, 4 to 17 January 2027, as Iris: Department staff, then Team 1. Iris's own team is not hatched."],
       ["Step 6", "m1-needs", "The needs rows and the qualified people on shift, below the teams."],
       ["Step 8", "m1-history", "14 to 27 December 2026 is published history. Ezra Gibbs has a row in Team 1 and one in Team 2."]],
  m2: [["Step 1", "m2-entry", "Typing BA1 into Finley Rudd's cell on 10 January: the box lists the codes that match."],
       ["Step 2", "m2-range", "One code for a run of days: Iris's cells from 9 to 14 January, with S typed."],
       ["Step 3", "m2-picklist", "The pick list for Oren Sutton on 9 January, grouped by board. Codes Oren may not have are greyed out with the reason."],
       ["Step 5", "m2-undo", "After Ctrl+Z: Morgan Holt's cell on 10 January is D again, and the message says Undone."]],
  m3: [["Step 2", "m3-panel", "Cell details for Finley Rudd on 10 January, with a note."],
       ["Step 4", "m3-daynote", "The day dialog for 11 January, with a day note for Team 1."]],
  m4: [["Part 1", "m4-prompt", "A work code on a day off: Rosters asks whether it is an extra shift."],
       ["Part 2", "m4-swap", "Blair sets up a swap between Finley Rudd (Team 1) and Lennox Blake (Team 2)."],
       ["Part 2", "m4-covering", "After the swap, each person also shows in the other team's part of the grid, with a Covering icon."]],
  m5: [["Step 1", "m5-checks", "The checks for the whole department: blocking findings first, then the warnings."],
       ["Step 3", "m5-team", "The checks for Team 1 only."]],
  m6: [["Part 1", "m6-publish", "Publishing Team 1 for 9 to 14 January: the version number, the counts and the warnings to acknowledge."],
       ["Part 2", "m6-versions", "The Versions panel: Iris's version 2 above the imported versions."],
       ["Part 3", "m6-republish", "Publishing 9 January again after one change: version 3, 14 days of which 1 changed."],
       ["Part 4", "m6-blocked", "Rowan's publication is refused: two CHK-02 findings must be fixed first."]],
  m7: [["Step 3", "m7-grid", "18 to 31 January as Blair: Blair's cell on Australia Day now shows PH."],
       ["Step 4", "m7-publish", "Publishing the Department staff for 4 to 31 January."]],
  m8: [["Step 1", "m8-overview", "Ash Ives's Overview: a short menu and the next seven published days."],
       ["Step 2", "m8-me", "My roster: one card for each day."],
       ["Step 3", "m8-away", "Ash's view of Team 1's published roster in December. Leave shows as Away."]],
  n1: [["Step 2", "n1-org", "The Organisation page with its calendar."],
       ["Step 3", "n1-add", "Adding an information entry to the calendar."],
       ["Step 4", "n1-day", "The day dialog for 12 January lists the calendar entries."]],
  n2: [["Step 1", "n2-shifts", "Shifts and rotations: the three shifts, locked because rosters use them."],
       ["Step 3", "n2-new", "A new Afternoon shift: planned hours follow the times."]],
  n3: [["Step 1", "n3-arrangements", "The work arrangements and the rotations that place them on the calendar."],
       ["Step 3", "n3-new", "A new work arrangement, typed as a pattern."],
       ["Step 5", "n3-preview", "Changing Team 1's rotation from 1 February: the preview counts who moves with it."]],
  n4: [["Step 1", "n4-catalogue", "The qualification catalogue."],
       ["Step 3", "n4-tc", "Train Control's qualifications, with currency limits and depth levels."]],
  n5: [["Step 1", "n5-list", "The departments."],
       ["Step 1", "n5-settings", "Train Control's settings. Empty limits are not checked."],
       ["Step 2", "n5-new", "Creating Port Control."]],
  n6: [["Step 1", "n6-teams", "Train Control's teams, with the superintendent and each team's supervisor."],
       ["Step 4", "n6-vacant", "Port Control's roster: four Vacant rows for a funded headcount of 4."]],
  n7: [["Step 1", "n7-boards", "Train Control's boards, with their needs, most allowed and qualifications."],
       ["Step 5", "n7-port", "The Port desk, with its needs, qualification and most allowed."],
       ["Step 6", "n7-roster", "Port Control's roster now has needs rows for the Port desk."]],
  n8: [["Step 1", "n8-codes", "Train Control's codes."],
       ["Step 2", "n8-proposed", "A new work code: Rosters proposes the name PD D from the place and the shift."],
       ["Step 4", "n8-warning", "The name warning for PORT: give a reason, or choose another name."],
       ["Step 6", "n8-port", "Port Control's codes."]],
  n9: [["Step 1", "n9-people", "The People page for Train Control."],
       ["Step 2", "n9-ezra", "Ezra Gibbs's dated history: membership, rotation, qualifications."],
       ["Step 3", "n9-new", "Adding Robin Tester to Port Control's Team 1."],
       ["Step 6", "n9-roster", "Port Control's roster with Robin (supervisor), Sky (PORT in training) and two vacancies."]],
  n10: [["Step 1", "n10-accounts", "The accounts, with their roles and linked workers."],
        ["Step 2", "n10-roles", "Giving Robin's account the Supervisor and Worker roles."],
        ["Step 3", "n10-robin", "Robin's draft of Port Control, after giving Robin PD D on a day shift."],
        ["Step 4", "n10-role", "A custom Auditor role: Roster.Read and Audit.Read for the whole organisation."],
        ["Step 5", "n10-auditor", "The auditor sees only the published roster, and leave as Away."]],
  n11: [["Try it", "n11-audit", "The audit log: the newest changes first."],
        ["Try it", "n11-entry", "An entry opened: the values after a code was created."]],
};

const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function place(md, figs) {
  const lines = md.split("\n");
  const at = new Map();
  for (const [heading, img, caption] of figs) {
    const h = lines.findIndex((l) => /^#{2,3} /.test(l) && l.replace(/^#+ /, "").startsWith(heading));
    if (h < 0) throw new Error(`heading not found: ${heading}`);
    let end = lines.findIndex((l, i) => i > h && /^#{1,3} /.test(l));
    if (end < 0) end = lines.length;
    // keep it before a closing blockquote or table that ends the section? No: at the section end.
    const html = `<figure><button class="zoom" type="button" aria-label="Enlarge"><img src="img/${img}.png" alt="${esc(caption)}" width="1440" height="900" loading="lazy"></button><figcaption>${esc(caption)}</figcaption></figure>`;
    at.set(end, [...(at.get(end) ?? []), html]);
  }
  const out = [];
  lines.forEach((l, i) => { if (at.has(i)) out.push("", ...at.get(i), ""); out.push(l); });
  if (at.has(lines.length)) out.push("", ...at.get(lines.length), "");
  return out.join("\n");
}

function link(href, from) {
  if (/^https?:/.test(href) || href.startsWith("#")) return href;
  const [p, anchor] = href.split("#");
  const target = path.posix.normalize(path.posix.join(path.posix.dirname(from), p));
  if (byFile[target]) return `#${byFile[target]}`;
  if (target.startsWith("../")) return DOCS + "tutorials/" + target.slice(3) + (anchor ? `#${anchor}` : "");
  return DOCS + "tutorials/v4/" + target + (anchor ? `#${anchor}` : "");
}

const renderer = new marked.Renderer();
let current = "";
renderer.link = (href, title, text) => {
  const h = link(href, current);
  const ext = /^https?:/.test(h);
  return `<a href="${esc(h)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${text}</a>`;
};
renderer.table = (header, body) => `<div class="scroll"><table><thead>${header}</thead><tbody>${body}</tbody></table></div>`;
renderer.code = (code, lang) => lang === "mermaid"
  ? `<pre class="mermaid">${esc(code)}</pre>`
  : `<pre><code>${esc(code)}</code></pre>`;
marked.use({ renderer, gfm: true });

const sections = PAGES.map(([id, file, label, set], i) => {
  current = file;
  let md = fs.readFileSync(path.join(SRC, file), "utf8");
  if (FIGS[id]) md = place(md, FIGS[id]);
  // The home view has its own title band, and is itself the HTML version.
  if (id === "home") md = md.replace(/^# .*\n/, "").replace(/^\*\*With screenshots:\*\*.*\n\n/m, "");
  const html = marked.parse(md);
  const prev = PAGES[i - 1], next = PAGES[i + 1];
  const nav = `<nav class="pn">${prev ? `<a href="#${prev[0]}">‹ ${esc(prev[2])}</a>` : "<span></span>"}${next ? `<a href="#${next[0]}">${esc(next[2])} ›</a>` : ""}</nav>`;
  return `<article id="v-${id}" data-set="${set}" hidden>${html}${nav}</article>`;
}).join("\n");

const group = (set, title) => `<p class="grp">${title}</p>` + PAGES.filter((p) => p[3] === set).map(([id, , label]) => `<a href="#${id}" data-id="${id}">${esc(label)}</a>`).join("");
const toc = group("intro", "Introductions") + group("major", "Major set: the daily work") + group("minor", "Minor set: setup") + group("appendix", "Appendices");

const css = fs.readFileSync(new URL("./page.css", import.meta.url), "utf8");
const js = fs.readFileSync(new URL("./page.js", import.meta.url), "utf8");
const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Rosters tutorials</title>
<meta name="claude:search" content="Step-by-step tutorials for Rosters, a workforce planning and shift roster application, with screenshots of each step. A contents list on the left opens the introductions, the major set (reading and editing the roster grid, checks, publishing) and the minor set (setting up departments, places, codes, people and roles), plus a glossary. Reads like a user guide or help centre.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>${css}</style>
</head>
<body>
<header class="top"><a class="brand" href="#home"><span class="logo" aria-hidden="true"></span>Rosters tutorials</a><span class="ver">Version 4</span><button id="menu" type="button" aria-expanded="false" aria-controls="toc">Contents</button></header>
<div class="wrap">
<aside id="toc">${toc}</aside>
<main>
<section id="hero" hidden>
<div class="hero-text"><h1>Learn Rosters step by step</h1><p>Each tutorial explains one idea, then you try it in the running application with the sample data. The <strong>major set</strong> is the daily work with rosters; the <strong>minor set</strong> is the setup behind it.</p><p class="cta"><a class="btn" href="#g0">Start with Getting started</a><a class="btn alt" href="#m1">Read the roster grid</a></p></div>
<figure class="hero-pic"><button class="zoom" type="button" aria-label="Enlarge"><img src="img/m1-grid.png" alt="The Train Control roster grid in January 2027, as the supervisor of Team 1 sees it." width="1440" height="900"></button></figure>
</section>
${sections}
</main>
</div>
<dialog id="lb"><button type="button" id="lbx" aria-label="Close">×</button><img alt=""><p></p></dialog>
<script>${js}</script>
</body>
</html>`;

fs.mkdirSync(path.join(OUT, "img"), { recursive: true });
fs.writeFileSync(path.join(OUT, "index.html"), page);
const used = new Set([...page.matchAll(/img\/([\w-]+)\.png/g)].map((m) => m[1]));
for (const f of used) fs.copyFileSync(path.join(SHOTS, `${f}.png`), path.join(OUT, "img", `${f}.png`));
const missing = fs.readdirSync(SHOTS).map((f) => f.replace(".png", "")).filter((f) => !used.has(f));
console.log(`index.html ${(page.length / 1024).toFixed(0)} KB, ${used.size} images; not used: ${missing.join(", ") || "none"}`);
