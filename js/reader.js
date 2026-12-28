/* ==========================================================================
   THE GRAND CINEMATIC 3D LIBRARY — ONLINE READING ROOM ENGINE (PHASE 5)
   Public-domain texts only, Themes, Page-Flip/Scroll, Bookmarks, Notes & Sync
   ========================================================================== */

(function initReadingRoom() {
  "use strict";

  const PREFS_KEY = "gcl_reader_prefs_v1";
  const PROGRESS_KEY = "gcl_reader_progress_v1";
  const BOOKMARKS_KEY = "gcl_reader_bookmarks_v1";
  const NOTES_KEY = "gcl_reader_notes_v1";
  const LAST_BOOK_KEY = "gcl_last_read_book_v1";

  /* Verified Public-Domain Reading Editions (Representative Chapters) */
  const PUBLIC_DOMAIN_TEXTS = {
    "shivaji-01": [
      {
        title: "Chapter I — The Land and the People of Maharashtra",
        paragraphs: [
          "The rugged Sahyadri mountain chain rises abruptly from the Konkan coast and breaks the western Deccan into deep valleys, natural hill-fortresses, and narrow mountain passes. Across centuries, this geography fostered hardiness, self-reliance, and a strong sense of local community among the people of Maharashtra.",
          "Jadunath Sarkar observes in his archival study that the hill forts—such as Torna, Rajgad, Raigad, Pratapgad, and Sinhagad—formed the strategic backbone of Swarajya. Unlike open plains where armies depended solely on massive camps, the Sahyadri ranges rewarded agility, discipline, and intimate knowledge of terrain.",
          "In studying 17th-century records, historians cross-examine contemporary Marathi correspondence, Persian court chronicles, and European factory letters from Surat and Rajapur to separate verifiable dates from later folklore."
        ]
      },
      {
        title: "Chapter II — Early Training and the Vision of Swarajya",
        paragraphs: [
          "Born at Shivneri Fort in 1630, Shivaji Maharaj spent his formative years in Pune under the close guidance of Rajmata Jijabai and the experienced administrator Dadoji Konddeo. From childhood he learned horsemanship, swordsmanship, revenue administration, and the great Indian epics.",
          "By his mid-teens, Shivaji Maharaj began rallying the Mavale youth of the Maval valleys and securing neglected hill forts. Each fort was repaired, provisioned, and placed under a balanced three-officer command—the Havaldar, Sabnis, and Karkhanis—preventing concentrated abuse of power.",
          "This institutional foresight distinguished Swarajya from a temporary military venture: governance, fair land assessment, and protection of cultivators stood at the center of his statecraft."
        ]
      },
      {
        title: "Chapter III — Ashta Pradhan Mandal and Maritime Vision",
        paragraphs: [
          "At his coronation at Raigad Fort in June 1674, Chhatrapati Shivaji Maharaj formalized the Ashta Pradhan Mandal—a council of eight ministers with clearly defined portfolios spanning civil administration, finance, foreign affairs, justice, and military command.",
          "Recognizing that sovereignty along the western coast required maritime strength, he commissioned coastal sea forts including Sindhudurg and Vijaydurg and built an indigenous naval fleet capable of guarding Konkan ports and trade.",
          "For the complete unabridged 1919 public-domain edition, readers may also consult the verified Internet Archive link in the Book Details record."
        ]
      }
    ],
    "life-01": [
      {
        title: "Chapter I — Thought and Character",
        paragraphs: [
          "The aphorism, 'As a man thinketh in his heart so is he,' not only embraces the whole of a man's being, but is so comprehensive as to reach out to every condition and circumstance of his life. A man is literally what he thinks, his character being the complete sum of all his thoughts.",
          "As the plant springs from, and could not be without, the seed, so every act of a man springs from the hidden seeds of thought, and could not have appeared without them. Act is the blossom of thought, and joy and suffering are its fruits.",
          "Man is made or unmade by himself; in the armory of thought he forges the weapons by which he destroys himself; he also fashions the tools with which he builds for himself heavenly mansions of joy and strength and peace."
        ]
      },
      {
        title: "Chapter II — Thought and Purpose",
        paragraphs: [
          "Until thought is linked with purpose there is no intelligent accomplishment. With the majority the bark of thought is allowed to drift upon the ocean of life. Aimlessness is a vice, and such drifting must not continue for him who would steer clear of catastrophe and destruction.",
          "A man should conceive of a legitimate purpose in his heart, and set out to accomplish it. He should make this purpose the centralizing point of his thoughts, and devote himself steadily to its fulfillment.",
          "Even if he fails again and again to accomplish his purpose, the strength of character gained will be the measure of his true success, and this will form a new starting-point for future power and triumph."
        ]
      },
      {
        title: "Chapter III — Serenity",
        paragraphs: [
          "Calmness of mind is one of the beautiful jewels of wisdom. It is the result of long and patient effort in self-control. Its presence is an indication of ripened experience, and of a more than ordinary knowledge of the laws and operations of thought.",
          "The strong, calm man is always loved and revered. He is like a shade-giving tree in a thirsty land, or a sheltering rock in a storm. Keep your hand firmly upon the helm of thought, and learn to master every passing storm."
        ]
      }
    ],
    "life-04": [
      {
        title: "Book II — Morning Reflections on Duty",
        paragraphs: [
          "Begin the morning by saying to thyself, I shall meet with the busy-body, the ungrateful, arrogant, deceitful, envious, unsocial. All these things happen to them by reason of their ignorance of what is good and evil.",
          "Remember how long thou hast been putting off these things, and how often thou hast received an opportunity from the gods, and yet dost not use it. Let every action be performed as if it were the last of thy life, free from all carelessness and hypocrisy.",
          "Through not observing what is in the mind of another a man has seldom been seen to be unhappy; but those who do not observe the movements of their own minds must of necessity be unhappy."
        ]
      },
      {
        title: "Book IV — The Inner Citadel",
        paragraphs: [
          "Men seek retreats for themselves, houses in the country, sea-shores, and mountains; and thou too art wont to desire such things very much. Nowhere either with more quiet or more freedom from trouble does a man retire than into his own soul.",
          "Take away thy opinion, and then there is taken away the complaint, 'I have been harmed.' Take away the complaint, 'I have been harmed,' and the harm is taken away.",
          "The universe is transformation: life is opinion. Keep thy mind steady, act with justice toward others, and accept with grace whatever is outside thy control."
        ]
      }
    ],
    "psych-01": [
      {
        title: "Chapter IV — Habit (Public Domain Excerpt)",
        paragraphs: [
          "Habit is thus the enormous fly-wheel of society, its most precious conservative agent. It alone is what keeps us all within the bounds of ordinance, and saves the children of fortune from the envious uprisings of the poor.",
          "William James explains that in launching a new habit or breaking an old one, we must act with as strong and decided an initiative as possible, and never suffer an exception to occur till the new habit is securely rooted in our life.",
          "Seize the very first possible opportunity to act on every resolution you make, and on every emotional prompting you may experience in the direction of the habits you aspire to gain."
        ]
      },
      {
        title: "Chapter XI — Attention",
        paragraphs: [
          "Everyone knows what attention is. It is the taking possession by the mind, in clear and vivid form, of one out of what seem several simultaneously possible objects or trains of thought. Focalization, concentration, of consciousness are of its essence.",
          "It implies withdrawal from some things in order to deal effectively with others. The faculty of voluntarily bringing back a wandering attention, over and over again, is the very root of judgment, character, and will."
        ]
      }
    ],
    "money-04": [
      {
        title: "Poor Richard's Advice on Industry and Frugality",
        paragraphs: [
          "Early to bed, and early to rise, makes a man healthy, wealthy, and wise. Sloth makes all things difficult, but industry all easy; and he that riseth late must trot all day, and shall scarce overtake his business at night.",
          "Beware of little expenses; a small leak will sink a great ship. Silks and satins, scarlet and velvets, put out the kitchen fire. Buy what thou hast no need of, and ere long thou shalt sell thy necessaries.",
          "An investment in knowledge pays the best interest. Combine steady diligence with careful frugality, and independence follows naturally."
        ]
      }
    ]
  };

  function getChaptersForBook(book) {
    if (PUBLIC_DOMAIN_TEXTS[book.id]) {
      return PUBLIC_DOMAIN_TEXTS[book.id];
    }
    return [
      {
        title: "Archival Reading Overview",
        paragraphs: [
          `${book.title} (${book.year}) by ${book.author} is cataloged in our ${book.categoryLabel} wing under ${book.copyrightStatus} status.`,
          book.summary,
          book.historicalNote || "Verified public-domain edition. Reading online does not consume a physical library copy.",
          "To read the complete unabridged historical volume hosted by Project Gutenberg or the Internet Archive, use the Verified Archive Edition button below."
        ]
      },
      {
        title: "Study & Reading Guide",
        paragraphs: [
          "Use the Study Panel on the right to record personal reading notes, save bookmarks, or highlight key passages as you study this volume.",
          "Your reading progress and notes are saved locally in your browser so you can continue right where you left off from My Library or the Reading Room."
        ]
      }
    ];
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const shell = document.getElementById("reader-shell");
    if (!shell || !window.GCLStorage) return;

    const books = window.GCLStorage.getAllBooks();
    const publicBooks = books.filter((b) => b.readOnline);

    const params = new URLSearchParams(window.location.search);
    const savedLastId = localStorage.getItem(LAST_BOOK_KEY);
    let currentBookId = params.get("id") || savedLastId || "shivaji-01";
    let currentBook = window.GCLStorage.getBookById(currentBookId) || publicBooks[0];

    let prefs = window.GCLStorage.readJSON(PREFS_KEY, {
      theme: "dark",
      fontSize: 20,
      lineHeight: 1.85,
      mode: "page" // "page" or "scroll"
    });

    const bookSelect = document.getElementById("reader-book-select");
    const themeSelect = document.getElementById("reader-theme-select");
    const spacingSelect = document.getElementById("reader-spacing-select");
    const modeToggleBtn = document.getElementById("reader-mode-btn");
    const fontDecBtn = document.getElementById("font-dec-btn");
    const fontIncBtn = document.getElementById("font-inc-btn");
    const bookmarkBtn = document.getElementById("reader-bookmark-btn");
    const highlightBtn = document.getElementById("reader-highlight-btn");
    const fullscreenBtn = document.getElementById("reader-fullscreen-btn");
    const panelToggleBtn = document.getElementById("reader-panel-btn");
    const workspace = document.getElementById("reader-workspace");

    // Populate book switcher with public-domain books
    bookSelect.innerHTML = publicBooks
      .map((b) => `<option value="${escapeHTML(b.id)}">${escapeHTML(b.title)} — ${escapeHTML(b.author)}</option>`)
      .join("");

    let currentChapterIndex = 0;

    function applyPrefs() {
      shell.dataset.theme = prefs.theme;
      shell.style.setProperty("--reader-font-size", `${prefs.fontSize}px`);
      shell.style.setProperty("--reader-line-height", String(prefs.lineHeight));
      themeSelect.value = prefs.theme;
      spacingSelect.value = String(prefs.lineHeight);
      modeToggleBtn.textContent = prefs.mode === "page" ? "Mode: Page-Flip" : "Mode: Scroll All";
      window.GCLStorage.writeJSON(PREFS_KEY, prefs);
    }

    function saveProgress(bookId, chapterIdx, totalChapters) {
      const progressMap = window.GCLStorage.readJSON(PROGRESS_KEY, {});
      const percent = Math.round(((chapterIdx + 1) / Math.max(1, totalChapters)) * 100);
      progressMap[bookId] = {
        chapterIndex: chapterIdx,
        percent,
        updatedAt: new Date().toISOString().slice(0, 10)
      };
      window.GCLStorage.writeJSON(PROGRESS_KEY, progressMap);
      localStorage.setItem(LAST_BOOK_KEY, bookId);

      // Record in Reading History for My Library
      const history = window.GCLStorage.readJSON(window.GCLStorage.KEYS.history, []);
      const filtered = history.filter((h) => h.bookId !== bookId);
      filtered.unshift({ bookId, percent, lastRead: new Date().toISOString().slice(0, 10) });
      window.GCLStorage.writeJSON(window.GCLStorage.KEYS.history, filtered.slice(0, 25));

      const fill = document.getElementById("reader-progress-fill");
      const label = document.getElementById("reader-progress-label");
      if (fill) fill.style.width = `${percent}%`;
      if (label) label.textContent = `${percent}% read`;
    }

    function renderStudyPanel(chapters) {
      // Chapters list
      const chapterList = document.getElementById("reader-chapter-list");
      chapterList.innerHTML = chapters
        .map(
          (ch, idx) => `
          <li>
            <button type="button" class="chapter-item-btn ${idx === currentChapterIndex ? "active" : ""}" data-ch-idx="${idx}">
              ${idx + 1}. ${escapeHTML(ch.title)}
            </button>
          </li>`
        )
        .join("");

      // Bookmarks
      const allBookmarks = window.GCLStorage.readJSON(BOOKMARKS_KEY, {});
      const bookMarks = allBookmarks[currentBook.id] || [];
      const bmList = document.getElementById("reader-bookmarks-list");
      bmList.innerHTML = bookMarks.length
        ? bookMarks
            .map(
              (bm, i) => `
            <li class="study-card" style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
              <button type="button" class="chapter-item-btn" style="padding:0;" data-bm-jump="${bm.chapterIndex}">
                &#128278; ${escapeHTML(bm.label)}
              </button>
              <button type="button" class="reader-btn" data-bm-del="${i}" aria-label="Delete bookmark">&times;</button>
            </li>`
            )
            .join("")
        : `<li style="font-size:0.82rem; color:var(--reader-muted);">No bookmarks saved for this book yet.</li>`;

      // Notes & Highlights
      const allNotes = window.GCLStorage.readJSON(NOTES_KEY, {});
      const bookNotes = allNotes[currentBook.id] || [];
      const notesList = document.getElementById("reader-notes-list");
      notesList.innerHTML = bookNotes.length
        ? bookNotes
            .map(
              (n, i) => `
            <li class="study-card">
              <div style="font-size:0.72rem; color:var(--color-saffron); margin-bottom:0.25rem;">
                ${n.type === "highlight" ? "Highlight" : "Note"} • ${escapeHTML(n.date)}
              </div>
              <div style="margin-bottom:0.4rem;">${escapeHTML(n.text)}</div>
              <button type="button" class="reader-btn" data-note-del="${i}">Delete</button>
            </li>`
            )
            .join("")
        : `<li style="font-size:0.82rem; color:var(--reader-muted);">Add a personal note or select text and click Highlight.</li>`;
    }

    function renderBook(flipDirection = "") {
      const stage = document.getElementById("reader-stage");
      document.title = `${currentBook.title} — Online Reading Room`;

      // Strict copyright guard
      if (!currentBook.readOnline) {
        stage.innerHTML = `
          <div class="reader-book-header">
            <div class="reader-mini-cover ${escapeHTML(currentBook.theme)}">${escapeHTML(currentBook.categoryLabel)}</div>
            <div>
              <h1>${escapeHTML(currentBook.title)}</h1>
              <div class="reader-book-meta">${escapeHTML(currentBook.author)} • ${currentBook.year} • ${escapeHTML(currentBook.copyrightStatus)}</div>
            </div>
          </div>
          <div class="historical-note-box">
            <strong>Copyright Respect Notice:</strong> This modern work is protected by copyright, so full text is not hosted here.
            You may read our original summary below or open the legitimate external library reference link.
          </div>
          <p class="reader-prose" style="margin-top:1rem;">${escapeHTML(currentBook.summary)}</p>
          <div style="margin-top:1.5rem; display:flex; gap:0.75rem; flex-wrap:wrap;">
            <a href="${escapeHTML(currentBook.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-glow">Open Legitimate Reference</a>
            <a href="book-details.html?id=${encodeURIComponent(currentBook.id)}" class="btn">Back to Book Details</a>
          </div>
        `;
        return;
      }

      bookSelect.value = currentBook.id;
      const chapters = getChaptersForBook(currentBook);
      if (currentChapterIndex >= chapters.length) currentChapterIndex = 0;

      let bodyHTML = "";
      if (prefs.mode === "scroll") {
        bodyHTML = chapters
          .map(
            (ch) => `
            <article style="margin-bottom:2.25rem;">
              <h2 class="reader-chapter-title">${escapeHTML(ch.title)}</h2>
              <div class="reader-prose">
                ${ch.paragraphs.map((p) => `<p>${escapeHTML(p)}</p>`).join("")}
              </div>
            </article>`
          )
          .join("");
      } else {
        const ch = chapters[currentChapterIndex];
        const flipClass = flipDirection === "next" ? "flip-next" : flipDirection === "prev" ? "flip-prev" : "";
        bodyHTML = `
          <article class="reader-page-card ${flipClass}">
            <h2 class="reader-chapter-title">${escapeHTML(ch.title)}</h2>
            <div class="reader-prose">
              ${ch.paragraphs.map((p) => `<p>${escapeHTML(p)}</p>`).join("")}
            </div>
          </article>
          <div class="reader-pager">
            <button id="prev-ch-btn" class="reader-btn" type="button" ${currentChapterIndex === 0 ? "disabled" : ""}>&larr; Previous</button>
            <span style="font-size:0.85rem; color:var(--reader-muted);">Section ${currentChapterIndex + 1} of ${chapters.length}</span>
            <button id="next-ch-btn" class="reader-btn" type="button" ${currentChapterIndex >= chapters.length - 1 ? "disabled" : ""}>Next &rarr;</button>
          </div>
        `;
      }

      stage.innerHTML = `
        <div class="reader-book-header">
          <div class="reader-mini-cover ${escapeHTML(currentBook.theme)}">${escapeHTML(currentBook.categoryLabel)}</div>
          <div>
            <h1>${escapeHTML(currentBook.title)}</h1>
            <div class="reader-book-meta">
              ${escapeHTML(currentBook.author)} • ${currentBook.year} • ${escapeHTML(currentBook.copyrightStatus)}
              • <span id="reader-progress-label"></span>
            </div>
          </div>
        </div>
        ${bodyHTML}
        <div style="margin-top:1.75rem; display:flex; flex-wrap:wrap; gap:0.65rem;">
          <a href="${escapeHTML(currentBook.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="reader-btn" style="text-decoration:none;">
            Open Full Verified Archive Edition &rarr;
          </a>
          <a href="book-details.html?id=${encodeURIComponent(currentBook.id)}" class="reader-btn" style="text-decoration:none;">
            Book Details
          </a>
        </div>
      `;

      saveProgress(currentBook.id, currentChapterIndex, chapters.length);
      renderStudyPanel(chapters);

      const prevBtn = document.getElementById("prev-ch-btn");
      const nextBtn = document.getElementById("next-ch-btn");
      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          if (currentChapterIndex > 0) {
            currentChapterIndex -= 1;
            renderBook("prev");
          }
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          if (currentChapterIndex < chapters.length - 1) {
            currentChapterIndex += 1;
            renderBook("next");
          }
        });
      }
    }

    // Restore last chapter for the active book
    const progressMap = window.GCLStorage.readJSON(PROGRESS_KEY, {});
    if (progressMap[currentBook.id]) {
      currentChapterIndex = progressMap[currentBook.id].chapterIndex || 0;
    }

    // Toolbar Event Listeners
    bookSelect.addEventListener("change", () => {
      currentBook = window.GCLStorage.getBookById(bookSelect.value) || publicBooks[0];
      const saved = window.GCLStorage.readJSON(PROGRESS_KEY, {})[currentBook.id];
      currentChapterIndex = saved ? saved.chapterIndex : 0;
      renderBook();
    });

    themeSelect.addEventListener("change", () => {
      prefs.theme = themeSelect.value;
      applyPrefs();
    });

    spacingSelect.addEventListener("change", () => {
      prefs.lineHeight = parseFloat(spacingSelect.value);
      applyPrefs();
    });

    fontDecBtn.addEventListener("click", () => {
      prefs.fontSize = Math.max(15, prefs.fontSize - 2);
      applyPrefs();
    });

    fontIncBtn.addEventListener("click", () => {
      prefs.fontSize = Math.min(30, prefs.fontSize + 2);
      applyPrefs();
    });

    modeToggleBtn.addEventListener("click", () => {
      prefs.mode = prefs.mode === "page" ? "scroll" : "page";
      applyPrefs();
      renderBook();
    });

    panelToggleBtn.addEventListener("click", () => {
      const hidden = workspace.classList.toggle("panel-hidden");
      panelToggleBtn.setAttribute("aria-pressed", String(!hidden));
    });

    fullscreenBtn.addEventListener("click", () => {
      if (!document.fullscreenElement) {
        shell.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });

    bookmarkBtn.addEventListener("click", () => {
      const chapters = getChaptersForBook(currentBook);
      const all = window.GCLStorage.readJSON(BOOKMARKS_KEY, {});
      const list = all[currentBook.id] || [];
      const label = chapters[currentChapterIndex]?.title || `Section ${currentChapterIndex + 1}`;
      if (!list.some((b) => b.chapterIndex === currentChapterIndex)) {
        list.push({ chapterIndex: currentChapterIndex, label });
        all[currentBook.id] = list;
        window.GCLStorage.writeJSON(BOOKMARKS_KEY, all);
      }
      renderStudyPanel(chapters);
    });

    highlightBtn.addEventListener("click", () => {
      const selected = window.getSelection()?.toString().trim();
      if (!selected) {
        alert("Select a sentence or phrase in the reading area first, then click Highlight.");
        return;
      }
      const allNotes = window.GCLStorage.readJSON(NOTES_KEY, {});
      const list = allNotes[currentBook.id] || [];
      list.unshift({ type: "highlight", text: `“${selected}”`, date: new Date().toISOString().slice(0, 10) });
      allNotes[currentBook.id] = list;
      window.GCLStorage.writeJSON(NOTES_KEY, allNotes);
      renderStudyPanel(getChaptersForBook(currentBook));
    });

    // Notes Form
    document.getElementById("reader-note-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const textarea = document.getElementById("reader-note-input");
      const text = textarea.value.trim();
      if (!text) return;
      const allNotes = window.GCLStorage.readJSON(NOTES_KEY, {});
      const list = allNotes[currentBook.id] || [];
      list.unshift({ type: "note", text, date: new Date().toISOString().slice(0, 10) });
      allNotes[currentBook.id] = list;
      window.GCLStorage.writeJSON(NOTES_KEY, allNotes);
      textarea.value = "";
      renderStudyPanel(getChaptersForBook(currentBook));
    });

    // Study Panel Click Delegation (Jump chapters, delete bookmarks/notes)
    document.getElementById("reader-study-panel").addEventListener("click", (e) => {
      const chBtn = e.target.closest("[data-ch-idx]");
      if (chBtn) {
        currentChapterIndex = parseInt(chBtn.dataset.chIdx, 10);
        renderBook("next");
        return;
      }
      const bmJump = e.target.closest("[data-bm-jump]");
      if (bmJump) {
        currentChapterIndex = parseInt(bmJump.dataset.bmJump, 10);
        renderBook();
        return;
      }
      const bmDel = e.target.closest("[data-bm-del]");
      if (bmDel) {
        const all = window.GCLStorage.readJSON(BOOKMARKS_KEY, {});
        all[currentBook.id]?.splice(parseInt(bmDel.dataset.bmDel, 10), 1);
        window.GCLStorage.writeJSON(BOOKMARKS_KEY, all);
        renderStudyPanel(getChaptersForBook(currentBook));
        return;
      }
      const noteDel = e.target.closest("[data-note-del]");
      if (noteDel) {
        const all = window.GCLStorage.readJSON(NOTES_KEY, {});
        all[currentBook.id]?.splice(parseInt(noteDel.dataset.noteDel, 10), 1);
        window.GCLStorage.writeJSON(NOTES_KEY, all);
        renderStudyPanel(getChaptersForBook(currentBook));
      }
    });

    applyPrefs();
    renderBook();
  });
})();
