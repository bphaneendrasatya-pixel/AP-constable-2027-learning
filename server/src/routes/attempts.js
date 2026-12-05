import express from 'express';
import db from '../db.js';
import { requireAuth } from '../auth.js';

const router = express.Router();

function sanitizeQuestionForExam(q) {
  return {
    id: q.id,
    subject: q.subject,
    topic: q.topic,
    difficulty: q.difficulty,
    question_text: q.question_text,
    question_text_te: q.question_text_te,
    option_a: q.option_a,
    option_b: q.option_b,
    option_c: q.option_c,
    option_d: q.option_d,
    option_a_te: q.option_a_te,
    option_b_te: q.option_b_te,
    option_c_te: q.option_c_te,
    option_d_te: q.option_d_te,
    question_source: q.question_source,
    is_verified_pyq: Boolean(q.is_verified_pyq),
    paper_year: q.paper_year
  };
}

function evaluateAttempt(attempt, test, clientTimeTakenSeconds) {
  const qIds = JSON.parse(attempt.question_order || test.question_ids || '[]');
  const responses = JSON.parse(attempt.responses || '{}');
  if (qIds.length === 0) {
    return {
      total_marks_scored: 0,
      max_marks: 0,
      correct_count: 0,
      incorrect_count: 0,
      unattempted_count: 0,
      accuracy_percent: 0,
      subject_breakdown: {}
    };
  }

  const placeholders = qIds.map(() => '?').join(',');
  const qRows = db.prepare(`SELECT id, subject, correct_answer FROM questions WHERE id IN (${placeholders})`).all(...qIds);
  const qMap = new Map(qRows.map((q) => [q.id, q]));

  const marksPerQuestion = test.total_questions > 0 ? (test.total_marks / test.total_questions) : 1;
  const negMark = Number(test.negative_marking || 0);

  let correct = 0;
  let incorrect = 0;
  let unattempted = 0;
  let totalScore = 0;
  const subjectBreakdown = {};

  for (const qid of qIds) {
    const q = qMap.get(qid);
    if (!q) continue;
    if (!subjectBreakdown[q.subject]) {
      subjectBreakdown[q.subject] = { total: 0, correct: 0, incorrect: 0, unattempted: 0, marks: 0, max_marks: 0, accuracy: 0 };
    }
    subjectBreakdown[q.subject].total += 1;
    subjectBreakdown[q.subject].max_marks += marksPerQuestion;

    const resp = responses[qid];
    const selected = resp?.selected || null;

    if (!selected) {
      unattempted += 1;
      subjectBreakdown[q.subject].unattempted += 1;
    } else if (selected === q.correct_answer) {
      correct += 1;
      totalScore += marksPerQuestion;
      subjectBreakdown[q.subject].correct += 1;
      subjectBreakdown[q.subject].marks += marksPerQuestion;
    } else {
      incorrect += 1;
      totalScore -= negMark;
      subjectBreakdown[q.subject].incorrect += 1;
      subjectBreakdown[q.subject].marks -= negMark;
    }
  }

  for (const subj of Object.keys(subjectBreakdown)) {
    const s = subjectBreakdown[subj];
    const att = s.correct + s.incorrect;
    s.accuracy = att > 0 ? Number(((s.correct / att) * 100).toFixed(1)) : 0;
    s.marks = Number(s.marks.toFixed(2));
    s.max_marks = Number(s.max_marks.toFixed(2));
  }

  const attemptedCount = correct + incorrect;
  const accuracy = attemptedCount > 0 ? Number(((correct / attemptedCount) * 100).toFixed(1)) : 0;
  const maxSeconds = test.duration_minutes * 60;
  const startedMs = new Date(attempt.started_at + 'Z').getTime();
  const elapsedServer = Number.isFinite(startedMs) ? Math.max(1, Math.round((Date.now() - startedMs) / 1000)) : 60;
  const finalTimeTaken = Math.min(maxSeconds, clientTimeTakenSeconds || elapsedServer);

  return {
    total_marks_scored: Number(totalScore.toFixed(2)),
    max_marks: Number(test.total_marks),
    correct_count: correct,
    incorrect_count: incorrect,
    unattempted_count: unattempted,
    accuracy_percent: accuracy,
    time_taken_seconds: finalTimeTaken,
    subject_breakdown: subjectBreakdown
  };
}

router.get('/active', requireAuth, (req, res) => {
  const rows = db.prepare(`
    SELECT a.id, a.test_id, a.mode, a.started_at, t.title, t.duration_minutes, t.total_questions
    FROM attempts a
    JOIN tests t ON a.test_id = t.id
    WHERE a.user_id = ? AND a.status = 'in_progress'
    ORDER BY a.id DESC
  `).all(req.user.id);
  res.json(rows);
});

