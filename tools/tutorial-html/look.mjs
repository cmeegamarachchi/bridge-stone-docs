// Renders the built page at a desktop and a phone width, light and dark, and reports any sideways
// scroll or script error. Writes out/look-*.png.
import { chromium } from "playwright";
import path from "path";
const dir = path.resolve(process.argv[2] ?? new URL("../../tutorials/v4/html", import.meta.url).pathname);
const b = await chromium.launch();
for (const [w, h, scheme, hash, name] of [[1280, 860, "light", "", "home"], [400, 860, "dark", "#n8", "n8-phone"], [1280, 860, "light", "#g1", "g1"]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, colorScheme: scheme });
  p.on("pageerror", (e) => console.log("PAGEERROR", e.message));
  await p.goto(`file://${dir}/index.html${hash}`); await p.waitForTimeout(hash === "#g1" ? 4000 : 1200);
  if (hash === "#n8") await p.evaluate(() => window.scrollTo(0, 2300));
  if (hash === "#g1") await p.evaluate(() => document.querySelector("#v-g1 pre.mermaid")?.scrollIntoView());
  await p.screenshot({ path: new URL(`./out/look-${name}.png`, import.meta.url).pathname });
  console.log(name, await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: innerWidth, svg: !!document.querySelector("#v-g1 svg") })));
  await p.close();
}
await b.close();
