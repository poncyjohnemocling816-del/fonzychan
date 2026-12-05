(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Hero data. Images sit in the SAME folder as index.html (w/h = image size). */
  const heroes = [
    { id: "zenaro", name: "Zenaro", role: "Fighter", c: "#f43f5e", w: 900, h: 1200, q: "Fight for what you believe in.", d: "Durable duelists who win drawn-out brawls with a mix of damage and staying power.", s: ["Flame Slash", "Inferno Strike", "Blade Surge", "Dragon's Wrath"] },
    { id: "darius", name: "Darius", role: "Marksman", c: "#38bdf8", w: 1073, h: 1200, q: "Aim true, hit harder.", d: "Ranged damage dealers who scale into late-game carries. Stay safe and keep shooting.", s: ["Rapid Shot", "Piercing Arrow", "Photon Blast", "Final Shot"] },
    { id: "atlas", name: "Atlas", role: "Tank", c: "#f59e0b", w: 1200, h: 1146, q: "I will protect the innocent.", d: "Frontline protectors who soak up damage, start team fights, and open space for allies.", s: ["Shield Bash", "Guardian Stance", "Holy Barrier", "Divine Judgment"] },
    { id: "aurelia", name: "Aurelia", role: "Mage", c: "#67e8f9", w: 1200, h: 1163, q: "Let the stars guide you.", d: "Burst and area damage specialists who control the battlefield with powerful spells.", s: ["Frost Bolt", "Ice Prison", "Glacial Aura", "Celestial Dominion"] },
    { id: "kagurae", name: "Kagurae", role: "Assassin", c: "#c084fc", w: 1083, h: 1200, q: "Disappear... and strike.", d: "Fast flankers who dive the backline and remove key targets in seconds.", s: ["Shadow Dash", "Blade Dance", "Phantom Step", "Death Blossom"] },
    { id: "seraphine", name: "Seraphine", role: "Support", c: "#f472b6", w: 853, h: 1200, q: "Together, we are stronger.", d: "Healers and enablers who shield allies and win fights through teamwork.", s: ["Healing Light", "Purity Aura", "Blessing Wind", "Celestial Grace"] }
  ];
  /* Standalone build injects window.AETHER_IMG (embedded images); otherwise load from the folder */
  const src = (h) => (window.AETHER_IMG && window.AETHER_IMG[h.id]) || h.id + ".jpg";
  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.substr(i, 2), 16)).join(",");

  /* Missing-image fallback: show a labeled placeholder instead of a broken icon */
  function placeholder(h) {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${h.w} ${h.h}'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${h.c}'/><stop offset='1' stop-color='#0f172a'/></linearGradient></defs><rect width='100%' height='100%' fill='url(#g)'/><text x='50%' y='48%' fill='#fff' font-size='${h.w / 8}' font-family='sans-serif' font-weight='700' text-anchor='middle'>${h.name}</text><text x='50%' y='56%' fill='#fff' fill-opacity='.8' font-size='${h.w / 22}' font-family='sans-serif' text-anchor='middle'>Image not found: keep ${h.id}.jpg next to index.html</text></svg>`;
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }
  document.addEventListener("error", (e) => {
    const t = e.target;
    if (!t || t.tagName !== "IMG" || t.dataset.fb) return;
    const m = (t.getAttribute("src") || "").match(/([a-z]+)\.jpg/);
    const h = heroes.find((x) => m && x.id === m[1]) || heroes[0];
    t.dataset.fb = "1";
    t.src = placeholder(h);
    console.warn("Aether Legends: could not load " + h.id + ".jpg. Keep all files in one folder.");
  }, true);

  /* Mobile nav (smooth scrolling is handled in CSS) */
  const nav = $("#nav"), burger = $("#burger");
  const setNav = (o) => { nav.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); };
  burger.addEventListener("click", () => setNav(!nav.classList.contains("open")));
  $$("#nav a").forEach((a) => a.addEventListener("click", () => setNav(false)));

  /* Hero select */
  const hero = $(".hero"), fg = $(".fg"), bgi = $(".bgi"), thumbs = $("#thumbs");
  let cur = 0, timer, swap;
  thumbs.innerHTML = heroes.map((h, i) =>
    `<button role="tab" aria-selected="${i === 0}" aria-label="${h.name}, ${h.role}" data-i="${i}"><img src="${src(h)}" alt=""></button>`).join("");
  const tbtn = $$("button", thumbs);
  function pick(i) {
    cur = i;
    const h = heroes[i];
    hero.style.setProperty("--ac", h.c);
    hero.style.setProperty("--acr", rgb(h.c));
    tbtn.forEach((b, n) => { b.classList.toggle("on", n === i); b.setAttribute("aria-selected", n === i); });
    if (fg.getAttribute("src") === src(h)) return;          // already showing: avoid a stuck fade
    fg.style.opacity = 0;
    clearTimeout(swap);
    swap = setTimeout(() => {
      delete fg.dataset.fb; delete bgi.dataset.fb;
      fg.onload = () => { fg.style.opacity = 1; };
      fg.alt = `${h.name}, ${h.role}`;
      fg.src = bgi.src = src(h);
    }, 180);
  }
  function auto() {
    clearInterval(timer);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      timer = setInterval(() => pick((cur + 1) % heroes.length), 6000);
  }
  tbtn.forEach((b) => b.addEventListener("click", () => { pick(+b.dataset.i); auto(); }));
  $(".select").addEventListener("mouseenter", () => clearInterval(timer));
  $(".select").addEventListener("mouseleave", auto);
  pick(0); auto();

  /* Role selector */
  const rbox = $(".roles"), rtabs = $("#rtabs"), rpanel = $("#rpanel");
  rtabs.innerHTML = heroes.map((h, i) => `<button role="tab" aria-selected="false" data-i="${i}">${h.role}</button>`).join("");
  const rbtn = $$("button", rtabs);
  function showRole(i) {
    const h = heroes[i];
    rbox.style.setProperty("--rc", h.c);
    rbox.style.setProperty("--rcr", rgb(h.c));
    rbtn.forEach((b, n) => { b.classList.toggle("on", n === i); b.setAttribute("aria-selected", n === i); });
    rpanel.innerHTML = `<div class="portrait"><img src="${src(h)}" alt="${h.name} portrait" width="${h.w}" height="${h.h}"></div>
      <div><h4>${h.role}</h4><p class="who">Featured hero: ${h.name}</p><p class="q">"${h.q}"</p><p class="d">${h.d}</p>
      <ul class="skills">${h.s.map((s, n) => `<li class="${n === 3 ? "ult" : ""}">${s}${n === 3 ? "<small>Ultimate</small>" : ""}</li>`).join("")}</ul></div>`;
    rpanel.style.animation = "none"; void rpanel.offsetWidth; rpanel.style.animation = "";
  }
  rbtn.forEach((b) => b.addEventListener("click", () => showRole(+b.dataset.i)));
  showRole(2);

  /* Gallery + lightbox (with a fallback for browsers without <dialog>) */
  const strip = $("#strip"), lb = $("#lb"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
  strip.innerHTML = heroes.map((h, i) =>
    `<button class="tile" style="--tc:${h.c};--tcr:${rgb(h.c)}" data-i="${i}" aria-label="Enlarge ${h.name}"><img src="${src(h)}" alt="${h.name}, ${h.role}" width="${h.w}" height="${h.h}"><span>${h.name}<small>${h.role}</small></span></button>`).join("");
  let g = 0;
  const openLb = () => (lb.showModal ? lb.showModal() : lb.setAttribute("open", ""));
  const closeLb = () => (lb.close ? lb.close() : lb.removeAttribute("open"));
  function show(n) {
    g = (n + heroes.length) % heroes.length;
    delete lbImg.dataset.fb;
    lbImg.src = src(heroes[g]); lbImg.alt = heroes[g].name;
    lbCap.textContent = `${heroes[g].name} · ${heroes[g].role}`;
  }
  $$(".tile").forEach((t) => t.addEventListener("click", () => { show(+t.dataset.i); openLb(); }));
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", () => show(g - 1));
  $("#lbNext").addEventListener("click", () => show(g + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(g - 1);
    if (e.key === "ArrowRight") show(g + 1);
    if (e.key === "Escape") closeLb();
  });

  $("#yr").textContent = new Date().getFullYear();
})();