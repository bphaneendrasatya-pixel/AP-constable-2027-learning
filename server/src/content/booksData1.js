// Books 1 to 6 with full, original, beginner-friendly textbook content for AP Constable 2027 Prelims

export const booksPart1 = [
  {
    slug: 'complete-english-grammar-book',
    title: 'Complete English Grammar and Practice Book',
    title_te: 'సంపూర్ణ ఆంగ్ల వ్యాకరణం & ప్రాక్టీస్ పుస్తకం',
    subtitle: 'Words, Sentences, Grammar Rules, Error Spotting, Vocabulary & Comprehension',
    subject: 'English',
    category: 'Language & Grammar',
    description: 'Learn English from basic words and sentences to AP Constable exam-level grammar, error spotting, active/passive voice, narration, vocabulary, and comprehension without needing any external book.',
    cover_theme: 'indigo',
    display_order: 1,
    chapters: [
      {
        chapter_number: 1,
        title: 'Sentences & Parts of Speech Overview',
        subtitle: 'Start from zero: Letters, words, subject, predicate, and the 8 parts of speech',
        estimated_minutes: 25,
        overview: 'Every English sentence is built from words that perform specific jobs. Before learning difficult grammar rules, let us understand how a sentence is formed and what each word does.',
        sections: [
          {
            id: 'sec-1-1',
            heading: '1.1 What Is a Sentence?',
            body: 'A sentence is a group of words arranged in proper order so that it makes complete sense. Every complete sentence has two main parts: a Subject (who or what the sentence is about) and a Predicate (what is said about the subject).\n\nExample: "Raju reads a book." Here, "Raju" is the Subject and "reads a book" is the Predicate.',
            important_fact: 'A sentence always starts with a Capital Letter and ends with a Full Stop (.), Question Mark (?), or Exclamation Mark (!).',
            diagram: { type: 'sentence_anatomy', subject: 'The AP Constable', verb: 'protects', object: 'the citizens.' }
          },
          {
            id: 'sec-1-2',
            heading: '1.2 The 8 Parts of Speech (Simple Table)',
            body: 'Every English word belongs to one of 8 families called Parts of Speech. Knowing these 8 families makes 70% of grammar easy.',
            table: {
              headers: ['Part of Speech', 'Simple Meaning', 'Everyday Example'],
              rows: [
                ['Noun', 'Name of a person, place, animal, or thing', 'Rama, Vijayawada, pen, honesty'],
                ['Pronoun', 'Word used in place of a noun', 'he, she, it, they, we'],
                ['Verb', 'Action or state of being word', 'run, write, is, are'],
                ['Adjective', 'Describes a noun or pronoun', 'tall boy, red shirt, three books'],
                ['Adverb', 'Describes a verb, adjective, or adverb', 'runs quickly, very tall'],
                ['Preposition', 'Shows position or relation', 'in, on, at, under, between'],
                ['Conjunction', 'Joins words or sentences', 'and, but, because, although'],
                ['Interjection', 'Sudden feeling or emotion', 'Hurrah!, Alas!, Bravo!']
              ]
            }
          },
          {
            id: 'sec-1-3',
            heading: '1.3 Four Types of Sentences',
            body: '1. Assertive / Declarative: States a fact. ("India is a democratic country.")\n2. Interrogative: Asks a question. ("Where is Amaravati?")\n3. Imperative: Gives a command or request. ("Please open the door.")\n4. Exclamatory: Expresses strong feeling. ("What a brave officer he is!")',
            important_fact: 'Common exam trap: Indirect questions like "Tell me where he lives." end with a full stop, NOT a question mark!'
          }
        ],
        solved_examples: [
          {
            question: 'Identify the part of speech of the underlined word: "She runs FAST in the morning."',
            steps: ['Ask: What does "fast" describe?', 'It describes the verb "runs" (how she runs).', 'A word that describes a verb is an Adverb.'],
            answer: 'Adverb (Note: "Fast" has no "fastly" form in standard English!)'
          },
          {
            question: 'Identify Subject and Predicate: "Brave soldiers guard the border."',
            steps: ['Who guards the border? -> Brave soldiers (Subject).', 'What do they do? -> guard the border (Predicate).'],
            answer: 'Subject: Brave soldiers | Predicate: guard the border'
          }
        ],
        formulas: [
          { title: 'Basic Sentence Structure', formula: 'Subject + Verb + Object (S + V + O)', note: 'Standard English affirmative word order' },
          { title: 'Fast vs Fastly Rule', formula: 'Use "fast", NEVER "fastly"', note: 'Fast works as both adjective and adverb' }
        ],
        summary_points: [
          'A sentence must have a Subject and a finite Verb and give complete meaning.',
          'The same word can act as different parts of speech depending on how it is used in a sentence.',
          'Never use non-existent words like "fastly" or "cousin brother".'
        ],
        revision_notes: [
          'Noun = Naming word | Pronoun = Replaces noun | Verb = Action word.',
          'Adjective modifies Noun; Adverb modifies Verb/Adjective/Adverb.',
          'Question inside a statement ("Ask him what he wants.") takes verb after subject and ends with a full stop.'
        ]
      },
      {
        chapter_number: 2,
        title: 'Nouns, Pronouns & Number Rules',
        subtitle: 'Singular-plural traps, countable/uncountable nouns, and pronoun case rules',
        estimated_minutes: 30,
        overview: 'Nouns and pronouns are the backbone of error-spotting questions in police and SSC exams. Learn exact countable/uncountable traps and pronoun agreement rules.',
        sections: [
          {
            id: 'sec-2-1',
            heading: '2.1 Types of Nouns & Uncountable Traps',
            body: 'Nouns are Proper (Vijayawada), Common (city), Collective (team, jury), Material (gold, water), and Abstract (honesty, bravery).\n\nCrucial Exam Rule: Certain nouns are ALWAYS uncountable in English and NEVER take "-s" or "a/an":\n• Information, Advice, Furniture, Luggage, Baggage, Scenery, Poetry, Machinery, Equipment, Stationery, Hair.',
            important_fact: 'Wrong: "He gave me many advices." | Right: "He gave me much advice" OR "many pieces of advice."'
          },
          {
            id: 'sec-2-2',
            heading: '2.2 Singular-Looking Plural & Plural-Looking Singular Nouns',
            body: 'Some nouns end in -s but take a SINGULAR verb:\n• Subjects: Mathematics, Physics, Civics, Economics\n• Diseases: Measles, Mumps, Rickets\n• News, Innings, Billiards.\n\nSome nouns have NO singular form and always take a PLURAL verb:\n• Scissors, Trousers, Spectacles, Police, Cattle, People, Poultry.',
            table: {
              headers: ['Noun', 'Verb Taken', 'Correct Example'],
              rows: [
                ['News', 'Singular (is/was)', 'No news is good news.'],
                ['Police', 'Plural (are/were)', 'The police are investigating the case.'],
                ['Cattle', 'Plural (are/were)', 'The cattle are grazing in the field.'],
                ['Mathematics', 'Singular (is)', 'Mathematics is an easy subject when taught from zero.'],
                ['Scissors', 'Plural (are)', 'These scissors are sharp. (Or: A pair of scissors is...)']
              ]
            }
          },
          {
            id: 'sec-2-3',
            heading: '2.3 Pronoun Order & Case Rules',
            body: '1. Good / Neutral actions order: 2nd Person + 3rd Person + 1st Person (2-3-1). Example: "You, he, and I are friends."\n2. Mistake / Guilt / Blame order: 1st + 2nd + 3rd (1-2-3). Example: "I, you, and he broke the window."\n3. After "Let", "Between", or any Preposition, use Objective case (me, him, her, us, them), NOT Subject case (I, he, she).\nExample: "Between you and me" (NOT "Between you and I").',
            important_fact: 'With "Either...or", "Neither...nor", the possessive pronoun agrees with the NEARER noun/pronoun.'
          }
        ],
        solved_examples: [
          {
            question: 'Spot the error: "The sceneries of Araku Valley is very charming."',
            steps: ['"Scenery" is an uncountable noun.', 'It never has a plural form "sceneries".'],
            answer: 'Replace "sceneries" with "scenery".'
          },
          {
            question: 'Choose the right word: "Each of the boys has done ___ homework." (his / their)',
            steps: ['"Each of..." is singular.', 'So it takes a singular verb ("has") and singular pronoun ("his").'],
            answer: 'his'
          }
        ],
        formulas: [
          { title: 'Good Action Pronoun Order', formula: '2 - 3 - 1 (You, he, and I)', note: 'Confessing mistake uses 1 - 2 - 3' },
          { title: 'Preposition + Pronoun', formula: 'Between / Let / With + Objective Case (me, him, her, them)', note: 'Never use "between you and I"' }
        ],
        summary_points: [
          'Uncountable nouns like advice, information, luggage, scenery never take -s or a/an.',
          'Police, cattle, people, and scissors take plural verbs.',
          'Each, every, either, neither take singular verbs and singular pronouns.'
        ],
        revision_notes: [
          'One of the + Plural Noun + Singular Verb ("One of my friends IS a constable.")',
          'Each / Every + Singular Noun + Singular Verb.',
          'Use "each other" for 2 persons and "one another" for more than 2.'
        ]
      },
      {
        chapter_number: 3,
        title: 'Verbs, Tenses & Conditional Sentences',
        subtitle: 'All 12 tenses explained with timelines, keyword clues, and conditional rules',
        estimated_minutes: 35,
        overview: 'Tenses tell us WHEN an action happened. Almost every AP Constable paper has 3–5 questions testing tense selection, time markers (since/for), and conditionals.',
        sections: [
          {
            id: 'sec-3-1',
            heading: '3.1 The 12 Tenses Master Chart',
            body: 'There are 3 main times (Present, Past, Future) and 4 forms in each (Simple, Continuous, Perfect, Perfect Continuous).',
            table: {
              headers: ['Tense', 'Structure', 'Example & Clue Words'],
              rows: [
                ['Simple Present', 'V1 / V1+s/es', 'She walks daily. (daily, always, universal truth)'],
                ['Present Continuous', 'is/am/are + V-ing', 'He is reading now. (now, at present, look!)'],
                ['Present Perfect', 'has/have + V3', 'I have finished work. (just, already, yet)'],
                ['Present Perfect Cont.', 'has/have been + V-ing', 'It has been raining since morning. (since/for)'],
                ['Simple Past', 'V2 (did + V1)', 'He came yesterday. (yesterday, ago, last week)'],
                ['Past Continuous', 'was/were + V-ing', 'They were playing when I arrived.'],
                ['Past Perfect', 'had + V3', 'The train had left before I reached. (Earlier of 2 past actions)'],
                ['Simple Future', 'will/shall + V1', 'We will succeed in 2027. (tomorrow, next year)']
              ]
            }
          },
          {
            id: 'sec-3-2',
            heading: '3.2 Since vs For Rule (Very Frequently Tested)',
            body: '• Use SINCE for a specific starting POINT of time: since 9 AM, since Monday, since 2020, since childhood.\n• Use FOR for a DURATION / length of time: for 2 hours, for 5 days, for 3 years.',
            important_fact: 'With "since" or "for", always use Perfect or Perfect Continuous tense (has been / have been / had been), NEVER Simple Continuous ("I am living here since 2020" is WRONG!).'
          },
          {
            id: 'sec-3-3',
            heading: '3.3 Three Golden Conditional Rules',
            body: '• Type 1 (Possible): If + Simple Present, ... will + V1. ("If you study hard, you will pass.")\n• Type 2 (Imaginary): If + Simple Past (were), ... would + V1. ("If I were a bird, I would fly.")\n• Type 3 (Unfulfilled Past): If + had + V3, ... would have + V3. ("If he had run fast, he would have caught the bus.")',
            important_fact: 'Never put "will" or "would" inside the "If" clause!'
          }
        ],
        solved_examples: [
          {
            question: 'Fill in the blank: "The patient ___ before the doctor arrived." (died / had died)',
            steps: ['Two actions happened in the past: patient dying and doctor arriving.', 'The earlier action takes Past Perfect (had + V3), and the later action takes Simple Past (V2).'],
            answer: 'had died'
          },
          {
            question: 'Correct the sentence: "If I will go to Tirupati, I will bring laddus."',
            steps: ['"If" clause never takes "will".', 'Use Simple Present in the If-clause (Type 1 conditional).'],
            answer: 'If I go to Tirupati, I will bring laddus.'
          }
        ],
        formulas: [
          { title: 'Did + V1 Rule', formula: 'did + base verb (V1), NEVER V2', note: 'Example: "Did he go?" (NOT "Did he went?")' },
          { title: 'Past Perfect Sequence', formula: 'Action 1 (had + V3) + before + Action 2 (V2)', note: 'Also: It is high time + Subject + V2' }
        ],
        summary_points: [
          'Simple Present expresses habits, routines, and universal truths.',
          'Specific past time words (yesterday, ago, in 2018) ALWAYS take Simple Past (V2), never Present Perfect.',
          '"It is high time + Subject" is always followed by V2 ("It is high time we started studying.").'
        ],
        revision_notes: [
          'Since = Point of time | For = Period of time.',
          'Universal truths inside Indirect Speech never change to past tense.',
          'Stative verbs like know, own, love, believe, belong normally do not take -ing.'
        ]
      },
      {
        chapter_number: 4,
        title: 'Subject-Verb Agreement & Modals',
        subtitle: 'Matching singular/plural subjects with verbs cleanly in complex sentences',
        estimated_minutes: 25,
        overview: 'Subject-Verb Agreement simply means a singular subject takes a singular verb, and a plural subject takes a plural verb. Let us master the tricky connectors.',
        sections: [
          {
            id: 'sec-4-1',
            heading: '4.1 Connectors: As Well As vs Either...Or',
            body: '• Group A (Verb agrees with FIRST Subject): as well as, along with, together with, with, besides, in addition to.\nExample: "The captain, along with the players, WAS present."\n\n• Group B (Verb agrees with NEAREST Subject): either...or, neither...nor, not only...but also.\nExample: "Neither the teacher nor the students WERE late."',
            important_fact: 'When two nouns refer to ONE person (only one "the"), use a singular verb: "The poet and philosopher IS dead."'
          },
          {
            id: 'sec-4-2',
            heading: '4.2 Special Agreement Traps',
            body: '1. "A number of + Plural Noun" -> Plural Verb ("A number of students ARE present.")\n2. "The number of + Plural Noun" -> Singular Verb ("The number of students IS 50.")\n3. "Many a + Singular Noun" -> Singular Verb ("Many a soldier WAS honoured.")\n4. Distance, money, weight as a single unit -> Singular Verb ("Ten kilometres IS a long walk.")'
          }
        ],
        solved_examples: [
          {
            question: 'Choose correct verb: "Bread and butter ___ his daily breakfast." (is / are)',
            steps: ['Bread and butter together form a single breakfast item.', 'Paired nouns representing one idea take a singular verb.'],
            answer: 'is'
          }
        ],
        formulas: [
          { title: 'Group A Connectors', formula: 'S1 + as well as / with + S2 -> Verb follows S1', note: 'Ignore S2 when choosing verb' },
          { title: 'Group B Connectors', formula: 'Either S1 or S2 -> Verb follows S2 (nearest)', note: 'Match verb with S2' }
        ],
        summary_points: [
          'The number of -> Singular verb | A number of -> Plural verb.',
          'Each, Everyone, Nobody, Somebody -> Singular verb.'
        ],
        revision_notes: [
          'Use "shall/will" for future, "must" for strong obligation, "ought to" for moral duty.',
          'Lest is always followed by "should" (never "not"). Example: "Walk carefully lest you should fall."'
        ]
      },
      {
        chapter_number: 5,
        title: 'Articles & Prepositions Mastery',
        subtitle: 'A, An, The sound rules and fixed prepositions asked in police exams',
        estimated_minutes: 30,
        overview: 'Articles depend on SOUND (not spelling), and Prepositions depend on exact usage. Both appear regularly in fill-in-the-blanks questions.',
        sections: [
          {
            id: 'sec-5-1',
            heading: '5.1 Sound Rule for A and An',
            body: 'Use "AN" before a vowel SOUND (a, e, i, o, u sound), and "A" before a consonant SOUND!\n• AN hour (sounds like "our"), AN honest man, AN M.L.A. ("em"), AN S.P. ("es").\n• A university (sounds like "yu"), A European ("yu"), A one-rupee coin ("wa").',
            important_fact: 'Never decide A vs An by looking at the first letter. Always pronounce the first syllable aloud in your mind!'
          },
          {
            id: 'sec-5-2',
            heading: '5.2 Key Uses of "The" & No-Article Cases',
            body: 'Use "The" before: rivers (the Krishna), mountain ranges (the Himalayas), holy books (the Gita), unique things (the sun), superlatives (the tallest), newspapers (The Hindu).\nDo NOT use "The" before: names of languages (English), meals (lunch), games (cricket), or general uncountable nouns ("Gold is precious").'
          },
          {
            id: 'sec-5-3',
            heading: '5.3 High-Frequency Exam Prepositions',
            table: {
              headers: ['Word + Preposition', 'Usage / Meaning', 'Example'],
              rows: [
                ['Senior / Junior / Superior + TO', 'Never use "than"', 'He is senior to me.'],
                ['Prefer + TO', 'Comparing two things', 'I prefer tea to coffee.'],
                ['Die OF (disease) / Die FROM (cause)', 'Cause of death', 'He died of malaria. / died from overwork.'],
                ['Comprise (NO "of") / Consist OF', 'Containing parts', 'The book comprises 12 chapters.'],
                ['Angry WITH (person) / AT (thing)', 'Target of anger', 'She is angry with him at his behaviour.'],
                ['Beside (next to) vs Besides (in addition to)', 'Position vs Extra', 'Sit beside me. Besides maths, study English.']
              ]
            }
          }
        ],
        solved_examples: [
          {
            question: 'Fill in: "He is ___ S.P. in Andhra Pradesh." (a / an / the)',
            steps: ['Pronounce "S.P." -> "Es-Pee".', 'It begins with the vowel sound "E".', 'So use "an".'],
            answer: 'an'
          }
        ],
        formulas: [
          { title: 'Time Prepositions', formula: 'AT (exact clock time) | ON (days & dates) | IN (months, years, seasons)', note: 'At 6 AM, On Monday, In January 2027' },
          { title: 'No Preposition Verbs', formula: 'Discuss, Describe, Enter (a room), Attack, Order, Resemble -> NO preposition after them', note: 'Wrong: "discuss about"; Right: "discuss the topic"' }
        ],
        summary_points: [
          'Sound determines A vs An ("an honest man", "a university").',
          'Senior, junior, superior, inferior, prior, prefer take TO (not than).',
          'Between = 2; Among = more than 2.'
        ],
        revision_notes: [
          'In = stationary inside | Into = motion entering inside.',
          'By = agent/doer ("killed by") | With = instrument ("cut with a knife").'
        ]
      },
      {
        chapter_number: 6,
        title: 'Active & Passive Voice + Direct & Indirect Speech',
        subtitle: 'Step-by-step transformation rules for guaranteed marks',
        estimated_minutes: 30,
        overview: 'Voice and Narration questions are among the highest-scoring in AP Constable English because they follow 100% predictable transformation formulas.',
        sections: [
          {
            id: 'sec-6-1',
            heading: '6.1 Active to Passive Voice Formula',
            body: 'Step 1: Move Object to Subject position.\nStep 2: Add the proper form of "be" (is/am/are/was/were/been/being) matching the original tense.\nStep 3: Always use Verb 3 (Past Participle).\nStep 4: Add "by + Subject" (in objective case).',
            table: {
              headers: ['Active Tense', 'Passive Helping Verb + V3', 'Example'],
              rows: [
                ['Simple Present (V1)', 'is / am / are + V3', 'He writes a letter -> A letter is written by him.'],
                ['Present Continuous', 'is/am/are + being + V3', 'She is singing a song -> A song is being sung by her.'],
                ['Present Perfect', 'has/have + been + V3', 'They have won the match -> The match has been won.'],
                ['Simple Past (V2)', 'was / were + V3', 'Police caught the thief -> The thief was caught by police.'],
                ['Modals (can/will/must)', 'modal + be + V3', 'You must obey rules -> Rules must be obeyed by you.']
              ]
            }
          },
          {
            id: 'sec-6-2',
            heading: '6.2 Direct to Indirect Speech (Narration)',
            body: 'When the reporting verb is in Past ("said"), change:\n• Simple Present -> Simple Past\n• Present Continuous -> Past Continuous\n• Present Perfect -> Past Perfect\n• Simple Past -> Past Perfect\n• Will -> Would | Can -> Could | May -> Might\n• Now -> Then | Today -> That day | Tomorrow -> The next day | Yesterday -> The previous day.',
            important_fact: 'For questions in Indirect Speech, remove "that", use "if/whether" (for Yes/No questions) or the wh-word, and put Subject BEFORE Verb! ("He asked me where I lived.")'
          }
        ],
        solved_examples: [
          {
            question: 'Change to Passive: "Who wrote this book?"',
            steps: ['"Who" changes to "By whom".', 'Simple Past "wrote" -> "was + V3 (written)".', 'Keep question form: "By whom was this book written?"'],
            answer: 'By whom was this book written?'
          }
        ],
        formulas: [
          { title: 'Imperative Passive', formula: 'Let + Object + be + V3', note: '"Open the door" -> "Let the door be opened."' },
          { title: 'Universal Truth Narration', formula: 'No tense change inside quotes', note: '"The teacher said, \'The earth moves round the sun.\'" keeps "moves"' }
        ],
        summary_points: [
          'Every Passive sentence MUST contain a "be" form + V3.',
          'Intransitive verbs (sleep, go, laugh) have NO passive voice.'
        ],
        revision_notes: [
          'Know is followed by "to" in passive ("He is known to me", not "by me").',
          'Exclamatory sentences in Indirect Speech use "exclaimed with joy/sorrow/wonder".'
        ]
      },
      {
        chapter_number: 7,
        title: 'Sentence Correction & Common Error Patterns',
        subtitle: 'Top 25 error-spotting rules repeatedly asked in AP SLPRB & SSC exams',
        estimated_minutes: 25,
        overview: 'Learn how examiners hide errors in long sentences so you can spot them in under 15 seconds.',
        sections: [
          {
            id: 'sec-7-1',
            heading: '7.1 Top Error Traps Checklist',
            body: '1. Double Comparatives/Superlatives: Never write "more better" or "most tallest".\n2. Double Negatives: "Hardly, Scarcely, Seldom, Unless, Until" are ALREADY negative — never use "not" with them!\n3. Question Tag Rule: Positive sentence takes Negative tag ("He is honest, isn\'t he?"). Negative sentence takes Positive tag ("He seldom comes here, does he?").\n4. "No sooner ... THAN" (not "when"). "Hardly / Scarcely ... WHEN" (not "than").\n5. "Return back" and "Repeat again" are redundant — drop "back" and "again".',
            important_fact: 'The Question Tag for "I am" is "aren\'t I?", NOT "amn\'t I?".'
          },
          {
            id: 'sec-7-2',
            heading: '7.2 Comparison & Parallelism',
            body: 'Always compare like with like: "The climate of Visakhapatnam is better than THAT OF Hyderabad" (not "than Hyderabad").\nParallelism: Items joined by "and" must have the same form: "He likes reading, writing, and swimming" (not "to swim").'
          }
        ],
        solved_examples: [
          {
            question: 'Spot the error: "Unless you do not work hard, you cannot succeed."',
            steps: ['"Unless" means "if not" — it is already negative.', 'Using "do not" creates a double negative error.'],
            answer: 'Unless you work hard, you cannot succeed.'
          }
        ],
        formulas: [
          { title: 'Correlative Pairs', formula: 'No sooner...than | Hardly...when | Both...and | Though...yet', note: 'Never mix these pairs!' }
        ],
        summary_points: [
          'Never use "not" after unless, until, forbid, deny, lest, hardly, scarcely.',
          'Superlative degree requires "the" and compares 3 or more; Comparative compares 2.'
        ],
        revision_notes: [
          'Use "Few/A few/The few" for countables and "Little/A little/The little" for uncountables.',
          'Few = almost none | A few = some | The few = all the small number that exists.'
        ]
      },
      {
        chapter_number: 8,
        title: 'Vocabulary, Idioms, One-Word Substitutions & Comprehension',
        subtitle: 'High-frequency exam words, root words, idioms, and passage reading technique',
        estimated_minutes: 30,
        overview: 'Vocabulary and Reading Comprehension decide final rank. Learn root-word tricks to remember dozens of words from a single root plus key idioms and passage strategy.',
        sections: [
          {
            id: 'sec-8-1',
            heading: '8.1 Power Root Words & One-Word Substitutions',
            table: {
              headers: ['Root / Term', 'Meaning', 'Exam Words & Meaning'],
              rows: [
                ['Omni (All)', 'All / Everywhere', 'Omnipotent (all-powerful), Omnipresent (everywhere), Omniscient (all-knowing)'],
                ['Phile / Phil (Love)', 'Love of', 'Philanthropist (lover of mankind), Bibliophile (lover of books)'],
                ['Cide (Killing)', 'Murder / Killing', 'Homicide (human), Suicide (self), Regicide (king), Genocide (race)'],
                ['Cracy (Rule)', 'Government by', 'Democracy (people), Autocracy (one person), Bureaucracy (officials)'],
                ['Infallible', 'Never fails', 'One who cannot make a mistake'],
                ['Fatalist', 'Fate believer', 'One who believes everything is decided by destiny']
              ]
            }
          },
          {
            id: 'sec-8-2',
            heading: '8.2 Must-Know Idioms & Phrases',
            body: '• Break the ice: Start a conversation in an awkward situation.\n• Once in a blue moon: Very rarely.\n• Spill the beans: Reveal a secret.\n• At the eleventh hour: At the last possible moment.\n• Burn the midnight oil: Study or work late into the night.\n• A blessing in disguise: Something that seemed bad at first but turned out good.',
            important_fact: 'In Comprehension Passages: Read the questions FIRST (takes 20 seconds), then scan the passage! Never bring outside knowledge — answer strictly from what the passage states.'
          }
        ],
        solved_examples: [
          {
            question: 'One-word substitution: "A person who knows many languages"',
            steps: ['Poly = many, Glot = tongue/language.', 'Compare with Bilingual (2 languages).'],
            answer: 'Polyglot'
          }
        ],
        formulas: [
          { title: 'Comprehension 3-Step Method', formula: 'Read Questions -> Scan Keywords -> Verify Exact Line', note: 'Saves 2–3 minutes per passage' }
        ],
        summary_points: [
          'Learn roots (omni, cide, cracy, logy, phobia) to decode unfamiliar words in exams.',
          'Always verify the tone of the passage before answering title/inference questions.'
        ],
        revision_notes: [
          'Bene = good (Benevolent) | Mal = bad (Malicious).',
          'Synonym = same meaning | Antonym = opposite meaning.'
        ]
      }
    ]
  },
  {
    slug: 'complete-arithmetic-book',
    title: 'Complete Arithmetic Mathematics Book',
    title_te: 'సంపూర్ణ అంకగణితం (మ్యాథ్స్ ఫ్రమ్ జీరో) పుస్తకం',
    subtitle: 'From Zero Basics (Tables, Division, Fractions) to AP Constable Exam Arithmetic',
    subject: 'Mathematics',
    category: 'Aptitude & Arithmetic',
    description: 'Written like a patient personal teacher for complete beginners. Covers numbers, basic division, tables 1–20, fractions, BODMAS, LCM/HCF, percentages, profit & loss, interest, time & work, distance, and mensuration.',
    cover_theme: 'orange',
    display_order: 2,
    chapters: [
      {
        chapter_number: 1,
        title: 'Numbers, Place Value & Basic Operations (Zero Level)',
        subtitle: 'Start from scratch: counting, place value, addition, subtraction, multiplication & chocolate division',
        estimated_minutes: 30,
        overview: 'If you feel weak in maths or forgot school basics, start right here. We never assume you already know anything. Every step is shown with rupees and chocolates.',
        sections: [
          {
            id: 'm-1-1',
            heading: '1.1 Understanding Numbers & Place Value',
            body: 'Numbers are made from 10 digits: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. The value of a digit depends on its chair (place)!\nIn the number 4,582:\n• 2 is in Ones place = 2\n• 8 is in Tens place = 80\n• 5 is in Hundreds place = 500\n• 4 is in Thousands place = 4,000.',
            diagram: { type: 'number_line', min: -5, max: 5, highlight: 3 },
            important_fact: 'Even numbers end in 0, 2, 4, 6, 8 (can be paired equally). Odd numbers end in 1, 3, 5, 7, 9 (1 stays left over).'
          },
          {
            id: 'm-1-2',
            heading: '1.2 Zero-Level Division: The Chocolate Method',
            body: 'Suppose you have 12 chocolates and 3 friends. You want to share them equally. Give 1 chocolate to each friend in each round:\n• Round 1: 3 chocolates given (9 left)\n• Round 2: 3 chocolates given (6 left)\n• Round 3: 3 chocolates given (3 left)\n• Round 4: 3 chocolates given (0 left)\nEach friend got 4 chocolates! So 12 ÷ 3 = 4.\n\nWhat if you have 14 chocolates and 3 friends? Everyone gets 4 chocolates (3 × 4 = 12) and 2 chocolates are left over. Here Quotient = 4, Remainder = 2!',
            important_fact: 'Golden Check Formula: Dividend = (Divisor × Quotient) + Remainder. Check: (3 × 4) + 2 = 14!'
          },
          {
            id: 'm-1-3',
            heading: '1.3 Negative Numbers on a Lift / Number Line',
            body: 'Think of Ground Floor as 0. Floors above ground are +1, +2, +3. Basement parking floors below ground are -1, -2, -3.\n• Adding (+) means going UP/RIGHT.\n• Subtracting (-) means going DOWN/LEFT.\n• Sign Rules in Multiplication: (+) × (+) = (+) | (-) × (-) = (+) | (+) × (-) = (-).'
          }
        ],
        solved_examples: [
          {
            question: 'Divide 135 by 5 step by step.',
            steps: ['Take first digit 1: 5 cannot go into 1, so take 13.', '5 × 2 = 10. Subtract 13 - 10 = 3.', 'Bring down 5 -> becomes 35.', '5 × 7 = 35. Subtract 35 - 35 = 0.'],
            answer: '27'
          }
        ],
        formulas: [
          { title: 'Division Verification', formula: 'Dividend = Divisor × Quotient + Remainder', note: 'Remainder is always smaller than Divisor' },
          { title: 'Sum of First n Natural Numbers', formula: 'n × (n + 1) / 2', note: 'Sum of 1 to 10 = 10 × 11 / 2 = 55' }
        ],
        summary_points: [
          'Division is equal sharing or repeated subtraction.',
          'Two minus signs multiplied together give a plus sign: (-2) × (-3) = +6.'
        ],
        revision_notes: [
          'Learn tables 1 to 20 by practising 2 tables per day.',
          'Any number multiplied by 0 equals 0; dividing by 0 is not allowed.'
        ]
      },
      {
        chapter_number: 2,
        title: 'Fractions, Decimals & BODMAS Rule',
        subtitle: 'Pieces of a chapati, rupee-paise decimals, and correct order of operations',
        estimated_minutes: 30,
        overview: 'Fractions and decimals appear inside almost every percentage, average, and ratio question. BODMAS prevents silly calculation mistakes.',
        sections: [
          {
            id: 'm-2-1',
            heading: '2.1 Fractions Explained Visually',
            body: 'Cut a chapati into 4 equal pieces and eat 1 piece. You ate 1/4.\n• Top number (1) = Numerator (pieces taken).\n• Bottom number (4) = Denominator (total equal pieces).\nAdding fractions with SAME bottom: 1/4 + 2/4 = 3/4 (just add tops!).\nAdding fractions with DIFFERENT bottoms: Make bottoms equal using LCM! Example: 1/2 + 1/3 -> 3/6 + 2/6 = 5/6.',
            diagram: { type: 'fraction_bars', fractions: [{ num: 1, den: 2, label: '1/2 (Half)' }, { num: 1, den: 4, label: '1/4 (Quarter)' }, { num: 3, den: 4, label: '3/4 (Three-Quarters)' }] }
          },
          {
            id: 'm-2-2',
            heading: '2.2 Decimals & BODMAS Order',
            body: 'Decimals are like rupees and paise: ₹12.50 means 12 full rupees and 50 paise (half rupee = 0.50).\n\nBODMAS tells you WHICH operation to do first when a question has +, -, ×, ÷:\n• B = Brackets ( ) { } [ ]\n• O = Of (multiplication) / Orders (powers)\n• D = Division (÷)\n• M = Multiplication (×)\n• A = Addition (+)\n• S = Subtraction (-)',
            important_fact: 'Common Mistake: In "10 + 4 × 2", do NOT add 10 + 4 first! Multiplication comes before Addition: 10 + 8 = 18.'
          }
        ],
        solved_examples: [
          {
            question: 'Simplify: 24 ÷ 4 + 3 × 2 - 1',
            steps: ['Division first: 24 ÷ 4 = 6 -> expression becomes 6 + 3 × 2 - 1.', 'Multiplication next: 3 × 2 = 6 -> 6 + 6 - 1.', 'Addition: 12 - 1 = 11.'],
            answer: '11'
          }
        ],
        formulas: [
          { title: 'BODMAS Priority', formula: 'Brackets -> Of -> ÷ -> × -> + -> -', note: 'Always solve innermost brackets first' },
          { title: 'Fraction Division', formula: '(a/b) ÷ (c/d) = (a/b) × (d/c)', note: 'Flip the second fraction and multiply!' }
        ],
        summary_points: [
          'Always align decimal points vertically when adding or subtracting decimals.',
          'Dividing by a fraction means multiplying by its reciprocal (upside-down).'
        ],
        revision_notes: [
          '0.5 = 1/2 | 0.25 = 1/4 | 0.75 = 3/4 | 0.2 = 1/5 | 0.1 = 1/10.',
          'Never skip BODMAS order in simplification questions.'
        ]
      },
      {
        chapter_number: 3,
        title: 'Factors, Multiples, LCM, HCF & Divisibility Rules',
        subtitle: 'Finding LCM & HCF easily and checking divisibility without long division',
        estimated_minutes: 30,
        overview: 'LCM and HCF questions appear directly in AP Constable Prelims and also help in solving fraction and time-and-work problems faster.',
        sections: [
          {
            id: 'm-3-1',
            heading: '3.1 Factors vs Multiples + LCM & HCF',
            body: '• Factors of 12 are numbers that divide 12 cleanly: 1, 2, 3, 4, 6, 12 (Factors are ≤ 12).\n• Multiples of 12 are the 12-times table: 12, 24, 36, 48... (Multiples are ≥ 12).\n\n• HCF (Highest Common Factor): Biggest number that divides both numbers.\n• LCM (Least Common Multiple): Smallest number divisible by both numbers.',
            important_fact: 'Golden Formula: For any two numbers A and B, A × B = LCM(A, B) × HCF(A, B)!'
          },
          {
            id: 'm-3-2',
            heading: '3.2 Divisibility Shortcut Table',
            table: {
              headers: ['Divisor', 'Easy Check Rule', 'Example'],
              rows: [
                ['2', 'Last digit is 0, 2, 4, 6, or 8', '458 (ends in 8 -> Yes)'],
                ['3', 'Sum of all digits is divisible by 3', '123 -> 1+2+3 = 6 -> Yes'],
                ['4', 'Last 2 digits divisible by 4', '1,516 -> 16 ÷ 4 = 4 -> Yes'],
                ['5', 'Last digit is 0 or 5', '945 -> ends in 5 -> Yes'],
                ['9', 'Sum of digits divisible by 9', '729 -> 7+2+9 = 18 -> Yes'],
                ['11', '(Odd place digits sum) - (Even place digits sum) = 0 or 11', '121 -> (1+1)-2 = 0 -> Yes']
              ]
            }
          }
        ],
        solved_examples: [
          {
            question: 'Two numbers have HCF = 6 and LCM = 72. If one number is 18, find the other.',
            steps: ['Use A × B = HCF × LCM.', '18 × B = 6 × 72 = 432.', 'B = 432 ÷ 18 = 24.'],
            answer: '24'
          }
        ],
        formulas: [
          { title: 'Product Rule', formula: 'Number 1 × Number 2 = HCF × LCM', note: 'Works for two numbers' },
          { title: 'LCM of Fractions', formula: 'LCM(Numerators) / HCF(Denominators)', note: 'HCF of Fractions = HCF(Num) / LCM(Den)' }
        ],
        summary_points: [
          'Prime numbers have exactly 2 factors (1 and itself): 2, 3, 5, 7, 11, 13, 17, 19... (2 is the ONLY even prime; 1 is neither prime nor composite).',
          'Traffic lights blinking together or bells ringing together -> find LCM!'
        ],
        revision_notes: [
          'Square of 1 to 25 and Cubes of 1 to 12 should be on your fingertips.',
          'Largest tile to pave a floor without cutting -> find HCF!'
        ]
      },
      {
        chapter_number: 4,
        title: 'Percentages Made Easy',
        subtitle: 'The ₹100 rule, percentage-to-fraction shortcuts, and successive % changes',
        estimated_minutes: 30,
        overview: 'Percentage is the heart of Arithmetic. Master percentage and Profit-Loss, Discount, SI, CI, and Data Interpretation all become simple.',
        sections: [
          {
            id: 'm-4-1',
            heading: '4.1 What Does Percent Mean? (₹100 Story)',
            body: '"Per" means out of, "Cent" means 100. So 50% simply means 50 out of 100.\nSuppose you have ₹100 and you spend ₹25. You spent 25% of your money!\n• 10% of any number = divide by 10 (move decimal 1 step left).\n• 50% of any number = half of the number.\n• 25% of any number = quarter (divide by 4).',
            diagram: { type: 'percentage_bar', percent: 40, label: '40% = 40 out of 100 (₹40 out of ₹100)' }
          },
          {
            id: 'm-4-2',
            heading: '4.2 Memory-Saver Fraction Table',
            table: {
              headers: ['Percentage', 'Fraction', 'Quick Example on 200'],
              rows: [
                ['50%', '1/2', '200 ÷ 2 = 100'],
                ['25%', '1/4', '200 ÷ 4 = 50'],
                ['20%', '1/5', '200 ÷ 5 = 40'],
                ['10%', '1/10', '200 ÷ 10 = 20'],
                ['12.5%', '1/8', '200 ÷ 8 = 25'],
                ['33.33%', '1/3', '1/3 of 300 = 100']
              ]
            }
          }
        ],
        solved_examples: [
          {
            question: 'A student scored 140 marks out of 200 in an AP Constable mock test. What is his percentage?',
            steps: ['Percentage = (Value / Total) × 100.', '= (140 / 200) × 100.', 'Cancel 100 with 200 -> 140 / 2 = 70%.'],
            answer: '70%'
          }
        ],
        formulas: [
          { title: 'Percentage Formula', formula: '(Part / Whole) × 100', note: 'Always put the base/original value in denominator' },
          { title: 'Successive % Change', formula: 'a + b + (ab / 100)', note: 'Use minus sign for decrease' }
        ],
        summary_points: [
          'Percentage increase = (Increase / Original Value) × 100.',
          'If price rises by 25% (1/4), reduce consumption by 1/(4+1) = 1/5 = 20% to keep spending same.'
        ],
        revision_notes: [
          '10% = ÷ 10 | 1% = ÷ 100 | 5% = half of 10%.',
          'Converting % to fraction saves 70% calculation time.'
        ]
      },
      {
        chapter_number: 5,
        title: 'Ratio, Proportion, Average & Partnership',
        subtitle: 'Sharing money fairly, finding averages quickly, and partnership profit splits',
        estimated_minutes: 30,
        overview: 'Ratio compares two quantities of the same unit. Average finds the central fair share. Partnership splits business profit by (Investment × Time).',
        sections: [
          {
            id: 'm-5-1',
            heading: '5.1 Ratio & Sharing Made Simple',
            body: 'Suppose Ravi and Raju share ₹500 in ratio 2 : 3. Think of parts!\n• Ravi gets 2 parts, Raju gets 3 parts.\n• Total parts = 2 + 3 = 5 parts.\n• Value of 1 part = ₹500 ÷ 5 = ₹100.\n• So Ravi = 2 × ₹100 = ₹200; Raju = 3 × ₹100 = ₹300!'
          },
          {
            id: 'm-5-2',
            heading: '5.2 Average (Equal Distribution)',
            body: 'Average = (Sum of all values) ÷ (Number of values).\nThink of average as levelling heights: if 3 friends have ₹10, ₹20, and ₹30, total is ₹60, so each friend’s equal share (average) is ₹60 ÷ 3 = ₹20!',
            important_fact: 'Shortcut: Average of consecutive numbers (e.g., 10, 11, 12, 13, 14) is simply the MIDDLE number (12), or (First + Last) ÷ 2!'
          }
        ],
        solved_examples: [
          {
            question: 'A invests ₹4,000 for 12 months and B invests ₹6,000 for 8 months. Find their profit ratio.',
            steps: ['Profit Ratio = (A Invest × Time) : (B Invest × Time).', '= (4000 × 12) : (6000 × 8).', '= 48,000 : 48,000 = 1 : 1.'],
            answer: '1 : 1 (Equal profit)'
          }
        ],
        formulas: [
          { title: 'Average Formula', formula: 'Sum = Average × Count', note: 'Always find Total Sum first when a new person joins/leaves' },
          { title: 'Proportion Rule', formula: 'a : b :: c : d  =>  a × d = b × c', note: 'Product of extremes = Product of means' }
        ],
        summary_points: [
          'Always convert both numbers to the same unit (e.g., both in paise or both in metres) before taking a ratio.',
          'Age difference between two people NEVER changes over time.'
        ],
        revision_notes: [
          'Combined ratio A:B and B:C -> make B equal in both.',
          'Average speed for equal distances at x and y = 2xy / (x + y).'
        ]
      },
      {
        chapter_number: 6,
        title: 'Profit, Loss & Discount',
        subtitle: 'Shopkeeper maths: Cost Price, Selling Price, Marked Price, Profit %, and Discount %',
        estimated_minutes: 30,
        overview: 'Every student understands buying and selling. We use everyday shopkeeper examples so Profit, Loss, and Discount formulas stick naturally.',
        sections: [
          {
            id: 'm-6-1',
            heading: '6.1 CP, SP, and MP in Daily Life',
            body: '• Cost Price (CP): Price paid by shopkeeper to buy the item.\n• Marked Price (MP): Price tag printed on the box.\n• Discount: Reduction given on MP (always calculated on MP!).\n• Selling Price (SP): Final price paid by customer.\n\nIf SP > CP -> Profit = SP - CP.\nIf CP > SP -> Loss = CP - SP.',
            important_fact: 'Profit % and Loss % are ALWAYS calculated on Cost Price (CP) unless the question specifically mentions SP. Discount % is ALWAYS calculated on Marked Price (MP).'
          }
        ],
        solved_examples: [
          {
            question: 'A bag is bought for ₹400 and sold for ₹460. Find Profit %.',
            steps: ['Profit = SP - CP = 460 - 400 = ₹60.', 'Profit % = (Profit / CP) × 100 = (60 / 400) × 100 = 15%.'],
            answer: '15% Profit'
          }
        ],
        formulas: [
          { title: 'Selling Price from Profit %', formula: 'SP = CP × (100 + Profit%) / 100', note: 'For Loss %, use (100 - Loss%)' },
          { title: 'Single Equivalent Discount', formula: 'd1 + d2 - (d1 × d2)/100', note: 'For two successive discounts d1% and d2%' }
        ],
        summary_points: [
          'When two items are sold at the SAME SP, one at x% gain and one at x% loss, there is ALWAYS an overall loss of (x² / 100)%.',
          'Always link CP -> SP -> MP clearly.'
        ],
        revision_notes: [
          'CP = 100% (base). 20% profit means SP = 120% of CP.',
          '20% discount means SP = 80% of MP.'
        ]
      },
      {
        chapter_number: 7,
        title: 'Simple Interest & Compound Interest',
        subtitle: 'Bank interest explained: flat SI vs interest-on-interest CI',
        estimated_minutes: 30,
        overview: 'Learn how bank deposits and loans calculate Simple Interest and Compound Interest without memorizing messy formulas.',
        sections: [
          {
            id: 'm-7-1',
            heading: '7.1 Simple Interest vs Compound Interest',
            body: 'Suppose you deposit ₹1,000 at 10% per year:\n• In Simple Interest (SI): You get ₹100 every year (Year 1 = ₹100, Year 2 = ₹100, Total = ₹200).\n• In Compound Interest (CI): Year 1 interest is ₹100 (total becomes ₹1,100). In Year 2, you earn 10% on ₹1,100 = ₹110! Total CI = ₹210.\n\nNotice the extra ₹10 in Year 2? That is 10% interest on Year 1’s ₹100 interest!',
            important_fact: 'For 1 year (compounded annually), Simple Interest and Compound Interest are ALWAYS EQUAL!'
          }
        ],
        solved_examples: [
          {
            question: 'Find Simple Interest on ₹5,000 at 8% per annum for 3 years.',
            steps: ['SI = (P × R × T) / 100', '= (5000 × 8 × 3) / 100', '= 50 × 24 = ₹1,200.'],
            answer: '₹1,200 (Total Amount = ₹6,200)'
          }
        ],
        formulas: [
          { title: 'Simple Interest', formula: 'SI = (P × R × T) / 100', note: 'Amount = Principal + SI' },
          { title: 'CI - SI Difference (2 Years)', formula: 'Difference = P × (R / 100)²', note: 'Super-fast exam shortcut!' }
        ],
        summary_points: [
          'If compounded half-yearly: halve the rate (R/2) and double the time (2T).',
          'Use successive % formula for 2-year CI: R + R + R²/100.'
        ],
        revision_notes: [
          '10% CI for 2 years = 21% total interest; for 3 years = 33.1%.',
          'Always convert months into years by dividing by 12 (e.g., 6 months = 1/2 year).'
        ]
      },
      {
        chapter_number: 8,
        title: 'Time & Work, Speed-Distance, Trains & Mensuration',
        subtitle: 'LCM work-unit trick, km/h to m/s conversion, trains, boats, and area/volume formulas',
        estimated_minutes: 35,
        overview: 'These four high-yield chapters are guaranteed in AP Constable Prelims. Using the LCM Work-Unit trick and 5/18 conversion makes them super fast.',
        sections: [
          {
            id: 'm-8-1',
            heading: '8.1 Time & Work: The Chocolate/Work-Unit LCM Trick',
            body: 'If A finishes work in 10 days and B in 15 days:\n• Take Total Work = LCM(10, 15) = 30 units (think: 30 bricks to carry).\n• A’s 1-day speed = 30 ÷ 10 = 3 units/day.\n• B’s 1-day speed = 30 ÷ 15 = 2 units/day.\n• Together = 3 + 2 = 5 units/day.\n• Days needed = 30 ÷ 5 = 6 days!'
          },
          {
            id: 'm-8-2',
            heading: '8.2 Time, Speed, Distance, Trains & Boats',
            body: '• Distance = Speed × Time.\n• Convert km/h to m/s -> multiply by 5/18.\n• Convert m/s to km/h -> multiply by 18/5.\n• Train crossing a pole/man: Distance = Train Length.\n• Train crossing a platform/bridge: Distance = Train Length + Platform Length.\n• Boats: Downstream speed = u + v; Upstream speed = u - v.',
            diagram: { type: 'geometry_shapes' }
          }
        ],
        solved_examples: [
          {
            question: 'A 150 m long train runs at 54 km/h. How long will it take to cross a pole?',
            steps: ['Convert speed to m/s: 54 × (5/18) = 15 m/s.', 'Time = Distance / Speed = 150 / 15 = 10 seconds.'],
            answer: '10 seconds'
          }
        ],
        formulas: [
          { title: 'Speed Conversion', formula: '1 km/h = 5/18 m/s  |  1 m/s = 18/5 km/h', note: '36 km/h = 10 m/s; 72 km/h = 20 m/s' },
          { title: 'Mensuration Key Areas', formula: 'Rectangle = l×b | Square = a² | Triangle = ½×b×h | Circle = πr²', note: 'Circle Circumference = 2πr' }
        ],
        summary_points: [
          'More workers -> fewer days (inverse proportion): M1 × D1 × H1 = M2 × D2 × H2.',
          'Opposite direction trains -> ADD speeds; Same direction trains -> SUBTRACT speeds.'
        ],
        revision_notes: [
          'Cylinder Volume = πr²h | Cone Volume = ⅓πr²h | Sphere Volume = ⁴⁄₃πr³.',
          'Always check units (metres vs km, seconds vs hours) before calculating.'
        ]
      }
    ]
  },
  {
    slug: 'complete-reasoning-book',
    title: 'Complete Reasoning and Mental Ability Book',
    title_te: 'సంపూర్ణ రీజనింగ్ & మెంటల్ ఎబిలిటీ పుస్తకం',
    subtitle: 'Visual Patterns, Coding-Decoding, Blood Relations, Directions, Syllogisms & Seating',
    subject: 'Mental Ability and Reasoning',
    category: 'Reasoning & Logic',
    description: 'Step-by-step visual reasoning guide with diagrams, compass grids, family trees, Venn circles, and speed tricks tailored for AP Constable 2027 Prelims.',
    cover_theme: 'purple',
    display_order: 3,
    chapters: [
      {
        chapter_number: 1,
        title: 'Number & Letter Series Mastery',
        subtitle: 'Spot arithmetic, square, cube, alternate, and alphabet position patterns in seconds',
        estimated_minutes: 25,
        overview: 'Number and letter series are the easiest 5–7 marks in Reasoning once you follow a systematic 4-step pattern check.',
        sections: [
          {
            id: 'r-1-1',
            heading: '1.1 The 4-Step Number Series Check',
            body: 'Whenever you see a number series:\n1. Check Difference: Subtract adjacent terms (e.g., +4, +6, +8...).\n2. Check Multiplication/Division: If numbers jump very fast (2, 6, 18, 54 -> ×3).\n3. Check Squares/Cubes ± something: 0, 3, 8, 15, 24 -> (1²-1, 2²-1, 3²-1, 4²-1, 5²-1).\n4. Check Alternate Series: Look at 1st, 3rd, 5th terms separately.',
            diagram: { type: 'series_steps', numbers: [2, 6, 12, 20, 30, '?'], diffs: ['+4', '+6', '+8', '+10', '+12'] }
          },
          {
            id: 'r-1-2',
            heading: '1.2 EJOTY Alphabet Memory Trick',
            body: 'Memorize letter positions 1 to 26 using **E-J-O-T-Y**:\n• E = 5, J = 10, O = 15, T = 20, Y = 25.\nOpposite letter pairs sum to 27: A(1)+Z(26)=27, B(2)+Y(25)=27, C+X, D+W, E+V, F+U, G+T, H+S, I+R, J+Q, K+P, L+O, M+N.'
          }
        ],
        solved_examples: [
          {
            question: 'Find the missing number: 3, 7, 15, 31, 63, ?',
            steps: ['Check pattern: 3×2 + 1 = 7', '7×2 + 1 = 15', '15×2 + 1 = 31', '31×2 + 1 = 63', 'Next = 63×2 + 1 = 127.'],
            answer: '127'
          }
        ],
        formulas: [
          { title: 'EJOTY Rule', formula: 'E=5, J=10, O=15, T=20, Y=25', note: 'Opposite letter = 27 - Letter Position' }
        ],
        summary_points: [
          'Slow growth -> Difference series; Rapid growth -> Multiplication or Squares/Cubes.',
          'Always write A=1..Z=26 on your rough sheet at the start of the exam.'
        ],
        revision_notes: [
          'Prime number series: 2, 3, 5, 7, 11, 13, 17, 19, 23...',
          'Fibonacci series: Each term = sum of previous two (1, 1, 2, 3, 5, 8, 13...).'
        ]
      },
      {
        chapter_number: 2,
        title: 'Coding-Decoding & Analogies',
        subtitle: 'Forward shift, backward shift, opposite pairs, and word/number analogies',
        estimated_minutes: 25,
        overview: 'Learn how secret codes work using letter shifts, reversals, and direct substitution.',
        sections: [
          {
            id: 'r-2-1',
            heading: '2.1 Five Common Coding Patterns',
            body: '1. Forward/Backward Shift: CAT -> DBU (+1 on each letter).\n2. Cross Coding: First half swapped or reversed.\n3. Opposite Letters: A<->Z, B<->Y (Sum = 27).\n4. Number Coding: Sum of letter positions (e.g., CAT = 3+1+20 = 24).\n5. Sentence Substitution: Compare two sentences to cancel common words.'
          }
        ],
        solved_examples: [
          {
            question: 'If POLICE is coded as QPMJDF, how is ARMED coded?',
            steps: ['P->Q (+1), O->P (+1), L->M (+1), I->J (+1), C->D (+1), E->F (+1).', 'Apply +1 to ARMED: A->B, R->S, M->N, E->F, D->E.'],
            answer: 'BSNFE'
          }
        ],
        formulas: [
          { title: 'Analogy Check', formula: 'Identify exact relation in Pair 1, apply identically to Pair 2', note: 'Types: Capital-State, Instrument-Measurement, Study-Topic' }
        ],
        summary_points: [
          'Write the given word directly above the coded word to see shifts visually.',
          'Check for +1/-1, alternating +1/-1, and reverse order first.'
        ],
        revision_notes: [
          'Analogy example: Thermometer : Temperature :: Barometer : Pressure.',
          'Odd-one-out tests which 3 share a rule and 1 breaks it.'
        ]
      },
      {
        chapter_number: 3,
        title: 'Blood Relations & Family Trees',
        subtitle: 'Draw simple + / - gender and generation trees to solve any relationship puzzle',
        estimated_minutes: 25,
        overview: 'Never solve blood relations in your head! Draw a 10-second family diagram using squares/plus for males and circles/minus for females.',
        sections: [
          {
            id: 'r-3-1',
            heading: '3.1 Visual Family Tree Method',
            body: 'Follow these 4 drawing rules:\n• Male = (+), Female = (-).\n• Husband-Wife = double arrow (⇔).\n• Brothers/Sisters = single horizontal line (—).\n• Parent above Child = vertical line (|).\n\nFor "Pointing to a photograph" questions: Break the sentence from "MY" backwards!',
            diagram: { type: 'family_tree' }
          }
        ],
        solved_examples: [
          {
            question: 'Pointing to a boy, Ramesh says, "He is the only son of my grandfather’s only son." How is the boy related to Ramesh?',
            steps: ['Start from "my": Ramesh’s grandfather’s only son = Ramesh’s father.', 'Only son of Ramesh’s father = Ramesh himself!'],
            answer: 'Ramesh himself (or Son if speaking about his own child — read "only son" carefully!)'
          }
        ],
        formulas: [
          { title: 'Generation Levels', formula: 'Grandparents (+2) | Parents (+1) | Self/Siblings (0) | Children (-1)', note: 'Never guess gender from a name unless stated!' }
        ],
        summary_points: [
          'Never assume gender from a person’s name like "Kiran" or "Asha" in reasoning.',
          'Always draw the tree vertically by generation.'
        ],
        revision_notes: [
          'Paternal = Father’s side | Maternal = Mother’s side.',
          'Brother-in-law = Sister’s husband OR Spouse’s brother.'
        ]
      },
      {
        chapter_number: 4,
        title: 'Direction Sense & Distance',
        subtitle: 'Compass grid, 90° turns, shadow puzzles, and Pythagoras shortest distance',
        estimated_minutes: 25,
        overview: 'Direction sense questions give 100% accuracy when you trace North-South-East-West on paper and remember the 3-4-5 right triangle.',
        sections: [
          {
            id: 'r-4-1',
            heading: '4.1 Compass & Shadow Rules',
            body: '• Top = North, Bottom = South, Right = East, Left = West.\n• Right turn = Clockwise 90°; Left turn = Anti-clockwise 90°.\n• Sunrise (Morning): Sun is in East, so every shadow falls towards WEST.\n• Sunset (Evening): Sun is in West, so every shadow falls towards EAST.',
            diagram: { type: 'compass_rose' }
          }
        ],
        solved_examples: [
          {
            question: 'A constable walks 3 km North, then turns right and walks 4 km. How far is he from the starting point?',
            steps: ['North 3 km, then East 4 km forms a right-angled triangle.', 'Shortest distance = √(3² + 4²) = √(9 + 16) = √25 = 5 km.'],
            answer: '5 km (Direction: North-East from start)'
          }
        ],
        formulas: [
          { title: 'Pythagoras Triplets', formula: '(3, 4, 5) | (5, 12, 13) | (6, 8, 10) | (8, 15, 17)', note: 'Memorize these 4 triplets for instant distance answers' }
        ],
        summary_points: [
          'One Right turn + one Left turn cancel each other out.',
          'Four right turns bring you back to the same facing direction.'
        ],
        revision_notes: [
          'Always check whether the question asks "which direction is he FACING now" vs "which direction is he FROM starting point".'
        ]
      },
      {
        chapter_number: 5,
        title: 'Syllogism & Venn Diagrams',
        subtitle: 'All, Some, No, and Some Not statements solved with simple overlapping circles',
        estimated_minutes: 25,
        overview: 'In Syllogism, never use real-world truth — follow ONLY the given statements using Venn circles.',
        sections: [
          {
            id: 'r-5-1',
            heading: '5.1 Four Basic Venn Diagrams',
            body: '• "All A are B": Circle A completely inside Circle B.\n• "Some A are B": Circle A overlaps Circle B.\n• "No A is B": Circle A and B are completely separated with a cross.\n• A conclusion is DEFINITELY TRUE only if it holds in ALL valid diagrams.',
            diagram: { type: 'venn_syllogism' }
          }
        ],
        solved_examples: [
          {
            question: 'Statements: All pens are books. Some books are tables. Conclusions: (I) Some pens are tables. (II) Some books are pens.',
            steps: ['Pens inside Books; Tables overlap Books (need not touch Pens).', 'Conclusion I (Some pens are tables) is NOT certain -> False.', 'Conclusion II (Some books are pens) is definitely true because Pens are inside Books!'],
            answer: 'Only Conclusion II follows'
          }
        ],
        formulas: [
          { title: 'Either-Or Pair Check', formula: 'Same subject & predicate + Complementary pair (Some + No / All + Some not) + Both individually uncertain', note: 'Gives "Either I or II follows"' }
        ],
        summary_points: [
          'Positive statements cannot produce a definite negative conclusion.',
          'If "All A are B", then "Some B are A" is ALWAYS true.'
        ],
        revision_notes: [
          'Possibility cases ("can be") are true whenever no statement blocks them.'
        ]
      },
      {
        chapter_number: 6,
        title: 'Clocks, Calendars & Seating Arrangement',
        subtitle: 'Angle between hands, odd-day calendar rule, and linear/circular seating',
        estimated_minutes: 30,
        overview: 'Master the exact angle formula for clocks, odd-days counting for calendars, and left/right conventions for seating arrangements.',
        sections: [
          {
            id: 'r-6-1',
            heading: '6.1 Clock Angle & Calendar Odd Days',
            body: '• Clock Angle Formula: |30H - (11/2)M|, where H = Hour and M = Minutes.\n• Ordinary year = 365 days = 52 weeks + 1 odd day.\n• Leap year = 366 days = 52 weeks + 2 odd days.\n• Leap year check: Divisible by 4 (and for century years like 1900, 2000, divisible by 400! So 2000 is leap, 1900 is NOT).',
            diagram: { type: 'clock_face', hour: 3, minute: 30 }
          },
          {
            id: 'r-6-2',
            heading: '6.2 Circular Seating Rule',
            body: 'When people sit facing the CENTRE of a circle:\n• Left = Clockwise.\n• Right = Anti-clockwise.\nAlways place the person with the most clues (or fixed "immediate left/right") first!'
          }
        ],
        solved_examples: [
          {
            question: 'Find the angle between the hour and minute hands at 3:30.',
            steps: ['Angle = |30(3) - (11/2)(30)|', '= |90 - 165| = 75 degrees.'],
            answer: '75°'
          }
        ],
        formulas: [
          { title: 'Clock Hand Angle', formula: 'θ = |30H - 5.5M|', note: 'If θ > 180°, reflex angle is 360° - θ' },
          { title: 'Linear Rank Formula', formula: 'Total = Left Rank + Right Rank - 1', note: 'Works for rows and queues' }
        ],
        summary_points: [
          '100 years = 5 odd days; 200 = 3; 300 = 1; 400 = 0 odd days.',
          'In 12 hours, clock hands coincide 11 times (not 12).'
        ],
        revision_notes: [
          'Day codes: 0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday.'
        ]
      }
    ]
  },
  {
    slug: 'complete-general-science-book',
    title: 'Complete General Science Book',
    title_te: 'సంపూర్ణ సామాన్య శాస్త్రం (ఫిజిక్స్, కెమిస్ట్రీ, బయాలజీ) పుస్తకం',
    subtitle: 'Everyday Physics, Chemistry, Human Biology, Diseases, Space & Defence Tech',
    subject: 'General Science',
    category: 'Science & Tech',
    description: 'Easy everyday explanations of Physics, Chemistry, Biology, Vitamins, Diseases, Scientific Instruments, and ISRO space missions for AP Constable Prelims.',
    cover_theme: 'emerald',
    display_order: 4,
    chapters: [
      {
        chapter_number: 1,
        title: 'Physics: Units, Motion, Light & Mirrors',
        subtitle: 'SI units, Newton’s laws with daily examples, concave/convex mirrors, and eye defects',
        estimated_minutes: 30,
        overview: 'General Science in AP Constable tests practical everyday physics: why passengers lean forward when a bus brakes, which mirror is in bike headlights, and SI units.',
        sections: [
          {
            id: 'gs-1-1',
            heading: '1.1 SI Units & Newton’s Three Laws',
            body: '• Force = Newton (N) | Work/Energy = Joule (J) | Power = Watt (W) | Pressure = Pascal (Pa) | Electric Current = Ampere (A) | Resistance = Ohm (Ω).\n• Newton’s 1st Law (Inertia): A passenger falls forward when a moving bus stops suddenly.\n• Newton’s 2nd Law: F = m × a.\n• Newton’s 3rd Law: Every action has an equal and opposite reaction (rocket launch, swimming).'
          },
          {
            id: 'gs-1-2',
            heading: '1.2 Mirrors, Lenses & Eye Defects',
            table: {
              headers: ['Optical Device / Defect', 'Use / Correction', 'Why / Key Fact'],
              rows: [
                ['Concave Mirror', 'Car headlights, Torch, Dentist mirror, Shaving mirror', 'Produces magnified image or parallel beam'],
                ['Convex Mirror', 'Vehicle rear-view side mirror', 'Wide field of view, erect small image'],
                ['Myopia (Short-sightedness)', 'Corrected by Concave Lens', 'Cannot see far objects clearly'],
                ['Hypermetropia (Long-sightedness)', 'Corrected by Convex Lens', 'Cannot see near objects clearly'],
                ['Total Internal Reflection', 'Optical fibres, Sparkling diamond, Mirage', 'Light reflects completely inside denser medium']
              ]
            }
          }
        ],
        solved_examples: [
          {
            question: 'Why does the sky appear blue during the day?',
            steps: ['Sunlight has 7 colours (VIBGYOR).', 'Blue/violet light has shorter wavelength and scatters most by air molecules (Rayleigh scattering).'],
            answer: 'Scattering of light'
          }
        ],
        formulas: [
          { title: 'Ohm’s Law', formula: 'V = I × R', note: 'Voltage = Current × Resistance' },
          { title: 'Speed of Light vs Sound', formula: 'Light = 3×10⁸ m/s | Sound in air ≈ 343 m/s', note: 'Lightning is seen before thunder is heard!' }
        ],
        summary_points: [
          'Sound needs a medium (cannot travel in vacuum); Light travels fastest in vacuum.',
          '1 Horsepower (HP) = 746 Watts.'
        ],
        revision_notes: [
          'Least distance of distinct vision for healthy human eye = 25 cm.',
          'Fuse wire has low melting point and high resistance (Tin + Lead alloy).'
        ]
      },
      {
        chapter_number: 2,
        title: 'Physics: Heat, Sound, Electricity & Instruments',
        subtitle: 'Thermometers, ultrasonic waves, household electricity, and measuring devices',
        estimated_minutes: 25,
        overview: 'Everyday devices like pressure cookers, electric fuses, refrigerators, and scientific instruments explained simply.',
        sections: [
          {
            id: 'gs-2-1',
            heading: '2.1 Heat, Pressure & Sound Facts',
            body: '• Water has maximum density at 4°C.\n• Normal human body temperature = 37°C = 98.6°F.\n• At -40°, Celsius and Fahrenheit scales show the exact same reading.\n• Audible sound range for humans: 20 Hz to 20,000 Hz. Above 20,000 Hz = Ultrasonic (used by bats and SONAR).'
          },
          {
            id: 'gs-2-2',
            heading: '2.2 Important Scientific Instruments',
            table: {
              headers: ['Instrument', 'Measures', 'Memory Trick'],
              rows: [
                ['Barometer', 'Atmospheric pressure', 'Bar = pressure unit'],
                ['Hygrometer', 'Humidity in air', 'Hygro = moisture'],
                ['Lactometer', 'Purity of milk', 'Lacto = milk'],
                ['Sphygmomanometer', 'Blood pressure', '120/80 mmHg normal'],
                ['Anemometer', 'Wind speed', 'Anemo = wind'],
                ['Seismograph', 'Earthquake waves', 'Seismo = quake']
              ]
            }
          }
        ],
        solved_examples: [
          {
            question: 'Why does food cook faster in a pressure cooker?',
            steps: ['Trapped steam increases pressure inside the cooker.', 'Higher pressure raises the boiling point of water above 100°C.'],
            answer: 'Boiling point of water increases with pressure'
          }
        ],
        formulas: [
          { title: 'Celsius-Fahrenheit Conversion', formula: 'C / 5 = (F - 32) / 9', note: 'Kelvin = °C + 273.15' }
        ],
        summary_points: [
          'Household wiring is connected in Parallel so each appliance gets full 220V and independent switch.',
          'Tungsten is used in bulb filaments due to its very high melting point.'
        ],
        revision_notes: [
          'Decibel (dB) measures sound loudness; Hertz (Hz) measures frequency.'
        ]
      },
      {
        chapter_number: 3,
        title: 'Chemistry: Acids, Bases, Metals & Everyday Compounds',
        subtitle: 'pH scale, common chemical names, alloys, and non-metals in daily life',
        estimated_minutes: 30,
        overview: 'Chemistry questions in Constable exams focus on everyday substances: baking soda, vinegar, bleaching powder, alloys like brass/bronze, and pH values.',
        sections: [
          {
            id: 'gs-3-1',
            heading: '3.1 pH Scale & Everyday Acids',
            body: 'pH runs from 0 to 14:\n• pH < 7 = Acidic (turns BLUE litmus RED). Lemon (Citric acid), Vinegar (Acetic acid), Curd (Lactic acid), Ant sting (Formic acid).\n• pH = 7 = Neutral (Pure water).\n• pH > 7 = Basic/Alkaline (turns RED litmus BLUE). Baking soda, Soap.\n• Human blood pH is slightly alkaline: ~7.4.'
          },
          {
            id: 'gs-3-2',
            heading: '3.2 Common Chemicals & Alloys Table',
            table: {
              headers: ['Common Name', 'Chemical Name / Composition', 'Daily Use'],
              rows: [
                ['Baking Soda', 'Sodium Bicarbonate (NaHCO3)', 'Cooking, antacid, fire extinguisher'],
                ['Washing Soda', 'Sodium Carbonate (Na2CO3·10H2O)', 'Laundry, softening hard water'],
                ['Bleaching Powder', 'Calcium Oxychloride (CaOCl2)', 'Disinfecting drinking water'],
                ['Plaster of Paris', 'CaSO4·½H2O', 'Setting fractured bones, statues'],
                ['Brass', 'Copper + Zinc', 'Utensils, musical instruments'],
                ['Bronze', 'Copper + Tin', 'Medals, statues']
              ]
            }
          }
        ],
        solved_examples: [
          {
            question: 'Which metal is liquid at room temperature, and which non-metal is liquid?',
            steps: ['Metal liquid at room temperature: Mercury (Hg).', 'Non-metal liquid at room temperature: Bromine (Br).'],
            answer: 'Mercury (metal) and Bromine (non-metal)'
          }
        ],
        formulas: [
          { title: 'Galvanisation', formula: 'Coating Iron with Zinc', note: 'Prevents rusting of iron' },
          { title: 'LPG Main Gases', formula: 'Butane + Propane', note: 'Ethyl Mercaptan added for smell detection' }
        ],
        summary_points: [
          'Diamond (hardest natural substance) and Graphite (good conductor of electricity) are allotropes of Carbon.',
          'Dry ice is solid Carbon Dioxide (CO2).'
        ],
        revision_notes: [
          'Laughing gas = Nitrous Oxide (N2O).',
          'Stainless steel = Iron + Chromium + Nickel + Carbon.'
        ]
      },
      {
        chapter_number: 4,
        title: 'Biology: Cell, Blood, Heart & Human Systems',
        subtitle: 'Blood groups, universal donor/recipient, heart chambers, and digestive organs',
        estimated_minutes: 30,
        overview: 'Learn human body biology through simple comparisons: mitochondria as the powerhouse, RBCs as oxygen delivery vans, and WBCs as body police!',
        sections: [
          {
            id: 'gs-4-1',
            heading: '4.1 Cell Organelles & Blood Facts',
            body: '• Cell discovered by Robert Hooke (1665); Nucleus by Robert Brown.\n• Mitochondria = Powerhouse of cell (makes ATP).\n• Lysosome = Suicidal bag.\n• Ribosome = Protein factory.\n\nBlood components:\n• RBC (Erythrocytes): Carry oxygen via Haemoglobin (Iron); lifespan ~120 days; no nucleus in mammals.\n• WBC (Leukocytes): Body’s Police Force — fight infections.\n• Platelets (Thrombocytes): Help in blood clotting.'
          },
          {
            id: 'gs-4-2',
            heading: '4.2 Blood Groups & Human Organ Quick Facts',
            body: '• ABO blood groups discovered by Karl Landsteiner.\n• Universal Donor = O negative (O-).\n• Universal Recipient = AB positive (AB+).\n• Human heart has 4 chambers; normal heartbeat = 72/min.\n• Largest gland = Liver (produces bile); Master endocrine gland = Pituitary.\n• Insulin (produced by Pancreas beta cells) controls blood sugar.'
          }
        ],
        solved_examples: [
          {
            question: 'Which organ purifies blood by filtering nitrogenous wastes into urine?',
            steps: ['The functional unit of this organ is the Nephron.', 'Kidneys filter blood and remove urea.'],
            answer: 'Kidney (Functional unit: Nephron)'
          }
        ],
        formulas: [
          { title: 'Photosynthesis Equation', formula: '6CO2 + 6H2O --(Sunlight/Chlorophyll)--> C6H12O6 + 6O2', note: 'Magnesium (Mg) is central atom in Chlorophyll' }
        ],
        summary_points: [
          'Xylem transports Water (remember X = Jal/Water upward); Phloem transports Food.',
          'Total human bones = 206; Largest bone = Femur (thigh); Smallest = Stapes (ear).'
        ],
        revision_notes: [
          'Normal Blood Pressure = 120 / 80 mmHg.',
          'Deficiency of Insulin causes Diabetes Mellitus.'
        ]
      },
      {
        chapter_number: 5,
        title: 'Vitamins, Deficiency Diseases & Pathogens',
        subtitle: 'Complete Vitamin A-B-C-D-E-K table and Bacteria vs Virus vs Protozoa diseases',
        estimated_minutes: 25,
        overview: 'Vitamin deficiency diseases and infectious microbes are among the most frequently asked Biology questions.',
        sections: [
          {
            id: 'gs-5-1',
            heading: '5.1 Complete Vitamin Master Table',
            table: {
              headers: ['Vitamin', 'Chemical Name', 'Deficiency Disease', 'Solubility'],
              rows: [
                ['Vitamin A', 'Retinol', 'Night Blindness (Nyctalopia)', 'Fat soluble'],
                ['Vitamin B1', 'Thiamine', 'Beriberi', 'Water soluble'],
                ['Vitamin B12', 'Cyanocobalamin', 'Pernicious Anaemia (contains Cobalt)', 'Water soluble'],
                ['Vitamin C', 'Ascorbic Acid', 'Scurvy (bleeding gums)', 'Water soluble'],
                ['Vitamin D', 'Calciferol', 'Rickets (children) / Osteomalacia', 'Fat soluble'],
                ['Vitamin E', 'Tocopherol', 'Sterility / Fertility issues', 'Fat soluble'],
                ['Vitamin K', 'Phylloquinone', 'Delayed blood clotting', 'Fat soluble']
              ]
            },
            important_fact: 'Memory Trick: Water-soluble = B & C (WB-C). Fat-soluble = K, E, D, A (KEDA).'
          },
          {
            id: 'gs-5-2',
            heading: '5.2 Common Diseases by Pathogen',
            body: '• Bacteria: Tuberculosis (TB, BCG vaccine), Cholera, Typhoid (Widal test), Tetanus, Leprosy.\n• Virus: Polio, Rabies, Dengue, AIDS (HIV, ELISA test), Hepatitis, Influenza.\n• Protozoa: Malaria (Plasmodium, female Anopheles mosquito; medicine Quinine), Kala-azar.'
          }
        ],
        solved_examples: [
          {
            question: 'Which vitamin is mainly synthesized in human skin upon exposure to sunlight?',
            steps: ['Sunlight converts cholesterol precursor in skin.', 'This produces Vitamin D (Calciferol).'],
            answer: 'Vitamin D'
          }
        ],
        formulas: [
          { title: 'Water-Soluble Vitamins', formula: 'Vitamin B complex and Vitamin C', note: 'Must be taken daily in diet as excess passes in urine' }
        ],
        summary_points: [
          'Penicillin (first antibiotic) was discovered by Alexander Fleming.',
          'Smallpox vaccine was developed by Edward Jenner.'
        ],
        revision_notes: [
          'Goitre = Iodine deficiency | Anaemia = Iron / B12 deficiency.'
        ]
      },
      {
        chapter_number: 6,
        title: 'Space (ISRO), Environment & Defence Technology',
        subtitle: 'Sriharikota (AP), Chandrayaan, Aditya-L1, NavIC, Ozone layer, and DRDO missiles',
        estimated_minutes: 25,
        overview: 'Because India’s main spaceport SDSC-SHAR is located right in Sriharikota (Tirupati district, Andhra Pradesh), ISRO and space questions carry special importance.',
        sections: [
          {
            id: 'gs-6-1',
            heading: '6.1 ISRO Landmarks & Spaceport in AP',
            body: '• ISRO founded: 15 August 1969 (HQ: Bengaluru; Father of Indian Space Programme: Dr. Vikram Sarabhai).\n• Satish Dhawan Space Centre (SDSC-SHAR) is in Sriharikota, Tirupati district, Andhra Pradesh.\n• Chandrayaan-3 (2023): India became 1st nation to land near Moon’s South Pole (Shiv Shakti Point).\n• Aditya-L1: India’s first solar mission at Lagrange Point L1.\n• NavIC: India’s regional satellite navigation system (NVS-03 operationalised Dec 2026).'
          },
          {
            id: 'gs-6-2',
            heading: '6.2 Environment & Atmospheric Layers',
            body: 'Layers from ground up: Troposphere (weather happens here) -> Stratosphere (Ozone layer O3 protects from UV rays; Montreal Protocol 1987) -> Mesosphere -> Thermosphere/Ionosphere (radio waves) -> Exosphere.\nGreenhouse gases: CO2, Methane (CH4), Nitrous oxide, Water vapour.'
          }
        ],
        solved_examples: [
          {
            question: 'In which atmospheric layer is the protective Ozone layer located?',
            steps: ['Weather occurs in Troposphere.', 'Just above it lies Stratosphere, where O3 absorbs harmful UV-B radiation.'],
            answer: 'Stratosphere'
          }
        ],
        formulas: [
          { title: 'DRDO IGMDP Missiles (PATNA)', formula: 'Prithvi, Agni, Trishul, Nag, Akash', note: 'Initiated under Dr. A.P.J. Abdul Kalam' }
        ],
        summary_points: [
          'World Environment Day: 5 June | Ozone Day: 16 September.',
          'BrahMos is a supersonic cruise missile developed jointly by India and Russia.'
        ],
        revision_notes: [
          'Bhopal Gas Tragedy (1984): Methyl Isocyanate (MIC).',
          'Minamata disease: Mercury pollution | Itai-Itai: Cadmium pollution.'
        ]
      }
    ]
  },
  {
    slug: 'complete-indian-history-book',
    title: 'Complete Indian History Book',
    title_te: 'సంపూర్ణ భారతదేశ చరిత్ర పుస్తకం',
    subtitle: 'Story-Driven Timelines: Indus Valley to 1947 Independence',
    subject: 'Indian History',
    category: 'General Studies',
    description: 'Learn Indian History through clear stories and chronological timelines covering Ancient, Medieval, and Modern Freedom Struggle.',
    cover_theme: 'amber',
    display_order: 5,
    chapters: [
      {
        chapter_number: 1,
        title: 'Indus Valley & Vedic Civilization',
        subtitle: 'Planned cities (Harappa, Mohenjo-daro, Lothal) and Rigvedic to Later Vedic society',
        estimated_minutes: 25,
        overview: 'History becomes effortless when learned as a timeline story. We begin 4,500 years ago with India’s first urban cities.',
        sections: [
          {
            id: 'ih-1-1',
            heading: '1.1 Indus Valley Civilization (c. 2500–1750 BCE)',
            body: 'Discovered in 1921 at Harappa (by Daya Ram Sahni) and 1922 at Mohenjo-daro (by R.D. Banerji). Known for grid-pattern roads, baked bricks, and underground drainage.\n• Mohenjo-daro: Great Bath, Great Granary, Bronze Dancing Girl.\n• Lothal (Gujarat): Dockyard (world’s earliest tidal dock).\n• Kalibangan (Rajasthan): Ploughed fields & fire altars.\n• Dholavira (Gujarat): 3-part city, advanced water conservation (UNESCO site).',
            important_fact: 'Indus people knew Copper and Bronze, but did NOT know Iron! Horse was also largely absent.'
          },
          {
            id: 'ih-1-2',
            heading: '1.2 Vedic Age (1500–600 BCE)',
            body: 'Four Vedas:\n• Rigveda (oldest; 1028 hymns; Gayatri Mantra in Mandala 3)\n• Samaveda (music & chants)\n• Yajurveda (sacrificial rituals)\n• Atharvaveda (medicine, charms).\nUpanishads ("sitting near") gave "Satyameva Jayate" (from Mundaka Upanishad).'
          }
        ],
        solved_examples: [
          {
            question: 'Which Indus Valley site is famous for its ancient dockyard?',
            steps: ['Recall Gujarat coastal site on Bhogava river.', 'Lothal had a brick-lined tidal dockyard for maritime trade.'],
            answer: 'Lothal'
          }
        ],
        formulas: [],
        summary_points: [
          'Indus script was pictographic and written boustrophedon (right to left, then left to right); still undeciphered.',
          'Sabha and Samiti were the two democratic assemblies in Rigvedic age.'
        ],
        revision_notes: [
          'Satyameva Jayate -> Mundaka Upanishad.',
          'Harappa is on river Ravi; Mohenjo-daro is on river Indus.'
        ]
      },
      {
        chapter_number: 2,
        title: 'Buddhism, Jainism & Mauryan Empire',
        subtitle: 'Buddha’s life & councils, Mahavira’s teachings, Chandragupta Maurya & Ashoka',
        estimated_minutes: 30,
        overview: 'Around 6th century BCE, two great reform movements arose alongside India’s first subcontinental empire under the Mauryas.',
        sections: [
          {
            id: 'ih-2-1',
            heading: '2.1 Buddhism & Jainism Essentials',
            table: {
              headers: ['Feature', 'Buddhism', 'Jainism'],
              rows: [
                ['Founder / Key Figure', 'Gautama Buddha (Siddhartha, Lumbini 563 BCE)', 'Vardhamana Mahavira (24th Tirthankara; 1st was Rishabhanatha)'],
                ['Enlightenment', 'Bodh Gaya (under Peepal tree)', 'Jrimbhikagrama (Sal tree)'],
                ['First Sermon / Death', 'Sarnath / Kushinagar', 'Pava (Nirvana) / Pavapuri'],
                ['Language & Texts', 'Pali (Tripitakas: Vinaya, Sutta, Abhidhamma)', 'Prakrit (Agamas)'],
                ['Core Path', 'Four Noble Truths & Eightfold Path', 'Triratna (Right Faith, Knowledge, Conduct) & Ahimsa']
              ]
            }
          },
          {
            id: 'ih-2-2',
            heading: '2.2 Mauryan Empire (322–185 BCE)',
            body: '• Founder: Chandragupta Maurya guided by Chanakya (Kautilya, author of Arthashastra); Greek ambassador Megasthenes wrote "Indica".\n• Ashoka the Great: Fought Kalinga War (261 BCE), adopted Dhamma, issued rock & pillar edicts (deciphered by James Prinsep in 1837). Sarnath Lion Capital is India’s National Emblem.'
          }
        ],
        solved_examples: [
          {
            question: 'Who deciphered Ashoka’s Brahmi edicts for the first time in 1837?',
            steps: ['Ashoka’s inscriptions were mostly in Prakrit using Brahmi script.', 'British epigraphist James Prinsep decoded them in 1837.'],
            answer: 'James Prinsep'
          }
        ],
        formulas: [],
        summary_points: [
          '4 Buddhist Councils: Rajagriha (Ajatashatru), Vaishali (Kalashoka), Pataliputra (Ashoka), Kashmir (Kanishka).',
          'Ashoka’s Rock Edict XIII describes the Kalinga War.'
        ],
        revision_notes: [
          'Stupa at Sanchi was originally built by Ashoka.',
          'Last Mauryan ruler Brihadratha was overthrown by Pushyamitra Shunga.'
        ]
      },
      {
        chapter_number: 3,
        title: 'Gupta Golden Age & Southern Kingdoms',
        subtitle: 'Samudragupta, Kalidasa, Aryabhata, Pallavas, Cholas & Chalukyas',
        estimated_minutes: 25,
        overview: 'Explore India’s Golden Age of science and literature under the Guptas, followed by powerful South Indian dynasties.',
        sections: [
          {
            id: 'ih-3-1',
            heading: '3.1 The Gupta Dynasty (c. 320–550 CE)',
            body: '• Founder: Sri Gupta; Real power: Chandragupta I (319–20 CE Gupta Era).\n• Samudragupta: Called "Napoleon of India" by V.A. Smith; Prayag Prashasti composed by Harisena.\n• Chandragupta II (Vikramaditya): Chinese pilgrim Fa-Hien visited; Navaratnas including Kalidasa (Abhijnanasakuntalam).\n• Science: Aryabhata (zero, decimal, earth rotates on axis); Nalanda University founded by Kumaragupta I.'
          },
          {
            id: 'ih-3-2',
            heading: '3.2 Harshavardhana & South Indian Kingdoms',
            body: '• Harshavardhana (capital Kanauj): Hiuen Tsang visited; Harshacharita written by Banabhatta; defeated on Narmada by Pulakeshin II (Badami Chalukya).\n• Cholas (Rajaraja I built Brihadeeswara Temple at Thanjavur; Rajendra I) were famous for village self-government (Uttaramerur inscription) and powerful navy.'
          }
        ],
        solved_examples: [
          {
            question: 'Who composed the Allahabad Pillar Inscription (Prayag Prashasti) praising Samudragupta?',
            steps: ['Court poet of Samudragupta wrote it in Sanskrit.', 'His name is Harisena.'],
            answer: 'Harisena'
          }
        ],
        formulas: [],
        summary_points: [
          'Iron Pillar at Mehrauli (Delhi) belongs to Gupta period (Chandragupta II) and remains rust-free.',
          'Pallavas built the Shore Temple & Pancha Rathas at Mahabalipuram.'
        ],
        revision_notes: [
          'Fa-Hien visited during Chandragupta II; Hiuen Tsang visited during Harshavardhana.'
        ]
      },
      {
        chapter_number: 4,
        title: 'Delhi Sultanate & Mughal Empire',
        subtitle: 'Five Sultanate dynasties, Akbar’s administration, and Mughal monuments',
        estimated_minutes: 30,
        overview: 'Follow the sequence of the 5 Delhi Sultanates and the 6 Great Mughals cleanly.',
        sections: [
          {
            id: 'ih-4-1',
            heading: '4.1 Five Delhi Sultanate Dynasties (1206–1526)',
            body: 'Remember order: **S-K-T-S-L** (Slave, Khilji, Tughlaq, Sayyid, Lodi):\n• Slave: Qutb-ud-din Aibak (started Qutb Minar), Iltutmish (Iqta system), Razia Sultan (first woman ruler).\n• Khilji: Alauddin Khilji (market price control, Dagh & Chehra).\n• Tughlaq: Muhammad bin Tughlaq (capital shift to Daulatabad, token currency), Firoz Shah Tughlaq.\n• Lodi: Ibrahim Lodi defeated by Babur in First Battle of Panipat (1526).'
          },
          {
            id: 'ih-4-2',
            heading: '4.2 Great Mughals (Remember: B-H-A-J-S-A)',
            body: '• Babur (1526): Panipat (1526), Khanwa (1527).\n• Humayun: Defeated by Sher Shah Suri (who built Grand Trunk Road & introduced Rupiya).\n• Akbar (1556–1605): Mansabdari system, Din-i-Ilahi, Abolished Jizya, Todar Mal’s Zabti revenue.\n• Jahangir: Golden chain of justice; Sir Thomas Roe visited.\n• Shah Jahan: Taj Mahal, Red Fort, Jama Masjid.\n• Aurangzeb: Re-imposed Jizya; died 1707.'
          }
        ],
        solved_examples: [
          {
            question: 'Which battle in 1526 laid the foundation of the Mughal Empire in India?',
            steps: ['Babur defeated Ibrahim Lodi using artillery.', 'Date: 21 April 1526 at Panipat.'],
            answer: 'First Battle of Panipat (1526)'
          }
        ],
        formulas: [],
        summary_points: [
          'Three Panipat Battles: 1526 (Babur vs Lodi), 1556 (Akbar vs Hemu), 1761 (Ahmad Shah Abdali vs Marathas).',
          'Chhatrapati Shivaji Maharaj (1627–1680) established the Maratha Swarajya with Ashtapradhan council.'
        ],
        revision_notes: [
          'Sher Shah Suri built Grand Trunk Road from Sonargaon to Peshawar.',
          'Ibn Battuta (Morocco) visited during Muhammad bin Tughlaq.'
        ]
      },
      {
        chapter_number: 5,
        title: 'Vijayanagara Empire & Bhakti-Sufi Movements',
        subtitle: 'Sri Krishnadevaraya, Hampi heritage, Kabir, Nanak, and Annamacharya',
        estimated_minutes: 25,
        overview: 'Vijayanagara holds huge significance for both Indian and Andhra Pradesh history.',
        sections: [
          {
            id: 'ih-5-1',
            heading: '5.1 Vijayanagara Empire (1336–1646)',
            body: 'Founded in 1336 by Harihara I and Bukka Raya I on the banks of Tungabhadra river.\nFour Dynasties: Sangama -> Saluva -> Tuluva -> Aravidu.\n• Greatest Ruler: Sri Krishnadevaraya (Tuluva, 1509–1529), patron of Ashtadiggajas (Allasani Peddana, Tenali Ramakrishna), wrote "Amuktamalyada" in Telugu and "Jambavati Kalyanam" in Sanskrit.\n• Battle of Talikota (1565) weakened the empire.'
          },
          {
            id: 'ih-5-2',
            heading: '5.2 Bhakti & Sufi Saints',
            body: 'Preached devotion, equality, and local languages: Shankaracharya (Advaita), Ramanuja (Vishishtadvaita), Kabir (Nirguna), Guru Nanak (Sikhism), Mirabai, Tallapaka Annamacharya (AP Pada-kavita Pitamaha).'
          }
        ],
        solved_examples: [
          {
            question: 'Who wrote the Telugu classic "Amuktamalyada"?',
            steps: ['He was the greatest king of the Tuluva dynasty of Vijayanagara.', 'He held the title "Andhra Bhoja".'],
            answer: 'Sri Krishnadevaraya'
          }
        ],
        formulas: [],
        summary_points: [
          'Foreign travellers to Vijayanagara: Nicolo Conti, Abdur Razzaq, Domingo Paes, Fernao Nuniz.',
          'Hampi monuments are a UNESCO World Heritage Site.'
        ],
        revision_notes: [
          'Vijayanagara dynasties order: Sangama -> Saluva -> Tuluva -> Aravidu.'
        ]
      },
      {
        chapter_number: 6,
        title: 'Indian Freedom Struggle (1857–1947)',
        subtitle: 'Revolt of 1857, INC sessions, Gandhian movements, Revolutionaries & Independence',
        estimated_minutes: 35,
        overview: 'The single highest-weightage History chapter! Master the exact chronology from 1857 to 15 August 1947.',
        sections: [
          {
            id: 'ih-6-1',
            heading: '6.1 Freedom Struggle Chronology (1857–1947)',
            table: {
              headers: ['Year', 'Major Event', 'Key Leaders / Facts'],
              rows: [
                ['1857', 'First War of Independence', 'Mangal Pandey, Rani Lakshmibai, Kunwar Singh, Nana Saheb'],
                ['1885', 'Indian National Congress formed', 'A.O. Hume; 1st President W.C. Bonnerjee (Bombay)'],
                ['1905', 'Partition of Bengal & Swadeshi', 'Lord Curzon; Vande Mataram movement'],
                ['1917–18', 'Gandhi’s early Satyagrahas', 'Champaran (1917), Ahmedabad Mill, Kheda (1918)'],
                ['1919', 'Rowlatt Act & Jallianwala Bagh', '13 April 1919, Amritsar; Tagore renounced Knighthood'],
                ['1920–22', 'Non-Cooperation Movement', 'Called off after Chauri Chaura (1922)'],
                ['1930', 'Dandi Salt March / Civil Disobedience', '12 March – 6 April 1930 (Sabarmati to Dandi)'],
                ['1942', 'Quit India Movement ("Do or Die")', '8 August 1942, Bombay; Subhas Chandra Bose led INA'],
                ['1947', 'Indian Independence Act', '15 August 1947; Mountbatten Plan']
              ]
            }
          },
          {
            id: 'ih-6-2',
            heading: '6.2 Social Reformers & Governor-Generals',
            body: '• Raja Ram Mohan Roy: Brahmo Samaj (1828), abolished Sati (1829 with William Bentinck).\n• Swami Dayananda Saraswati: Arya Samaj (1875), "Go back to Vedas".\n• Jyotiba Phule: Satyashodhak Samaj (1873).\n• Swami Vivekananda: Ramakrishna Mission (1897), Chicago speech (1893).\n• Battle of Plassey (1757) & Buxar (1764) established British dominance; Lord Dalhousie introduced Railways (1853) & Doctrine of Lapse.'
          }
        ],
        solved_examples: [
          {
            question: 'Who was the first Indian woman President of the Indian National Congress?',
            steps: ['First woman overall was Annie Besant (1917, Calcutta).', 'First INDIAN woman President was Sarojini Naidu (1925, Kanpur).'],
            answer: 'Sarojini Naidu (1925, Kanpur)'
          }
        ],
        formulas: [],
        summary_points: [
          'Purna Swaraj resolution was passed at the 1929 Lahore Session (President: Jawaharlal Nehru).',
          'Gandhi-Irwin Pact was signed in 1931; Poona Pact (1932) between Gandhi and Dr. B.R. Ambedkar.'
        ],
        revision_notes: [
          '1907 Surat Split: Moderates vs Extremists (Lal-Bal-Pal).',
          'Pingali Venkayya (from AP) designed the Indian National Flag!'
        ]
      }
    ]
  },
  {
    slug: 'complete-indian-geography-book',
    title: 'Complete Indian Geography Book',
    title_te: 'సంపూర్ణ భారతదేశ భూగోళశాస్త్రం పుస్తకం',
    subtitle: 'Physiography, Passes, Rivers, Monsoon, Soils, Crops, Parks & Ports',
    subject: 'Indian Geography',
    category: 'General Studies',
    description: 'Clear map-based and table-driven Indian Geography covering physical divisions, Himalayan passes, river systems, soils, agriculture, national parks, and major ports.',
    cover_theme: 'teal',
    display_order: 6,
    chapters: [
      {
        chapter_number: 1,
        title: 'India’s Location, Borders & Physiography',
        subtitle: 'Latitudes, Tropic of Cancer states, Himalayas, Plains, Plateaus & Islands',
        estimated_minutes: 25,
        overview: 'Understand India’s geography from north to south with clean visual breakdowns and border facts.',
        sections: [
          {
            id: 'ig-1-1',
            heading: '1.1 India Size, IST & Tropic of Cancer',
            body: '• Area: 3.287 million sq. km (7th largest country, ~2.4% of world land).\n• Standard Meridian: 82°30\' E (passes near Mirzapur/Prayagraj; also passes near Kakinada in AP!), IST = GMT + 5:30 hours.\n• Tropic of Cancer (23.5° N) passes through 8 states: Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram (does NOT pass through AP).\n• Longest international border: Bangladesh (4,096 km). Shortest: Afghanistan.',
            diagram: { type: 'india_geography_zones' }
          },
          {
            id: 'ig-1-2',
            heading: '1.2 Himalayas & Western/Eastern Ghats',
            body: '• Three parallel Himalayan ranges: Himadri (Greater, Mt. Everest, Kanchenjunga), Himachal (Lesser), Shiwalik (Outer).\n• Western Ghats (Sahyadri) are continuous; highest peak in Peninsular India = Anamudi (Kerala). Eastern Ghats are discontinuous; highest peak = Jindhagada (Andhra Pradesh, 1,690 m)!'
          }
        ],
        solved_examples: [
          {
            question: 'Which Indian state has the longest coastline?',
            steps: ['Rank 1: Gujarat (~1,600 km).', 'Rank 2: Andhra Pradesh (~974 km), longest on East Coast!'],
            answer: 'Gujarat (Andhra Pradesh is 2nd overall and 1st on East Coast)'
          }
        ],
        formulas: [],
        summary_points: [
          '10-Degree Channel separates Andaman Islands from Nicobar Islands.',
          'Southernmost point of Indian Union: Indira Point (Great Nicobar); Mainland: Kanyakumari.'
        ],
        revision_notes: [
          'Nilgiri Hills are the meeting point of Western Ghats and Eastern Ghats.',
          'Palk Strait separates India and Sri Lanka.'
        ]
      },
      {
        chapter_number: 2,
        title: 'Important Mountain Passes & Peaks',
        subtitle: 'State-wise Himalayan and Peninsular passes frequently tested in Prelims',
        estimated_minutes: 20,
        overview: 'Mountain passes connect valleys across ranges. Remember them state by state.',
        sections: [
          {
            id: 'ig-2-1',
            heading: '2.1 Must-Know Mountain Passes Table',
            table: {
              headers: ['Pass Name', 'State / UT', 'Connects / Key Fact'],
              rows: [
                ['Zoji La & Banihal', 'Jammu & Kashmir / Ladakh', 'Srinagar–Leh (Zoji La); Jawahar Tunnel (Banihal)'],
                ['Rohtang & Shipki La', 'Himachal Pradesh', 'Atal Tunnel near Rohtang; Sutlej enters via Shipki La'],
                ['Lipulekh & Mana', 'Uttarakhand', 'Kailash Mansarovar route'],
                ['Nathu La & Jelep La', 'Sikkim', 'India–Tibet/China trade route'],
                ['Bomdila & Diphu', 'Arunachal Pradesh', 'Eastern Himalayas'],
                ['Thal Ghat, Bhor Ghat, Pal Ghat', 'Western Ghats', 'Mumbai–Nashik, Mumbai–Pune, Kerala–Tamil Nadu']
              ]
            }
          }
        ],
        solved_examples: [
          {
            question: 'Through which pass does the Sutlej river enter India from Tibet?',
            steps: ['Sutlej originates near Rakshastal lake in Tibet.', 'It enters Himachal Pradesh via Shipki La pass.'],
            answer: 'Shipki La (Himachal Pradesh)'
          }
        ],
        formulas: [],
        summary_points: [
          'Highest peak completely inside India: Kanchenjunga (8,586 m, Sikkim).',
          'K2 (Godwin Austen) lies in Karakoram range.'
        ],
        revision_notes: [
          'Memory tip: "La" means pass in Tibetan/Himalayan languages.'
        ]
      },
      {
        chapter_number: 3,
        title: 'Indian River Systems & Major Dams',
        subtitle: 'Indus, Ganga, Brahmaputra vs Peninsular East & West flowing rivers',
        estimated_minutes: 30,
        overview: 'Master river origins, tributaries, deltas vs estuaries, and iconic multipurpose dams.',
        sections: [
          {
            id: 'ig-3-1',
            heading: '3.1 Himalayan vs Peninsular Rivers',
            body: '• Himalayan (Perennial — snow + rain): Indus (Jhelum, Chenab, Ravi, Beas, Sutlej), Ganga (Yamuna, Gomti, Ghaghara, Gandak, Kosi, Son), Brahmaputra (Tsangpo in Tibet, Dihang in Arunachal, Jamuna in Bangladesh).\n• East-Flowing Peninsular (form DELTAS into Bay of Bengal): Mahanadi, Godavari ("Dakshin Ganga", originates at Trimbakeshwar), Krishna (originates at Mahabaleshwar), Kaveri.\n• West-Flowing Peninsular (form ESTUARIES into Arabian Sea): Narmada & Tapi (flow through Rift Valleys!).'
          },
          {
            id: 'ig-3-2',
            heading: '3.2 Major Dams of India',
            table: {
              headers: ['Dam', 'River', 'State / Fact'],
              rows: [
                ['Tehri Dam', 'Bhagirathi', 'Uttarakhand (Highest dam in India)'],
                ['Hirakud Dam', 'Mahanadi', 'Odisha (Longest earthen dam)'],
                ['Bhakra Nangal', 'Sutlej', 'HP / Punjab'],
                ['Nagarjuna Sagar', 'Krishna', 'AP / Telangana border'],
                ['Polavaram Project', 'Godavari', 'Andhra Pradesh (National Project)'],
                ['Sardar Sarovar', 'Narmada', 'Gujarat']
              ]
            }
          }
        ],
        solved_examples: [
          {
            question: 'Which two major peninsular rivers flow westwards through rift valleys and do NOT form deltas?',
            steps: ['They flow between Vindhya and Satpura / Satpura and Ajanta ranges.', 'They drain into the Arabian Sea forming estuaries.'],
            answer: 'Narmada and Tapi'
          }
        ],
        formulas: [],
        summary_points: [
          'Godavari is the largest peninsular river system (1,465 km).',
          'Sundarbans Delta (Ganga–Brahmaputra) is the world’s largest delta.'
        ],
        revision_notes: [
          'Sorrow of Bihar = Kosi | Sorrow of Bengal = Damodar.',
          'Majuli (Assam) on Brahmaputra is the world’s largest river island.'
        ]
      },
      {
        chapter_number: 4,
        title: 'Monsoon, Soils & Agriculture Seasons',
        subtitle: 'SW vs NE monsoon, 8 Indian soils, and Kharif, Rabi & Zaid crops',
        estimated_minutes: 25,
        overview: 'Learn how India’s seasonal winds bring rain and which soil grows cotton, rice, or wheat best.',
        sections: [
          {
            id: 'ig-4-1',
            heading: '4.1 Monsoon & Crop Seasons',
            body: '• South-West Monsoon (June–Sept): Brings ~75% of India’s rainfall; strikes Kerala first (~June 1).\n• North-East Monsoon (Oct–Dec): Brings main rain to Tamil Nadu (Coromandel Coast) and South Coastal AP.\n• Kharif (June–Oct, monsoon): Rice, Cotton, Maize, Groundnut, Jowar.\n• Rabi (Oct–March, winter): Wheat, Barley, Mustard, Gram.\n• Zaid (March–June, summer): Watermelon, Cucumber.'
          },
          {
            id: 'ig-4-2',
            heading: '4.2 Major Soil Types',
            body: '• Alluvial Soil: Most fertile & widespread (~43%); Northern plains & deltas.\n• Black Soil (Regur): Best for COTTON; self-ploughing clay in Deccan Trap.\n• Red Soil: Iron oxide gives red colour.\n• Laterite Soil: Heavy rainfall leaching; good for cashew, tea, coffee.'
          }
        ],
        solved_examples: [
          {
            question: 'Which soil is popularly known as "Regur" or Cotton Soil?',
            steps: ['Formed from volcanic basaltic lava in Deccan plateau.', 'Holds moisture well and develops cracks in dry weather.'],
            answer: 'Black Soil'
          }
        ],
        formulas: [],
        summary_points: [
          'Green Revolution (M.S. Swaminathan in India) boosted Wheat & Rice production.',
          'White Revolution (Verghese Kurien) boosted Milk; Blue Revolution = Fish.'
        ],
        revision_notes: [
          'Rabi = Winter (Wheat) | Kharif = Monsoon (Rice/Paddy).'
        ]
      },
      {
        chapter_number: 5,
        title: 'National Parks, Minerals & Major Ports',
        subtitle: 'Project Tiger, famous parks, coal/iron belts, and 13 major ports of India',
        estimated_minutes: 25,
        overview: 'Quick reference for wildlife conservation sites, mineral hubs, and seaports along India’s East and West coasts.',
        sections: [
          {
            id: 'ig-5-1',
            heading: '5.1 Famous National Parks & Reserves',
            body: '• Jim Corbett (Uttarakhand): India’s 1st National Park (1936); Project Tiger launched here (1973).\n• Kaziranga (Assam): One-horned Rhinoceros.\n• Gir (Gujarat): Asiatic Lion.\n• Keoladeo (Rajasthan): Siberian cranes.\n• Nagarjunasagar-Srisailam (AP/Telangana): Largest Tiger Reserve in India by area!\n• Silent Valley (Kerala): Tropical evergreen rainforest.'
          },
          {
            id: 'ig-5-2',
            heading: '5.2 Major Ports (West vs East Coast)',
            body: '• West Coast (Arabian Sea): Kandla/Deendayal (tidal port, Gujarat), Mumbai (largest natural), JNPT (largest container), Mormugao (Goa), New Mangalore, Kochi.\n• East Coast (Bay of Bengal): Kolkata/Haldia (riverine), Paradip (Odisha), Visakhapatnam (deepest natural landlocked port, AP!), Kamarajar/Ennore, Chennai, Tuticorin (V.O. Chidambaranar).'
          }
        ],
        solved_examples: [
          {
            question: 'Which is India’s oldest National Park and first Tiger Reserve?',
            steps: ['Established in 1936 as Hailey National Park in Uttarakhand.', 'Renamed Jim Corbett National Park.'],
            answer: 'Jim Corbett National Park'
          }
        ],
        formulas: [],
        summary_points: [
          'Chota Nagpur Plateau is called the "Ruhr of India" (rich in coal & iron ore).',
          'Digboi (Assam) is Asia’s oldest operating oil refinery.'
        ],
        revision_notes: [
          'Visakhapatnam Port is the deepest landlocked port on the East Coast.'
        ]
      }
    ]
  }
];
