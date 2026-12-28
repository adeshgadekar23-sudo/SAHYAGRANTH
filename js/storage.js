/* ==========================================================================
   THE GRAND CINEMATIC 3D LIBRARY — CENTRALIZED DATA ACCESS LAYER (PHASE 6)
   Manages Books, Members, Demo Auth, Loans (14d / max 3 / ₹2 fine) & FIFO Queue
   NOTE: Front-end demo using localStorage only — not production server security.
   ========================================================================== */

window.GCLStorage = (function createStorageLayer() {
  "use strict";

  const KEYS = {
    books: "gcl_books_v1",
    members: "gcl_members_v1",
    currentUser: "gcl_current_user_v1",
    saved: "gcl_saved_books_v1",
    loans: "gcl_loans_v1",
    reservations: "gcl_reservations_v1",
    history: "gcl_reading_history_v1"
  };

  const DEFAULT_MEMBERS = [
    {
      memberId: "MEM-DEMO-01",
      name: "Adesh Gadekar",
      email: "adesh@grandlibrary.demo",
      role: "member",
      joinDate: "2026-01-10"
    },
    {
      memberId: "ADM-DEMO-01",
      name: "Head Librarian (Admin)",
      email: "admin@grandlibrary.demo",
      role: "admin",
      joinDate: "2026-01-01"
    }
  ];

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      return false;
    }
  }

  /* BOOKS */
  function getAllBooks() {
    const stored = readJSON(KEYS.books, null);
    if (Array.isArray(stored) && stored.length > 0) return stored;
    const defaults = Array.isArray(window.GCL_DEFAULT_BOOKS) ? window.GCL_DEFAULT_BOOKS : [];
    writeJSON(KEYS.books, defaults);
    return defaults;
  }

  function saveAllBooks(books) {
    return writeJSON(KEYS.books, books);
  }

  function getBookById(bookId) {
    return getAllBooks().find((b) => b.id === bookId) || null;
  }

  function upsertBook(bookObj) {
    const books = getAllBooks();
    const idx = books.findIndex((b) => b.id === bookObj.id);
    if (idx >= 0) {
      books[idx] = { ...books[idx], ...bookObj };
    } else {
      books.unshift(bookObj);
    }
    saveAllBooks(books);
    return bookObj;
  }

  function deleteBook(bookId) {
    const books = getAllBooks().filter((b) => b.id !== bookId);
    saveAllBooks(books);
  }

  /* MEMBERS & DEMO AUTH */
  function getMembers() {
    const stored = readJSON(KEYS.members, null);
    if (Array.isArray(stored) && stored.length > 0) return stored;
    writeJSON(KEYS.members, DEFAULT_MEMBERS);
    return DEFAULT_MEMBERS;
  }

  function saveMembers(members) {
    return writeJSON(KEYS.members, members);
  }

  function getCurrentUser() {
    const user = readJSON(KEYS.currentUser, null);
    if (user) return user;
    const defaultMember = getMembers()[0];
    writeJSON(KEYS.currentUser, defaultMember);
    return defaultMember;
  }

  function setCurrentUser(member) {
    writeJSON(KEYS.currentUser, member);
  }

  function registerMember(name, email, role = "member") {
    const members = getMembers();
    const cleanEmail = email.trim().toLowerCase();
    if (members.some((m) => m.email.toLowerCase() === cleanEmail)) {
      return { ok: false, message: "An account with this email already exists." };
    }
    const newMember = {
      memberId: (role === "admin" ? "ADM-" : "MEM-") + Date.now().toString().slice(-5),
      name: name.trim(),
      email: cleanEmail,
      role,
      joinDate: new Date().toISOString().slice(0, 10)
    };
    members.push(newMember);
    saveMembers(members);
    return { ok: true, member: newMember, message: `Registered ${newMember.name} successfully.` };
  }

  function deleteMember(memberId) {
    const members = getMembers().filter((m) => m.memberId !== memberId);
    saveMembers(members);
  }

  /* SAVED FAVOURITES */
  function getSavedIds() {
    return readJSON(KEYS.saved, []);
  }

  function toggleSavedBook(bookId) {
    const saved = getSavedIds();
    const exists = saved.includes(bookId);
    const updated = exists ? saved.filter((id) => id !== bookId) : [...saved, bookId];
    writeJSON(KEYS.saved, updated);
    return !exists;
  }

  /* LOANS, ₹2/DAY FINES & CHRONOLOGICAL RESERVATIONS */
  function getLoans() {
    return readJSON(KEYS.loans, []);
  }

  function saveLoans(loans) {
    return writeJSON(KEYS.loans, loans);
  }

  function getReservations() {
    return readJSON(KEYS.reservations, []);
  }

  function saveReservations(resList) {
    return writeJSON(KEYS.reservations, resList);
  }

  function calculateFine(dueDateStr, returnDateStr = null) {
    const due = new Date(dueDateStr + "T00:00:00");
    const compare = returnDateStr ? new Date(returnDateStr + "T00:00:00") : new Date();
    const diffMs = compare.getTime() - due.getTime();
    const lateDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    return lateDays > 0 ? lateDays * 2 : 0; // ₹2 per day
  }

  function borrowOrReserveBook(bookId, memberId = null) {
    const activeUser = getCurrentUser();
    const targetMemberId = memberId || activeUser.memberId;
    const books = getAllBooks();
    const book = books.find((b) => b.id === bookId);
    if (!book) return { ok: false, message: "Book record not found." };

    const loans = getLoans();
    const activeLoans = loans.filter((l) => l.memberId === targetMemberId && !l.returnDate);

    if (activeLoans.some((l) => l.bookId === bookId)) {
      return { ok: false, message: "This member already has an active loan for this book." };
    }

    if (book.availableCopies > 0) {
      if (activeLoans.length >= 3) {
        return { ok: false, message: "Loan limit reached: maximum 3 borrowed books per member." };
      }

      const issueDate = new Date();
      const dueDate = new Date(issueDate.getTime() + 14 * 24 * 60 * 60 * 1000);

      loans.push({
        loanId: "LN-" + Date.now().toString().slice(-6),
        bookId,
        memberId: targetMemberId,
        issueDate: issueDate.toISOString().slice(0, 10),
        dueDate: dueDate.toISOString().slice(0, 10),
        returnDate: null,
        fine: 0
      });

      book.availableCopies -= 1;
      saveAllBooks(books);
      saveLoans(loans);
      return {
        ok: true,
        type: "loan",
        message: `Issued "${book.title}". Due back on ${dueDate.toISOString().slice(0, 10)} (14 days).`
      };
    }

    const reservations = getReservations();
    if (reservations.some((r) => r.bookId === bookId && r.memberId === targetMemberId && r.status === "Waiting")) {
      return { ok: false, message: "Already in the chronological reservation queue for this book." };
    }

    reservations.push({
      reservationId: "RES-" + Date.now().toString().slice(-6),
      bookId,
      memberId: targetMemberId,
      reservationDate: new Date().toISOString().slice(0, 10),
      createdAt: Date.now(),
      status: "Waiting"
    });
    saveReservations(reservations);
    return {
      ok: true,
      type: "reservation",
      message: `No copies available. Reserved "${book.title}" in chronological (FIFO) queue.`
    };
  }

  function returnLoan(loanId) {
    const loans = getLoans();
    const loan = loans.find((l) => l.loanId === loanId && !l.returnDate);
    if (!loan) return { ok: false, message: "Active loan not found." };

    const today = new Date().toISOString().slice(0, 10);
    loan.returnDate = today;
    loan.fine = calculateFine(loan.dueDate, today);

    const books = getAllBooks();
    const book = books.find((b) => b.id === loan.bookId);
    if (book && book.availableCopies < book.totalCopies) {
      book.availableCopies += 1;
    }

    saveAllBooks(books);
    saveLoans(loans);

    const waiting = getReservations()
      .filter((r) => r.bookId === loan.bookId && r.status === "Waiting")
      .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));

    const queueNote = waiting.length
      ? ` Note: ${waiting.length} member(s) waiting in reservation queue (oldest: ${waiting[0].memberId}).`
      : "";

    return {
      ok: true,
      fine: loan.fine,
      message: `Book returned. Calculated fine: ₹${loan.fine}.${queueNote}`
    };
  }

  function updateReservationStatus(reservationId, status) {
    const list = getReservations();
    const item = list.find((r) => r.reservationId === reservationId);
    if (!item) return { ok: false, message: "Reservation not found." };

    if (status === "Fulfilled") {
      const issueRes = borrowOrReserveBook(item.bookId, item.memberId);
      if (!issueRes.ok || issueRes.type !== "loan") {
        return { ok: false, message: issueRes.message || "No copy available to fulfill reservation." };
      }
    }
    item.status = status;
    saveReservations(list);
    return { ok: true, message: `Reservation ${reservationId} marked as ${status}.` };
  }

  return {
    KEYS,
    readJSON,
    writeJSON,
    getAllBooks,
    saveAllBooks,
    getBookById,
    upsertBook,
    deleteBook,
    getMembers,
    saveMembers,
    getCurrentUser,
    setCurrentUser,
    registerMember,
    deleteMember,
    getSavedIds,
    toggleSavedBook,
    getLoans,
    saveLoans,
    getReservations,
    saveReservations,
    calculateFine,
    borrowOrReserveBook,
    returnLoan,
    updateReservationStatus
  };
})();

/* Sync any newly added default catalog books into existing localStorage */
(function syncNewBooks() {
  if (!window.GCLStorage || !Array.isArray(window.GCL_DEFAULT_BOOKS)) return;
  const current = window.GCLStorage.getAllBooks();
  const existingIds = new Set(current.map((b) => b.id));
  const missing = window.GCL_DEFAULT_BOOKS.filter((b) => !existingIds.has(b.id));
  if (missing.length > 0) {
    window.GCLStorage.saveAllBooks([...current, ...missing]);
  }
})();
