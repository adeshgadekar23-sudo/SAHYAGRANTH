/* ==========================================================================
   SAHYAGRANTH — ONLINE READING ROOM ENGINE (12 MULTI-CHAPTER CLASSICS +
   ORIGINAL COPYRIGHT-SAFE STUDY GUIDES + KEYBOARD PAGE TURNING)
   ========================================================================== */

(function initReadingRoom() {
  "use strict";

  const PREFS_KEY = "gcl_reader_prefs_v1";
  const PROGRESS_KEY = "gcl_reader_progress_v1";
  const BOOKMARKS_KEY = "gcl_reader_bookmarks_v1";
  const NOTES_KEY = "gcl_reader_notes_v1";
  const LAST_BOOK_KEY = "gcl_last_read_book_v1";

  /* 12 Flagship Public-Domain Multi-Chapter Reading Editions */
  const PUBLIC_DOMAIN_TEXTS = {
    "shivaji-01": [
      {
        title: "Chapter I — The Land and People of Maharashtra",
        paragraphs: [
          "The rugged Sahyadri mountain range rises steeply from the Konkan coast and breaks the western Deccan into deep valleys, natural hill-fortresses, and narrow passes. Across centuries, this geography forged resilience, simplicity, and civic solidarity among the people of Maharashtra.",
          "Jadunath Sarkar notes in his archival study that hill forts—Torna, Rajgad, Raigad, Pratapgad, and Sinhagad—formed the strategic backbone of Swarajya. Unlike open plains where armies relied on vast slow camps, the Sahyadri terrain rewarded agility, discipline, and local intelligence.",
          "When studying 17th-century events, historians cross-examine Marathi letters, Persian court chronicles, and European factory records from Surat and Rajapur to separate verifiable dates from later folklore."
        ]
      },
      {
        title: "Chapter II — Early Mentorship and Swarajya",
        paragraphs: [
          "Born at Shivneri Fort in 1630, Chhatrapati Shivaji Maharaj grew up in Pune under the close guidance of Rajmata Jijabai and administrator Dadoji Konddeo. He mastered horsemanship, martial discipline, revenue accounting, and classical Indian epics.",
          "Rallying the Mavale youth of the western valleys, he repaired neglected hill forts and instituted a balanced three-officer command—the Havaldar, Sabnis, and Karkhanis—so no single officer could monopolize a fortress.",
          "Fair land assessment, protection of cultivators, and strict military conduct distinguished Swarajya as an enduring civic institution."
        ]
      },
      {
        title: "Chapter III — Ashta Pradhan Mandal and Naval Sovereignty",
        paragraphs: [
          "At his coronation at Raigad Fort in June 1674, Chhatrapati Shivaji Maharaj formalized the Ashta Pradhan Mandal—eight salaried ministers responsible for civil administration, finance, diplomacy, justice, and defense.",
          "Recognizing that sovereignty on the western coast demanded sea power, he built coastal fortresses such as Sindhudurg and Vijaydurg and launched an indigenous naval fleet to safeguard Konkan ports and maritime trade."
        ]
      }
    ],
    "shivaji-07": [
      {
        title: "Part I — Duties of a Sovereign and Welfare of Subjects",
        paragraphs: [
          "Composed in 1715 by Ramachandra Pant Amatya—a senior minister who served directly under Chhatrapati Shivaji Maharaj—the Ajnapatra codifies the practical statecraft that built and preserved Swarajya.",
          "The treatise emphasizes that the state exists for the security and prosperity of its people. Rulers must appoint officials strictly on merit, inspect revenue records personally, and protect farmers and merchants from arbitrary exactions."
        ]
      },
      {
        title: "Part II — Forts as the Essence of the Kingdom",
        paragraphs: [
          "Forts are declared the very essence of the realm: if the forts stand secure, the kingdom can weather any storm. The Ajnapatra details water cistern maintenance, granary reserves, secret escape routes, and forest preservation on fort slopes.",
          "Equally remarkable is its dedicated chapter on the Navy: 'He who possesses a navy commands the sea.' Timber conservation for shipbuilding, fair wages for sailors, and clear rules of maritime engagement are laid down with crisp administrative precision."
        ]
      }
    ],
    "maratha-02": [
      {
        title: "Chapter I — The Institutional Roots of Maratha Power",
        paragraphs: [
          "Justice Mahadev Govind Ranade wrote Rise of the Maratha Power (1900) to challenge colonial narratives that portrayed Maratha expansion as accidental upheaval. Instead, Ranade demonstrated that it was a deep social, cultural, and administrative awakening.",
          "Long before political unification, the Bhakti saints of Maharashtra—Dnyaneshwar, Namdev, Eknath, Tukaram, and Ramdas—elevated the Marathi language, softened social barriers, and fostered a shared ethical consciousness across rural and urban communities."
        ]
      },
      {
        title: "Chapter II — Civil Governance and Village Autonomy",
        paragraphs: [
          "Ranade highlights how village panchayats, transparent revenue records, and salaried central ministers created durable governance that survived decades of warfare.",
          "By combining disciplined local administration with confederate diplomacy, Maratha institutions shaped the political map of 18th-century India."
        ]
      }
    ],
    "india-04": [
      {
        title: "Part I — The Economic Question in Colonial India",
        paragraphs: [
          "In Poverty and Un-British Rule in India (1901), Dadabhai Naoroji assembled decades of official British statistical tables to examine why a resource-rich subcontinent suffered recurring famines and deep rural poverty.",
          "Naoroji formulated the famous Drain of Wealth thesis, documenting how unrequited transfers of tax revenue, administrative pensions, and trade surpluses flowed continuously from India to Britain without equivalent domestic capital return."
        ]
      },
      {
        title: "Part II — Accountability and Constitutional Reform",
        paragraphs: [
          "Rather than relying on rhetoric, Naoroji grounded his argument in verifiable public budgets, per-capita income calculations, and parliamentary inquiries—laying the intellectual foundation for India's modern economic nationalism."
        ]
      }
    ],
    "money-01": [
      {
        title: "Rule I — Don't Mistake Your Vocation",
        paragraphs: [
          "The safest plan, and the one most sure of success for the young man starting in life, is to select the vocation which is most congenial to his tastes. Unless a man enters upon the vocation intended for him by nature, and best suited to his peculiar genius, he cannot succeed.",
          "P.T. Barnum reminds readers that genuine interest fuels the patience required to master a craft, whereas chasing money in an unsuitable field leads to burnout and mediocrity."
        ]
      },
      {
        title: "Rule II — Avoid Debt and Persevere",
        paragraphs: [
          "Young men starting in life should avoid running into debt. There is scarcely anything that drags a person down like debt. Money is in some respects like fire: it is a very excellent servant but a terrible master.",
          "Combine integrity, careful bookkeeping, and relentless consistency—never letting a temporary setback break your discipline."
        ]
      }
    ],
    "money-03": [
      {
        title: "Book I, Chapter I — Of the Division of Labour",
        paragraphs: [
          "The greatest improvement in the productive powers of labour, and the greater part of the skill, dexterity, and judgment with which it is anywhere directed, or applied, seem to have been the effects of the division of labour.",
          "Adam Smith illustrates this with the famous pin-making workshop: when one worker performs every task alone, output is tiny; when specialized artisans coordinate each step, daily production multiplies dramatically."
        ]
      },
      {
        title: "Book I, Chapter II — Exchange and Specialization",
        paragraphs: [
          "Specialization arises naturally from humanity's capacity to trade and cooperate. Because individuals can exchange surplus skill for goods made by others, every community benefits from encouraging talent, fair markets, and reliable institutions."
        ]
      }
    ],
    "money-04": [
      {
        title: "Poor Richard's Maxims on Industry and Frugality",
        paragraphs: [
          "Early to bed, and early to rise, makes a man healthy, wealthy, and wise. Sloth makes all things difficult, but industry all easy; and he that riseth late must trot all day, and shall scarce overtake his business at night.",
          "Beware of little expenses; a small leak will sink a great ship. An investment in knowledge pays the best interest. Combine steady diligence with thoughtful frugality, and independence follows naturally."
        ]
      }
    ],
    "edu-01": [
      {
        title: "Chapter I — Education as a Necessity of Life",
        paragraphs: [
          "John Dewey begins Democracy and Education (1916) by framing learning not merely as memorizing textbooks for exams, but as the living process through which a society renews its knowledge, curiosity, and shared values.",
          "True education engages students actively with real problems—connecting laboratory experiments, craft, reading, and civic dialogue so understanding becomes lived capability."
        ]
      },
      {
        title: "Chapter II — Learning Through Inquiry",
        paragraphs: [
          "A democratic society depends on citizens who can evaluate evidence, question assumptions respectfully, and collaborate across differences. Schools succeed best when they cultivate reflective thinking rather than passive compliance."
        ]
      }
    ],
    "life-01": [
      {
        title: "Chapter I — Thought and Character",
        paragraphs: [
          "The aphorism, 'As a man thinketh in his heart so is he,' embraces the whole of a person's being. Every act springs from the hidden seeds of thought, and character is the complete sum of repeated thoughts and choices.",
          "In the armory of thought we forge either the habits that weaken us or the tools with which we build strength, clarity, and peace."
        ]
      },
      {
        title: "Chapter II — Thought and Purpose",
        paragraphs: [
          "Until thought is linked with purpose there is no intelligent accomplishment. Conceive a clear, worthy purpose, make it the centralizing point of your daily effort, and let each obstacle sharpen your discipline."
        ]
      }
    ],
    "life-03": [
      {
        title: "Chapter II — Where I Lived, and What I Lived For",
        paragraphs: [
          "I went to the woods because I wished to live deliberately, to front only the essential facts of life, and see if I could not learn what it had to teach, and not, when I came to die, discover that I had not lived.",
          "Simplicity, simplicity, simplicity! Henry David Thoreau urges readers to strip away noisy distractions, keep their accounts honest, and wake up fully to the present morning."
        ]
      }
    ],
    "life-04": [
      {
        title: "Book II — Morning Reflections on Duty",
        paragraphs: [
          "Begin the morning by reminding yourself that you will meet interference, ingratitude, and impatience—yet none of these can harm your inner integrity unless you surrender your own judgment.",
          "Perform every action carefully and justly, free from complaint or vanity, as though your focus right now truly mattered."
        ]
      },
      {
        title: "Book IV — The Inner Citadel",
        paragraphs: [
          "People seek retreats in the mountains or by the sea, yet nowhere can a person retire with greater quiet and freedom from trouble than into their own well-ordered mind. Renew yourself there briefly and return ready for your work."
        ]
      }
    ],
    "psych-01": [
      {
        title: "Chapter IV — Habit",
        paragraphs: [
          "Habit is the enormous fly-wheel of society, its most precious conservative agent. William James advises launching every new habit with as strong and decided an initiative as possible, and never allowing an exception until the new routine is firmly rooted.",
          "Seize the very first opportunity to act on every resolution you form; character is built through small, daily acts of follow-through."
        ]
      },
      {
        title: "Chapter XI — Attention",
        paragraphs: [
          "Everyone knows what attention is: it is taking possession by the mind, in clear and vivid form, of one object or train of thought out of several possible ones. Voluntarily bringing back a wandering attention, over and over again, is the very root of judgment and will."
        ]
      }
    ]
  };

  /* 100% Legal Original Study Guides for Copyrighted Modern Reference Books */
  const COPYRIGHTED_STUDY_GUIDES = {
    "shivaji-09": {
      focus: "Archival Biography Grounded Strictly in Contemporary 17th-Century Documents",
      themes: [
        "Methodological rigor: relies on contemporary Marathi, Persian, English, Dutch, and Portuguese primary records rather than later legends.",
        "Detailed reconstruction of administrative appointments, fort logistics, and diplomatic treaties with Bijapur and the Mughals.",
        "Clarifies chronology of key milestones from Pune's early administration to the 1674 Raigad coronation."
      ]
    },
    "shivaji-10": {
      focus: "Concise Overview of Chhatrapati Shivaji Maharaj's Leadership & Governance",
      themes: [
        "Accessible introduction to Shivaji Maharaj's military mobility, intelligence network, and ethical governance.",
        "Highlights cultural patronage, linguistic renewal (Rajyavyavaharakosha), and religious tolerance in state administration.",
        "Published by National Book Trust as a crisp reference for students and general readers."
      ]
    },
    "maratha-08": {
      focus: "Maritime Architecture, Shipbuilding & Coastal Defense",
      themes: [
        "Documents Maratha ship classes (Gurabs, Galbats, Pals) engineered specifically for shallow Konkan creeks and coastal maneuvering.",
        "Analyzes Admiral Kanhoji Angre's naval strategy and the sea fort network spanning Vijaydurg, Sindhudurg, and Kolaba.",
        "Examines merchant shipping and maritime trade regulations along India's western coast."
      ]
    },
    "maratha-09": {
      focus: "Modern Institutional History of the Maratha State (1600–1818)",
      themes: [
        "Traces how the Marathas transitioned from a regional Sahyadri polity into an 18th-century pan-Indian fiscal-military network.",
        "Explores revenue collection, banking houses (sahukars), and administrative decentralization across confederacy centers.",
        "Places the Maratha Empire within wider South Asian and global early-modern state formation."
      ]
    },
    "maratha-10": {
      focus: "Cavalry Mobility & Strategic Expansion Under Peshwa Bajirao I",
      themes: [
        "Examines Peshwa Bajirao I's rapid cavalry logistics and decisive campaigns across Malwa, Bundelkhand, and Gujarat.",
        "Discusses the political shift of administrative gravity toward Pune and the rise of Shinde, Holkar, and Gaekwad leadership."
      ]
    },
    "maratha-12": {
      focus: "Administrative & Military Recovery After 1761",
      themes: [
        "Studies how Peshwa Madhavrao I restored fiscal stability, judicial order, and northern prestige within a decade after Panipat.",
        "Evaluates internal diplomacy in Pune alongside southern campaigns against Mysore and the Nizam."
      ]
    },
    "india-05": {
      focus: "Civilizational Reflections Written at Ahmednagar Fort (1942–1946)",
      themes: [
        "Traces cultural continuity across the Indus Valley, Vedic philosophy, classical empires, and medieval synthesis.",
        "Analyzes the economic and psychological impact of British colonialism and the vision of a modern constitutional republic."
      ]
    },
    "india-06": {
      focus: "Comprehensive Survey of Pre-Medieval Indian Civilization",
      themes: [
        "Covers Harappan urban planning, Mauryan & Gupta statecraft, classical Sanskrit/Tamil literature, mathematics, and architecture.",
        "Widely used by university students for its balanced synthesis of archaeology, epigraphy, and cultural history."
      ]
    }
  };

  function getChaptersForBook(book) {
    if (PUBLIC_DOMAIN_TEXTS[book.id]) return PUBLIC_DOMAIN_TEXTS[book.id];
    return [
      {
        title: "Verified Public-Domain Reading Brief",
        paragraphs: [
          `${book.title} (${book.year}) by ${book.author} is cataloged in SAHYAGRANTH's ${book.categoryLabel} wing under ${book.copyrightStatus} status.`,
          book.summary,
          book.historicalNote || "Verified public-domain edition. Reading online never consumes a physical library copy.",
          "Click 'Open Full Verified Archive Edition' below to read the complete, unabridged free text hosted by Project Gutenberg or the Internet Archive."
        ]
      }
    ];
  }

  function estimateReadMins(chapters) {
    const words = chapters.reduce(
      (sum, ch) => sum + ch.paragraphs.join(" ").split(/\s+/).length,
      0
    );
    return Math.max(1, Math.round(words / 180));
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
      mode: "page"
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

    // Put the 12 multi-chapter books at the top of the switcher
    const sortedForSelect = [...books].sort((a, b) => {
      const aRich = PUBLIC_DOMAIN_TEXTS[a.id] ? 1 : 0;
      const bRich = PUBLIC_DOMAIN_TEXTS[b.id] ? 1 : 0;
      return bRich - aRich || a.title.localeCompare(b.title);
    });

    bookSelect.innerHTML = sortedForSelect
      .map((b) => {
        const tag = PUBLIC_DOMAIN_TEXTS[b.id] ? "★ " : b.readOnline ? "" : "[Study Guide] ";
        return `<option value="${escapeHTML(b.id)}">${tag}${escapeHTML(b.title)} — ${escapeHTML(b.author)}</option>`;
      })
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
        : `<li style="font-size:0.84rem; color:var(--reader-muted);">No bookmarks saved yet.</li>`;

      const allNotes = window.GCLStorage.readJSON(NOTES_KEY, {});
      const bookNotes = allNotes[currentBook.id] || [];
      const notesList = document.getElementById("reader-notes-list");
      notesList.innerHTML = bookNotes.length
        ? bookNotes
            .map(
              (n, i) => `
            <li class="study-card">
              <div style="font-size:0.74rem; color:var(--reader-accent); font-weight:600; margin-bottom:0.25rem;">
                ${n.type === "highlight" ? "Highlight" : "Note"} • ${escapeHTML(n.date)}
              </div>
              <div style="margin-bottom:0.45rem;">${escapeHTML(n.text)}</div>
              <button type="button" class="reader-btn" data-note-del="${i}">Delete</button>
            </li>`
            )
            .join("")
        : `<li style="font-size:0.84rem; color:var(--reader-muted);">Select text and click Highlight, or save a study note above.</li>`;
    }

    function renderBook(flipDirection = "") {
      const stage = document.getElementById("reader-stage");
      document.title = `${currentBook.title} — SAHYAGRANTH Reading Room`;
      bookSelect.value = currentBook.id;

      // Copyrighted modern book -> Render 100% Legal Original Study Guide
      if (!currentBook.readOnline) {
        const guide = COPYRIGHTED_STUDY_GUIDES[currentBook.id] || {
          focus: "Original Research Overview & Bibliographic Study Guide",
          themes: [
            currentBook.summary,
            "Use the official reference link below to locate a licensed library or bookstore edition."
          ]
        };

        stage.innerHTML = `
          <div class="reader-book-header">
            <div class="reader-mini-cover ${escapeHTML(currentBook.theme)}">${escapeHTML(currentBook.categoryLabel)}</div>
            <div>
              <h1>${escapeHTML(currentBook.title)}</h1>
              <div class="reader-book-meta">
                <span>${escapeHTML(currentBook.author)}</span> • <span>${currentBook.year}</span>
                • <span class="badge badge-ref">Original Study Guide (Copyright-Safe)</span>
              </div>
            </div>
          </div>

          <p class="reader-prose">${escapeHTML(currentBook.summary)}</p>

          <div class="study-guide-box">
            <h3>Original Study Guide: ${escapeHTML(guide.focus)}</h3>
            <ul class="study-guide-list">
              ${guide.themes.map((t) => `<li>${escapeHTML(t)}</li>`).join("")}
            </ul>
            <p style="font-size:0.82rem; margin-top:0.9rem; color:var(--reader-muted);">
              <strong>Copyright Notice:</strong> Full text of this modern publication is protected by copyright and is not hosted on SAHYAGRANTH. This study guide is independently written for educational orientation.
            </p>
          </div>

          <div style="margin-top:1.5rem; display:flex; gap:0.75rem; flex-wrap:wrap;">
            <a href="${escapeHTML(currentBook.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-glow">Open Official Library Reference &rarr;</a>
            <a href="book-details.html?id=${encodeURIComponent(currentBook.id)}" class="btn">Back to Book Details</a>
          </div>
        `;
        saveProgress(currentBook.id, 0, 1);
        renderStudyPanel([{ title: "Original Study Guide" }]);
        return;
      }

      const chapters = getChaptersForBook(currentBook);
      const mins = estimateReadMins(chapters);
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
            <span style="font-size:0.85rem; color:var(--reader-muted);">Chapter ${currentChapterIndex + 1} of ${chapters.length} (Use &larr; / &rarr; keys)</span>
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
              <span>${escapeHTML(currentBook.author)}</span> • <span>${currentBook.year}</span>
              • <span>~${mins} min read</span>
              • <span id="reader-progress-label"></span>
            </div>
          </div>
        </div>
        ${bodyHTML}
        <div style="margin-top:1.75rem; display:flex; flex-wrap:wrap; gap:0.65rem;">
          <a href="${escapeHTML(currentBook.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-glow btn-sm" style="flex:0 1 auto;">
            Open Full Verified Archive Edition &rarr;
          </a>
          <a href="book-details.html?id=${encodeURIComponent(currentBook.id)}" class="btn btn-sm" style="flex:0 1 auto;">
            Book Details
          </a>
        </div>
      `;

      saveProgress(currentBook.id, currentChapterIndex, chapters.length);
      renderStudyPanel(chapters);

      const prevBtn = document.getElementById("prev-ch-btn");
      const nextBtn = document.getElementById("next-ch-btn");
      if (prevBtn) prevBtn.addEventListener("click", () => turnPage(-1));
      if (nextBtn) nextBtn.addEventListener("click", () => turnPage(1));
    }

    function turnPage(delta) {
      if (!currentBook.readOnline || prefs.mode !== "page") return;
      const chapters = getChaptersForBook(currentBook);
      const nextIdx = currentChapterIndex + delta;
      if (nextIdx >= 0 && nextIdx < chapters.length) {
        currentChapterIndex = nextIdx;
        renderBook(delta > 0 ? "next" : "prev");
      }
    }

    // Keyboard Left/Right Arrow Page Turning
    document.addEventListener("keydown", (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      if (e.key === "ArrowRight") turnPage(1);
      if (e.key === "ArrowLeft") turnPage(-1);
    });

    const progressMap = window.GCLStorage.readJSON(PROGRESS_KEY, {});
    if (progressMap[currentBook.id]) {
      currentChapterIndex = progressMap[currentBook.id].chapterIndex || 0;
    }

    bookSelect.addEventListener("change", () => {
      currentBook = window.GCLStorage.getBookById(bookSelect.value) || publicBooks[0];
      const saved = window.GCLStorage.readJSON(PROGRESS_KEY, {})[currentBook.id];
      currentChapterIndex = saved ? saved.chapterIndex : 0;
      renderBook();
    });

    themeSelect.addEventListener("change", () => { prefs.theme = themeSelect.value; applyPrefs(); });
    spacingSelect.addEventListener("change", () => { prefs.lineHeight = parseFloat(spacingSelect.value); applyPrefs(); });
    fontDecBtn.addEventListener("click", () => { prefs.fontSize = Math.max(15, prefs.fontSize - 2); applyPrefs(); });
    fontIncBtn.addEventListener("click", () => { prefs.fontSize = Math.min(30, prefs.fontSize + 2); applyPrefs(); });
    modeToggleBtn.addEventListener("click", () => { prefs.mode = prefs.mode === "page" ? "scroll" : "page"; applyPrefs(); renderBook(); });
    panelToggleBtn.addEventListener("click", () => {
      const hidden = workspace.classList.toggle("panel-hidden");
      panelToggleBtn.setAttribute("aria-pressed", String(!hidden));
    });
    fullscreenBtn.addEventListener("click", () => {
      if (!document.fullscreenElement) shell.requestFullscreen?.().catch(() => {});
      else document.exitFullscreen?.().catch(() => {});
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
        alert("Select a sentence in the reading area first, then click Highlight.");
        return;
      }
      const allNotes = window.GCLStorage.readJSON(NOTES_KEY, {});
      const list = allNotes[currentBook.id] || [];
      list.unshift({ type: "highlight", text: `“${selected}”`, date: new Date().toISOString().slice(0, 10) });
      allNotes[currentBook.id] = list;
      window.GCLStorage.writeJSON(NOTES_KEY, allNotes);
      renderStudyPanel(getChaptersForBook(currentBook));
    });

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

    document.getElementById("reader-study-panel").addEventListener("click", (e) => {
      const chBtn = e.target.closest("[data-ch-idx]");
      if (chBtn) { currentChapterIndex = parseInt(chBtn.dataset.chIdx, 10); renderBook("next"); return; }
      const bmJump = e.target.closest("[data-bm-jump]");
      if (bmJump) { currentChapterIndex = parseInt(bmJump.dataset.bmJump, 10); renderBook(); return; }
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
