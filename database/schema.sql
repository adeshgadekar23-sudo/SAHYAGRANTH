-- ============================================================================
-- THE GRAND CINEMATIC 3D LIBRARY — RELATIONAL SQL SCHEMA (PHASE 6)
-- Created & Designed by Adesh Gadekar
-- Compatible with PostgreSQL / MySQL 8+ / SQLite 3 (for future backend server)
-- NOTE: Static GitHub Pages uses localStorage; this schema prepares your DB.
-- ============================================================================

CREATE TABLE books (
  book_id          VARCHAR(40)  PRIMARY KEY,
  title            VARCHAR(255) NOT NULL,
  author           VARCHAR(200) NOT NULL,
  publication_year INT          NOT NULL,
  category         VARCHAR(60)  NOT NULL,
  language         VARCHAR(40)  NOT NULL DEFAULT 'English',
  summary          TEXT         NOT NULL,
  cover_path       VARCHAR(255),
  source_url       VARCHAR(500),
  copyright_status VARCHAR(80)  NOT NULL,
  read_online      BOOLEAN      NOT NULL DEFAULT FALSE,
  total_copies     INT          NOT NULL CHECK (total_copies >= 0),
  available_copies INT          NOT NULL CHECK (available_copies >= 0 AND available_copies <= total_copies)
);

CREATE TABLE members (
  member_id  VARCHAR(40)  PRIMARY KEY,
  full_name  VARCHAR(150) NOT NULL,
  email      VARCHAR(180) NOT NULL UNIQUE,
  role       VARCHAR(20)  NOT NULL DEFAULT 'member' CHECK (role IN ('member', 'admin')),
  join_date  DATE         NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE loans (
  loan_id     VARCHAR(40) PRIMARY KEY,
  book_id     VARCHAR(40) NOT NULL REFERENCES books(book_id) ON DELETE RESTRICT,
  member_id   VARCHAR(40) NOT NULL REFERENCES members(member_id) ON DELETE CASCADE,
  issue_date  DATE        NOT NULL DEFAULT CURRENT_DATE,
  due_date    DATE        NOT NULL,
  return_date DATE,
  fine_inr    DECIMAL(8,2) NOT NULL DEFAULT 0.00 CHECK (fine_inr >= 0)
);

CREATE TABLE reservations (
  reservation_id   VARCHAR(40) PRIMARY KEY,
  book_id          VARCHAR(40) NOT NULL REFERENCES books(book_id) ON DELETE CASCADE,
  member_id        VARCHAR(40) NOT NULL REFERENCES members(member_id) ON DELETE CASCADE,
  reservation_date TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP,
  status           VARCHAR(20) NOT NULL DEFAULT 'Waiting' CHECK (status IN ('Waiting', 'Fulfilled', 'Cancelled'))
);

CREATE INDEX idx_books_category ON books(category);
CREATE INDEX idx_loans_member_active ON loans(member_id, return_date);
CREATE INDEX idx_reservations_fifo ON reservations(book_id, status, reservation_date);
