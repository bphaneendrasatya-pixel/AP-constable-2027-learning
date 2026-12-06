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

// Get summary of all courses & Zero-to-Hero level progress
router.get('/summary', requireAuth, (req, res) => {
  const lessons = db.prepare(`
    SELECT id, course_type, subject, level, lesson_order, title, subtitle, duration_minutes, book_chapter_id, status
    FROM learning_lessons
    ORDER BY course_type ASC, level ASC, lesson_order ASC, id ASC
  `).all();

  const progressRows = db.prepare(`
    SELECT lesson_id, is_completed, score_percent, completed_at
    FROM user_lesson_progress
    WHERE user_id = ?
  `).all(req.user.id);
  const progMap = new Map(progressRows.map((p) => [p.lesson_id, p]));

  const byCourse = {};
  for (const l of lessons) {
    if (!byCourse[l.course_type]) {
      byCourse[l.course_type] = { course_type: l.course_type, levels: {}, total: 0, completed: 0 };
    }
    if (!byCourse[l.course_type].levels[l.level]) {
      byCourse[l.course_type].levels[l.level] = { level: l.level, total: 0, completed: 0, avg_score: 0, scores: [], lessons: [] };
    }
    const p = progMap.get(l.id);
    const completed = Boolean(p?.is_completed);
    byCourse[l.course_type].total++;
    if (completed) byCourse[l.course_type].completed++;
    const lv = byCourse[l.course_type].levels[l.level];
    lv.total++;
    if (completed) lv.completed++;
    if (p?.score_percent !== undefined && p?.score_percent !== null && completed) {
      lv.scores.push(p.score_percent);
    }
    lv.lessons.push({
      ...l,
      is_completed: completed,
      score_percent: p?.score_percent || 0
    });
  }

  for (const c of Object.values(byCourse)) {
    for (const lv of Object.values(c.levels)) {
      lv.avg_score = lv.scores.length > 0 ? Math.round(lv.scores.reduce((a, b) => a + b, 0) / lv.scores.length) : 0;
      delete lv.scores;
    }
  }

  res.json(byCourse);
});

// List lessons for a course_type & optional level
router.get('/lessons', requireAuth, (req, res) => {
  const { course_type, level } = req.query;
  const conditions = [];
  const params = [];
  if (course_type) {
    conditions.push('course_type = ?');
    params.push(course_type);
  }
  if (level !== undefined && level !== 'all') {
    conditions.push('level = ?');
    params.push(Number(level));
  }
  const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const lessons = db.prepare(`
    SELECT id, course_type, subject, level, lesson_order, title, subtitle, duration_minutes, book_chapter_id, status
    FROM learning_lessons
    ${where}
    ORDER BY level ASC, lesson_order ASC, id ASC
  `).all(...params);

  const progRows = db.prepare('SELECT lesson_id, is_completed, score_percent FROM user_lesson_progress WHERE user_id = ?').all(req.user.id);
  const progMap = new Map(progRows.map((p) => [p.lesson_id, p]));

  res.json(
    lessons.map((l) => ({
      ...l,
      is_completed: Boolean(progMap.get(l.id)?.is_completed),
      score_percent: progMap.get(l.id)?.score_percent || 0
    }))
  );
});

// Download all lessons of a course_type for offline learning
router.get('/download/:courseType', requireAuth, (req, res) => {
  const lessons = db.prepare(`
    SELECT * FROM learning_lessons WHERE course_type = ? ORDER BY level ASC, lesson_order ASC
  `).all(req.params.courseType);

  res.json({
    downloaded_at: new Date().toISOString(),
    course_type: req.params.courseType,
    lessons: lessons.map((l) => ({
      ...l,
      content: safeJson(l.content_json, {})
    }))
  });
});

