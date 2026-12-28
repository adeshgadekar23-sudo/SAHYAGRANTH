-- ============================================================================
-- THE GRAND CINEMATIC 3D LIBRARY — SAMPLE DATA & OPERATIONAL SQL QUERIES
-- ============================================================================

INSERT INTO books (book_id, title, author, publication_year, category, language, summary, source_url, copyright_status, read_online, total_copies, available_copies)
VALUES
  ('shivaji-01', 'Shivaji and His Times', 'Jadunath Sarkar', 1919, 'shivaji', 'English', 'Archival biography of Chhatrapati Shivaji Maharaj.', 'https://archive.org/search?query=Shivaji+and+His+Times', 'Public Domain', TRUE, 6, 5),
  ('maratha-02', 'Rise of the Maratha Power', 'Mahadev Govind Ranade', 1900, 'maratha-empire', 'English', 'Foundational Indian study of Maratha institutions.', 'https://archive.org/search?query=Rise+of+the+Maratha+Power', 'Public Domain', TRUE, 5, 5),
  ('psych-01',   'The Principles of Psychology', 'William James', 1890, 'psychology', 'English', 'Classic treatise on habit, attention, and mind.', 'https://www.gutenberg.org/ebooks/57628', 'Public Domain', TRUE, 5, 5),
  ('money-03',   'The Wealth of Nations', 'Adam Smith', 1776, 'money', 'English', 'Foundational work of classical economics.', 'https://www.gutenberg.org/ebooks/3300', 'Public Domain', TRUE, 6, 6);

INSERT INTO members (member_id, full_name, email, role, join_date)
VALUES
  ('MEM-DEMO-01', 'Adesh Gadekar', 'adesh@grandlibrary.demo', 'member', '2026-01-10'),
  ('ADM-DEMO-01', 'Head Librarian', 'admin@grandlibrary.demo', 'admin', '2026-01-01');

INSERT INTO loans (loan_id, book_id, member_id, issue_date, due_date, return_date, fine_inr)
VALUES
  ('LN-10001', 'shivaji-01', 'MEM-DEMO-01', '2026-12-01', '2026-12-15', NULL, 0.00);

-- QUERY 1: Check active loan count for a member (Enforce Max 3 Books Rule)
SELECT member_id, COUNT(*) AS active_loans
FROM loans
WHERE member_id = 'MEM-DEMO-01' AND return_date IS NULL
GROUP BY member_id;

-- QUERY 2: List overdue loans & calculate ₹2/day fine dynamically (PostgreSQL syntax)
SELECT l.loan_id, m.full_name, b.title, l.due_date,
       GREATEST(0, (CURRENT_DATE - l.due_date)) * 2 AS calculated_fine_inr
FROM loans l
JOIN members m ON l.member_id = m.member_id
JOIN books b   ON l.book_id = b.book_id
WHERE l.return_date IS NULL AND l.due_date < CURRENT_DATE;

-- QUERY 3: Chronological (FIFO) reservation queue for a specific book
SELECT r.reservation_id, m.full_name, r.reservation_date, r.status
FROM reservations r
JOIN members m ON r.member_id = m.member_id
WHERE r.book_id = 'shivaji-01' AND r.status = 'Waiting'
ORDER BY r.reservation_date ASC;

-- QUERY 4: Library inventory summary by category
SELECT category, COUNT(*) AS titles, SUM(total_copies) AS total_copies, SUM(available_copies) AS available_copies
FROM books
GROUP BY category
ORDER BY titles DESC;
