import express from 'express';
import multer from 'multer';
import { parse as parseCsv } from 'csv-parse/sync';
import * as XLSX from 'xlsx';
import db from '../db.js';
import { requireAuth, requireAdmin } from '../auth.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

router.use(requireAuth, requireAdmin);

router.get('/overview', (req, res) => {
  const totalStudents = db.prepare("SELECT COUNT(*) as c FROM users WHERE role = 'student'").get().c;
  const totalQuestions = db.prepare('SELECT COUNT(*) as c FROM questions').get().c;
  const totalTests = db.prepare('SELECT COUNT(*) as c FROM tests').get().c;
  const totalAttempts = db.prepare("SELECT COUNT(*) as c FROM attempts WHERE status = 'submitted'").get().c;
  const subjectCounts = db.prepare('SELECT subject, COUNT(*) as count FROM questions GROUP BY subject ORDER BY count DESC').all();
  res.json({ totalStudents, totalQuestions, totalTests, totalAttempts, subjectCounts });
});

router.get('/config', (req, res) => {
  const cfg = db.prepare('SELECT * FROM exam_config WHERE id = 1').get();
  res.json({
    ...cfg,
    ranking_enabled: Boolean(cfg.ranking_enabled),
    subject_distribution: JSON.parse(cfg.subject_distribution || '{}'),
    qualifying_cutoffs: JSON.parse(cfg.qualifying_cutoffs || '{}')
  });
});

router.put('/config', (req, res) => {
  const {
    exam_name,
    total_questions,
    total_marks,
    duration_minutes,
    negative_marking,
    ranking_enabled,
    exam_target_date,
    notification_status_note,
    subject_distribution,
    qualifying_cutoffs
  } = req.body || {};

  db.prepare(`
    UPDATE exam_config
    SET exam_name = COALESCE(?, exam_name),
        total_questions = COALESCE(?, total_questions),
        total_marks = COALESCE(?, total_marks),
        duration_minutes = COALESCE(?, duration_minutes),
        negative_marking = COALESCE(?, negative_marking),
        ranking_enabled = COALESCE(?, ranking_enabled),
        exam_target_date = COALESCE(?, exam_target_date),
        notification_status_note = COALESCE(?, notification_status_note),
        subject_distribution = COALESCE(?, subject_distribution),
        qualifying_cutoffs = COALESCE(?, qualifying_cutoffs),
        updated_at = datetime('now')
    WHERE id = 1
  `).run(
    exam_name || null,
    total_questions !== undefined ? Number(total_questions) : null,
    total_marks !== undefined ? Number(total_marks) : null,
    duration_minutes !== undefined ? Number(duration_minutes) : null,
    negative_marking !== undefined ? Number(negative_marking) : null,
    ranking_enabled !== undefined ? (ranking_enabled ? 1 : 0) : null,
    exam_target_date || null,
    notification_status_note || null,
    subject_distribution ? JSON.stringify(subject_distribution) : null,
    qualifying_cutoffs ? JSON.stringify(qualifying_cutoffs) : null
  );

  // Optionally sync default negative marking & duration onto unpublished/full mock tests if requested
  if (req.body?.applyToFullMocks) {
    db.prepare(`
      UPDATE tests
      SET duration_minutes = COALESCE(?, duration_minutes),
          negative_marking = COALESCE(?, negative_marking)
      WHERE category = 'full_mock'
    `).run(
      duration_minutes !== undefined ? Number(duration_minutes) : null,
      negative_marking !== undefined ? Number(negative_marking) : null
    );
  }

  const updated = db.prepare('SELECT * FROM exam_config WHERE id = 1').get();
  res.json({
    ...updated,
    ranking_enabled: Boolean(updated.ranking_enabled),
    subject_distribution: JSON.parse(updated.subject_distribution || '{}'),
    qualifying_cutoffs: JSON.parse(updated.qualifying_cutoffs || '{}')
  });
});