// Get single lesson full structured content (A-H)
router.get('/lessons/:id', requireAuth, (req, res) => {
  const lesson = db.prepare('SELECT * FROM learning_lessons WHERE id = ?').get(req.params.id);
  if (!lesson) return res.status(404).json({ error: 'Lesson not found.' });

  const progress = db.prepare('SELECT * FROM user_lesson_progress WHERE user_id = ? AND lesson_id = ?').get(req.user.id, lesson.id);
  const siblings = db.prepare(`
    SELECT id, title, level, lesson_order
    FROM learning_lessons
    WHERE course_type = ?
    ORDER BY level ASC, lesson_order ASC, id ASC
  `).all(lesson.course_type);
  const idx = siblings.findIndex((s) => s.id === lesson.id);

  res.json({
    ...lesson,
    content: safeJson(lesson.content_json, {}),
    is_completed: Boolean(progress?.is_completed),
    score_percent: progress?.score_percent || 0,
    prev_lesson: idx > 0 ? siblings[idx - 1] : null,
    next_lesson: idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null
  });
});

// Complete a lesson / submit practice/test score with smart difficulty & encouragement
router.post('/lessons/:id/complete', requireAuth, (req, res) => {
  const lessonId = Number(req.params.id);
  const lesson = db.prepare('SELECT * FROM learning_lessons WHERE id = ?').get(lessonId);
  if (!lesson) return res.status(404).json({ error: 'Lesson not found.' });

  const { score_percent = 100, is_completed = true } = req.body || {};
  const score = Math.max(0, Math.min(100, Number(score_percent)));

  const existing = db.prepare('SELECT * FROM user_lesson_progress WHERE user_id = ? AND lesson_id = ?').get(req.user.id, lessonId);
  if (!existing) {
    db.prepare(`
      INSERT INTO user_lesson_progress (user_id, lesson_id, is_completed, score_percent, completed_at)
      VALUES (?, ?, ?, ?, datetime('now'))
    `).run(req.user.id, lessonId, is_completed ? 1 : 0, score);
  } else {
    db.prepare(`
      UPDATE user_lesson_progress
      SET is_completed = ?,
          score_percent = MAX(score_percent, ?),
          completed_at = datetime('now')
      WHERE id = ?
    `).run(is_completed ? 1 : existing.is_completed, score, existing.id);
  }

  let recommendation = 'continue';
  let message = `Great job! You completed "${lesson.title}". One more step towards your police constable goal!`;
  if (score < 60) {
    recommendation = 'revise';
    message = `You scored ${score}%. No worries at all! Let us revise the simple everyday example of "${lesson.title}" once more so it becomes crystal clear.`;
  } else if (score >= 85) {
    recommendation = 'unlock_next';
    message = `Excellent! ${score}% in "${lesson.title}"! You are ready for the next level!`;
  }

  res.json({
    ok: true,
    lesson_id: lessonId,
    score_percent: score,
    recommendation,
    unlocked_next: score >= 85,
    needs_revision: score < 60,
    message
  });
});

// MY MATHS TEACHER — Interactive Patient Step-by-Step Solver & Tutor
router.post('/maths-teacher', requireAuth, (req, res) => {
  const { query = '', action = 'explain', topic = '', level = 0 } = req.body || {};
  const q = String(query).trim();
  const reply = buildMathsTeacherResponse(q, action, topic, Number(level || 0));
  res.json(reply);
});

