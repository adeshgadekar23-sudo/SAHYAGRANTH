/* ==========================================================================
   THE GRAND CINEMATIC 3D LIBRARY — ADMIN DASHBOARD ENGINE (PHASE 6)
   Book CRUD, Member Management, Issue/Return, ₹2/day Fines, FIFO Reservations
   ========================================================================== */

(function initAdminDashboard() {
  "use strict";

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const root = document.getElementById("admin-dashboard-root");
    if (!root || !window.GCLStorage) return;

    let activeTab = "books";
    let editingBookId = null;

    function notify(msg) {
      const box = document.getElementById("admin-feedback");
      if (box) box.textContent = msg;
    }

    function render() {
      const books = window.GCLStorage.getAllBooks();
      const members = window.GCLStorage.getMembers();
      const loans = window.GCLStorage.getLoans();
      const reservations = window.GCLStorage.getReservations().sort(
        (a, b) => (a.createdAt || 0) - (b.createdAt || 0)
      );

      const totalCopies = books.reduce((s, b) => s + Number(b.totalCopies || 0), 0);
      const availCopies = books.reduce((s, b) => s + Number(b.availableCopies || 0), 0);
      const activeLoans = loans.filter((l) => !l.returnDate);
      const totalFines = loans.reduce(
        (s, l) => s + (l.returnDate ? l.fine : window.GCLStorage.calculateFine(l.dueDate)),
        0
      );

      const editBook = editingBookId ? window.GCLStorage.getBookById(editingBookId) : null;

      root.innerHTML = `
        <div class="stats-grid">
          <div class="stat-card"><div class="stat-label">Catalog Titles</div><div class="stat-value">${books.length}</div></div>
          <div class="stat-card"><div class="stat-label">Available / Total Copies</div><div class="stat-value">${availCopies} / ${totalCopies}</div></div>
          <div class="stat-card"><div class="stat-label">Active Loans</div><div class="stat-value">${activeLoans.length}</div></div>
          <div class="stat-card"><div class="stat-label">Waiting Reservations</div><div class="stat-value">${reservations.filter((r) => r.status === "Waiting").length}</div></div>
          <div class="stat-card"><div class="stat-label">Members</div><div class="stat-value">${members.length}</div></div>
          <div class="stat-card"><div class="stat-label">Total Fines</div><div class="stat-value">₹${totalFines}</div></div>
        </div>

        <div class="dashboard-tabs">
          <button class="btn" data-tab="books" aria-pressed="${activeTab === "books"}">Manage Books</button>
          <button class="btn" data-tab="loans" aria-pressed="${activeTab === "loans"}">Issue &amp; Return Loans</button>
          <button class="btn" data-tab="reservations" aria-pressed="${activeTab === "reservations"}">Reservations Queue</button>
          <button class="btn" data-tab="members" aria-pressed="${activeTab === "members"}">Manage Members</button>
        </div>

        <p id="admin-feedback" class="status-bar" style="margin:0 0 1rem;" aria-live="polite"></p>

        ${
          activeTab === "books"
            ? `
            <section class="glass-panel" style="margin-bottom:1.5rem;">
              <h2>${editBook ? "Edit Book Record" : "Add New Book to Catalog"}</h2>
              <form id="admin-book-form" style="margin-top:1rem;">
                <div class="form-grid">
                  <div class="form-field"><label>Title</label><input id="bk-title" class="filter-input" required value="${editBook ? escapeHTML(editBook.title) : ""}" /></div>
                  <div class="form-field"><label>Author</label><input id="bk-author" class="filter-input" required value="${editBook ? escapeHTML(editBook.author) : ""}" /></div>
                  <div class="form-field"><label>Year</label><input id="bk-year" type="number" class="filter-input" required value="${editBook ? editBook.year : 2024}" /></div>
                  <div class="form-field"><label>Category</label>
                    <select id="bk-cat" class="filter-select">
                      <option value="psychology" ${editBook?.category === "psychology" ? "selected" : ""}>Psychology</option>
                      <option value="money" ${editBook?.category === "money" ? "selected" : ""}>Money &amp; Finance</option>
                      <option value="education" ${editBook?.category === "education" ? "selected" : ""}>Education</option>
                      <option value="lifestyle" ${editBook?.category === "lifestyle" ? "selected" : ""}>Lifestyle</option>
                      <option value="shivaji" ${editBook?.category === "shivaji" ? "selected" : ""}>Chhatrapati Shivaji Maharaj</option>
                      <option value="maratha-empire" ${editBook?.category === "maratha-empire" ? "selected" : ""}>Maratha Empire</option>
                      <option value="indian-history" ${editBook?.category === "indian-history" ? "selected" : ""}>History of India</option>
                    </select>
                  </div>
                  <div class="form-field"><label>Language</label><input id="bk-lang" class="filter-input" required value="${editBook ? escapeHTML(editBook.language) : "English"}" /></div>
                  <div class="form-field"><label>Total Copies</label><input id="bk-copies" type="number" min="1" class="filter-input" required value="${editBook ? editBook.totalCopies : 3}" /></div>
                  <div class="form-field"><label>Copyright Status</label>
                    <select id="bk-copy" class="filter-select">
                      <option value="Public Domain" ${editBook?.copyrightStatus === "Public Domain" ? "selected" : ""}>Public Domain (Read Online)</option>
                      <option value="Copyrighted — Reference Only" ${editBook?.copyrightStatus !== "Public Domain" ? "selected" : ""}>Copyrighted — Reference Only</option>
                    </select>
                  </div>
                  <div class="form-field"><label>Verified Source URL</label><input id="bk-url" type="url" class="filter-input" value="${editBook ? escapeHTML(editBook.sourceUrl) : "https://archive.org"}" /></div>
                </div>
                <div class="form-field" style="margin-bottom:1rem;">
                  <label>Summary</label>
                  <textarea id="bk-summary" class="filter-input" rows="2" required>${editBook ? escapeHTML(editBook.summary) : ""}</textarea>
                </div>
                <div style="display:flex; gap:0.65rem;">
                  <button type="submit" class="btn btn-glow">${editBook ? "Save Changes" : "Add Book"}</button>
                  ${editBook ? `<button type="button" id="cancel-edit-btn" class="btn">Cancel Edit</button>` : ""}
                </div>
              </form>
            </section>

            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>ID</th><th>Title</th><th>Author</th><th>Category</th><th>Copies</th><th>Actions</th></tr></thead>
                <tbody>
                  ${books
                    .slice(0, 30)
                    .map(
                      (b) => `
                    <tr>
                      <td>${escapeHTML(b.id)}</td>
                      <td>${escapeHTML(b.title)}</td>
                      <td>${escapeHTML(b.author)}</td>
                      <td>${escapeHTML(b.categoryLabel)}</td>
                      <td>${b.availableCopies}/${b.totalCopies}</td>
                      <td style="display:flex; gap:0.4rem;">
                        <button class="btn btn-sm js-edit-book" data-id="${escapeHTML(b.id)}">Edit</button>
                        <button class="btn btn-sm js-del-book" data-id="${escapeHTML(b.id)}">Delete</button>
                      </td>
                    </tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
            <p style="font-size:0.8rem; margin-top:0.5rem;">Showing latest 30 of ${books.length} titles (all titles remain searchable in Explore Books).</p>
          `
            : ""
        }

        ${
          activeTab === "loans"
            ? `
            <section class="glass-panel" style="margin-bottom:1.5rem;">
              <h2>Issue Book to Member</h2>
              <form id="admin-issue-form" class="form-grid" style="margin-top:1rem; align-items:end;">
                <div class="form-field"><label>Select Member</label>
                  <select id="issue-member" class="filter-select">
                    ${members.map((m) => `<option value="${escapeHTML(m.memberId)}">${escapeHTML(m.name)} (${escapeHTML(m.memberId)})</option>`).join("")}
                  </select>
                </div>
                <div class="form-field"><label>Select Book</label>
                  <select id="issue-book" class="filter-select">
                    ${books.map((b) => `<option value="${escapeHTML(b.id)}">${escapeHTML(b.title)} (${b.availableCopies}/${b.totalCopies})</option>`).join("")}
                  </select>
                </div>
                <div><button type="submit" class="btn btn-glow" style="width:100%;">Issue / Reserve Book</button></div>
              </form>
            </section>

            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Loan ID</th><th>Member</th><th>Book</th><th>Due Date</th><th>Fine (₹2/day)</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  ${
                    loans.length
                      ? loans
                          .map((l) => {
                            const b = window.GCLStorage.getBookById(l.bookId);
                            const m = members.find((x) => x.memberId === l.memberId);
                            const fine = l.returnDate ? l.fine : window.GCLStorage.calculateFine(l.dueDate);
                            return `
                              <tr>
                                <td>${escapeHTML(l.loanId)}</td>
                                <td>${escapeHTML(m ? m.name : l.memberId)}</td>
                                <td>${escapeHTML(b ? b.title : l.bookId)}</td>
                                <td>${escapeHTML(l.dueDate)}</td>
                                <td>₹${fine}</td>
                                <td>${l.returnDate ? `Returned ${escapeHTML(l.returnDate)}` : "Active"}</td>
                                <td>${!l.returnDate ? `<button class="btn btn-sm js-admin-return" data-loan="${escapeHTML(l.loanId)}">Accept Return</button>` : "—"}</td>
                              </tr>`;
                          })
                          .join("")
                      : `<tr><td colspan="7">No loans recorded yet.</td></tr>`
                  }
                </tbody>
              </table>
            </div>
          `
            : ""
        }

        ${
          activeTab === "reservations"
            ? `
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Queue #</th><th>Reservation ID</th><th>Member</th><th>Book</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  ${
                    reservations.length
                      ? reservations
                          .map((r, i) => {
                            const b = window.GCLStorage.getBookById(r.bookId);
                            const m = members.find((x) => x.memberId === r.memberId);
                            return `
                              <tr>
                                <td>#${i + 1}</td>
                                <td>${escapeHTML(r.reservationId)}</td>
                                <td>${escapeHTML(m ? m.name : r.memberId)}</td>
                                <td>${escapeHTML(b ? b.title : r.bookId)}</td>
                                <td>${escapeHTML(r.reservationDate)}</td>
                                <td><span class="badge">${escapeHTML(r.status)}</span></td>
                                <td style="display:flex; gap:0.4rem;">
                                  ${r.status === "Waiting" ? `<button class="btn btn-sm js-res-fulfill" data-res="${escapeHTML(r.reservationId)}">Fulfill</button><button class="btn btn-sm js-res-cancel" data-res="${escapeHTML(r.reservationId)}">Cancel</button>` : "—"}
                                </td>
                              </tr>`;
                          })
                          .join("")
                      : `<tr><td colspan="7">No reservations in the queue.</td></tr>`
                  }
                </tbody>
              </table>
            </div>
          `
            : ""
        }

        ${
          activeTab === "members"
            ? `
            <section class="glass-panel" style="margin-bottom:1.5rem;">
              <h2>Add Library Member</h2>
              <form id="admin-member-form" class="form-grid" style="margin-top:1rem; align-items:end;">
                <div class="form-field"><label>Full Name</label><input id="mem-name" class="filter-input" required /></div>
                <div class="form-field"><label>Email</label><input id="mem-email" type="email" class="filter-input" required /></div>
                <div class="form-field"><label>Role</label>
                  <select id="mem-role" class="filter-select"><option value="member">Member</option><option value="admin">Admin</option></select>
                </div>
                <div><button type="submit" class="btn btn-glow" style="width:100%;">Add Member</button></div>
              </form>
            </section>

            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Member ID</th><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Action</th></tr></thead>
                <tbody>
                  ${members
                    .map(
                      (m) => `
                    <tr>
                      <td>${escapeHTML(m.memberId)}</td>
                      <td>${escapeHTML(m.name)}</td>
                      <td>${escapeHTML(m.email)}</td>
                      <td><span class="badge">${escapeHTML(m.role)}</span></td>
                      <td>${escapeHTML(m.joinDate)}</td>
                      <td>${m.memberId !== "ADM-DEMO-01" ? `<button class="btn btn-sm js-del-member" data-id="${escapeHTML(m.memberId)}">Remove</button>` : "Protected"}</td>
                    </tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          `
            : ""
        }
      `;

      // Bind Tab Switching
      root.querySelectorAll("[data-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeTab = btn.dataset.tab;
          render();
        });
      });

      // Bind Book Form
      const bookForm = document.getElementById("admin-book-form");
      if (bookForm) {
        bookForm.addEventListener("submit", (e) => {
          e.preventDefault();
          const catSelect = document.getElementById("bk-cat");
          const copyrightStatus = document.getElementById("bk-copy").value;
          const totalCopies = parseInt(document.getElementById("bk-copies").value, 10) || 1;

          window.GCLStorage.upsertBook({
            id: editingBookId || "custom-" + Date.now().toString().slice(-5),
            title: document.getElementById("bk-title").value.trim(),
            author: document.getElementById("bk-author").value.trim(),
            year: parseInt(document.getElementById("bk-year").value, 10) || 2024,
            category: catSelect.value,
            categoryLabel: catSelect.options[catSelect.selectedIndex].text,
            language: document.getElementById("bk-lang").value.trim(),
            theme: "cover-theme-history",
            summary: document.getElementById("bk-summary").value.trim(),
            historicalNote: "",
            copyrightStatus,
            readOnline: copyrightStatus === "Public Domain",
            sourceUrl: document.getElementById("bk-url").value.trim() || "https://archive.org",
            totalCopies,
            availableCopies: editBook ? Math.min(editBook.availableCopies, totalCopies) : totalCopies
          });
          editingBookId = null;
          render();
          notify("Book catalog saved successfully.");
        });
      }

      const cancelEditBtn = document.getElementById("cancel-edit-btn");
      if (cancelEditBtn) {
        cancelEditBtn.addEventListener("click", () => {
          editingBookId = null;
          render();
        });
      }

      root.querySelectorAll(".js-edit-book").forEach((b) =>
        b.addEventListener("click", () => {
          editingBookId = b.dataset.id;
          render();
        })
      );
      root.querySelectorAll(".js-del-book").forEach((b) =>
        b.addEventListener("click", () => {
          window.GCLStorage.deleteBook(b.dataset.id);
          render();
          notify("Book deleted from local demo catalog.");
        })
      );

      // Bind Issue / Return
      const issueForm = document.getElementById("admin-issue-form");
      if (issueForm) {
        issueForm.addEventListener("submit", (e) => {
          e.preventDefault();
          const res = window.GCLStorage.borrowOrReserveBook(
            document.getElementById("issue-book").value,
            document.getElementById("issue-member").value
          );
          render();
          notify(res.message);
        });
      }

      root.querySelectorAll(".js-admin-return").forEach((btn) =>
        btn.addEventListener("click", () => {
          const res = window.GCLStorage.returnLoan(btn.dataset.loan);
          render();
          notify(res.message);
        })
      );

      // Bind Reservations
      root.querySelectorAll(".js-res-fulfill").forEach((btn) =>
        btn.addEventListener("click", () => {
          const res = window.GCLStorage.updateReservationStatus(btn.dataset.res, "Fulfilled");
          render();
          notify(res.message);
        })
      );
      root.querySelectorAll(".js-res-cancel").forEach((btn) =>
        btn.addEventListener("click", () => {
          const res = window.GCLStorage.updateReservationStatus(btn.dataset.res, "Cancelled");
          render();
          notify(res.message);
        })
      );

      // Bind Member Form
      const memForm = document.getElementById("admin-member-form");
      if (memForm) {
        memForm.addEventListener("submit", (e) => {
          e.preventDefault();
          const res = window.GCLStorage.registerMember(
            document.getElementById("mem-name").value,
            document.getElementById("mem-email").value,
            document.getElementById("mem-role").value
          );
          render();
          notify(res.message);
        });
      }

      root.querySelectorAll(".js-del-member").forEach((btn) =>
        btn.addEventListener("click", () => {
          window.GCLStorage.deleteMember(btn.dataset.id);
          render();
          notify("Member removed.");
        })
      );
    }

    render();
  });
})();
