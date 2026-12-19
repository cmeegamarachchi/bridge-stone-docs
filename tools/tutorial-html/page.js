{
  const views = [...document.querySelectorAll("main article")];
  const links = [...document.querySelectorAll("aside a")];
  const hero = document.getElementById("hero");
  let mermaidLoaded = false;

  function drawDiagrams(view) {
    const nodes = view.querySelectorAll("pre.mermaid:not([data-processed])");
    if (!nodes.length) return;
    const run = () => {
      const dark = document.documentElement.dataset.theme === "dark" ||
        (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
      window.mermaid.initialize({ startOnLoad: false, theme: dark ? "dark" : "neutral" });
      window.mermaid.run({ nodes: [...nodes] }).catch(() => {});
    };
    if (window.mermaid) return run();
    if (mermaidLoaded) return;
    mermaidLoaded = true;
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/mermaid/10.9.1/mermaid.min.js";
    s.onload = run;
    document.head.appendChild(s);
  }

  function show() {
    const id = location.hash.slice(1);
    const view = document.getElementById("v-" + id) || document.getElementById("v-home");
    for (const v of views) v.hidden = v !== view;
    hero.hidden = view.id !== "v-home";
    const current = view.id.slice(2);
    for (const a of links) a.toggleAttribute("aria-current", a.dataset.id === current);
    const title = view.querySelector("h1")?.textContent || "Rosters tutorials";
    document.title = current === "home" ? "Rosters tutorials" : title + " · Rosters tutorials";
    document.body.classList.remove("open");
    document.getElementById("menu").setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);
    drawDiagrams(view);
  }
  addEventListener("hashchange", show);
  show();

  const menu = document.getElementById("menu");
  menu.addEventListener("click", () => {
    const open = document.body.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });

  const lb = document.getElementById("lb");
  const lbImg = lb.querySelector("img");
  const lbText = lb.querySelector("p");
  document.addEventListener("click", (e) => {
    const z = e.target.closest(".zoom");
    if (!z) return;
    const img = z.querySelector("img");
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbText.textContent = z.closest("figure")?.querySelector("figcaption")?.textContent || img.alt;
    lb.showModal();
  });
  document.getElementById("lbx").addEventListener("click", () => lb.close());
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
}