function buildMathsTeacherResponse(query, action, topic, level) {
  const lower = (query + ' ' + topic).toLowerCase();

  // Try solving simple arithmetic expression like "144 / 12", "25% of 400", "12 * 8", "45 + 37", "100 - 36"
  const pctMatch = query.match(/(\d+(?:\.\d+)?)\s*%\s*(?:of)?\s*(\d+(?:\.\d+)?)/i);
  if (pctMatch) {
    const p = Number(pctMatch[1]);
    const total = Number(pctMatch[2]);
    const ans = (p / 100) * total;
    if (action === 'easier') {
      return {
        title: 'Easier Example: Thinking with ₹100',
        steps: [
          `Forget ${p}% of ${total} for one second. Imagine you have ₹100.`,
          `${p}% means ${p} out of 100 (so ₹${p} out of ₹100).`,
          `Now ${total} is ${(total / 100).toFixed(2)} groups of 100.`,
          `So multiply ${p} × ${(total / 100).toFixed(2)} = ${Number(ans.toFixed(2))}.`
        ],
        answer: `${p}% of ${total} = ${Number(ans.toFixed(2))}`,
        encouragement: 'See how easy percentages become when we think in ₹100 notes!'
      };
    }
    if (action === 'shortcut') {
      return {
        title: 'Exam Shortcut Method',
        steps: [
          `10% of ${total} = ${(total / 10).toFixed(2)} (just move the decimal 1 step left!)`,
          `1% of ${total} = ${(total / 100).toFixed(2)} (move the decimal 2 steps left!)`,
          `Multiply 1% value by ${p}: ${(total / 100).toFixed(2)} × ${p} = ${Number(ans.toFixed(2))}.`
        ],
        answer: `${Number(ans.toFixed(2))}`,
        encouragement: 'You improved your calculation speed!'
      };
    }
    return {
      title: `Step-by-Step: Finding ${p}% of ${total}`,
      steps: [
        `Step 1: "Percent" means "out of 100". So ${p}% = ${p} / 100.`,
        `Step 2: Multiply by the total number: (${p} / 100) × ${total}.`,
        `Step 3: First multiply ${p} × ${total} = ${Number((p * total).toFixed(2))}.`,
        `Step 4: Now divide by 100 = ${Number(ans.toFixed(2))}.`
      ],
      answer: `${p}% of ${total} = ${Number(ans.toFixed(2))}`,
      encouragement: 'Take your time — percentage is just sharing out of 100!'
    };
  }

  const divMatch = query.match(/(\d+(?:\.\d+)?)\s*(?:÷|\/|divided by|by)\s*(\d+(?:\.\d+)?)/i);
  if (divMatch) {
    const a = Number(divMatch[1]);
    const b = Number(divMatch[2]);
    if (b === 0) {
      return {
        title: 'Division by Zero Rule',
        steps: [
          `Suppose you have ${a} chocolates and 0 friends.`,
          `Can you share chocolates equally among 0 friends? No — division by 0 is not possible (undefined).`
        ],
        answer: 'Cannot divide by 0',
        encouragement: 'Great question! Even experienced students double-check this rule.'
      };
    }
    const qInt = Math.floor(a / b);
    const rem = Number((a % b).toFixed(4));
    const exact = Number((a / b).toFixed(4));

    if (action === 'basics' || action === 'easier') {
      return {
        title: 'Chocolate Sharing Method (From Zero)',
        steps: [
          `Imagine you have ${a} chocolates and ${b} friends.`,
          `You give 1 chocolate to each of the ${b} friends in round 1 (that uses ${b} chocolates).`,
          `If you keep giving 1 each round, how many full rounds can you do? ${qInt} rounds!`,
          `Total given = ${b} × ${qInt} = ${b * qInt} chocolates.`,
          rem > 0 ? `Leftover (remainder) = ${a} - ${b * qInt} = ${rem} chocolates.` : `Leftover = 0 chocolates! Everyone gets ${qInt} equally.`
        ],
        answer: rem > 0 ? `${qInt} (Remainder ${rem}) or ${exact}` : `${qInt}`,
        encouragement: 'Excellent! Division is simply equal sharing.'
      };
    }
    return {
      title: `Step-by-Step Division: ${a} ÷ ${b}`,
      steps: [
        `Step 1: We want to find how many times ${b} fits inside ${a}.`,
        `Step 2: Recall the ${b} times table: ${b} × ${qInt} = ${b * qInt}.`,
        rem > 0 ? `Step 3: Subtract ${a} - ${b * qInt} = ${rem} (this is the remainder).` : `Step 3: ${a} - ${b * qInt} = 0 (no remainder!).`,
        `Step 4: Exact decimal answer = ${exact}.`
      ],
      answer: rem > 0 ? `${qInt} R ${rem} (Decimal: ${exact})` : `${qInt}`,
      encouragement: 'You are doing great! Keep practising small divisions daily.'
    };
  }

  const mulMatch = query.match(/(\d+(?:\.\d+)?)\s*(?:\*|x|×|times)\s*(\d+(?:\.\d+)?)/i);
  if (mulMatch) {
    const a = Number(mulMatch[1]);
    const b = Number(mulMatch[2]);
    const prod = Number((a * b).toFixed(4));
    return {
      title: `Easy Multiplication: ${a} × ${b}`,
      steps: [
        `Step 1: Multiplication means adding ${a} repeatedly ${b} times.`,
        `Step 2: Break the bigger number into tens and ones to make it super easy!`,
        `Step 3: ${a} × ${b} = ${prod}.`
      ],
      answer: `${prod}`,
      encouragement: 'Tables 1 to 20 will make this instant for you!'
    };
  }

  // Topic-based responses for buttons: Explain Again / Easier Example / Teach From Basics / Show Shortcut / More Practice
  if (lower.includes('divis') || lower.includes('remainder')) {
    return {
      title: action === 'easier' ? 'Super Simple Division Example' : 'Patient Teacher Guide: Division',
      steps: action === 'shortcut'
        ? [
            'To divide by 5 quickly: Multiply the number by 2 and put a decimal before the last digit! Example: 43 ÷ 5 -> 43 × 2 = 86 -> 8.6.',
            'To divide by 25 quickly: Multiply by 4 and move decimal 2 places left!',
            'To check if a number divides by 3: Add its digits! If the sum divides by 3, the number divides by 3.'
          ]
        : [
            'Imagine 20 rupees shared equally among 4 friends.',
            'Friend 1 gets ₹5, Friend 2 gets ₹5, Friend 3 gets ₹5, Friend 4 gets ₹5.',
            'Because 5 + 5 + 5 + 5 = 20, we write 20 ÷ 4 = 5.',
            'Tip: Always check your division answer by multiplying back: Answer × Divisor = Starting Number!'
          ],
      answer: '20 ÷ 4 = 5',
      encouragement: 'Excellent! You understood division. Try 24 ÷ 6 next!'
    };
  }

  if (lower.includes('fraction')) {
    return {
      title: action === 'easier' ? 'Pizza / Roti Example for Fractions' : 'Patient Teacher Guide: Fractions',
      steps: [
        'Take 1 full chapati (roti) and cut it into 4 equal pieces.',
        'If you eat 1 piece, you ate 1/4 (one-fourth).',
        'Top number (1) = pieces you took (Numerator).',
        'Bottom number (4) = total equal pieces (Denominator).'
      ],
      answer: '1/4 means 1 piece out of 4 equal pieces',
      encouragement: 'Fractions are just pieces of a whole — you already use them every day!'
    };
  }

  if (lower.includes('lcm') || lower.includes('hcf')) {
    return {
      title: 'LCM & HCF Made Simple',
      steps: [
        'LCM = Least Common Multiple (think: two buses starting together — when will they meet again? Always a BIGGER or equal number).',
        'HCF = Highest Common Factor (think: cutting two ropes into the largest EQUAL pieces — always a SMALLER or equal number).',
        'Example for 4 and 6: Multiples of 4 = 4, 8, 12, 16. Multiples of 6 = 6, 12, 18. First match = 12 (LCM)!',
        'Factors of 4 = 1, 2, 4. Factors of 6 = 1, 2, 3, 6. Biggest match = 2 (HCF)!'
      ],
      answer: 'For 4 and 6: LCM = 12, HCF = 2',
      encouragement: 'One more step towards your police constable goal!'
    };
  }

  if (lower.includes('profit') || lower.includes('loss') || lower.includes('discount')) {
    return {
      title: 'Profit & Loss Shopkeeper Example',
      steps: [
        'Cost Price (CP) = What the shopkeeper paid to buy the item (say ₹100).',
        'Selling Price (SP) = What the customer paid (say ₹120).',
        'Since SP > CP, Profit = ₹120 - ₹100 = ₹20.',
        'Profit % is ALWAYS counted on Cost Price: (Profit / CP) × 100 = (20 / 100) × 100 = 20%.'
      ],
      answer: 'Profit = ₹20 (20%)',
      encouragement: 'Think like a friendly shopkeeper and Profit & Loss becomes effortless!'
    };
  }

  if (action === 'more_practice') {
    const samples = [
      { q: 'You have 18 mangoes and 3 baskets. How many mangoes in each basket?', a: '18 ÷ 3 = 6 mangoes' },
      { q: 'A notebook costs ₹40 and you get a ₹10 discount. What do you pay?', a: '₹40 - ₹10 = ₹30' },
      { q: 'What is 10% of ₹300?', a: 'Move decimal 1 step left: ₹30!' }
    ];
    const pick = samples[Math.floor(Math.random() * samples.length)];
    return {
      title: 'Warm-Up Practice Question',
      steps: [pick.q, 'Take your time, solve step-by-step, and check the answer below:'],
      answer: pick.a,
      encouragement: 'Every small practice problem builds real exam confidence!'
    };
  }

  return {
    title: action === 'shortcut' ? 'Quick Exam Tip' : 'Your Personal Maths Teacher',
    steps: [
      query ? `Let us break down your question: "${query}" in simple steps.` : 'No matter where you are starting from, we will learn together slowly and clearly.',
      'Rule 1: Always convert word problems into real money (₹), chocolates, or hours.',
      'Rule 2: Write down what is GIVEN and what is ASKED before calculating.',
      'Try typing any calculation like "144 / 12", "15% of 200", or a topic like "fractions", "LCM", or "profit loss"!'
    ],
    answer: 'I am right here to help — ask me anytime!',
    encouragement: 'Never worry about making mistakes. Every topper once started from zero!'
  };
}

