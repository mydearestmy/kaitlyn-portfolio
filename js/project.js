// Shows a project page inside index.html when the address ends with #<slug> (e.g. index.html#compactd).
// Project text and images come from js/projects.js. You normally don't need to edit this file.
// Any missing image shows a dashed placeholder box until you add the real file.
(() => {
  const list = window.PROJECTS || [];
  const home = document.getElementById("top"),
    page = document.getElementById("projectPage");
  const root = document.getElementById("project"),
    heroRoot = document.getElementById("projectHero");
  if (!home || !page || !root || !heroRoot) return;
  const baseTitle = document.title;
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const PH = "Image placeholder\nreplace in js/projects.js";
  const paras = (t, cls) =>
    []
      .concat(t || [])
      .map(
        (x) =>
          "<p" + (cls ? ' class="' + cls + '"' : "") + ">" + esc(x) + "</p>",
      )
      .join("");
  const ph = '<div class="ph">' + esc(PH) + "</div>";
  const img = (src, alt, lazy) =>
    src
      ? '<img src="' +
        esc(src) +
        '" alt="' +
        esc(alt) +
        '" data-ph="1"' +
        (lazy ? ' loading="lazy"' : "") +
        ">"
      : ph;
  const fig = (im, title) =>
    '<figure class="reveal' +
    (im.wide ? " wide" : "") +
    (im.tall ? " tall" : "") +
    '">' +
    img(im.src, im.alt || title, true) +
    (im.caption ? "<figcaption>" + esc(im.caption) + "</figcaption>" : "") +
    "</figure>";
  const arm = (scope) =>
    scope.querySelectorAll("img[data-ph]").forEach((im) => {
      im.addEventListener("error", () => {
        const d = document.createElement("div");
        d.className = "ph";
        d.textContent = PH;
        im.replaceWith(d);
      });
    });

  const render = (i) => {
    const p = list[i],
      next = list[(i + 1) % list.length];
    const hasVideo = p.video && /^[\w-]+$/.test(p.video),
      hero = p.hero || p.cover;
    const meta = [
      ["Type", p.label],
      ["Date", p.year],
      ["Role", p.role],
      ["Tools", p.tools],
    ]
      .filter((m) => m[1])
      .map(
        (m) => "<div><dt>" + m[0] + ":</dt><dd>" + esc(m[1]) + "</dd></div>",
      );
    if (p.link && p.link.url)
      meta.push(
        '<div><dt>Link:</dt><dd><a href="' +
          esc(p.link.url) +
          '" target="_blank" rel="noopener">' +
          esc(p.link.text || "Visit") +
          "</a></dd></div>",
      );

    heroRoot.innerHTML =
      '<header class="proj-hero"><a class="back" href="#projects">← All projects</a><div class="proj-hero-img">' +
      img(hero, p.title, false) +
      "</div>" +
      '<div class="proj-hero-text"><h1><span class="line"><span class="line-in">' +
      esc(p.title) +
      "</span></span></h1>" +
      '<div class="proj-hero-meta"><span>' +
      esc(p.label || "") +
      "</span><span>" +
      esc(p.year || "") +
      "</span></div></div></header>";

    const info =
      '<div class="proj-info"><div class="reveal"><p class="proj-k">Summary:</p><div class="proj-body">' +
      (p.summary ? paras(p.summary) : "") +
      paras(p.details) +
      "</div></div>" +
      (meta.length
        ? '<dl class="meta-list reveal" style="--d:.1s">' +
          meta.join("") +
          "</dl>"
        : "") +
      "</div>";
    const video = hasVideo
      ? '<div class="proj-media video reveal"><iframe src="https://www.youtube.com/embed/' +
        p.video +
        '" title="' +
        esc(p.title) +
        ' video" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>'
      : "";
    const embed =
      p.embed && /^https:\/\//.test(p.embed)
        ? '<div class="proj-media video reveal"><iframe src="' +
          esc(p.embed) +
          '" title="' +
          esc(p.title) +
          ' video" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen loading="lazy"></iframe></div>'
        : "";
    const videoFile = p.videoFile
      ? '<div class="proj-media reveal"><video controls playsinline preload="metadata"' +
        (p.poster ? ' poster="' + esc(p.poster) + '"' : "") +
        '><source src="' +
        esc(p.videoFile) +
        '" type="video/mp4"></video></div>'
      : "";
    const grid = (images, s) =>
      (images || []).length
        ? '<div class="proj-imgs' +
          (s.layout === "three" ? " three" : "") +
          (s.layout === "mosaic" ? " mosaic" : "") +
          (s.equal ? " equal" : "") +
          '"' +
          (s.ratio && /^\d+\/\d+$/.test(s.ratio)
            ? ' style="--ar:' + s.ratio + '"'
            : "") +
          ">" +
          images.map((im) => fig(im, p.title)).join("") +
          "</div>"
        : "";
    const groups = (s) =>
      (s.groups || [])
        .map(
          (g, n) =>
            '<div class="proj-group"><p class="proj-gk">' +
            esc(g.tag || "Reference") +
            " " +
            String(n + 1).padStart(2, "0") +
            (g.credit ? " · " + esc(g.credit) : "") +
            '</p><h3 class="proj-gh">' +
            esc(g.title) +
            "</h3>" +
            paras(g.text, "proj-st") +
            grid(g.images, {
              layout: g.layout || s.layout,
              equal: g.equal !== undefined ? g.equal : s.equal,
              ratio: g.ratio || s.ratio,
            }) +
            "</div>",
        )
        .join("");
    const sections = (p.sections || [])
      .map(
        (s) =>
          '<section class="proj-sec reveal"><p class="proj-k">' +
          esc(s.label || "") +
          "</p><div>" +
          (s.heading ? '<h2 class="proj-sh">' + esc(s.heading) + "</h2>" : "") +
          paras(s.text, "proj-st") +
          grid(s.images, s) +
          groups(s) +
          paras(s.after, "proj-st") +
          "</div></section>",
      )
      .join("");
    const hasImages =
      (p.images || []).length ||
      (p.sections || []).length ||
      hasVideo ||
      p.videoFile ||
      p.embed;
    const images = (p.images || []).length
      ? p.images
      : hasImages
        ? []
        : [{ wide: false }, { wide: false }];
    const gallery = images.length
      ? '<div class="gallery">' +
        images.map((im) => fig(im, p.title)).join("") +
        "</div>"
      : "";
    const credits = p.credits
      ? '<div class="credits">' + paras(p.credits) + "</div>"
      : "";
    const pager =
      '<nav class="pager" aria-label="More projects"><a class="back" href="#projects">← Back to projects</a>' +
      (list.length > 1
        ? '<a class="next" href="#' +
          next.slug +
          '"><small>Next project →</small><strong>' +
          esc(next.title) +
          "</strong></a>"
        : "") +
      "</nav>";
    root.innerHTML =
      info + video + embed + videoFile + sections + gallery + credits + pager;
    arm(heroRoot);
    arm(root);
    root.querySelectorAll("video source").forEach((s) =>
      s.addEventListener("error", () => {
        const box = s.closest(".proj-media");
        if (box)
          box.innerHTML =
            '<div class="ph">Video placeholder\nadd your .mp4 in js/projects.js (videoFile)</div>';
      }),
    );
    document.title = p.title + " — Kaitlyn";
    if (window.observeReveals) window.observeReveals(root);
  };

  const route = () => {
    let slug = "";
    try {
      slug = decodeURIComponent(location.hash.slice(1));
    } catch (e) {}
    const i = list.findIndex((p) => p.slug === slug);
    if (i >= 0) {
      render(i);
      home.hidden = true;
      page.hidden = false;
      scrollTo(0, 0);
    } else {
      const wasProject = !page.hidden;
      page.hidden = true;
      home.hidden = false;
      document.title = baseTitle;
      const target = slug && document.getElementById(slug);
      if (target) target.scrollIntoView();
      else if (wasProject) scrollTo(0, 0);
    }
  };
  addEventListener("hashchange", route);
  route();
})();
