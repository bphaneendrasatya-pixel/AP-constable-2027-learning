// Complete "MATHS FROM ZERO" curriculum: Level 0 (10) + Level 1 (10) + Level 2 (16) + Level 3 (8) = 44 full lessons
// Every lesson follows A-H: What is it, Why use it, Simple Example, Step-by-Step, Shortcut, 5 Easy Practice Qs, 10 Exam Qs, Revision.

function makeLesson(level, order, title, subtitle, cfg) {
  return {
    course_type: 'maths_from_zero',
    subject: 'Mathematics',
    level,
    lesson_order: order,
    title,
    subtitle,
    duration_minutes: cfg.duration || 20,
    content: {
      what_is_it: cfg.what_is_it,
      why_use_it: cfg.why_use_it,
      simple_example: cfg.simple_example,
      step_by_step: cfg.step_by_step,
      solved_examples: cfg.solved_examples || [],
      shortcut: cfg.shortcut,
      visual_diagram: cfg.visual_diagram || null,
      easy_practice: cfg.easy_practice,
      exam_test: cfg.exam_test,
      revision: cfg.revision
    }
  };
}

// Helper to build clean, mathematically verified MCQs for lessons when paired with specific handcrafted questions
function mcq(q, a, b, c, d, ans, exp) {
  return { question: q, options: { A: String(a), B: String(b), C: String(c), D: String(d) }, correct: ans, explanation: exp };
}

