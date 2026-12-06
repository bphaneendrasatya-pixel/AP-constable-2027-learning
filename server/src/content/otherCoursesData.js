// English Learning Course (Levels 1-3), Reasoning Course (Levels 1-3), and GK & GS Easy Mode (Levels 1-2)

function mcq(q, a, b, c, d, ans, exp) {
  return { question: q, options: { A: String(a), B: String(b), C: String(c), D: String(d) }, correct: ans, explanation: exp };
}

function makeCourseLesson(courseType, subject, level, order, title, subtitle, cfg) {
  return {
    course_type: courseType,
    subject,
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
      common_mistakes: cfg.common_mistakes || [],
      exam_patterns: cfg.exam_patterns || [],
      shortcut: cfg.shortcut,
      visual_diagram: cfg.visual_diagram || null,
      easy_practice: cfg.easy_practice,
      exam_test: cfg.exam_test,
      revision: cfg.revision
    }
  };
}

export const otherCourseLessons = [
  // ================= ENGLISH COURSE (LEVEL 1: BASIC) =================
  makeCourseLesson('english_course', 'English', 1, 1, 'Words, Sentences & Parts of Speech', 'Start from zero: building simple English sentences and naming words', {
    what_is_it: 'English sentences are made of words doing 8 simple jobs: Nouns (names), Pronouns (he/she/it), Verbs (actions), Adjectives (describing words), Adverbs, Prepositions, Conjunctions, and Interjections.',
    why_use_it: 'Every grammar rule in AP Constable English depends on identifying the Subject (Noun/Pronoun) and Verb!',
    simple_example: '"The brave constable caught the thief." Constable = Noun (Subject), brave = Adjective, caught = Verb (Action), thief = Noun (Object).',
    step_by_step: [
      'Rule 1: Every sentence needs a Subject + Verb.',
      'Rule 2: Singular Subject ("He", "Raju") takes Singular Verb ("runs", "is"); Plural Subject ("They", "Boys") takes Plural Verb ("run", "are").'
    ],
    common_mistakes: ['Wrong: "He run fastly." -> Right: "He runs fast." ("Fastly" is not a word!).', 'Wrong: "My cousin brother." -> Right: "My cousin."'],
    exam_patterns: ['Identify the part of speech of an underlined word.', 'Spot subject-verb mismatch in short sentences.'],
    shortcut: 'Ask WHO did the action -> Subject! Ask WHAT they did -> Verb!',
    visual_diagram: { type: 'sentence_anatomy', subject: 'The Constable', verb: 'protects', object: 'the public.' },
    easy_practice: [
      mcq('Which word is a NOUN in "Rama runs fast"?', 'runs', 'fast', 'Rama', 'None', 'C', 'Rama is the name of a person (Noun).'),
      mcq('Which word is a VERB (action word)?', 'table', 'write', 'blue', 'slowly', 'B', 'Write shows an action.'),
      mcq('Choose the correct pronoun for "Sita is my sister. ___ lives in Guntur."', 'He', 'She', 'It', 'They', 'B', 'She replaces female singular noun Sita.'),
      mcq('Identify the adjective in "He bought a red car."', 'He', 'bought', 'red', 'car', 'C', 'Red describes the noun "car".'),
      mcq('Which sentence is correct?', 'She play cricket.', 'She plays cricket.', 'She playing cricket.', 'She are playing.', 'B', 'Singular subject "She" takes "plays".')
    ],
    exam_test: [
      mcq('Identify the part of speech of "quickly" in "He solved the sum quickly":', 'Adjective', 'Adverb', 'Noun', 'Preposition', 'B', '"Quickly" modifies the verb "solved" -> Adverb.'),
      mcq('Spot the error: "He is my cousin brother."', 'He is', 'my', 'cousin brother', 'No error', 'C', 'Simply say "cousin" — never "cousin brother/sister".'),
      mcq('Choose the correct word: "The police ___ investigating the robbery."', 'is', 'was', 'are', 'has', 'C', '"Police" is always plural -> "are".'),
      mcq('Which noun is uncountable and takes NO plural "-s"?', 'Book', 'Chair', 'Information', 'Pen', 'C', 'Information is uncountable (never "informations").'),
      mcq('Find the conjunction in "I studied hard because I want to pass."', 'studied', 'hard', 'because', 'want', 'C', '"Because" joins two clauses.'),
      mcq('Choose the right sentence:', 'The news are true.', 'The news is true.', 'A news is true.', 'Many news are true.', 'B', '"News" is singular and uncountable.'),
      mcq('"Between you and ___":', 'I', 'me', 'myself', 'we', 'B', 'After preposition "between", always use objective case "me".'),
      mcq('Identify the abstract noun:', 'Gold', 'Vijayawada', 'Honesty', 'Team', 'C', 'Honesty is a quality/feeling you cannot touch -> Abstract noun.'),
      mcq('Choose correct verb: "Mathematics ___ my favourite subject."', 'are', 'is', 'were', 'have', 'B', 'Subjects ending in -ics take singular verb "is".'),
      mcq('Spot error: "Tell me where does he live?"', 'Tell me', 'where', 'does he live?', 'No error', 'C', 'Indirect question takes statement order: "Tell me where he lives."')
    ],
    revision: ['Subject + Verb + Object.', 'Police/Cattle = Plural | News/Advice/Information = Singular.', 'Between + Objective pronoun (me/him/her).']
  }),

  makeCourseLesson('english_course', 'English', 1, 2, 'Nouns, Pronouns & Articles (A, An, The)', 'Sound rule for A/An and countable vs uncountable noun traps', {
    what_is_it: 'Articles (a, an, the) tell us whether a noun is general or specific.',
    why_use_it: 'Fill-in-the-blank questions test A vs An by SOUND, not spelling!',
    simple_example: 'Say "honest" out loud -> starts with "O" sound (vowel sound!) -> AN honest man! Say "university" -> starts with "Yu" sound (consonant!) -> A university!',
    step_by_step: ['Vowel sound (a, e, i, o, u sound) -> AN.', 'Consonant sound -> A.', 'Specific/unique/rivers/newspapers -> THE.'],
    common_mistakes: ['Wrong: "an university" -> Right: "a university".', 'Wrong: "a M.L.A." -> Right: "an M.L.A." ("Em").', 'Wrong: "many furnitures" -> Right: "much furniture".'],
    exam_patterns: ['Choose a / an / the / no article.', 'Correct uncountable noun errors (scenery, advice, luggage).'],
    shortcut: 'Read the word aloud in your head! Vowel SOUND = AN; Consonant SOUND = A!',
    easy_practice: [
      mcq('___ apple a day keeps the doctor away.', 'A', 'An', 'The', 'No article', 'B', 'Apple starts with vowel sound "a" -> An.'),
      mcq('He is ___ honest officer.', 'a', 'an', 'the', 'no article', 'B', 'H is silent ("onest") -> An.'),
      mcq('She studies in ___ university.', 'a', 'an', 'the', 'no article', 'A', 'University starts with "yu" consonant sound -> A.'),
      mcq('___ sun rises in the east.', 'A', 'An', 'The', 'No article', 'C', 'Unique heavenly bodies take "The".'),
      mcq('I need ___ hour to finish.', 'a', 'an', 'the', 'no article', 'B', 'Hour sounds like "our" -> An.')
    ],
    exam_test: [
      mcq('He is ___ S.P. of Guntur district.', 'a', 'an', 'the', 'no article', 'B', '"S" sounds like "Es" (vowel sound) -> an S.P.'),
      mcq('___ Krishna river flows through Andhra Pradesh.', 'A', 'An', 'The', 'No article', 'C', 'Names of rivers take "The".'),
      mcq('She speaks ___ English fluently.', 'a', 'an', 'the', 'no article', 'D', 'Names of languages do not take an article.'),
      mcq('This is ___ one-rupee note.', 'a', 'an', 'the', 'no article', 'A', '"One" starts with "wa" consonant sound -> a one-rupee note.'),
      mcq('Spot error: "All his luggages were lost at the station."', 'All his', 'luggages', 'were lost', 'No error', 'B', 'Luggage is uncountable -> "luggage was lost".'),
      mcq('___ gold is a precious metal.', 'A', 'An', 'The', 'No article', 'D', 'General material nouns take no article.'),
      mcq('He is ___ European citizen.', 'a', 'an', 'the', 'no article', 'A', '"European" starts with "yu" sound -> a.'),
      mcq('___ Ramayana is a great epic.', 'A', 'An', 'The', 'No article', 'C', 'Holy books take "The".'),
      mcq('Who is ___ tallest boy in the class?', 'a', 'an', 'the', 'no article', 'C', 'Superlative degree takes "the".'),
      mcq('Pick the correct sentence:', 'She gave me an advice.', 'She gave me advices.', 'She gave me a piece of advice.', 'She gave me many advice.', 'C', 'Use "a piece of advice" to count uncountable advice.')
    ],
    revision: ['Sound decides A vs An.', 'Advice, scenery, luggage, information, furniture never take -s.']
  }),

  makeCourseLesson('english_course', 'English', 2, 1, 'Tenses & Conditionals', 'Master Present, Past, Future, Since/For, and If-Clauses', {
    what_is_it: 'Tenses change the verb form to show whether an action happens now, happened yesterday, or will happen tomorrow.',
    why_use_it: 'Tenses carry the highest weightage in English grammar MCQs.',
    simple_example: 'Daily habit: "I wake up at 5 AM." Yesterday: "I woke up at 5 AM." Since morning: "I have been studying since 5 AM."',
    step_by_step: [
      'Clue words: daily/always -> V1/V1+s | yesterday/ago/2018 -> V2 | since/for -> has/have been + V-ing.',
      'Two past actions: Earlier = had + V3; Later = V2.'
    ],
    common_mistakes: ['Wrong: "I am living here since 2020." -> Right: "I have been living here since 2020."', 'Wrong: "Did he went?" -> Right: "Did he go?"'],
    exam_patterns: ['Fill in the right tense using time clues.', 'Type 1/2/3 conditional sentences.'],
    shortcut: 'NEVER put "will" or "would" inside the "If" part of a conditional sentence!',
    easy_practice: [
      mcq('She ___ to school every day.', 'go', 'goes', 'went', 'going', 'B', 'Daily habit with singular subject -> goes.'),
      mcq('They ___ a movie yesterday.', 'watch', 'watches', 'watched', 'watching', 'C', '"Yesterday" takes Simple Past (V2) -> watched.'),
      mcq('It has been raining ___ 6 AM.', 'for', 'since', 'from', 'by', 'B', 'Exact starting point (6 AM) takes "since".'),
      mcq('He has lived in Tirupati ___ five years.', 'since', 'for', 'from', 'at', 'B', 'Duration (five years) takes "for".'),
      mcq('Did you ___ your homework?', 'finished', 'finish', 'finishing', 'finishes', 'B', 'Did + always base verb (V1).')
    ],
    exam_test: [
      mcq('The bus ___ before I reached the stop.', 'left', 'has left', 'had left', 'leaves', 'C', 'Earlier of two past actions -> had + V3.'),
      mcq('If you work hard, you ___ succeed.', 'would', 'will', 'had', 'were', 'B', 'Type 1 Conditional: If + V1 ... will + V1.'),
      mcq('If I ___ a bird, I would fly.', 'am', 'was', 'were', 'had been', 'C', 'Imaginary conditional always uses "were".'),
      mcq('If he had run fast, he ___ caught the train.', 'will have', 'would', 'would have', 'had', 'C', 'Type 3: If + had + V3 ... would have + V3.'),
      mcq('It is high time we ___ preparing seriously.', 'start', 'started', 'will start', 'have started', 'B', '"It is high time + Subject" takes V2 (started).'),
      mcq('The sun ___ in the east.', 'rose', 'rises', 'is rising', 'has risen', 'B', 'Universal truths always use Simple Present.'),
      mcq('By next January, we ___ completed the syllabus.', 'will', 'will have', 'had', 'have', 'B', '"By + future time" takes Future Perfect (will have + V3).'),
      mcq('I ___ my friend two days ago.', 'have met', 'met', 'had meet', 'meet', 'B', '"Ago" takes Simple Past (V2).'),
      mcq('Look! The boys ___ football.', 'play', 'played', 'are playing', 'have play', 'C', '"Look!" indicates action happening right now -> are playing.'),
      mcq('Spot error: "He is knowing me for ten years."', 'He is knowing', 'me', 'for ten years', 'No error', 'A', '"Know" is stative + "for" -> "He has known me".')
    ],
    revision: ['Did + V1 | Since = Point | For = Duration.', '3 Conditionals: (V1 -> will), (V2/were -> would), (had+V3 -> would have+V3).']
  }),

  makeCourseLesson('english_course', 'English', 2, 2, 'Prepositions & Subject-Verb Agreement', 'Fixed prepositions (to/with/of/from) and tricky subject connectors', {
    what_is_it: 'Prepositions show relationships of time, place, and direction. Subject-Verb Agreement ensures your verb matches the true subject.',
    why_use_it: 'Prepositions and agreement errors make up nearly 40% of English fill-in-the-blank questions.',
    simple_example: '"Ravi, along with his friends, IS coming." Even though "friends" is plural, the main subject before "along with" is Ravi (singular)!',
    step_by_step: ['Along with / As well as -> Match 1st subject.', 'Either..or / Neither..nor -> Match nearer subject.'],
    common_mistakes: ['Wrong: "He is senior than me." -> Right: "He is senior to me."', 'Wrong: "Discuss about the issue." -> Right: "Discuss the issue."'],
    exam_patterns: ['Fixed prepositions after adjectives/verbs.', 'Agreement with Each, Either/Neither, A number of / The number of.'],
    shortcut: '"The number of" = Singular verb | "A number of" = Plural verb!',
    easy_practice: [
      mcq('The book is ___ the table.', 'in', 'on', 'between', 'into', 'B', 'Resting on a surface -> on.'),
      mcq('He jumped ___ the river.', 'in', 'into', 'on', 'at', 'B', 'Motion from outside to inside -> into.'),
      mcq('The meeting starts ___ 10 AM.', 'in', 'on', 'at', 'by', 'C', 'Exact clock time -> at.'),
      mcq('India got independence ___ 15 August 1947.', 'in', 'on', 'at', 'from', 'B', 'Specific dates & days -> on.'),
      mcq('Each of the students ___ present.', 'are', 'were', 'is', 'have', 'C', '"Each of" always takes a singular verb -> is.')
    ],
    exam_test: [
      mcq('He is junior ___ me by two years.', 'than', 'from', 'to', 'with', 'C', 'Junior/senior/superior/prefer take TO.'),
      mcq('I prefer coffee ___ tea.', 'than', 'over', 'to', 'from', 'C', 'Prefer always takes TO.'),
      mcq('He died ___ malaria.', 'from', 'of', 'by', 'with', 'B', 'Die OF a disease; die FROM a cause like overwork.'),
      mcq('Neither the officer nor the constables ___ absent.', 'was', 'is', 'were', 'has been', 'C', 'Verb matches nearer plural noun "constables" -> were.'),
      mcq('The captain, as well as the players, ___ praised.', 'were', 'are', 'was', 'have been', 'C', '"As well as" matches 1st subject "captain" -> was.'),
      mcq('The number of applicants ___ increasing every year.', 'are', 'were', 'is', 'have', 'C', '"The number of" takes singular verb -> is.'),
      mcq('Distribute these sweets ___ the two brothers.', 'among', 'between', 'in', 'into', 'B', 'Two persons -> between; >2 -> among.'),
      mcq('She is angry ___ me.', 'at', 'on', 'with', 'upon', 'C', 'Angry WITH a person; angry AT a thing.'),
      mcq('Walk slowly lest you ___ fall.', 'will', 'would', 'should', 'may', 'C', 'Lest is always followed by "should".'),
      mcq('Spot error: "Let us discuss about the exam plan."', 'Let us', 'discuss about', 'the exam plan', 'No error', 'B', '"Discuss" never takes "about".')
    ],
    revision: ['AT time | ON day/date | IN month/year.', 'Senior/Prefer + TO | Lest + should.']
  }),

  makeCourseLesson('english_course', 'English', 3, 1, 'Active-Passive Voice & Direct-Indirect Speech', 'Formula-based transformation rules for 100% accuracy', {
    what_is_it: 'Voice swaps the focus between the doer (Active) and the receiver (Passive). Narration reports someone’s words directly or indirectly.',
    why_use_it: 'Predictable, high-scoring grammar questions in AP Constable Prelims.',
    simple_example: 'Active: "Police caught the thief." Passive: "The thief was caught by the police."',
    step_by_step: ['Passive ALWAYS has (be form + V3).', 'Indirect Speech with "said" shifts Present tenses to Past tenses.'],
    common_mistakes: ['Forgetting "being" in continuous passive or "been" in perfect passive.', 'Keeping "that" before wh-words in indirect questions.'],
    exam_patterns: ['Convert Active <-> Passive including questions ("Who...?") & imperatives.', 'Convert Direct <-> Indirect speech.'],
    shortcut: 'Never change the TENSE when converting Active to Passive! Only add the matching "be" + V3!',
    easy_practice: [
      mcq('Passive of "She writes a poem":', 'A poem was written by her.', 'A poem is written by her.', 'A poem is writing by her.', 'A poem has written by her.', 'B', 'Simple Present -> is + V3 (written).'),
      mcq('Passive of "Ram killed Ravana":', 'Ravana is killed by Ram.', 'Ravana was killed by Ram.', 'Ravana had killed by Ram.', 'Ravana was killing by Ram.', 'B', 'Simple Past -> was + V3.'),
      mcq('Passive of "Open the window":', 'Let the window open.', 'Let the window be opened.', 'Window is opened.', 'You opened window.', 'B', 'Imperative -> Let + Obj + be + V3.'),
      mcq('Indirect of "He said, \'I am happy.\'"', 'He said that he is happy.', 'He said that he was happy.', 'He told he was happy.', 'He said I was happy.', 'B', '"am" shifts to "was".'),
      mcq('Indirect of "She said, \'The earth is round.\'"', 'She said that the earth was round.', 'She said that the earth is round.', 'She told earth was round.', 'None', 'B', 'Universal truth never changes tense!')
    ],
    exam_test: [
      mcq('Passive of "They are playing cricket":', 'Cricket is played by them.', 'Cricket is being played by them.', 'Cricket was being played by them.', 'Cricket has been played.', 'B', 'Present Continuous -> is being + V3.'),
      mcq('Passive of "Who taught you English?"', 'Who was taught English?', 'By whom were you taught English?', 'By whom was you taught English?', 'Whom taught you English?', 'B', '"Who" -> "By whom"; "you" takes "were".'),
      mcq('Passive of "I know him":', 'He is known by me.', 'He is known to me.', 'He was known by me.', 'He is knowing to me.', 'B', '"Known" takes "to" (not "by").'),
      mcq('Indirect of "He said to me, \'Where do you live?\'"', 'He asked me where did I live.', 'He asked me where I lived.', 'He asked me that where I lived.', 'He told me where I live.', 'B', 'Remove "that" & "did", put Subject before Verb: "where I lived".'),
      mcq('Indirect of "She said, \'I will come tomorrow.\'"', 'She said she will come tomorrow.', 'She said that she would come the next day.', 'She said that she would come tomorrow.', 'She told she comes next day.', 'B', 'will -> would; tomorrow -> the next day.'),
      mcq('Passive of "Someone has stolen my watch":', 'My watch has been stolen.', 'My watch was stolen.', 'My watch is stolen.', 'My watch had stolen.', 'A', 'Present Perfect -> has been + V3 (drop vague "someone").'),
      mcq('Indirect of "The officer ordered, \'March forward!\'"', 'The officer ordered to march forward.', 'The officer said march forward.', 'The officer ordered them to march forward.', 'Both A and C', 'C', 'Imperative command uses "ordered [object] to + V1".'),
      mcq('Passive of "Can you solve this?"', 'Can this solved by you?', 'Can this be solved by you?', 'Could this be solved by you?', 'Is this solved by you?', 'B', 'Modal "Can" -> Can + Obj + be + V3.'),
      mcq('Indirect of "Raju said, \'I bought a pen yesterday.\'"', 'Raju said that he bought a pen yesterday.', 'Raju said that he had bought a pen the previous day.', 'Raju said he was buying a pen.', 'None', 'B', 'Simple Past -> Past Perfect (had bought); yesterday -> the previous day.'),
      mcq('Active of "A song was sung by Lata":', 'Lata sings a song.', 'Lata sang a song.', 'Lata has sung a song.', 'Lata is singing a song.', 'B', '"was sung" -> Simple Past "sang".')
    ],
    revision: ['Passive = be + V3 (same tense!).', 'Indirect questions: No "that", Subject comes before Verb.']
  }),

  makeCourseLesson('english_course', 'English', 3, 2, 'Error Spotting, Vocabulary & Comprehension', 'Sentence correction traps, root words, idioms, and passage strategy', {
    what_is_it: 'Advanced exam skills that combine all grammar rules with vocabulary (synonyms, antonyms, idioms) and reading comprehension.',
    why_use_it: 'Turns average English scores into 90%+ scores!',
    simple_example: 'Never write "No sooner did he arrive WHEN it rained." Correct pair is ALWAYS "No sooner ... THAN"!',
    step_by_step: ['Check 5 things in every Error Spotting sentence: Subject-Verb, Tense, Preposition, Pronoun, and Conjunction Pair!'],
    common_mistakes: ['Double negatives ("Unless you do not...")', '"No sooner...when" instead of "than"', 'Comparing city climate directly to a city ("better than Hyderabad" instead of "better than that of Hyderabad").'],
    exam_patterns: ['4-part Error Spotting', 'Synonyms/Antonyms & Idioms', '5-question Comprehension Passage'],
    shortcut: 'Hardly/Scarcely take WHEN; No sooner takes THAN; Unless/Until/Lest NEVER take "not"!',
    easy_practice: [
      mcq('Synonym of "Brave":', 'Timid', 'Courageous', 'Weak', 'Afraid', 'B', 'Courageous means brave.'),
      mcq('Antonym of "Ancient":', 'Old', 'Modern', 'Past', 'Historic', 'B', 'Opposite of ancient is modern.'),
      mcq('Idiom "Once in a blue moon" means:', 'Every night', 'Very rarely', 'Always', 'Never', 'B', 'Happening very rarely.'),
      mcq('One word for "One who loves books":', 'Bibliophile', 'Philanthropist', 'Fatalist', 'Optimist', 'A', 'Biblio = book, phile = lover.'),
      mcq('Choose correct pair: "No sooner did the bell ring ___ the students ran out."', 'when', 'then', 'than', 'that', 'C', 'No sooner ... than.')
    ],
    exam_test: [
      mcq('Spot error: "Hardly had I reached the station than the train left."', 'Hardly had I', 'reached the station', 'than the train left', 'No error', 'C', 'Hardly/Scarcely take "when", not "than".'),
      mcq('Spot error: "The climate of Vizag is better than Kurnool."', 'The climate', 'of Vizag', 'is better than Kurnool', 'No error', 'C', 'Compare climate to climate -> "than that of Kurnool".'),
      mcq('Idiom "Burn the midnight oil" means:', 'Waste fuel', 'Study or work late at night', 'Feel angry', 'Sleep early', 'B', 'Working hard late into the night.'),
      mcq('Idiom "Spill the beans" means:', 'Cook food', 'Reveal a secret', 'Drop coins', 'Tell a lie', 'B', 'Accidentally or intentionally reveal a secret.'),
      mcq('One word for "Government by the people":', 'Autocracy', 'Democracy', 'Monarchy', 'Bureaucracy', 'B', 'Demo = people, cracy = rule.'),
      mcq('Antonym of "Benevolent" (kind):', 'Generous', 'Malevolent', 'Helpful', 'Gentle', 'B', 'Bene = good; Mal = bad -> Malevolent.'),
      mcq('Question tag for "I am ready, ___?"', 'amn\'t I', 'aren\'t I', 'isn\'t it', 'am I', 'B', 'Tag for "I am" is always "aren\'t I?".'),
      mcq('Question tag for "He seldom visits us, ___?"', 'doesn\'t he', 'does he', 'is he', 'isn\'t he', 'B', '"Seldom" is negative -> takes positive tag "does he?".'),
      mcq('One word for "That which cannot be corrected":', 'Incorrigible', 'Infallible', 'Inevitable', 'Invincible', 'A', 'Incorrigible = impossible to correct/reform.'),
      mcq('Spot error: "Unless you do not pay the fee, you cannot enter."', 'Unless you', 'do not pay', 'the fee', 'cannot enter', 'B', 'Remove "do not" -> "Unless you pay the fee".')
    ],
    revision: ['No sooner...than | Hardly...when.', 'Positive statement -> negative tag; Negative word (seldom/hardly) -> positive tag.']
  }),

  // ================= REASONING COURSE (LEVELS 1-3) =================
  makeCourseLesson('reasoning_course', 'Mental Ability and Reasoning', 1, 1, 'Simple Patterns & Number/Letter Series', 'Visualizing steps, differences, squares, and EJOTY alphabet codes', {
    what_is_it: 'A Series is a list of numbers or letters following a hidden rule.',
    why_use_it: 'Guaranteed 4–6 easy marks in every AP Constable Prelims paper.',
    simple_example: '2, 4, 6, 8, ___ -> Notice each jump is +2! So next is 10.',
    step_by_step: ['1. Check difference between neighbours.', '2. Check ×2, ×3.', '3. Check squares (1,4,9,16,25...) or cubes (1,8,27,64...).', '4. For letters, use EJOTY = 5, 10, 15, 20, 25!'],
    shortcut: 'Write A=1 to Z=26 and opposite pairs on your rough sheet once!',
    visual_diagram: { type: 'series_steps', numbers: [2, 6, 12, 20, 30, '?'], diffs: ['+4', '+6', '+8', '+10', '+12'] },
    easy_practice: [
      mcq('5, 10, 15, 20, ___:', '22', '25', '30', '24', 'B', '+5 each step.'),
      mcq('2, 4, 8, 16, ___:', '24', '30', '32', '20', 'C', 'Multiply by 2 each step -> 32.'),
      mcq('A, C, E, G, ___:', 'H', 'I', 'J', 'K', 'B', 'Skip 1 letter (+2): A(1), C(3), E(5), G(7), I(9).'),
      mcq('1, 4, 9, 16, 25, ___:', '30', '35', '36', '49', 'C', 'Squares 1², 2², 3², 4², 5², 6² = 36.'),
      mcq('In EJOTY, O stands for position:', '10', '15', '20', '25', 'B', 'E=5, J=10, O=15, T=20, Y=25.')
    ],
    exam_test: [
      mcq('3, 8, 15, 24, 35, ___:', '46', '48', '49', '50', 'B', 'Differences: +5, +7, +9, +11, +13 -> 35+13 = 48 (or n²-1).'),
      mcq('2, 5, 11, 23, 47, ___:', '94', '95', '96', '92', 'B', '×2 + 1: 47×2 + 1 = 95.'),
      mcq('AZ, BY, CX, DW, ___:', 'EV', 'EU', 'FV', 'EW', 'A', 'First goes +1 (E), second goes -1 (V) -> EV.'),
      mcq('1, 1, 2, 3, 5, 8, 13, ___:', '18', '20', '21', '24', 'C', 'Fibonacci: 8 + 13 = 21.'),
      mcq('0, 7, 26, 63, 124, ___:', '215', '216', '217', '214', 'A', 'n³ - 1: 6³ - 1 = 216 - 1 = 215.'),
      mcq('ACE, BDF, CEG, ___:', 'DFH', 'DEF', 'DFI', 'EFG', 'A', 'Each letter +1 -> D, F, H.'),
      mcq('Find odd one out: 4, 9, 16, 24, 36:', '9', '16', '24', '36', 'C', '24 is NOT a perfect square!'),
      mcq('2, 6, 12, 20, 30, ___:', '40', '42', '44', '36', 'B', '+4, +6, +8, +10, +12 -> 30+12 = 42.'),
      mcq('Z, X, V, T, ___:', 'S', 'R', 'Q', 'P', 'B', '-2 each step -> T(20) - 2 = R(18).'),
      mcq('3, 9, 27, 81, ___:', '162', '243', '324', '108', 'B', '×3 each step -> 81 × 3 = 243.')
    ],
    revision: ['Check Differences -> ×/÷ -> Squares/Cubes -> Alternate terms.']
  }),

  makeCourseLesson('reasoning_course', 'Mental Ability and Reasoning', 1, 2, 'Coding-Decoding & Simple Analogies', 'Decoding secret words and matching word/number pairs', {
    what_is_it: 'Coding hides a word using a rule (like shifting letters). Analogy asks you to find the same relationship in a second pair.',
    why_use_it: 'Very fast, zero-calculation marks in Reasoning.',
    simple_example: 'If CAT -> DBU (+1 on each letter), then DOG -> EPH!',
    step_by_step: ['Write Original Word on top, Coded Word directly below it, and mark +1/-1 arrows.'],
    shortcut: 'Check First Letter and Last Letter shift first to eliminate 3 options immediately!',
    easy_practice: [
      mcq('If A=1, B=2, C=3, then CAB = ?', '6', '5', '4', '312', 'A', '3 + 1 + 2 = 6.'),
      mcq('If PEN -> QFO (+1 each), then BOOK -> ?', 'CPPL', 'CPPM', 'BPPL', 'DQQL', 'A', 'B+1=C, O+1=P, O+1=P, K+1=L -> CPPL.'),
      mcq('Doctor : Hospital :: Teacher : ___?', 'Court', 'School', 'Shop', 'Bank', 'B', 'Workplace relationship: School.'),
      mcq('Day : Night :: Hot : ___?', 'Warm', 'Cold', 'Fire', 'Sun', 'B', 'Opposite pairs: Cold.'),
      mcq('2 : 4 :: 5 : ___?', '10', '25', '15', '20', 'B', 'Either ×2 (10) or Square (25) — standard analogy 2²=4, 5²=25 (both valid if not together; 25 is classic square).')
    ],
    exam_test: [
      mcq('If APPLES is coded as BQQMFT, how is ORANGE coded?', 'PSBOHF', 'PSBOGF', 'PRBOHF', 'QSBOHF', 'A', '+1 on every letter -> PSBOHF.'),
      mcq('If WATER is written as RETAW (reversed), POLICE is written as:', 'ECILOP', 'ECILPO', 'OCILPE', 'EPILOC', 'A', 'Simply reverse the letters -> ECILOP.'),
      mcq('If RED = 27 (18+5+4), then BLUE = ?', '38', '40', '42', '36', 'B', '2+12+21+5 = 40.'),
      mcq('Thermometer : Temperature :: Barometer : ___?', 'Humidity', 'Pressure', 'Wind', 'Rain', 'B', 'Barometer measures atmospheric pressure.'),
      mcq('If "sky" is called "sea", "sea" is called "water", "water" is called "air", where do fish live?', 'sky', 'sea', 'water', 'air', 'D', 'Fish live in water, and "water" is called "air"!'),
      mcq('Find odd one out: Apple, Mango, Potato, Banana:', 'Apple', 'Mango', 'Potato', 'Banana', 'C', 'Potato is a vegetable (root/tuber); others are fruits.'),
      mcq('If Z = 26 and NET = 39 (14+5+20), then NUT = ?', '50', '55', '45', '56', 'B', '14 + 21 + 20 = 55.'),
      mcq('India : New Delhi :: Andhra Pradesh : ___?', 'Visakhapatnam', 'Amaravati', 'Tirupati', 'Kurnool', 'B', 'State-Capital analogy -> Amaravati.'),
      mcq('If MONKEY -> XDJMNL (reverse then -1), TIGER -> ?', 'QDFHS', 'SDFHS', 'SHFDQ', 'UJHFS', 'A', 'Reverse TIGER = REGIT; subtract 1 from each: Q-D-F-H-S.'),
      mcq('8 : 64 :: 9 : ___?', '72', '81', '90', '27', 'B', '8²=64 -> 9²=81.')
    ],
    revision: ['Write given & coded words vertically.', 'In substitution ("X is called Y"), find real answer first, then see what it is called!']
  }),

  makeCourseLesson('reasoning_course', 'Mental Ability and Reasoning', 2, 1, 'Direction Sense & Blood Relations (Visual)', 'Compass grid, shadow tricks, Pythagoras distances, and family tree diagrams', {
    what_is_it: 'Direction Sense tracks turns and distance on a N-S-E-W map. Blood Relations draws a clear family tree.',
    why_use_it: 'Both chapters appear in almost every AP Constable exam (4–6 marks total).',
    simple_example: 'Walk 3 km North, turn right and walk 4 km East -> Distance from start = √(3²+4²) = 5 km!',
    step_by_step: ['Draw N-S-E-W cross for Directions.', 'Use (+) Male, (-) Female, vertical line for Parent->Child in Blood Relations.'],
    shortcut: 'One Left + One Right turn = Cancel! Morning shadow = West | Evening shadow = East!',
    visual_diagram: { type: 'compass_rose' },
    easy_practice: [
      mcq('If you face North and turn Right, which direction do you face?', 'South', 'East', 'West', 'North', 'B', 'Right of North is East.'),
      mcq('At sunrise (morning), your shadow falls towards:', 'East', 'West', 'North', 'South', 'B', 'Sun is in East -> shadow falls West.'),
      mcq('Father’s brother is your:', 'Cousin', 'Uncle', 'Nephew', 'Grandfather', 'B', 'Paternal Uncle.'),
      mcq('Mother’s mother is your:', 'Aunt', 'Sister', 'Grandmother', 'Mother-in-law', 'C', 'Maternal Grandmother.'),
      mcq('Walk 5 km East, then 5 km West. How far from start?', '10 km', '5 km', '0 km', '2.5 km', 'C', 'Back at starting point -> 0 km.')
    ],
    exam_test: [
      mcq('A man walks 6 km North, then turns right and walks 8 km. Shortest distance from start:', '14 km', '10 km', '12 km', '2 km', 'B', '√(6²+8²) = √100 = 10 km.'),
      mcq('Facing South, Raju turns Left, then Right, then Right. Which direction now?', 'North', 'East', 'West', 'South', 'C', 'Left+Right cancel -> net 1 Right from South = West!'),
      mcq('Pointing to a woman, a man says, "Her mother is the only daughter of my mother-in-law." Who is the woman?', 'Sister', 'Daughter', 'Wife', 'Mother', 'B', 'Only daughter of man’s mother-in-law = Man’s wife -> Woman is his Daughter!'),
      mcq('A is B’s brother. C is A’s mother. D is C’s father. How is B related to D?', 'Grandchild', 'Son', 'Nephew', 'Brother', 'A', 'D is C’s father -> D is maternal grandfather of A and B -> B is Grandchild (gender of B unknown).'),
      mcq('In evening before sunset, Ravi & Mohan talk face-to-face. Mohan’s shadow falls to his right. Ravi faces:', 'North', 'South', 'East', 'West', 'B', 'Evening shadow = East. East is Mohan’s right -> Mohan faces North -> Ravi faces South!'),
      mcq('Walk 12 m North, then 5 m East. Distance from start:', '17 m', '13 m', '15 m', '7 m', 'B', '5-12-13 triplet -> 13 m.'),
      mcq('If South-East becomes North, what does North-East become?', 'West', 'South', 'East', 'North-West', 'A', 'Rotated 135° anti-clockwise -> North-East becomes West.'),
      mcq('A is father of B, but B is NOT A’s son. Then B is A’s:', 'Brother', 'Daughter', 'Father', 'Nephew', 'B', 'B is A’s Daughter!'),
      mcq('Four right turns from East puts you facing:', 'North', 'West', 'South', 'East', 'D', '360° brings you back to East.'),
      mcq('P is sister of Q. R is father of P. S is brother of R. How is S related to Q?', 'Father', 'Uncle', 'Grandfather', 'Brother', 'B', 'S is father’s brother -> Uncle.')
    ],
    revision: ['(3,4,5), (5,12,13), (8,15,17) triplets.', 'Draw Blood Relation tree with + / -; never assume gender from names.']
  }),

  makeCourseLesson('reasoning_course', 'Mental Ability and Reasoning', 2, 2, 'Syllogism & Venn Diagrams', 'All, Some, No statements solved visually with overlapping circles', {
    what_is_it: 'Syllogism tests logical deduction from 2–3 given statements using circles (Venn diagrams).',
    why_use_it: 'Drawing circles ensures you never fall for real-world assumptions.',
    simple_example: '"All dogs are animals" -> Draw a small "Dogs" circle completely inside a bigger "Animals" circle.',
    step_by_step: ['Draw minimum overlapping diagram first.', 'A definite conclusion is true ONLY if it is true in EVERY possible valid diagram.'],
    shortcut: 'All A are B => Some B are A is ALWAYS true! All A are B => All B are A is FALSE!',
    visual_diagram: { type: 'venn_syllogism' },
    easy_practice: [
      mcq('If "All cats are animals", which MUST be true?', 'All animals are cats', 'Some animals are cats', 'No animal is a cat', 'None', 'B', 'Cats sit inside Animals, so some animals are definitely cats.'),
      mcq('Which Venn diagram shows Dogs, Cats, Animals?', 'Two separate circles inside one big circle', 'Three overlapping circles', 'All separate', 'One inside another', 'A', 'Dogs and Cats are separate inside Animals.'),
      mcq('If "No A is B", then "No B is A" is:', 'True', 'False', 'Uncertain', 'Opposite', 'A', 'Completely separated circles -> No B is A is true.'),
      mcq('Venn diagram for India, Andhra Pradesh, Visakhapatnam:', '3 concentric circles (Vizag inside AP inside India)', '3 overlapping', '3 separate', '2 inside 1', 'A', 'Nested containment.'),
      mcq('If "Some pens are blue", then "Some blue are pens" is:', 'True', 'False', 'Impossible', 'None', 'A', 'Overlap is mutual!')
    ],
    exam_test: [
      mcq('Statements: All roses are flowers. All flowers are plants. Conclusion: All roses are plants.', 'True', 'False', 'Uncertain', 'None', 'A', 'Roses inside Flowers inside Plants -> All roses are plants!'),
      mcq('Statements: Some books are pens. No pen is pencil. Conclusion: Some books are NOT pencils.', 'Definitely True', 'False', 'Uncertain', 'Both', 'A', 'The part of books that are pens can never be pencils -> True!'),
      mcq('Statements: All A are B. Some B are C. Conclusion: Some A are C.', 'Definitely True', 'Does not follow', 'Impossible', 'Always true', 'B', 'C need not touch inner circle A -> Does not follow.'),
      mcq('Venn diagram for Doctors, Women, Mothers:', 'Mothers inside Women, Doctors overlapping both', 'All 3 separate', 'Doctors inside Mothers', '3 concentric', 'A', 'All Mothers are Women; some Doctors are Women/Mothers.'),
      mcq('Statements: No car is bus. Some buses are trucks. Conclusion: Some trucks are not cars.', 'Follows', 'Does not follow', 'False', 'None', 'A', 'Trucks overlapping buses cannot be cars -> Follows!'),
      mcq('Statements: All birds fly. Crow is a bird. Conclusion: Crow flies.', 'Follows', 'Does not follow', 'Uncertain', 'False', 'A', 'Direct deduction -> Follows.'),
      mcq('Statements: Some boys are tall. Some tall are players. Conclusion I: Some boys are players. II: No boy is player.', 'Only I', 'Only II', 'Either I or II', 'Neither', 'C', 'Complementary pair (Some + No) with both uncertain -> Either I or II!'),
      mcq('Venn diagram for Males, Fathers, Brothers:', 'Fathers & Brothers overlap inside Males', '3 separate', 'Fathers inside Brothers', 'Males inside Fathers', 'A', 'Both Fathers and Brothers are Males and can overlap.'),
      mcq('Statements: Some A are B. All B are C. Conclusion: Some A are C.', 'Follows', 'Does not follow', 'False', 'None', 'A', 'The A inside B is automatically inside C -> Follows!'),
      mcq('If all statements are positive ("All/Some"), can a definite "No" conclusion ever follow?', 'Yes', 'No', 'Sometimes', 'Always', 'B', 'Positive statements never yield a definite negative conclusion.')
    ],
    revision: ['All A are B -> Some B are A.', 'Ignore real-world truth; follow only given statements!']
  }),

  makeCourseLesson('reasoning_course', 'Mental Ability and Reasoning', 3, 1, 'Clocks, Calendars & Seating Arrangement', 'Angle formula |30H - 5.5M|, odd days, and circular/linear seating puzzles', {
    what_is_it: 'Clocks calculate hand angles; Calendars find weekdays from dates; Seating places people accurately in a row or circle.',
    why_use_it: 'High-value Reasoning questions that reward steady step-by-step practice.',
    simple_example: 'At 3:00, hour hand is on 3 and minute hand on 12 -> exactly 90°! Formula check: |30(3) - 5.5(0)| = 90°!',
    step_by_step: ['Clock angle = |30H - 5.5M|.', 'Ordinary year = +1 odd day; Leap year = +2 odd days.'],
    shortcut: 'If today is Monday, after 7, 14, 21, or 70 days it is STILL Monday! Just divide days by 7 and use the REMAINDER!',
    visual_diagram: { type: 'clock_face', hour: 3, minute: 30 },
    easy_practice: [
      mcq('Angle between clock hands at 6:00:', '90°', '120°', '180°', '0°', 'C', 'Opposite hands form a straight line = 180°.'),
      mcq('If today is Tuesday, what day will it be after 7 days?', 'Wednesday', 'Tuesday', 'Monday', 'Thursday', 'B', '7 days = 1 full week -> same day Tuesday.'),
      mcq('If today is Monday, what day after 10 days?', 'Wednesday', 'Thursday', 'Friday', 'Tuesday', 'B', '10 ÷ 7 leaves remainder 3 -> Mon + 3 = Thursday.'),
      mcq('Which is a leap year?', '2023', '2024', '2025', '1900', 'B', '2024 ÷ 4 = 506 (1900 is century not ÷ 400).'),
      mcq('Ravi is 5th from left and 6th from right in a line. Total people:', '11', '10', '12', '9', 'B', '5 + 6 - 1 = 10.')
    ],
    exam_test: [
      mcq('Angle between hands at 4:20:', '0°', '10°', '20°', '30°', 'B', '|30(4) - 5.5(20)| = |120 - 110| = 10°.'),
      mcq('Angle between hands at 2:30:', '95°', '105°', '115°', '120°', 'B', '|60 - 165| = 105°.'),
      mcq('In 12 hours, how many times do clock hands coincide (0°)?', '10', '11', '12', '22', 'B', '11 times in 12 hours (22 times in 24 hours).'),
      mcq('1 Jan 2026 was Thursday. What day was 1 Jan 2027?', 'Thursday', 'Friday', 'Saturday', 'Wednesday', 'B', '2026 is ordinary year (+1 odd day) -> Friday!'),
      mcq('Which century year is a leap year?', '1700', '1800', '1900', '2000', 'D', 'Century years must divide by 400 -> 2000.'),
      mcq('In a row of 30 students, Kiran is 12th from left. His rank from right:', '18th', '19th', '20th', '17th', 'B', '30 - 12 + 1 = 19th.'),
      mcq('A, B, C, D sit in a circle facing centre. A is opposite C; B is to A’s immediate right. Who is to C’s immediate right?', 'A', 'B', 'D', 'Cannot say', 'C', 'Opposite arrangement around 4-seat circle puts D on C’s right.'),
      mcq('Mirror image time of 3:15 in a clock:', '8:45', '9:45', '8:15', '9:15', 'A', 'Subtract from 11:60 -> 11:60 - 3:15 = 8:45!'),
      mcq('How many odd days in a leap year?', '1', '2', '3', '0', 'B', '366 ÷ 7 = 52 weeks + 2 odd days.'),
      mcq('At 9:00, the smaller angle between clock hands is:', '90°', '180°', '270°', '60°', 'A', '|270 - 0| = 270°; smaller angle = 360 - 270 = 90°.')
    ],
    revision: ['Clock Mirror Time = 11:60 - Given Time.', 'Angle = |30H - 5.5M|.', 'Total = Left + Right - 1.']
  }),

  makeCourseLesson('reasoning_course', 'Mental Ability and Reasoning', 3, 2, 'Speed Puzzles, Dice & Non-Verbal Reasoning', 'Cube/dice opposite faces, mirror/water images & quick puzzle grids', {
    what_is_it: 'Non-verbal & puzzle reasoning tests visual imagination: opposite faces on a dice, mirror flips, and seating/ranking puzzles.',
    why_use_it: 'Zero-calculation questions that take under 20 seconds once you know the 2-dice rule.',
    simple_example: 'If two views of a dice share ONE common number (say 3), go clockwise from 3 in both views to match opposite faces!',
    step_by_step: ['Standard Dice: Opposite faces ALWAYS add to 7 (1<->6, 2<->5, 3<->4).', 'Mirror Image: Left flips to Right; Top/Bottom stay same!'],
    shortcut: 'If TWO numbers are common on two dice views (e.g., 2 & 5), the remaining two numbers are OPPOSITE each other!',
    easy_practice: [
      mcq('In a standard dice, what is opposite to 2?', '3', '4', '5', '6', 'C', '7 - 2 = 5.'),
      mcq('In a vertical mirror on the right, letter "B" faces:', 'Left', 'Right', 'Upside down', 'Same', 'A', 'Left-Right flips horizontally.'),
      mcq('How many corners (vertices) does a cube have?', '6', '8', '12', '4', 'B', '8 corners, 12 edges, 6 faces.'),
      mcq('In a water image (bottom reflection), Top flips to:', 'Left', 'Right', 'Bottom', 'Diagonal', 'C', 'Water reflects vertically: Top <-> Bottom.'),
      mcq('If 2 faces of a dice show (1,3,5) and (1,3,6), which is opposite to 5?', '1', '3', '6', '4', 'C', 'Common pair (1,3) -> 5 is opposite 6!')
    ],
    exam_test: [
      mcq('Dice 1 shows (2,4,6); Dice 2 shows (2,3,5). Opposite to 4 (clockwise from 2: 2-4-6 vs 2-5-3):', '3', '5', '1', '6', 'B', 'Clockwise from 2: (4 vs 5) and (6 vs 3) -> 4 is opposite 5!'),
      mcq('How many triangles are inside a square with BOTH diagonals drawn?', '4', '6', '8', '10', 'C', '4 small triangles × 2 = 8 triangles!'),
      mcq('Which capital letter looks IDENTICAL in a vertical mirror?', 'B', 'C', 'H', 'P', 'C', 'Symmetrical letters like A, H, I, M, O, T, U, V, W, X, Y look identical.'),
      mcq('Number of faces of a cube painted if a 3×3×3 cube is cut into 27 small cubes — how many have 3 faces painted?', '4', '8', '12', '1', 'B', 'Only the 8 corner cubes always have 3 faces painted!'),
      mcq('From above 3×3×3 cube, how many inner cubes have ZERO faces painted?', '0', '1', '6', '8', 'B', '(n-2)³ = (3-2)³ = 1 centre cube!'),
      mcq('Odd one out among figures: Square, Rectangle, Circle, Triangle:', 'Square', 'Rectangle', 'Circle', 'Triangle', 'C', 'Circle has no straight sides/corners.'),
      mcq('Next in figure rotation: Arrow Up -> Arrow Right -> Arrow Down -> ___:', 'Up', 'Left', 'Right', 'Down', 'B', 'Rotating 90° clockwise -> Left!'),
      mcq('Water image of capital letter "E" looks:', 'Identical to E', 'Flipped left', 'Upside down', 'Like F', 'A', 'E is horizontally symmetrical top-to-bottom!'),
      mcq('If A > B, C > A, D < B, who is tallest?', 'A', 'B', 'C', 'D', 'C', 'C > A > B > D -> C.'),
      mcq('How many small triangles in a triangle divided by 2 lines from the top vertex to base (3 parts)?', '3', '5', '6', '4', 'C', '1 + 2 + 3 = 6 triangles!')
    ],
    revision: ['Standard Dice sum = 7.', '3-face painted cubes = ALWAYS 8 corners; 0-face painted = (n-2)³.']
  }),

  // ================= GK & GS EASY MODE (LEVELS 1-2) =================
  makeCourseLesson('gk_easy_mode', 'General Science', 1, 1, 'Everyday General Science (Easy Mode)', 'Understand mirrors, blood, vitamins, and acids using daily kitchen & bike examples', {
    what_is_it: 'Science is not hard — it explains everyday things around us: why lemons taste sour, how bike mirrors work, and how blood protects us!',
    why_use_it: 'General Science (Physics, Chemistry, Biology) makes up ~45 questions in AP Constable Prelims.',
    simple_example: 'Your bike’s side mirror makes big buses look small so you can see wide traffic -> Convex Mirror! Your bike’s headlight throws a bright straight beam -> Concave Mirror!',
    step_by_step: ['Connect every science fact to one everyday object (Lemon = Citric Acid, Blood Police = WBC, Sun = Vitamin D).'],
    shortcut: 'Water-soluble vitamins = B & C | Fat-soluble = K, E, D, A (KEDA)!',
    easy_practice: [
      mcq('Which mirror is used as rear-view side mirror in vehicles?', 'Plane', 'Concave', 'Convex', 'Cylindrical', 'C', 'Convex mirror gives a wide field of view.'),
      mcq('Which vitamin comes from morning sunlight?', 'Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin K', 'C', 'Sunlight helps skin make Vitamin D.'),
      mcq('Which blood cells act like "police" fighting infections?', 'RBC', 'WBC', 'Platelets', 'Plasma', 'B', 'White Blood Cells (Leukocytes) fight germs.'),
      mcq('Lemon juice tastes sour because it contains:', 'Base', 'Acid', 'Salt', 'Sugar', 'B', 'Citric acid.'),
      mcq('Normal human body temperature is:', '37°C', '40°C', '32°C', '98.6°C', 'A', '37°C (or 98.6°F).')
    ],
    exam_test: [
      mcq('Deficiency of Vitamin C causes:', 'Rickets', 'Scurvy', 'Beriberi', 'Goitre', 'B', 'Scurvy (bleeding gums).'),
      mcq('Universal blood donor group is:', 'AB+', 'O-', 'O+', 'A+', 'B', 'O negative.'),
      mcq('Chemical name of Baking Soda:', 'Sodium Chloride', 'Sodium Bicarbonate', 'Calcium Carbonate', 'Acetic Acid', 'B', 'NaHCO3.'),
      mcq('Instrument used to measure blood pressure:', 'Barometer', 'Lactometer', 'Sphygmomanometer', 'Hygrometer', 'C', 'Sphygmomanometer (120/80 mmHg).'),
      mcq('Ozone layer protects Earth from UV rays inside which layer?', 'Troposphere', 'Stratosphere', 'Mesosphere', 'Exosphere', 'B', 'Stratosphere.'),
      mcq('Which non-metal is liquid at room temperature?', 'Mercury', 'Bromine', 'Sodium', 'Iodine', 'B', 'Bromine (Mercury is liquid metal).'),
      mcq('Powerhouse of the cell is:', 'Nucleus', 'Ribosome', 'Mitochondria', 'Lysosome', 'C', 'Mitochondria generates ATP energy.'),
      mcq('ISRO’s main launchport SDSC-SHAR is in which AP district?', 'Nellore', 'Tirupati', 'Visakhapatnam', 'Chittoor', 'B', 'Sriharikota, Tirupati district, AP.'),
      mcq('SI unit of Force is:', 'Joule', 'Watt', 'Newton', 'Pascal', 'C', 'Newton (N).'),
      mcq('Green colour of leaves is due to Chlorophyll containing:', 'Iron', 'Magnesium', 'Calcium', 'Zinc', 'B', 'Magnesium.')
    ],
    revision: ['WBC = Police | RBC = Oxygen delivery | Mitochondria = Powerhouse.', 'Convex = Rear mirror | Concave = Headlight.']
  }),

  makeCourseLesson('gk_easy_mode', 'Indian History', 1, 2, 'Indian History Story & Timeline (Easy Mode)', 'Remember 4,500 years of Indian History as one connected timeline story', {
    what_is_it: 'History is simply a story in date order: Ancient Cities -> Empires -> Medieval Kings -> Freedom Struggle.',
    why_use_it: 'Connecting events into a story stops you from mixing up dates and kings.',
    simple_example: 'Story order: Indus Cities (2500 BCE) -> Buddha & Ashoka -> Gupta Golden Age -> Mughals (1526) & Vijayanagara -> 1857 Revolt -> Gandhi (1917–1947)!',
    step_by_step: ['Anchor 5 key dates: 261 BCE (Kalinga), 1336 (Vijayanagara), 1526 (Panipat), 1857 (Revolt), 1947 (Independence).'],
    shortcut: 'Mughal order = B-H-A-J-S-A (Babur, Humayun, Akbar, Jahangir, Shah Jahan, Aurangzeb)!',
    easy_practice: [
      mcq('First Battle of Panipat took place in:', '1526', '1556', '1761', '1857', 'A', 'Babur defeated Ibrahim Lodi in 1526.'),
      mcq('Gautama Buddha gave his first sermon at:', 'Bodh Gaya', 'Sarnath', 'Lumbini', 'Kushinagar', 'B', 'Sarnath.'),
      mcq('Who wrote "Amuktamalyada" in Telugu?', 'Nannaya', 'Sri Krishnadevaraya', 'Tenali Ramakrishna', 'Allasani Peddana', 'B', 'Sri Krishnadevaraya.'),
      mcq('Quit India Movement was launched in:', '1920', '1930', '1942', '1947', 'C', '8 August 1942 ("Do or Die").'),
      mcq('Which Indus site had a famous dockyard?', 'Harappa', 'Lothal', 'Kalibangan', 'Ropar', 'B', 'Lothal in Gujarat.')
    ],
    exam_test: [
      mcq('"Satyameva Jayate" is taken from:', 'Rigveda', 'Mundaka Upanishad', 'Bhagavad Gita', 'Arthashastra', 'B', 'Mundaka Upanishad.'),
      mcq('Kalinga War (261 BCE) transformed which emperor?', 'Chandragupta', 'Ashoka', 'Samudragupta', 'Harsha', 'B', 'Ashoka adopted Dhamma after Kalinga.'),
      mcq('First President of Indian National Congress (1885):', 'A.O. Hume', 'W.C. Bonnerjee', 'Dadabhai Naoroji', 'Tilak', 'B', 'W.C. Bonnerjee.'),
      mcq('Who abolished Sati in 1829 with Governor-General William Bentinck?', 'Swami Vivekananda', 'Raja Ram Mohan Roy', 'Dayananda Saraswati', 'Jyotiba Phule', 'B', 'Raja Ram Mohan Roy.'),
      mcq('Purna Swaraj resolution was passed at 1929 session in:', 'Calcutta', 'Lahore', 'Karachi', 'Bombay', 'B', 'Lahore Session, chaired by Jawaharlal Nehru.'),
      mcq('Who was called "Napoleon of India"?', 'Chandragupta II', 'Samudragupta', 'Skandagupta', 'Rajaraja Chola', 'B', 'Samudragupta.'),
      mcq('Vijayanagara Empire was founded in 1336 by:', 'Harihara & Bukka', 'Krishnadevaraya', 'Rudrama Devi', 'Simuka', 'A', 'Harihara I and Bukka Raya I.'),
      mcq('Jallianwala Bagh massacre occurred on:', '13 April 1919', '15 Aug 1919', '26 Jan 1930', '8 Aug 1942', 'A', '13 April 1919 in Amritsar.'),
      mcq('Who designed India’s National Flag?', 'Subhas Chandra Bose', 'Pingali Venkayya', 'Sarojini Naidu', 'Tanguturi Prakasam', 'B', 'Pingali Venkayya from Andhra Pradesh.'),
      mcq('Dandi Salt March took place in:', '1922', '1930', '1935', '1942', 'B', 'March–April 1930.')
    ],
    revision: ['1885 INC -> 1905 Swadeshi -> 1920 NCM -> 1930 Dandi -> 1942 Quit India -> 1947 Freedom.']
  }),

  makeCourseLesson('gk_easy_mode', 'Indian Polity', 2, 1, 'Indian Constitution & Polity in Plain English', 'Rights, Duties, Parliament & President explained with daily citizen examples', {
    what_is_it: 'The Constitution is India’s highest rulebook protecting citizen rights and explaining how government works.',
    why_use_it: 'Polity gives 15–20 super-reliable marks in AP Constable Prelims.',
    simple_example: 'Fundamental Rights (Art 14–32) are your shield as a citizen. If any right is violated, you can go straight to the Supreme Court under Article 32!',
    step_by_step: ['Know key ages: Vote=18, Panchayat=21, Lok Sabha/MLA=25, Rajya Sabha=30, President/Governor=35.'],
    shortcut: '42nd Amendment (1976) = Added Socialist, Secular, Integrity + 10 Fundamental Duties!',
    easy_practice: [
      mcq('Constitution of India came into force on:', '26 Nov 1949', '15 Aug 1947', '26 Jan 1950', '2 Oct 1950', 'C', '26 January 1950 (adopted 26 Nov 1949).'),
      mcq('Minimum age to vote in India:', '21 years', '18 years', '25 years', '16 years', 'B', '18 years (61st Amendment).'),
      mcq('Minimum age to become President of India:', '25', '30', '35', '40', 'C', '35 years.'),
      mcq('Untouchability is abolished by:', 'Article 14', 'Article 17', 'Article 19', 'Article 21', 'B', 'Article 17.'),
      mcq('Who is Chairman of Rajya Sabha?', 'Prime Minister', 'Speaker', 'Vice-President', 'Chief Justice', 'C', 'Vice-President of India.')
    ],
    exam_test: [
      mcq('Which Article did Dr. Ambedkar call the "Heart and Soul of the Constitution"?', 'Article 14', 'Article 21', 'Article 32', 'Article 368', 'C', 'Article 32 (Right to Constitutional Remedies).'),
      mcq('Free and compulsory education (6–14 yrs) is under:', 'Article 21', 'Article 21A', 'Article 24', 'Article 45', 'B', 'Article 21A (86th Amendment, 2002).'),
      mcq('How many Fundamental Duties are currently in Article 51A?', '10', '11', '12', '9', 'B', '11 Fundamental Duties.'),
      mcq('Money Bill can be introduced ONLY in:', 'Rajya Sabha', 'Lok Sabha', 'Joint Sitting', 'Supreme Court', 'B', 'Lok Sabha (Art 110).'),
      mcq('Finance Commission is constituted under:', 'Article 280', 'Article 324', 'Article 148', 'Article 315', 'A', 'Article 280.'),
      mcq('Which Amendment gave Panchayati Raj constitutional status?', '42nd', '44th', '73rd', '86th', 'C', '73rd Amendment Act, 1992.'),
      mcq('Right to Property is now a Legal Right under:', 'Article 31', 'Article 300A', 'Article 21', 'Article 19', 'B', 'Article 300A (44th Amendment, 1978).'),
      mcq('Uniform Civil Code is mentioned in DPSP:', 'Article 40', 'Article 44', 'Article 48', 'Article 50', 'B', 'Article 44.'),
      mcq('Which two Articles cannot be suspended even during National Emergency?', '14 and 19', '20 and 21', '25 and 28', '32 and 226', 'B', 'Articles 20 and 21.'),
      mcq('Retirement age of a High Court Judge:', '60', '62', '65', '70', 'B', '62 years (Supreme Court = 65).')
    ],
    revision: ['14=Equality, 17=Untouchability, 21=Life, 21A=Education, 32=Writs, 40=Panchayat, 44=UCC, 280=Finance Comm, 324=Election Comm.']
  }),

  makeCourseLesson('gk_easy_mode', 'Andhra Pradesh GK', 2, 2, 'Andhra Pradesh Geography, History & Schemes (Easy Mode)', 'Master 26 districts, 974 km coast, Satavahanas, 1953/1956/2014 & AP Welfare Schemes', {
    what_is_it: 'AP GK connects your home state’s rivers, districts, freedom heroes, and current schemes into easy memory blocks.',
    why_use_it: 'State-specific AP questions make up ~35 marks across AP History, Geography, Economy, and Culture!',
    simple_example: 'Remember 3 key dates: 1 Oct 1953 (Andhra State, Kurnool) -> 1 Nov 1956 (AP, Hyderabad) -> 2 June 2014 (Bifurcation).',
    step_by_step: ['Know AP’s coast (974 km), highest peak (Jindhagada), lakes (Kolleru/Pulicat), and state symbols.'],
    shortcut: 'State Symbols: Neem (Tree), Jasmine (Flower), Blackbuck (Animal), Rose-ringed Parakeet (Bird), Kuchipudi (Dance).',
    easy_practice: [
      mcq('First Chief Minister of Andhra State (1953):', 'Neelam Sanjiva Reddy', 'Tanguturi Prakasam', 'Potti Sriramulu', 'N.T. Rama Rao', 'B', 'Tanguturi Prakasam Panthulu ("Andhra Kesari").'),
      mcq('Length of Andhra Pradesh coastline is about:', '500 km', '750 km', '974 km', '1,200 km', 'C', '974 km (2nd longest in India after Gujarat).'),
      mcq('Highest peak in Andhra Pradesh:', 'Arma Konda / Jindhagada', 'Tirumala', 'Horsley Hills', 'Lambasingi', 'A', 'Jindhagada (1,690 m) in Alluri Sitharama Raju district.'),
      mcq('Classical dance of Andhra Pradesh:', 'Bharatanatyam', 'Kuchipudi', 'Kathakali', 'Odissi', 'B', 'Kuchipudi.'),
      mcq('How many districts does Andhra Pradesh have (after April 2022 reorganisation)?', '13', '23', '26', '30', 'C', '26 districts.')
    ],
    exam_test: [
      mcq('Capital of Andhra State formed on 1 Oct 1953 was:', 'Vijayawada', 'Guntur', 'Kurnool', 'Visakhapatnam', 'C', 'Kurnool (High Court was in Guntur).'),
      mcq('Which freshwater lake lies between Godavari and Krishna deltas?', 'Pulicat', 'Kolleru', 'Chilika', 'Kondakarla', 'B', 'Kolleru Lake.'),
      mcq('Founder of Satavahana dynasty:', 'Gautamiputra Satakarni', 'Simuka', 'Hala', 'Yajna Sri', 'B', 'Simuka.'),
      mcq('Who wrote the AP State Song "Maa Telugu Thalliki"?', 'Gurajada Apparao', 'Sankarambadi Sundarachari', 'Sri Sri', 'Nannaya', 'B', 'Sankarambadi Sundarachari.'),
      mcq('Under AP NTR Bharosa scheme (FY 2026–27), monthly old-age/widow pension is:', '₹2,000', '₹3,000', '₹4,000', '₹5,000', 'C', '₹4,000/month.'),
      mcq('Etikoppaka wooden toys (GI tag) belong to which district?', 'NTR', 'Anakapalli', 'Guntur', 'Tirupati', 'B', 'Etikoppaka (Anakapalli district); Kondapalli is in NTR district.'),
      mcq('Alluri Sitarama Raju led which 1922–24 struggle?', 'Palnadu Satyagraha', 'Rampa Rebellion', 'Chirala-Perala', 'Vandemataram', 'B', 'Rampa Rebellion in Manyam agency.'),
      mcq('Dowleswaram Barrage on Godavari was built by:', 'M. Visvesvaraya', 'Sir Arthur Cotton', 'K.L. Rao', 'C.P. Brown', 'B', 'Sir Arthur Cotton.'),
      mcq('AP High Court is situated at:', 'Vijayawada', 'Nelapadu, Amaravati', 'Guntur', 'Visakhapatnam', 'B', 'Nelapadu, Amaravati.'),
      mcq('Nagarjunasagar–Srisailam is famous as:', 'India’s largest Tiger Reserve', 'A desert park', 'A mangrove island', 'A tidal port', 'A', 'India’s largest Tiger Reserve by area.')
    ],
    revision: ['1 Oct 1953 (Kurnool) | 1 Nov 1956 (Hyderabad) | 2 June 2014.', 'Coastline 974 km | 26 districts | Jindhagada 1,690 m.']
  })
];
