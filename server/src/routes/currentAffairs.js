import express from 'express';
import db from '../db.js';
import { requireAuth } from '../auth.js';

const router = express.Router();

router.get('/', requireAuth, (req, res) => {
  const { category, monthly, search } = req.query;
  const conditions = [];
  const params = [];

  if (category && category !== 'all') {
    conditions.push('category = ?');
    params.push(category);
  }
  if (monthly === 'true') {
    conditions.push('is_monthly_digest = 1');
  }
  if (search && search.trim()) {
    conditions.push('(title LIKE ? OR summary LIKE ?)');
    const q = `%${search.trim()}%`;
    params.push(q, q);
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const items = db.prepare(`SELECT * FROM current_affairs ${where} ORDER BY published_date DESC, id DESC`).all(...params);
  res.json(items.map((item) => ({
    ...item,
    key_points: JSON.parse(item.key_points || '[]'),
    is_monthly_digest: Boolean(item.is_monthly_digest)
  })));
});

router.get('/quizzes', requireAuth, (req, res) => {
  const quizzes = db.prepare('SELECT * FROM current_affairs_quizzes ORDER BY quiz_date DESC, id DESC').all();
  res.json(quizzes.map((qz) => ({
    ...qz,
    question_ids: JSON.parse(qz.question_ids || '[]')
  })));
});

router.get('/quizzes/:id', requireAuth, (req, res) => {
  const quiz = db.prepare('SELECT * FROM current_affairs_quizzes WHERE id = ?').get(req.params.id);
  if (!quiz) return res.status(404).json({ error: 'Quiz not found.' });
  const qIds = JSON.parse(quiz.question_ids || '[]');
  const questions = qIds.length > 0
    ? db.prepare(`SELECT id, subject, topic, difficulty, question_text, option_a, option_b, option_c, option_d, question_source FROM questions WHERE id IN (${qIds.map(() => '?').join(',')})`).all(...qIds)
    : [];
  res.json({ quiz, questions });
});

router.post('/quizzes/:id/submit', requireAuth, (req, res) => {
  const quiz = db.prepare('SELECT * FROM current_affairs_quizzes WHERE id = ?').get(req.params.id);
  if (!quiz) return res.status(404).json({ error: 'Quiz not found.' });

  const { answers = {} } = req.body || {};
  const qIds = JSON.parse(quiz.question_ids || '[]');
  const rows = qIds.length > 0
    ? db.prepare(`SELECT * FROM questions WHERE id IN (${qIds.map(() => '?').join(',')})`).all(...qIds)
    : [];

  let correct = 0;
  const details = rows.map((q) => {
    const selected = answers[q.id] || null;
    const isCorrect = selected === q.correct_answer;
    if (isCorrect) correct += 1;
    return {
      ...q,
      selected_answer: selected,
      is_correct: isCorrect
    };
  });

  res.json({
    total: rows.length,
    correct,
    accuracy: rows.length > 0 ? Number(((correct / rows.length) * 100).toFixed(1)) : 0,
    details
  });
});

export default router;