export const mathsZeroLessons = [
  // ================= LEVEL 0 – BASIC FOUNDATION (10 LESSONS) =================
  makeLesson(0, 1, 'Understanding Numbers', 'Digits 0–9, natural numbers, whole numbers & comparing sizes', {
    what_is_it: 'Numbers are symbols we use to count things and measure amounts. All numbers in the world are built from just 10 digits: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.',
    why_use_it: 'You use numbers every day to check your phone battery, count ₹100 notes, read bus numbers, and check your exam marks out of 200.',
    simple_example: 'Imagine 3 baskets of mangoes. Basket A has 0 mangoes (empty), Basket B has 5 mangoes, Basket C has 12 mangoes. Natural counting starts at 1, 2, 3... When we add 0 (empty basket), they are called Whole Numbers (0, 1, 2, 3...).',
    step_by_step: [
      'Step 1: Look at how many digits a number has. A 3-digit number (like 105) is ALWAYS bigger than a 2-digit number (like 99).',
      'Step 2: If both have the same number of digits, compare from the LEFTMOST digit first. Between 452 and 481, both start with 4, so look at the next digit: 8 is bigger than 5, so 481 > 452.'
    ],
    solved_examples: [
      { q: 'Which is bigger: 398 or 401?', steps: ['Both have 3 digits.', 'Compare leftmost digit: 4 > 3.'], a: '401 is bigger.' },
      { q: 'What is the smallest 1-digit Natural number?', steps: ['Counting starts from 1 (0 is a Whole number, not Natural).'], a: '1' }
    ],
    shortcut: 'More digits = Bigger number! Same digits = Check from Left to Right.',
    visual_diagram: { type: 'number_line', min: 0, max: 10, highlight: 5 },
    easy_practice: [
      mcq('Which number is the largest?', '89', '104', '98', '75', 'B', '104 has 3 digits, while all others have only 2 digits.'),
      mcq('Which is the smallest whole number?', '1', '0', '10', '2', 'B', 'Whole numbers start from 0 (0, 1, 2, 3...).'),
      mcq('How many single digits exist in mathematics?', '9', '10', '8', '11', 'B', 'The 10 digits are 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.'),
      mcq('Which symbol correctly compares 25 and 19?', '25 < 19', '25 = 19', '25 > 19', 'None', 'C', '25 is greater than 19, so we write 25 > 19.'),
      mcq('Natural numbers start from which number?', '0', '1', '-1', '2', 'B', 'Natural (counting) numbers start at 1.')
    ],
    exam_test: [
      mcq('What is the difference between the largest 3-digit number and smallest 3-digit number?', '899', '900', '999', '100', 'A', 'Largest 3-digit = 999, Smallest 3-digit = 100. 999 - 100 = 899.'),
      mcq('How many 2-digit numbers are there in total (from 10 to 99)?', '89', '90', '91', '88', 'B', '99 - 10 + 1 = 90 two-digit numbers.'),
      mcq('Form the smallest 4-digit number using digits 3, 0, 7, 1 without repeating:', '0137', '1037', '1307', '3017', 'B', 'Never put 0 first (0137 is 3-digit). Put smallest non-zero digit 1 first, then 0, 3, 7 -> 1037.'),
      mcq('Form the largest 3-digit number using 4, 9, 2:', '492', '924', '942', '294', 'C', 'Arrange digits from biggest to smallest: 9, 4, 2 -> 942.'),
      mcq('Which statement is TRUE?', 'Every natural number is a whole number', 'Every whole number is a natural number', '0 is a natural number', '1 is the smallest whole number', 'A', 'Natural numbers (1,2,3...) are all inside Whole numbers (0,1,2,3...).'),
      mcq('Successor of 999 is:', '998', '1000', '1001', '900', 'B', 'Successor means +1: 999 + 1 = 1000.'),
      mcq('Predecessor of 1,000 is:', '1001', '990', '999', '900', 'C', 'Predecessor means -1: 1000 - 1 = 999.'),
      mcq('Which number lies exactly halfway between 20 and 30?', '24', '25', '26', '22', 'B', '(20 + 30) ÷ 2 = 25.'),
      mcq('In 5,642 and 5,624, which is smaller?', '5,642', '5,624', 'Both equal', 'Cannot say', 'B', 'Compare tens place: 2 < 4, so 5,624 is smaller.'),
      mcq('What is the sum of the smallest 2-digit number and largest 1-digit number?', '18', '19', '20', '11', 'B', 'Smallest 2-digit = 10, Largest 1-digit = 9 -> 10 + 9 = 19.')
    ],
    revision: ['10 digits: 0 to 9.', 'Natural = 1, 2, 3... | Whole = 0, 1, 2, 3...', 'Successor = +1 | Predecessor = -1.']
  }),

  makeLesson(0, 2, 'Counting & Skip Counting', 'Counting forward, backward, and in groups of 2s, 5s, and 10s', {
    what_is_it: 'Counting means finding how many items are in a group. Skip counting means jumping by equal steps (like 5, 10, 15, 20) to count much faster.',
    why_use_it: 'When counting ₹10 notes or ₹5 coins in a shop, you skip count by 10s or 5s instead of counting 1 by 1!',
    simple_example: 'Suppose you have six ₹10 notes. Instead of counting 1 to 60, skip count by 10s: 10, 20, 30, 40, 50, 60. Total = ₹60!',
    step_by_step: [
      'Step 1: Identify the jump size (e.g., +5 each step).',
      'Step 2: Add the jump size to the previous number repeatedly.'
    ],
    solved_examples: [
      { q: 'You have seven ₹5 coins. How much money is that?', steps: ['Count by 5s seven times: 5, 10, 15, 20, 25, 30, 35.'], a: '₹35' }
    ],
    shortcut: 'Counting by 10s simply increases the tens digit by 1 each step!',
    visual_diagram: { type: 'number_line', min: 0, max: 20, highlight: 10 },
    easy_practice: [
      mcq('What comes next in 5, 10, 15, 20, ___?', '22', '24', '25', '30', 'C', 'We are adding 5 each time: 20 + 5 = 25.'),
      mcq('What comes next in 10, 20, 30, ___?', '35', '40', '50', '31', 'B', 'Skip counting by 10s gives 40.'),
      mcq('Count backwards by 2s: 14, 12, 10, ___?', '9', '8', '6', '11', 'B', 'Subtract 2 each step: 10 - 2 = 8.'),
      mcq('How many ₹10 notes make ₹90?', '8', '9', '10', '7', 'B', 'Nine groups of 10 equal 90.'),
      mcq('What comes just before 500?', '498', '499', '501', '490', 'B', '500 - 1 = 499.')
    ],
    exam_test: [
      mcq('How many integers are there from 15 to 25 (both included)?', '10', '11', '9', '12', 'B', '25 - 15 + 1 = 11 integers.'),
      mcq('Skip count by 4s from 12: 12, 16, 20, ___, 28.', '22', '24', '25', '26', 'B', '20 + 4 = 24.'),
      mcq('If a runner completes 3 rounds of a 400 m track, total distance is:', '800 m', '1000 m', '1200 m', '1600 m', 'C', '400 + 400 + 400 = 1200 m.'),
      mcq('Find the missing number: 95, 90, 85, ___, 75.', '82', '80', '78', '81', 'B', 'Subtract 5 each time: 85 - 5 = 80.'),
      mcq('How many ₹50 notes make ₹500?', '5', '8', '10', '12', 'C', '10 notes of ₹50 equal ₹500.'),
      mcq('How many numbers between 1 and 50 end with digit 5?', '4', '5', '6', '10', 'B', 'They are 5, 15, 25, 35, 45 (5 numbers).'),
      mcq('What is the 6th number when counting by 3s starting from 3?', '15', '18', '21', '12', 'B', '3, 6, 9, 12, 15, 18 -> 18.'),
      mcq('Which number is 3 steps after 99?', '101', '102', '103', '100', 'B', '99 + 3 = 102.'),
      mcq('How many dozens are in 36 bananas?', '2', '3', '4', '6', 'B', '1 dozen = 12. 12, 24, 36 -> 3 dozens.'),
      mcq('What is 10 less than 205?', '195', '185', '215', '190', 'A', '205 - 10 = 195.')
    ],
    revision: ['Count forward (+), backward (-), and in groups (2s, 5s, 10s).', 'Count inclusive range with (Last - First + 1).']
  }),

  makeLesson(0, 3, 'Place Values & Face Value', 'Ones, Tens, Hundreds, Thousands, Lakhs & Crores made crystal clear', {
    what_is_it: 'Every digit in a number has a Face Value (what it looks like) and a Place Value (what its chair/position is worth).',
    why_use_it: 'Reading large budgets (like ₹3,32,205 crore) or population numbers requires understanding place value.',
    simple_example: 'In 542, the digit 5 sits in the Hundreds chair. Its Face Value is just 5, but its Place Value is 5 × 100 = 500 (five ₹100 notes!).',
    step_by_step: [
      'Step 1: Start from the RIGHTMOST digit: Ones (×1), Tens (×10), Hundreds (×100), Thousands (×1,000), Ten Thousands (×10,000), Lakhs (×1,00,000).',
      'Step 2: Multiply the digit by its chair value to get Place Value.'
    ],
    solved_examples: [
      { q: 'Find the place value of 7 in 4,782.', steps: ['Right to left: 2 (Ones), 8 (Tens), 7 (Hundreds).', 'Place value = 7 × 100 = 700.'], a: '700' }
    ],
    shortcut: 'Write the digit and replace all digits to its RIGHT with zeros! In 4,782, after 7 there are 2 digits -> 700!',
    easy_practice: [
      mcq('What is the place value of 6 in 364?', '6', '60', '600', '36', 'B', '6 is in the Tens place -> 60.'),
      mcq('What is the face value of 9 in 9,412?', '9000', '900', '9', '90', 'C', 'Face value is always the digit itself -> 9.'),
      mcq('Which digit is in the Thousands place in 8,345?', '3', '4', '5', '8', 'D', '8 is in Thousands place (8,000).'),
      mcq('Expanded form of 507 is:', '500 + 70', '500 + 7', '50 + 7', '5000 + 7', 'B', '5 hundreds + 0 tens + 7 ones = 500 + 7.'),
      mcq('How many zeros are in 1 Lakh?', '4', '5', '6', '7', 'B', '1 Lakh = 1,00,000 (5 zeros).')
    ],
    exam_test: [
      mcq('Find the difference between the place value and face value of 5 in 3,542:', '495', '500', '490', '5', 'A', 'Place value = 500, Face value = 5. 500 - 5 = 495.'),
      mcq('What is the sum of the place values of both 4s in 4,240?', '4040', '4400', '4004', '8', 'A', '4000 + 40 = 4040.'),
      mcq('1 Crore equals how many Lakhs?', '10', '100', '1000', '50', 'B', '1 Crore = 100 Lakhs.'),
      mcq('Which number equals 7 thousands + 4 hundreds + 9 ones?', '749', '7490', '7409', '7049', 'C', '7000 + 400 + 0 + 9 = 7,409.'),
      mcq('In 6,28,419, which digit is in the Ten-Thousands place?', '6', '2', '8', '4', 'B', '6(Lakhs), 2(Ten-Thousands), 8(Thousands).'),
      mcq('How many tens make 300?', '3', '30', '300', '10', 'B', '300 ÷ 10 = 30 tens.'),
      mcq('Place value of 0 in any number is always:', '10', '1', '0', '100', 'C', '0 multiplied by any place value is 0.'),
      mcq('1 Million is equal to how many Lakhs?', '1 Lakh', '10 Lakhs', '100 Lakhs', '5 Lakhs', 'B', '1 Million = 10,00,000 = 10 Lakhs.'),
      mcq('Find the product of place value of 2 and face value of 3 in 243:', '600', '60', '203', '243', 'A', 'Place value of 2 = 200; Face value of 3 = 3; 200 × 3 = 600.'),
      mcq('Write in digits: Forty-five thousand six hundred twelve:', '45,621', '45,612', '4,5612', '45,012', 'B', '45,000 + 600 + 12 = 45,612.')
    ],
    revision: ['Face Value = Digit itself.', 'Place Value = Digit followed by zeros for digits to its right.', '1 Lakh = 1,00,000 | 1 Million = 10 Lakhs | 1 Crore = 100 Lakhs.']
  }),

  makeLesson(0, 4, 'Addition From Zero', 'Adding single digits, carry-over addition, and fast mental addition', {
    what_is_it: 'Addition (+) means putting two or more groups together to find the total.',
    why_use_it: 'When you buy a notebook for ₹35 and a pen for ₹18, addition tells you the total bill.',
    simple_example: 'You have ₹28 in your pocket and receive ₹15 more. Add ones first: 8 + 5 = 13 (write 3, carry 1 ten). Add tens: 2 + 1 + 1(carry) = 4. Total = ₹43!',
    step_by_step: [
      'Step 1: Write numbers one below the other aligned by the right side (Ones under Ones, Tens under Tens).',
      'Step 2: Add from RIGHT to LEFT. Whenever a column total is 10 or more, write the right digit and carry the left digit to the next column.'
    ],
    solved_examples: [
      { q: 'Add 267 + 158', steps: ['Ones: 7+8 = 15 (write 5, carry 1).', 'Tens: 6+5+1 = 12 (write 2, carry 1).', 'Hundreds: 2+1+1 = 4.'], a: '425' }
    ],
    shortcut: 'Split and Add! For 48 + 37: Add 48 + 30 = 78, then 78 + 7 = 85!',
    easy_practice: [
      mcq('24 + 15 = ?', '38', '39', '40', '29', 'B', '20+10=30 and 4+5=9 -> 39.'),
      mcq('18 + 7 = ?', '24', '25', '26', '23', 'B', '18 + 2 = 20, plus remaining 5 = 25.'),
      mcq('45 + 55 = ?', '90', '100', '110', '95', 'B', '45 + 55 = 100.'),
      mcq('120 + 80 = ?', '180', '190', '200', '210', 'C', '120 + 80 = 200.'),
      mcq('39 + 0 = ?', '0', '39', '390', '40', 'B', 'Adding 0 keeps the number unchanged.')
    ],
    exam_test: [
      mcq('456 + 378 = ?', '824', '834', '734', '844', 'B', '6+8=14 (4,c1); 5+7+1=13 (3,c1); 4+3+1=8 -> 834.'),
      mcq('1,250 + 750 + 425 = ?', '2,325', '2,425', '2,525', '2,225', 'B', '1250 + 750 = 2000; 2000 + 425 = 2,425.'),
      mcq('A shopkeeper earned ₹485 in morning and ₹635 in evening. Total earnings:', '₹1,110', '₹1,120', '₹1,020', '₹1,220', 'B', '485 + 635 = 1,120.'),
      mcq('Find the sum of first five even numbers (2 + 4 + 6 + 8 + 10):', '25', '30', '32', '28', 'B', '2+8=10, 4+6=10, +10 = 30.'),
      mcq('999 + 99 + 9 = ?', '1,107', '1,097', '1,117', '1,007', 'A', '(1000-1)+(100-1)+(10-1) = 1110 - 3 = 1,107.'),
      mcq('What must be added to 345 to get 500?', '145', '155', '165', '255', 'B', '345 + 55 = 400, + 100 = 500 -> 155.'),
      mcq('34 + 66 + 48 + 52 = ?', '190', '200', '210', '180', 'B', '(34+66) + (48+52) = 100 + 100 = 200.'),
      mcq('2,345 + 1,005 = ?', '3,340', '3,350', '3,450', '3,250', 'B', '2345 + 1005 = 3,350.'),
      mcq('Raju scored 78 in Maths, 65 in English, 82 in GK. Total marks:', '215', '225', '235', '220', 'B', '78 + 82 = 160; 160 + 65 = 225.'),
      mcq('198 + 204 = ?', '392', '402', '412', '398', 'B', '200 - 2 + 200 + 4 = 402.')
    ],
    revision: ['Always align digits from the right.', 'Pair numbers that add to 10 or 100 (like 34+66=100) for instant mental addition.']
  }),

  makeLesson(0, 5, 'Subtraction From Zero', 'Taking away, borrowing cleanly, and checking answers with addition', {
    what_is_it: 'Subtraction (-) means taking away from a group or finding the difference between two numbers.',
    why_use_it: 'When you give ₹500 for a ₹340 purchase, subtraction tells you that the shopkeeper must return ₹160.',
    simple_example: 'You have 42 chocolates and give 17 to friends. Ones column: 2 is smaller than 7, so borrow 1 ten (10) from 4! 4 becomes 3, and 2 becomes 12. Now 12 - 7 = 5, and 3 - 1 = 2. Left = 25!',
    step_by_step: [
      'Step 1: Always put the BIGGER number on top.',
      'Step 2: Subtract from Right to Left. If top digit is smaller, borrow 1 from the left neighbour (worth 10 in your column).'
    ],
    solved_examples: [
      { q: '500 - 164', steps: ['Think: 499 - 164 = 335, then add 1 back = 336! (Zero-borrow trick!)'], a: '336' }
    ],
    shortcut: 'Subtracting from 1000 or 500? Subtract 1 from BOTH numbers! 1000 - 347 becomes 999 - 346 = 653 (NO borrowing needed!).',
    easy_practice: [
      mcq('38 - 14 = ?', '24', '26', '22', '52', 'A', '30-10=20 and 8-4=4 -> 24.'),
      mcq('50 - 25 = ?', '20', '25', '35', '15', 'B', '50 - 25 = 25.'),
      mcq('42 - 17 = ?', '35', '25', '24', '26', 'B', '42 - 10 = 32, 32 - 7 = 25.'),
      mcq('100 - 35 = ?', '75', '65', '55', '60', 'B', '65 + 35 = 100.'),
      mcq('84 - 0 = ?', '0', '84', '83', '85', 'B', 'Subtracting 0 leaves the number unchanged.')
    ],
    exam_test: [
      mcq('1,000 - 463 = ?', '537', '547', '637', '527', 'A', '999 - 462 = 537.'),
      mcq('725 - 389 = ?', '346', '336', '436', '326', 'B', '389 + 11 = 400; 725 - 400 = 325; 325 + 11 = 336.'),
      mcq('You pay ₹2,000 for items costing ₹1,375. Balance received:', '₹625', '₹725', '₹635', '₹525', 'A', '2000 - 1375 = 625.'),
      mcq('How much is 904 less 458?', '446', '456', '546', '436', 'A', '904 - 458 = 446.'),
      mcq('What should be subtracted from 600 to get 275?', '325', '335', '425', '315', 'A', '600 - 275 = 325.'),
      mcq('A bus has 52 seats; 37 passengers are seated. Empty seats:', '15', '14', '16', '25', 'A', '52 - 37 = 15.'),
      mcq('5,432 - 2,678 = ?', '2,754', '2,854', '2,764', '3,754', 'A', '2678 + 2754 = 5432.'),
      mcq('800 - 299 = ?', '501', '499', '511', '601', 'A', '800 - 300 + 1 = 501.'),
      mcq('Difference between 10,000 and 999:', '9,001', '9,101', '8,999', '9,011', 'A', '10000 - 1000 + 1 = 9,001.'),
      mcq('Check: If A - 45 = 128, find A:', '83', '173', '163', '183', 'B', 'A = 128 + 45 = 173.')
    ],
    revision: ['Check subtraction by adding back: Answer + Subtracted = Top Number.', '999-trick eliminates borrowing from zeros!']
  }),

  makeLesson(0, 6, 'Multiplication From Zero', 'Repeated addition, 1-digit & 2-digit multiplication, and zero/10s rules', {
    what_is_it: 'Multiplication (×) is simply fast repeated addition of the same number.',
    why_use_it: 'If 1 pen costs ₹12 and you buy 8 pens, instead of adding 12 eight times, multiplication gives 12 × 8 = ₹96 instantly.',
    simple_example: '4 boxes each have 6 apples. Total apples = 6 + 6 + 6 + 6 = 4 × 6 = 24 apples.',
    step_by_step: [
      'Step 1: To multiply 23 × 14, first multiply 23 × 4 = 92.',
      'Step 2: Next multiply 23 × 10 = 230 (put a 0 in the ones place!).',
      'Step 3: Add both rows: 92 + 230 = 322.'
    ],
    solved_examples: [
      { q: 'Multiply 35 × 12', steps: ['Break 12 into 10 + 2.', '35 × 10 = 350.', '35 × 2 = 70.', '350 + 70 = 420.'], a: '420' }
    ],
    shortcut: 'To multiply any number by 10, 100, or 1000, simply attach 1, 2, or 3 zeros! To multiply by 5, multiply by 10 and halve it!',
    easy_practice: [
      mcq('7 × 6 = ?', '36', '42', '48', '35', 'B', '7 sixes = 42.'),
      mcq('15 × 10 = ?', '150', '105', '1500', '25', 'A', 'Attach one zero: 150.'),
      mcq('24 × 0 = ?', '24', '1', '0', '240', 'C', 'Anything multiplied by 0 equals 0.'),
      mcq('12 × 5 = ?', '50', '60', '55', '65', 'B', '12 × 10 = 120, half is 60.'),
      mcq('9 × 8 = ?', '64', '72', '81', '63', 'B', '9 × 8 = 72.')
    ],
    exam_test: [
      mcq('25 × 16 = ?', '350', '400', '425', '380', 'B', '25 × 4 × 4 = 100 × 4 = 400.'),
      mcq('48 × 5 = ?', '240', '220', '250', '230', 'A', '48 ÷ 2 = 24, attach 0 -> 240.'),
      mcq('36 × 11 = ?', '386', '396', '376', '406', 'B', '36 × 10 + 36 = 360 + 36 = 396.'),
      mcq('A book has 18 chapters with 25 pages each. Total pages:', '400', '450', '420', '360', 'B', '18 × 25 = 9 × 50 = 450.'),
      mcq('125 × 8 = ?', '800', '1000', '1200', '900', 'B', '125 × 8 = 1,000 (memorize this useful pair!).'),
      mcq('19 × 15 = ?', '275', '285', '295', '265', 'B', '20 × 15 - 15 = 300 - 15 = 285.'),
      mcq('304 × 20 = ?', '6,080', '6,040', '6,800', '6,020', 'A', '304 × 2 = 608, attach 0 -> 6,080.'),
      mcq('If 1 kg rice costs ₹54, what is the cost of 12 kg?', '₹628', '₹648', '₹658', '₹638', 'B', '54 × 10 + 54 × 2 = 540 + 108 = ₹648.'),
      mcq('99 × 45 = ?', '4,455', '4,445', '4,545', '4,355', 'A', '(100 - 1) × 45 = 4500 - 45 = 4,455.'),
      mcq('14 × 14 = ?', '186', '196', '176', '169', 'B', '14² = 196.')
    ],
    revision: ['Any number × 0 = 0 | Any number × 1 = same number.', 'Useful pairs: 25×4=100, 125×8=1000.']
  }),

  makeLesson(0, 7, 'Zero-Level Division Class', 'Chocolates sharing, repeated subtraction, long division, remainders & decimal division', {
    duration: 30,
    what_is_it: 'Division (÷) means sharing a total equally among friends, or finding how many equal groups fit inside a number.',
    why_use_it: 'Suppose 4 friends share a ₹200 auto fare equally, or you want to find how many days ₹600 will last if you spend ₹50 per day.',
    simple_example: 'You have 12 chocolates and 3 friends. Give 1 chocolate to each friend in each round: Round 1 uses 3 (9 left), Round 2 uses 3 (6 left), Round 3 uses 3 (3 left), Round 4 uses 3 (0 left). Each friend gets 4 chocolates! So 12 ÷ 3 = 4.',
    step_by_step: [
      'Step 1 (Single-digit): For 84 ÷ 4 -> Divide 8 by 4 (= 2), then divide 4 by 4 (= 1) -> Answer = 21.',
      'Step 2 (Long division with remainder): For 75 ÷ 4 -> 4 fits into 7 one time (1), remainder 7-4=3. Bring down 5 -> 35. 4 × 8 = 32, remainder 35-32 = 3. Answer = 18 Remainder 3.',
      'Step 3 (Decimal division): Want exact answer for 75 ÷ 4? Put a decimal point and attach 0 to remainder 3 -> 30. 4 × 7 = 28 (rem 2), attach 0 -> 20, 4 × 5 = 20 -> 18.75!'
    ],
    solved_examples: [
      { q: 'Share 20 chocolates among 4 friends equally.', steps: ['How many 4s make 20? 4 × 5 = 20.'], a: '5 chocolates each (20 ÷ 4 = 5)' },
      { q: 'Divide 96 by 8.', steps: ['8 into 9 goes 1 time (rem 1).', 'Bring down 6 -> 16.', '8 into 16 goes 2 times.'], a: '12' },
      { q: 'Divide 156 by 12.', steps: ['12 into 15 goes 1 time (rem 3).', 'Bring down 6 -> 36.', '12 × 3 = 36.'], a: '13' },
      { q: 'Divide 29 by 5 with remainder AND as decimal.', steps: ['5 × 5 = 25, remainder = 29 - 25 = 4.', 'Decimal: 4 becomes 4.0 -> 40 ÷ 5 = 8 -> 5.8.'], a: '5 Remainder 4 (or 5.8)' }
    ],
    shortcut: 'To divide by 5: Multiply the number by 2 and put a decimal 1 digit from the right! Example: 42 ÷ 5 -> 42 × 2 = 84 -> 8.4!',
    visual_diagram: { type: 'division_chocolates', total: 12, groups: 3 },
    easy_practice: [
      mcq('12 chocolates shared equally among 3 friends gives each friend:', '3', '4', '5', '6', 'B', '12 ÷ 3 = 4 because 3 × 4 = 12.'),
      mcq('20 ÷ 5 = ?', '3', '4', '5', '6', 'B', '5 × 4 = 20.'),
      mcq('36 ÷ 6 = ?', '5', '6', '7', '8', 'B', '6 × 6 = 36.'),
      mcq('What is the remainder when 17 is divided by 5?', '1', '2', '3', '4', 'B', '5 × 3 = 15, and 17 - 15 = 2 left over.'),
      mcq('100 ÷ 10 = ?', '1', '10', '100', '0', 'B', 'Remove one zero: 100 ÷ 10 = 10.')
    ],
    exam_test: [
      mcq('144 ÷ 12 = ?', '11', '12', '13', '14', 'B', '12 × 12 = 144.'),
      mcq('Share ₹450 equally among 9 people:', '₹40', '₹45', '₹50', '₹55', 'C', '45 ÷ 9 = 5, attach 0 -> ₹50.'),
      mcq('725 ÷ 5 = ?', '135', '145', '155', '125', 'B', 'Shortcut: 725 × 2 = 1450 -> move decimal 1 left = 145.'),
      mcq('When a number is divided by 7, Quotient is 12 and Remainder is 3. Find the number:', '84', '87', '91', '81', 'B', 'Dividend = 7 × 12 + 3 = 84 + 3 = 87.'),
      mcq('15 ÷ 4 in decimal form is:', '3.25', '3.5', '3.75', '3.4', 'C', '4 × 3 = 12, rem 3. 3/4 = 0.75 -> 3.75.'),
      mcq('How many 25-paise coins make ₹5 (500 paise)?', '15', '20', '25', '16', 'B', '500 ÷ 25 = 20 coins.'),
      mcq('252 ÷ 14 = ?', '16', '17', '18', '19', 'C', '14 × 10 = 140; remaining 112 = 14 × 8 -> 18.'),
      mcq('18.6 ÷ 3 = ?', '6.2', '6.3', '5.2', '6.1', 'A', '18 ÷ 3 = 6 and 0.6 ÷ 3 = 0.2 -> 6.2.'),
      mcq('A 480 km trip takes 8 hours. Speed per hour is:', '50 km/h', '60 km/h', '70 km/h', '55 km/h', 'B', '480 ÷ 8 = 60 km/h.'),
      mcq('Which division is NOT allowed in mathematics?', '0 ÷ 5', '5 ÷ 1', '5 ÷ 0', '5 ÷ 5', 'C', 'You can never divide by 0!')
    ],
    revision: ['Dividend = Divisor × Quotient + Remainder.', '0 ÷ any number = 0; any number ÷ 0 = Undefined.', 'Divide by 5 shortcut: ×2, then ÷10.']
  }),

  makeLesson(0, 8, 'Tables From 1 to 20', 'Interactive multiplication grid, finger/pattern tricks & speed recall', {
    what_is_it: 'Multiplication tables from 1 to 20 are ready-made answers stored in your memory so you do not waste exam seconds multiplying small numbers.',
    why_use_it: 'Knowing tables up to 20 cuts your Arithmetic solving time in HALF across division, percentages, ratios, and simplification.',
    simple_example: 'Notice that 7 × 8 = 56 and 8 × 7 = 56 (order does not matter!). So learning half the table automatically teaches the other half.',
    step_by_step: [
      'Step 1: Learn tables 2 to 10 first (2 tables every day).',
      'Step 2: Use the Split Trick for 12 to 19: e.g., 17 × 6 = (10 × 6) + (7 × 6) = 60 + 42 = 102!'
    ],
    solved_examples: [
      { q: 'Find 18 × 7 mentally.', steps: ['10 × 7 = 70.', '8 × 7 = 56.', '70 + 56 = 126.'], a: '126' }
    ],
    shortcut: '9-Times Table Trick: Tens digit goes 0,1,2...9 while Ones digit goes 9,8,7...0! Notice digits of 9×n always add up to 9 (e.g., 9×7=63 -> 6+3=9)!',
    visual_diagram: { type: 'tables_grid', max: 12 },
    easy_practice: [
      mcq('6 × 7 = ?', '36', '42', '48', '49', 'B', '6 × 7 = 42.'),
      mcq('8 × 9 = ?', '64', '72', '81', '56', 'B', '8 × 9 = 72.'),
      mcq('12 × 5 = ?', '50', '60', '72', '48', 'B', '12 × 5 = 60.'),
      mcq('11 × 9 = ?', '88', '99', '108', '90', 'B', '11 × 9 = 99.'),
      mcq('15 × 4 = ?', '45', '50', '60', '75', 'C', '15 × 4 = 60.')
    ],
    exam_test: [
      mcq('17 × 6 = ?', '92', '102', '112', '96', 'B', '60 + 42 = 102.'),
      mcq('19 × 7 = ?', '123', '133', '143', '127', 'B', '20×7 - 7 = 140 - 7 = 133.'),
      mcq('16 × 8 = ?', '118', '128', '138', '124', 'B', '80 + 48 = 128.'),
      mcq('14 × 9 = ?', '116', '126', '136', '124', 'B', '140 - 14 = 126.'),
      mcq('13 × 7 = ?', '81', '91', '101', '87', 'B', '70 + 21 = 91.'),
      mcq('18 × 8 = ?', '134', '144', '154', '124', 'B', '80 + 64 = 144.'),
      mcq('12 × 12 = ?', '124', '134', '144', '154', 'C', '12 × 12 = 144.'),
      mcq('15 × 15 = ?', '205', '215', '225', '235', 'C', '15 × 15 = 225.'),
      mcq('16 × 9 = ?', '134', '144', '154', '124', 'B', '160 - 16 = 144.'),
      mcq('13 × 8 = ?', '94', '104', '114', '96', 'B', '80 + 24 = 104.')
    ],
    revision: ['Split teens (12–19) as (10 + digit) for zero-stress mental calculation.', 'Practice 1 table every morning with coffee/tea.']
  }),

  makeLesson(0, 9, 'Odd and Even Numbers', 'Instant identification and addition/multiplication parity rules', {
    what_is_it: 'Even numbers can be shared equally into 2 groups (end in 0, 2, 4, 6, 8). Odd numbers always leave 1 extra when paired (end in 1, 3, 5, 7, 9).',
    why_use_it: 'Parity rules help you eliminate wrong MCQ options in 2 seconds without calculating the full answer!',
    simple_example: '6 shoes make 3 full pairs (Even). 7 shoes make 3 pairs and 1 single shoe left over (Odd).',
    step_by_step: [
      'Step 1: Look ONLY at the LAST digit of any big number (e.g., 4,587 -> last digit is 7 -> Odd!).',
      'Step 2: Parity Rules: Even + Even = Even | Odd + Odd = Even | Even + Odd = Odd!'
    ],
    solved_examples: [
      { q: 'Is 9,482 even or odd?', steps: ['Check last digit: 2.', '2 is in {0, 2, 4, 6, 8}.'], a: 'Even' }
    ],
    shortcut: 'In Multiplication: ANY number × Even number = ALWAYS EVEN! Only Odd × Odd = Odd!',
    easy_practice: [
      mcq('Which number is EVEN?', '23', '47', '58', '91', 'C', '58 ends in 8, so it is even.'),
      mcq('Which number is ODD?', '10', '24', '35', '60', 'C', '35 ends in 5, so it is odd.'),
      mcq('Odd + Odd always gives:', 'Odd', 'Even', 'Prime', 'Zero', 'B', 'Example: 3 + 5 = 8 (Even).'),
      mcq('Even × Odd always gives:', 'Odd', 'Even', 'Negative', 'Zero', 'B', 'Example: 4 × 3 = 12 (Even).'),
      mcq('Is 0 considered an even number?', 'Yes', 'No', 'Only sometimes', 'It is negative', 'A', 'Yes, 0 ÷ 2 = 0 with no remainder, so 0 is even.')
    ],
    exam_test: [
      mcq('Without calculating, is (245 + 317) even or odd?', 'Odd', 'Even', 'Prime', 'Cannot say', 'B', 'Odd + Odd = Even.'),
      mcq('Is (13 × 15 × 17 × 12) even or odd?', 'Odd', 'Even', 'Zero', 'Prime', 'B', 'Since 12 is even, the entire product is even!'),
      mcq('Find the sum of first 4 odd numbers (1 + 3 + 5 + 7):', '14', '15', '16', '18', 'C', 'Shortcut: Sum of first n odd numbers = n² -> 4² = 16!'),
      mcq('Which is the ONLY even prime number?', '0', '2', '4', '6', 'B', '2 is divisible only by 1 and 2.'),
      mcq('If n is an odd number, what is (n + 2)?', 'Even', 'Odd', 'Zero', 'Prime', 'B', 'Adding 2 to an odd number gives the next odd number (e.g., 5 + 2 = 7).'),
      mcq('Sum of two consecutive numbers (like 8 + 9) is always:', 'Even', 'Odd', 'Divisible by 4', 'Zero', 'B', 'One is even, one is odd -> Even + Odd = Odd.'),
      mcq('Last digit of 347 × 523 must be:', '0', '1', '2', '4', 'B', '7 × 3 = 21 (ends in 1, which is odd).'),
      mcq('How many even numbers lie between 1 and 20 (excluding 1 and 20)?', '8', '9', '10', '11', 'B', '2,4,6,8,10,12,14,16,18 -> 9 numbers.'),
      mcq('Which expression is ALWAYS odd for any integer n?', '2n', '2n + 1', 'n + 1', '3n', 'B', '2n is always even, so 2n + 1 is always odd.'),
      mcq('Average of 5 consecutive odd numbers starting at 3 is:', '5', '7', '9', '11', 'B', 'Numbers are 3, 5, 7, 9, 11 -> Middle number is 7.')
    ],
    revision: ['Even ends in 0,2,4,6,8 | Odd ends in 1,3,5,7,9.', 'Sum of first n odd numbers = n².', 'Even × anything = Even.']
  }),

  makeLesson(0, 10, 'Positive and Negative Numbers', 'Lift/temperature examples, number line, and + / - sign rules', {
    what_is_it: 'Positive numbers (+1, +2, +3) are above zero. Negative numbers (-1, -2, -3) are below zero — like owing money or basement floors.',
    why_use_it: 'Negative numbers appear in temperatures, bank balances, elevations below sea level, and algebra simplifications.',
    simple_example: 'Imagine Ground Floor is 0. You go to Basement -2, then ride up 5 floors (+5). Where do you stop? -2 + 5 = +3 (3rd floor)!',
    step_by_step: [
      'Step 1 (Adding/Subtracting): Think of (+) as money you HAVE and (-) as money you OWE. -7 + 10 = Owe 7, Have 10 -> Net +3!',
      'Step 2 (Multiplying/Dividing signs): Same signs = PLUS (+). Different signs = MINUS (-).'
    ],
    solved_examples: [
      { q: 'Solve: (-4) × (-5) and (-4) × (+5)', steps: ['Same signs (- × -) = +20.', 'Different signs (- × +) = -20.'], a: '+20 and -20' }
    ],
    shortcut: 'On a number line, numbers to the RIGHT are ALWAYS bigger! So -2 is BIGGER than -10 (owing ₹2 is better than owing ₹10!).',
    visual_diagram: { type: 'number_line', min: -6, max: 6, highlight: -2 },
    easy_practice: [
      mcq('Which is bigger: -3 or -8?', '-8', '-3', 'Both equal', 'Cannot compare', 'B', '-3 is closer to 0 (to the right of -8), so -3 > -8.'),
      mcq('-5 + 8 = ?', '-13', '-3', '+3', '+13', 'C', 'Owe 5, have 8 -> left with +3.'),
      mcq('(-3) × (-4) = ?', '-12', '+12', '-7', '+7', 'B', 'Minus × Minus = Plus -> +12.'),
      mcq('(-6) × 2 = ?', '+12', '-12', '-4', '+4', 'B', 'Minus × Plus = Minus -> -12.'),
      mcq('-4 - 3 = ?', '-1', '+1', '-7', '+7', 'C', 'Owe 4 and owe 3 more -> owe 7 (-7).')
    ],
    exam_test: [
      mcq('Temperature was 4°C in afternoon and dropped by 9°C at night. Night temperature:', '5°C', '-5°C', '-4°C', '13°C', 'B', '4 - 9 = -5°C.'),
      mcq('(-2) × (-3) × (-4) = ?', '+24', '-24', '+9', '-9', 'B', 'Odd number (3) of minus signs gives negative: -24.'),
      mcq('(-18) ÷ (-3) = ?', '-6', '+6', '-15', '+15', 'B', 'Same signs divided give Plus: +6.'),
      mcq('10 - (-5) = ?', '5', '15', '-15', '-5', 'B', 'Minus of minus becomes Plus: 10 + 5 = 15.'),
      mcq('Sum of -12, +7, and -5 is:', '-10', '+10', '-24', '0', 'A', '-12 - 5 + 7 = -17 + 7 = -10.'),
      mcq('Which integer is neither positive nor negative?', '1', '-1', '0', '10', 'C', '0 is neutral — neither positive nor negative.'),
      mcq('(-1) multiplied 100 times equals:', '-1', '+1', '100', '-100', 'B', 'Even number of minus signs gives +1.'),
      mcq('(-1) multiplied 99 times equals:', '-1', '+1', '99', '-99', 'A', 'Odd number of minus signs gives -1.'),
      mcq('Distance between -4 and +6 on a number line is:', '2', '10', '-10', '4', 'B', '6 - (-4) = 10 units.'),
      mcq('30 ÷ (-6) = ?', '+5', '-5', '24', '-24', 'B', 'Different signs -> -5.')
    ],
    revision: ['Same signs (× or ÷) = + | Different signs = -.', 'On number line, right is always greater (-1 > -100).']
  }),

  // ================= LEVEL 1 – SCHOOL MATHEMATICS (10 LESSONS) =================
  makeLesson(1, 1, 'Fractions Made Visual', 'Parts of a chapati, equivalent fractions, adding, subtracting, multiplying & dividing', {
    what_is_it: 'A fraction represents equal parts of a whole item, written as Numerator / Denominator (Top / Bottom).',
    why_use_it: 'Half an hour (1/2 hr), quarter kg (1/4 kg), or three-quarters of a tank (3/4) are all fractions!',
    simple_example: 'Cut 1 chapati into 4 equal pieces and eat 1 piece. You ate 1/4. Eat 2 pieces -> 2/4 = 1/2 (half chapati!).',
    step_by_step: [
      'Step 1 (Same bottom): 2/5 + 1/5 = 3/5 (just add the tops!).',
      'Step 2 (Different bottom): Cross-butterfly or LCM! 1/2 + 1/3 = (3 + 2) / 6 = 5/6.',
      'Step 3 (Multiply): Top×Top / Bottom×Bottom. (Divide): Flip the 2nd fraction and multiply!'
    ],
    solved_examples: [
      { q: 'Add 1/3 + 1/4', steps: ['LCM of 3 and 4 = 12.', '1/3 = 4/12; 1/4 = 3/12.', '4/12 + 3/12 = 7/12.'], a: '7/12' }
    ],
    shortcut: 'Compare two fractions a/b and c/d quickly by Cross-Multiplication: compare (a×d) vs (b×c)!',
    visual_diagram: { type: 'fraction_bars', fractions: [{ num: 1, den: 2, label: '1/2' }, { num: 1, den: 3, label: '1/3' }, { num: 3, den: 4, label: '3/4' }] },
    easy_practice: [
      mcq('If you eat 2 slices of a pizza cut into 8 equal slices, what fraction did you eat?', '2/6', '1/4', '1/2', '3/8', 'B', '2/8 simplifies by dividing top and bottom by 2 -> 1/4.'),
      mcq('3/7 + 2/7 = ?', '5/14', '5/7', '6/7', '1/7', 'B', 'Same bottom: add tops 3 + 2 = 5 -> 5/7.'),
      mcq('Which fraction is bigger: 1/2 or 1/4?', '1/4', '1/2', 'Both equal', 'Cannot tell', 'B', 'Half a chapati (1/2) is bigger than a quarter (1/4).'),
      mcq('Multiply: (2/3) × (3/5) = ?', '5/8', '2/5', '6/8', '1/5', 'B', 'Cancel 3 with 3 -> 2/5.'),
      mcq('Reciprocal (flip) of 4/7 is:', '7/4', '4/7', '3/7', '1/4', 'A', 'Swap numerator and denominator -> 7/4.')
    ],
    exam_test: [
      mcq('1/2 + 1/3 + 1/6 = ?', '3/11', '1', '5/6', '2/3', 'B', '(3 + 2 + 1)/6 = 6/6 = 1.'),
      mcq('Divide: (3/4) ÷ (9/8) = ?', '2/3', '3/2', '27/32', '1/2', 'A', '(3/4) × (8/9) = 24/36 = 2/3.'),
      mcq('Which fraction is the largest: 2/3, 3/4, 4/5, 5/6?', '2/3', '3/4', '4/5', '5/6', 'D', 'When numerator & denominator differ by 1, the one with largest numbers (5/6) is largest!'),
      mcq('2½ + 3¼ = ?', '5¼', '5¾', '6¼', '5½', 'B', '(2+3) + (1/2 + 1/4) = 5 + 3/4 = 5¾.'),
      mcq('What is 3/5 of 150?', '60', '75', '90', '100', 'C', '(3/5) × 150 = 3 × 30 = 90.'),
      mcq('Convert 0.75 into simplest fraction:', '3/5', '3/4', '7/10', '4/5', 'B', '75/100 ÷ 25 = 3/4.'),
      mcq('A man spends 2/5 of ₹500. How much money is left?', '₹200', '₹300', '₹250', '₹350', 'B', 'Spent = 200, Left = 500 - 200 = ₹300.'),
      mcq('5/6 - 1/3 = ?', '4/3', '1/2', '1/3', '2/3', 'B', '5/6 - 2/6 = 3/6 = 1/2.'),
      mcq('Improper fraction form of 4⅖ is:', '14/5', '22/5', '18/5', '20/5', 'B', '(4×5 + 2)/5 = 22/5.'),
      mcq('Which of the following equals 12/18?', '3/4', '2/3', '4/5', '5/6', 'B', 'Divide 12 and 18 by 6 -> 2/3.')
    ],
    revision: ['Same denominator -> add/sub tops directly.', 'Divide fractions -> Keep, Change (×), Flip!', 'Cross-multiply to compare fractions fast.']
  }),

  makeLesson(1, 2, 'Decimals Made Simple', 'Rupee-paise system, aligning decimal points, multiplying & dividing by 10/100', {
    what_is_it: 'Decimals are another way to write fractions whose bottom is 10, 100, or 1000 — using a dot (.).',
    why_use_it: 'Every price tag (₹45.50), fuel meter (2.5 litres), and batting average uses decimals.',
    simple_example: '₹1 = 100 paise. So ₹12.75 means 12 full rupees and 75/100 of a rupee (75 paise).',
    step_by_step: [
      'Step 1 (Add/Sub): Line up the decimal dots vertically! Pad empty places with 0 (e.g., 5.4 becomes 5.40).',
      'Step 2 (Multiply): Ignore the dots, multiply normally, then count total decimal digits and place the dot from the right!'
    ],
    solved_examples: [
      { q: 'Multiply 0.4 × 0.03', steps: ['4 × 3 = 12.', 'Total decimal digits = 1 + 2 = 3.', 'Move 3 places from right: 0.012.'], a: '0.012' }
    ],
    shortcut: '× 10 moves dot 1 step RIGHT; ÷ 10 moves dot 1 step LEFT!',
    easy_practice: [
      mcq('2.5 + 1.5 = ?', '3.0', '4.0', '3.10', '4.5', 'B', '2.50 + 1.50 = 4.00.'),
      mcq('5.0 - 1.25 = ?', '3.75', '4.25', '3.25', '4.75', 'A', '₹5.00 - ₹1.25 = ₹3.75.'),
      mcq('3.45 × 10 = ?', '0.345', '34.5', '345', '3.450', 'B', 'Move dot 1 step right -> 34.5.'),
      mcq('45 ÷ 100 = ?', '4.5', '0.45', '0.045', '4500', 'B', 'Move dot 2 steps left -> 0.45.'),
      mcq('Which is larger: 0.5 or 0.09?', '0.09', '0.5', 'Equal', 'None', 'B', '0.5 = 0.50, which is 50 paise vs 9 paise -> 0.5 is larger.')
    ],
    exam_test: [
      mcq('0.2 × 0.3 × 0.4 = ?', '0.24', '0.024', '0.0024', '2.4', 'B', '2×3×4 = 24 with 3 decimal places -> 0.024.'),
      mcq('12.4 + 3.06 + 0.54 = ?', '15.9', '16.0', '16.1', '15.8', 'B', '3.06 + 0.54 = 3.60; 12.40 + 3.60 = 16.00.'),
      mcq('4.8 ÷ 0.6 = ?', '0.8', '8', '80', '0.08', 'B', 'Multiply both by 10 -> 48 ÷ 6 = 8.'),
      mcq('Convert 3/8 to decimal:', '0.35', '0.375', '0.38', '0.425', 'B', '3 ÷ 8 = 0.375.'),
      mcq('0.075 ÷ 0.25 = ?', '0.3', '3', '0.03', '0.35', 'A', '7.5 ÷ 25 = 0.3.'),
      mcq('Find (1.5)²:', '2.25', '22.5', '1.25', '3.0', 'A', '15 × 15 = 225, 2 decimal places -> 2.25.'),
      mcq('What is 0.45 + 0.55 - 0.1?', '0.9', '1.0', '0.8', '0.95', 'A', '1.00 - 0.10 = 0.90.'),
      mcq('Which decimal equals 1/5?', '0.5', '0.2', '0.25', '0.15', 'B', '1 ÷ 5 = 0.2.'),
      mcq('Cost of 6 pens at ₹12.50 each:', '₹72', '₹75', '₹78', '₹70', 'B', '6 × 12 + 6 × 0.50 = 72 + 3 = ₹75.'),
      mcq('Arrange ascending: 0.4, 0.04, 0.44:', '0.4, 0.04, 0.44', '0.04, 0.4, 0.44', '0.44, 0.4, 0.04', '0.04, 0.44, 0.4', 'B', '0.04 < 0.40 < 0.44.')
    ],
    revision: ['Line up decimal points for + and -.', 'Count total decimal digits for ×.', 'Shift both dots equally for ÷.']
  }),

  makeLesson(1, 3, 'BODMAS Order of Operations', 'Never get simplification wrong: Brackets -> Of -> Division -> Multiplication -> Addition -> Subtraction', {
    what_is_it: 'BODMAS is the traffic-police rule of mathematics that tells you which calculation to solve first when +, -, ×, ÷ appear together.',
    why_use_it: 'Without BODMAS, two students solving 2 + 3 × 4 would get different answers (20 vs 14). BODMAS guarantees one right answer: 14!',
    simple_example: 'Think of Brackets as VIP guests (served first), then Of, then ÷ and ×, and finally + and -.',
    step_by_step: [
      'B: Brackets ( ) first, then { }, then [ ].',
      'O: Of (means multiply, e.g., 1/2 of 20 = 10) / Powers.',
      'D & M: Division and Multiplication (left to right).',
      'A & S: Addition and Subtraction (left to right).'
    ],
    solved_examples: [
      { q: 'Simplify: 20 - [12 ÷ (2 + 1)]', steps: ['Bracket (2+1) = 3.', '12 ÷ 3 = 4.', '20 - 4 = 16.'], a: '16' }
    ],
    shortcut: 'Circle every + and - sign OUTSIDE brackets — they split the problem into small independent blocks!',
    easy_practice: [
      mcq('4 + 3 × 2 = ?', '14', '10', '9', '12', 'B', 'Multiply first: 3×2 = 6, then 4 + 6 = 10.'),
      mcq('(4 + 3) × 2 = ?', '14', '10', '11', '9', 'A', 'Brackets first: 7 × 2 = 14.'),
      mcq('15 - 10 ÷ 2 = ?', '2.5', '10', '5', '12', 'B', 'Divide first: 10÷2 = 5, then 15 - 5 = 10.'),
      mcq('18 ÷ 3 × 2 = ?', '3', '12', '9', '6', 'B', '÷ and × have equal priority, go left to right: 6 × 2 = 12.'),
      mcq('1/2 of 20 + 5 = ?', '15', '12.5', '25', '10', 'A', 'Of first: 10 + 5 = 15.')
    ],
    exam_test: [
      mcq('36 ÷ 6 + 4 × 3 - 5 = ?', '13', '15', '25', '11', 'A', '6 + 12 - 5 = 13.'),
      mcq('50 - [20 + {30 - (20 - 5)}] = ?', '15', '25', '10', '20', 'A', '20-5=15; 30-15=15; 20+15=35; 50-35=15.'),
      mcq('12 + 12 ÷ 12 × 12 - 12 = ?', '12', '0', '24', '1', 'A', '12÷12=1; 1×12=12; 12+12-12=12.'),
      mcq('24 ÷ 4 of 2 + 7 = ?', '19', '10', '13', '15', 'B', '"Of" comes BEFORE ÷! 4 of 2 = 8; 24÷8 = 3; 3+7 = 10.'),
      mcq('100 - 4 × (5 + 10) = ?', '40', '60', '1440', '50', 'A', '100 - 4×15 = 100 - 60 = 40.'),
      mcq('(8 + 4) ÷ 3 + 2 × 5 = ?', '14', '12', '30', '16', 'A', '12÷3 + 10 = 4 + 10 = 14.'),
      mcq('0.5 × 8 + 1.2 ÷ 0.3 = ?', '8', '4.4', '6', '10', 'A', '4 + 4 = 8.'),
      mcq('3/4 of 40 - 2/5 of 25 = ?', '20', '15', '25', '30', 'A', '30 - 10 = 20.'),
      mcq('72 ÷ 8 ÷ 3 = ?', '27', '3', '9', '12', 'B', 'Left to right: 9 ÷ 3 = 3.'),
      mcq('15 + 5 × 0 - 3 = ?', '-3', '12', '17', '0', 'B', '5×0 = 0; 15 + 0 - 3 = 12.')
    ],
    revision: ['B -> O -> D -> M -> A -> S.', '"Of" is calculated BEFORE regular division (÷)!']
  }),

  makeLesson(1, 4, 'Factors and Multiples', 'Building blocks of numbers — clear difference between factors and multiples', {
    what_is_it: 'A Factor divides a number completely (no remainder). A Multiple is what you get when you multiply that number by 1, 2, 3...',
    why_use_it: 'Factors and multiples are the direct foundation for Prime numbers, LCM, and HCF.',
    simple_example: 'For 6: Factors = 1, 2, 3, 6 (only 4 factors, all ≤ 6). Multiples = 6, 12, 18, 24... (endless, all ≥ 6).',
    step_by_step: ['To find all factors of 18, test pairs: 1×18, 2×9, 3×6 -> Factors are 1, 2, 3, 6, 9, 18.'],
    solved_examples: [{ q: 'List all factors of 20.', steps: ['1×20, 2×10, 4×5.'], a: '1, 2, 4, 5, 10, 20 (6 factors)' }],
    shortcut: '1 is a factor of EVERY number. Every number is both a factor and a multiple of itself!',
    easy_practice: [
      mcq('Which is a factor of 15?', '4', '5', '6', '10', 'B', '15 ÷ 5 = 3 with 0 remainder.'),
      mcq('Which is a multiple of 7?', '20', '28', '32', '15', 'B', '7 × 4 = 28.'),
      mcq('How many factors does 10 have?', '2', '3', '4', '5', 'C', 'Factors of 10: 1, 2, 5, 10 (4 factors).'),
      mcq('Smallest multiple of any number is:', '1', '0', 'The number itself', '2', 'C', 'First non-zero multiple is N × 1 = N.'),
      mcq('Which number is a factor of every number?', '0', '1', '2', '10', 'B', '1 divides every integer cleanly.')
    ],
    exam_test: [
      mcq('How many total factors does 24 have?', '6', '7', '8', '9', 'C', '1, 2, 3, 4, 6, 8, 12, 24 -> 8 factors.'),
      mcq('Sum of all factors of 12 is:', '24', '28', '16', '22', 'B', '1+2+3+4+6+12 = 28.'),
      mcq('Find the 5th multiple of 13:', '52', '65', '78', '55', 'B', '13 × 5 = 65.'),
      mcq('Which number has an ODD number of total factors?', '12', '16', '18', '20', 'B', 'Perfect squares (like 16: 1,2,4,8,16 -> 5) always have an odd number of factors!'),
      mcq('Common factors of 12 and 18 are:', '1, 2, 3, 6', '1, 2, 6', '2, 3, 6, 9', '1, 3, 6, 12', 'A', '1, 2, 3, 6 divide both 12 and 18.'),
      mcq('How many multiples of 6 lie between 10 and 40?', '4', '5', '6', '7', 'B', '12, 18, 24, 30, 36 -> 5 multiples.'),
      mcq('Which is NOT a factor of 36?', '4', '8', '9', '12', 'B', '36 ÷ 8 leaves remainder 4.'),
      mcq('A number equal to sum of its proper factors (e.g., 6 = 1+2+3) is called:', 'Prime', 'Perfect number', 'Coprime', 'Composite', 'B', '6 and 28 are Perfect Numbers.'),
      mcq('First common multiple of 4 and 6 is:', '12', '24', '6', '8', 'A', 'Multiples of 4: 4,8,12; of 6: 6,12 -> 12.'),
      mcq('Factor count of 36 is:', '8', '9', '10', '6', 'B', '1,2,3,4,6,9,12,18,36 -> 9 factors.')
    ],
    revision: ['Factors are finite (≤ number); Multiples are infinite (≥ number).', 'Perfect squares always have an odd number of factors.']
  }),

  makeLesson(1, 5, 'Prime & Composite Numbers', 'Sieve of Eratosthenes: spotting primes quickly from 1 to 100', {
    what_is_it: 'A Prime Number has EXACTLY two factors: 1 and itself (like 2, 3, 5, 7, 11, 13). A Composite number has more than 2 factors (like 4, 6, 8, 9).',
    why_use_it: 'Prime factorization is the key to finding LCM, HCF, and simplifying ratios/square roots.',
    simple_example: 'Can you arrange 7 chairs into equal rows other than 1 row of 7? No! So 7 is Prime. 6 chairs can be 2 rows of 3, so 6 is Composite.',
    step_by_step: ['Note: 1 has only ONE factor (1), so 1 is NEITHER prime nor composite! 2 is the smallest and ONLY even prime number.'],
    solved_examples: [{ q: 'How many prime numbers exist between 1 and 20?', steps: ['List: 2, 3, 5, 7, 11, 13, 17, 19.'], a: '8 prime numbers' }],
    shortcut: 'Total primes from 1 to 50 = 15. Total primes from 1 to 100 = 25!',
    easy_practice: [
      mcq('Smallest prime number is:', '1', '2', '3', '0', 'B', '2 is the smallest prime number.'),
      mcq('Is 1 a prime number?', 'Yes', 'No', 'Only in odd series', 'Sometimes', 'B', '1 is neither prime nor composite.'),
      mcq('Which of these is a prime number?', '9', '15', '17', '21', 'C', '17 is divisible only by 1 and 17.'),
      mcq('Smallest composite number is:', '1', '2', '3', '4', 'D', '4 has factors 1, 2, 4.'),
      mcq('Which is the only even prime number?', '0', '2', '4', '6', 'B', 'All even numbers >2 divide by 2.')
    ],
    exam_test: [
      mcq('How many prime numbers are there between 1 and 100?', '24', '25', '26', '21', 'B', 'There are exactly 25 primes up to 100.'),
      mcq('Smallest odd composite number is:', '3', '5', '9', '15', 'C', '9 = 3 × 3 is the smallest odd composite.'),
      mcq('Prime factorization of 36 is:', '2² × 3²', '2 × 3²', '2³ × 3', '4 × 9', 'A', '36 = 4 × 9 = 2² × 3².'),
      mcq('Two numbers with HCF = 1 (like 8 and 15) are called:', 'Twin primes', 'Co-prime numbers', 'Composite', 'Equal', 'B', 'Co-primes have no common factor other than 1.'),
      mcq('Sum of first 5 prime numbers (2+3+5+7+11):', '26', '28', '29', '18', 'B', '2+3+5+7+11 = 28.'),
      mcq('Which pair is a Twin Prime pair (primes differing by 2)?', '(3, 5)', '(7, 11)', '(13, 17)', '(2, 3)', 'A', '3 and 5 are primes with difference 2 (also 5,7; 11,13; 17,19).'),
      mcq('How many prime numbers exist between 1 and 50?', '14', '15', '16', '17', 'B', '15 primes up to 50.'),
      mcq('Is 51 prime?', 'Yes', 'No', 'Even', 'Negative', 'B', '5+1 = 6, so 51 = 3 × 17 (composite!).'),
      mcq('Which is a prime number?', '87', '91', '97', '93', 'C', '87=3×29, 91=7×13, 93=3×31; 97 is prime!'),
      mcq('Product of smallest prime and smallest odd prime:', '4', '6', '9', '10', 'B', '2 × 3 = 6.')
    ],
    revision: ['1 = Neither prime nor composite.', '2 = Only even prime.', 'Primes 1–50 = 15 | Primes 1–100 = 25.']
  }),

  makeLesson(1, 6, 'LCM (Least Common Multiple)', 'Ladder method and bus-meeting story for instant LCM', {
    what_is_it: 'LCM is the SMALLEST positive number that is divisible by all the given numbers.',
    why_use_it: 'Adding fractions (1/4 + 1/6) or finding when two runners/traffic lights meet again uses LCM.',
    simple_example: 'Bus A comes every 4 minutes; Bus B every 6 minutes. Bus A stops at 4, 8, 12, 16... Bus B at 6, 12, 18... Both arrive together at 12 minutes! LCM(4,6) = 12.',
    step_by_step: ['Draw a ladder for 12 and 18: divide by 2 -> (6, 9); divide by 3 -> (2, 3). Stop when co-prime! Multiply outer numbers: 2 × 3 × 2 × 3 = 36!'],
    solved_examples: [{ q: 'Find LCM of 8, 12, 16.', steps: ['Take biggest (16). Does 8 divide 16? Yes! Check 16×2=32 (no 12); 16×3=48 (divides by 12!).'], a: '48' }],
    shortcut: 'Take the BIGGEST number and check its multiples (×1, ×2, ×3...) until the other numbers divide it!',
    easy_practice: [
      mcq('LCM of 4 and 6 is:', '2', '12', '24', '8', 'B', 'First common multiple of 4 and 6 is 12.'),
      mcq('LCM of 5 and 10 is:', '5', '10', '50', '15', 'B', 'Since 5 divides 10, the bigger number 10 is the LCM.'),
      mcq('LCM of 3 and 7 is:', '10', '21', '14', '1', 'B', 'Co-prime numbers: LCM = 3 × 7 = 21.'),
      mcq('LCM of 6 and 8 is:', '16', '24', '48', '12', 'B', '8×1=8, 8×2=16, 8×3=24 (divisible by 6).'),
      mcq('Two bells ring every 2 min and 3 min. After how many minutes do they ring together?', '5 min', '6 min', '1 min', '12 min', 'B', 'LCM(2, 3) = 6 min.')
    ],
    exam_test: [
      mcq('Find LCM of 12, 15, and 20:', '40', '60', '120', '30', 'B', '20×3 = 60, divisible by 12 and 15.'),
      mcq('Three traffic lights change every 24, 36, and 48 seconds. When do they change together again?', '120 sec', '144 sec', '96 sec', '180 sec', 'B', 'LCM(24, 36, 48) = 144 seconds.'),
      mcq('Smallest number divisible by 10, 15, and 25:', '100', '150', '75', '300', 'B', 'LCM(10, 15, 25) = 150.'),
      mcq('Smallest number which when divided by 6, 8, 12 leaves remainder 3:', '24', '27', '21', '51', 'B', 'LCM(6,8,12) + 3 = 24 + 3 = 27.'),
      mcq('LCM of two prime numbers p and q is:', '1', 'p + q', 'p × q', 'p / q', 'C', 'Primes have no common factor, so LCM = p × q.'),
      mcq('LCM of 1/2 and 2/3 is:', '2', '1', '1/6', '4/3', 'A', 'LCM(1,2) / HCF(2,3) = 2 / 1 = 2.'),
      mcq('Find LCM of 9, 12, 18:', '18', '36', '72', '54', 'B', '18×2 = 36 (divisible by 9 and 12).'),
      mcq('Two runners take 4 min and 6 min per lap from same start. They meet again at start in:', '10 min', '12 min', '24 min', '2 min', 'B', 'LCM(4,6) = 12 min.'),
      mcq('LCM of 16 and 24 is:', '32', '48', '96', '72', 'B', '24×2 = 48 (divisible by 16).'),
      mcq('If one number divides another (like 9 and 45), their LCM is:', '9', '45', '5', '405', 'B', 'The larger number (45) is always the LCM.')
    ],
    revision: ['LCM ≥ biggest given number.', 'Co-primes -> LCM = Product.', 'Check multiples of the largest number for instant LCM.']
  }),

  makeLesson(1, 7, 'HCF (Highest Common Factor)', 'Cutting equal pieces & the Product = LCM × HCF rule', {
    what_is_it: 'HCF (also called GCD) is the BIGGEST number that divides all the given numbers without leaving any remainder.',
    why_use_it: 'Whenever you want to cut ropes of 12 m and 18 m into the largest equal pieces with no waste, you find HCF!',
    simple_example: 'Factors of 12: 1, 2, 3, 4, 6, 12. Factors of 18: 1, 2, 3, 6, 9, 18. Biggest common factor = 6! So HCF(12,18) = 6.',
    step_by_step: ['Difference Trick: Find difference between the two numbers (18 - 12 = 6). Check if 6 divides both! Yes -> HCF = 6!'],
    solved_examples: [{ q: 'Find HCF of 24 and 36.', steps: ['Difference = 36 - 24 = 12.', '12 divides 24 and 36 cleanly.'], a: '12' }],
    shortcut: 'HCF can NEVER be bigger than the difference between the two closest numbers! Also: A × B = HCF × LCM.',
    easy_practice: [
      mcq('HCF of 8 and 12 is:', '2', '4', '8', '24', 'B', 'Largest number dividing 8 and 12 is 4.'),
      mcq('HCF of 5 and 9 is:', '5', '9', '1', '45', 'C', '5 and 9 are co-prime -> HCF = 1.'),
      mcq('HCF of 10 and 20 is:', '10', '20', '5', '2', 'A', 'Since 10 divides 20, the smaller number 10 is HCF.'),
      mcq('HCF of 18 and 27 is:', '3', '6', '9', '18', 'C', '27 - 18 = 9, and 9 divides both!'),
      mcq('If HCF of two numbers is 4, LCM is 24, and one number is 8, find the other:', '10', '12', '16', '6', 'B', '(4 × 24) ÷ 8 = 96 ÷ 8 = 12.')
    ],
    exam_test: [
      mcq('Find HCF of 36, 48, and 60:', '6', '12', '18', '24', 'B', '48 - 36 = 12; 12 divides 36, 48, and 60.'),
      mcq('Two ropes of 28 m and 42 m are cut into largest equal pieces. Length of each piece:', '7 m', '14 m', '21 m', '4 m', 'B', '42 - 28 = 14 -> HCF = 14 m.'),
      mcq('Product of two numbers is 216 and their HCF is 6. Find their LCM:', '36', '42', '24', '18', 'A', 'LCM = 216 ÷ 6 = 36.'),
      mcq('Greatest number that divides 25 and 37 leaving remainder 1 in each case:', '6', '12', '24', '4', 'B', 'HCF of (25-1) and (37-1) = HCF(24, 36) = 12.'),
      mcq('HCF of two consecutive integers (like 15 and 16) is always:', '0', '1', '2', 'Product', 'B', 'Consecutive numbers are always co-prime -> HCF = 1.'),
      mcq('HCF of 2/3 and 4/5 is:', '2/15', '4/15', '1/15', '2/3', 'A', 'HCF(2,4) / LCM(3,5) = 2/15.'),
      mcq('Find the largest tile side (in cm) to pave a 120 cm × 90 cm floor without cutting:', '15 cm', '30 cm', '45 cm', '10 cm', 'B', 'HCF(120, 90) = 30 cm.'),
      mcq('HCF of 45 and 75 is:', '5', '15', '25', '3', 'B', '75 - 45 = 30; factors of 30: 15 divides 45 and 75.'),
      mcq('Two numbers are in ratio 3:4 and their HCF is 5. Find the numbers:', '15, 20', '12, 16', '30, 40', '18, 24', 'A', '3×5 = 15 and 4×5 = 20.'),
      mcq('HCF of 14, 21, and 35 is:', '1', '7', '14', '21', 'B', '21 - 14 = 7 divides all three.')
    ],
    revision: ['HCF ≤ smallest given number.', 'A × B = HCF × LCM.', 'Difference trick finds HCF in 3 seconds!']
  }),

  makeLesson(1, 8, 'Squares and Square Roots', 'Squares 1–25, area of a square, and spotting square roots fast', {
    what_is_it: 'Squaring a number means multiplying it by itself (5² = 5 × 5 = 25). Square Root (√) does the reverse (√25 = 5).',
    why_use_it: 'Used in Mensuration (area of square/circle), Pythagoras distance problems, and Number Series!',
    simple_example: 'A square room of side 4 m has 4 × 4 = 16 square tiles. So 4² = 16, and √16 = 4.',
    step_by_step: ['Memorize 1²=1 up to 25²=625. Notice no perfect square EVER ends in 2, 3, 7, or 8!'],
    solved_examples: [{ q: 'Find √196 and √625.', steps: ['14×14 = 196; 25×25 = 625.'], a: '14 and 25' }],
    shortcut: 'Square of number ending in 5 (e.g., 35²): Multiply first digit by next number (3 × 4 = 12) and attach 25 -> 1225!',
    easy_practice: [
      mcq('9² = ?', '18', '81', '72', '90', 'B', '9 × 9 = 81.'),
      mcq('√64 = ?', '6', '7', '8', '9', 'C', '8 × 8 = 64.'),
      mcq('12² = ?', '124', '144', '132', '148', 'B', '12 × 12 = 144.'),
      mcq('√100 = ?', '5', '10', '20', '50', 'B', '10 × 10 = 100.'),
      mcq('Which number CANNOT be a perfect square?', '144', '169', '148', '225', 'C', 'Perfect squares never end in 2, 3, 7, or 8!')
    ],
    exam_test: [
      mcq('35² = ?', '1025', '1225', '1325', '925', 'B', '3×4 = 12, attach 25 -> 1225.'),
      mcq('√289 = ?', '13', '17', '19', '23', 'B', '17 × 17 = 289.'),
      mcq('√225 + √169 = ?', '28', '26', '30', '24', 'A', '15 + 13 = 28.'),
      mcq('Area of a square field is 400 m². Find its side:', '10 m', '20 m', '40 m', '25 m', 'B', '√400 = 20 m.'),
      mcq('65² = ?', '4225', '3625', '4025', '4925', 'A', '6×7 = 42, attach 25 -> 4225.'),
      mcq('√0.09 = ?', '0.3', '0.03', '3', '0.9', 'A', '0.3 × 0.3 = 0.09.'),
      mcq('15² - 14² = ?', '29', '1', '21', '31', 'A', 'a² - b² = (15+14)(15-14) = 29.'),
      mcq('What is the smallest number to multiply 12 by to make it a perfect square?', '2', '3', '4', '6', 'B', '12 × 3 = 36 = 6².'),
      mcq('√144 × √25 = ?', '50', '60', '70', '169', 'B', '12 × 5 = 60.'),
      mcq('24² = ?', '576', '526', '624', '484', 'A', '24 × 24 = 576.')
    ],
    revision: ['No perfect square ends in 2, 3, 7, 8.', 'Ending in 5 shortcut: n(n+1) | 25.', 'Memorize 1² to 25².']
  }),

  makeLesson(1, 9, 'Cubes and Cube Roots', 'Cubes 1–12 and one-second cube root estimation trick', {
    what_is_it: 'Cubing a number means multiplying it by itself THREE times (2³ = 2 × 2 × 2 = 8). Cube root (∛) reverses it (∛8 = 2).',
    why_use_it: 'Used in Volume of cubes/spheres, Compound Interest (3 years), and Number Series.',
    simple_example: 'A small Rubik’s cube with 3 blocks on each edge has 3 × 3 × 3 = 27 tiny blocks!',
    step_by_step: ['Memorize 1³=1, 2³=8, 3³=27, 4³=64, 5³=125, 6³=216, 7³=343, 8³=512, 9³=729, 10³=1000.'],
    solved_examples: [{ q: 'Find ∛343 and ∛512.', steps: ['7×7×7 = 343; 8×8×8 = 512.'], a: '7 and 8' }],
    shortcut: 'Last digit gives cube root unit digit directly: 2<->8, 3<->7, and all others (1,4,5,6,9,0) stay the SAME!',
    easy_practice: [
      mcq('3³ = ?', '9', '18', '27', '81', 'C', '3 × 3 × 3 = 27.'),
      mcq('∛64 = ?', '4', '8', '16', '6', 'A', '4 × 4 × 4 = 64.'),
      mcq('5³ = ?', '15', '25', '125', '625', 'C', '5 × 5 × 5 = 125.'),
      mcq('∛1000 = ?', '10', '100', '30', '50', 'A', '10 × 10 × 10 = 1000.'),
      mcq('2³ + 1³ = ?', '7', '9', '8', '5', 'B', '8 + 1 = 9.')
    ],
    exam_test: [
      mcq('∛729 = ?', '7', '8', '9', '11', 'C', '9 × 9 × 9 = 729.'),
      mcq('∛216 + ∛125 = ?', '11', '12', '10', '9', 'A', '6 + 5 = 11.'),
      mcq('Volume of a cube of side 6 cm is:', '36 cm³', '216 cm³', '108 cm³', '144 cm³', 'B', '6³ = 216 cm³.'),
      mcq('∛(-27) = ?', '3', '-3', '-9', '9', 'B', '(-3)×(-3)×(-3) = -27.'),
      mcq('11³ = ?', '1210', '1331', '1111', '1231', 'B', '11 × 11 × 11 = 1,331 (used in 10% CI for 3 years!).'),
      mcq('∛1728 = ?', '11', '12', '13', '14', 'B', 'Ends in 8 -> unit digit 2; 1³=1 -> 12.'),
      mcq('4³ - 3³ = ?', '37', '27', '1', '35', 'A', '64 - 27 = 37.'),
      mcq('Smallest number to multiply 4 by to make a perfect cube:', '2', '3', '4', '8', 'A', '4 × 2 = 8 = 2³.'),
      mcq('∛0.008 = ?', '0.2', '0.02', '0.4', '2', 'A', '0.2 × 0.2 × 0.2 = 0.008.'),
      mcq('Next in cube series 1, 8, 27, 64, 125, ___:', '196', '216', '256', '343', 'B', '6³ = 216.')
    ],
    revision: ['Memorize 1³ to 11³ (1331).', 'Cube root unit digits: 2<->8, 3<->7, others same.']
  }),

  makeLesson(1, 10, 'Divisibility Rules (2 to 11)', 'Test whether big numbers divide cleanly in 3 seconds without long division', {
    what_is_it: 'Divisibility rules are quick shortcuts to check if a big number divides by 2, 3, 4, 5, 6, 8, 9, 10, or 11 with 0 remainder.',
    why_use_it: 'Saves huge time while simplifying fractions, finding HCF/LCM, and solving number-system MCQs.',
    simple_example: 'Does 1,452 divide by 3? Add its digits: 1 + 4 + 5 + 2 = 12. Since 12 divides by 3, YES, 1,452 divides by 3!',
    step_by_step: [
      '2: Last digit even | 5: Ends in 0 or 5 | 10: Ends in 0.',
      '3 & 9: Sum of digits divides by 3 or 9.',
      '4: Last 2 digits divide by 4 | 8: Last 3 digits divide by 8.',
      '6: Divisible by BOTH 2 and 3 | 11: Alternating sum difference is 0 or 11.'
    ],
    solved_examples: [{ q: 'Is 2,340 divisible by 6?', steps: ['Ends in 0 -> divisible by 2.', 'Sum = 2+3+4+0 = 9 -> divisible by 3.', 'Both 2 and 3 pass -> Yes!'], a: 'Yes' }],
    shortcut: 'For 9, cast out 9s! Cross out digits adding to 9 (e.g., in 7,281: 7+2=9, 8+1=9 -> remainder is 0!).',
    easy_practice: [
      mcq('Which number is divisible by 5?', '123', '455', '602', '991', 'B', 'Ends in 5.'),
      mcq('Which number is divisible by 3?', '112', '231', '401', '502', 'B', '2+3+1 = 6, divisible by 3.'),
      mcq('Which number is divisible by 4?', '114', '316', '518', '710', 'B', 'Last 2 digits 16 ÷ 4 = 4.'),
      mcq('Which number is divisible by 9?', '125', '234', '311', '412', 'B', '2+3+4 = 9.'),
      mcq('Which number is divisible by 2 AND 5 (i.e. 10)?', '25', '34', '70', '85', 'C', 'Must end in 0.')
    ],
    exam_test: [
      mcq('If 45*2 is divisible by 3, what is the smallest digit for *?', '0', '1', '2', '3', 'B', '4+5+2 = 11. Next multiple of 3 is 12 -> * = 1.'),
      mcq('Which number is divisible by 11?', '1234', '1331', '2456', '3125', 'B', '(1+3) - (3+1) = 0 -> divisible by 11.'),
      mcq('If 72* is divisible by 9, find *:', '0', '1', '2', '9', 'A', '7+2 = 9, so * = 0 (or 9; smallest is 0).'),
      mcq('Which number is divisible by 6?', '431', '512', '612', '704', 'C', '612 is even and 6+1+2=9 divides by 3.'),
      mcq('What is the remainder when 4,519 is divided by 9?', '0', '1', '2', '3', 'B', '4+5=9 (cancel); 1+9=10 -> 10÷9 leaves remainder 1!'),
      mcq('A number divisible by 8 must have its last ___ digits divisible by 8:', '1', '2', '3', '4', 'C', 'Last 3 digits must divide by 8.'),
      mcq('Find * so that 51*4 is divisible by 4 (smallest digit):', '0', '1', '2', '3', 'A', 'Last 2 digits 04 divides by 4 -> 0.'),
      mcq('Which number is divisible by 15?', '220', '225', '235', '242', 'B', 'Must divide by 3 and 5: 2+2+5=9 and ends in 5.'),
      mcq('Remainder when 12345 is divided by 4:', '0', '1', '2', '3', 'B', 'Divide last 2 digits 45 by 4 -> remainder 1.'),
      mcq('Which number is divisible by 12?', '140', '156', '164', '172', 'B', 'Divisible by 3 (1+5+6=12) and 4 (56÷4=14).')
    ],
    revision: ['3 & 9 -> Digit Sum | 4 -> Last 2 digits | 8 -> Last 3 digits | 11 -> Alternating difference.']
  }),

  // ================= LEVEL 2 – AP CONSTABLE ARITHMETIC (16 LESSONS) =================
  makeLesson(2, 1, 'Percentages (From ₹100 to Exam Level)', 'Meaning of out-of-100, 5+ simple rupee examples, and fraction shortcuts', {
    duration: 30,
    what_is_it: 'Percentage (%) simply means "out of 100". 50% means 50 out of 100.',
    why_use_it: 'Used in exam scores, shop discounts, bank interest, salary hikes, and population growth.',
    simple_example: 'Suppose you have ₹100 and you spend ₹50. How much did you spend out of ₹100? 50%! Similarly, 10% of 100 = 10, 20% of 100 = 20, 50% of 100 = 50.',
    step_by_step: [
      'Basic Formula: Percentage = (Value / Total Value) × 100.',
      'To find x% of N: (x / 100) × N.',
      'Smart split: 10% = ÷ 10 | 1% = ÷ 100 | 5% = half of 10%.'
    ],
    solved_examples: [
      { q: 'Example 1: Find 10% of ₹300.', steps: ['10% of 100 = 10.', '300 has three 100s -> 3 × 10 = ₹30 (or move decimal 1 left).'], a: '₹30' },
      { q: 'Example 2: Find 20% of ₹250.', steps: ['10% of 250 = 25.', '20% is double of 10% = 2 × 25 = ₹50.'], a: '₹50' },
      { q: 'Example 3: You scored 30 out of 50 in a class test. Find %.', steps: ['(30 / 50) × 100 = 30 × 2 = 60%.'], a: '60%' },
      { q: 'Example 4: A ₹400 shirt gets a 25% discount. Discount amount?', steps: ['25% = 1/4.', '400 ÷ 4 = ₹100 discount.'], a: '₹100' },
      { q: 'Example 5: Find 15% of 200.', steps: ['10% of 200 = 20; 5% of 200 = 10.', '15% = 20 + 10 = 30.'], a: '30' }
    ],
    shortcut: 'x% of y = y% of x! Example: 48% of 50 = 50% of 48 = 24!',
    visual_diagram: { type: 'percentage_bar', percent: 50, label: '₹50 spent out of ₹100 = 50%' },
    easy_practice: [
      mcq('If you spend ₹20 out of ₹100, what percentage did you spend?', '10%', '20%', '25%', '80%', 'B', '20 out of 100 = 20%.'),
      mcq('What is 10% of 500?', '5', '50', '100', '25', 'B', 'Move decimal 1 step left: 50.'),
      mcq('What is 50% of 80?', '20', '30', '40', '50', 'C', '50% means half: 80 ÷ 2 = 40.'),
      mcq('What is 25% of 200?', '25', '50', '75', '100', 'B', '25% = 1/4 -> 200 ÷ 4 = 50.'),
      mcq('Convert 3/4 into percentage:', '60%', '70%', '75%', '80%', 'C', '(3/4) × 100 = 75%.')
    ],
    exam_test: [
      mcq('A candidate scores 136 marks out of 200. His percentage is:', '64%', '66%', '68%', '72%', 'C', '(136/200)×100 = 68%.'),
      mcq('Find 12.5% of 640:', '64', '80', '96', '72', 'B', '12.5% = 1/8 -> 640 ÷ 8 = 80.'),
      mcq('Salary increases from ₹20,000 to ₹24,000. Percentage increase:', '15%', '20%', '25%', '16.6%', 'B', '(4000 / 20000) × 100 = 20%.'),
      mcq('If a price rises by 20% and then drops by 20%, net change is:', '0%', '+4%', '-4%', '-2%', 'C', '20 - 20 - (400/100) = -4% (4% decrease).'),
      mcq('36% of 50 + 20% of 150 = ?', '48', '42', '50', '46', 'A', '50% of 36 (18) + 30 = 48.'),
      mcq('If 30% of a number is 90, find the number:', '270', '300', '330', '250', 'B', 'Number = (90 × 100) / 30 = 300.'),
      mcq('In an exam, 35% is passing mark. A student gets 60 and fails by 10 marks. Max marks:', '150', '200', '250', '300', 'B', 'Passing marks = 60+10 = 70. 35% = 70 -> 100% = 200.'),
      mcq('Price of sugar rises by 25%. By what % must consumption drop so expenditure stays same?', '20%', '25%', '15%', '16.67%', 'A', '25/(100+25) × 100 = 25/125 × 100 = 20%.'),
      mcq('Population of a town is 10,000 and grows 10% yearly. After 2 years:', '12,000', '12,100', '11,000', '12,200', 'B', '10000 × 1.1 × 1.1 = 12,100.'),
      mcq('Express 0.05 as a percentage:', '0.5%', '5%', '50%', '0.05%', 'B', '0.05 × 100 = 5%.')
    ],
    revision: ['Percentage = (Value/Total)×100.', '10% = ÷10 | 25% = ÷4 | 12.5% = ÷8 | 20% = ÷5.', 'a% of b = b% of a.']
  }),

  makeLesson(2, 2, 'Ratio and Proportion', 'Comparing parts, combining A:B and B:C, and sharing money', {
    what_is_it: 'Ratio (a : b) compares how many parts one quantity has compared to another of the same unit.',
    why_use_it: 'Mixing cement & sand, sharing business profits, or comparing boys & girls in a class.',
    simple_example: 'Share 10 chocolates between Asha and Kiran in ratio 2:3. Total parts = 2+3 = 5. 1 part = 10÷5 = 2 chocolates. Asha = 4, Kiran = 6!',
    step_by_step: ['To combine A:B = 2:3 and B:C = 4:5 -> Make B equal (LCM of 3 and 4 = 12): A:B = 8:12 and B:C = 12:15 -> A:B:C = 8:12:15.'],
    solved_examples: [{ q: 'Divide ₹700 in ratio 3:4.', steps: ['Total parts = 7 -> 1 part = ₹100.'], a: '₹300 and ₹400' }],
    shortcut: 'In Proportion a:b :: c:d, Outer Product = Inner Product (a×d = b×c).',
    easy_practice: [
      mcq('Simplify the ratio 12 : 18:', '2 : 3', '3 : 4', '4 : 6', '6 : 9', 'A', 'Divide both by 6 -> 2 : 3.'),
      mcq('Share ₹100 in ratio 1 : 4. Larger share is:', '₹20', '₹60', '₹80', '₹75', 'C', '5 parts = 100 -> 1 part = 20 -> 4 parts = ₹80.'),
      mcq('If 2 : 3 :: 6 : x, find x:', '8', '9', '12', '4', 'B', '2x = 18 -> x = 9.'),
      mcq('Ratio of 50 paise to ₹2 (200 paise) is:', '25 : 1', '1 : 4', '1 : 2', '5 : 2', 'B', '50 : 200 = 1 : 4.'),
      mcq('A and B share 30 sweets in ratio 1:2. A gets:', '10', '15', '20', '5', 'A', '3 parts = 30 -> A gets 1 part = 10.')
    ],
    exam_test: [
      mcq('If A:B = 2:3 and B:C = 4:5, find A:C:', '8 : 15', '2 : 5', '6 : 15', '4 : 15', 'A', 'A:B:C = 8:12:15 -> A:C = 8:15.'),
      mcq('Divide ₹1,200 among A, B, C in ratio 2:3:5. Find C’s share:', '₹500', '₹600', '₹360', '₹240', 'B', '10 parts = 1200 -> 1 part = 120 -> C = 5×120 = ₹600.'),
      mcq('Mean proportional between 4 and 16 is:', '8', '10', '12', '64', 'A', '√(4 × 16) = √64 = 8.'),
      mcq('Third proportional to 4 and 8 is:', '12', '16', '32', '2', 'B', '4:8 :: 8:x -> x = 64/4 = 16.'),
      mcq('Ages of Ram & Shyam are in ratio 3:5. Difference is 12 years. Ram’s age:', '18', '24', '30', '15', 'A', '5-3 = 2 parts = 12 -> 1 part = 6 -> Ram = 18.'),
      mcq('A bag has ₹1, ₹2, ₹5 coins in ratio 2:3:4 totalling ₹84. Find ₹5 coins:', '8', '12', '16', '10', 'B', '2(1)+3(2)+4(5) = 28x = 84 -> x=3 -> ₹5 coins = 4×3 = 12.'),
      mcq('Two numbers in ratio 5:7 have sum 96. Larger number:', '40', '56', '48', '64', 'B', '12 parts = 96 -> 1 part = 8 -> 7×8 = 56.'),
      mcq('Fourth proportional to 3, 6, 9 is:', '12', '15', '18', '21', 'C', '3x = 54 -> x = 18.'),
      mcq('If 2A = 3B = 4C, find A:B:C:', '2:3:4', '6:4:3', '4:3:2', '3:4:6', 'B', 'Divide by LCM(2,3,4)=12 -> 6:4:3.'),
      mcq('Ratio of 2 hours to 40 minutes:', '1 : 20', '3 : 1', '2 : 40', '4 : 1', 'B', '120 min : 40 min = 3 : 1.')
    ],
    revision: ['Convert both quantities to same unit before writing ratio.', 'Mean proportional of a, b = √(ab).']
  }),

  makeLesson(2, 3, 'Average', 'Equal sharing, sum = average × count, and replacement tricks', {
    what_is_it: 'Average is the single central value obtained by dividing the total sum by the number of items.',
    why_use_it: 'Cricket batting average, average marks across subjects, average monthly income.',
    simple_example: 'Rohit scored 20, 30, and 40 runs in 3 matches. Total = 90 runs. Average = 90 ÷ 3 = 30 runs per match!',
    step_by_step: ['Average = Sum / Count  =>  Sum = Average × Count.'],
    solved_examples: [{ q: 'Average of 4 numbers is 15. A 5th number 25 is added. New average?', steps: ['Sum of 4 = 4×15 = 60.', 'New sum = 60+25 = 85.', 'New average = 85÷5 = 17.'], a: '17' }],
    shortcut: 'Average of any evenly spaced list (like 10, 20, 30, 40, 50) = (First + Last) ÷ 2 = (10+50)/2 = 30!',
    easy_practice: [
      mcq('Average of 10, 20, 30 is:', '15', '20', '25', '60', 'B', '(10+20+30)/3 = 60/3 = 20.'),
      mcq('Average of 4 and 10 is:', '6', '7', '8', '14', 'B', '(4+10)/2 = 7.'),
      mcq('If average of 5 numbers is 12, their sum is:', '17', '60', '2.4', '48', 'B', '5 × 12 = 60.'),
      mcq('Average of 1, 2, 3, 4, 5 is:', '2', '3', '4', '5', 'B', 'Middle number is 3.'),
      mcq('Sum of 4 numbers is 100. Their average is:', '20', '25', '40', '50', 'B', '100 ÷ 4 = 25.')
    ],
    exam_test: [
      mcq('Average of 10 students is 40 kg. When teacher joins, average becomes 42 kg. Teacher’s weight:', '60 kg', '62 kg', '52 kg', '58 kg', 'B', '42 + 10×2 = 62 kg (or 11×42 - 10×40 = 462 - 400 = 62).'),
      mcq('Average of first 10 natural numbers (1 to 10):', '5', '5.5', '6', '4.5', 'B', '(1 + 10) / 2 = 5.5.'),
      mcq('Average of 5 consecutive even numbers is 18. Largest number is:', '20', '22', '24', '16', 'B', 'Middle is 18 -> numbers: 14, 16, 18, 20, 22 -> 22.'),
      mcq('Batsman scores 80 in 11th innings, raising average by 3. New average:', '47', '50', '53', '44', 'B', '80 - 10×3 = 50.'),
      mcq('Average of 6 numbers is 20. If one number 30 is removed, average of remaining 5:', '16', '18', '19', '22', 'B', '(120 - 30) / 5 = 90 / 5 = 18.'),
      mcq('Average speed going at 40 km/h and returning same distance at 60 km/h:', '50 km/h', '48 km/h', '45 km/h', '52 km/h', 'B', '2×40×60 / (40+60) = 4800/100 = 48 km/h.'),
      mcq('Average of first 5 multiples of 7:', '14', '21', '28', '35', 'B', '7, 14, 21, 28, 35 -> Middle is 21.'),
      mcq('Weight of 8 men increases by 1.5 kg when a 60 kg man is replaced. New man’s weight:', '68 kg', '72 kg', '75 kg', '64 kg', 'B', '60 + (8 × 1.5) = 60 + 12 = 72 kg.'),
      mcq('Average of 3 numbers is 25. First two are 20 and 22. Third number:', '30', '33', '28', '35', 'B', '75 - 42 = 33.'),
      mcq('Average of 11, 13, 15, 17, 19, 21 is:', '15', '16', '17', '16.5', 'B', '(11 + 21) / 2 = 16.')
    ],
    revision: ['Sum = Average × Count.', 'Equal-gap list Average = (First + Last)/2.', 'Replacement: New = Old ± (Count × Change in Avg).']
  }),

  makeLesson(2, 4, 'Profit and Loss', 'Shopkeeper method: CP, SP, Profit %, Loss %, and dishonest dealer basics', {
    what_is_it: 'When you sell something for MORE than you bought it, you make a Profit. When you sell for LESS, you suffer a Loss.',
    why_use_it: 'Every shopkeeper, trader, and competitive exam tests Profit & Loss daily.',
    simple_example: 'Shopkeeper buys a pen for ₹20 (CP) and sells it for ₹25 (SP). Profit = ₹5. Profit % = (5/20) × 100 = 25%!',
    step_by_step: ['Profit % = (Profit / CP) × 100.', 'Loss % = (Loss / CP) × 100.', 'Think of CP as 100%! 20% Profit means SP = 120% of CP.'],
    solved_examples: [{ q: 'CP = ₹500, Profit = 20%. Find SP.', steps: ['20% of 500 = 100.', 'SP = 500 + 100 = ₹600.'], a: '₹600' }],
    shortcut: 'CP = SP × 100 / (100 + Profit%). Also: If CP of x items = SP of y items, Profit% = [(x - y)/y] × 100!',
    easy_practice: [
      mcq('Bought for ₹100, sold for ₹120. Profit % is:', '10%', '20%', '25%', '12%', 'B', '20 out of 100 = 20%.'),
      mcq('Bought for ₹200, sold for ₹180. Loss is:', '₹10', '₹20', '₹40', '₹18', 'B', '200 - 180 = ₹20 loss.'),
      mcq('CP = ₹400, Profit = 10%. Find SP:', '₹410', '₹440', '₹420', '₹360', 'B', '10% of 400 = 40 -> SP = 440.'),
      mcq('CP = ₹500, Loss = 10%. Find SP:', '₹400', '₹450', '₹490', '₹550', 'B', '10% of 500 = 50 -> 500 - 50 = ₹450.'),
      mcq('Profit % is always calculated on:', 'Selling Price', 'Cost Price', 'Marked Price', 'Discount', 'B', 'Always on Cost Price (CP) unless specified otherwise.')
    ],
    exam_test: [
      mcq('An item sold for ₹600 gives 20% profit. Find Cost Price:', '₹480', '₹500', '₹520', '₹450', 'B', '120% = 600 -> 100% = (600×100)/120 = ₹500.'),
      mcq('Cost price of 15 pens equals selling price of 12 pens. Profit %:', '20%', '25%', '30%', '15%', 'B', '(15-12)/12 × 100 = 3/12 × 100 = 25%.'),
      mcq('By selling at ₹450, a man loses 10%. To gain 10%, he should sell at:', '₹500', '₹550', '₹525', '₹540', 'B', '90% = 450 -> 1% = 5 -> 110% = ₹550.'),
      mcq('Two watches sold at ₹990 each: one at 10% gain, one at 10% loss. Overall:', 'No profit no loss', '1% gain', '1% loss', '2% loss', 'C', 'Always loss = (10²/100)% = 1% loss.'),
      mcq('A vendor buys 6 lemons for ₹10 and sells 4 for ₹10. Profit %:', '25%', '40%', '50%', '60%', 'C', '(6-4)/4 × 100 = 50%.'),
      mcq('If SP is ₹720 at 10% loss, find CP:', '₹780', '₹800', '₹820', '₹792', 'B', '90% = 720 -> 100% = ₹800.'),
      mcq('Repair cost ₹100 added to old bike bought at ₹900, sold for ₹1,200. Profit %:', '20%', '25%', '30%', '15%', 'A', 'Total CP = 900+100 = 1000. Profit = 200 -> 20%.'),
      mcq('Gain is 1/4 of CP. Profit % is:', '20%', '25%', '40%', '15%', 'B', '1/4 = 25%.'),
      mcq('A sells to B at 20% profit; B sells to C at 25% profit. If C pays ₹300, A paid:', '₹180', '₹200', '₹220', '₹240', 'B', 'A × 1.2 × 1.25 = 300 -> 1.5A = 300 -> A = ₹200.'),
      mcq('If Profit = ₹80 and SP = ₹480, find Profit %:', '16.67%', '20%', '25%', '15%', 'B', 'CP = 480 - 80 = 400. Profit% = 80/400 × 100 = 20%.')
    ],
    revision: ['CP = 100%.', 'Profit% = (Profit/CP)×100.', 'Same SP with ±x% -> always loss of x²/100 %.']
  }),

  makeLesson(2, 5, 'Discount (Marked Price)', 'Price tags, festival discounts, and single equivalent discount', {
    what_is_it: 'Discount is the money reduced from the printed price tag (Marked Price / MRP).',
    why_use_it: 'Festival "Flat 20% Off" or "Buy 3 Get 1 Free" offers in shops are Discount questions!',
    simple_example: 'A shirt tag says ₹1,000 (MP) with 20% discount. 20% of 1000 = ₹200 off -> You pay ₹800 (SP)!',
    step_by_step: ['Discount = MP - SP.', 'Discount % = (Discount / MP) × 100.', 'Buy x Get y Free -> Discount % = [y / (x + y)] × 100!'],
    solved_examples: [{ q: 'Successive discounts of 20% and 10% equal what single discount?', steps: ['20 + 10 - (20×10)/100 = 30 - 2 = 28%.'], a: '28%' }],
    shortcut: 'Successive Discounts d1% and d2%: Single Discount = d1 + d2 - (d1×d2)/100!',
    easy_practice: [
      mcq('MP = ₹500, Discount = ₹100. Selling Price is:', '₹600', '₹400', '₹450', '₹300', 'B', '500 - 100 = ₹400.'),
      mcq('MP = ₹200, Discount = 10%. Discount amount is:', '₹10', '₹20', '₹30', '₹180', 'B', '10% of 200 = ₹20.'),
      mcq('Discount % is always calculated on:', 'Cost Price', 'Selling Price', 'Marked Price', 'Profit', 'C', 'Always on Marked Price (MP).'),
      mcq('Buy 3 Get 1 Free gives how much % discount?', '20%', '25%', '33.3%', '30%', 'B', '1 free out of 4 total items = 1/4 = 25%.'),
      mcq('MP = ₹1,000, SP = ₹850. Discount % is:', '10%', '15%', '20%', '12%', 'B', '150 / 1000 × 100 = 15%.')
    ],
    exam_test: [
      mcq('Single discount equivalent to 10% and 20%:', '30%', '28%', '25%', '29%', 'B', '10 + 20 - 2 = 28%.'),
      mcq('SP is ₹680 after 15% discount on MP. Find MP:', '₹750', '₹800', '₹850', '₹780', 'B', '85% of MP = 680 -> MP = 680×100/85 = ₹800.'),
      mcq('Shopkeeper marks goods 40% above CP and gives 20% discount. Profit %:', '20%', '12%', '10%', '15%', 'B', '100 -> MP 140 -> 20% off (28) -> SP 112 -> 12% profit!'),
      mcq('Successive discounts of 50% and 50% equal:', '100% Free', '75%', '80%', '60%', 'B', '50 + 50 - 25 = 75% discount (NOT 100%!).'),
      mcq('Buy 4 Get 1 Free equals discount %:', '20%', '25%', '15%', '10%', 'A', '1/(4+1) × 100 = 20%.'),
      mcq('What MP should be set on a ₹400 item to gain 20% after 20% discount?', '₹500', '₹600', '₹560', '₹480', 'B', 'SP needed = 480. 80% of MP = 480 -> MP = ₹600.'),
      mcq('MP = ₹2,000, two discounts 10% and 10%. Final SP:', '₹1,600', '₹1,620', '₹1,640', '₹1,700', 'B', '2000 × 0.9 × 0.9 = ₹1,620.'),
      mcq('Difference between single 30% discount and successive 20% & 10% on ₹1,000:', '₹0', '₹20', '₹30', '₹10', 'B', '30% vs 28% -> 2% of 1000 = ₹20.'),
      mcq('If MP/CP = 5/4 and discount is 10%, profit % is:', '12.5%', '15%', '10%', '20%', 'A', 'CP=400, MP=500 -> SP=450 -> 50/400 = 12.5%.'),
      mcq('A book priced ₹300 sells for ₹240. Discount %:', '15%', '20%', '25%', '30%', 'B', '60/300 × 100 = 20%.')
    ],
    revision: ['Discount is on MP.', 'Equivalent discount = d1 + d2 - (d1×d2)/100.', 'CP × (100+P%) = MP × (100-D%).']
  }),

  makeLesson(2, 6, 'Simple Interest (SI)', 'Flat yearly bank interest: SI = (P × R × T) / 100', {
    what_is_it: 'Simple Interest is the extra money earned or paid on an original sum (Principal) at a fixed % every year.',
    why_use_it: 'Bank loans, savings deposits, and money-lending calculations.',
    simple_example: 'Deposit ₹1,000 at 10% per year. Every year you get ₹100. In 3 years, total interest = ₹300, total amount = ₹1,300!',
    step_by_step: ['SI = (P × R × T) / 100.', 'Amount (A) = Principal (P) + SI.'],
    solved_examples: [{ q: 'Find SI on ₹2,000 at 5% for 4 years.', steps: ['(2000 × 5 × 4) / 100 = 20 × 20 = ₹400.'], a: '₹400' }],
    shortcut: 'Think of Total Interest % = R × T! So 5% for 4 years simply means 20% of Principal!',
    easy_practice: [
      mcq('SI on ₹100 at 8% for 1 year is:', '₹8', '₹80', '₹108', '₹16', 'A', '8% of 100 = ₹8.'),
      mcq('SI on ₹1,000 at 10% for 2 years:', '₹100', '₹200', '₹1,200', '₹150', 'B', '20% of 1000 = ₹200.'),
      mcq('If Principal = ₹500 and SI = ₹150, Total Amount is:', '₹350', '₹650', '₹600', '₹550', 'B', '500 + 150 = ₹650.'),
      mcq('6 months equals how many years?', '0.25', '0.5', '0.6', '2', 'B', '6/12 = 1/2 = 0.5 year.'),
      mcq('If SI on a sum for 3 years is ₹300, SI for 1 year is:', '₹50', '₹100', '₹150', '₹900', 'B', '300 ÷ 3 = ₹100/year.')
    ],
    exam_test: [
      mcq('Find SI on ₹4,000 at 7.5% for 2 years:', '₹500', '₹600', '₹700', '₹550', 'B', '7.5% × 2 = 15% of 4000 = ₹600.'),
      mcq('In how many years will ₹1,000 become ₹1,500 at 10% SI?', '4 years', '5 years', '6 years', '3 years', 'B', 'SI needed = ₹500 (50% of P). 50% ÷ 10% = 5 years.'),
      mcq('At what rate % will a sum double itself in 10 years at SI?', '5%', '10%', '12%', '8%', 'B', 'Double = 100% interest. 100 / 10 = 10%.'),
      mcq('Find Principal if SI for 4 years at 5% is ₹600:', '₹2,500', '₹3,000', '₹3,500', '₹2,000', 'B', '20% of P = 600 -> P = 600 × 5 = ₹3,000.'),
      mcq('SI on ₹3,000 for 8 months at 6% per annum:', '₹100', '₹120', '₹144', '₹180', 'B', '(3000 × 6 × 8/12) / 100 = ₹120.'),
      mcq('A sum triples itself in 20 years at SI. Rate %:', '5%', '10%', '15%', '20%', 'B', 'Triple means +200% interest -> 200/20 = 10%.'),
      mcq('Amount is ₹1,360 in 3 years at 12% SI. Find Principal:', '₹900', '₹1,000', '₹1,100', '₹1,200', 'B', 'Total = 100% + 36% = 136% = 1360 -> P = ₹1,000.'),
      mcq('If SI for 2 years is ₹240, what is SI for 5 years at same rate?', '₹480', '₹600', '₹500', '₹720', 'B', '₹120/year × 5 = ₹600.'),
      mcq('Difference between SI on ₹1,000 at 10% for 4 yrs vs 8% for 4 yrs:', '₹40', '₹80', '₹120', '₹60', 'B', '(10-8)% × 4 = 8% of 1000 = ₹80.'),
      mcq('SI on ₹2,500 from 1 Jan to 26 May (146 days = 2/5 yr) at 5%:', '₹40', '₹50', '₹60', '₹45', 'B', '2500 × (5/100) × (2/5) = ₹50.')
    ],
    revision: ['Total SI % = R × T.', 'Doubles = 100% interest; Triples = 200% interest.', 'Convert months ÷ 12, days ÷ 365.']
  }),

  makeLesson(2, 7, 'Compound Interest (CI)', 'Interest on interest, tree method, and 2-year CI-SI difference', {
    what_is_it: 'In Compound Interest, every year’s interest is added to the Principal so next year you earn interest on the previous interest too!',
    why_use_it: 'Fixed deposits, mutual funds, population growth, and AP Constable exams use CI.',
    simple_example: '₹1,000 at 10% CI for 2 years: Year 1 interest = ₹100 (Amount = ₹1,100). Year 2 interest = 10% of 1,100 = ₹110! Total CI = ₹210 (₹10 more than SI!).',
    step_by_step: ['For 2 years at R%: Effective CI % = R + R + (R²/100). Example: 10% -> 10 + 10 + 1 = 21%!'],
    solved_examples: [{ q: 'Difference between CI and SI on ₹5,000 at 10% for 2 years.', steps: ['Diff = P × (R/100)² = 5000 × (1/100) = ₹50.'], a: '₹50' }],
    shortcut: '2-Year CI - SI = P(R/100)². Also 10% for 2 yrs = 21%, for 3 yrs = 33.1%!',
    easy_practice: [
      mcq('For 1 year (annual compounding), CI and SI are:', 'CI is bigger', 'SI is bigger', 'Equal', 'Double', 'C', 'In Year 1, there is no prior interest yet, so CI = SI.'),
      mcq('CI on ₹1,000 at 10% for 2 years is:', '₹200', '₹210', '₹220', '₹121', 'B', '21% of 1000 = ₹210.'),
      mcq('If compounded half-yearly, annual rate 10% becomes:', '20%', '5%', '10%', '2.5%', 'B', 'Half-yearly: halve the rate (5%) and double the time.'),
      mcq('₹100 becomes ₹121 in 2 years at 10% CI. Total CI:', '₹10', '₹20', '₹21', '₹11', 'C', '121 - 100 = ₹21.'),
      mcq('Effective % of 20% CI for 2 years is:', '40%', '42%', '44%', '48%', 'C', '20 + 20 + (400/100) = 44%.')
    ],
    exam_test: [
      mcq('Difference between CI and SI on ₹10,000 at 10% for 2 years:', '₹50', '₹100', '₹200', '₹150', 'B', '10000 × (10/100)² = 10000 × 0.01 = ₹100.'),
      mcq('Find Amount on ₹1,000 at 10% CI for 3 years:', '₹1,300', '₹1,331', '₹1,320', '₹1,310', 'B', '1000 × (1.1)³ = ₹1,331.'),
      mcq('A sum doubles in 4 years at CI. In how many years will it become 8 times?', '8 years', '12 years', '16 years', '24 years', 'B', '8 = 2³ -> 3 × 4 = 12 years!'),
      mcq('CI on ₹4,000 at 5% for 2 years:', '₹400', '₹410', '₹420', '₹405', 'B', '5+5+0.25 = 10.25% of 4000 = ₹410.'),
      mcq('If CI - SI for 2 years at 5% is ₹15, find Principal:', '₹4,000', '₹5,000', '₹6,000', '₹8,000', 'C', 'P × (5/100)² = 15 -> P/400 = 15 -> P = ₹6,000.'),
      mcq('At what rate % will ₹1,000 amount to ₹1,440 in 2 years CI?', '10%', '15%', '20%', '22%', 'C', '1440/1000 = 144/100 = (12/10)² -> 20%.'),
      mcq('Population 5,000 increases 20% per year. After 2 years:', '7,000', '7,200', '6,800', '7,400', 'B', '5000 × 1.2 × 1.2 = 7,200.'),
      mcq('₹8,000 at 10% per annum compounded half-yearly for 1 year gives Amount:', '₹8,800', '₹8,820', '₹8,840', '₹8,400', 'B', '5% for 2 half-years = 10.25% -> 8000 + 820 = ₹8,820.'),
      mcq('Find CI on ₹2,000 for 2 years at 20%:', '₹800', '₹880', '₹840', '₹900', 'B', '44% of 2000 = ₹880.'),
      mcq('A machine worth ₹10,000 depreciates 10% yearly. Value after 2 years:', '₹8,000', '₹8,100', '₹8,200', '₹7,900', 'B', '10000 × 0.9 × 0.9 = ₹8,100.')
    ],
    revision: ['2-yr CI % = 2R + R²/100.', '2-yr CI - SI = P(R/100)².', 'CI doubles in T yrs -> 2^n times in n×T yrs!']
  }),

  makeLesson(2, 8, 'Time and Work', 'LCM Work-Unit trick: never use messy fractions 1/A + 1/B again!', {
    what_is_it: 'Time and Work calculates how fast people or teams finish a task together or alone.',
    why_use_it: 'One of the top 3 favourite Arithmetic topics in AP Constable Prelims.',
    simple_example: 'A builds a wall in 6 days, B in 3 days. Assume wall has LCM(6,3) = 6 bricks! A lays 1 brick/day, B lays 2 bricks/day. Together = 3 bricks/day -> 6 ÷ 3 = 2 days!',
    step_by_step: ['1. Total Work = LCM of days.', '2. Daily Speed (Efficiency) = Total Work ÷ Days.', '3. Combined Days = Total Work ÷ Combined Speed.'],
    solved_examples: [{ q: 'A takes 10 days, B takes 15 days. Together?', steps: ['LCM(10,15) = 30 units.', 'A = 3/day, B = 2/day -> Together = 5/day.', '30 ÷ 5 = 6 days.'], a: '6 days' }],
    shortcut: 'For 2 people taking a and b days: Together = (a × b) / (a + b) days! Check: (10×15)/(10+15) = 150/25 = 6!',
    easy_practice: [
      mcq('If A does a job in 4 days, how much of it does he do in 1 day?', '1/2', '1/4', '1/3', '4', 'B', '1/4 of the work per day.'),
      mcq('A takes 6 days, B takes 6 days. Together they take:', '12 days', '3 days', '6 days', '4 days', 'B', 'Double speed -> half the time = 3 days.'),
      mcq('A takes 10 days, B takes 15 days. Together:', '5 days', '6 days', '8 days', '12.5 days', 'B', '(10×15)/25 = 6 days.'),
      mcq('More workers doing the same work will take:', 'More days', 'Fewer days', 'Same days', 'Zero days', 'B', 'Inverse relation: more workers = fewer days.'),
      mcq('5 men finish work in 4 days. 10 men finish it in:', '8 days', '2 days', '4 days', '1 day', 'B', 'Double men -> half days = 2 days.')
    ],
    exam_test: [
      mcq('A and B together take 12 days; A alone takes 20 days. B alone takes:', '25 days', '30 days', '35 days', '40 days', 'B', 'LCM(12,20)=60. (A+B)=5, A=3 -> B=2/day -> 60/2 = 30 days.'),
      mcq('A=12 days, B=15 days, C=20 days. All three together:', '4 days', '5 days', '6 days', '8 days', 'B', 'LCM=60. Speeds: 5+4+3 = 12/day -> 60/12 = 5 days.'),
      mcq('12 men finish a job in 15 days. How many days will 18 men take?', '10 days', '12 days', '9 days', '8 days', 'A', '12 × 15 = 18 × D -> D = 180/18 = 10 days.'),
      mcq('A is twice as fast as B. Together they take 14 days. A alone takes:', '21 days', '28 days', '42 days', '18 days', 'A', 'Speeds 2:1 -> total 3/day -> work=42 -> A = 42/2 = 21 days.'),
      mcq('A takes 10 days, B takes 20 days. They work together for 4 days, then A leaves. Remaining days for B:', '8 days', '10 days', '12 days', '6 days', 'A', 'Work=20. A=2, B=1. 4 days = 12 done, 8 left -> B takes 8 days.'),
      mcq('A+B=10, B+C=12, C+A=15 days. All three together:', '6 days', '8 days', '9 days', '10 days', 'B', 'LCM=60. 2(A+B+C)=6+5+4=15 -> A+B+C=7.5 -> 60/7.5 = 8 days.'),
      mcq('8 men working 6 hrs/day finish in 10 days. 12 men working 5 hrs/day take:', '6 days', '8 days', '10 days', '12 days', 'B', '8×6×10 = 12×5×D -> 480 = 60D -> D = 8 days.'),
      mcq('A does 1/3 work in 5 days, B does 2/5 work in 10 days. Together:', '9 3/8 days', '10 days', '8 days', '12 days', 'A', 'A full=15, B full=25. 15×25/40 = 75/8 = 9 3/8 days.'),
      mcq('Wages of ₹1,500 split between A (10 days) and B (15 days) working together. A gets:', '₹600', '₹900', '₹1,000', '₹750', 'B', 'Speed ratio 3:2 -> A gets 3/5 of 1500 = ₹900.'),
      mcq('A does work in 8 days, B in 12 days. Working on alternate days starting with A:', '9 days', '9.5 days', '10 days', '8.5 days', 'B', 'Work=24. 2 days = 3+2 = 5 units. 8 days = 20. Day 9(A)=23. Day 10(B needs 1/2 day) -> 9.5 days.')
    ],
    revision: ['LCM Work-Unit method avoids all fractions.', 'M1×D1×H1 / W1 = M2×D2×H2 / W2.', 'Wages split in ratio of Efficiency (work done).']
  }),

  makeLesson(2, 9, 'Pipes and Cisterns', 'Filling (+) and emptying (-) pipes using the same LCM tank-capacity trick', {
    what_is_it: 'Pipes and Cisterns is identical to Time & Work, except an outlet/leak pipe REMOVES water (minus speed)!',
    why_use_it: 'Frequently paired with Time & Work in AP Constable Arithmetic.',
    simple_example: 'A tap fills a 12-litre tank in 4 hrs (+3 L/hr). A leak empties it in 6 hrs (-2 L/hr). Net fill = 3 - 2 = +1 L/hr -> Tank fills in 12 hours!',
    step_by_step: ['Inlet pipe = (+) speed | Outlet/Leak pipe = (-) speed.'],
    solved_examples: [{ q: 'Tap fills in 10 hrs, outlet empties in 15 hrs. Time to fill?', steps: ['LCM=30 L. Fill=+3, Empty=-2. Net=+1/hr -> 30 hrs.'], a: '30 hours' }],
    shortcut: 'With 1 inlet (a) and 1 outlet (b): Time = (a × b) / (b - a)!',
    easy_practice: [
      mcq('Pipe A fills tank in 5 hrs. In 1 hour it fills:', '1/5', '5', '1/2', '2/5', 'A', '1/5 of the tank per hour.'),
      mcq('Pipe A fills in 4 hrs, Pipe B fills in 4 hrs. Together:', '8 hrs', '2 hrs', '4 hrs', '1 hr', 'B', 'Double fill speed -> 2 hours.'),
      mcq('Pipe A fills (+3 L/hr) and leak empties (-1 L/hr) on a 10 L tank. Net fill per hour:', '4 L', '2 L', '3 L', '1 L', 'B', '3 - 1 = 2 L/hr.'),
      mcq('From above, time to fill 10 L tank:', '2 hrs', '5 hrs', '10 hrs', '4 hrs', 'B', '10 ÷ 2 = 5 hours.'),
      mcq('Two taps fill in 6 hrs and 12 hrs. Together:', '3 hrs', '4 hrs', '5 hrs', '9 hrs', 'B', '(6×12)/(6+12) = 72/18 = 4 hours.')
    ],
    exam_test: [
      mcq('A fills in 12 min, B in 15 min, C empties in 10 min. All opened together:', '15 min', '20 min', '30 min', '45 min', 'B', 'LCM=60. +5 +4 -6 = +3 L/min -> 60/3 = 20 min.'),
      mcq('Tap fills tank in 8 hrs, but due to a leak takes 10 hrs. Leak alone empties full tank in:', '30 hrs', '40 hrs', '20 hrs', '50 hrs', 'B', 'LCM=40. Tap=+5, Net=+4 -> Leak=-1/hr -> 40 hours.'),
      mcq('Pipes A and B fill in 20 and 30 min. Both run 6 min, then A closes. Remaining time for B:', '12 min', '15 min', '18 min', '10 min', 'B', 'LCM=60. A=3, B=2. 6 min = 30 L done. 30 L left ÷ 2 = 15 min.'),
      mcq('Tap A fills in 6 hrs. After half tank is filled, 3 more identical taps open. Total time:', '3 hrs', '3 hrs 45 min', '4 hrs', '4 hrs 30 min', 'B', 'Half = 3 hrs. Remaining half by 4 taps = 3/4 hr = 45 min -> 3h 45m.'),
      mcq('Pipe A fills 3 times faster than B. Together they take 18 min. B alone takes:', '54 min', '72 min', '36 min', '60 min', 'B', 'Speeds 3+1=4 -> Tank=72. B=72/1 = 72 min.'),
      mcq('Inlet fills in 15 hrs, outlet empties in 10 hrs on a FULL tank. Time to empty:', '25 hrs', '30 hrs', '20 hrs', '45 hrs', 'B', 'LCM=30. +2 -3 = -1/hr -> 30 hours to empty.'),
      mcq('Two pipes fill in 10 hrs and 12 hrs; waste pipe empties in 20 hrs. Together to fill:', '7.5 hrs', '8 hrs', '6 hrs', '10 hrs', 'A', 'LCM=60. +6 +5 -3 = +8/hr -> 60/8 = 7.5 hours.'),
      mcq('Bucket capacity 9 L takes 12 buckets to fill a drum. With 6 L buckets, how many needed?', '15', '18', '20', '16', 'B', '12 × 9 = 108 L ÷ 6 = 18 buckets.'),
      mcq('Tap A (15 min) and B (20 min) fill; A closes after 4 min. Total time to fill tank:', '12 min', '14 min 40 sec', '15 min', '16 min', 'B', 'Cap=60. 4 min(A+B)=28 L. 32 L left for B(3/min) = 10m 40s. Total = 14m 40s.'),
      mcq('Tap fills in 12 min, another in 24 min. Together:', '6 min', '8 min', '9 min', '10 min', 'B', '(12×24)/36 = 8 min.')
    ],
    revision: ['Outlet pipes get MINUS efficiency.', 'Tank = LCM of all pipe times.']
  }),

  makeLesson(2, 10, 'Time, Speed and Distance', 'DST triangle, km/h <-> m/s (5/18), and relative speed', {
    what_is_it: 'Speed tells how much distance is covered in 1 unit of time (1 hour or 1 second).',
    why_use_it: 'Police running/physical tests, vehicle travel time, and 2–4 exam questions every paper!',
    simple_example: 'If a bike travels 100 km in 2 hours, its speed is 100 ÷ 2 = 50 km/h.',
    step_by_step: ['Distance = Speed × Time.', 'km/h to m/s: multiply by 5/18.', 'm/s to km/h: multiply by 18/5.'],
    solved_examples: [{ q: 'Convert 72 km/h to m/s.', steps: ['72 × (5/18) = 4 × 5 = 20 m/s.'], a: '20 m/s' }],
    shortcut: 'Memorize the 18-table link: 18 km/h = 5 m/s | 36 = 10 | 54 = 15 | 72 = 20 | 90 = 25!',
    easy_practice: [
      mcq('Speed = 40 km/h, Time = 3 hours. Distance =', '100 km', '120 km', '140 km', '80 km', 'B', '40 × 3 = 120 km.'),
      mcq('Distance = 150 km, Speed = 50 km/h. Time =', '2 hrs', '3 hrs', '4 hrs', '5 hrs', 'B', '150 ÷ 50 = 3 hours.'),
      mcq('36 km/h equals how many m/s?', '5 m/s', '10 m/s', '15 m/s', '20 m/s', 'B', '36 × 5/18 = 10 m/s.'),
      mcq('15 m/s equals how many km/h?', '45 km/h', '54 km/h', '60 km/h', '72 km/h', 'B', '15 × 18/5 = 54 km/h.'),
      mcq('A runner runs 100 m in 10 seconds. Speed is:', '5 m/s', '10 m/s', '15 m/s', '20 m/s', 'B', '100 ÷ 10 = 10 m/s.')
    ],
    exam_test: [
      mcq('A car covers 240 km in 4 hrs. To cover it in 3 hrs, speed must increase by:', '15 km/h', '20 km/h', '25 km/h', '30 km/h', 'B', 'Old speed = 60, New needed = 80 -> +20 km/h.'),
      mcq('Walking at 3/4 of usual speed, a man is 20 min late. Usual time:', '40 min', '60 min', '80 min', '50 min', 'B', 'Time ratio 4:3 -> 1 part = 20 min -> usual = 3×20 = 60 min.'),
      mcq('A constable chases a thief 200 m ahead. Constable runs 10 km/h, thief 8 km/h. Time to catch:', '4 min', '6 min', '8 min', '10 min', 'B', 'Rel speed = 2 km/h = 2000 m/60 min = 100/3 m/min. 200 ÷ (100/3) = 6 min.'),
      mcq('Going at 30 km/h reaches 10 min late; at 40 km/h reaches 5 min early. Distance:', '25 km', '30 km', '35 km', '40 km', 'B', 'D = (30×40/10) × (15/60) = 120 × 1/4 = 30 km.'),
      mcq('Convert 90 km/h to m/s:', '20 m/s', '25 m/s', '30 m/s', '15 m/s', 'B', '90 × 5/18 = 25 m/s.'),
      mcq('Average speed for 120 km at 40 km/h and 120 km at 60 km/h:', '48 km/h', '50 km/h', '52 km/h', '45 km/h', 'A', '2×40×60 / 100 = 48 km/h.'),
      mcq('A cyclist covers 600 m in 5 minutes. Speed in km/h:', '5.4', '7.2', '6.0', '8.4', 'B', '600/300 = 2 m/s × 18/5 = 7.2 km/h.'),
      mcq('Two buses start towards each other from 300 km apart at 40 and 60 km/h. Meet in:', '2 hrs', '3 hrs', '4 hrs', '2.5 hrs', 'B', '300 ÷ (40+60) = 3 hours.'),
      mcq('Ratio of speeds of A and B is 3:4. Ratio of times for same distance:', '3:4', '4:3', '9:16', '1:1', 'B', 'Speed and Time are inversely proportional -> 4:3.'),
      mcq('Excluding stoppages, bus speed is 50 km/h; including stoppages, 40 km/h. Stoppage min/hr:', '10 min', '12 min', '15 min', '8 min', 'B', '(50-40)/50 × 60 = 12 min/hr.')
    ],
    revision: ['D = S × T.', 'km/h × 5/18 = m/s | m/s × 18/5 = km/h.', 'Opposite = Add speeds | Same direction = Subtract speeds.']
  }),

  makeLesson(2, 11, 'Trains Problems', 'Pole vs Platform distance and two trains crossing', {
    what_is_it: 'Train problems apply Time-Speed-Distance using the length of the train (and platform) as distance.',
    why_use_it: 'Classic AP Police exam question type with guaranteed marks.',
    simple_example: 'When a 100 m train passes a tiny electric pole, it only travels its own 100 m length. When it crosses a 150 m bridge, it must travel 100 + 150 = 250 m!',
    step_by_step: ['Pole / Standing Man: Distance = Train Length.', 'Platform / Bridge / Tunnel: Distance = Train + Platform Length.'],
    solved_examples: [{ q: '200 m train at 72 km/h crosses a 100 m bridge in?', steps: ['72 km/h = 20 m/s.', 'Dist = 200+100 = 300 m.', 'Time = 300/20 = 15 sec.'], a: '15 seconds' }],
    shortcut: 'Opposite direction trains: Add Lengths AND Add Speeds! Same direction: Add Lengths, SUBTRACT Speeds!',
    easy_practice: [
      mcq('120 m train at 12 m/s crosses a pole in:', '8 sec', '10 sec', '12 sec', '15 sec', 'B', '120 ÷ 12 = 10 seconds.'),
      mcq('100 m train crosses a 200 m platform. Total distance to travel:', '100 m', '200 m', '300 m', '150 m', 'C', '100 + 200 = 300 m.'),
      mcq('54 km/h in m/s is:', '10', '15', '20', '25', 'B', '54 × 5/18 = 15 m/s.'),
      mcq('Two trains moving in opposite directions at 40 and 50 km/h have relative speed:', '10 km/h', '90 km/h', '45 km/h', '20 km/h', 'B', 'Opposite -> Add: 40 + 50 = 90 km/h.'),
      mcq('Two trains moving in the SAME direction at 60 and 40 km/h have relative speed:', '100 km/h', '20 km/h', '50 km/h', '10 km/h', 'B', 'Same direction -> Subtract: 60 - 40 = 20 km/h.')
    ],
    exam_test: [
      mcq('180 m train at 54 km/h crosses a 270 m platform in:', '20 sec', '25 sec', '30 sec', '35 sec', 'C', '15 m/s; (180+270)/15 = 450/15 = 30 sec.'),
      mcq('Train crosses a pole in 10 sec and a 200 m platform in 20 sec. Train length:', '100 m', '150 m', '200 m', '250 m', 'C', 'Extra 10 sec covers 200 m platform -> Speed=20 m/s -> Train=20×10=200 m.'),
      mcq('Two 150 m trains run opposite at 45 km/h and 63 km/h. Time to cross each other:', '8 sec', '10 sec', '12 sec', '15 sec', 'B', 'Rel speed = 108 km/h = 30 m/s. Dist = 300 m. 300/30 = 10 sec.'),
      mcq('A 250 m train at 72 km/h overtakes a man walking same way at 12 km/h in:', '12 sec', '15 sec', '18 sec', '20 sec', 'B', 'Rel speed = 60 km/h = 50/3 m/s. 250 ÷ (50/3) = 15 sec.'),
      mcq('Train takes 15 sec to pass a pole at 20 m/s. Train length:', '200 m', '250 m', '300 m', '350 m', 'C', '20 × 15 = 300 m.'),
      mcq('Two trains 120 m and 180 m run same direction at 50 and 32 km/h. Crossing time:', '50 sec', '60 sec', '40 sec', '45 sec', 'B', 'Rel speed = 18 km/h = 5 m/s. Dist = 300 m -> 60 sec.'),
      mcq('Train at 90 km/h crosses a 250 m bridge in 22 sec. Train length:', '250 m', '300 m', '350 m', '200 m', 'B', '25 m/s × 22 = 550 m -> 550 - 250 = 300 m.'),
      mcq('A train crosses a man standing on a platform in 8 sec and the platform in 20 sec at 15 m/s. Platform length:', '120 m', '150 m', '180 m', '200 m', 'C', 'Extra 12 sec × 15 m/s = 180 m.'),
      mcq('Train of length 100 m crosses 100 m bridge in 10 sec. Speed in km/h:', '54', '60', '72', '90', 'C', '200/10 = 20 m/s = 72 km/h.'),
      mcq('Two equal-length trains cross a pole in 4 sec and 6 sec. Moving opposite, they cross each other in:', '4.8 sec', '5 sec', '5.2 sec', '6 sec', 'A', '(2×4×6)/(4+6) = 48/10 = 4.8 sec.')
    ],
    revision: ['Always convert km/h to m/s first.', 'Pole = L | Platform = L + P.', 'Length is ALWAYS added for two trains.']
  }),

  makeLesson(2, 12, 'Boats and Streams', 'Downstream (u+v), Upstream (u-v), and easy u & v formulas', {
    what_is_it: 'When a boat moves WITH the river current (Downstream), the river helps it! When it goes AGAINST the current (Upstream), the river slows it down.',
    why_use_it: 'Easy 2-formula chapter in AP Constable Arithmetic.',
    simple_example: 'Your cycling speed is 10 km/h, and wind pushes behind at 2 km/h -> speed becomes 12 km/h! Against wind -> 10 - 2 = 8 km/h!',
    step_by_step: ['Downstream (D) = Boat (u) + Stream (v).', 'Upstream (U) = Boat (u) - Stream (v).', 'u = (D + U) / 2  |  v = (D - U) / 2.'],
    solved_examples: [{ q: 'Downstream = 14 km/h, Upstream = 8 km/h. Find boat & stream speeds.', steps: ['u = (14+8)/2 = 11.', 'v = (14-8)/2 = 3.'], a: 'Boat = 11 km/h, Stream = 3 km/h' }],
    shortcut: 'Boat speed = Average of D and U! Stream speed = Half of difference of D and U!',
    easy_practice: [
      mcq('Boat in still water = 12 km/h, Stream = 3 km/h. Downstream speed:', '9 km/h', '15 km/h', '12 km/h', '36 km/h', 'B', '12 + 3 = 15 km/h.'),
      mcq('Boat = 12 km/h, Stream = 3 km/h. Upstream speed:', '9 km/h', '15 km/h', '4 km/h', '10 km/h', 'A', '12 - 3 = 9 km/h.'),
      mcq('Downstream = 20 km/h, Upstream = 10 km/h. Still-water boat speed:', '12 km/h', '15 km/h', '5 km/h', '18 km/h', 'B', '(20 + 10) / 2 = 15 km/h.'),
      mcq('From above, stream speed is:', '3 km/h', '5 km/h', '10 km/h', '2 km/h', 'B', '(20 - 10) / 2 = 5 km/h.'),
      mcq('Boat goes 30 km downstream in 2 hours. Downstream speed:', '15 km/h', '60 km/h', '10 km/h', '28 km/h', 'A', '30 ÷ 2 = 15 km/h.')
    ],
    exam_test: [
      mcq('A boat goes 24 km downstream in 3 hrs and 24 km upstream in 6 hrs. Boat speed in still water:', '4 km/h', '6 km/h', '8 km/h', '5 km/h', 'B', 'D=8, U=4 -> u=(8+4)/2 = 6 km/h.'),
      mcq('Man rows at 10 km/h in still water; river flows at 2 km/h. Time to go 24 km downstream:', '2 hrs', '3 hrs', '2.5 hrs', '4 hrs', 'A', 'D = 12 km/h -> 24/12 = 2 hours.'),
      mcq('Time for same 24 km upstream (u=10, v=2):', '2 hrs', '3 hrs', '4 hrs', '2.4 hrs', 'B', 'U = 8 km/h -> 24/8 = 3 hours.'),
      mcq('Boat takes twice as long upstream as downstream for same distance. If stream is 3 km/h, boat speed:', '6 km/h', '9 km/h', '12 km/h', '8 km/h', 'B', '(u+3)/(u-3) = 2/1 -> u+3 = 2u-6 -> u = 9 km/h.'),
      mcq('Swimmer speed downstream is 13 km/h and stream is 2.5 km/h. Upstream speed:', '8 km/h', '10.5 km/h', '9 km/h', '7.5 km/h', 'A', 'u = 13 - 2.5 = 10.5 -> U = 10.5 - 2.5 = 8 km/h.'),
      mcq('A boat goes 18 km upstream and returns 18 km downstream in total 4.5 hrs. If u=9, stream speed:', '2 km/h', '3 km/h', '4 km/h', '1.5 km/h', 'B', '18/(9-v) + 18/(9+v) = 4.5 -> test v=3: 18/6 + 18/12 = 3 + 1.5 = 4.5!'),
      mcq('Stream speed is 4 km/h, upstream speed is 12 km/h. Downstream speed:', '16 km/h', '20 km/h', '24 km/h', '18 km/h', 'B', 'u = 12 + 4 = 16 -> D = 16 + 4 = 20 km/h.'),
      mcq('Man rows 1 km in 5 min downstream and 1 km in 12 min upstream. River speed:', '2.5 km/h', '3.5 km/h', '4 km/h', '3 km/h', 'B', 'D = 12 km/h, U = 5 km/h -> v = (12-5)/2 = 3.5 km/h.'),
      mcq('Boat travels 36 km downstream at 18 km/h and 36 km upstream at 12 km/h. Total time:', '4 hrs', '5 hrs', '6 hrs', '4.5 hrs', 'B', '2 + 3 = 5 hours.'),
      mcq('If D = 16 and U = 10, find u : v:', '13 : 3', '3 : 13', '8 : 5', '5 : 3', 'A', 'u = 13, v = 3 -> 13 : 3.')
    ],
    revision: ['D = u + v, U = u - v.', 'u = (D+U)/2, v = (D-U)/2.']
  }),

  makeLesson(2, 13, 'Partnership', 'Sharing business profits by Money × Time', {
    what_is_it: 'When two or more friends start a business, profit is shared according to how much money each invested AND for how many months.',
    why_use_it: 'Direct application of Ratios in business problems.',
    simple_example: 'Ravi puts ₹1,000 for 12 months; Kiran puts ₹2,000 for 6 months. Both have Investment×Time = 12,000! So they share profit 1:1 (equally)!',
    step_by_step: ['Profit Ratio = (Investment_A × Months_A) : (Investment_B × Months_B).'],
    solved_examples: [{ q: 'A puts ₹5,000, B puts ₹7,000 for 1 year. Total profit ₹2,400. B gets?', steps: ['Ratio = 5:7 (12 parts). 1 part = 200 -> B = 7×200 = ₹1,400.'], a: '₹1,400' }],
    shortcut: 'Cancel common zeros and common months BEFORE multiplying!',
    easy_practice: [
      mcq('A invests ₹100 and B invests ₹200 for same time. Profit ratio:', '1 : 2', '2 : 1', '1 : 1', '1 : 3', 'A', '100 : 200 = 1 : 2.'),
      mcq('Ratio 1:2 on ₹300 profit gives B:', '₹100', '₹150', '₹200', '₹250', 'C', '2/3 of 300 = ₹200.'),
      mcq('If investments are equal, profit depends on:', 'Age', 'Time duration', 'Name', 'Nothing', 'B', 'Profit is proportional to Time.'),
      mcq('A invests ₹3,000 for 4 months, B ₹2,000 for 6 months. Ratio:', '3 : 2', '1 : 1', '2 : 3', '4 : 3', 'B', '12,000 : 12,000 = 1 : 1.'),
      mcq('A working partner gets 10% extra salary of ₹1,000 profit before splitting rest equally. A’s total:', '₹500', '₹550', '₹600', '₹450', 'B', 'Salary ₹100 + half of ₹900 (₹450) = ₹550.')
    ],
    exam_test: [
      mcq('A starts with ₹6,000; B joins after 4 months with ₹9,000. End-of-year profit ratio:', '1 : 1', '2 : 3', '3 : 2', '4 : 3', 'A', 'A=6×12=72; B=9×8=72 -> 1 : 1.'),
      mcq('A, B, C invest in ratio 2:3:5 for 12, 8, 6 months. Profit ratio:', '4 : 4 : 5', '2 : 3 : 5', '6 : 4 : 5', '8 : 8 : 5', 'A', '24 : 24 : 30 ÷ 6 = 4 : 4 : 5.'),
      mcq('Total profit ₹4,500. A and B invested ₹4,000 and ₹5,000 for 1 year. A’s share:', '₹2,000', '₹2,500', '₹1,800', '₹2,250', 'A', '4/9 of 4500 = ₹2,000.'),
      mcq('A invests ₹8,000; B joins after 6 months with ₹12,000. Year profit ₹5,600. B gets:', '₹2,400', '₹3,200', '₹2,800', '₹2,000', 'A', 'A=8×12=96, B=12×6=72 -> 4:3 -> B = 3/7 × 5600 = ₹2,400.'),
      mcq('A and B share profit in ratio 3:5. A invested for 8 months, B for 12 months. Investment ratio:', '9 : 10', '3 : 5', '5 : 3', '10 : 9', 'A', '(3/8) : (5/12) = 9 : 10.'),
      mcq('P, Q, R share ₹7,200 in 3:4:5. Difference between R and P:', '₹1,200', '₹1,800', '₹600', '₹2,400', 'A', '(5-3)/12 × 7200 = 2 × 600 = ₹1,200.'),
      mcq('A invests ₹10,000, withdraws ₹4,000 after 6 months. Year-end weighted capital:', '₹96,000', '₹84,000', '₹1,00,000', '₹72,000', 'A', '10000×6 + 6000×6 = 60000 + 36000 = ₹96,000.'),
      mcq('Profit ratio is 2:3, time ratio is 4:5. Investment ratio:', '5 : 6', '8 : 15', '6 : 5', '3 : 4', 'A', '(2/4) : (3/5) = 1/2 : 3/5 = 5 : 6.'),
      mcq('A invests 1/3 capital for 1/3 time, B 1/6 for 1/6 time, C rest for full time. Ratio:', '4 : 1 : 18', '2 : 1 : 9', '1 : 2 : 6', '4 : 2 : 9', 'A', 'A=1/9, B=1/36, C=1/2 × 1 = 1/2 -> ×36 = 4 : 1 : 18.'),
      mcq('A gets ₹800 out of ₹2,000 profit. If B invested ₹6,000 for same time, A invested:', '₹4,000', '₹4,500', '₹5,000', '₹3,000', 'A', 'Profit ratio 800:1200 = 2:3 -> A = 2/3 of 6000 = ₹4,000.')
    ],
    revision: ['Profit = Investment × Time.', 'Investment Ratio = Profit Ratio ÷ Time Ratio.']
  }),

  makeLesson(2, 14, 'Mixture and Alligation', 'The cross-subtraction trick for mixing cheap & costly items', {
    what_is_it: 'Alligation is a quick cross-subtraction diagram to find the mixing ratio when two ingredients of different prices/strengths are blended.',
    why_use_it: 'Solves rice mixing, milk-water, and even weighted average/interest questions in 10 seconds!',
    simple_example: 'Mix ₹20/kg rice with ₹30/kg rice to make a ₹24/kg mix. Cross subtract: (30-24) : (24-20) = 6 : 4 = 3 : 2!',
    step_by_step: ['Write Cheap left, Costly right, Mean in centre.', 'Subtract diagonally: (Costly - Mean) : (Mean - Cheap).'],
    solved_examples: [{ q: 'Milk ₹40/L mixed with water (₹0/L) to sell at cost ₹30/L. Ratio of milk to water?', steps: ['40 and 0 around 30 -> (30-0) : (40-30) = 30 : 10 = 3 : 1.'], a: '3 : 1' }],
    shortcut: 'Mean value ALWAYS lies strictly between the Cheap and Costly values!',
    easy_practice: [
      mcq('Mix 2 L milk and 1 L water. Ratio of milk to water is:', '1 : 2', '2 : 1', '3 : 1', '1 : 3', 'B', '2 : 1.'),
      mcq('In 30 L mixture of milk and water (ratio 2:1), how much milk?', '10 L', '15 L', '20 L', '25 L', 'C', '2/3 of 30 = 20 L.'),
      mcq('Cost of mixing 1 kg ₹20 rice and 1 kg ₹30 rice per kg:', '₹24', '₹25', '₹26', '₹28', 'B', '(20+30)/2 = ₹25/kg.'),
      mcq('In alligation, price of pure water is taken as:', '₹10', '₹1', '₹0', '₹100', 'C', 'Water costs ₹0.'),
      mcq('If ₹10 tea and ₹20 tea mix to give ₹15 tea, ratio is:', '1 : 1', '2 : 1', '1 : 2', '3 : 2', 'A', '15 is exact midpoint -> 1 : 1.')
    ],
    exam_test: [
      mcq('In what ratio must ₹30/kg sugar mix with ₹45/kg sugar to get ₹35/kg?', '2 : 1', '1 : 2', '3 : 2', '2 : 3', 'A', '(45-35):(35-30) = 10:5 = 2:1.'),
      mcq('60 L mixture has milk & water in 2:1. How much water to add to make ratio 1:2?', '30 L', '40 L', '60 L', '20 L', 'C', 'Milk=40, Water=20. To make 40:W = 1:2, W=80 -> add 60 L.'),
      mcq('Mix 20% alcohol and 50% alcohol to get 30% alcohol. Ratio:', '2 : 1', '1 : 2', '3 : 1', '1 : 3', 'A', '(50-30):(30-20) = 20:10 = 2:1.'),
      mcq('3 kg of ₹40/kg rice mixed with 2 kg of ₹50/kg rice. Average price/kg:', '₹44', '₹45', '₹46', '₹42', 'A', '(120 + 100) / 5 = 220/5 = ₹44/kg.'),
      mcq('A 40 L milk container has 4 L removed and replaced by water twice. Milk left:', '32.4 L', '32 L', '33.6 L', '30 L', 'A', '40 × (1 - 4/40)² = 40 × 0.81 = 32.4 L.'),
      mcq('Class avg 60; boys avg 65, girls avg 50. Ratio of boys to girls:', '2 : 1', '1 : 2', '3 : 1', '3 : 2', 'A', '(60-50):(65-60) = 10:5 = 2:1.'),
      mcq('₹10,000 lent partly at 8% and partly at 12% gives 9.6% overall. Amount at 8%:', '₹4,000', '₹6,000', '₹5,000', '₹7,000', 'B', '(12-9.6):(9.6-8) = 2.4:1.6 = 3:2 -> 3/5 of 10000 = ₹6,000.'),
      mcq('Alloy A (3:1 copper:zinc) and Alloy B (1:3) mixed equally. New ratio:', '1 : 1', '2 : 1', '3 : 2', '4 : 3', 'A', '(3/4 + 1/4) : (1/4 + 3/4) = 1 : 1.'),
      mcq('In 45 L mixture, milk:water = 4:1. Water in litres:', '9 L', '10 L', '12 L', '36 L', 'A', '1/5 of 45 = 9 L.'),
      mcq('Water added to ₹60/L milk to sell at ₹48/L without profit/loss. Milk:Water ratio:', '4 : 1', '5 : 1', '3 : 1', '4 : 3', 'A', '(48-0):(60-48) = 48:12 = 4:1.')
    ],
    revision: ['Alligation Ratio = (Costly - Mean) : (Mean - Cheap).', 'Replacement formula: Final = Initial × (1 - x/V)^n.']
  }),

  makeLesson(2, 15, 'Mensuration (2D & 3D Shapes)', 'Area, Perimeter & Volume of Square, Rectangle, Circle, Cube, Cylinder & Cone', {
    what_is_it: 'Mensuration measures the boundary (Perimeter), flat surface (Area), and inside capacity (Volume) of shapes.',
    why_use_it: 'Painting walls, fencing a farm, or filling water tanks — guaranteed 2–3 questions in Prelims.',
    simple_example: 'Perimeter = walking around the boundary of a field (add all sides). Area = grass covering the inside of the field (Length × Breadth)!',
    step_by_step: ['Rectangle: Area = l×b, Perimeter = 2(l+b).', 'Square: Area = a², Perimeter = 4a.', 'Circle: Area = πr², Circumference = 2πr (π ≈ 22/7).'],
    solved_examples: [{ q: 'Circle radius = 7 cm. Find area and circumference.', steps: ['Area = (22/7)×7×7 = 154 cm².', 'Circumference = 2×(22/7)×7 = 44 cm.'], a: '154 cm² and 44 cm' }],
    shortcut: 'Circle Radius = 7 -> Circumference = 44, Area = 154! If radius doubles (14), Circumference doubles (88), Area becomes 4× (616)!',
    visual_diagram: { type: 'geometry_shapes' },
    easy_practice: [
      mcq('Area of rectangle 8 m × 5 m is:', '13 m²', '26 m²', '40 m²', '80 m²', 'C', '8 × 5 = 40 m².'),
      mcq('Perimeter of a square of side 6 cm is:', '12 cm', '24 cm', '36 cm', '18 cm', 'B', '4 × 6 = 24 cm.'),
      mcq('Area of triangle with base 10 cm and height 6 cm:', '60 cm²', '30 cm²', '16 cm²', '20 cm²', 'B', '1/2 × 10 × 6 = 30 cm².'),
      mcq('Volume of cube of side 3 cm is:', '9 cm³', '18 cm³', '27 cm³', '54 cm³', 'C', '3³ = 27 cm³.'),
      mcq('Circumference of circle with radius 7 cm (π = 22/7):', '22 cm', '44 cm', '154 cm', '14 cm', 'B', '2 × 22/7 × 7 = 44 cm.')
    ],
    exam_test: [
      mcq('If side of a square increases by 20%, area increases by:', '20%', '40%', '44%', '48%', 'C', '20 + 20 + 4 = 44%.'),
      mcq('Diagonal of a rectangle 12 cm × 5 cm is:', '17 cm', '13 cm', '15 cm', '14 cm', 'B', '√(12² + 5²) = √169 = 13 cm (5-12-13 triplet!).'),
      mcq('Volume of a cylinder with radius 7 cm and height 10 cm:', '440 cm³', '1,540 cm³', '770 cm³', '2,200 cm³', 'B', 'πr²h = 154 × 10 = 1,540 cm³.'),
      mcq('A cone and cylinder have same radius and height. Ratio of their volumes (Cone : Cylinder):', '1 : 2', '1 : 3', '2 : 3', '3 : 1', 'B', 'Cone = ⅓πr²h -> 1 : 3.'),
      mcq('Length of fencing around a rectangular park 50 m × 30 m at ₹10/m:', '₹800', '₹1,600', '₹1,500', '₹1,200', 'B', 'Perimeter = 2(80) = 160 m × ₹10 = ₹1,600.'),
      mcq('Area of a circle is 616 cm². Find its radius:', '7 cm', '14 cm', '21 cm', '28 cm', 'B', '4 × 154 = 616 -> radius = 2 × 7 = 14 cm!'),
      mcq('Total surface area of a cube of side 4 cm:', '64 cm²', '96 cm²', '48 cm²', '32 cm²', 'B', '6 × a² = 6 × 16 = 96 cm².'),
      mcq('Area of rhombus with diagonals 12 cm and 10 cm:', '120 cm²', '60 cm²', '44 cm²', '30 cm²', 'B', '1/2 × d1 × d2 = 1/2 × 12 × 10 = 60 cm².'),
      mcq('Area of an equilateral triangle of side 4 cm:', '4√3 cm²', '8√3 cm²', '16√3 cm²', '2√3 cm²', 'A', '(√3/4) × 4² = 4√3 cm².'),
      mcq('How many 2 cm cubes can be cut from a 6 cm cube?', '9', '18', '27', '36', 'C', '(6/2)³ = 3³ = 27.')
    ],
    revision: ['Memorize Circle r=7 => C=44, A=154.', 'Cone = ⅓ Cylinder.', 'Cuboid Volume = l × b × h.']
  }),

  makeLesson(2, 16, 'Data Interpretation (Tables & Charts)', 'Reading bar graphs, pie charts (360° / 100%), and comparison tables fast', {
    what_is_it: 'Data Interpretation (DI) asks simple percentage, average, and ratio questions based on a given table or chart.',
    why_use_it: 'One DI set gives 3–5 easy marks using basic addition, average, and percentage!',
    simple_example: 'A pie chart of monthly ₹10,000 budget shows 25% on Rent -> Rent = 25% of 10,000 = ₹2,500! In degrees, 100% = 360°, so 1% = 3.6°.',
    step_by_step: ['Convert Pie Degrees to %: divide degrees by 3.6 (or Degrees / 360 × Total).'],
    solved_examples: [{ q: 'Sales: Mon=40, Tue=50, Wed=60. Find % growth from Mon to Wed.', steps: ['(60-40)/40 × 100 = 50%.'], a: '50%' }],
    shortcut: '360° = 100% => 90° = 25% | 72° = 20% | 36° = 10% | 18° = 5%!',
    easy_practice: [
      mcq('In a pie chart, 90° represents what percentage?', '20%', '25%', '30%', '50%', 'B', '90/360 × 100 = 25%.'),
      mcq('If total students = 200 and 10% like hockey, how many students?', '10', '20', '30', '40', 'B', '10% of 200 = 20.'),
      mcq('Sales were 50 in Jan and 75 in Feb. Increase is:', '20', '25', '50', '30', 'B', '75 - 50 = 25.'),
      mcq('From above, % increase from Jan to Feb:', '25%', '40%', '50%', '33%', 'C', '25/50 × 100 = 50%.'),
      mcq('Total of 4 quarters: 20, 30, 40, 30. Average:', '25', '30', '35', '40', 'B', '120 ÷ 4 = 30.')
    ],
    exam_test: [
      mcq('Total monthly income ₹40,000. Food is 72° on pie chart. Food expense:', '₹6,000', '₹7,200', '₹8,000', '₹9,000', 'C', '72/360 = 1/5 = 20% of 40,000 = ₹8,000.'),
      mcq('Marks in 4 subjects: 70, 80, 90, 80. Overall percentage (out of 400):', '75%', '80%', '85%', '78%', 'B', '320/400 = 80%.'),
      mcq('Production in 2024 = 400 units, 2025 = 500 units. Ratio 2024:2025:', '4 : 5', '5 : 4', '4 : 9', '1 : 5', 'A', '400 : 500 = 4 : 5.'),
      mcq('Exports were ₹120 Cr and Imports ₹150 Cr. Trade deficit:', '₹20 Cr', '₹30 Cr', '₹40 Cr', '₹270 Cr', 'B', '150 - 120 = ₹30 Cr.'),
      mcq('36° in a pie chart equals:', '5%', '10%', '12%', '15%', 'B', '36/360 = 1/10 = 10%.'),
      mcq('If 15% of 600 voters voted for C, how many votes?', '60', '75', '90', '105', 'C', '15 × 6 = 90.'),
      mcq('Average of bars 15, 25, 35, 45:', '25', '30', '35', '40', 'B', '(15+45)/2 = 30.'),
      mcq('By what % is 60 more than 40?', '20%', '40%', '50%', '33.3%', 'C', '(60-40)/40 × 100 = 50%.'),
      mcq('By what % is 40 less than 60?', '20%', '33.33%', '50%', '25%', 'B', '(60-40)/60 × 100 = 33.33%.'),
      mcq('A sector of 108° out of 1,000 items represents:', '250', '300', '350', '400', 'B', '108/360 = 3/10 -> 300 items.')
    ],
    revision: ['Pie chart: 360° = 100%, 36° = 10%, 18° = 5%.', '"More than B" -> B in denominator!']
  }),

  // ================= LEVEL 3 – EXAM MASTER (8 LESSONS) =================
  makeLesson(3, 1, 'Fast Calculation Speed Drills', 'Doubling-halving, 11-trick, 99-trick & base-100 multiplication', {
    what_is_it: 'Fast calculation techniques let you multiply or divide big numbers in 3 seconds without rough-paper clutter.',
    why_use_it: 'Saves 15–20 minutes in the 200-question AP Constable exam!',
    simple_example: 'Multiply 45 × 11: Split 4 and 5, put their sum (4+5=9) in the middle -> 495!',
    step_by_step: ['11-trick: Write first & last digit, add adjacent digits in between.', 'Doubling-Halving: 25 × 28 = (25×2) × (28÷2) = 50 × 14 = 100 × 7 = 700!'],
    solved_examples: [{ q: 'Calculate 98 × 97 using base-100.', steps: ['98 is -2 from 100; 97 is -3 from 100.', 'Left part: 98 - 3 = 95.', 'Right part: (-2)×(-3) = 06 -> 9,506!'], a: '9,506' }],
    shortcut: 'Whenever you see 25 or 50 or 125, double it while halving the other number!',
    easy_practice: [
      mcq('34 × 11 = ?', '364', '374', '384', '344', 'B', '3, (3+4), 4 -> 374.'),
      mcq('25 × 12 = ?', '250', '300', '350', '275', 'B', '50 × 6 = 300.'),
      mcq('64 × 5 = ?', '300', '320', '340', '280', 'B', 'Half of 64 = 32, attach 0 -> 320.'),
      mcq('102 × 5 = ?', '505', '510', '520', '500', 'B', '500 + 10 = 510.'),
      mcq('45² = ?', '1625', '2025', '2525', '1825', 'B', '4×5 = 20 | 25 -> 2,025.')
    ],
    exam_test: [
      mcq('96 × 95 = ?', '9,120', '9,020', '9,220', '9,140', 'A', '-4 and -5 from 100: (96-5) | 20 = 9,120.'),
      mcq('125 × 32 = ?', '3,200', '4,000', '4,800', '3,600', 'B', '125 × 8 × 4 = 1000 × 4 = 4,000.'),
      mcq('75 × 24 = ?', '1,600', '1,800', '2,000', '1,500', 'B', '150 × 12 = 300 × 6 = 1,800.'),
      mcq('87 × 99 = ?', '8,613', '8,513', '8,713', '8,623', 'A', '8700 - 87 = 8,613.'),
      mcq('63 × 11 = ?', '683', '693', '703', '673', 'B', '6, (6+3), 3 -> 693.'),
      mcq('99² = ?', '9,801', '9,901', '9,701', '9,899', 'A', '-1 from 100: 98 | 01 = 9,801.'),
      mcq('104 × 103 = ?', '10,712', '10,612', '10,812', '10,702', 'A', '(104+3) | 12 = 10,712.'),
      mcq('85² = ?', '6,425', '7,225', '7,025', '8,125', 'B', '8×9 | 25 = 7,225.'),
      mcq('350 ÷ 5 = ?', '60', '70', '75', '65', 'B', '350×2 = 700 -> 70.'),
      mcq('15% of 600 =', '80', '90', '75', '95', 'B', '60 + 30 = 90.')
    ],
    revision: ['Base-100: (A + devB) | (devA × devB).', '×11: put digit sums in the middle.']
  }),

  makeLesson(3, 2, 'Mental Mathematics & Approximation', 'Round off decimals and check unit digits to pick the right MCQ in 3 seconds', {
    what_is_it: 'Approximation lets you round messy numbers to neat integers when exam options are far apart.',
    why_use_it: 'Avoids pointless 4-digit decimal multiplications!',
    simple_example: '49.9% of 200.2 -> Think 50% of 200 = 100!',
    step_by_step: ['Check if MCQ options differ in their LAST (unit) digit! If A ends in 2, B in 4, C in 6, D in 8 -> multiply only unit digits!'],
    solved_examples: [{ q: 'Unit digit of 234 × 567?', steps: ['4 × 7 = 28 -> ends in 8!'], a: '8' }],
    shortcut: 'Unit Digit Check + Digital Sum Check eliminate 3 out of 4 options immediately.',
    easy_practice: [
      mcq('Approximate value of 19.9 × 5.01:', '80', '100', '120', '90', 'B', '20 × 5 = 100.'),
      mcq('Unit digit of 47 × 32 is:', '2', '4', '6', '8', 'B', '7 × 2 = 14 -> ends in 4.'),
      mcq('39.8% of 500 is approximately:', '150', '200', '250', '180', 'B', '40% of 500 = 200.'),
      mcq('√99.8 is approximately:', '9', '10', '11', '8', 'B', '√100 = 10.'),
      mcq('Unit digit of 15 × 24 is:', '0', '4', '5', '8', 'A', '5 × even = ends in 0.')
    ],
    exam_test: [
      mcq('Approximate: 24.98% of 801 + 49.9% of 200 =', '250', '300', '350', '400', 'B', '25% of 800 (200) + 50% of 200 (100) = 300.'),
      mcq('Unit digit of 123 × 456 × 789:', '2', '4', '6', '8', 'A', '3×6=18 (8); 8×9=72 -> ends in 2.'),
      mcq('Approximate: 624.8 ÷ 24.98 =', '20', '25', '30', '35', 'B', '625 ÷ 25 = 25.'),
      mcq('Unit digit of (25)¹⁰⁰ + (26)⁵⁰:', '1', '0', '5', '6', 'A', '5^n always ends in 5; 6^n always ends in 6. 5+6 = 11 -> 1!'),
      mcq('Approximate: 14.9² - 9.9² =', '100', '125', '150', '175', 'B', '15² - 10² = 225 - 100 = 125.'),
      mcq('Unit digit of 7⁴:', '1', '3', '7', '9', 'A', '7¹=7, 7²=9, 7³=3, 7⁴=1.'),
      mcq('Approximate: 33.33% of 903:', '250', '300', '330', '270', 'B', '1/3 of 900 = 300.'),
      mcq('Which is closest to √200?', '12', '14', '16', '18', 'B', '14² = 196 (closest to 200).'),
      mcq('198 + 302 + 499 ≈ ?', '900', '1,000', '1,100', '800', 'B', '200 + 300 + 500 = 1,000.'),
      mcq('Unit digit of 43 × 47:', '1', '3', '7', '9', 'A', '3 × 7 = 21 -> 1.')
    ],
    revision: ['Unit digits of 0, 1, 5, 6 raised to any positive power NEVER change!', 'Round smoothly when options are well spaced.']
  }),

  makeLesson(3, 3, 'Competitive Examination Shortcuts', 'Option substitution, ratio scaling & algebra identities', {
    what_is_it: 'Smart exam tricks let you work BACKWARDS from the 4 options instead of writing long equations.',
    why_use_it: 'Age problems, 2-digit number problems, and quadratic puzzles take 5 seconds by testing options!',
    simple_example: '"Sum of two numbers is 15 and difference is 3." Instead of x+y=15, x-y=3, look at option (9, 6): 9+6=15 and 9-6=3! Done!',
    step_by_step: ['Whenever a question says "Two numbers...", "Father and son ages...", or "A two-digit number...", test Option B or C directly!'],
    solved_examples: [{ q: 'Sum of two numbers is 20, product is 96. Find them.', steps: ['Check 12 and 8: 12+8=20, 12×8=96!'], a: '12 and 8' }],
    shortcut: 'Sum = S, Difference = D -> Bigger = (S+D)/2, Smaller = (S-D)/2!',
    easy_practice: [
      mcq('Sum = 14, Difference = 4. Bigger number is:', '7', '9', '10', '8', 'B', '(14+4)/2 = 9.'),
      mcq('Sum = 14, Difference = 4. Smaller number is:', '3', '5', '6', '4', 'B', '(14-4)/2 = 5.'),
      mcq('a² - b² equals:', '(a+b)(a-b)', '(a-b)²', 'a²+b²', '2ab', 'A', 'Standard difference of squares identity.'),
      mcq('If x + 1/x = 4, find x² + 1/x²:', '14', '16', '18', '12', 'A', 'k² - 2 = 16 - 2 = 14.'),
      mcq('Product of two consecutive integers is 56. The numbers are:', '6, 7', '7, 8', '8, 9', '5, 6', 'B', '7 × 8 = 56.')
    ],
    exam_test: [
      mcq('105² - 95² = ?', '1,000', '2,000', '1,500', '2,500', 'B', '(105+95)(105-95) = 200 × 10 = 2,000.'),
      mcq('If x + 1/x = 5, find x² + 1/x²:', '23', '25', '27', '21', 'A', '5² - 2 = 23.'),
      mcq('Father is 3 times son’s age. After 10 yrs he is twice as old. Son’s current age:', '10', '15', '20', '12', 'A', 'Test 10: Father=30. After 10 yrs: 20 and 40 (double!).'),
      mcq('Sum of digits of a 2-digit number is 9; reversing adds 27. The number is:', '36', '45', '27', '54', 'A', 'Test 36: 3+6=9; 63 - 36 = 27!'),
      mcq('If x - 1/x = 3, find x² + 1/x²:', '7', '9', '11', '13', 'C', 'k² + 2 = 9 + 2 = 11.'),
      mcq('(a + b)² - (a - b)² equals:', '2ab', '4ab', '2(a²+b²)', 'a²-b²', 'B', 'Always 4ab!'),
      mcq('Sum of 3 consecutive integers is 48. Middle number:', '15', '16', '17', '14', 'B', '48 ÷ 3 = 16.'),
      mcq('If a:b = 3:4, find (2a + 3b) : (3a - b):', '18 : 5', '12 : 5', '9 : 5', '15 : 4', 'A', 'Plug a=3, b=4: (6+12):(9-4) = 18:5.'),
      mcq('1/2 + 1/6 + 1/12 + 1/20 = ?', '4/5', '3/4', '5/6', '2/3', 'A', '1 - 1/5 = 4/5 (telescoping: 1/(n(n+1))).'),
      mcq('Number of handshakes among 10 people (each shakes once):', '45', '50', '90', '100', 'A', 'n(n-1)/2 = 10×9/2 = 45.')
    ],
    revision: ['Handshakes = n(n-1)/2.', 'x + 1/x = k => x² + 1/x² = k² - 2.', 'Always test options on age and digit-reversal questions!']
  }),

  makeLesson(3, 4, 'Competitive Examination Tricks (Ages, Coins & Allegations)', 'Solving word problems using ratios without X and Y variables', {
    what_is_it: 'Avoid long X and Y algebra by solving Ages, Coins, and Ratio word problems with unit-parts.',
    why_use_it: 'Zero confusion and twice as fast under exam pressure.',
    simple_example: 'Ratio of A and B ages is 3:5, difference is 10 years. 5 - 3 = 2 parts = 10 -> 1 part = 5 -> Ages are 15 and 25!',
    step_by_step: ['Age difference between two people NEVER changes!', 'Convert coin ratios into rupee values before dividing total money.'],
    solved_examples: [{ q: 'Ratio 2:3 becomes 3:4 after 5 years. Current ages?', steps: ['Each increased by 1 part = 5 yrs -> 10 and 15!'], a: '10 and 15 years' }],
    shortcut: 'Equal shift in both ratios (2:3 -> 3:4) means 1 part = years elapsed!',
    easy_practice: [
      mcq('Difference in ages of two brothers today is 6 yrs. After 10 yrs, difference will be:', '16 yrs', '6 yrs', '10 yrs', '4 yrs', 'B', 'Age difference never changes!'),
      mcq('Value of eight ₹5 coins is:', '₹30', '₹40', '₹45', '₹13', 'B', '8 × 5 = ₹40.'),
      mcq('Ratio 4:5 increases by 1 part each to 5:6 in 4 years. 1 part equals:', '2 yrs', '4 yrs', '5 yrs', '1 yr', 'B', '1 part = 4 years.'),
      mcq('From above, present ages (4:5) are:', '16 and 20', '20 and 24', '12 and 15', '8 and 10', 'A', '4×4=16 and 5×4=20.'),
      mcq('Number of 50-paise coins in ₹10:', '10', '20', '5', '40', 'B', '2 coins per rupee -> 20 coins.')
    ],
    exam_test: [
      mcq('Father is 4 times son’s age; sum is 50. Son’s age:', '8', '10', '12', '15', 'B', '4+1 = 5 parts = 50 -> 10 years.'),
      mcq('Ratio of Ram:Shyam is 5:3. After 6 years ratio is 7:5. Ram’s present age:', '12', '15', '18', '21', 'B', '+2 parts = 6 yrs -> 1 part = 3 -> Ram = 5×3 = 15.'),
      mcq('In a class of 40, boys:girls = 3:2. Boys count:', '16', '24', '20', '30', 'B', '3/5 of 40 = 24.'),
      mcq('20 heads and 60 legs of hens and cows. How many cows?', '8', '10', '12', '15', 'B', '4-legged = (Legs/2) - Heads = 30 - 20 = 10 cows!'),
      mcq('From above, how many hens?', '8', '10', '12', '5', 'B', '20 - 10 = 10 hens.'),
      mcq('A man gets ₹4 per correct and loses ₹1 per wrong. Scores 110 in 40 Qs. Correct Qs:', '25', '30', '32', '28', 'B', '30×4 - 10×1 = 110 -> 30 correct!'),
      mcq('A number multiplied by 3/5 instead of 5/3 gives % error:', '36%', '64%', '40%', '50%', 'B', 'Let num=15: wrong=9, right=25 -> error = 16/25 × 100 = 64%.'),
      mcq('Average of 10 numbers is 15. If each is multiplied by 2, new average:', '15', '17', '30', '20', 'C', 'Multiply every item by k -> Average also multiplies by k: 15×2 = 30!'),
      mcq('If 15% of A = 20% of B, find A : B:', '3 : 4', '4 : 3', '15 : 20', '5 : 4', 'B', 'A/B = 20/15 = 4 : 3.'),
      mcq('Sum of interior angles of a pentagon (5 sides):', '360°', '540°', '720°', '180°', 'B', '(n - 2) × 180° = 3 × 180° = 540°.')
    ],
    revision: ['4-legged animals = (Total Legs / 2) - Heads!', 'Polygon angle sum = (n - 2) × 180°.']
  }),

  makeLesson(3, 5, 'High-Difficulty Mixed Arithmetic', 'Multi-concept problems combining Percentages, Ratios, Time & Mensuration', {
    what_is_it: 'Hard exam questions simply combine TWO easy Level-2 concepts in one story.',
    why_use_it: 'Solves the toughest 5–6 rank-decider questions in AP Constable Prelims.',
    simple_example: 'Break a tough question into Part 1 and Part 2: first find Cost Price from Profit%, then find Discount from Marked Price!',
    step_by_step: ['Read once -> list Given values -> solve Part 1 -> feed into Part 2.'],
    solved_examples: [{ q: 'A train crosses a 100 m platform in 15 s and a pole in 10 s. Find train speed in km/h.', steps: ['Extra 5 sec = 100 m -> 20 m/s -> 72 km/h!'], a: '72 km/h' }],
    shortcut: 'Always keep values in neat ratios or fractions until the final step!',
    easy_practice: [
      mcq('If a number increases by 10% and then by 10%, total % increase:', '20%', '21%', '22%', '19%', 'B', '10+10+1 = 21%.'),
      mcq('Area of square with diagonal 10 cm:', '100', '50', '25', '200', 'B', 'Diagonal² / 2 = 100/2 = 50 cm².'),
      mcq('LCM of 12, 18, 24:', '48', '72', '36', '144', 'B', '72.'),
      mcq('Compound interest on ₹1,000 at 20% for 2 years:', '₹400', '₹440', '₹420', '₹480', 'B', '44% of 1000 = ₹440.'),
      mcq('If A is 25% more than B, B is how much % less than A?', '25%', '20%', '15%', '30%', 'B', '25/125 × 100 = 20%.')
    ],
    exam_test: [
      mcq('A trader mixes 26 kg rice at ₹20/kg with 30 kg at ₹36/kg and sells mix at ₹30/kg. Profit %:', '5%', '8%', '10%', '12%', 'A', 'CP = 520 + 1080 = 1600. SP = 56 × 30 = 1680. 80/1600 = 5%.'),
      mcq('Sum becomes ₹2,420 in 2 yrs and ₹2,662 in 3 yrs at CI. Rate %:', '8%', '10%', '12%', '15%', 'B', '1 yr interest on 2420 = 242 -> 242/2420 = 10%.'),
      mcq('A, B, C can do work in 20, 30, 60 days. A works daily; B & C assist every 3rd day. Days:', '12', '15', '18', '16', 'B', 'Work=60. Day1=3, Day2=3, Day3=3+2+1=6 -> 3 days=12 -> 15 days.'),
      mcq('Radius of cylinder doubled, height halved. Volume change:', 'Same', 'Doubles', 'Halves', '4 times', 'B', 'r²h -> (2r)²(h/2) = 2 r²h (Doubles!).'),
      mcq('Two trains 140 m and 160 m at 60 and 40 km/h same direction. Time to pass:', '54 sec', '48 sec', '60 sec', '36 sec', 'A', 'Dist=300m, Rel=20km/h=50/9 m/s -> 300×9/50 = 54 sec.'),
      mcq('If 10 men or 20 boys finish in 20 days, 8 men and 4 boys finish in:', '16 days', '20 days', '18 days', '24 days', 'B', '1M=2B -> 8M+4B = 10M -> same 20 days!'),
      mcq('Price of petrol rises 25%. A family increases budget by 10%. Consumption cut %:', '12%', '15%', '10%', '18%', 'A', '125 -> 110 means cut 15 out of 125 = 12%.'),
      mcq('CI - SI for 3 years at 10% is ₹62. Find Principal:', '₹1,500', '₹2,000', '₹2,500', '₹3,000', 'B', '3-yr diff at 10% = 3.1% of P = 62 -> P = ₹2,000.'),
      mcq('In 500 m race, A beats B by 50 m or 10 sec. A’s time for 500 m:', '90 sec', '100 sec', '80 sec', '110 sec', 'A', 'B speed = 50/10 = 5 m/s -> B takes 100s -> A takes 100-10 = 90s.'),
      mcq('Perimeter of semi-circle of radius 7 cm (including diameter):', '22 cm', '36 cm', '29 cm', '44 cm', 'B', 'πr + 2r = 22 + 14 = 36 cm.')
    ],
    revision: ['Semi-circle perimeter = πr + 2r = (36/7)r.', 'Break 2-stage problems into clear Part 1 -> Part 2 steps.']
  }),

  makeLesson(3, 6, 'AP Constable Arithmetic Pattern Practice', 'Syllabus-aligned model patterns reflecting AP SLPRB Prelims difficulty', {
    what_is_it: 'Practise the exact mix and wording style of AP SLPRB Constable Prelims Arithmetic questions.',
    why_use_it: 'Builds familiarity with official-level phrasing so nothing surprises you on 31 January 2027.',
    simple_example: 'Notice how AP Prelims loves clean numbers like 10%, 20%, 25%, 36 km/h, 72 km/h, and LCMs of 12, 15, 20.',
    step_by_step: ['Read carefully for units (cm vs m, months vs years) before computing.'],
    solved_examples: [{ q: 'Model Pattern: Ratio of two numbers is 4:5 and LCM is 180. Find HCF.', steps: ['Numbers = 4h, 5h -> LCM = 20h = 180 -> h = 9!'], a: '9' }],
    shortcut: 'If numbers are in ratio a:b and HCF = h, then LCM = a × b × h!',
    easy_practice: [
      mcq('Ratio 3:4, HCF = 5. Find LCM:', '20', '60', '15', '12', 'B', '3 × 4 × 5 = 60.'),
      mcq('20% of 20% of 500 is:', '10', '20', '40', '25', 'B', '20% of 500 = 100; 20% of 100 = 20.'),
      mcq('Simple Interest on ₹1,500 at 8% for 2 years:', '₹120', '₹240', '₹300', '₹180', 'B', '16% of 1500 = ₹240.'),
      mcq('Average of first 7 multiples of 5:', '15', '20', '25', '35', 'B', 'Middle (4th) multiple = 5×4 = 20.'),
      mcq('If 12 books cost ₹720, 5 books cost:', '₹250', '₹300', '₹360', '₹240', 'B', '1 book = ₹60 -> 5 × 60 = ₹300.')
    ],
    exam_test: [
      mcq('Two numbers are in ratio 3:5 and their LCM is 150. Sum of the numbers:', '60', '80', '100', '120', 'B', '15h=150 -> h=10 -> numbers 30, 50 -> sum = 80.'),
      mcq('A man sells an article at 15% profit. Had he sold it for ₹30 more, profit would be 20%. CP:', '₹400', '₹500', '₹600', '₹750', 'C', '5% = 30 -> 100% = ₹600.'),
      mcq('15 men complete a road in 12 days. How many extra men needed to finish in 9 days?', '5 men', '10 men', '20 men', '4 men', 'A', '15×12/9 = 20 total -> 20 - 15 = 5 extra men!'),
      mcq('Ratio of milk and water in 60 L is 3:1. Milk to be added to make ratio 4:1:', '10 L', '15 L', '20 L', '12 L', 'B', 'Water=15, Milk=45. For 4:1, Milk must be 60 -> add 15 L.'),
      mcq('Train of 150 m crosses a 250 m bridge at 72 km/h in:', '15 sec', '20 sec', '25 sec', '18 sec', 'B', '400 / 20 = 20 sec.'),
      mcq('Area of square is 144 cm². Its diagonal is:', '12 cm', '12√2 cm', '24 cm', '6√2 cm', 'B', 'Side = 12 -> Diagonal = 12√2 cm.'),
      mcq('Compound interest on ₹2,500 at 4% for 2 years:', '₹200', '₹204', '₹208', '₹210', 'B', '4+4+0.16 = 8.16% of 2500 = ₹204.'),
      mcq('If 3/4 of a number is 60, find 5/8 of the same number:', '40', '50', '60', '75', 'B', 'Number = 80 -> 5/8 of 80 = 50.'),
      mcq('A cyclist travels 45 km in 3 hrs 45 min. Speed:', '10 km/h', '12 km/h', '15 km/h', '14 km/h', 'B', '3.75 hrs -> 45 / 3.75 = 12 km/h.'),
      mcq('Probability of getting an even number when rolling a die:', '1/6', '1/3', '1/2', '2/3', 'C', 'Even faces {2,4,6} = 3 out of 6 = 1/2.')
    ],
    revision: ['Watch out for words like "EXTRA men needed" vs "TOTAL men needed"!', 'Note: All questions here are clearly labeled syllabus-aligned model patterns.']
  }),

  makeLesson(3, 7, 'Timed Speed Arithmetic Drill', 'Beat the clock: target under 40 seconds per question', {
    what_is_it: 'Speed drills train your brain to read, recognize the shortcut, and pick the answer cleanly under time pressure.',
    why_use_it: 'In the exam hall, finishing 25 Arithmetic questions in 22 minutes leaves plenty of time to verify answers.',
    simple_example: 'Use estimation and unit-digit elimination before touching pen to paper.',
    step_by_step: ['Aim for 30–40 seconds per easy/medium MCQ. Skip and mark for review if any single question crosses 60 seconds!'],
    solved_examples: [{ q: 'Quick solve: 12% of 250 + 25% of 120.', steps: ['12% of 250 = 25% of 120 = 30!', '30 + 30 = 60!'], a: '60' }],
    shortcut: 'a% of b + b% of a = 2 × (a% of b)!',
    easy_practice: [
      mcq('15% of 200 =', '20', '30', '40', '25', 'B', '30.'),
      mcq('72 × 5/18 =', '15', '20', '25', '10', 'B', '20.'),
      mcq('√484 =', '21', '22', '23', '24', 'B', '22² = 484.'),
      mcq('LCM of 8 and 14:', '28', '56', '42', '112', 'B', '56.'),
      mcq('20% discount on ₹350 =', '₹50', '₹70', '₹60', '₹80', 'B', '₹70.')
    ],
    exam_test: [
      mcq('16% of 500 + 25% of 400 =', '160', '180', '200', '140', 'B', '80 + 100 = 180.'),
      mcq('Train 240 m at 72 km/h crosses pole in:', '10 sec', '12 sec', '14 sec', '16 sec', 'B', '240 ÷ 20 = 12 sec.'),
      mcq('A=12d, B=24d. Together:', '6d', '8d', '9d', '10d', 'B', '288/36 = 8 days.'),
      mcq('SI on ₹5,000 at 6% for 4 years:', '₹1,000', '₹1,200', '₹1,400', '₹900', 'B', '24% of 5000 = ₹1,200.'),
      mcq('CP=₹800, SP=₹920. Profit %:', '12%', '15%', '18%', '20%', 'B', '120/800 = 15%.'),
      mcq('Ratio 2:3:4 sums to 180. Largest part:', '60', '80', '90', '100', 'B', '4/9 × 180 = 80.'),
      mcq('Average of 18, 22, 26, 30, 34:', '24', '26', '28', '25', 'B', 'Middle = 26.'),
      mcq('Boat u=15, v=3. Downstream 36 km takes:', '2 hrs', '2.5 hrs', '3 hrs', '1.5 hrs', 'A', '36 ÷ 18 = 2 hrs.'),
      mcq('Successive 10% and 30% discount equals:', '40%', '37%', '35%', '38%', 'B', '10+30-3 = 37%.'),
      mcq('Perimeter of square of area 121 cm²:', '40 cm', '44 cm', '48 cm', '36 cm', 'B', 'Side=11 -> 4×11 = 44 cm.')
    ],
    revision: ['Never spend >60 sec on one question in Pass 1.', 'Keep 1–25 squares and 1–20 tables sharp.']
  }),

  makeLesson(3, 8, 'Full Arithmetic Readiness Check', 'Final Zero-to-Hero Arithmetic master assessment across all chapters', {
    what_is_it: 'A complete end-to-end check covering Foundation, School Maths, and AP Constable Arithmetic before you tackle 200-question Full Mock Tests!',
    why_use_it: 'Scoring 85%+ here confirms you have successfully gone from Zero to Exam-Ready in Mathematics!',
    simple_example: 'Combine everything you learned: division check, BODMAS, LCM, %, Profit-Loss, Interest, Work, and Distance.',
    step_by_step: ['Solve calmly, apply shortcuts, and review any mistake right away.'],
    solved_examples: [{ q: 'Check readiness across 10 mixed exam questions below!', steps: ['Aim for 8+ out of 10!'], a: 'You are Exam-Ready!' }],
    shortcut: 'Once you score 85%+ here, head to Mock Tests -> Mathematics Subject Test!',
    easy_practice: [
      mcq('180 ÷ 15 =', '10', '12', '14', '15', 'B', '15 × 12 = 180.'),
      mcq('3/5 as a percentage:', '30%', '50%', '60%', '75%', 'C', '60%.'),
      mcq('HCF of 16 and 24:', '4', '8', '12', '48', 'B', '24 - 16 = 8 divides both.'),
      mcq('10% of 850:', '8.5', '85', '850', '42.5', 'B', '85.'),
      mcq('30 - 4 × 5 =', '130', '10', '20', '25', 'B', '30 - 20 = 10.')
    ],
    exam_test: [
      mcq('LCM of 15, 20, 30:', '45', '60', '90', '120', 'B', '60.'),
      mcq('CP = ₹600, Loss = 15%. Find SP:', '₹490', '₹510', '₹520', '₹540', 'B', '600 - 90 = ₹510.'),
      mcq('2-year CI - SI on ₹4,000 at 5%:', '₹10', '₹15', '₹20', '₹25', 'A', '4000 × (5/100)² = ₹10.'),
      mcq('A=15d, B=10d. Together:', '5d', '6d', '8d', '12d', 'B', '150/25 = 6 days.'),
      mcq('200 m train at 36 km/h crosses 300 m platform in:', '40 sec', '50 sec', '60 sec', '30 sec', 'B', '500 ÷ 10 = 50 sec.'),
      mcq('Average of 7 numbers is 14. Removing 20, average of 6 numbers:', '12', '13', '14', '15', 'B', '(98 - 20)/6 = 78/6 = 13.'),
      mcq('Divide ₹900 in ratio 4:5. Smaller share:', '₹360', '₹400', '₹450', '₹500', 'B', '4/9 × 900 = ₹400.'),
      mcq('Boat u=14, v=2. Upstream 36 km time:', '2 hrs', '3 hrs', '2.5 hrs', '4 hrs', 'B', '36 ÷ 12 = 3 hrs.'),
      mcq('Area of circle of radius 14 cm:', '308 cm²', '616 cm²', '154 cm²', '440 cm²', 'B', '4 × 154 = 616 cm².'),
      mcq('If x + 1/x = 6, x² + 1/x² =', '34', '36', '38', '32', 'A', '36 - 2 = 34.')
    ],
    revision: ['Congratulations on completing Maths From Zero!', 'Now take the Mathematics Subject Test and Full Mock Tests!']
  })
];
