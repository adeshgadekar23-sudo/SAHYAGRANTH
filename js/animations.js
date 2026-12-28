/* ==========================================================================
   THE GRAND CINEMATIC 3D LIBRARY — ANIMATIONS & INTERACTIVE EFFECTS (PHASE 3)
   Loader, Floating Dust, IntersectionObserver, 3D Tilt, Carousel & Recommender
   ========================================================================== */

(function initCinematicEffects() {
  "use strict";

  const isMotionDisabled = () =>
    document.body.classList.contains("reduce-motion") ||
    document.body.classList.contains("low-graphics");

  function initLoader() {
    const loader = document.getElementById("library-loader");
    if (!loader) return;

    const dismiss = () => loader.classList.add("hidden");
    if (isMotionDisabled()) {
      dismiss();
      return;
    }

    window.addEventListener("load", () => setTimeout(dismiss, 450));
    setTimeout(dismiss, 1400);
  }

  function initDustParticles() {
    const layer = document.getElementById("dust-layer");
    if (!layer || isMotionDisabled()) return;

    const moteCount = window.innerWidth < 768 ? 14 : 26;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < moteCount; i++) {
      const mote = document.createElement("span");
      mote.className = "dust-mote";
      const size = (Math.random() * 3.5 + 1.5).toFixed(1);
      mote.style.width = `${size}px`;
      mote.style.height = `${size}px`;
      mote.style.left = `${(Math.random() * 100).toFixed(1)}%`;
      mote.style.top = `${(Math.random() * 100).toFixed(1)}%`;
      mote.style.animationDuration = `${(Math.random() * 8 + 7).toFixed(1)}s`;
      mote.style.animationDelay = `${(Math.random() * 6).toFixed(1)}s`;
      fragment.appendChild(mote);
    }
    layer.appendChild(fragment);
  }

  function initScrollReveals() {
    const elements = document.querySelectorAll("[data-reveal]");
    if (!elements.length) return;

    if (isMotionDisabled() || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
  }

  function initHeroParallax() {
    const arches = document.querySelector(".hero-arches");
    if (!arches || isMotionDisabled()) return;

    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking || isMotionDisabled()) return;
        ticking = true;
        requestAnimationFrame(() => {
          const offset = Math.min(window.scrollY * 0.18, 90);
          arches.style.transform = `translate3d(0, ${offset}px, 0)`;
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  function initBookTilt() {
    const cards = document.querySelectorAll(".book-card-3d");
    cards.forEach((card) => {
      const inner = card.querySelector(".book-card-inner");
      if (!inner) return;

      let frameId = null;
      card.addEventListener("mousemove", (e) => {
        if (isMotionDisabled() || window.innerWidth < 768) return;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        if (frameId) cancelAnimationFrame(frameId);
        frameId = requestAnimationFrame(() => {
          inner.style.transform = `rotateY(${(x * 12).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg)`;
        });
      });

      card.addEventListener("mouseleave", () => {
        if (frameId) cancelAnimationFrame(frameId);
        inner.style.transform = "";
      });
    });
  }

  function initCarousel() {
    const track = document.getElementById("featured-carousel");
    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    if (!track || !prevBtn || !nextBtn) return;

    const scrollStep = 270;
    prevBtn.addEventListener("click", () => {
      track.scrollBy({ left: -scrollStep, behavior: isMotionDisabled() ? "auto" : "smooth" });
    });
    nextBtn.addEventListener("click", () => {
      track.scrollBy({ left: scrollStep, behavior: isMotionDisabled() ? "auto" : "smooth" });
    });
  }

  function initHeroSearch() {
    const form = document.getElementById("hero-search-form");
    const input = document.getElementById("hero-search-input");
    if (!form || !input) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = input.value.trim();
      window.location.href = query
        ? `explore.html?q=${encodeURIComponent(query)}`
        : "explore.html";
    });
  }

  function initDiscoverPicker() {
    const buttons = document.querySelectorAll("[data-mood]");
    const output = document.getElementById("discover-output");
    if (!buttons.length || !output) return;

    const recommendations = {
      history: {
        title: "Shivaji and His Times — Jadunath Sarkar (1919)",
        note: "A landmark archival study of Chhatrapati Shivaji Maharaj's statecraft, forts, and administration.",
        href: "shivaji.html",
        cta: "Visit Shivaji Maharaj Collection"
      },
      mind: {
        title: "The Principles of Psychology — William James (1890)",
        note: "Foundational exploration of attention, habit formation, memory, and human consciousness.",
        href: "psychology.html",
        cta: "Explore Psychology"
      },
      wealth: {
        title: "The Way to Wealth — Benjamin Franklin (1758)",
        note: "Timeless essays on frugality, diligence, and practical financial judgment.",
        href: "money.html",
        cta: "Explore Money & Finance"
      },
      discipline: {
        title: "Meditations — Marcus Aurelius",
        note: "Private stoic reflections on clarity, duty, and calm resilience under pressure.",
        href: "lifestyle.html",
        cta: "Explore Lifestyle"
      },
      learning: {
        title: "Democracy and Education — John Dewey (1916)",
        note: "A classic treatise on active learning, curiosity, and education for society.",
        href: "education.html",
        cta: "Explore Education"
      }
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.setAttribute("aria-pressed", "false"));
        btn.setAttribute("aria-pressed", "true");

        const pick = recommendations[btn.dataset.mood];
        if (!pick) return;

        output.innerHTML = `
          <h3>${pick.title}</h3>
          <p style="margin: 0.5rem 0 1rem;">${pick.note}</p>
          <a href="${pick.href}" class="btn btn-glow">${pick.cta}</a>
        `;
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLoader();
    initDustParticles();
    initScrollReveals();
    initHeroParallax();
    initBookTilt();
    initCarousel();
    initHeroSearch();
    initDiscoverPicker();
  });
})();

