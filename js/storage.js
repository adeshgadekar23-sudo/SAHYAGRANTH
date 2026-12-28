/* ==========================================================================
   THE GRAND CINEMATIC 3D LIBRARY — CENTRALIZED DATA ACCESS LAYER (PHASE 4)
   Wraps localStorage for Books, Saved Favourites, Loans & Reservations.
   NOTE: Demo client-side storage only — not production server security.
   ========================================================================== */

window.GCLStorage = (function createStorageLayer() {
  "use strict";

  const KEYS = {
    books: "gcl_books_v1",
    saved: "gcl_saved_books_v1",
    loans: "gcl_loans_v1",
    reservations: "gcl_reservations_v1",
    history: "gcl_reading_history_v1"
  };

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      console.warn("Storage read fallback for", key, err);
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      console.warn("Storage write failed for", key, err);
      return false;
    }
  }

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

  function getLoans() {
    return readJSON(KEYS.loans, []);
  }

  function getReservations() {
    return readJSON(KEYS.reservations, []);
  }

  /**
   * Quick borrow enforcing Library Rules:
   * - Max 3 active loans per demo member
   * - 14-day loan duration
   * - Chronological FIFO reservation if 0 copies are available
   */
  function borrowOrReserveBook(bookId, memberId = "MEM-DEMO-01") {
    const books = getAllBooks();
    const book = books.find((b) => b.id === bookId);
    if (!book) return { ok: false, message: "Book record not found." };

    const loans = getLoans();
    const activeLoans = loans.filter((l) => l.memberId === memberId && !l.returnDate);

    if (activeLoans.some((l) => l.bookId === bookId)) {
      return { ok: false, message: "You already have an active loan for this book." };
    }

    if (book.availableCopies > 0) {
      if (activeLoans.length >= 3) {
        return { ok: false, message: "Loan limit reached: maximum 3 borrowed books per member." };
      }

      const issueDate = new Date();
      const dueDate = new Date(issueDate.getTime() + 14 * 24 * 60 * 60 * 1000);

      loans.push({
        loanId: "LN-" + Date.now(),
        bookId,
        memberId,
        issueDate: issueDate.toISOString().slice(0, 10),
        dueDate: dueDate.toISOString().slice(0, 10),
        returnDate: null,
        fine: 0
      });

      book.availableCopies -= 1;
      saveAllBooks(books);
      writeJSON(KEYS.loans, loans);
      return {
        ok: true,
        type: "loan",
        message: `Borrowed "${book.title}". Due back on ${dueDate.toISOString().slice(0, 10)} (14 days).`
      };
    }

    // Reserve in FIFO order when no physical copies remain
    const reservations = getReservations();
    if (reservations.some((r) => r.bookId === bookId && r.memberId === memberId && r.status === "Waiting")) {
      return { ok: false, message: "You are already in the reservation queue for this book." };
    }

    reservations.push({
      reservationId: "RES-" + Date.now(),
      bookId,
      memberId,
      reservationDate: new Date().toISOString().slice(0, 10),
      status: "Waiting"
    });
    writeJSON(KEYS.reservations, reservations);
    return {
      ok: true,
      type: "reservation",
      message: `All physical copies are on loan. Reserved "${book.title}" in chronological queue.`
    };
  }

  return {
    KEYS,
    readJSON,
    writeJSON,
    getAllBooks,
    saveAllBooks,
    getBookById,
    getSavedIds,
    toggleSavedBook,
    getLoans,
    getReservations,
    borrowOrReserveBook
  };
})();
