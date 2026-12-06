import db from '../db.js';
import { booksPart1 } from './booksData1.js';
import { booksPart2 } from './booksData2.js';
import { mathsZeroLessons } from './mathsCoursesData.js';
import { otherCourseLessons } from './otherCoursesData.js';
import { buildEnglishQuestions } from './englishBank.js';

function cq(subject, topic, diff, cat, imp, q, a, b, c, d, ans, exp, source = 'Syllabus-Aligned Model Question') {
  return {
    subject,
    topic,
    difficulty: diff,
    question_category: cat,
    is_important: imp ? 1 : 0,
    question_text: q,
    option_a: String(a),
    option_b: String(b),
    option_c: String(c),
    option_d: String(d),
    correct_answer: ans,
    explanation: exp,
    question_source: source
  };
}

function buildExtraMathsAndCAQuestions() {
  const maths = [
    // Ch 1: Numbers & Basic Operations (Zero Level)
    cq('Mathematics', 'Numbers & Division', 'Easy', 'Basic', 1, 'You have 24 chocolates and share them equally among 6 friends. How many chocolates does each friend get?', '3', '4', '5', '6', 'B', '24 ÷ 6 = 4 chocolates each because 6 × 4 = 24.'),
    cq('Mathematics', 'Numbers & Division', 'Easy', 'Basic', 0, 'What is the place value of 8 in 5,842?', '8', '80', '800', '8,000', 'C', '8 sits in the Hundreds place, so 8 × 100 = 800.'),
    cq('Mathematics', 'Numbers & Division', 'Easy', 'Basic', 0, '1000 - 375 = ?', '615', '625', '635', '725', 'B', '999 - 374 = 625.'),
    cq('Mathematics', 'Numbers & Division', 'Medium', 'Intermediate', 1, 'When a number is divided by 9, the quotient is 14 and remainder is 5. Find the number.', '126', '131', '135', '121', 'B', 'Dividend = (9 × 14) + 5 = 126 + 5 = 131.'),
    cq('Mathematics', 'Numbers & Division', 'Hard', 'Advanced', 0, 'Find the sum of all 2-digit odd numbers from 11 to 19:', '65', '75', '85', '95', 'B', '11 + 13 + 15 + 17 + 19 = 5 × 15 = 75.'),

    // Ch 2: Fractions, Decimals & BODMAS
    cq('Mathematics', 'Fractions & BODMAS', 'Easy', 'Basic', 1, 'Simplify using BODMAS: 12 + 6 × 2 =', '36', '24', '20', '18', 'B', 'Multiply first: 6 × 2 = 12, then 12 + 12 = 24.'),
    cq('Mathematics', 'Fractions & BODMAS', 'Easy', 'Basic', 0, '3/5 + 1/5 = ?', '4/10', '4/5', '3/5', '2/5', 'B', 'Same denominator: add numerators 3 + 1 = 4 -> 4/5.'),
    cq('Mathematics', 'Fractions & BODMAS', 'Medium', 'Intermediate', 1, 'Divide: (3/4) ÷ (9/16) =', '4/3', '3/4', '27/64', '1/2', 'A', '(3/4) × (16/9) = 48/36 = 4/3.'),
    cq('Mathematics', 'Fractions & BODMAS', 'Hard', 'Advanced', 0, '36 ÷ 6 of 3 + 8 × 2 =', '18', '28', '16', '20', 'A', '"Of" comes before ÷! 6 of 3 = 18 -> 36 ÷ 18 = 2 -> 2 + 16 = 18.'),

    // Ch 3: LCM, HCF & Divisibility
    cq('Mathematics', 'LCM & HCF', 'Easy', 'Basic', 1, 'Find the LCM of 6 and 8:', '12', '16', '24', '48', 'C', 'Multiples of 8: 8, 16, 24 (divisible by 6).'),
    cq('Mathematics', 'LCM & HCF', 'Easy', 'Basic', 0, 'Which of these numbers is divisible by 3?', '124', '231', '415', '508', 'B', 'Sum of digits 2 + 3 + 1 = 6, divisible by 3.'),
    cq('Mathematics', 'LCM & HCF', 'Medium', 'Frequently Tested', 1, 'Two numbers have HCF = 8 and LCM = 96. If one number is 24, find the other:', '28', '32', '36', '48', 'B', '(8 × 96) / 24 = 32.'),
    cq('Mathematics', 'LCM & HCF', 'Hard', 'Advanced', 0, 'Three bells ring at intervals of 12, 15, and 18 seconds. After how many seconds do they ring together?', '120', '150', '180', '240', 'C', 'LCM(12, 15, 18) = 180 seconds.'),

    // Ch 4: Percentages
    cq('Mathematics', 'Percentages', 'Easy', 'Basic', 1, 'If you spend ₹25 out of ₹100, what percentage did you spend?', '15%', '20%', '25%', '75%', 'C', '25 out of 100 = 25%.'),
    cq('Mathematics', 'Percentages', 'Easy', 'Basic', 0, 'Find 10% of ₹450:', '₹4.50', '₹45', '₹90', '₹450', 'B', 'Move decimal 1 place left: ₹45.'),
    cq('Mathematics', 'Percentages', 'Medium', 'Frequently Tested', 1, 'A candidate scored 144 out of 200. Find the percentage:', '68%', '70%', '72%', '74%', 'C', '(144 / 200) × 100 = 72%.'),
    cq('Mathematics', 'Percentages', 'Hard', 'Advanced', 1, 'If price of rice rises by 25%, by how much % should consumption be cut so total spending stays the same?', '20%', '25%', '16.67%', '15%', 'A', '25 / (100 + 25) × 100 = 20%.'),

    // Ch 5: Ratio & Average
    cq('Mathematics', 'Ratio & Average', 'Easy', 'Basic', 1, 'Divide ₹500 between A and B in the ratio 2 : 3. Find B’s share:', '₹200', '₹250', '₹300', '₹350', 'C', '3/5 × 500 = ₹300.'),
    cq('Mathematics', 'Ratio & Average', 'Medium', 'Intermediate', 0, 'Average of 5 consecutive numbers is 24. Find the largest of the five:', '24', '25', '26', '28', 'C', 'Numbers are 22, 23, 24, 25, 26 -> Largest = 26.'),

    // Ch 6: Profit, Loss & Discount
    cq('Mathematics', 'Profit & Loss', 'Easy', 'Basic', 1, 'An item bought for ₹250 is sold for ₹300. Profit % is:', '15%', '20%', '25%', '10%', 'B', 'Profit = 50 -> 50/250 × 100 = 20%.'),
    cq('Mathematics', 'Profit & Loss', 'Medium', 'Frequently Tested', 1, 'Single discount equivalent to successive discounts of 20% and 10%:', '30%', '28%', '25%', '26%', 'B', '20 + 10 - (200/100) = 28%.'),

    // Ch 7: SI & CI
    cq('Mathematics', 'SI & CI', 'Easy', 'Basic', 1, 'Simple Interest on ₹2,000 at 10% per annum for 2 years:', '₹200', '₹300', '₹400', '₹500', 'C', '20% of 2000 = ₹400.'),
    cq('Mathematics', 'SI & CI', 'Hard', 'Most Important', 1, 'Difference between CI and SI on ₹5,000 at 10% for 2 years:', '₹25', '₹50', '₹100', '₹75', 'B', '5000 × (10/100)² = ₹50.'),

    // Ch 8: Time, Work, Trains, Mensuration
    cq('Mathematics', 'Time & Work', 'Medium', 'Frequently Tested', 1, 'A finishes a job in 12 days and B in 24 days. Together they finish in:', '6 days', '8 days', '9 days', '10 days', 'B', 'LCM=24; 2+1=3/day -> 24/3 = 8 days.'),
    cq('Mathematics', 'Trains & Speed', 'Medium', 'Expected', 1, 'A 150 m long train running at 54 km/h crosses an electric pole in:', '8 sec', '10 sec', '12 sec', '15 sec', 'B', '54 km/h = 15 m/s -> 150/15 = 10 seconds.')
  ];

  // 20-Question Verified / Syllabus-Aligned Current Affairs Quiz Bank (Nov-Dec 2026 & Static CA-linked)
  const caQuestions = [
    cq('Andhra Pradesh Culture and Current Affairs', 'Space & NavIC (2026)', 'Medium', 'Most Important', 1, 'Which navigation satellite was operationalised by ISRO on 3 December 2026 to restore the 4-satellite standalone NavIC constellation?', 'NVS-01', 'NVS-02', 'NVS-03', 'GSAT-24', 'C', 'ISRO operationalised NVS-03 on 3 December 2026 from SDSC-SHAR, Sriharikota.', 'Verified Current Affairs (Dec 2026)'),
    cq('Andhra Pradesh Culture and Current Affairs', 'AP Governance (2026)', 'Medium', 'Most Important', 1, 'Who served as the State Election Commissioner of Andhra Pradesh during the December 2026 Rural & Urban Local Body Elections?', 'Anil Chandra Punetha', 'Nimmagadda Ramesh Kumar', 'Neelam Sawhney', 'K. Vijayanand', 'A', 'APSEC headed by Anil Chandra Punetha completed the 2026 local body elections.', 'Verified Current Affairs (Dec 2026)'),
    cq('Andhra Pradesh Economy', 'AP Budget & Schemes (2026–27)', 'Medium', 'Most Important', 1, 'What is the approximate total outlay of the Andhra Pradesh FY 2026–27 State Budget?', '₹2,65,000 crore', '₹3,32,205 crore', '₹4,10,000 crore', '₹2,15,500 crore', 'B', 'AP’s FY 2026–27 State Budget outlay is ₹3,32,205 crore.', 'Verified Current Affairs (Nov 2026)'),
    cq('Andhra Pradesh Economy', 'AP Welfare Schemes', 'Easy', 'Frequently Tested', 1, 'Under AP’s Thalliki Vandanam scheme, how much annual financial assistance is provided per school-going child?', '₹10,000', '₹12,000', '₹15,000', '₹20,000', 'C', 'Thalliki Vandanam provides ₹15,000/year per eligible student.', 'Verified Current Affairs (Nov 2026)'),
    cq('Andhra Pradesh Economy', 'AP Welfare Schemes', 'Easy', 'Frequently Tested', 1, 'Under AP’s NTR Bharosa Social Security Pension scheme, what is the monthly pension for elderly and widows?', '₹2,000', '₹3,000', '₹4,000', '₹5,000', 'C', 'Enhanced to ₹4,000 per month.', 'Verified Current Affairs (Nov 2026)'),
    cq('Andhra Pradesh Culture and Current Affairs', 'Awards (2026)', 'Medium', 'Most Important', 1, 'Who conferred the National Sports Awards 2026 at Rashtrapati Bhavan on 13 November 2026?', 'Prime Minister Narendra Modi', 'President Droupadi Murmu', 'Vice-President', 'Sports Minister', 'B', 'President Droupadi Murmu conferred the National Sports Awards 2026 on 13 November 2026.', 'Verified Current Affairs (Nov 2026)'),
    cq('Andhra Pradesh Culture and Current Affairs', 'Awards (2026)', 'Hard', 'Expected', 0, 'How many athletes received the Arjuna Award at the National Sports Awards 2026 ceremony on 13 November 2026?', '12', '15', '17', '22', 'C', '17 athletes received the Arjuna Award in November 2026.', 'Verified Current Affairs (Nov 2026)'),
    cq('Andhra Pradesh Culture and Current Affairs', 'Awards (2026)', 'Hard', 'Expected', 0, 'Former 1962 Asian Games footballer I. Arumainayagam received which honour in November 2026?', 'Dronacharya Award', 'Arjuna Lifetime Achievement Award', 'Major Dhyan Chand Khel Ratna', 'Padma Bhushan', 'B', 'I. Arumainayagam received the Arjuna Lifetime Achievement Award.', 'Verified Current Affairs (Nov 2026)'),
    cq('General Science', 'ISRO (2026)', 'Medium', 'Most Important', 1, 'On 27 November 2026, ISRO celebrated the Golden Jubilee (50 years) of which academic research programme?', 'INSPIRE', 'RESPOND', 'YUVIKA', 'UNNATI', 'B', 'ISRO celebrated 50 years of the RESPOND programme with RESPOND Basket 2026.', 'Verified Current Affairs (Nov 2026)'),
    cq('Andhra Pradesh Culture and Current Affairs', 'Appointments (2026)', 'Medium', 'Frequently Tested', 1, 'Who was serving as the Chairman of ISRO during the November 2026 RESPOND Golden Jubilee and Gaganyaan preparations?', 'S. Somanath', 'V. Narayanan', 'K. Sivan', 'A.S. Kiran Kumar', 'B', 'ISRO Chairman V. Narayanan confirmed Gaganyaan readiness in late 2026.', 'Verified Current Affairs (Nov 2026)'),
    cq('Andhra Pradesh Culture and Current Affairs', 'Sports (2026)', 'Medium', 'Expected', 0, 'Which city hosted the 9th edition of the Times of India Sports Awards (TOISA) for the first time in December 2026?', 'Jaipur', 'Dehradun', 'Lucknow', 'Bhopal', 'B', 'Dehradun, Uttarakhand hosted the 9th TOISA in December 2026.', 'Verified Current Affairs (Dec 2026)'),
    cq('Andhra Pradesh Culture and Current Affairs', 'Sports Leadership (2026)', 'Medium', 'Expected', 0, 'Which Olympic shooting medallist was in focus for leading responsibilities at the Indian Olympic Association (IOA) in late 2026?', 'Abhinav Bindra', 'Gagan Narang', 'Rajyavardhan Rathore', 'Vijay Kumar', 'B', 'Gagan Narang led IOA responsibilities in late 2026.', 'Verified Current Affairs (Nov 2026)'),
    cq('Indian Economy', 'Financial Markets (2026)', 'Medium', 'Expected', 0, 'Which regulatory body expanded FPI access to physically settled non-agricultural commodity derivatives in November 2026?', 'RBI', 'SEBI', 'IRDAI', 'NABARD', 'B', 'SEBI approved the expanded commodity derivatives framework in Nov 2026.', 'Verified Current Affairs (Nov 2026)'),
    cq('Andhra Pradesh Culture and Current Affairs', 'Important Dates', 'Easy', 'Most Important', 1, 'Police Commemoration Day is observed every year across India on:', '15 October', '21 October', '26 November', '7 December', 'B', 'Observed on 21 October to honour police martyrs.', 'Verified Current Affairs (Dec 2026)'),
    cq('Andhra Pradesh Culture and Current Affairs', 'Important Dates', 'Easy', 'Most Important', 1, 'Samvidhan Diwas (Constitution Day) is celebrated in India every year on:', '26 January', '15 August', '26 November', '25 January', 'C', 'Constitution was adopted on 26 November 1949.', 'Verified Current Affairs (Dec 2026)'),
    cq('Andhra Pradesh Culture and Current Affairs', 'Important Dates', 'Easy', 'Frequently Tested', 1, 'National Voters Day is celebrated annually on:', '25 January', '26 January', '1 October', '31 October', 'A', 'Marks the foundation of Election Commission of India on 25 Jan 1950.', 'Verified Current Affairs (Dec 2026)'),
    cq('Andhra Pradesh Culture and Current Affairs', 'Important Dates', 'Easy', 'Frequently Tested', 0, 'National Unity Day (Rashtriya Ekta Diwas) on 31 October commemorates the birth anniversary of:', 'Mahatma Gandhi', 'Sardar Vallabhbhai Patel', 'Subhas Chandra Bose', 'Dr. B.R. Ambedkar', 'B', 'Sardar Vallabhbhai Patel’s birthday (31 October).', 'Verified Current Affairs (Dec 2026)'),
    cq('Andhra Pradesh Economy', 'AP Schemes', 'Easy', 'Frequently Tested', 1, 'Under AP’s Deepam 2.0 scheme, how many free LPG cylinders are supplied per year to eligible households?', '2', '3', '4', '6', 'B', '3 free LPG cylinders per year under Deepam 2.0.', 'Verified Current Affairs (Nov 2026)'),
    cq('Andhra Pradesh Economy', 'AP Health Scheme', 'Easy', 'Expected', 1, 'What is the maximum health insurance coverage per family under Dr. NTR Vaidya Seva in Andhra Pradesh?', '₹5 lakh', '₹10 lakh', '₹25 lakh', '₹15 lakh', 'C', 'Up to ₹25 lakh coverage per family.', 'Verified Current Affairs (Nov 2026)'),
    cq('General Science', 'Space & AP', 'Easy', 'Most Important', 1, 'Satish Dhawan Space Centre (SDSC-SHAR) is located in which district of Andhra Pradesh?', 'Visakhapatnam', 'Tirupati', 'Guntur', 'Kakinada', 'B', 'Sriharikota in Tirupati district, Andhra Pradesh.', 'Verified Current Affairs (Dec 2026)')
  ];

  return { maths, caQuestions };
}

