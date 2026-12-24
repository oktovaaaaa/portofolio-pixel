/* Portofolio Pixel — logika halaman (vanilla JS, tanpa build) */
(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  let lang = localStorage.getItem("px-lang") || "id";
  const t = (v) => (v && typeof v === "object" ? v[lang] ?? v.id : v);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- teks antarmuka ---------- */
  const I18N = {
    "nav.about": { id: "Tentang", en: "About" },
    "nav.exp": { id: "Pengalaman", en: "Experience" },
    "nav.projects": { id: "Proyek", en: "Projects" },
    "nav.certs": { id: "Sertifikat", en: "Certificates" },
    "nav.stats": { id: "Statistik", en: "Statistics" },
    "nav.contact": { id: "Kontak", en: "Contact" },
    "hero.cta1": { id: "Lihat Proyek", en: "View Projects" },
    "hero.cta2": { id: "Unduh CV", en: "Download CV" },
    "about.title": { id: "Tentang Saya", en: "About Me" },
    "about.loc": { id: "LOKASI", en: "LOCATION" },
    "about.campus": { id: "KAMPUS", en: "CAMPUS" },
    "about.proj": { id: "PROYEK", en: "PROJECTS" },
    "about.cert": { id: "SERTIFIKAT", en: "CERTIFICATES" },
    "about.skills": { id: "// Keahlian", en: "// Skills" },
    "exp.title": { id: "Pengalaman", en: "Experience" },
    "exp.edu": { id: "// Pendidikan", en: "// Education" },
    "proj.title": { id: "Proyek", en: "Projects" },
    "cert.title": { id: "Sertifikat", en: "Certificates" },
    "stats.title": { id: "Statistik Pengunjung", en: "Visitor Statistics" },
    "contact.title": { id: "Ayo bangun sesuatu bersama.", en: "Let's build something together." },
    "contact.desc": {
      id: "Terbuka untuk magang, freelance, lomba, maupun kolaborasi proyek data & web.",
      en: "Open to internships, freelance, competitions, and data & web collaborations.",
    },
  };

  const PROJ_CATS = [
    ["all", { id: "Semua", en: "All" }],
    ["web", { id: "Web & App", en: "Web & App" }],
    ["data", { id: "Data & AI", en: "Data & AI" }],
    ["game", { id: "Game", en: "Game" }],
  ];
  const CERT_CATS = [
    ["all", { id: "Semua", en: "All" }],
    ["aws", "AWS"],
    ["oracle", "Oracle"],
    ["cloud", "Alibaba Cloud"],
    ["data", { id: "Data & AI", en: "Data & AI" }],
    ["award", { id: "Penghargaan", en: "Awards" }],
  ];

  let projCat = "all";
  let certCat = "all";
  const PER_PAGE = 8;
  let projPage = 0;
  let certPage = 0;

  /* ---------- LOADER ---------- */
  const loader = $("#loader");
  const bar = $("#loaderBar");
  const BLOCKS = 14;
  bar.innerHTML = "<i></i>".repeat(BLOCKS);
  const loaderLines = ["summoning okto", "putting on the hat", "charging the wand", "ready!"];
  let lstep = 0;
  const started = Date.now();
  const tick = setInterval(() => {
    lstep = Math.min(lstep + 1, BLOCKS);
    $$("i", bar).forEach((b, i) => b.classList.toggle("on", i < lstep));
    $("#loaderText").textContent = loaderLines[Math.min(3, Math.floor((lstep / BLOCKS) * 4))];
  }, 110);
  function hideLoader() {
    const wait = Math.max(0, 1700 - (Date.now() - started));
    setTimeout(() => {
      clearInterval(tick);
      $$("i", bar).forEach((b) => b.classList.add("on"));
      $("#loaderText").textContent = "ready!";
      setTimeout(() => {
        loader.classList.add("done");
        document.body.classList.remove("is-loading");
        typeTerminal();
      }, 260);
    }, wait);
  }
  if (document.readyState === "complete") hideLoader();
  else window.addEventListener("load", hideLoader);

  /* ---------- TEMA & BAHASA ---------- */
  const themeBtn = $("#themeBtn");
  function paintThemeBtn() {
    themeBtn.textContent = document.documentElement.getAttribute("data-theme") === "dark" ? "☀" : "☾";
  }
  paintThemeBtn();
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("px-theme", next);
    paintThemeBtn();
  });

  $("#langBtn").addEventListener("click", () => {
    lang = lang === "id" ? "en" : "id";
    localStorage.setItem("px-lang", lang);
    renderAll();
    typeTerminal(true);
  });

  /* ---------- MENU MOBILE ---------- */
  $("#menuBtn").addEventListener("click", () => $("#navLinks").classList.toggle("open"));
  $$("#navLinks a").forEach((a) => a.addEventListener("click", () => $("#navLinks").classList.remove("open")));

  /* ---------- RENDER ---------- */
  function renderStatic() {
    document.documentElement.lang = lang;
    $("#langBtn").textContent = lang === "id" ? "EN" : "ID";
    $$("[data-i18n]").forEach((el) => {
      const v = I18N[el.dataset.i18n];
      if (v) el.textContent = t(v);
    });
    $("#heroTitle").innerHTML = (lang === "id" ? "Halo, saya" : "Hi, I'm") + '<br /><span class="hl">Oktova</span> Samosir.';
    $("#heroStatus").textContent = t(PROFILE.status);
    $("#heroRole").textContent = t(PROFILE.role);
    $("#cvBtn").href = PROFILE.cv;
    $("#bio").innerHTML = t(PROFILE.bio).map((p) => `<p>${p}</p>`).join("");
    $("#fLoc").textContent = t(PROFILE.location);
    $("#fCampus").textContent = t(PROFILE.campus);
    $("#fProj").textContent = PROJECTS.length + "+";
    $("#fCert").textContent = CERTIFICATES.length + "+";
    $("#projCount").textContent = PROJECTS.length;
    $("#certCount").textContent = CERTIFICATES.length;
    $("#year").textContent = new Date().getFullYear();
  }

  function renderSkills() {
    $("#skills").innerHTML = SKILLS.map(
      (g) => `<div class="skill-group px-card reveal"><h3>${esc(t(g.group))}</h3>
        <div class="chips">${g.items.map((i) => `<span class="chip">${esc(i)}</span>`).join("")}</div></div>`
    ).join("");
  }

  function renderExperience() {
    $("#timeline").innerHTML = EXPERIENCES.map(
      (e) => `<article class="tl-item px-card reveal">
        <div class="tl-thumb"><img loading="lazy" src="${esc(e.img)}" alt="" /></div>
        <div>
          <div class="tl-period">${esc(t(e.period))}</div>
          <div class="tl-title">${esc(t(e.role))}</div>
          <div class="tl-org">${esc(t(e.org))}</div>
          <p class="tl-desc">${esc(t(e.desc))}</p>
        </div></article>`
    ).join("");
    $("#edu").innerHTML = EDUCATION.map(
      (e) => `<div class="edu px-card reveal"><img loading="lazy" src="${esc(e.img)}" alt="${esc(e.school)}" />
        <div><div class="tl-period">${esc(t(e.period))}</div><div class="tl-title">${esc(e.school)}</div>
        <div class="tl-org">${esc(t(e.desc))}</div></div></div>`
    ).join("");
  }

  function renderFilters(el, cats, current, onPick) {
    el.innerHTML = cats
      .map(([k, label]) => `<button class="filter${k === current ? " active" : ""}" data-k="${k}">${esc(t(label))}</button>`)
      .join("");
    $$(".filter", el).forEach((b) => b.addEventListener("click", () => onPick(b.dataset.k)));
  }

  /* Pagination: 8 data per halaman; saat pindah halaman, gulir ke awal section */
  function renderPager(el, total, page, onGo, sectionId) {
    const pages = Math.ceil(total / PER_PAGE);
    if (pages <= 1) { el.innerHTML = ""; return; }
    const prev = lang === "id" ? "Sebelumnya" : "Previous";
    const next = lang === "id" ? "Berikutnya" : "Next";
    let h = `<button class="pg-btn" data-go="${page - 1}" ${page === 0 ? "disabled" : ""} aria-label="${prev}">&lt;</button>`;
    for (let i = 0; i < pages; i++) {
      h += `<button class="pg-btn${i === page ? " active" : ""}" data-go="${i}" ${i === page ? 'aria-current="page"' : ""}>${i + 1}</button>`;
    }
    h += `<button class="pg-btn" data-go="${page + 1}" ${page === pages - 1 ? "disabled" : ""} aria-label="${next}">&gt;</button>`;
    const from = page * PER_PAGE + 1, to = Math.min(total, (page + 1) * PER_PAGE);
    h += `<span class="pg-info">${from}–${to} / ${total}</span>`;
    el.innerHTML = h;
    $$(".pg-btn", el).forEach((b) =>
      b.addEventListener("click", () => {
        onGo(+b.dataset.go);
        document.getElementById(sectionId).scrollIntoView({ behavior: "smooth", block: "start" });
      })
    );
  }

  const ICON_EXT = '<svg viewBox="0 0 16 16" fill="currentColor" shape-rendering="crispEdges"><path d="M8 2h6v6h-2V5.4L7 10.4 5.6 9l5-5H8zM2 4h4v2H4v6h6v-2h2v4H2z"/></svg>';
  const ICON_CODE = '<svg viewBox="0 0 16 16" fill="currentColor" shape-rendering="crispEdges"><path d="M5 4h2v2H5v1H4v2h1v1h2v2H5v-1H4V9H3V7h1V5h1zm6 0v1h1v2h1v2h-1v2h-1v1H9v-2h2V9h1V7h-1V6H9V4z"/></svg>';

  /* Kartu multi-situs: gambar Portofolio 1..4 bergantian tiap 3 detik, tombol ke-i ikut menyala;
     arahkan kursor ke tombol untuk langsung melihat gambarnya (pergantian dijeda). */
  let multiTimer = 0;
  function setupMultiSite() {
    clearInterval(multiTimer);
    const card = $("#projectGrid .multi-site");
    if (!card) return;
    const imgs = $$(".project-img img", card), btns = $$(".site-btn", card), badge = $("[data-slide]", card);
    let cur = 0, hold = false;
    const show = (i) => {
      cur = i;
      card.dataset.slide = i;
      imgs.forEach((im, k) => im.classList.toggle("on", k === i));
      btns.forEach((b, k) => b.classList.toggle("primary", k === i));
      badge.textContent = `${lang === "id" ? "PORTOFOLIO" : "PORTFOLIO"} ${i + 1}`;
    };
    btns.forEach((b) => {
      b.addEventListener("mouseenter", () => { hold = true; show(+b.dataset.i); });
      b.addEventListener("focus", () => { hold = true; show(+b.dataset.i); });
    });
    $(".site-links", card).addEventListener("mouseleave", () => (hold = false));
    multiTimer = setInterval(() => { if (!hold && !document.hidden) show((cur + 1) % imgs.length); }, 3000);
  }

  function renderProjects() {
    renderFilters($("#projFilters"), PROJ_CATS, projCat, (k) => { projCat = k; projPage = 0; renderProjects(); });
    const list = PROJECTS.filter((p) => projCat === "all" || p.cat === projCat);
    projPage = Math.min(projPage, Math.max(0, Math.ceil(list.length / PER_PAGE) - 1));
    const catLabel = Object.fromEntries(PROJ_CATS);
    $("#projectGrid").innerHTML = list
      .slice(projPage * PER_PAGE, (projPage + 1) * PER_PAGE)
      .map((p) => {
        const idx = PROJECTS.indexOf(p);
        const title = t(p.title);
        // Kartu multi-situs: semua gambar ditumpuk & bergantian, satu tombol per situs
        const media = p.sites
          ? p.images.map((src, i) => `<img loading="lazy" src="${esc(src)}" alt="${esc(title)} ${i + 1}" class="${i === 0 ? "on" : ""}" />`).join("") +
            `<span class="count" data-slide>${lang === "id" ? "PORTOFOLIO" : "PORTFOLIO"} 1</span>`
          : `<img loading="lazy" src="${esc(p.images[0])}" alt="${esc(title)}" />` +
            (p.images.length > 1 ? `<span class="count">${p.images.length} IMG</span>` : "");
        const links = p.sites
          ? p.sites.map((url, i) =>
              `<a class="px-btn site-btn${i === 0 ? " primary" : ""}${i === p.currentSite ? " here" : ""}" data-i="${i}" href="${esc(url)}" target="_blank" rel="noopener" title="${esc(url.replace("https://www.", ""))}">${ICON_EXT}${lang === "id" ? "Portofolio" : "Portfolio"} ${i + 1}${i === p.currentSite ? `<em>${lang === "id" ? "di sini" : "here"}</em>` : ""}</a>`
            ).join("")
          : `${p.view ? `<a class="px-btn primary" href="${esc(p.view)}" target="_blank" rel="noopener">${ICON_EXT}${lang === "id" ? "Lihat" : "View"}</a>` : ""}
              ${p.code ? `<a class="px-btn" href="${esc(p.code)}" target="_blank" rel="noopener">${ICON_CODE}Code</a>` : ""}`;
        return `<article class="project px-card${p.sites ? " multi-site" : ""}">
          <div class="project-img" data-p="${idx}">${media}</div>
          <div class="project-body">
            <div class="project-cat">[${esc(t(catLabel[p.cat]))}]</div>
            <h3 class="project-title">${esc(title)}</h3>
            <div class="project-sub">${esc(t(p.sub))}</div>
            <p class="project-desc">${esc(t(p.desc))}</p>
            <div class="chips">${p.tags.map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div>
            <div class="project-links${p.sites ? " site-links" : ""}">${links}</div>
          </div></article>`;
      })
      .join("");
    $$(".project-img").forEach((el) =>
      el.addEventListener("click", () => {
        const p = PROJECTS[+el.dataset.p];
        const start = p.sites ? +(el.closest(".multi-site").dataset.slide || 0) : 0;
        openLightbox(p.images.map((src, i) => ({ src, cap: p.sites ? `${lang === "id" ? "Portofolio" : "Portfolio"} ${i + 1}` : t(p.title) })), start);
      })
    );
    setupMultiSite();
    renderPager($("#projPager"), list.length, projPage, (i) => { projPage = i; renderProjects(); }, "projects");
  }

  function renderCerts() {
    renderFilters($("#certFilters"), CERT_CATS, certCat, (k) => { certCat = k; certPage = 0; renderCerts(); });
    // `also` = kategori tambahan, jadi satu sertifikat bisa muncul di beberapa filter
    const list = CERTIFICATES.filter((c) => certCat === "all" || c.cat === certCat || (c.also || []).includes(certCat));
    certPage = Math.min(certPage, Math.max(0, Math.ceil(list.length / PER_PAGE) - 1));
    const start = certPage * PER_PAGE;
    $("#certGrid").innerHTML = list
      .slice(start, start + PER_PAGE)
      .map(
        (c, i) => `<article class="cert px-card" data-i="${start + i}">
          <div class="cert-img"><img loading="lazy" src="${esc(c.img)}" alt="${esc(c.name)}" /></div>
          <div class="cert-body"><div class="cert-issuer">${esc(c.issuer)}</div>
          <div class="cert-name">${esc(c.name)}</div><div class="cert-date">${esc(c.date)}</div></div></article>`
      )
      .join("");
    $$(".cert").forEach((el) =>
      el.addEventListener("click", () =>
        openLightbox(list.map((c) => ({ src: c.img, cap: `${c.name} — ${c.issuer}` })), +el.dataset.i)
      )
    );
    renderPager($("#certPager"), list.length, certPage, (i) => { certPage = i; renderCerts(); }, "certificates");
  }

  function renderContact() {
    const L = [
      ["Email", "mailto:" + PROFILE.email, true],
      ["WhatsApp", PROFILE.whatsapp],
      ["GitHub", PROFILE.socials.github],
      ["LinkedIn", PROFILE.socials.linkedin],
      ["Instagram", PROFILE.socials.instagram],
    ];
    $("#contactLinks").innerHTML = L.map(
      ([n, href, primary]) => `<a class="px-btn${primary ? " primary" : ""}" href="${esc(href)}" target="_blank" rel="noopener">${n}</a>`
    ).join("");
  }

  function renderAll() {
    renderStatic();
    renderSkills();
    renderExperience();
    renderProjects();
    renderCerts();
    renderContact();
    observeReveal();
  }

  /* ---------- TERMINAL ---------- */
  let typing = 0;
  function typeTerminal(reset) {
    const id = ++typing;
    const lines =
      lang === "id"
        ? [["$", "okto --whoami"], [">", "Oktova Yoga Praditia Samosir"], ["$", "okto --focus"], [">", "data analyst · fullstack · applied AI"], ["$", "okto --status"], [">", t(PROFILE.status).toLowerCase()]]
        : [["$", "okto --whoami"], [">", "Oktova Yoga Praditia Samosir"], ["$", "okto --focus"], [">", "data analyst · fullstack · applied AI"], ["$", "okto --status"], [">", t(PROFILE.status).toLowerCase()]];
    const term = $("#term");
    term.innerHTML = "";
    let li = 0, ci = 0, cur;
    (function step() {
      if (id !== typing) return;
      if (li >= lines.length) { term.insertAdjacentHTML("beforeend", '<span class="prompt">$ </span><span class="cursor">▌</span>'); return; }
      const [p, txt] = lines[li];
      if (ci === 0) {
        cur = document.createElement("div");
        cur.innerHTML = p === "$" ? '<span class="prompt">$ </span><span></span>' : '<span class="out"></span>';
        term.appendChild(cur);
      }
      const target = cur.lastElementChild;
      if (p === ">") { target.textContent = txt; li++; ci = 0; return setTimeout(step, reset ? 40 : 220); }
      target.textContent = txt.slice(0, ++ci);
      if (ci >= txt.length) { li++; ci = 0; return setTimeout(step, reset ? 40 : 260); }
      setTimeout(step, reset ? 8 : 45);
    })();
  }

  /* ---------- MASKOT HERO: animasi CSS, dijeda saat tidak terlihat ---------- */
  const scene = $("#oktoScene");
  if (scene && "IntersectionObserver" in window) {
    new IntersectionObserver(([en]) => scene.classList.toggle("is-off", !en.isIntersecting)).observe(scene);
  }

  /* ---------- OKTO PEMANDU DI SECTION PROYEK ----------
     Bergantian: keliling ke titik acak, atau terbang ke tombol yang sedang terlihat
     lalu menunjuknya dengan tongkat. Hanya berjalan saat section terlihat. */
  (function projectGuide() {
    const sec = $("#projects"), guide = $("#projGuide"), msg = $("#projGuideMsg"), arrow = $("#pokeArrow");
    if (!sec || !guide || matchMedia("(prefers-reduced-motion: reduce)").matches) { guide && guide.remove(); arrow && arrow.remove(); return; }

    const TALK = {
      view: { id: ["Klik ini! ✦", "Coba lihat yang ini!", "Yang ini keren lho!", "Psst... buka ini"], en: ["Click this! ✦", "Check this one!", "This one's cool!", "Psst... open this"] },
      code: { id: ["Intip kodenya?", "Source code-nya di sini!", "Mau lihat kodenya?"], en: ["Peek at the code?", "Source code's here!", "Wanna see the code?"] },
      next: { id: ["Masih ada lagi →", "Halaman lain seru juga!", "Lanjut, yuk!"], en: ["There's more →", "Next page is fun too!", "Let's go on!"] },
      idle: { id: ["Okto keliling~", "Lihat-lihat dulu ✦", "Hmm, yang mana ya?"], en: ["Okto's touring~", "Just looking around ✦", "Hmm, which one?"] },
      site: { id: ["Mampir ke versi ini!", "Coba portofolio lain ✦", "Versi ini beda lho!"], en: ["Visit this version!", "Try another portfolio ✦", "This one's different!"] },
      here: { id: ["Kamu lagi di sini ✦"], en: ["You're here ✦"] },
    };
    const pick = (a) => a[Math.floor(Math.random() * a.length)];
    const say = (kind) => { msg.textContent = pick(TALK[kind][lang] || TALK[kind].id); guide.classList.add("talk"); };

    let timer = 0, running = false, pos = null, last = null, poked = null;
    const size = () => guide.offsetWidth;

    function clearPoke() {
      if (poked) poked.classList.remove("okto-poke");
      poked = null;
      arrow.classList.remove("on");
      guide.classList.remove("talk");
    }
    function moveTo(x, y, face) {
      const s = sec.getBoundingClientRect();
      x = Math.max(0, Math.min(x, s.width - size()));
      if (pos) guide.classList.toggle("flip", face != null ? face === "left" : x < pos.x);
      pos = { x, y };
      guide.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
    }
    function targets() {
      return $$("#projectGrid .project-links .px-btn, #projPager .pg-btn:not(:disabled):not(.active)").filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.top > 90 && r.bottom < innerHeight - 30 && el !== last;
      });
    }
    function wander() {
      const s = sec.getBoundingClientRect(), S = size();
      const top = Math.max(0, 90 - s.top), bottom = Math.min(s.height, innerHeight - s.top) - S - 20;
      moveTo(Math.random() * (s.width - S), top + Math.random() * Math.max(0, bottom - top));
      if (Math.random() < 0.5) setTimeout(() => running && say("idle"), 900);
      timer = setTimeout(tick, 2200 + Math.random() * 800);
    }
    function tick() {
      clearPoke();
      const list = targets();
      if (!list.length || Math.random() < 0.3) return wander();
      const el = (last = pick(list));
      const s = sec.getBoundingClientRect(), r = el.getBoundingClientRect(), S = size();
      const t = { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height };
      // ujung tongkat ada di ~(84%, 36%) gambar; saat dibalik ~(16%, 36%)
      const faceRight = t.x > S * 0.9;
      const x = faceRight ? t.x - S * 0.84 + 2 : t.x + t.w - S * 0.16 - 2;
      moveTo(x, t.y + t.h * 0.5 - S * 0.36, faceRight ? "right" : "left");
      timer = setTimeout(() => {
        if (!running) return;
        poked = el;
        el.classList.add("okto-poke");
        arrow.style.transform = `translate(${Math.round(t.x + t.w / 2 - 7)}px, ${Math.round(t.y - 22)}px)`;
        arrow.classList.add("on");
        say(el.classList.contains("pg-btn") ? "next" : el.classList.contains("site-btn") ? (el.classList.contains("here") ? "here" : "site") : el.classList.contains("primary") ? "view" : "code");
        timer = setTimeout(tick, 2600 + Math.random() * 1000);
      }, 1150);
    }
    function start() {
      if (running) return;
      running = true;
      if (!pos) {
        // muncul pertama kali dari sisi kanan, tanpa transisi
        const s = sec.getBoundingClientRect();
        guide.style.transition = "none";
        moveTo(s.width - size(), Math.max(0, 120 - s.top));
        guide.offsetWidth;
        guide.style.transition = "";
      }
      guide.classList.add("on");
      timer = setTimeout(tick, 600);
    }
    function stop() {
      running = false;
      clearTimeout(timer);
      clearPoke();
    }
    let inView = false;
    new IntersectionObserver(([en]) => { inView = en.isIntersecting; inView && !document.hidden ? start() : stop(); }, { threshold: 0.1 }).observe(sec);
    document.addEventListener("visibilitychange", () => (inView && !document.hidden ? start() : stop()));
  })();

  /* ---------- LIGHTBOX ---------- */
  const lb = $("#lightbox");
  let lbItems = [], lbIdx = 0;
  function showLb() {
    const it = lbItems[lbIdx];
    $("#lbImg").src = it.src;
    $("#lbImg").alt = it.cap;
    $("#lbCap").textContent = it.cap;
    $("#lbCount").textContent = `${lbIdx + 1}/${lbItems.length}`;
    $("#lbPrev").style.display = $("#lbNext").style.display = lbItems.length > 1 ? "" : "none";
  }
  function openLightbox(items, i) { lbItems = items; lbIdx = i; showLb(); lb.classList.add("open"); document.body.style.overflow = "hidden"; }
  function closeLb() { lb.classList.remove("open"); document.body.style.overflow = ""; }
  const move = (d) => { lbIdx = (lbIdx + d + lbItems.length) % lbItems.length; showLb(); };
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", () => move(-1));
  $("#lbNext").addEventListener("click", () => move(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "ArrowRight") move(1);
  });

  /* ---------- REVEAL & NAV AKTIF ---------- */
  let io;
  function observeReveal() {
    if (!("IntersectionObserver" in window)) { $$(".reveal").forEach((el) => el.classList.add("in")); return; }
    io = io || new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 });
    $$(".reveal:not(.in)").forEach((el) => io.observe(el));
  }
  const secs = ["about", "experience", "projects", "certificates", "statistics", "contact"].map((id) => document.getElementById(id));
  window.addEventListener("scroll", () => {
    const y = window.scrollY + 140;
    let cur = "";
    secs.forEach((s) => { if (s.offsetTop <= y) cur = s.id; });
    $$("#navLinks a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
  }, { passive: true });

  renderAll();
})();
