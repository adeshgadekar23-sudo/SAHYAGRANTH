/* ==========================================================================
   THE GRAND CINEMATIC 3D LIBRARY — CATALOG, SEARCH & BOOK DETAILS (PHASE 4)
   Renders 3D Book Cards on Explore + Category pages & Dynamic Book Details
   ========================================================================== */

(function initCatalogUI() {
  "use strict";

  function showToast(message) {
    let toast = document.getElementById("gcl-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "gcl-toast";
      toast.className = "toast-banner";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildBookCardHTML(book, isSaved) {
    const pdBadge = book.readOnline
      ? `<span class="badge badge-pd">${escapeHTML(book.copyrightStatus)}</span>`
      : `<span class="badge badge-ref">${escapeHTML(book.copyrightStatus)}</span>`;

    const readBtn = book.readOnline
      ? `<a href="reading-room.html?id=${encodeURIComponent(book.id)}" class="btn btn-glow btn-sm">Read Online</a>`
      : `<a href="${escapeHTML(book.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">Reference</a>`;

    const borrowLabel = book.availableCopies > 0 ? "Borrow" : "Reserve";

    return `
      <article class="book-card-3d" data-book-id="${escapeHTML(book.id)}">
        <div class="book-card-inner">
          <div class="mini-book-stage">
            <div class="mini-book">
              <div class="mini-book-pages"></div>
              <div class="mini-book-front ${escapeHTML(book.theme)}">
                <span class="book-meta-tag">${escapeHTML(book.categoryLabel)}</span>
                <div class="book-title-preview" style="font-size:0.95rem;">${escapeHTML(book.title)}</div>
                <div class="book-author-preview" style="font-size:0.78rem;">${escapeHTML(book.author)}</div>
              </div>
            </div>
          </div>

          <h3 class="book-card-title">${escapeHTML(book.title)}</h3>
          <p class="book-card-author">${escapeHTML(book.author)} • ${book.year}</p>

          <div class="badge-row">
            ${pdBadge}
            <span class="badge">${escapeHTML(book.language)}</span>
            <span class="badge">Copies: ${book.availableCopies}/${book.totalCopies}</span>
          </div>

          <p class="book-summary-short">${escapeHTML(book.summary)}</p>

          <div class="book-card-actions" style="margin-bottom:0.45rem;">
            ${readBtn}
            <a href="book-details.html?id=${encodeURIComponent(book.id)}" class="btn btn-sm">Details</a>
          </div>
          <div class="book-card-actions">
            <button type="button" class="btn btn-sm js-borrow-btn" data-id="${escapeHTML(book.id)}">${borrowLabel}</button>
            <button type="button" class="btn btn-sm js-save-btn" data-id="${escapeHTML(book.id)}" aria-pressed="${isSaved}">
              ${isSaved ? "Saved" : "Save"}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  /* 1. CATALOG GRID CONTROLLER (EXPLORE + 7 CATEGORY PAGES) */
  function initCatalogGrid() {
    const grid = document.getElementById("catalog-grid");
    if (!grid || !window.GCLStorage) return;

    const lockedCategory = document.body.dataset.category || "all";
    const searchInput = document.getElementById("filter-search");
    const categorySelect = document.getElementById("filter-category");
    const accessSelect = document.getElementById("filter-access");
    const sortSelect = document.getElementById("filter-sort");
    const countLabel = document.getElementById("catalog-count");

    // Pre-fill search from URL (?q=...) if user came from Homepage hero search
    const params = new URLSearchParams(window.location.search);
    if (params.get("q") && searchInput) {
      searchInput.value = params.get("q");
    }

    function render() {
      const books = window.GCLStorage.getAllBooks();
      const savedIds = window.GCLStorage.getSavedIds();
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const cat = lockedCategory !== "all" ? lockedCategory : (categorySelect ? categorySelect.value : "all");
      const access = accessSelect ? accessSelect.value : "all";
      const sortBy = sortSelect ? sortSelect.value : "title-asc";

      let filtered = books.filter((b) => {
        if (cat !== "all" && b.category !== cat) return false;
        if (access === "online" && !b.readOnline) return false;
        if (access === "available" && b.availableCopies <= 0) return false;
        if (q) {
          const hay = `${b.title} ${b.author} ${b.categoryLabel} ${b.summary} ${b.year}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      filtered.sort((a, b) => {
        if (sortBy === "year-asc") return a.year - b.year;
        if (sortBy === "year-desc") return b.year - a.year;
        return a.title.localeCompare(b.title);
      });

      if (countLabel) {
        countLabel.textContent = `Showing ${filtered.length} of ${books.length} verified volumes`;
      }

      if (!filtered.length) {
        grid.innerHTML = `
          <div class="glass-panel" style="grid-column: 1 / -1; text-align:center;">
            <h3>No Matching Books Found</h3>
            <p style="margin-top:0.4rem;">Try clearing a filter or searching by a different author or keyword.</p>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered.map((b) => buildBookCardHTML(b, savedIds.includes(b.id))).join("");
    }

    // Event delegation for Save & Borrow buttons
    grid.addEventListener("click", (e) => {
      const saveBtn = e.target.closest(".js-save-btn");
      if (saveBtn) {
        const nowSaved = window.GCLStorage.toggleSavedBook(saveBtn.dataset.id);
        showToast(nowSaved ? "Added to your Saved Books." : "Removed from Saved Books.");
        render();
        return;
      }

      const borrowBtn = e.target.closest(".js-borrow-btn");
      if (borrowBtn) {
        const res = window.GCLStorage.borrowOrReserveBook(borrowBtn.dataset.id);
        showToast(res.message);
        render();
      }
    });

    [searchInput, categorySelect, accessSelect, sortSelect].forEach((el) => {
      if (el) el.addEventListener("input", render);
    });

    render();
  }

  /* 2. DYNAMIC BOOK DETAILS CONTROLLER (book-details.html?id=...) */
  function initBookDetailsPage() {
    const container = document.getElementById("book-details-root");
    if (!container || !window.GCLStorage) return;

    const params = new URLSearchParams(window.location.search);
    const bookId = params.get("id") || "shivaji-01";

    function renderDetails() {
      const book = window.GCLStorage.getBookById(bookId);
      if (!book) {
        container.innerHTML = `
          <div class="glass-panel">
            <h2>Book Record Not Found</h2>
            <p style="margin:0.75rem 0 1.25rem;">We could not find a volume matching ID <code>${escapeHTML(bookId)}</code>.</p>
            <a href="explore.html" class="btn btn-glow">Return to Explore Books</a>
          </div>
        `;
        return;
      }

      document.title = `${book.title} — The Grand Cinematic 3D Library`;
      const isSaved = window.GCLStorage.getSavedIds().includes(book.id);

      const noteHTML = book.historicalNote
        ? `<div class="historical-note-box"><strong>Research &amp; Historical Note:</strong> ${escapeHTML(book.historicalNote)}</div>`
        : "";

      const readAction = book.readOnline
        ? `<a href="reading-room.html?id=${encodeURIComponent(book.id)}" class="btn btn-glow">Read Online</a>`
        : `<span class="badge badge-ref">Open Original Study Guide in Reader</span>`;

      const related = window.GCLStorage.getAllBooks()
        .filter((b) => b.category === book.category && b.id !== book.id)
        .slice(0, 4);

      container.innerHTML = `
        <section class="glass-panel details-layout">
          <div style="display:flex; justify-content:center; perspective:1200px;">
            <div class="book-3d" tabindex="0">
              <div class="book-cover ${escapeHTML(book.theme)}">
                <span class="book-label">${escapeHTML(book.categoryLabel)}</span>
                <div class="book-title-preview">${escapeHTML(book.title)}</div>
                <div class="book-author-preview">${escapeHTML(book.author)} • ${book.year}</div>
              </div>
            </div>
          </div>

          <div>
            <span class="page-hero-tag">${escapeHTML(book.categoryLabel)}</span>
            <h1 style="margin-bottom:0.4rem;">${escapeHTML(book.title)}</h1>
            <p style="font-size:1.05rem; color:var(--color-gold-bright);">By ${escapeHTML(book.author)}</p>
            <p style="margin-top:0.9rem;">${escapeHTML(book.summary)}</p>

            ${noteHTML}

            <table class="details-table">
              <tbody>
                <tr><th>Publication Year</th><td>${book.year}</td></tr>
                <tr><th>Language</th><td>${escapeHTML(book.language)}</td></tr>
                <tr><th>Copyright Status</th><td>${escapeHTML(book.copyrightStatus)}</td></tr>
                <tr><th>Physical Copies</th><td>${book.availableCopies} available of ${book.totalCopies} total (14-day loan, ₹2/day late fine)</td></tr>
                <tr><th>Verified Source</th><td><a href="${escapeHTML(book.sourceUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--color-gold-bright);">Open Archive / Reference Record &rarr;</a></td></tr>
              </tbody>
            </table>

            <div style="display:flex; flex-wrap:wrap; gap:0.75rem; align-items:center;">
              ${readAction}
              <button id="detail-borrow-btn" class="btn" type="button">
                ${book.availableCopies > 0 ? "Borrow Physical Copy" : "Join Reservation Queue"}
              </button>
              <button id="detail-save-btn" class="btn" type="button" aria-pressed="${isSaved}">
                ${isSaved ? "Saved in My Library" : "Save to My Library"}
              </button>
            </div>
          </div>
        </section>

        <section class="section">
          <div class="section-header">
            <h2>More in ${escapeHTML(book.categoryLabel)}</h2>
          </div>
          <div class="book-grid">
            ${related.map((b) => buildBookCardHTML(b, window.GCLStorage.getSavedIds().includes(b.id))).join("")}
          </div>
        </section>
      `;

      document.getElementById("detail-borrow-btn").addEventListener("click", () => {
        const res = window.GCLStorage.borrowOrReserveBook(book.id);
        showToast(res.message);
        renderDetails();
      });

      document.getElementById("detail-save-btn").addEventListener("click", () => {
        const nowSaved = window.GCLStorage.toggleSavedBook(book.id);
        showToast(nowSaved ? "Saved to My Library." : "Removed from My Library.");
        renderDetails();
      });
    }

    renderDetails();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initCatalogGrid();
    initBookDetailsPage();
  });
})();
