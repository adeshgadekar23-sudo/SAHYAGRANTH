/* ==========================================================================
   THE GRAND CINEMATIC 3D LIBRARY — MEMBER, LOGIN & MY LIBRARY (PHASE 6)
   Powers login.html, dashboard.html, and my-library.html
   ========================================================================== */

(function initMemberExperience() {
  "use strict";

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* 1. LOGIN & REGISTRATION PAGE */
  function initLoginPage() {
    const root = document.getElementById("login-page-root");
    if (!root || !window.GCLStorage) return;

    const statusBox = document.getElementById("auth-feedback");
    const activeBanner = document.getElementById("active-user-banner");

    function refreshBanner() {
      const u = window.GCLStorage.getCurrentUser();
      activeBanner.innerHTML = `
        Active Demo Session: <strong>${escapeHTML(u.name)}</strong> (${escapeHTML(u.email)}) —
        Role: <span class="badge badge-pd">${escapeHTML(u.role.toUpperCase())}</span>
      `;
    }

    document.getElementById("demo-member-login").addEventListener("click", () => {
      const member = window.GCLStorage.getMembers().find((m) => m.role === "member");
      if (member) {
        window.GCLStorage.setCurrentUser(member);
        refreshBanner();
        statusBox.textContent = `Signed in as Demo Member (${member.name}). Redirecting to Dashboard...`;
        setTimeout(() => (window.location.href = "dashboard.html"), 700);
      }
    });

    document.getElementById("demo-admin-login").addEventListener("click", () => {
      const admin = window.GCLStorage.getMembers().find((m) => m.role === "admin");
      if (admin) {
        window.GCLStorage.setCurrentUser(admin);
        refreshBanner();
        statusBox.textContent = `Signed in as Demo Admin (${admin.name}). Redirecting to Admin Dashboard...`;
        setTimeout(() => (window.location.href = "admin.html"), 700);
      }
    });

    document.getElementById("login-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim().toLowerCase();
      const match = window.GCLStorage.getMembers().find((m) => m.email.toLowerCase() === email);
      if (!match) {
        statusBox.textContent = "No demo account found with that email. Please register below or use a 1-click demo login.";
        return;
      }
      window.GCLStorage.setCurrentUser(match);
      refreshBanner();
      statusBox.textContent = `Welcome back, ${match.name}!`;
    });

    document.getElementById("register-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("reg-name").value;
      const email = document.getElementById("reg-email").value;
      const res = window.GCLStorage.registerMember(name, email, "member");
      statusBox.textContent = res.message;
      if (res.ok) {
        window.GCLStorage.setCurrentUser(res.member);
        refreshBanner();
        e.target.reset();
      }
    });

    refreshBanner();
  }

  /* 2. MEMBER DASHBOARD PAGE */
  function initMemberDashboard() {
    const root = document.getElementById("member-dashboard-root");
    if (!root || !window.GCLStorage) return;

    function render() {
      const user = window.GCLStorage.getCurrentUser();
      const loans = window.GCLStorage.getLoans().filter((l) => l.memberId === user.memberId);
      const activeLoans = loans.filter((l) => !l.returnDate);
      const reservations = window.GCLStorage.getReservations().filter((r) => r.memberId === user.memberId);
      const savedCount = window.GCLStorage.getSavedIds().length;

      const totalFine = loans.reduce(
        (sum, l) => sum + (l.returnDate ? l.fine : window.GCLStorage.calculateFine(l.dueDate)),
        0
      );

      root.innerHTML = `
        <div class="stats-grid">
          <div class="stat-card"><div class="stat-label">Active Member</div><div class="stat-value" style="font-size:1.15rem;">${escapeHTML(user.name)}</div></div>
          <div class="stat-card"><div class="stat-label">Borrowed Books</div><div class="stat-value">${activeLoans.length} / 3</div></div>
          <div class="stat-card"><div class="stat-label">Reservations</div><div class="stat-value">${reservations.filter((r) => r.status === "Waiting").length}</div></div>
          <div class="stat-card"><div class="stat-label">Saved Favourites</div><div class="stat-value">${savedCount}</div></div>
          <div class="stat-card"><div class="stat-label">Accrued Fines</div><div class="stat-value">₹${totalFine}</div></div>
        </div>

        <section id="borrowed" class="section" style="padding-top:0.5rem;">
          <div class="section-header">
            <h2>My Borrowed Books &amp; Due Dates</h2>
            <p class="section-subtitle">Loan period: 14 days • Maximum 3 books • Late fine: ₹2/day.</p>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Loan ID</th><th>Book</th><th>Issued</th><th>Due Date</th><th>Status / Fine</th><th>Action</th></tr>
              </thead>
              <tbody>
                ${
                  loans.length
                    ? loans
                        .map((l) => {
                          const book = window.GCLStorage.getBookById(l.bookId);
                          const fine = l.returnDate ? l.fine : window.GCLStorage.calculateFine(l.dueDate);
                          return `
                            <tr>
                              <td>${escapeHTML(l.loanId)}</td>
                              <td><a href="book-details.html?id=${encodeURIComponent(l.bookId)}" style="color:var(--color-gold-bright);">${escapeHTML(book ? book.title : l.bookId)}</a></td>
                              <td>${escapeHTML(l.issueDate)}</td>
                              <td>${escapeHTML(l.dueDate)}</td>
                              <td>${l.returnDate ? `Returned (${escapeHTML(l.returnDate)}) • ₹${fine}` : `Active • ₹${fine}`}</td>
                              <td>${!l.returnDate ? `<button class="btn btn-sm js-return-btn" data-loan="${escapeHTML(l.loanId)}">Return Book</button>` : "—"}</td>
                            </tr>`;
                        })
                        .join("")
                    : `<tr><td colspan="6">No borrowed books yet. Visit <a href="explore.html" style="color:var(--color-gold-bright);">Explore Books</a> to borrow a physical copy.</td></tr>`
                }
              </tbody>
            </table>
          </div>
        </section>

        <section class="section">
          <div class="section-header">
            <h2>My Reservations (Chronological Queue)</h2>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Reservation ID</th><th>Book</th><th>Reserved Date</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                ${
                  reservations.length
                    ? reservations
                        .map((r) => {
                          const book = window.GCLStorage.getBookById(r.bookId);
                          return `
                            <tr>
                              <td>${escapeHTML(r.reservationId)}</td>
                              <td>${escapeHTML(book ? book.title : r.bookId)}</td>
                              <td>${escapeHTML(r.reservationDate)}</td>
                              <td><span class="badge">${escapeHTML(r.status)}</span></td>
                              <td>${r.status === "Waiting" ? `<button class="btn btn-sm js-cancel-res" data-res="${escapeHTML(r.reservationId)}">Cancel</button>` : "—"}</td>
                            </tr>`;
                        })
                        .join("")
                    : `<tr><td colspan="5">No reservations placed.</td></tr>`
                }
              </tbody>
            </table>
          </div>
        </section>
      `;

      root.querySelectorAll(".js-return-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.GCLStorage.returnLoan(btn.dataset.loan);
          render();
        });
      });

      root.querySelectorAll(".js-cancel-res").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.GCLStorage.updateReservationStatus(btn.dataset.res, "Cancelled");
          render();
        });
      });
    }

    render();
  }

  /* 3. MY LIBRARY PAGE (SAVED FAVOURITES & READING HISTORY) */
  function initMyLibraryPage() {
    const root = document.getElementById("my-library-root");
    if (!root || !window.GCLStorage) return;

    function render() {
      const savedIds = window.GCLStorage.getSavedIds();
      const savedBooks = savedIds.map((id) => window.GCLStorage.getBookById(id)).filter(Boolean);
      const history = window.GCLStorage.readJSON(window.GCLStorage.KEYS.history, []);

      root.innerHTML = `
        <section id="saved" class="section" style="padding-top:0;">
          <div class="section-header">
            <h2>Saved Favourite Books (${savedBooks.length})</h2>
          </div>
          ${
            savedBooks.length
              ? `<div class="book-grid">
                  ${savedBooks
                    .map(
                      (b) => `
                    <article class="glass-panel" style="display:flex; flex-direction:column;">
                      <span class="book-meta-tag">${escapeHTML(b.categoryLabel)}</span>
                      <h3 class="book-card-title">${escapeHTML(b.title)}</h3>
                      <p class="book-card-author">${escapeHTML(b.author)} • ${b.year}</p>
                      <div class="book-card-actions" style="margin-top:auto;">
                        ${b.readOnline ? `<a href="reading-room.html?id=${encodeURIComponent(b.id)}" class="btn btn-glow btn-sm">Read</a>` : ""}
                        <a href="book-details.html?id=${encodeURIComponent(b.id)}" class="btn btn-sm">Details</a>
                        <button class="btn btn-sm js-unsave" data-id="${escapeHTML(b.id)}">Remove</button>
                      </div>
                    </article>`
                    )
                    .join("")}
                </div>`
              : `<div class="glass-panel"><p>You haven't saved any favourite books yet. Click <strong>Save</strong> on any book card in <a href="explore.html" style="color:var(--color-gold-bright);">Explore Books</a>.</p></div>`
          }
        </section>

        <section id="history" class="section">
          <div class="section-header">
            <h2>Reading History &amp; Continue Reading</h2>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Book</th><th>Author</th><th>Progress</th><th>Last Read</th><th>Action</th></tr>
              </thead>
              <tbody>
                ${
                  history.length
                    ? history
                        .map((h) => {
                          const b = window.GCLStorage.getBookById(h.bookId);
                          if (!b) return "";
                          return `
                            <tr>
                              <td>${escapeHTML(b.title)}</td>
                              <td>${escapeHTML(b.author)}</td>
                              <td>${h.percent}%</td>
                              <td>${escapeHTML(h.lastRead)}</td>
                              <td><a href="reading-room.html?id=${encodeURIComponent(b.id)}" class="btn btn-glow btn-sm">Continue Reading</a></td>
                            </tr>`;
                        })
                        .join("")
                    : `<tr><td colspan="5">No reading history yet. Open any public-domain book in the <a href="reading-room.html" style="color:var(--color-gold-bright);">Reading Room</a>.</td></tr>`
                }
              </tbody>
            </table>
          </div>
        </section>
      `;

      root.querySelectorAll(".js-unsave").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.GCLStorage.toggleSavedBook(btn.dataset.id);
          render();
        });
      });
    }

    render();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLoginPage();
    initMemberDashboard();
    initMyLibraryPage();
  });
})();
