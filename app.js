// Builds the pages from content.js. You shouldn't need to edit this file.
(function () {
  const sidebar = document.getElementById("sidebar");
  const main = document.getElementById("main");

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Every project in order, so pages can link to previous / next.
  const all = SITE.sections.flatMap((s) => s.items.map((it) => ({ ...it, section: s })));

  // Image that turns into a grey labelled box if the file isn't there yet.
  const img = (src, alt) =>
    `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"
      onerror="this.outerHTML='<div class=&quot;ph&quot;>${esc(esc(src))}</div>'">`;

  function renderSidebar(route) {
    sidebar.innerHTML = `
      <a href="#/" class="site-name">${esc(SITE.name)}</a>
      <div class="site-tagline">${esc(SITE.tagline)}</div>
      ${SITE.sections.map((s) => `
        <nav class="nav-group">
          <h4><a href="#/${esc(s.id)}">${esc(s.title)}</a></h4>
          <ul>${s.items.map((it) => `
            <li><a href="#/p/${esc(it.slug)}" class="${route.slug === it.slug ? "active" : ""}">${esc(it.title)}</a></li>`).join("")}
          </ul>
        </nav>`).join("")}
      <nav class="nav-group">
        <h4><a href="#/about" class="${route.page === "about" ? "active" : ""}">About</a></h4>
      </nav>`;
  }

  function renderHome() {
    document.title = SITE.name;
    main.innerHTML = SITE.sections.map((s) => `
      <section class="section" id="${esc(s.id)}">
        <h2 class="section-title">${esc(s.title)}</h2>
        <div class="grid">${s.items.map((it) => `
          <a class="card" href="#/p/${esc(it.slug)}">
            <div class="thumb">${img(it.cover, it.title)}</div>
            <h3>${esc(it.title)}</h3>
            <p>${esc([it.summary, it.year].filter(Boolean).join(" — "))}</p>
          </a>`).join("")}
        </div>
      </section>`).join("");
  }

  function block(b) {
    if (b.heading) return `<h2>${esc(b.heading)}</h2>`;
    if (b.text) return `<p class="text">${esc(b.text)}</p>`;
    const cap = b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : "";
    if (b.image) return `<figure>${img(b.image, b.caption)}${cap}</figure>`;
    if (b.images) return `<figure><div class="row n${Math.min(b.images.length, 3)}">
      ${b.images.map((src) => img(src, b.caption)).join("")}</div>${cap}</figure>`;
    if (b.youtube) return `<figure><div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${esc(b.youtube)}" allowfullscreen></iframe></div>${cap}</figure>`;
    if (b.vimeo) return `<figure><div class="video"><iframe src="https://player.vimeo.com/video/${esc(b.vimeo)}" allowfullscreen></iframe></div>${cap}</figure>`;
    if (b.links) return `<p class="links">${b.links.map((l) =>
      `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</p>`;
    return "";
  }

  function renderProject(slug) {
    const i = all.findIndex((it) => it.slug === slug);
    if (i < 0) return renderHome();
    const p = all[i], prev = all[i - 1], next = all[i + 1];
    document.title = `${p.title} — ${SITE.name}`;
    main.innerHTML = `
      <article class="project">
        <a class="back" href="#/${esc(p.section.id)}">← ${esc(p.section.title)}</a>
        <h1>${esc(p.title)}</h1>
        <div class="meta">${[p.year, p.role].filter(Boolean).map((m) => `<span>${esc(m)}</span>`).join("")}</div>
        <div class="blocks">${(p.body || []).map(block).join("")}</div>
        <nav class="pager">
          <span>${prev ? `<a href="#/p/${esc(prev.slug)}">← ${esc(prev.title)}</a>` : ""}</span>
          <span>${next ? `<a href="#/p/${esc(next.slug)}">${esc(next.title)} →</a>` : ""}</span>
        </nav>
      </article>`;
  }

  function renderAbout() {
    const a = SITE.about;
    document.title = `About — ${SITE.name}`;
    main.innerHTML = `
      <article class="about">
        ${a.image ? `<div class="portrait">${img(a.image, SITE.name)}</div>` : ""}
        ${a.text.map((t) => `<p>${esc(t)}</p>`).join("")}
        <p class="links">${(a.links || []).map((l) =>
          `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</p>
      </article>`;
  }

  function route() {
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    const r = parts[0] === "p" ? { slug: parts[1] } : { page: parts[0] || "home" };
    renderSidebar(r);
    if (r.slug) { renderProject(r.slug); window.scrollTo(0, 0); }
    else if (r.page === "about") { renderAbout(); window.scrollTo(0, 0); }
    else {
      renderHome();
      const target = document.getElementById(r.page);
      target ? target.scrollIntoView() : window.scrollTo(0, 0);
    }
  }

  window.addEventListener("hashchange", route);
  route();
})();
