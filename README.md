# The Grand Cinematic 3D Library

**Created & Designed by Adesh Gadekar**

A cinematic, 18-page digital library and library-management web platform built strictly with **HTML5, CSS3 (CSS 3D Transforms), Vanilla JavaScript (ES6+), and relational SQL architecture**—zero external frameworks.

## Key Features
- **Pure CSS 3D Experience:** Layered parallax arches, golden shimmer typography, 3D bookshelves, pointer-tracked 3D book tilt, cover-opening animations, and GPU-accelerated floating dust particles.
- **70 Verified Books Across 7 Wings:** Psychology, Money & Finance, Education, Lifestyle, Chhatrapati Shivaji Maharaj, Maratha Empire, and History of India—with transparent copyright labels and historical perspective notes.
- **Distraction-Free Online Reading Room:** Dark Walnut, Sepia Parchment, and Warm Light themes; Page-Flip and Scroll modes; font size & line-spacing controls; bookmarks, highlights, notes, fullscreen, and *Continue Reading* sync.
- **Trilingual Interface:** Instant switching between **English**, **हिन्दी**, and **मराठी** with `Noto Serif Devanagari`.
- **Library Management Demo (`localStorage`):** 14-day loans, 3-book limit, ₹2/day automatic overdue fine calculation, chronological (FIFO) reservation queue, Member Dashboard, and full Admin Dashboard (Book/Member CRUD, Issue/Return, KPI stats).
- **Relational SQL Blueprint (`database/`):** Normalized `schema.sql` and `sample-data.sql` ready for PostgreSQL/MySQL backend integration.
- **Accessibility & Performance:** Built-in **Reduce Motion** and **Low Graphics Mode** toggles, keyboard navigation, and responsive desktop-to-mobile layouts.

## Important Static Hosting Note
When hosted on **GitHub Pages**, all 18 pages, search/filters, Reading Room, trilingual UI, and the Member/Admin Library Management demo run locally in the browser via `localStorage`. Real multi-user authentication and live SQL database execution require a future backend server using `database/schema.sql`.