export function seedLearningSystem() {
  // 1. Ensure English subject exists
  const engSub = db.prepare("SELECT id FROM subjects WHERE slug = 'english'").get();
  if (!engSub) {
    db.prepare('INSERT INTO subjects (name, name_te, slug, category, topics, description) VALUES (?, ?, ?, ?, ?, ?)')
      .run(
        'English',
        'ఆంగ్ల భాష & వ్యాకరణం',
        'english',
        'Language',
        JSON.stringify(['Parts of Speech', 'Nouns & Pronouns', 'Tenses', 'Subject-Verb Agreement', 'Articles & Prepositions', 'Voice & Narration', 'Error Spotting', 'Vocabulary & Comprehension']),
        'Complete AP Constable English Grammar, Vocabulary & Comprehension course'
      );
  }

  // 2. Seed all 12 Digital Books & Chapters if books table is empty
  const bookCount = db.prepare('SELECT COUNT(*) as c FROM books').get().c;
  if (bookCount === 0) {
    const allBooks = [...booksPart1, ...booksPart2];
    const insertBook = db.prepare(`
      INSERT INTO books (slug, title, title_te, subtitle, subject, category, description, cover_theme, display_order, is_published)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);
    const insertChap = db.prepare(`
      INSERT INTO book_chapters (
        book_id, chapter_number, title, title_te, subtitle, estimated_minutes, status,
        overview, sections_json, solved_examples_json, formulas_json, summary_points_json, revision_notes_json
      ) VALUES (?, ?, ?, ?, ?, ?, 'populated', ?, ?, ?, ?, ?, ?)
    `);

    for (const b of allBooks) {
      const bRes = insertBook.run(b.slug, b.title, b.title_te || '', b.subtitle, b.subject, b.category, b.description, b.cover_theme || 'navy', b.display_order);
      const bookId = bRes.lastInsertRowid;
      for (const ch of b.chapters) {
        insertChap.run(
          bookId,
          ch.chapter_number,
          ch.title,
          ch.title_te || '',
          ch.subtitle || '',
          ch.estimated_minutes || 25,
          ch.overview || '',
          JSON.stringify(ch.sections || []),
          JSON.stringify(ch.solved_examples || []),
          JSON.stringify(ch.formulas || []),
          JSON.stringify(ch.summary_points || []),
          JSON.stringify(ch.revision_notes || [])
        );
      }
    }
  }

  // 3. Seed Learning Lessons (Maths From Zero + English + Reasoning + GK Easy Mode)
  const lessonCount = db.prepare('SELECT COUNT(*) as c FROM learning_lessons').get().c;
  if (lessonCount === 0) {
    const allLessons = [...mathsZeroLessons, ...otherCourseLessons];
    const insertLesson = db.prepare(`
      INSERT INTO learning_lessons (course_type, subject, level, lesson_order, title, subtitle, duration_minutes, content_json, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'populated')
    `);
    for (const l of allLessons) {
      insertLesson.run(
        l.course_type,
        l.subject,
        l.level,
        l.lesson_order,
        l.title,
        l.subtitle || '',
        l.duration_minutes || 20,
        JSON.stringify(l.content || {})
      );
    }
  }

  // 4. Seed English 560 Questions + Extra Maths + 20 CA Questions (if English questions not yet seeded)
  const engQCount = db.prepare("SELECT COUNT(*) as c FROM questions WHERE subject = 'English'").get().c;
  if (engQCount === 0) {
    const engBook = db.prepare("SELECT id FROM books WHERE slug = 'complete-english-grammar-book'").get();
    const engChapters = engBook ? db.prepare('SELECT id, chapter_number FROM book_chapters WHERE book_id = ?').all(engBook.id) : [];
    const engChapMap = new Map(engChapters.map((c) => [c.chapter_number, c.id]));

    const mathBook = db.prepare("SELECT id FROM books WHERE slug = 'complete-arithmetic-book'").get();
    const mathChapters = mathBook ? db.prepare('SELECT id, chapter_number FROM book_chapters WHERE book_id = ?').all(mathBook.id) : [];
    const mathChapMap = new Map(mathChapters.map((c) => [c.chapter_number, c.id]));

    const caBook = db.prepare("SELECT id FROM books WHERE slug = 'complete-current-affairs-book'").get();
    const caChap1 = caBook ? db.prepare('SELECT id FROM book_chapters WHERE book_id = ? ORDER BY chapter_number ASC LIMIT 1').get() : null;

    const insertQ = db.prepare(`
      INSERT INTO questions (
        subject, topic, difficulty, question_text, option_a, option_b, option_c, option_d,
        correct_answer, explanation, question_source, is_verified_pyq, language,
        chapter_id, is_important, concept_tag, question_category
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 'English', ?, ?, ?, ?)
    `);

    const engQuestions = buildEnglishQuestions();
    for (const q of engQuestions) {
      insertQ.run(
        q.subject, q.topic, q.difficulty, q.question_text,
        q.option_a, q.option_b, q.option_c, q.option_d,
        q.correct_answer, q.explanation, q.question_source,
        engChapMap.get(q.chapter_number) || null, q.is_important, q.topic, q.question_category
      );
    }

    const { maths, caQuestions } = buildExtraMathsAndCAQuestions();
    const mathTopicToChap = {
      'Numbers & Division': 1, 'Fractions & BODMAS': 2, 'LCM & HCF': 3,
      'Percentages': 4, 'Ratio & Average': 5, 'Profit & Loss': 6,
      'SI & CI': 7, 'Time & Work': 8, 'Trains & Speed': 8
    };
    for (const q of maths) {
      const chNum = mathTopicToChap[q.topic] || 1;
      insertQ.run(
        q.subject, q.topic, q.difficulty, q.question_text,
        q.option_a, q.option_b, q.option_c, q.option_d,
        q.correct_answer, q.explanation, q.question_source,
        mathChapMap.get(chNum) || null, q.is_important, q.topic, q.question_category
      );
    }

    const insertedCaIds = [];
    for (const q of caQuestions) {
      const res = insertQ.run(
        q.subject, q.topic, q.difficulty, q.question_text,
        q.option_a, q.option_b, q.option_c, q.option_d,
        q.correct_answer, q.explanation, q.question_source,
        caChap1?.id || null, q.is_important, q.topic, q.question_category
      );
      insertedCaIds.push(res.lastInsertRowid);
    }

    // Upgrade Daily Current Affairs Quiz to a full 20-question quiz!
    if (insertedCaIds.length >= 20) {
      const dailyQz = db.prepare("SELECT id FROM current_affairs_quizzes WHERE quiz_type = 'daily' LIMIT 1").get();
      if (dailyQz) {
        db.prepare('UPDATE current_affairs_quizzes SET title = ?, question_ids = ? WHERE id = ?')
          .run('Daily 20-Question Current Affairs Quiz', JSON.stringify(insertedCaIds.slice(0, 20)), dailyQz.id);
      } else {
        db.prepare('INSERT INTO current_affairs_quizzes (title, quiz_type, quiz_date, question_ids) VALUES (?, ?, ?, ?)')
          .run('Daily 20-Question Current Affairs Quiz', 'daily', '2026-12-06', JSON.stringify(insertedCaIds.slice(0, 20)));
      }
    }
  }

  // 5. Link existing unlinked questions to matching Book Chapters so every book chapter has question banks
  const unlinked = db.prepare('SELECT id, subject, topic, difficulty FROM questions WHERE chapter_id IS NULL').all();
  if (unlinked.length > 0) {
    const books = db.prepare('SELECT id, slug, subject FROM books').all();
    const chapsByBook = new Map();
    for (const b of books) {
      chapsByBook.set(b.slug, db.prepare('SELECT id, chapter_number, title FROM book_chapters WHERE book_id = ? ORDER BY chapter_number ASC').all(b.id));
    }

    const subjToBookSlug = {
      'Mathematics': 'complete-arithmetic-book',
      'Mental Ability and Reasoning': 'complete-reasoning-book',
      'General Science': 'complete-general-science-book',
      'Physics': 'complete-general-science-book',
      'Chemistry': 'complete-general-science-book',
      'Biology': 'complete-general-science-book',
      'Indian History': 'complete-indian-history-book',
      'Indian Geography': 'complete-indian-geography-book',
      'Indian Polity': 'complete-indian-polity-book',
      'Indian Economy': 'complete-indian-economy-book',
      'Andhra Pradesh History': 'complete-ap-gk-book',
      'Andhra Pradesh Geography': 'complete-ap-gk-book',
      'Andhra Pradesh Economy': 'complete-ap-gk-book',
      'Andhra Pradesh Culture and Current Affairs': 'complete-ap-gk-book'
    };

    const updQ = db.prepare('UPDATE questions SET chapter_id = ?, question_category = ?, is_important = ? WHERE id = ?');
    unlinked.forEach((q, idx) => {
      const slug = subjToBookSlug[q.subject];
      const chaps = slug ? chapsByBook.get(slug) : null;
      if (chaps && chaps.length > 0) {
        let targetChap = chaps[idx % chaps.length];
        // Smart match for General Science sub-disciplines
        if (q.subject === 'Physics') targetChap = chaps[idx % 2];
        else if (q.subject === 'Chemistry') targetChap = chaps[2];
        else if (q.subject === 'Biology') targetChap = chaps[3 + (idx % 2)];
        else if (q.subject === 'Andhra Pradesh History') targetChap = chaps[idx % 3];
        else if (q.subject === 'Andhra Pradesh Geography') targetChap = chaps[3] || chaps[0];
        else if (q.subject === 'Andhra Pradesh Economy') targetChap = chaps[4] || chaps[0];
        else if (q.subject === 'Andhra Pradesh Culture and Current Affairs') targetChap = chaps[5] || chaps[0];

        const cat = q.difficulty === 'Easy' ? 'Basic' : q.difficulty === 'Hard' ? 'Advanced' : (idx % 3 === 0 ? 'Frequently Tested' : 'Intermediate');
        const imp = idx % 5 === 0 ? 1 : 0;
        updQ.run(targetChap.id, cat, imp, q.id);
      }
    });
  }

  // 6. Expand Mock Test Library with 20-Q, 50-Q, 100-Q, Weekly, Final Simulation & Chapter-Wise Tests
  db.prepare("UPDATE tests SET test_format = '200_q' WHERE category = 'full_mock' AND (test_format IS NULL OR test_format = 'standard')").run();

  const extraTestCount = db.prepare("SELECT COUNT(*) as c FROM tests WHERE test_format IN ('20_q', '50_q', '100_q', 'weekly', 'final_simulation', 'chapter_wise')").get().c;
  if (extraTestCount === 0) {
    const allQIds = db.prepare('SELECT id, subject, chapter_id FROM questions').all();
    const allIds = allQIds.map((r) => r.id);
    const engIds = allQIds.filter((q) => q.subject === 'English').map((q) => q.id);
    const mathIds = allQIds.filter((q) => q.subject === 'Mathematics').map((q) => q.id);
    const reasonIds = allQIds.filter((q) => q.subject === 'Mental Ability and Reasoning').map((q) => q.id);

    const insertTest = db.prepare(`
      INSERT INTO tests (
        title, title_te, category, sub_category, subject, difficulty, description,
        total_questions, total_marks, duration_minutes, negative_marking,
        is_published, scheduled_at, source_label, question_ids, test_format, chapter_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0.0, 1, NULL, 'Syllabus-Aligned Model Test', ?, ?, ?)
    `);

    const pick = (arr, n, offset = 0) => {
      const res = [];
      for (let i = 0; i < Math.min(n, arr.length); i++) {
        res.push(arr[(offset + i * 7) % arr.length]);
      }
      return [...new Set(res)].slice(0, n);
    };

    // 20-Question Quick Tests
    const q20Configs = [
      ['20-Question Quick Sprint: English Grammar', 'English', 'Easy', pick(engIds, 20, 1)],
      ['20-Question Quick Sprint: Arithmetic Basics', 'Mathematics', 'Easy', pick(mathIds, 20, 2)],
      ['20-Question Quick Sprint: Reasoning Speed', 'Mental Ability and Reasoning', 'Medium', pick(reasonIds, 20, 3)],
      ['20-Question Quick Sprint: Mixed Prelims', 'Mixed', 'Medium', pick(allIds, 20, 11)]
    ];
    for (const [title, subj, diff, ids] of q20Configs) {
      if (ids.length > 0) insertTest.run(title, '', 'practice', '20-Question Quick Test', subj, diff, `Rapid 20-question speed test on ${subj}.`, ids.length, ids.length, 20, JSON.stringify(ids), '20_q', null);
    }

    // 50-Question Sectional Tests
    const q50Configs = [
      ['50-Question Sectional Test: English Complete', 'English', 'Medium', pick(engIds, 50, 5)],
      ['50-Question Sectional Test: General Studies Mix', 'General Studies', 'Medium', pick(allIds, 50, 19)],
      ['50-Question Sectional Test: Maths & Reasoning', 'Aptitude', 'Medium', [...pick(mathIds, 25, 0), ...pick(reasonIds, 25, 0)]]
    ];
    for (const [title, subj, diff, ids] of q50Configs) {
      if (ids.length > 0) insertTest.run(title, '', 'practice', '50-Question Sectional Test', subj, diff, `Focused 50-question assessment on ${subj}.`, ids.length, ids.length, 45, JSON.stringify(ids), '50_q', null);
    }

    // 100-Question Mini Mocks
    insertTest.run('100-Question Mini Mock Test 01 (Balanced Prelims)', '', 'practice', '100-Question Mini Mock', 'All Subjects', 'Medium', 'Half-length 100-question AP Constable Prelims simulation.', 100, 100, 90, JSON.stringify(pick(allIds, 100, 23)), '100_q', null);
    insertTest.run('100-Question Mini Mock Test 02 (High-Yield Revision)', '', 'practice', '100-Question Mini Mock', 'All Subjects', 'Hard', 'High-yield 100-question revision simulation.', 100, 100, 90, JSON.stringify(pick(allIds, 100, 41)), '100_q', null);

    // Weekly Examinations
    for (let w = 1; w <= 4; w++) {
      const ids = pick(allIds, 100, w * 31);
      insertTest.run(`Weekly Examination — Week 0${w}`, '', 'practice', 'Weekly Examination', 'All Subjects', w <= 2 ? 'Medium' : 'Hard', `Scheduled Sunday Weekly Examination #0${w} covering full syllabus.`, ids.length, ids.length, 90, JSON.stringify(ids), 'weekly', null);
    }

    // Final Examination Simulations (200 Questions)
    for (let f = 1; f <= 3; f++) {
      const ids = pick(allIds, 200, f * 53);
      insertTest.run(`Final Examination Simulation #0${f} (31 Jan 2027 Target)`, '', 'full_mock', 'Final Simulation', 'All Subjects', 'Hard', `Grand 200-question final dress-rehearsal examination #0${f} for 31 Jan 2027 target.`, ids.length, ids.length, 180, JSON.stringify(ids), 'final_simulation', null);
    }

    // Chapter-Wise Tests for populated chapters that have >= 5 linked questions
    const chapters = db.prepare(`
      SELECT bc.id, bc.chapter_number, bc.title, b.subject
      FROM book_chapters bc
      JOIN books b ON bc.book_id = b.id
      ORDER BY b.display_order ASC, bc.chapter_number ASC
    `).all();

    const updChapTest = db.prepare('UPDATE book_chapters SET chapter_test_id = ? WHERE id = ?');
    for (const ch of chapters) {
      const chQIds = allQIds.filter((q) => q.chapter_id === ch.id).map((q) => q.id).slice(0, 20);
      if (chQIds.length >= 5) {
        const res = insertTest.run(
          `Chapter Test: ${ch.title}`,
          '',
          'practice',
          'Chapter-Wise Test',
          ch.subject,
          'Medium',
          `Chapter-wise assessment for "${ch.title}" (${ch.subject}).`,
          chQIds.length,
          chQIds.length,
          Math.max(10, chQIds.length),
          JSON.stringify(chQIds),
          'chapter_wise',
          ch.id
        );
        updChapTest.run(res.lastInsertRowid, ch.id);
      }
    }
  }
}
