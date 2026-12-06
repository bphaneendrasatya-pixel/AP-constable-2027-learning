import express from 'express';
import db from '../db.js';
import { requireAuth } from '../auth.js';

const router = express.Router();

function safeJson(str, fallback) {
  try {
    return str ? JSON.parse(str) : fallback;
  } catch {
    return fallback;
  }
}

function recordMistake(userId, questionId, selectedAnswer, sourceContext) {
  db.prepare(`
    INSERT INTO user_mistakes (user_id, question_id, selected_answer, source_context, times_wrong, resolved, last_wrong_at)
    VALUES (?, ?, ?, ?, 1, 0, datetime('now'))
    ON CONFLICT(user_id, question_id) DO UPDATE SET
      selected_answer = excluded.selected_answer,
      source_context = excluded.source_context,
      times_wrong = user_mistakes.times_wrong + 1,
      resolved = 0,
      last_wrong_at = datetime('now')
  `).run(userId, questionId, selectedAnswer || '', sourceContext || 'Chapter Practice');
}

function resolveMistake(userId, questionId) {
  db.prepare('UPDATE user_mistakes SET resolved = 1 WHERE user_id = ? AND question_id = ?').run(userId, questionId);
}

// List all 12 digital books with user reading progress
router.get('/', requireAuth, (req, res) => {
  const books = db.prepare('SELECT * FROM books WHERE is_published = 1 ORDER BY display_order ASC, id ASC').all();
  const chapterStats = db.prepare(`
    SELECT book_id,
           COUNT(*) as total_chapters,
           SUM(CASE WHEN status = 'populated' THEN 1 ELSE 0 END) as populated_chapters
    FROM book_chapters
    GROUP BY book_id
  `).all();
  const statsMap = new Map(chapterStats.map((s) => [s.book_id, s]));

  const userProgress = db.prepare(`
    SELECT book_id,
           SUM(CASE WHEN is_completed = 1 THEN 1 ELSE 0 END) as completed_chapters,
           MAX(last_read_at) as last_read_at
    FROM user_reading_progress
    WHERE user_id = ?
    GROUP BY book_id
  `).all(req.user.id);
  const progMap = new Map(userProgress.map((p) => [p.book_id, p]));

  const lastChapters = db.prepare(`
    SELECT rp.book_id, rp.chapter_id, bc.chapter_number, bc.title as chapter_title, rp.scroll_position
    FROM user_reading_progress rp
    JOIN book_chapters bc ON rp.chapter_id = bc.id
    WHERE rp.user_id = ?
    ORDER BY rp.last_read_at DESC
  `).all(req.user.id);
  const lastChapMap = new Map();
  for (const row of lastChapters) {
    if (!lastChapMap.has(row.book_id)) lastChapMap.set(row.book_id, row);
  }

  res.json(
    books.map((b) => {
      const st = statsMap.get(b.id) || { total_chapters: 0, populated_chapters: 0 };
      const pr = progMap.get(b.id) || { completed_chapters: 0, last_read_at: null };
      const lastChap = lastChapMap.get(b.id) || null;
      const pct = st.total_chapters > 0 ? Math.round((pr.completed_chapters / st.total_chapters) * 100) : 0;
      return {
        ...b,
        total_chapters: st.total_chapters,
        populated_chapters: st.populated_chapters,
        completed_chapters: pr.completed_chapters,
        progress_percent: pct,
        last_read_chapter: lastChap
      };
    })
  );
});

// Search within a book or across all books
router.get('/search/query', requireAuth, (req, res) => {
  const { q = '', bookId } = req.query;
  const term = q.trim();
  if (!term) return res.json([]);

  const like = `%${term}%`;
  const params = [like, like, like, like, like];
  let bookFilter = '';
  if (bookId && bookId !== 'all') {
    bookFilter = 'AND bc.book_id = ?';
    params.push(Number(bookId));
  }

  const rows = db.prepare(`
    SELECT bc.id, bc.book_id, bc.chapter_number, bc.title, bc.subtitle, bc.overview, bc.status,
           b.slug as book_slug, b.title as book_title, b.subject
    FROM book_chapters bc
    JOIN books b ON bc.book_id = b.id
    WHERE (bc.title LIKE ? OR bc.overview LIKE ? OR bc.sections_json LIKE ? OR bc.revision_notes_json LIKE ? OR bc.formulas_json LIKE ?)
    ${bookFilter}
    ORDER BY b.display_order ASC, bc.chapter_number ASC
    LIMIT 40
  `).all(...params);

  res.json(rows);
});