/* ==========================================================================
   SAHYAGRANTH — LIVE CONSTELLATION CANVAS & HERO AUTO-SUGGEST SEARCH
   ========================================================================== */
(function initLiveBackdropAndSuggest() {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const isReduced =
      document.body.classList.contains("reduce-motion") ||
      document.body.classList.contains("low-graphics");

    // 1. Live Interactive Ambient Canvas Background
    if (!isReduced) {
      const canvas = document.createElement("canvas");
      canvas.id = "bg-aurora-canvas";
      document.body.prepend(canvas);
      const ctx = canvas.getContext("2d");

      let w = (canvas.width = window.innerWidth);
      let h = (canvas.height = window.innerHeight);
      window.addEventListener("resize", () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      });

      const count = w < 768 ? 22 : 44;
      const nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.8
      }));

      function tick() {
        if (document.body.classList.contains("reduce-motion") || document.body.classList.contains("low-graphics")) {
          ctx.clearRect(0, 0, w, h);
          return;
        }
        ctx.clearRect(0, 0, w, h);
        const isLight = document.body.dataset.siteTheme === "light";
        const dotColor = isLight ? "rgba(15, 118, 110, 0.35)" : "rgba(45, 212, 191, 0.45)";
        const lineColor = isLight ? "rgba(15, 118, 110, 0.10)" : "rgba(45, 212, 191, 0.11)";

        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;

          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = dotColor;
          ctx.fill();

          for (let j = i + 1; j < nodes.length; j++) {
            const m = nodes[j];
            const dist = Math.hypot(n.x - m.x, n.y - m.y);
            if (dist < 130) {
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(m.x, m.y);
              ctx.strokeStyle = lineColor;
              ctx.stroke();
            }
          }
        }
        requestAnimationFrame(tick);
      }
      tick();
    }

    // 2. Live Auto-Suggest Dropdown inside Homepage Hero Search
    const heroInput = document.getElementById("hero-search-input");
    const suggestList = document.getElementById("hero-suggest-list");
    if (heroInput && suggestList && window.GCL_DEFAULT_BOOKS) {
      heroInput.addEventListener("input", () => {
        const q = heroInput.value.trim().toLowerCase();
        if (q.length < 2) {
          suggestList.classList.remove("open");
          return;
        }
        const books = window.GCLStorage ? window.GCLStorage.getAllBooks() : window.GCL_DEFAULT_BOOKS;
        const matches = books
          .filter((b) => `${b.title} ${b.author} ${b.categoryLabel}`.toLowerCase().includes(q))
          .slice(0, 6);

        if (!matches.length) {
          suggestList.classList.remove("open");
          return;
        }

        suggestList.innerHTML = matches
          .map(
            (b) => `<li><a href="book-details.html?id=${encodeURIComponent(b.id)}"><span>${b.title}</span><span class="badge">${b.author}</span></a></li>`
          )
          .join("");
        suggestList.classList.add("open");
      });

      document.addEventListener("click", (e) => {
        if (!e.target.closest(".live-suggest-box")) suggestList.classList.remove("open");
      });
    }
  });
})();
