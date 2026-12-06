import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = process.env.DB_PATH
  ? path.resolve(process.env.DB_PATH)
  : path.resolve(__dirname, '../data/ap_constable_2027.db');
const dataDir = path.dirname(dbPath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}
const db = new DatabaseSync(dbPath);

db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

export function initSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
      phone TEXT DEFAULT '',
      district TEXT DEFAULT 'Visakhapatnam',
      preferred_language TEXT NOT NULL DEFAULT 'en' CHECK (preferred_language IN ('en', 'te')),
      target_category TEXT NOT NULL DEFAULT 'OC',
      streak_days INTEGER NOT NULL DEFAULT 1,
      last_active_date TEXT,
      reset_code TEXT,
      reset_code_expires TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS exam_config (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      exam_name TEXT NOT NULL,
      total_questions INTEGER NOT NULL DEFAULT 200,
      total_marks INTEGER NOT NULL DEFAULT 200,
      duration_minutes INTEGER NOT NULL DEFAULT 180,
      negative_marking REAL NOT NULL DEFAULT 0.0,
      ranking_enabled INTEGER NOT NULL DEFAULT 1,
      exam_target_date TEXT NOT NULL DEFAULT '2027-01-31',
      notification_status_note TEXT NOT NULL,
      subject_distribution TEXT NOT NULL,
      qualifying_cutoffs TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS subjects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL,
      name_te TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      category TEXT NOT NULL,
      topics TEXT NOT NULL DEFAULT '[]',
      description TEXT DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      subject TEXT NOT NULL,
      topic TEXT NOT NULL,
      difficulty TEXT NOT NULL CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
      question_text TEXT NOT NULL,
      question_text_te TEXT DEFAULT '',
      option_a TEXT NOT NULL,
      option_b TEXT NOT NULL,
      option_c TEXT NOT NULL,
      option_d TEXT NOT NULL,
      option_a_te TEXT DEFAULT '',
      option_b_te TEXT DEFAULT '',
      option_c_te TEXT DEFAULT '',
      option_d_te TEXT DEFAULT '',
      correct_answer TEXT NOT NULL CHECK (correct_answer IN ('A', 'B', 'C', 'D')),
      explanation TEXT NOT NULL,
      explanation_te TEXT DEFAULT '',
      wrong_options_explanation TEXT DEFAULT '',
      math_trick TEXT DEFAULT '',
      gk_fact TEXT DEFAULT '',
      related_topic TEXT DEFAULT '',
      question_source TEXT NOT NULL DEFAULT 'Syllabus-Aligned Model Question',
      is_verified_pyq INTEGER NOT NULL DEFAULT 0,
      paper_year INTEGER,
      language TEXT NOT NULL DEFAULT 'Bilingual',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS tests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      title_te TEXT DEFAULT '',
      category TEXT NOT NULL CHECK (category IN ('full_mock', 'subject_wise', 'practice', 'previous_paper', 'daily_100')),
      sub_category TEXT DEFAULT '',
      subject TEXT DEFAULT '',
      difficulty TEXT NOT NULL DEFAULT 'Medium' CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
      description TEXT DEFAULT '',
      total_questions INTEGER NOT NULL,
      total_marks REAL NOT NULL,
      duration_minutes INTEGER NOT NULL,
      negative_marking REAL NOT NULL DEFAULT 0.0,
      is_published INTEGER NOT NULL DEFAULT 1,
      scheduled_at TEXT,
      paper_year INTEGER,
      source_label TEXT NOT NULL DEFAULT 'Syllabus-Aligned Model Test',
      question_ids TEXT NOT NULL DEFAULT '[]',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      test_id INTEGER NOT NULL REFERENCES tests(id) ON DELETE CASCADE,
      mode TEXT NOT NULL DEFAULT 'exam' CHECK (mode IN ('exam', 'practice')),
      status TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'submitted')),
      started_at TEXT NOT NULL DEFAULT (datetime('now')),
      submitted_at TEXT,
      time_taken_seconds INTEGER DEFAULT 0,
      responses TEXT NOT NULL DEFAULT '{}',
      question_order TEXT NOT NULL DEFAULT '[]',
      total_marks_scored REAL DEFAULT 0,
      max_marks REAL DEFAULT 0,
      correct_count INTEGER DEFAULT 0,
      incorrect_count INTEGER DEFAULT 0,
      unattempted_count INTEGER DEFAULT 0,
      accuracy_percent REAL DEFAULT 0,
      subject_breakdown TEXT NOT NULL DEFAULT '{}'
    );

    CREATE TABLE IF NOT EXISTS bookmarks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
      personal_note TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(user_id, question_id)
    );

    CREATE TABLE IF NOT EXISTS revision_lists (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      description TEXT DEFAULT '',
      question_ids TEXT NOT NULL DEFAULT '[]',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS current_affairs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      title_te TEXT DEFAULT '',
      category TEXT NOT NULL,
      summary TEXT NOT NULL,
      summary_te TEXT DEFAULT '',
      key_points TEXT NOT NULL DEFAULT '[]',
      published_date TEXT NOT NULL,
      source_name TEXT NOT NULL,
      source_url TEXT DEFAULT '',
      is_monthly_digest INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS current_affairs_quizzes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      quiz_type TEXT NOT NULL DEFAULT 'daily' CHECK (quiz_type IN ('daily', 'monthly')),
      quiz_date TEXT NOT NULL,
      question_ids TEXT NOT NULL DEFAULT '[]',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS notifications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      message TEXT NOT NULL,
      type TEXT NOT NULL DEFAULT 'info',
      link TEXT DEFAULT '/tests',
      is_global INTEGER NOT NULL DEFAULT 1,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS books (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      title_te TEXT DEFAULT '',
      subtitle TEXT DEFAULT '',
      subject TEXT NOT NULL,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      cover_theme TEXT NOT NULL DEFAULT 'navy',
      display_order INTEGER NOT NULL DEFAULT 1,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS book_chapters (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      book_id INTEGER NOT NULL REFERENCES books(id) ON DELETE CASCADE,
      chapter_number INTEGER NOT NULL,
      title TEXT NOT NULL,
      title_te TEXT DEFAULT '',
      subtitle TEXT DEFAULT '',
      estimated_minutes INTEGER NOT NULL DEFAULT 25,
      status TEXT NOT NULL DEFAULT 'populated' CHECK (status IN ('populated', 'pending')),
      overview TEXT NOT NULL DEFAULT '',
      sections_json TEXT NOT NULL DEFAULT '[]',
      solved_examples_json TEXT NOT NULL DEFAULT '[]',
      formulas_json TEXT NOT NULL DEFAULT '[]',
      summary_points_json TEXT NOT NULL DEFAULT '[]',
      revision_notes_json TEXT NOT NULL DEFAULT '[]',
      chapter_test_id INTEGER,
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(book_id, chapter_number)
    );

    CREATE TABLE IF NOT EXISTS learning_lessons (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      course_type TEXT NOT NULL,
      subject TEXT NOT NULL,
      level INTEGER NOT NULL DEFAULT 0 CHECK (level IN (0, 1, 2, 3)),
      lesson_order INTEGER NOT NULL DEFAULT 1,
      title TEXT NOT NULL,
      subtitle TEXT DEFAULT '',
      duration_minutes INTEGER NOT NULL DEFAULT 20,
      content_json TEXT NOT NULL DEFAULT '{}',
      book_chapter_id INTEGER,
      status TEXT NOT NULL DEFAULT 'populated' CHECK (status IN ('populated', 'pending')),
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS user_mistakes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
      selected_answer TEXT DEFAULT '',
      source_context TEXT DEFAULT '',
      times_wrong INTEGER NOT NULL DEFAULT 1,
      resolved INTEGER NOT NULL DEFAULT 0,
      last_wrong_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(user_id, question_id)
    );

    CREATE TABLE IF NOT EXISTS user_reading_progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      book_id INTEGER NOT NULL REFERENCES books(id) ON DELETE CASCADE,
      chapter_id INTEGER NOT NULL REFERENCES book_chapters(id) ON DELETE CASCADE,
      is_completed INTEGER NOT NULL DEFAULT 0,
      scroll_position REAL NOT NULL DEFAULT 0,
      last_section_id TEXT DEFAULT '',
      last_read_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(user_id, chapter_id)
    );

    CREATE TABLE IF NOT EXISTS user_book_annotations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      book_id INTEGER NOT NULL REFERENCES books(id) ON DELETE CASCADE,
      chapter_id INTEGER NOT NULL REFERENCES book_chapters(id) ON DELETE CASCADE,
      section_id TEXT DEFAULT '',
      annotation_type TEXT NOT NULL CHECK (annotation_type IN ('bookmark', 'highlight', 'note')),
      excerpt TEXT DEFAULT '',
      note_text TEXT DEFAULT '',
      color TEXT DEFAULT 'amber',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS user_lesson_progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      lesson_id INTEGER NOT NULL REFERENCES learning_lessons(id) ON DELETE CASCADE,
      is_completed INTEGER NOT NULL DEFAULT 0,
      score_percent REAL DEFAULT 0,
      completed_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(user_id, lesson_id)
    );

    CREATE TABLE IF NOT EXISTS user_saved_current_affairs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      ca_id INTEGER NOT NULL REFERENCES current_affairs(id) ON DELETE CASCADE,
      saved_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(user_id, ca_id)
    );

    CREATE TABLE IF NOT EXISTS user_formulas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      subject TEXT NOT NULL,
      title TEXT NOT NULL,
      formula_text TEXT NOT NULL,
      notes TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_attempts_user ON attempts(user_id);
    CREATE INDEX IF NOT EXISTS idx_attempts_test ON attempts(test_id);
    CREATE INDEX IF NOT EXISTS idx_questions_subject ON questions(subject);
    CREATE INDEX IF NOT EXISTS idx_bookmarks_user ON bookmarks(user_id);
    CREATE INDEX IF NOT EXISTS idx_chapters_book ON book_chapters(book_id);
    CREATE INDEX IF NOT EXISTS idx_reading_user ON user_reading_progress(user_id, book_id);
    CREATE INDEX IF NOT EXISTS idx_annotations_user ON user_book_annotations(user_id, chapter_id);
    CREATE INDEX IF NOT EXISTS idx_lessons_course ON learning_lessons(course_type, level);
  `);

  // Safe column migrations on existing tables
  const addColIfMissing = (table, colName, colDef) => {
    const cols = db.prepare(`PRAGMA table_info(${table})`).all().map((c) => c.name);
    if (!cols.includes(colName)) {
      db.exec(`ALTER TABLE ${table} ADD COLUMN ${colName} ${colDef};`);
    }
  };

  addColIfMissing('questions', 'chapter_id', 'INTEGER');
  addColIfMissing('questions', 'is_important', 'INTEGER NOT NULL DEFAULT 0');
  addColIfMissing('questions', 'concept_tag', "TEXT DEFAULT ''");
  addColIfMissing('questions', 'question_category', "TEXT DEFAULT 'Intermediate'");
  addColIfMissing('tests', 'chapter_id', 'INTEGER');
  addColIfMissing('tests', 'test_format', "TEXT DEFAULT 'standard'");
}

export default db;