// Get book metadata + Table of Contents
router.get('/:slugOrId', requireAuth, (req, res) => {
  const param = req.params.slugOrId;
  const book = /^\d+$/.test(param)
    ? db.prepare('SELECT * FROM books WHERE id = ?').get(Number(param))
    : db.prepare('SELECT * FROM books WHERE slug = ?').get(param);

  if (!book) return res.status(404).json({ error: 'Digital book not found.' });

  const chapters = db.prepare(`
    SELECT id, book_id, chapter_number, title, title_te, subtitle, estimated_minutes, status, overview, chapter_test_id, updated_at
    FROM book_chapters
    WHERE book_id = ?
    ORDER BY chapter_number ASC
  `).all(book.id);

  const progressRows = db.prepare(`
    SELECT chapter_id, is_completed, scroll_position, last_section_id, last_read_at
    FROM user_reading_progress
    WHERE user_id = ? AND book_id = ?
  `).all(req.user.id, book.id);
  const progMap = new Map(progressRows.map((p) => [p.chapter_id, p]));

  const qCounts = db.prepare(`
    SELECT chapter_id, COUNT(*) as count
    FROM questions
    WHERE chapter_id IS NOT NULL
    GROUP BY chapter_id
  `).all();
  const qCountMap = new Map(qCounts.map((c) => [c.chapter_id, c.count]));

  const enrichedChapters = chapters.map((ch) => {
    const p = progMap.get(ch.id);
    return {
      ...ch,
      is_completed: Boolean(p?.is_completed),
      scroll_position: p?.scroll_position || 0,
      last_section_id: p?.last_section_id || '',
      last_read_at: p?.last_read_at || null,
      question_count: qCountMap.get(ch.id) || 0
    };
  });

  const completedCount = enrichedChapters.filter((c) => c.is_completed).length;
  res.json({
    book,
    chapters: enrichedChapters,
    completed_count: completedCount,
    total_chapters: enrichedChapters.length
  });
});

// Full offline bundle download for a book
router.get('/:slugOrId/download', requireAuth, (req, res) => {
  const param = req.params.slugOrId;
  const book = /^\d+$/.test(param)
    ? db.prepare('SELECT * FROM books WHERE id = ?').get(Number(param))
    : db.prepare('SELECT * FROM books WHERE slug = ?').get(param);

  if (!book) return res.status(404).json({ error: 'Book not found.' });

  const chapters = db.prepare('SELECT * FROM book_chapters WHERE book_id = ? ORDER BY chapter_number ASC').all(book.id);
  const chapIds = chapters.map((c) => c.id);
  let questions = [];
  if (chapIds.length > 0) {
    questions = db.prepare(`SELECT * FROM questions WHERE chapter_id IN (${chapIds.map(() => '?').join(',')})`).all(...chapIds);
  } else {
    questions = db.prepare('SELECT * FROM questions WHERE subject = ? LIMIT 80').all(book.subject);
  }

  res.json({
    downloaded_at: new Date().toISOString(),
    book,
    chapters: chapters.map((ch) => ({
      ...ch,
      sections: safeJson(ch.sections_json, []),
      solved_examples: safeJson(ch.solved_examples_json, []),
      formulas: safeJson(ch.formulas_json, []),
      summary_points: safeJson(ch.summary_points_json, []),
      revision_notes: safeJson(ch.revision_notes_json, [])
    })),
    questions
  });
});