router.get('/:attemptId', requireAuth, (req, res) => {
  const attempt = db.prepare('SELECT * FROM attempts WHERE id = ? AND user_id = ?').get(req.params.attemptId, req.user.id);
  if (!attempt) return res.status(404).json({ error: 'Attempt not found.' });

  const test = db.prepare('SELECT * FROM tests WHERE id = ?').get(attempt.test_id);
  if (!test) return res.status(404).json({ error: 'Associated test not found.' });

  const qIds = JSON.parse(attempt.question_order || test.question_ids || '[]');
  const placeholders = qIds.map(() => '?').join(',');
  const qRows = qIds.length > 0
    ? db.prepare(`SELECT * FROM questions WHERE id IN (${placeholders})`).all(...qIds)
    : [];
  const qMap = new Map(qRows.map((q) => [q.id, q]));

  // Bookmarked status for user
  const bRows = db.prepare('SELECT question_id FROM bookmarks WHERE user_id = ?').all(req.user.id);
  const bookmarkSet = new Set(bRows.map((b) => b.question_id));

  // IMPORTANT: Never expose correct_answer or explanations during active exam mode!
  const hideAnswers = attempt.status === 'in_progress' && attempt.mode === 'exam';
  const orderedQuestions = qIds
    .map((id) => qMap.get(id))
    .filter(Boolean)
    .map((q) => ({
      ...(hideAnswers ? sanitizeQuestionForExam(q) : { ...q, is_verified_pyq: Boolean(q.is_verified_pyq) }),
      is_bookmarked: bookmarkSet.has(q.id)
    }));

  const startedMs = new Date(attempt.started_at + 'Z').getTime();
  const elapsedSeconds = Number.isFinite(startedMs) ? Math.max(0, Math.floor((Date.now() - startedMs) / 1000)) : 0;
  const totalAllowedSeconds = test.duration_minutes * 60;
  const remainingSeconds = Math.max(0, totalAllowedSeconds - elapsedSeconds);

  res.json({
    attempt: {
      id: attempt.id,
      test_id: attempt.test_id,
      mode: attempt.mode,
      status: attempt.status,
      started_at: attempt.started_at,
      submitted_at: attempt.submitted_at,
      responses: JSON.parse(attempt.responses || '{}'),
      remaining_seconds: remainingSeconds
    },
    test: {
      id: test.id,
      title: test.title,
      title_te: test.title_te,
      category: test.category,
      subject: test.subject,
      total_questions: test.total_questions,
      total_marks: test.total_marks,
      duration_minutes: test.duration_minutes,
      negative_marking: test.negative_marking,
      source_label: test.source_label
    },
    questions: orderedQuestions
  });
});

router.patch('/:attemptId/answer', requireAuth, (req, res) => {
  const attempt = db.prepare('SELECT * FROM attempts WHERE id = ? AND user_id = ?').get(req.params.attemptId, req.user.id);
  if (!attempt) return res.status(404).json({ error: 'Attempt not found.' });
  if (attempt.status !== 'in_progress') {
    return res.status(400).json({ error: 'Attempt is already submitted.' });
  }

  const { questionId, selected, status, timeSpent } = req.body || {};
  const responses = JSON.parse(attempt.responses || '{}');
  if (questionId !== undefined) {
    const prev = responses[questionId] || { selected: null, status: 'not_visited', time_spent: 0 };
    responses[questionId] = {
      selected: selected !== undefined ? selected : prev.selected,
      status: status || prev.status,
      time_spent: timeSpent !== undefined ? timeSpent : prev.time_spent
    };
  }

  db.prepare('UPDATE attempts SET responses = ? WHERE id = ?').run(JSON.stringify(responses), attempt.id);
  res.json({ ok: true, saved_at: new Date().toISOString() });
});

router.post('/:attemptId/submit', requireAuth, (req, res) => {
  const attempt = db.prepare('SELECT * FROM attempts WHERE id = ? AND user_id = ?').get(req.params.attemptId, req.user.id);
  if (!attempt) return res.status(404).json({ error: 'Attempt not found.' });
  if (attempt.status === 'submitted') {
    return res.json({ attemptId: attempt.id, alreadySubmitted: true });
  }

  const test = db.prepare('SELECT * FROM tests WHERE id = ?').get(attempt.test_id);
  if (!test) return res.status(404).json({ error: 'Test not found.' });

  // Merge any final responses sent with submit payload
  if (req.body?.responses) {
    attempt.responses = JSON.stringify(req.body.responses);
  }

  const evalResult = evaluateAttempt(attempt, test, req.body?.time_taken_seconds);

  db.prepare(`
    UPDATE attempts
    SET status = 'submitted',
        submitted_at = datetime('now'),
        responses = ?,
        time_taken_seconds = ?,
        total_marks_scored = ?,
        max_marks = ?,
        correct_count = ?,
        incorrect_count = ?,
        unattempted_count = ?,
        accuracy_percent = ?,
        subject_breakdown = ?
    WHERE id = ?
  `).run(
    attempt.responses,
    evalResult.time_taken_seconds,
    evalResult.total_marks_scored,
    evalResult.max_marks,
    evalResult.correct_count,
    evalResult.incorrect_count,
    evalResult.unattempted_count,
    evalResult.accuracy_percent,
    JSON.stringify(evalResult.subject_breakdown),
    attempt.id
  );

  res.json({ attemptId: attempt.id, ...evalResult });
});