// Offline Batch Sync Endpoint (synchronizes offline completed chapters, lessons, and practice results)
router.post('/sync-offline', requireAuth, (req, res) => {
  const { items = [] } = req.body || {};
  let synced = 0;

  for (const item of items) {
    try {
      if (item.type === 'chapter_progress') {
        const existing = db.prepare('SELECT id FROM user_reading_progress WHERE user_id = ? AND chapter_id = ?').get(req.user.id, item.chapterId);
        if (!existing) {
          db.prepare(`
            INSERT INTO user_reading_progress (user_id, book_id, chapter_id, is_completed, scroll_position, last_section_id, last_read_at)
            VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
          `).run(req.user.id, item.bookId, item.chapterId, item.is_completed ? 1 : 0, Number(item.scroll_position || 0), item.last_section_id || '');
        } else {
          db.prepare(`
            UPDATE user_reading_progress
            SET is_completed = MAX(is_completed, ?),
                scroll_position = COALESCE(?, scroll_position),
                last_read_at = datetime('now')
            WHERE id = ?
          `).run(item.is_completed ? 1 : 0, item.scroll_position ?? null, existing.id);
        }
        synced++;
      } else if (item.type === 'lesson_progress') {
        const existing = db.prepare('SELECT id FROM user_lesson_progress WHERE user_id = ? AND lesson_id = ?').get(req.user.id, item.lessonId);
        const score = Number(item.score_percent || 100);
        if (!existing) {
          db.prepare(`
            INSERT INTO user_lesson_progress (user_id, lesson_id, is_completed, score_percent, completed_at)
            VALUES (?, ?, 1, ?, datetime('now'))
          `).run(req.user.id, item.lessonId, score);
        } else {
          db.prepare(`
            UPDATE user_lesson_progress SET is_completed = 1, score_percent = MAX(score_percent, ?), completed_at = datetime('now') WHERE id = ?
          `).run(score, existing.id);
        }
        synced++;
      } else if (item.type === 'save_ca') {
        db.prepare('INSERT OR IGNORE INTO user_saved_current_affairs (user_id, ca_id) VALUES (?, ?)').run(req.user.id, item.caId);
        synced++;
      }
    } catch (e) {
      console.error('Offline sync item error:', e.message);
    }
  }

  res.json({ ok: true, synced, total: items.length });
});

export default router;