// Get single chapter full content + annotations + progress
router.get('/:slugOrId/chapters/:chapterNumOrId', requireAuth, (req, res) => {
  const param = req.params.slugOrId;
  const book = /^\d+$/.test(param)
    ? db.prepare('SELECT * FROM books WHERE id = ?').get(Number(param))
    : db.prepare('SELECT * FROM books WHERE slug = ?').get(param);
  if (!book) return res.status(404).json({ error: 'Book not found.' });

  const chapParam = Number(req.params.chapterNumOrId);
  let chapter = db.prepare('SELECT * FROM book_chapters WHERE book_id = ? AND chapter_number = ?').get(book.id, chapParam);
  if (!chapter) {
    chapter = db.prepare('SELECT * FROM book_chapters WHERE book_id = ? AND id = ?').get(book.id, chapParam);
  }
  if (!chapter) return res.status(404).json({ error: 'Chapter not found.' });

  const progress = db.prepare('SELECT * FROM user_reading_progress WHERE user_id = ? AND chapter_id = ?').get(req.user.id, chapter.id);
  const annotations = db.prepare('SELECT * FROM user_book_annotations WHERE user_id = ? AND chapter_id = ? ORDER BY id DESC').all(req.user.id, chapter.id);

  const prevChapter = db.prepare('SELECT id, chapter_number, title FROM book_chapters WHERE book_id = ? AND chapter_number < ? ORDER BY chapter_number DESC LIMIT 1').get(book.id, chapter.chapter_number);
  const nextChapter = db.prepare('SELECT id, chapter_number, title FROM book_chapters WHERE book_id = ? AND chapter_number > ? ORDER BY chapter_number ASC LIMIT 1').get(book.id, chapter.chapter_number);

  const chapterQuestionsCount = db.prepare('SELECT COUNT(*) as c FROM questions WHERE chapter_id = ?').get(chapter.id).c;
  const linkedTest = chapter.chapter_test_id
    ? db.prepare('SELECT id, title, total_questions, duration_minutes FROM tests WHERE id = ?').get(chapter.chapter_test_id)
    : db.prepare('SELECT id, title, total_questions, duration_minutes FROM tests WHERE chapter_id = ? LIMIT 1').get(chapter.id);

  res.json({
    book,
    chapter: {
      id: chapter.id,
      book_id: chapter.book_id,
      chapter_number: chapter.chapter_number,
      title: chapter.title,
      title_te: chapter.title_te,
      subtitle: chapter.subtitle,
      estimated_minutes: chapter.estimated_minutes,
      status: chapter.status,
      overview: chapter.overview,
      sections: safeJson(chapter.sections_json, []),
      solved_examples: safeJson(chapter.solved_examples_json, []),
      formulas: safeJson(chapter.formulas_json, []),
      summary_points: safeJson(chapter.summary_points_json, []),
      revision_notes: safeJson(chapter.revision_notes_json, []),
      chapter_test_id: chapter.chapter_test_id
    },
    progress: progress ? { ...progress, is_completed: Boolean(progress.is_completed) } : { is_completed: false, scroll_position: 0, last_section_id: '' },
    annotations,
    navigation: { prev: prevChapter || null, next: nextChapter || null },
    chapter_questions_count: chapterQuestionsCount,
    linked_test: linkedTest || null
  });
});

// Save reading position or mark chapter completed
router.post('/:bookId/chapters/:chapterId/progress', requireAuth, (req, res) => {
  const bookId = Number(req.params.bookId);
  const chapterId = Number(req.params.chapterId);
  const { is_completed, scroll_position, last_section_id } = req.body || {};

  const existing = db.prepare('SELECT * FROM user_reading_progress WHERE user_id = ? AND chapter_id = ?').get(req.user.id, chapterId);
  if (!existing) {
    db.prepare(`
      INSERT INTO user_reading_progress (user_id, book_id, chapter_id, is_completed, scroll_position, last_section_id, last_read_at)
      VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
    `).run(req.user.id, bookId, chapterId, is_completed ? 1 : 0, Number(scroll_position || 0), last_section_id || '');
  } else {
    db.prepare(`
      UPDATE user_reading_progress
      SET is_completed = COALESCE(?, is_completed),
          scroll_position = COALESCE(?, scroll_position),
          last_section_id = COALESCE(?, last_section_id),
          last_read_at = datetime('now')
      WHERE id = ?
    `).run(
      is_completed !== undefined ? (is_completed ? 1 : 0) : null,
      scroll_position !== undefined ? Number(scroll_position) : null,
      last_section_id !== undefined ? last_section_id : null,
      existing.id
    );
  }

  const updated = db.prepare('SELECT * FROM user_reading_progress WHERE user_id = ? AND chapter_id = ?').get(req.user.id, chapterId);
  res.json({ ...updated, is_completed: Boolean(updated.is_completed) });
});

