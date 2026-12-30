(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, el = document) => el.querySelector(s);

  // Page-load transition
  const start = performance.now();
  const reveal = () =>
    setTimeout(
      () => document.documentElement.classList.add("loaded"),
      Math.max(0, 900 - (performance.now() - start)),
    );
  document.readyState === "complete"
    ? reveal()
    : addEventListener("load", reveal);

  // Rotating "Welcome"
  const words = [...document.querySelectorAll(".rot span")];
  let w = 0;
  if (words.length)
    setInterval(() => {
      const cur = words[w];
      w = (w + 1) % words.length;
      const nxt = words[w];
      cur.classList.replace("is-in", "is-out");
      nxt.classList.remove("is-out");
      nxt.classList.add("is-in");
      setTimeout(() => cur.classList.remove("is-out"), 800);
    }, 2600);

  // Scroll reveal
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      }),
    // threshold 0 + a small bottom margin: tall sections (e.g. long image galleries on a phone)
    // can never show 15% of their height at once, so they used to stay hidden
    { threshold: 0, rootMargin: "0px 0px -8% 0px" },
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  window.observeReveals = (root) =>
    root
      .querySelectorAll(".reveal:not(.visible)")
      .forEach((el) => io.observe(el));

  // Nav background on scroll
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Hero record: spins faster when scrolling, tilts toward the cursor
  const rec = $("#heroRecord"),
    par = $("#parallax");
  if (rec) {
    let angle = 0,
      lastY = scrollY,
      boost = 0;
    const tick = () => {
      boost += (Math.abs(scrollY - lastY) - boost) * 0.1;
      lastY = scrollY;
      angle += reduce ? 0 : 0.25 + Math.min(boost * 0.15, 8);
      rec.style.transform = `rotate(${angle}deg)`;
      requestAnimationFrame(tick);
    };
    tick();
    addEventListener("pointermove", (e) => {
      if (reduce || scrollY > innerHeight) return;
      const x = (e.clientX / innerWidth - 0.5) * 24,
        y = (e.clientY / innerHeight - 0.5) * 24;
      par.style.transform = `translate(${x}px,${y}px)`;
    });
  }

  // Projects: row that slides by itself, plus a slider visitors can drag to browse
  const track = $("#track"),
    group = $("#group"),
    marquee = $("#marquee"),
    range = $("#slider");
  if (group && range) {
    const total = group.children.length,
      now = $("#scrubNow");
    const pad = (n) => String(n).padStart(2, "0");
    const tt = $("#scrubTotal");
    if (tt) tt.textContent = pad(total);
    const show = (frac, idx, setRange = true) => {
      if (setRange) range.value = frac * 1000;
      range.style.setProperty("--p", frac * 100 + "%");
      if (now) now.textContent = pad(idx + 1);
    };
    if (reduce) {
      const max = () => track.scrollWidth - track.clientWidth;
      const fromScroll = () => {
        const f = max() ? track.scrollLeft / max() : 0;
        show(f, Math.round(f * (total - 1)));
      };
      range.addEventListener("input", () => {
        track.scrollLeft = (range.value / 1000) * max();
        fromScroll();
      });
      track.addEventListener("scroll", fromScroll, { passive: true });
      fromScroll();
    } else {
      const originals = [...group.children];
      const dupe = (n) => {
        const c = n.cloneNode(true);
        c.setAttribute("aria-hidden", "true");
        c.querySelectorAll("a").forEach((a) => (a.tabIndex = -1));
        return c;
      };
      while (group.scrollWidth < innerWidth + 200 && group.children.length < 40)
        originals.forEach((n) => group.appendChild(dupe(n)));
      const copy = dupe(group);
      copy.removeAttribute("id");
      marquee.appendChild(copy);
      // Safari and every iOS browser (all WebKit) draw the sliding row's text twice when the row is
      // moved with a CSS transform, so there the track is scrolled instead. Other browsers keep the
      // transform, which is smoother on low-resolution screens.
      const ua = navigator.userAgent;
      const webkit =
        /AppleWebKit/.test(ua) && !/Chrome|Chromium|Edg|Android/.test(ua);

      const SPEED = 45; // pixels per second: raise for faster, lower for slower
      const HOVER_SPEED = 0.2; // speed while the mouse is over the row (1 = no slowdown, 0 = stop)
      let loop = group.offsetWidth,
        x = 0,
        k = 1,
        last = performance.now(),
        hovering = false,
        dragging = false;
      const draw = (setRange = true) => {
        if (webkit) track.scrollLeft = x;
        else marquee.style.transform = `translate3d(${-x}px,0,0)`;
        show(
          x / loop,
          Math.round(x / (loop / group.children.length)) % total,
          setRange,
        );
      };
      addEventListener("resize", () => {
        const w = group.offsetWidth;
        if (w) {
          loop = w;
          x %= loop;
        }
      });
      track.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "mouse") hovering = true;
      });
      track.addEventListener("pointerleave", () => {
        hovering = false;
      });
      track.addEventListener("focusin", () => {
        hovering = true;
      });
      track.addEventListener("focusout", () => {
        hovering = false;
      });
      range.addEventListener("pointerdown", () => {
        dragging = true;
      });
      addEventListener("pointerup", () => {
        dragging = false;
      });
      addEventListener("pointercancel", () => {
        dragging = false;
      });
      range.addEventListener("input", () => {
        x = (range.value / 1000) * loop;
        draw(false);
      });
      const frame = (t) => {
        const dt = Math.min(t - last, 50) / 1000;
        last = t;
        k += ((hovering ? HOVER_SPEED : 1) - k) * Math.min(dt * 6, 1);
        if (!dragging && loop) {
          x = (x + SPEED * k * dt) % loop;
          draw();
        }
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }
  }

  $("#year").textContent = new Date().getFullYear();
})();
