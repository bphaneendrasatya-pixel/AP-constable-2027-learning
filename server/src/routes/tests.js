import express from 'express';
import db from '../db.js';
import { requireAuth } from '../auth.js';

const router = express.Router();

router.get('/config', (req, res) => {
  const cfg = db.prepare('SELECT * FROM exam_config WHERE id = 1').get();
  if (!cfg) return res.status(404).json({ error: 'Exam config not found' });
  res.json({
    ...cfg,
    ranking_enabled: Boolean(cfg.ranking_enabled),
    subject_distribution: JSON.parse(cfg.subject_distribution || '{}'),
    qualifying_cutoffs: JSON.parse(cfg.qualifying_cutoffs || '{}')
  });
});

router.get('/subjects', (req, res) => {
  const rows = db.prepare('SELECT * FROM subjects ORDER BY id ASC').all();
  res.json(rows.map((r) => ({ ...r, topics: JSON.parse(r.topics || '[]') })));
});

router.get('/', requireAuth, (req, res) => {
  const { category, subject, difficulty, search, test_format, includeUnpublished } = req.query;
  const conditions = [];
  const params = [];

  if (!(includeUnpublished === 'true' && req.user.role === 'admin')) {
    conditions.push('(is_published = 1 OR scheduled_at IS NOT NULL)');
  }
  if (category && category !== 'all') {
    conditions.push('category = ?');
    params.push(category);
  }
  if (test_format && test_format !== 'all') {
    conditions.push('test_format = ?');
    params.push(test_format);
  }
  if (subject && subject !== 'all') {
    conditions.push('subject = ?');
    params.push(subject);
  }
  if (difficulty && difficulty !== 'all') {
    conditions.push('difficulty = ?');
    params.push(difficulty);
  }
  if (search && search.trim()) {
    conditions.push('(title LIKE ? OR subject LIKE ? OR description LIKE ?)');
    const q = `%${search.trim()}%`;
    params.push(q, q, q);
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const tests = db.prepare(`
    SELECT id, title, title_te, category, sub_category, subject, difficulty, description,
           total_questions, total_marks, duration_minutes, negative_marking,
           is_published, scheduled_at, paper_year, source_label, test_format, chapter_id, created_at
    FROM tests
    ${where}
    ORDER BY
      CASE category
        WHEN 'daily_100' THEN 1
        WHEN 'full_mock' THEN 2
        WHEN 'subject_wise' THEN 3
        WHEN 'practice' THEN 4
        WHEN 'previous_paper' THEN 5
        ELSE 6
      END,
      id ASC
  `).all(...params);

  // Attach user's latest attempt status per test
  const userAttempts = db.prepare(`
    SELECT test_id, id as attempt_id, status, total_marks_scored, max_marks, accuracy_percent, submitted_at
    FROM attempts
    WHERE user_id = ?
    ORDER BY id DESC
  `).all(req.user.id);

  const attemptMap = new Map();
  for (const a of userAttempts) {
    if (!attemptMap.has(a.test_id)) {
      attemptMap.set(a.test_id, a);
    }
  }

  const enriched = tests.map((t) => ({
    ...t,
    is_published: Boolean(t.is_published),
    user_attempt: attemptMap.get(t.id) || null
  }));

  res.json(enriched);
});

router.get('/:id', requireAuth, (req, res) => {
  const test = db.prepare(`
    SELECT id, title, title_te, category, sub_category, subject, difficulty, description,
           total_questions, total_marks, duration_minutes, negative_marking,
           is_published, scheduled_at, paper_year, source_label, created_at
    FROM tests WHERE id = ?
  `).get(req.params.id);
  if (!test) return res.status(404).json({ error: 'Test not found.' });
  res.json({ ...test, is_published: Boolean(test.is_published) });
});

router.post('/:id/start', requireAuth, (req, res) => {
  const { mode = 'exam', forceNew = false } = req.body || {};
  const test = db.prepare('SELECT * FROM tests WHERE id = ?').get(req.params.id);
  if (!test) return res.status(404).json({ error: 'Test not found.' });
  if (!test.is_published && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'This test is scheduled and not yet published.' });
  }

  // Check if an active in-progress attempt already exists for resumption
  if (!forceNew) {
    const active = db.prepare(`
      SELECT * FROM attempts
      WHERE user_id = ? AND test_id = ? AND status = 'in_progress'
      ORDER BY id DESC LIMIT 1
    `).get(req.user.id, test.id);

    if (active) {
      return res.json({ attemptId: active.id, resumed: true });
    }
  }

  const qIds = JSON.parse(test.question_ids || '[]');
  if (qIds.length === 0) {
    return res.status(400).json({ error: 'This test has no questions assigned yet.' });
  }

  const initialResponses = {};
  for (const qid of qIds) {
    initialResponses[qid] = { selected: null, status: 'not_visited', time_spent: 0 };
  }
  // Mark first question as visited/not_answered
  if (qIds.length > 0) {
    initialResponses[qIds[0]].status = 'not_answered';
  }

  const result = db.prepare(`
    INSERT INTO attempts (user_id, test_id, mode, status, started_at, responses, question_order, max_marks)
    VALUES (?, ?, ?, 'in_progress', datetime('now'), ?, ?, ?)
  `).run(req.user.id, test.id, mode === 'practice' ? 'practice' : 'exam', JSON.stringify(initialResponses), JSON.stringify(qIds), test.total_marks);

  res.status(201).json({ attemptId: result.lastInsertRowid, resumed: false });
});

export default router;