// Create bookmark, highlight, or note in a chapter
router.post('/:bookId/chapters/:chapterId/annotations', requireAuth, (req, res) => {
  const bookId = Number(req.params.bookId);
  const chapterId = Number(req.params.chapterId);
  const { section_id = '', annotation_type = 'bookmark', excerpt = '', note_text = '', color = 'amber' } = req.body || {};

  if (!['bookmark', 'highlight', 'note'].includes(annotation_type)) {
    return res.status(400).json({ error: 'Invalid annotation_type.' });
  }

  const result = db.prepare(`
    INSERT INTO user_book_annotations (user_id, book_id, chapter_id, section_id, annotation_type, excerpt, note_text, color)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(req.user.id, bookId, chapterId, section_id, annotation_type, excerpt, note_text, color);

  const created = db.prepare('SELECT * FROM user_book_annotations WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(created);
});

router.delete('/annotations/:id', requireAuth, (req, res) => {
  db.prepare('DELETE FROM user_book_annotations WHERE id = ? AND user_id = ?').run(req.params.id, req.user.id);
  res.json({ ok: true });
});

// Paginated chapter question bank
router.get('/chapters/:chapterId/questions', requireAuth, (req, res) => {
  const chapterId = Number(req.params.chapterId);
  const { difficulty = 'all', category = 'all', limit = 15, offset = 0 } = req.query;

  const chapter = db.prepare('SELECT id, title, book_id FROM book_chapters WHERE id = ?').get(chapterId);
  if (!chapter) return res.status(404).json({ error: 'Chapter not found.' });
  const book = db.prepare('SELECT subject FROM books WHERE id = ?').get(chapter.book_id);

  const conditions = ['chapter_id = ?'];
  const params = [chapterId];

  if (difficulty && difficulty !== 'all') {
    conditions.push('difficulty = ?');
    params.push(difficulty);
  }
  if (category && category !== 'all') {
    if (category === 'Most Important') {
      conditions.push("(is_important = 1 OR question_category = 'Most Important')");
    } else if (category === 'Previous Year') {
      conditions.push("(is_verified_pyq = 1 OR question_category = 'Previous Year')");
    } else {
      conditions.push('question_category = ?');
      params.push(category);
    }
  }

  const where = `WHERE ${conditions.join(' AND ')}`;
  let total = db.prepare(`SELECT COUNT(*) as c FROM questions ${where}`).get(...params).c;
  let rows = db.prepare(`SELECT * FROM questions ${where} ORDER BY id ASC LIMIT ? OFFSET ?`).all(...params, Number(limit), Number(offset));

  // Fallback to matching subject if chapter has no direct chapter_id questions yet and no category filter narrows it
  if (total === 0 && book?.subject && difficulty === 'all' && category === 'all') {
    total = db.prepare('SELECT COUNT(*) as c FROM questions WHERE subject = ?').get(book.subject).c;
    rows = db.prepare('SELECT * FROM questions WHERE subject = ? ORDER BY id ASC LIMIT ? OFFSET ?').all(book.subject, Number(limit), Number(offset));
  }

  res.json({
    total,
    limit: Number(limit),
    offset: Number(offset),
    questions: rows.map((q) => ({ ...q, is_verified_pyq: Boolean(q.is_verified_pyq), is_important: Boolean(q.is_important) }))
  });
});

// Grade chapter practice & log mistakes
router.post('/chapters/:chapterId/quiz-submit', requireAuth, (req, res) => {
  const chapterId = Number(req.params.chapterId);
  const { answers = {} } = req.body || {};
  const qIds = Object.keys(answers).map(Number).filter(Boolean);
  if (qIds.length === 0) return res.status(400).json({ error: 'Please answer at least one question.' });

  const chapter = db.prepare('SELECT title FROM book_chapters WHERE id = ?').get(chapterId);
  const rows = db.prepare(`SELECT * FROM questions WHERE id IN (${qIds.map(() => '?').join(',')})`).all(...qIds);

  let correct = 0;
  const details = rows.map((q) => {
    const selected = answers[q.id];
    const isCorrect = selected === q.correct_answer;
    if (isCorrect) {
      correct++;
      resolveMistake(req.user.id, q.id);
    } else {
      recordMistake(req.user.id, q.id, selected, `Chapter: ${chapter?.title || chapterId}`);
    }
    return { ...q, selected_answer: selected, is_correct: isCorrect };
  });

  const accuracy = rows.length > 0 ? Math.round((correct / rows.length) * 100) : 0;
  const needsRevision = accuracy < 60;
  const encouragement =
    accuracy >= 85
      ? 'Excellent! You mastered this chapter practice!'
      : accuracy >= 60
      ? 'Good effort! Review the highlighted explanations and try the Chapter Test.'
      : 'No problem at all! Let us revise the simple examples first and try again — every step makes you stronger.';

  res.json({
    total: rows.length,
    correct,
    accuracy,
    needs_revision: needsRevision,
    encouragement,
    details
  });
});

export default router;
