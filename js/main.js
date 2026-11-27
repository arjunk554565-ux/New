/* ============================================================
   ARJUN KUMAR — CINEMATIC PORTFOLIO
   Motion, interaction and content configuration
   ============================================================ */

/* ------------------------------------------------------------
   1. CONTENT CONFIG — edit these values
   ------------------------------------------------------------
   STATS: these are counts of the items actually listed on this
   page (5 project concepts, 6 tools, 4 services). Replace with
   verified totals, or set a value to null to show a dash.
   ------------------------------------------------------------ */
const STATS = {
  projects: 5,
  tech: 6,
  services: 4,
};

/* Optional: set your email here to enable the contact form's
   mailto hand-off. Leave empty to keep the notice instead. */
const CONTACT_EMAIL = "";

/* ------------------------------------------------------------ */
(() => {
  "use strict";

  const docEl = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasGSAP = typeof window.gsap !== "undefined";

  if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  if (hasGSAP) gsap.defaults({ ease: "power3.out" });

  /* ============================================================
     TOAST
     ============================================================ */
  const toastEl = document.getElementById("toast");
  let toastTimer;

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 3600);
  }

  /* Placeholder links: explain instead of jumping to "#" */
  document.querySelectorAll("[data-pending]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      toast(link.getAttribute("data-pending"));
    });
  });

  /* ============================================================
     TEXT SPLITTING
     ============================================================ */
  const splitTargets = [];

  document.querySelectorAll("[data-split]").forEach((el) => {
    const text = el.textContent.trim();
    el.setAttribute("aria-label", text);
    el.textContent = "";
    const frag = document.createDocumentFragment();

    text.split("").forEach((char) => {
      if (char === " ") {
        frag.appendChild(document.createTextNode("\u00A0"));
        return;
      }
      const span = document.createElement("span");
      span.className = "char";
      span.setAttribute("aria-hidden", "true");
      span.textContent = char;
      frag.appendChild(span);
    });

    el.appendChild(frag);
    splitTargets.push(el);
  });

  /* ============================================================
     SMOOTH SCROLL (Lenis)
     ============================================================ */
  let lenis = null;

  if (window.Lenis && !reduceMotion) {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    if (hasGSAP) {
      lenis.on("scroll", () => {
        if (window.ScrollTrigger) ScrollTrigger.update();
      });
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const loop = (time) => {
        lenis.raf(time);
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }

    lenis.stop();
  }

  function scrollToTarget(target) {
    if (lenis) {
      lenis.scrollTo(target, { offset: -10, duration: 1.35 });
    } else {
      const el = typeof target === "string" ? document.querySelector(target) : target;
      if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    if (link.hasAttribute("data-pending")) return;
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      closeMenu();
      scrollToTarget(target);
    });
  });

  /* ============================================================
     HEADER + MOBILE MENU
     ============================================================ */
  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  let menuOpen = false;

  function onScrollHeader() {
    if (!header) return;
    header.classList.toggle("is-stuck", window.scrollY > 40);
  }
  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  function closeMenu() {
    if (!menuOpen) return;
    menuOpen = false;
    navToggle?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
    mobileMenu?.classList.remove("is-open");
    mobileMenu?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
    if (lenis) lenis.start();
  }

  function openMenu() {
    menuOpen = true;
    navToggle?.classList.add("is-open");
    navToggle?.setAttribute("aria-expanded", "true");
    mobileMenu?.classList.add("is-open");
    mobileMenu?.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    if (lenis) lenis.stop();
  }

  navToggle?.addEventListener("click", () => (menuOpen ? closeMenu() : openMenu()));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  /* ============================================================
     CUSTOM CURSOR
     ============================================================ */
  const cursor = document.querySelector(".cursor");
  const cursorLabel = document.querySelector(".cursor__label");

  if (cursor && finePointer && !reduceMotion) {
    const dot = cursor.querySelector(".cursor__dot");
    const ring = cursor.querySelector(".cursor__ring");
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ready = false;

    const labels = {
      explore: "EXPLORE",
      connect: "TALK",
      view: "VIEW",
      send: "SEND",
      home: "TOP",
      open: "OPEN",
      copy: "MAIL",
      hover: "",
      top: "TOP",
    };

    const ringX = hasGSAP ? gsap.quickTo(ring, "x", { duration: 0.55, ease: "power3" }) : null;
    const ringY = hasGSAP ? gsap.quickTo(ring, "y", { duration: 0.55, ease: "power3" }) : null;

    window.addEventListener(
      "pointermove",
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!ready) {
          ready = true;
          cursor.classList.add("is-active");
        }
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        if (ringX) {
          ringX(mouseX);
          ringY(mouseY);
        } else {
          ring.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        }

        const interactive = e.target.closest("a, button, input, textarea, [data-cursor]");
        if (interactive) {
          cursor.classList.add("is-hover");
          const key = interactive.getAttribute("data-cursor") || "hover";
          if (cursorLabel) cursorLabel.textContent = labels[key] || "";
        } else {
          cursor.classList.remove("is-hover");
          if (cursorLabel) cursorLabel.textContent = "";
        }
      },
      { passive: true }
    );

    window.addEventListener("pointerleave", () => cursor.classList.remove("is-active"));
  }

  /* ============================================================
     PARALLAX + 3D TILT + MAGNETIC BUTTONS
     ============================================================ */
  if (finePointer && !reduceMotion) {
    const parallaxEls = Array.from(document.querySelectorAll("[data-parallax]")).map((el) => ({
      el,
      depth: parseFloat(el.getAttribute("data-parallax")) || 12,
      setX: hasGSAP ? gsap.quickTo(el, "x", { duration: 0.9, ease: "power3" }) : null,
      setY: hasGSAP ? gsap.quickTo(el, "y", { duration: 0.9, ease: "power3" }) : null,
    }));

    window.addEventListener(
      "pointermove",
      (e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        docEl.style.setProperty("--mx", nx.toFixed(3));
        docEl.style.setProperty("--my", ny.toFixed(3));

        parallaxEls.forEach(({ el, depth, setX, setY }) => {
          const tx = nx * depth;
          const ty = ny * depth * 0.7;
          if (setX) {
            setX(tx);
            setY(ty);
          } else {
            el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
          }
        });
      },
      { passive: true }
    );

    /* Tilt */
    document.querySelectorAll(".tilt").forEach((card) => {
      let raf = null;
      let targetRX = 0;
      let targetRY = 0;
      let currentRX = 0;
      let currentRY = 0;

      const render = () => {
        currentRX += (targetRX - currentRX) * 0.12;
        currentRY += (targetRY - currentRY) * 0.12;
        card.style.transform = `perspective(1100px) rotateX(${currentRX.toFixed(2)}deg) rotateY(${currentRY.toFixed(2)}deg)`;
        if (Math.abs(targetRX - currentRX) > 0.05 || Math.abs(targetRY - currentRY) > 0.05) {
          raf = requestAnimationFrame(render);
        } else {
          raf = null;
        }
      };

      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        targetRY = (px - 0.5) * 9;
        targetRX = (0.5 - py) * 9;
        card.style.setProperty("--px", `${px * 100}%`);
        card.style.setProperty("--py", `${py * 100}%`);
        if (!raf) raf = requestAnimationFrame(render);
      });

      card.addEventListener("pointerleave", () => {
        targetRX = 0;
        targetRY = 0;
        if (!raf) raf = requestAnimationFrame(render);
      });
    });

    /* Magnetic buttons */
    document.querySelectorAll(".magnetic").forEach((btn) => {
      const strength = 16;
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const mx = e.clientX - rect.left - rect.width / 2;
        const my = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate3d(${(mx / rect.width) * strength}px, ${(my / rect.height) * strength * 0.6}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "translate3d(0,0,0)";
      });
    });
  }

  /* ============================================================
     PARTICLES (canvas)
     ============================================================ */
  (function initParticles() {
    const canvas = document.getElementById("particles");
    if (!canvas || reduceMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let raf = null;
    let visible = true;
    const pointer = { x: -9999, y: -9999 };

    function targetCount() {
      const w = window.innerWidth;
      if (w < 640) return 20;
      if (w < 1100) return 42;
      return 78;
    }

    function makeParticle() {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.7 + 0.4,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -(Math.random() * 0.26 + 0.05),
        alpha: Math.random() * 0.45 + 0.18,
        flicker: Math.random() * Math.PI * 2,
      };
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = targetCount();
      particles = Array.from({ length: count }, makeParticle);
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.flicker += 0.02;
        p.x += p.vx;
        p.y += p.vy;

        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist2 = dx * dx + dy * dy;
        if (dist2 < 16000 && dist2 > 0.01) {
          const force = (16000 - dist2) / 16000;
          const dist = Math.sqrt(dist2);
          p.x += (dx / dist) * force * 1.6;
          p.y += (dy / dist) * force * 1.6;
        }

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const alpha = p.alpha * (0.6 + Math.sin(p.flicker) * 0.4);
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 40, 40, ${alpha})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 0, 0, ${alpha * 0.16})`;
        ctx.arc(p.x, p.y, p.r * 4.2, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    }

    function start() {
      if (raf === null && visible && !document.hidden) {
        raf = requestAnimationFrame(function loop() {
          raf = requestAnimationFrame(loop);
          draw();
        });
      }
    }

    function stop() {
      if (raf !== null) {
        cancelAnimationFrame(raf);
        raf = null;
      }
    }

    canvas.parentElement?.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    });
    canvas.parentElement?.addEventListener("pointerleave", () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        (entries) => {
          visible = entries[0].isIntersecting;
          visible ? start() : stop();
        },
        { threshold: 0 }
      ).observe(canvas);
    }

    document.addEventListener("visibilitychange", () => {
      document.hidden ? stop() : start();
    });

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resize();
        stop();
        start();
      }, 180);
    });

    resize();
    start();
  })();

  /* ============================================================
     STATS
     ============================================================ */
  function renderStats() {
    document.querySelectorAll("[data-stat]").forEach((node) => {
      const key = node.getAttribute("data-stat");
      const value = STATS[key];
      const numEl = node.querySelector(".stat__num");
      const plusEl = node.querySelector(".stat__plus");
      if (!numEl) return;

      if (typeof value !== "number" || !Number.isFinite(value)) {
        numEl.textContent = "—";
        if (plusEl) plusEl.textContent = "";
        return;
      }

      numEl.textContent = "0";
      if (plusEl) plusEl.textContent = "";

      if (hasGSAP && !reduceMotion && window.ScrollTrigger) {
        const counter = { val: 0 };
        ScrollTrigger.create({
          trigger: node,
          start: "top 88%",
          once: true,
          onEnter: () => {
            gsap.to(counter, {
              val: value,
              duration: 1.6,
              ease: "power2.out",
              onUpdate: () => {
                numEl.textContent = String(Math.round(counter.val));
              },
            });
          },
        });
      } else {
        numEl.textContent = String(value);
      }
    });
  }

  /* ============================================================
     FORM
     ============================================================ */
  (function initForm() {
    const form = document.getElementById("contactForm");
    const hint = document.getElementById("formHint");
    if (!form) return;

    const setHint = (text, state) => {
      if (!hint) return;
      hint.textContent = text;
      hint.classList.remove("is-error", "is-ok");
      if (state) hint.classList.add(state);
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const fields = ["name", "email", "subject", "message"];
      let valid = true;

      fields.forEach((field) => {
        const input = form.elements[field];
        if (!input) return;
        const wrap = input.closest(".field");
        const empty = !String(data.get(field) || "").trim();
        const badEmail =
          field === "email" && !empty && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(data.get("email")));
        const invalid = empty || badEmail;
        if (invalid) valid = false;
        wrap?.classList.toggle("has-error", invalid);
        input.setAttribute("aria-invalid", invalid ? "true" : "false");
      });

      if (!valid) {
        setHint("Please complete every field with a valid email address.", "is-error");
        return;
      }

      const name = String(data.get("name")).trim();
      const email = String(data.get("email")).trim();
      const subject = String(data.get("subject")).trim();
      const message = String(data.get("message")).trim();

      if (!CONTACT_EMAIL) {
        setHint(
          "Form is ready — add your email in js/main.js (CONTACT_EMAIL) to enable sending.",
          "is-error"
        );
        toast("Set CONTACT_EMAIL in js/main.js to activate the form.");
        return;
      }

      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      setHint("Opening your email client…", "is-ok");
      toast("Opening your email client — your message is ready to send.");
    });

    form.querySelectorAll("input, textarea").forEach((input) => {
      input.addEventListener("input", () => {
        input.closest(".field")?.classList.remove("has-error");
        input.removeAttribute("aria-invalid");
        if (hint?.classList.contains("is-error")) {
          setHint("Sends through your email client.", null);
        }
      });
    });
  })();

  /* ============================================================
     FOOTER YEAR
     ============================================================ */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ============================================================
     LOADER + INTRO
     ============================================================ */
  const loader = document.getElementById("loader");
  let introPlayed = false;

  function finishLoading() {
    document.body.classList.remove("is-locked");
    if (lenis) lenis.start();
  }

  function playIntro() {
    introPlayed = true;
    if (!hasGSAP || reduceMotion) {
      finishLoading();
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.from(".site-header", { y: -30, opacity: 0, duration: 1 }, 0);
    tl.from(
      ".hero__title .char",
      { yPercent: 118, rotateX: -72, opacity: 0, duration: 1.15, stagger: 0.035 },
      0.15
    );

    const heroCopyItems = document.querySelectorAll(".hero__copy .reveal-up");
    heroCopyItems.forEach((item, i) => {
      tl.from(item, { y: 30, opacity: 0, duration: 0.9 }, 0.55 + i * 0.09);
    });

    tl.from(".hero__portrait", { opacity: 0, scale: 0.94, y: 34, duration: 1.35 }, 0.35);
    tl.from(".shard", { opacity: 0, scale: 0.5, duration: 1, stagger: 0.07 }, 0.8);
    tl.from(".hero__rail, .hero__social", { opacity: 0, duration: 0.8 }, 1.1);

    tl.add(() => finishLoading(), 0.1);
  }

  if (!loader) {
    playIntro();
  } else {
    document.body.classList.add("is-locked");

    const countEl = loader.querySelector(".loader__count");
    const barEl = loader.querySelector(".loader__bar i");
    const progress = { v: 0 };
    const startTime = performance.now();
    const MIN_TIME = reduceMotion ? 0 : 1500;

    function tickLoader(now) {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / MIN_TIME) * 100));
      progress.v = pct;
      if (countEl) countEl.textContent = String(pct);
      if (barEl) barEl.style.width = `${pct}%`;
      if (pct < 100) {
        requestAnimationFrame(tickLoader);
      } else {
        completeLoader();
      }
    }

    function completeLoader() {
      if (!hasGSAP || reduceMotion) {
        loader.classList.add("is-done");
        loader.setAttribute("aria-hidden", "true");
        setTimeout(() => loader.remove(), 300);
        playIntro();
        return;
      }

      gsap
        .timeline()
        .to(".loader__inner", { opacity: 0, y: -26, duration: 0.5, ease: "power2.in" })
        .to(".loader", { opacity: 0, duration: 0.7, ease: "power2.inOut" }, "+=0.05")
        .add(() => {
          loader.remove();
          playIntro();
        });
    }

    if ("requestAnimationFrame" in window) {
      requestAnimationFrame(tickLoader);
    } else {
      completeLoader();
    }
  }

  /* ============================================================
     SCROLL REVEALS
     ============================================================ */
  function initReveals() {
    if (!hasGSAP || !window.ScrollTrigger || reduceMotion) return;

    /* Split titles */
    splitTargets.forEach((title) => {
      if (title.closest(".hero")) return;
      gsap.from(title.querySelectorAll(".char"), {
        yPercent: 108,
        opacity: 0,
        duration: 0.95,
        stagger: 0.022,
        ease: "power3.out",
        scrollTrigger: { trigger: title, start: "top 92%", once: true },
      });
    });

    /* Body reveals */
    document.querySelectorAll(".reveal-up").forEach((el) => {
      if (el.closest(".hero")) return;
      if (el.hasAttribute("data-split")) return;
      gsap.from(el, {
        y: 36,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      });
    });

    /* Hero background drift on scroll */
    gsap.to(".hero__bg", {
      yPercent: 16,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });

    gsap.to(".hero__copy", {
      yPercent: -8,
      opacity: 0.35,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });

    /* Marquee reacts to scroll */
    const marqueeTrack = document.querySelector(".marquee__track");
    if (marqueeTrack) {
      gsap.to(marqueeTrack, {
        xPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: ".marquee", start: "top bottom", end: "bottom top", scrub: true },
      });
    }

    /* Watermark drift */
    const watermark = document.querySelector(".watermark");
    if (watermark) {
      gsap.to(watermark, {
        xPercent: -4,
        yPercent: -6,
        ease: "none",
        scrollTrigger: { trigger: ".about", start: "top bottom", end: "bottom top", scrub: true },
      });
    }

    ScrollTrigger.refresh();
  }

  if (hasGSAP && window.ScrollTrigger) {
    initReveals();
  }

  /* Failsafe: never leave the page locked behind the loader */
  setTimeout(() => {
    const stuck = document.getElementById("loader");
    if (stuck) {
      stuck.classList.add("is-done");
      stuck.setAttribute("aria-hidden", "true");
      setTimeout(() => stuck.remove(), 400);
    }
    if (!introPlayed) playIntro();
    finishLoading();
  }, 8000);

  renderStats();

  window.addEventListener("pageshow", () => {
    if (!document.getElementById("loader")) finishLoading();
  });
})();
