/* ==========================================================================
   THE GRAND CINEMATIC 3D LIBRARY — NAVIGATION & TRILINGUAL SHELL (PHASE 7)
   Injects Navbar, Collapsible Sidebar, Breadcrumbs, Modal, Footer & i18n
   ========================================================================== */

(function initNavigationShell() {
  "use strict";

  const SIDEBAR_KEY = "gcl_sidebar_collapsed";
  const LANG_KEY = "gcl_language";

  const currentPage = document.body.dataset.page || "home";
  const currentSection = document.body.dataset.section || "";
  const currentTitle = document.body.dataset.title || "Home";

  function isActive(pageKey) {
    return currentPage === pageKey ? "active" : "";
  }

  /* 1. INJECT TOP NAVBAR */
  const navbarHost = document.getElementById("app-navbar");
  if (navbarHost) {
    navbarHost.innerHTML = `
      <header class="top-navbar">
        <div class="navbar-left">
          <button id="sidebar-toggle-btn" class="icon-btn" type="button" aria-label="Toggle library sidebar" aria-expanded="true">
            &#9776;
          </button>
          <a href="index.html" class="brand-link">
            <span class="brand-crest" aria-hidden="true">&#10022;</span>
            <span class="brand-text" data-i18n="brand">Grand 3D Library</span>
          </a>
        </div>

        <nav aria-label="Primary Navigation">
          <ul id="main-nav-links" class="nav-links">
            <li><a href="index.html" class="${isActive("home")}" data-i18n="nav_home">Home</a></li>
            <li><a href="explore.html" class="${isActive("explore")}" data-i18n="nav_explore">Explore Books</a></li>
            <li class="nav-dropdown" id="categories-dropdown">
              <button class="nav-dropdown-btn" type="button" aria-expanded="false" aria-haspopup="true">
                <span data-i18n="nav_categories">Categories</span> &#9662;
              </button>
              <ul class="dropdown-menu">
                <li><a href="psychology.html" class="${isActive("psychology")}" data-i18n="cat_psych">Psychology</a></li>
                <li><a href="money.html" class="${isActive("money")}" data-i18n="cat_money">Money &amp; Finance</a></li>
                <li><a href="education.html" class="${isActive("education")}" data-i18n="cat_edu">Education</a></li>
                <li><a href="lifestyle.html" class="${isActive("lifestyle")}" data-i18n="cat_life">Lifestyle</a></li>
                <li><a href="shivaji.html" class="${isActive("shivaji")}" data-i18n="cat_shivaji">Shivaji Maharaj</a></li>
                <li><a href="maratha-empire.html" class="${isActive("maratha-empire")}" data-i18n="cat_maratha">Maratha Empire</a></li>
                <li><a href="indian-history.html" class="${isActive("indian-history")}" data-i18n="cat_india">History of India</a></li>
              </ul>
            </li>
            <li><a href="indian-history.html" class="${isActive("indian-history")}" data-i18n="nav_indian_history">Indian History</a></li>
            <li><a href="my-library.html" class="${isActive("my-library")}" data-i18n="nav_my_library">My Library</a></li>
            <li><a href="reading-room.html" class="${isActive("reading-room")}" data-i18n="nav_reading_room">Reading Room</a></li>
            <li><a href="about.html" class="${isActive("about")}" data-i18n="nav_about">About</a></li>
            <li><a href="contact.html" class="${isActive("contact")}" data-i18n="nav_contact">Contact</a></li>
          </ul>
        </nav>

        <div class="navbar-right">
          <select id="lang-selector" class="lang-select" aria-label="Language selector">
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
            <option value="mr">मराठी</option>
          </select>
          <button id="mobile-menu-btn" class="icon-btn mobile-menu-btn" type="button" aria-label="Toggle top menu" aria-expanded="false">
            &#8942;
          </button>
        </div>
      </header>
    `;
  }

  /* 2. INJECT COLLAPSIBLE LEFT SIDEBAR */
  const sidebarHost = document.getElementById("app-sidebar");
  if (sidebarHost) {
    sidebarHost.innerHTML = `
      <div id="sidebar-backdrop" class="sidebar-backdrop" aria-hidden="true"></div>
      <aside class="left-sidebar" aria-label="Library Navigation Sidebar">
        <div class="sidebar-group">
          <div class="sidebar-heading" data-i18n="side_hub">Library Hub</div>
          <ul class="sidebar-list">
            <li><a href="dashboard.html" class="sidebar-link ${isActive("dashboard")}" data-i18n="side_dashboard">Dashboard</a></li>
            <li><a href="explore.html" class="sidebar-link ${isActive("explore")}" data-i18n="side_all_books">All Books</a></li>
          </ul>
        </div>

        <div class="sidebar-group">
          <div class="sidebar-heading" data-i18n="side_categories">Categories</div>
          <ul class="sidebar-list">
            <li><a href="psychology.html" class="sidebar-link ${isActive("psychology")}" data-i18n="cat_psych">Psychology</a></li>
            <li><a href="money.html" class="sidebar-link ${isActive("money")}" data-i18n="cat_money">Money &amp; Finance</a></li>
            <li><a href="education.html" class="sidebar-link ${isActive("education")}" data-i18n="cat_edu">Education</a></li>
            <li><a href="lifestyle.html" class="sidebar-link ${isActive("lifestyle")}" data-i18n="cat_life">Lifestyle</a></li>
            <li><a href="shivaji.html" class="sidebar-link ${isActive("shivaji")}" data-i18n="cat_shivaji">Shivaji Maharaj</a></li>
            <li><a href="maratha-empire.html" class="sidebar-link ${isActive("maratha-empire")}" data-i18n="cat_maratha">Maratha Empire</a></li>
            <li><a href="indian-history.html" class="sidebar-link ${isActive("indian-history")}" data-i18n="cat_india">History of India</a></li>
          </ul>
        </div>

        <div class="sidebar-group">
          <div class="sidebar-heading" data-i18n="side_reading">My Reading</div>
          <ul class="sidebar-list">
            <li><a href="my-library.html#saved" class="sidebar-link ${isActive("my-library")}" data-i18n="side_saved">Saved Books</a></li>
            <li><a href="dashboard.html#borrowed" class="sidebar-link" data-i18n="side_borrowed">Borrowed Books</a></li>
            <li><a href="my-library.html#history" class="sidebar-link" data-i18n="side_history">Reading History</a></li>
          </ul>
        </div>

        <div class="sidebar-group">
          <div class="sidebar-heading" data-i18n="side_system">Account &amp; System</div>
          <ul class="sidebar-list">
            <li><a href="login.html" class="sidebar-link ${isActive("login")}" data-i18n="side_login">Member Login</a></li>
            <li><a href="admin.html" class="sidebar-link ${isActive("admin")}" data-i18n="side_admin">Admin Dashboard</a></li>
            <li><button id="open-settings-btn" class="sidebar-link" type="button" data-i18n="side_settings">Settings</button></li>
          </ul>
        </div>
      </aside>
    `;
  }

  /* 3. INJECT BREADCRUMBS */
  const breadcrumbsHost = document.getElementById("app-breadcrumbs");
  if (breadcrumbsHost && currentPage !== "home") {
    const middleCrumb = currentSection
      ? `<li><span class="breadcrumbs-sep" aria-hidden="true">&rsaquo;</span></li>
         <li><span class="breadcrumbs-current">${currentSection}</span></li>`
      : "";

    breadcrumbsHost.innerHTML = `
      <nav class="breadcrumbs-bar" aria-label="Breadcrumb">
        <ol class="breadcrumbs-list">
          <li><a href="index.html" data-i18n="nav_home">Home</a></li>
          ${middleCrumb}
          <li><span class="breadcrumbs-sep" aria-hidden="true">&rsaquo;</span></li>
          <li><span class="breadcrumbs-current" aria-current="page">${currentTitle}</span></li>
        </ol>
      </nav>
    `;
  }

  /* 4. INJECT FOOTER & SETTINGS MODAL */
  const footerHost = document.getElementById("app-footer");
  if (footerHost) {
    footerHost.innerHTML = `
      <footer class="site-footer">
        <div class="footer-grid">
          <div>
            <h3>The Grand Cinematic 3D Library</h3>
            <p style="font-size:0.88rem; margin-top:0.5rem;">
              A digital sanctuary for verified public-domain literature, Indian &amp; Maratha history,
              and modern library management.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            <ul class="footer-links">
              <li><a href="explore.html" data-i18n="side_all_books">All Books</a></li>
              <li><a href="shivaji.html" data-i18n="cat_shivaji">Shivaji Maharaj</a></li>
              <li><a href="maratha-empire.html" data-i18n="cat_maratha">Maratha Empire</a></li>
              <li><a href="reading-room.html" data-i18n="nav_reading_room">Reading Room</a></li>
            </ul>
          </div>
          <div>
            <h3>Library Services</h3>
            <ul class="footer-links">
              <li><a href="dashboard.html" data-i18n="side_dashboard">Dashboard</a></li>
              <li><a href="admin.html" data-i18n="side_admin">Admin Dashboard</a></li>
              <li><a href="about.html" data-i18n="nav_about">About</a></li>
              <li><a href="contact.html" data-i18n="nav_contact">Contact</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p class="creator-credit" data-i18n="creator_credit">Created &amp; Designed by Adesh Gadekar</p>
        </div>
      </footer>

      <div id="settings-modal" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="settings-modal-title">
        <div class="modal-dialog">
          <div class="modal-header">
            <h2 id="settings-modal-title">Library Display Settings</h2>
            <button id="close-settings-btn" class="icon-btn" type="button" aria-label="Close settings">&times;</button>
          </div>
          <div class="settings-row">
            <p style="font-size:0.9rem;">
              Control animations and 3D visual effects. Preferences are saved automatically in your browser.
            </p>
            <button id="toggle-reduce-motion" class="btn" type="button" aria-pressed="false">Reduce Motion: OFF</button>
            <button id="toggle-low-graphics" class="btn" type="button" aria-pressed="false">Low Graphics Mode: OFF</button>
            <p id="system-status" class="status-bar" aria-live="polite"></p>
          </div>
        </div>
      </div>
    `;
  }

  /* 5. INTERACTIVE CONTROLS */
  const sidebarToggleBtn = document.getElementById("sidebar-toggle-btn");
  const sidebarBackdrop = document.getElementById("sidebar-backdrop");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mainNavLinks = document.getElementById("main-nav-links");
  const categoriesDropdown = document.getElementById("categories-dropdown");
  const openSettingsBtn = document.getElementById("open-settings-btn");
  const closeSettingsBtn = document.getElementById("close-settings-btn");
  const settingsModal = document.getElementById("settings-modal");
  const langSelector = document.getElementById("lang-selector");

  const isMobileViewport = () => window.innerWidth <= 1120;
  try {
    if (!isMobileViewport() && localStorage.getItem(SIDEBAR_KEY) === "true") {
      document.body.classList.add("sidebar-collapsed");
      if (sidebarToggleBtn) sidebarToggleBtn.setAttribute("aria-expanded", "false");
    }
    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang && langSelector) langSelector.value = savedLang;
  } catch (e) {}

  if (sidebarToggleBtn) {
    sidebarToggleBtn.addEventListener("click", () => {
      if (isMobileViewport()) {
        const isOpen = document.body.classList.toggle("sidebar-mobile-open");
        sidebarToggleBtn.setAttribute("aria-expanded", String(isOpen));
      } else {
        const isCollapsed = document.body.classList.toggle("sidebar-collapsed");
        sidebarToggleBtn.setAttribute("aria-expanded", String(!isCollapsed));
        try { localStorage.setItem(SIDEBAR_KEY, String(isCollapsed)); } catch (e) {}
      }
    });
  }

  if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener("click", () => {
      document.body.classList.remove("sidebar-mobile-open");
    });
  }

  if (mobileMenuBtn && mainNavLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      const open = mainNavLinks.classList.toggle("mobile-open");
      mobileMenuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  if (categoriesDropdown) {
    const dropBtn = categoriesDropdown.querySelector(".nav-dropdown-btn");
    dropBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = categoriesDropdown.classList.toggle("open");
      dropBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", (e) => {
      if (!categoriesDropdown.contains(e.target)) {
        categoriesDropdown.classList.remove("open");
        dropBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  if (langSelector) {
    langSelector.addEventListener("change", (e) => {
      const lang = e.target.value;
      try { localStorage.setItem(LANG_KEY, lang); } catch (err) {}
      if (typeof window.applyGCLanguage === "function") {
        window.applyGCLanguage(lang);
      }
    });
  }

  const closeSettings = () => settingsModal && settingsModal.classList.remove("open");
  if (openSettingsBtn && settingsModal) {
    openSettingsBtn.addEventListener("click", () => {
      document.body.classList.remove("sidebar-mobile-open");
      settingsModal.classList.add("open");
    });
  }
  if (closeSettingsBtn) closeSettingsBtn.addEventListener("click", closeSettings);
  if (settingsModal) {
    settingsModal.addEventListener("click", (e) => { if (e.target === settingsModal) closeSettings(); });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeSettings();
      document.body.classList.remove("sidebar-mobile-open");
    }
  });

  // Auto-load js/languages.js across all 18 pages seamlessly
  if (!window.GCLTranslations) {
    const langScript = document.createElement("script");
    langScript.src = "js/languages.js";
    document.body.appendChild(langScript);
  }
})();
