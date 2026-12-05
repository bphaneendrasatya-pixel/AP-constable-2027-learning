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

export default router;