router.get('/:attemptId/result', requireAuth, (req, res) => {
  const attempt = db.prepare('SELECT * FROM attempts WHERE id = ? AND user_id = ?').get(req.params.attemptId, req.user.id);
  if (!attempt) return res.status(404).json({ error: 'Attempt not found.' });
  if (attempt.status !== 'submitted') {
    return res.status(400).json({ error: 'Test has not been submitted yet.' });
  }

  const test = db.prepare('SELECT id, title, title_te, category, subject, total_questions, total_marks, duration_minutes, negative_marking, source_label FROM tests WHERE id = ?').get(attempt.test_id);
  const config = db.prepare('SELECT ranking_enabled, qualifying_cutoffs FROM exam_config WHERE id = 1').get();

  let rank = null;
  let totalParticipants = null;
  if (config?.ranking_enabled) {
    const bestScores = db.prepare(`
      SELECT user_id, MAX(total_marks_scored) as best_score
      FROM attempts
      WHERE test_id = ? AND status = 'submitted'
      GROUP BY user_id
      ORDER BY best_score DESC
    `).all(attempt.test_id);
    totalParticipants = bestScores.length;
    const higherCount = bestScores.filter((r) => r.best_score > attempt.total_marks_scored).length;
    rank = higherCount + 1;
  }

  // Previous attempts comparison on the same test (or overall recent tests)
  const history = db.prepare(`
    SELECT id, total_marks_scored, max_marks, accuracy_percent, time_taken_seconds, submitted_at
    FROM attempts
    WHERE user_id = ? AND test_id = ? AND status = 'submitted'
    ORDER BY id ASC
  `).all(req.user.id, attempt.test_id);

  res.json({
    attempt: {
      id: attempt.id,
      test_id: attempt.test_id,
      mode: attempt.mode,
      started_at: attempt.started_at,
      submitted_at: attempt.submitted_at,
      time_taken_seconds: attempt.time_taken_seconds,
      total_marks_scored: attempt.total_marks_scored,
      max_marks: attempt.max_marks,
      correct_count: attempt.correct_count,
      incorrect_count: attempt.incorrect_count,
      unattempted_count: attempt.unattempted_count,
      accuracy_percent: attempt.accuracy_percent,
      subject_breakdown: JSON.parse(attempt.subject_breakdown || '{}')
    },
    test,
    rank,
    total_participants: totalParticipants,
    ranking_enabled: Boolean(config?.ranking_enabled),
    qualifying_cutoffs: JSON.parse(config?.qualifying_cutoffs || '{}'),
    previous_attempts: history
  });
});

router.get('/:attemptId/solutions', requireAuth, (req, res) => {
  const attempt = db.prepare('SELECT * FROM attempts WHERE id = ? AND user_id = ?').get(req.params.attemptId, req.user.id);
  if (!attempt) return res.status(404).json({ error: 'Attempt not found.' });
  if (attempt.status !== 'submitted') {
    return res.status(403).json({ error: 'Solutions are locked until you submit the exam.' });
  }

  const { filter = 'all' } = req.query;
  const qIds = JSON.parse(attempt.question_order || '[]');
  const responses = JSON.parse(attempt.responses || '{}');
  if (qIds.length === 0) return res.json({ items: [] });

  const placeholders = qIds.map(() => '?').join(',');
  const qRows = db.prepare(`SELECT * FROM questions WHERE id IN (${placeholders})`).all(...qIds);
  const qMap = new Map(qRows.map((q) => [q.id, q]));

  const bookmarkRows = db.prepare('SELECT question_id, personal_note FROM bookmarks WHERE user_id = ?').all(req.user.id);
  const bookmarkMap = new Map(bookmarkRows.map((b) => [b.question_id, b.personal_note]));

  const items = [];
  qIds.forEach((qid, idx) => {
    const q = qMap.get(qid);
    if (!q) return;
    const resp = responses[qid] || { selected: null };
    const selected = resp.selected || null;
    const outcome = !selected ? 'unattempted' : selected === q.correct_answer ? 'correct' : 'incorrect';
    const isBookmarked = bookmarkMap.has(q.id);

    if (filter === 'correct' && outcome !== 'correct') return;
    if (filter === 'incorrect' && outcome !== 'incorrect') return;
    if (filter === 'unattempted' && outcome !== 'unattempted') return;
    if (filter === 'bookmarked' && !isBookmarked) return;

    items.push({
      question_number: idx + 1,
      ...q,
      is_verified_pyq: Boolean(q.is_verified_pyq),
      selected_answer: selected,
      outcome,
      is_bookmarked: isBookmarked,
      personal_note: bookmarkMap.get(q.id) || ''
    });
  });

  res.json({ items });
});

export default router;
