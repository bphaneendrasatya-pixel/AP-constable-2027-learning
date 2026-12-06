import express from 'express';
import db from '../db.js';
import { requireAuth } from '../auth.js';

const router = express.Router();

router.get('/', requireAuth, (req, res) => {
  const rows = db.prepare(`
    SELECT b.id as bookmark_id, b.personal_note, b.created_at as bookmarked_at, q.*
    FROM bookmarks b
    JOIN questions q ON b.question_id = q.id
    WHERE b.user_id = ?
    ORDER BY b.id DESC
  `).all(req.user.id);
  res.json(rows.map((r) => ({ ...r, is_verified_pyq: Boolean(r.is_verified_pyq) })));
});

router.post('/', requireAuth, (req, res) => {
  const { questionId, personalNote = '' } = req.body || {};
  if (!questionId) return res.status(400).json({ error: 'questionId is required.' });

  const existing = db.prepare('SELECT id FROM bookmarks WHERE user_id = ? AND question_id = ?').get(req.user.id, questionId);
  if (existing) {
    db.prepare('DELETE FROM bookmarks WHERE id = ?').run(existing.id);
    return res.json({ bookmarked: false });
  }

  db.prepare('INSERT INTO bookmarks (user_id, question_id, personal_note) VALUES (?, ?, ?)').run(req.user.id, questionId, personalNote);
  res.status(201).json({ bookmarked: true });
});

router.put('/:questionId/note', requireAuth, (req, res) => {
  const { personalNote = '' } = req.body || {};
  const existing = db.prepare('SELECT id FROM bookmarks WHERE user_id = ? AND question_id = ?').get(req.user.id, req.params.questionId);
  if (!existing) {
    db.prepare('INSERT INTO bookmarks (user_id, question_id, personal_note) VALUES (?, ?, ?)').run(req.user.id, req.params.questionId, personalNote);
  } else {
    db.prepare('UPDATE bookmarks SET personal_note = ? WHERE id = ?').run(personalNote, existing.id);
  }
  res.json({ ok: true, personalNote });
});

router.delete('/:questionId', requireAuth, (req, res) => {
  db.prepare('DELETE FROM bookmarks WHERE user_id = ? AND question_id = ?').run(req.user.id, req.params.questionId);
  res.json({ ok: true });
});

// Custom Revision Lists
router.get('/revision-lists', requireAuth, (req, res) => {
  const lists = db.prepare('SELECT * FROM revision_lists WHERE user_id = ? ORDER BY id DESC').all(req.user.id);
  res.json(lists.map((l) => ({ ...l, question_ids: JSON.parse(l.question_ids || '[]') })));
});