// Question Bank CRUD
router.get('/questions', (req, res) => {
  const { subject, difficulty, search, limit = 100, offset = 0 } = req.query;
  const conditions = [];
  const params = [];
  if (subject && subject !== 'all') {
    conditions.push('subject = ?');
    params.push(subject);
  }
  if (difficulty && difficulty !== 'all') {
    conditions.push('difficulty = ?');
    params.push(difficulty);
  }
  if (search && search.trim()) {
    conditions.push('(question_text LIKE ? OR topic LIKE ?)');
    params.push(`%${search.trim()}%`, `%${search.trim()}%`);
  }
  const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const total = db.prepare(`SELECT COUNT(*) as c FROM questions ${where}`).get(...params).c;
  const rows = db.prepare(`SELECT * FROM questions ${where} ORDER BY id DESC LIMIT ? OFFSET ?`).all(...params, Number(limit), Number(offset));
  res.json({ total, questions: rows.map((r) => ({ ...r, is_verified_pyq: Boolean(r.is_verified_pyq) })) });
});

router.post('/questions', (req, res) => {
  const q = req.body || {};
  if (!q.subject || !q.question_text || !q.option_a || !q.option_b || !q.option_c || !q.option_d || !q.correct_answer) {
    return res.status(400).json({ error: 'Subject, question text, 4 options, and correct answer are required.' });
  }
  const result = db.prepare(`
    INSERT INTO questions (
      subject, topic, difficulty, question_text, question_text_te,
      option_a, option_b, option_c, option_d,
      option_a_te, option_b_te, option_c_te, option_d_te,
      correct_answer, explanation, explanation_te, wrong_options_explanation,
      math_trick, gk_fact, related_topic, question_source, is_verified_pyq, paper_year, language,
      chapter_id, is_important, concept_tag, question_category
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    q.subject,
    q.topic || 'General',
    ['Easy', 'Medium', 'Hard'].includes(q.difficulty) ? q.difficulty : 'Medium',
    q.question_text,
    q.question_text_te || '',
    q.option_a,
    q.option_b,
    q.option_c,
    q.option_d,
    q.option_a_te || '',
    q.option_b_te || '',
    q.option_c_te || '',
    q.option_d_te || '',
    String(q.correct_answer).toUpperCase().trim(),
    q.explanation || 'Explanation pending.',
    q.explanation_te || '',
    q.wrong_options_explanation || '',
    q.math_trick || '',
    q.gk_fact || '',
    q.related_topic || q.topic || '',
    q.question_source || 'Admin Uploaded Question',
    q.is_verified_pyq ? 1 : 0,
    q.paper_year ? Number(q.paper_year) : null,
    q.language || (q.question_text_te ? 'Bilingual' : 'English'),
    q.chapter_id ? Number(q.chapter_id) : null,
    q.is_important ? 1 : 0,
    q.concept_tag || '',
    q.question_category || 'Intermediate'
  );

  const created = db.prepare('SELECT * FROM questions WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(created);
});

router.put('/questions/:id', (req, res) => {
  const q = req.body || {};
  const existing = db.prepare('SELECT id FROM questions WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Question not found.' });

  db.prepare(`
    UPDATE questions
    SET subject = COALESCE(?, subject),
        topic = COALESCE(?, topic),
        difficulty = COALESCE(?, difficulty),
        question_text = COALESCE(?, question_text),
        question_text_te = COALESCE(?, question_text_te),
        option_a = COALESCE(?, option_a),
        option_b = COALESCE(?, option_b),
        option_c = COALESCE(?, option_c),
        option_d = COALESCE(?, option_d),
        correct_answer = COALESCE(?, correct_answer),
        explanation = COALESCE(?, explanation),
        wrong_options_explanation = COALESCE(?, wrong_options_explanation),
        math_trick = COALESCE(?, math_trick),
        gk_fact = COALESCE(?, gk_fact),
        question_source = COALESCE(?, question_source)
    WHERE id = ?
  `).run(
    q.subject || null,
    q.topic || null,
    q.difficulty || null,
    q.question_text || null,
    q.question_text_te !== undefined ? q.question_text_te : null,
    q.option_a || null,
    q.option_b || null,
    q.option_c || null,
    q.option_d || null,
    q.correct_answer ? String(q.correct_answer).toUpperCase() : null,
    q.explanation || null,
    q.wrong_options_explanation !== undefined ? q.wrong_options_explanation : null,
    q.math_trick !== undefined ? q.math_trick : null,
    q.gk_fact !== undefined ? q.gk_fact : null,
    q.question_source || null,
    req.params.id
  );
  const updated = db.prepare('SELECT * FROM questions WHERE id = ?').get(req.params.id);
  res.json(updated);
});

router.delete('/questions/:id', (req, res) => {
  db.prepare('DELETE FROM questions WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

// Download CSV upload template
router.get('/questions/template', (req, res) => {
  const csvHeader = [
    'subject', 'topic', 'difficulty', 'question_text', 'question_text_te',
    'option_a', 'option_b', 'option_c', 'option_d', 'correct_answer',
    'explanation', 'wrong_options_explanation', 'math_trick', 'gk_fact', 'question_source'
  ].join(',');
  const sampleRow = [
    '"Indian Polity"', '"Fundamental Rights"', '"Easy"',
    '"Which Article guarantees Right to Equality before law?"',
    '"చట్టం ముందు సమానత్వ హక్కును ఏ అధికరణం హామీ ఇస్తుంది?"',
    '"Article 14"', '"Article 19"', '"Article 21"', '"Article 32"', '"A"',
    '"Article 14 ensures equality before law and equal protection of laws."',
    '"Article 19 covers freedoms; 21 covers life; 32 covers constitutional remedies."',
    '""', '"Article 14 applies to both citizens and foreigners."', '"Admin Bulk Upload"'
  ].join(',');
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="ap-constable-questions-template.csv"');
  res.send(`${csvHeader}\n${sampleRow}\n`);
});

// Upload CSV or Excel (.xlsx / .xls) questions
router.post('/questions/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Please attach a CSV or Excel (.xlsx/.xls) file.' });

  let records = [];
  try {
    const ext = (req.file.originalname || '').toLowerCase();
    if (ext.endsWith('.xlsx') || ext.endsWith('.xls')) {
      const workbook = XLSX.read(req.file.buffer, { type: 'buffer' });
      const sheetName = workbook.SheetNames[0];
      records = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { defval: '' });
    } else {
      records = parseCsv(req.file.buffer.toString('utf8'), {
        columns: true,
        skip_empty_lines: true,
        trim: true
      });
    }
  } catch (err) {
    return res.status(400).json({ error: `Failed to parse file: ${err.message}` });
  }

  const insertQ = db.prepare(`
    INSERT INTO questions (
      subject, topic, difficulty, question_text, question_text_te,
      option_a, option_b, option_c, option_d, correct_answer,
      explanation, wrong_options_explanation, math_trick, gk_fact, question_source, language
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  let inserted = 0;
  let skipped = 0;
  for (const r of records) {
    const subject = r.subject || r.Subject;
    const questionText = r.question_text || r.Question || r.question;
    const optA = r.option_a || r.OptionA || r.optionA;
    const optB = r.option_b || r.OptionB || r.optionB;
    const optC = r.option_c || r.OptionC || r.optionC;
    const optD = r.option_d || r.OptionD || r.optionD;
    const ans = String(r.correct_answer || r.Answer || r.correct || '').toUpperCase().trim();

    if (!subject || !questionText || !optA || !optB || !optC || !optD || !['A', 'B', 'C', 'D'].includes(ans)) {
      skipped++;
      continue;
    }

    insertQ.run(
      String(subject).trim(),
      String(r.topic || r.Topic || 'General').trim(),
      ['Easy', 'Medium', 'Hard'].includes(r.difficulty || r.Difficulty) ? (r.difficulty || r.Difficulty) : 'Medium',
      String(questionText).trim(),
      String(r.question_text_te || '').trim(),
      String(optA).trim(),
      String(optB).trim(),
      String(optC).trim(),
      String(optD).trim(),
      ans,
      String(r.explanation || r.Explanation || 'Verified answer key uploaded by admin.').trim(),
      String(r.wrong_options_explanation || '').trim(),
      String(r.math_trick || '').trim(),
      String(r.gk_fact || '').trim(),
      String(r.question_source || 'Bulk Uploaded Question').trim(),
      r.question_text_te ? 'Bilingual' : 'English'
    );
    inserted++;
  }

  res.json({ inserted, skipped, totalRows: records.length });
});

// Tests CRUD & Publishing
router.post('/tests', (req, res) => {
  const {
    title,
    title_te = '',
    category = 'full_mock',
    sub_category = 'Custom Test',
    subject = 'All Subjects',
    difficulty = 'Medium',
    description = '',
    total_questions = 50,
    total_marks = 50,
    duration_minutes = 60,
    negative_marking = 0,
    is_published = true,
    scheduled_at = null,
    question_ids
  } = req.body || {};

  if (!title) return res.status(400).json({ error: 'Test title is required.' });

  let finalQIds = Array.isArray(question_ids) && question_ids.length > 0 ? question_ids : [];
  if (finalQIds.length === 0) {
    const query = subject && subject !== 'All Subjects' && subject !== 'Mixed'
      ? db.prepare('SELECT id FROM questions WHERE subject = ? ORDER BY RANDOM() LIMIT ?').all(subject, Number(total_questions))
      : db.prepare('SELECT id FROM questions ORDER BY RANDOM() LIMIT ?').all(Number(total_questions));
    finalQIds = query.map((r) => r.id);
  }

  const result = db.prepare(`
    INSERT INTO tests (
      title, title_te, category, sub_category, subject, difficulty, description,
      total_questions, total_marks, duration_minutes, negative_marking,
      is_published, scheduled_at, source_label, question_ids
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Admin Created Test', ?)
  `).run(
    title,
    title_te,
    category,
    sub_category,
    subject,
    difficulty,
    description,
    finalQIds.length,
    Number(total_marks) || finalQIds.length,
    Number(duration_minutes),
    Number(negative_marking),
    is_published ? 1 : 0,
    scheduled_at || null,
    JSON.stringify(finalQIds)
  );

  if (is_published) {
    db.prepare('INSERT INTO notifications (title, message, type, link, is_global) VALUES (?, ?, ?, ?, 1)')
      .run(`New Test Published: ${title}`, `${finalQIds.length} questions • ${duration_minutes} mins`, 'test', '/tests');
  }

  const created = db.prepare('SELECT * FROM tests WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(created);
});

router.put('/tests/:id', (req, res) => {
  const t = req.body || {};
  const existing = db.prepare('SELECT id FROM tests WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Test not found.' });

  db.prepare(`
    UPDATE tests
    SET title = COALESCE(?, title),
        subject = COALESCE(?, subject),
        difficulty = COALESCE(?, difficulty),
        description = COALESCE(?, description),
        total_marks = COALESCE(?, total_marks),
        duration_minutes = COALESCE(?, duration_minutes),
        negative_marking = COALESCE(?, negative_marking),
        is_published = COALESCE(?, is_published),
        scheduled_at = ?
    WHERE id = ?
  `).run(
    t.title || null,
    t.subject || null,
    t.difficulty || null,
    t.description !== undefined ? t.description : null,
    t.total_marks !== undefined ? Number(t.total_marks) : null,
    t.duration_minutes !== undefined ? Number(t.duration_minutes) : null,
    t.negative_marking !== undefined ? Number(t.negative_marking) : null,
    t.is_published !== undefined ? (t.is_published ? 1 : 0) : null,
    t.scheduled_at !== undefined ? t.scheduled_at : null,
    req.params.id
  );

  const updated = db.prepare('SELECT * FROM tests WHERE id = ?').get(req.params.id);
  res.json({ ...updated, is_published: Boolean(updated.is_published) });
});

router.patch('/tests/:id/publish', (req, res) => {
  const existing = db.prepare('SELECT id, is_published, title FROM tests WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Test not found.' });
  const nextState = existing.is_published ? 0 : 1;
  db.prepare('UPDATE tests SET is_published = ? WHERE id = ?').run(nextState, existing.id);
  res.json({ id: existing.id, is_published: Boolean(nextState) });
});

router.delete('/tests/:id', (req, res) => {
  db.prepare('DELETE FROM tests WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

// Subjects & Topics management
router.post('/subjects', (req, res) => {
  const { name, name_te = '', category = 'General Studies', topics = [] } = req.body || {};
  if (!name) return res.status(400).json({ error: 'Subject name required.' });
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const result = db.prepare('INSERT INTO subjects (name, name_te, slug, category, topics) VALUES (?, ?, ?, ?, ?)')
    .run(name, name_te || name, slug, category, JSON.stringify(topics));
  res.status(201).json({ id: result.lastInsertRowid, name, name_te, slug, category, topics });
});

// Students & Performance management
router.get('/students', (req, res) => {
  const rows = db.prepare(`
    SELECT u.id, u.name, u.email, u.phone, u.district, u.target_category, u.streak_days, u.created_at,
           COUNT(a.id) as attempts_count,
           ROUND(AVG(a.accuracy_percent), 1) as avg_accuracy,
           ROUND(MAX(a.total_marks_scored), 1) as best_score
    FROM users u
    LEFT JOIN attempts a ON u.id = a.user_id AND a.status = 'submitted'
    WHERE u.role = 'student'
    GROUP BY u.id
    ORDER BY u.id DESC
  `).all();
  res.json(rows);
});

// Current Affairs CMS
router.post('/current-affairs', (req, res) => {
  const { title, title_te = '', category, summary, key_points = [], published_date, source_name, source_url = '', is_monthly_digest = false } = req.body || {};
  if (!title || !category || !summary || !published_date || !source_name) {
    return res.status(400).json({ error: 'Title, category, summary, published_date, and source_name are required.' });
  }
  const result = db.prepare(`
    INSERT INTO current_affairs (title, title_te, category, summary, key_points, published_date, source_name, source_url, is_monthly_digest)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(title, title_te, category, summary, JSON.stringify(key_points), published_date, source_name, source_url, is_monthly_digest ? 1 : 0);

  res.status(201).json({ id: result.lastInsertRowid });
});

router.delete('/current-affairs/:id', (req, res) => {
  db.prepare('DELETE FROM current_affairs WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

// Notifications broadcast
router.post('/notifications', (req, res) => {
  const { title, message, type = 'info', link = '/tests' } = req.body || {};
  if (!title || !message) return res.status(400).json({ error: 'Title and message are required.' });
  const result = db.prepare('INSERT INTO notifications (title, message, type, link, is_global) VALUES (?, ?, ?, ?, 1)')
    .run(title, message, type, link);
  res.status(201).json({ id: result.lastInsertRowid, title, message });
});

// Digital Books & Chapters CMS
router.get('/books', (req, res) => {
  const books = db.prepare('SELECT * FROM books ORDER BY display_order ASC, id ASC').all();
  res.json(books);
});

router.post('/books', (req, res) => {
  const { slug, title, title_te = '', subtitle = '', subject, category = 'General Studies', description = '', cover_theme = 'navy', display_order = 13 } = req.body || {};
  if (!title || !subject) return res.status(400).json({ error: 'Title and subject are required.' });
  const finalSlug = (slug || title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const result = db.prepare(`
    INSERT INTO books (slug, title, title_te, subtitle, subject, category, description, cover_theme, display_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(finalSlug, title, title_te, subtitle, subject, category, description || title, cover_theme, Number(display_order));
  res.status(201).json(db.prepare('SELECT * FROM books WHERE id = ?').get(result.lastInsertRowid));
});

router.put('/books/:id', (req, res) => {
  const { title, subtitle, description, subject, category, is_published } = req.body || {};
  db.prepare(`
    UPDATE books SET
      title = COALESCE(?, title),
      subtitle = COALESCE(?, subtitle),
      description = COALESCE(?, description),
      subject = COALESCE(?, subject),
      category = COALESCE(?, category),
      is_published = COALESCE(?, is_published)
    WHERE id = ?
  `).run(title || null, subtitle ?? null, description ?? null, subject || null, category || null, is_published !== undefined ? (is_published ? 1 : 0) : null, req.params.id);
  res.json(db.prepare('SELECT * FROM books WHERE id = ?').get(req.params.id));
});

router.get('/books/:bookId/chapters', (req, res) => {
  const chapters = db.prepare('SELECT * FROM book_chapters WHERE book_id = ? ORDER BY chapter_number ASC').all(req.params.bookId);
  res.json(chapters);
});

router.post('/chapters', (req, res) => {
  const {
    book_id, chapter_number, title, title_te = '', subtitle = '', estimated_minutes = 25,
    status = 'populated', overview = '', sections_json = '[]', solved_examples_json = '[]',
    formulas_json = '[]', summary_points_json = '[]', revision_notes_json = '[]'
  } = req.body || {};
  if (!book_id || !title) return res.status(400).json({ error: 'book_id and title are required.' });
  const nextNum = chapter_number || (db.prepare('SELECT COALESCE(MAX(chapter_number), 0) + 1 as n FROM book_chapters WHERE book_id = ?').get(book_id).n);
  const toJsonStr = (val) => (typeof val === 'string' ? val : JSON.stringify(val || []));
  const result = db.prepare(`
    INSERT INTO book_chapters (book_id, chapter_number, title, title_te, subtitle, estimated_minutes, status, overview, sections_json, solved_examples_json, formulas_json, summary_points_json, revision_notes_json)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    Number(book_id), Number(nextNum), title, title_te, subtitle, Number(estimated_minutes),
    status, overview, toJsonStr(sections_json), toJsonStr(solved_examples_json),
    toJsonStr(formulas_json), toJsonStr(summary_points_json), toJsonStr(revision_notes_json)
  );
  res.status(201).json(db.prepare('SELECT * FROM book_chapters WHERE id = ?').get(result.lastInsertRowid));
});

router.put('/chapters/:id', (req, res) => {
  const c = req.body || {};
  const toJsonStr = (val) => (val === undefined ? null : (typeof val === 'string' ? val : JSON.stringify(val)));
  db.prepare(`
    UPDATE book_chapters SET
      title = COALESCE(?, title),
      subtitle = COALESCE(?, subtitle),
      status = COALESCE(?, status),
      overview = COALESCE(?, overview),
      sections_json = COALESCE(?, sections_json),
      solved_examples_json = COALESCE(?, solved_examples_json),
      formulas_json = COALESCE(?, formulas_json),
      summary_points_json = COALESCE(?, summary_points_json),
      revision_notes_json = COALESCE(?, revision_notes_json),
      updated_at = datetime('now')
    WHERE id = ?
  `).run(
    c.title || null, c.subtitle ?? null, c.status || null, c.overview ?? null,
    toJsonStr(c.sections_json), toJsonStr(c.solved_examples_json),
    toJsonStr(c.formulas_json), toJsonStr(c.summary_points_json), toJsonStr(c.revision_notes_json),
    req.params.id
  );
  res.json(db.prepare('SELECT * FROM book_chapters WHERE id = ?').get(req.params.id));
});

router.delete('/chapters/:id', (req, res) => {
  db.prepare('DELETE FROM book_chapters WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

// Beginner & Course Lessons CMS
router.get('/lessons', (req, res) => {
  res.json(db.prepare('SELECT * FROM learning_lessons ORDER BY course_type ASC, level ASC, lesson_order ASC').all());
});

router.post('/lessons', (req, res) => {
  const { course_type = 'maths_from_zero', subject = 'Mathematics', level = 0, lesson_order = 1, title, subtitle = '', duration_minutes = 20, content_json = '{}', status = 'populated' } = req.body || {};
  if (!title) return res.status(400).json({ error: 'Lesson title is required.' });
  const contentStr = typeof content_json === 'string' ? content_json : JSON.stringify(content_json || {});
  const result = db.prepare(`
    INSERT INTO learning_lessons (course_type, subject, level, lesson_order, title, subtitle, duration_minutes, content_json, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(course_type, subject, Number(level), Number(lesson_order), title, subtitle, Number(duration_minutes), contentStr, status);
  res.status(201).json(db.prepare('SELECT * FROM learning_lessons WHERE id = ?').get(result.lastInsertRowid));
});

router.delete('/lessons/:id', (req, res) => {
  db.prepare('DELETE FROM learning_lessons WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

export default router;
