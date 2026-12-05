import express from 'express';
import db from '../db.js';
import { requireAuth } from '../auth.js';

const router = express.Router();

router.get('/summary', requireAuth, (req, res) => {
  const userId = req.user.id;
  const config = db.prepare('SELECT * FROM exam_config WHERE id = 1').get();

  const submittedAttempts = db.prepare(`
    SELECT a.*, t.title as test_title, t.category as test_category, t.subject as test_subject
    FROM attempts a
    JOIN tests t ON a.test_id = t.id
    WHERE a.user_id = ? AND a.status = 'submitted'
    ORDER BY a.submitted_at ASC, a.id ASC
  `).all(userId);

  const totalMocksAttempted = submittedAttempts.length;
  let totalQuestionsAttempted = 0;
  let totalCorrect = 0;
  let totalScoreSum = 0;
  let highestScore = 0;
  let highestMax = 200;

  const subjectTotals = {};

  for (const a of submittedAttempts) {
    const qAtt = (a.correct_count || 0) + (a.incorrect_count || 0);
    totalQuestionsAttempted += qAtt;
    totalCorrect += (a.correct_count || 0);
    const pctScore = a.max_marks > 0 ? (a.total_marks_scored / a.max_marks) * 100 : 0;
    totalScoreSum += a.total_marks_scored;
    if (a.total_marks_scored > highestScore) {
      highestScore = a.total_marks_scored;
      highestMax = a.max_marks;
    }

    const sb = JSON.parse(a.subject_breakdown || '{}');
    for (const [subj, stats] of Object.entries(sb)) {
      if (!subjectTotals[subj]) {
        subjectTotals[subj] = { subject: subj, total: 0, attempted: 0, correct: 0, incorrect: 0 };
      }
      subjectTotals[subj].total += stats.total || 0;
      subjectTotals[subj].attempted += (stats.correct || 0) + (stats.incorrect || 0);
      subjectTotals[subj].correct += stats.correct || 0;
      subjectTotals[subj].incorrect += stats.incorrect || 0;
    }
  }

  const overallAccuracy = totalQuestionsAttempted > 0
    ? Number(((totalCorrect / totalQuestionsAttempted) * 100).toFixed(1))
    : 0;
  const averageMarks = totalMocksAttempted > 0
    ? Number((totalScoreSum / totalMocksAttempted).toFixed(1))
    : 0;

  // Weakness Detector & Strong Subjects
  const subjectAnalysis = Object.values(subjectTotals)
    .filter((s) => s.attempted > 0)
    .map((s) => ({
      ...s,
      accuracy: Number(((s.correct / s.attempted) * 100).toFixed(1))
    }))
    .sort((a, b) => a.accuracy - b.accuracy);

  const weakSubjects = subjectAnalysis.filter((s) => s.accuracy < 65).slice(0, 4);
  const strongSubjects = [...subjectAnalysis].reverse().filter((s) => s.accuracy >= 65).slice(0, 4);

  // If student hasn't attempted enough yet, keep empty arrays (UI explains "Attempt tests to unlock Weakness Detector")
  const totalPublishedTests = db.prepare('SELECT COUNT(*) as c FROM tests WHERE is_published = 1').get().c;
  const distinctTestsAttempted = new Set(submittedAttempts.map((a) => a.test_id)).size;
  const prepProgress = totalPublishedTests > 0
    ? Math.min(100, Math.round((distinctTestsAttempted / Math.min(20, totalPublishedTests)) * 100))
    : 0;

  const recentResults = [...submittedAttempts].reverse().slice(0, 5).map((a) => ({
    attempt_id: a.id,
    test_id: a.test_id,
    test_title: a.test_title,
    category: a.test_category,
    score: a.total_marks_scored,
    max_marks: a.max_marks,
    accuracy: a.accuracy_percent,
    submitted_at: a.submitted_at
  }));

  const performanceTrend = submittedAttempts.map((a, idx) => ({
    name: `Test #${idx + 1}`,
    title: a.test_title,
    scorePercent: a.max_marks > 0 ? Number(((a.total_marks_scored / a.max_marks) * 100).toFixed(1)) : 0,
    accuracy: a.accuracy_percent,
    marks: a.total_marks_scored
  }));

  const upcomingTests = db.prepare(`
    SELECT id, title, title_te, category, subject, difficulty, total_questions, duration_minutes, scheduled_at
    FROM tests
    WHERE scheduled_at IS NOT NULL
    ORDER BY scheduled_at ASC
    LIMIT 5
  `).all();

  const daily100 = db.prepare("SELECT id, title, total_questions, duration_minutes FROM tests WHERE category = 'daily_100' LIMIT 1").get();
  const dailyPractice = db.prepare("SELECT id, title, total_questions, duration_minutes FROM tests WHERE category = 'practice' ORDER BY id ASC LIMIT 1").get();

  // Pick 3 daily practice preview questions deterministically based on today's date
  const daySeed = new Date().getDate();
  const dailyQuestions = db.prepare('SELECT id, subject, topic, difficulty, question_text, option_a, option_b, option_c, option_d, correct_answer, explanation FROM questions ORDER BY (id * ?) % 97 LIMIT 3').all(daySeed);

  const notifications = db.prepare('SELECT * FROM notifications WHERE is_global = 1 OR user_id = ? ORDER BY id DESC LIMIT 6').all(userId);

  // Days until target exam date (default 2027-01-31)
  const targetDateStr = config?.exam_target_date || '2027-01-31';
  const targetMs = new Date(targetDateStr + 'T00:00:00').getTime();
  const nowMs = Date.now();
  const daysRemaining = Math.max(0, Math.ceil((targetMs - nowMs) / (1000 * 60 * 60 * 24)));

  const bookmarksCount = db.prepare('SELECT COUNT(*) as c FROM bookmarks WHERE user_id = ?').get(userId).c;

  res.json({
    metrics: {
      total_mocks_attempted: totalMocksAttempted,
      total_questions_attempted: totalQuestionsAttempted,
      overall_accuracy: overallAccuracy,
      average_marks: averageMarks,
      highest_score: Number(highestScore.toFixed(1)),
      highest_max: highestMax,
      prep_progress_percent: prepProgress,
      streak_days: req.user.streak_days || 1,
      bookmarks_count: bookmarksCount
    },
    countdown: {
      exam_target_date: targetDateStr,
      days_remaining: daysRemaining,
      exam_name: config?.exam_name || 'AP Police Constable Prelims 2027'
    },
    weak_subjects: weakSubjects,
    strong_subjects: strongSubjects,
    subject_analysis: subjectAnalysis,
    performance_trend: performanceTrend,
    recent_results: recentResults,
    upcoming_tests: upcomingTests,
    daily_100_test: daily100,
    daily_practice_test: dailyPractice,
    daily_questions: dailyQuestions,
    notifications
  });
});

router.get('/leaderboard', requireAuth, (req, res) => {
  const rows = db.prepare(`
    SELECT u.id, u.name, u.district, u.streak_days,
           COUNT(a.id) as tests_attempted,
           ROUND(AVG(a.accuracy_percent), 1) as avg_accuracy,
           ROUND(SUM(a.total_marks_scored), 1) as total_points,
           ROUND(MAX(CASE WHEN a.max_marks > 0 THEN (a.total_marks_scored / a.max_marks) * 100 ELSE 0 END), 1) as best_percent
    FROM users u
    LEFT JOIN attempts a ON u.id = a.user_id AND a.status = 'submitted'
    WHERE u.role = 'student'
    GROUP BY u.id
    ORDER BY total_points DESC, avg_accuracy DESC
    LIMIT 25
  `).all();

  const ranked = rows.map((r, i) => ({
    rank: i + 1,
    ...r,
    total_points: r.total_points || 0,
    avg_accuracy: r.avg_accuracy || 0,
    best_percent: r.best_percent || 0,
    is_current_user: r.id === req.user.id
  }));

  res.json(ranked);
});

export default router;