router.post('/revision-lists', requireAuth, (req, res) => {
  const { name, description = '', questionIds = [] } = req.body || {};
  if (!name || !name.trim()) return res.status(400).json({ error: 'Revision list name is required.' });
  const result = db.prepare('INSERT INTO revision_lists (user_id, name, description, question_ids) VALUES (?, ?, ?, ?)')
    .run(req.user.id, name.trim(), description, JSON.stringify(questionIds));
  const row = db.prepare('SELECT * FROM revision_lists WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json({ ...row, question_ids: JSON.parse(row.question_ids || '[]') });
});

router.patch('/revision-lists/:id', requireAuth, (req, res) => {
  const list = db.prepare('SELECT * FROM revision_lists WHERE id = ? AND user_id = ?').get(req.params.id, req.user.id);
  if (!list) return res.status(404).json({ error: 'Revision list not found.' });

  let qIds = JSON.parse(list.question_ids || '[]');
  const { addQuestionId, removeQuestionId, name, description } = req.body || {};
  if (addQuestionId && !qIds.includes(Number(addQuestionId))) {
    qIds.push(Number(addQuestionId));
  }
  if (removeQuestionId) {
    qIds = qIds.filter((id) => id !== Number(removeQuestionId));
  }

  db.prepare('UPDATE revision_lists SET name = COALESCE(?, name), description = COALESCE(?, description), question_ids = ? WHERE id = ?')
    .run(name || null, description !== undefined ? description : null, JSON.stringify(qIds), list.id);

  const updated = db.prepare('SELECT * FROM revision_lists WHERE id = ?').get(list.id);
  res.json({ ...updated, question_ids: JSON.parse(updated.question_ids || '[]') });
});

router.delete('/revision-lists/:id', requireAuth, (req, res) => {
  db.prepare('DELETE FROM revision_lists WHERE id = ? AND user_id = ?').run(req.params.id, req.user.id);
  res.json({ ok: true });
});

// Incorrect questions across all submitted attempts
router.get('/incorrect-questions', requireAuth, (req, res) => {
  const attempts = db.prepare("SELECT id, test_id, responses, question_order FROM attempts WHERE user_id = ? AND status = 'submitted' ORDER BY id DESC").all(req.user.id);
  const wrongQMap = new Map();

  const allQIds = new Set();
  for (const a of attempts) {
    const resp = JSON.parse(a.responses || '{}');
    for (const [qid, r] of Object.entries(resp)) {
      if (r?.selected) allQIds.add(Number(qid));
    }
  }

  if (allQIds.size === 0) return res.json([]);
  const idList = [...allQIds];
  const qRows = db.prepare(`SELECT * FROM questions WHERE id IN (${idList.map(() => '?').join(',')})`).all(...idList);
  const qLookup = new Map(qRows.map((q) => [q.id, q]));

  for (const a of attempts) {
    const resp = JSON.parse(a.responses || '{}');
    for (const [qidStr, r] of Object.entries(resp)) {
      const qid = Number(qidStr);
      const q = qLookup.get(qid);
      if (q && r?.selected && r.selected !== q.correct_answer && !wrongQMap.has(qid)) {
        wrongQMap.set(qid, { ...q, last_wrong_answer: r.selected, is_verified_pyq: Boolean(q.is_verified_pyq) });
      }
    }
  }

  res.json([...wrongQMap.values()]);
});

// Launch an instant revision/re-attempt quiz from custom questionIds
router.post('/practice-quiz', requireAuth, (req, res) => {
  const { title = 'Personal Revision Practice', questionIds = [] } = req.body || {};
  const uniqueIds = [...new Set(questionIds.map(Number).filter(Boolean))];
  if (uniqueIds.length === 0) {
    return res.status(400).json({ error: 'No questions selected for practice.' });
  }

  const testResult = db.prepare(`
    INSERT INTO tests (
      title, category, sub_category, subject, difficulty, description,
      total_questions, total_marks, duration_minutes, negative_marking, is_published, source_label, question_ids
    ) VALUES (?, 'practice', 'Personal Revision', 'Mixed', 'Medium', ?, ?, ?, ?, 0.0, 0, 'Personal Revision Set', ?)
  `).run(
    title,
    'Custom revision quiz generated from your bookmarked or previously incorrect questions.',
    uniqueIds.length,
    uniqueIds.length,
    Math.max(10, Math.ceil(uniqueIds.length * 1.2)),
    JSON.stringify(uniqueIds)
  );

  const testId = testResult.lastInsertRowid;
  const initialResponses = {};
  for (const qid of uniqueIds) {
    initialResponses[qid] = { selected: null, status: 'not_visited', time_spent: 0 };
  }
  initialResponses[uniqueIds[0]].status = 'not_answered';

  const attemptResult = db.prepare(`
    INSERT INTO attempts (user_id, test_id, mode, status, started_at, responses, question_order, max_marks)
    VALUES (?, ?, 'exam', 'in_progress', datetime('now'), ?, ?, ?)
  `).run(req.user.id, testId, JSON.stringify(initialResponses), JSON.stringify(uniqueIds), uniqueIds.length);

  res.status(201).json({ attemptId: attemptResult.lastInsertRowid, testId });
});

// Complete Personal Revision Hub (Bookmarks, Mistakes, Important Qs, Formula Book, Notes, Completed Chapters, Weak Topics, Auto-Recommendations)
router.get('/revision-hub', requireAuth, (req, res) => {
  const userId = req.user.id;

  const bookmarkedQuestions = db.prepare(`
    SELECT b.id as bookmark_id, b.personal_note, b.created_at as bookmarked_at, q.*
    FROM bookmarks b
    JOIN questions q ON b.question_id = q.id
    WHERE b.user_id = ?
    ORDER BY b.id DESC
  `).all(userId);

  const bookAnnotations = db.prepare(`
    SELECT a.*, b.title as book_title, b.slug as book_slug, bc.chapter_number, bc.title as chapter_title
    FROM user_book_annotations a
    JOIN books b ON a.book_id = b.id
    JOIN book_chapters bc ON a.chapter_id = bc.id
    WHERE a.user_id = ?
    ORDER BY a.id DESC
  `).all(userId);

  const chapterMistakes = db.prepare(`
    SELECT m.selected_answer as last_wrong_answer, m.source_context, m.times_wrong, m.last_wrong_at, q.*
    FROM user_mistakes m
    JOIN questions q ON m.question_id = q.id
    WHERE m.user_id = ? AND m.resolved = 0
    ORDER BY m.last_wrong_at DESC
  `).all(userId);

  const importantQuestions = db.prepare(`
    SELECT * FROM questions WHERE is_important = 1 ORDER BY id DESC LIMIT 60
  `).all();

  const completedChapters = db.prepare(`
    SELECT rp.*, b.title as book_title, b.slug as book_slug, b.subject, bc.chapter_number, bc.title as chapter_title, bc.revision_notes_json
    FROM user_reading_progress rp
    JOIN books b ON rp.book_id = b.id
    JOIN book_chapters bc ON rp.chapter_id = bc.id
    WHERE rp.user_id = ? AND rp.is_completed = 1
    ORDER BY rp.last_read_at DESC
  `).all(userId).map((r) => ({
    ...r,
    revision_notes: JSON.parse(r.revision_notes_json || '[]')
  }));

  // Chapter formulas across all populated chapters
  const chapterFormulasRaw = db.prepare(`
    SELECT bc.id as chapter_id, bc.chapter_number, bc.title as chapter_title, bc.formulas_json, b.subject, b.title as book_title, b.slug as book_slug
    FROM book_chapters bc
    JOIN books b ON bc.book_id = b.id
    WHERE bc.formulas_json != '[]' AND bc.formulas_json != ''
    ORDER BY b.display_order ASC, bc.chapter_number ASC
  `).all();

  const bookFormulas = [];
  for (const ch of chapterFormulasRaw) {
    try {
      const list = JSON.parse(ch.formulas_json || '[]');
      for (const f of list) {
        bookFormulas.push({
          ...f,
          subject: ch.subject,
          book_title: ch.book_title,
          book_slug: ch.book_slug,
          chapter_number: ch.chapter_number,
          chapter_title: ch.chapter_title
        });
      }
    } catch {}
  }

  const personalFormulas = db.prepare('SELECT * FROM user_formulas WHERE user_id = ? ORDER BY id DESC').all(userId);

  // Weak topics & auto-recommended revision from attempts & user_mistakes
  const weakSubjectCounts = {};
  for (const m of chapterMistakes) {
    weakSubjectCounts[m.subject] = (weakSubjectCounts[m.subject] || 0) + m.times_wrong;
  }

  const submittedAttempts = db.prepare("SELECT subject_breakdown FROM attempts WHERE user_id = ? AND status = 'submitted'").all(userId);
  const subjTotals = {};
  for (const a of submittedAttempts) {
    try {
      const sb = JSON.parse(a.subject_breakdown || '{}');
      for (const [subj, st] of Object.entries(sb)) {
        if (!subjTotals[subj]) subjTotals[subj] = { correct: 0, attempted: 0 };
        subjTotals[subj].correct += st.correct || 0;
        subjTotals[subj].attempted += (st.correct || 0) + (st.incorrect || 0);
      }
    } catch {}
  }

  const weakTopics = [];
  for (const [subj, st] of Object.entries(subjTotals)) {
    if (st.attempted > 0) {
      const acc = Math.round((st.correct / st.attempted) * 100);
      if (acc < 65) {
        weakTopics.push({ subject: subj, accuracy: acc, attempted: st.attempted, source: 'Mock Tests' });
      }
    }
  }
  for (const [subj, count] of Object.entries(weakSubjectCounts)) {
    if (!weakTopics.find((w) => w.subject === subj)) {
      weakTopics.push({ subject: subj, accuracy: Math.max(20, 70 - count * 10), attempted: count, source: 'Practice Mistakes' });
    }
  }

  // Recommend chapters & books matching weak topics
  const recommendations = [];
  for (const wt of weakTopics.slice(0, 4)) {
    const matchingBook = db.prepare('SELECT id, slug, title FROM books WHERE subject = ? LIMIT 1').get(wt.subject)
      || db.prepare("SELECT id, slug, title FROM books WHERE title LIKE ? LIMIT 1").get(`%${wt.subject.split(' ')[0]}%`);
    recommendations.push({
      subject: wt.subject,
      reason: `Accuracy is ${wt.accuracy}% — review fundamentals and solved examples`,
      action_label: matchingBook ? `Read ${matchingBook.title}` : 'Practice Basic Questions',
      link: matchingBook ? `/books/${matchingBook.slug}` : '/maths-from-zero'
    });
  }
  if (recommendations.length === 0) {
    recommendations.push({
      subject: 'Arithmetic Basics & Revision',
      reason: 'Daily consistency keeps your speed sharp for 31 Jan 2027',
      action_label: 'Continue Maths From Zero',
      link: '/maths-from-zero'
    });
  }

  res.json({
    question_bookmarks: bookmarkedQuestions,
    book_annotations: bookAnnotations,
    chapter_mistakes: chapterMistakes,
    important_questions: importantQuestions,
    completed_chapters: completedChapters,
    book_formulas: bookFormulas,
    personal_formulas: personalFormulas,
    weak_topics: weakTopics,
    recommendations
  });
});

router.post('/formulas', requireAuth, (req, res) => {
  const { subject = 'Mathematics', title, formula_text, notes = '' } = req.body || {};
  if (!title || !formula_text) return res.status(400).json({ error: 'Title and formula text are required.' });
  const result = db.prepare('INSERT INTO user_formulas (user_id, subject, title, formula_text, notes) VALUES (?, ?, ?, ?, ?)')
    .run(req.user.id, subject, title, formula_text, notes);
  const created = db.prepare('SELECT * FROM user_formulas WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(created);
});

router.delete('/formulas/:id', requireAuth, (req, res) => {
  db.prepare('DELETE FROM user_formulas WHERE id = ? AND user_id = ?').run(req.params.id, req.user.id);
  res.json({ ok: true });
});

export default router;
