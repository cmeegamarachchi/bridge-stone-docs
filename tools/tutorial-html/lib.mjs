// Opens a browser signed in as one of the sample accounts, on the scratch copy only.
import { chromium } from "playwright";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";

execFileSync(fileURLToPath(new URL("./check-api.sh", import.meta.url)), { stdio: "inherit" });
export const BASE = process.env.ROSTERS_UI ?? "http://localhost:5173";

export async function open(user, opts = {}) {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: opts.width ?? 1440, height: opts.height ?? 900 },
    timezoneId: "Australia/Perth",
    locale: "en-AU",
  });
  const page = await context.newPage();
  page.on("pageerror", (e) => console.log("PAGEERROR", e.message));
  const accounts = await (await context.request.get(`${BASE}/auth/dev/accounts`)).json();
  const a = accounts.find((x) => x.username.startsWith(user + "@") || x.username.startsWith(user + "."));
  if (!a) throw new Error("no account " + user);
  const r = await context.request.post(`${BASE}/auth/dev/sign-in`, { data: { account_id: a.id } });
  if (!r.ok()) throw new Error("sign-in " + r.status());
  return { browser, context, page, account: a };
}
