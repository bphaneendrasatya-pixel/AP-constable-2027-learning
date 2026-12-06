// Books 7 to 12 for AP Constable 2027 Prelims Complete In-App Digital Library

export const booksPart2 = [
  {
    slug: 'complete-indian-polity-book',
    title: 'Complete Indian Polity Book',
    title_te: 'సంపూర్ణ భారత రాజ్యాంగం & పాలిటీ పుస్తకం',
    subtitle: 'Constitution, Preamble, Fundamental Rights, Parliament, Judiciary & Panchayati Raj',
    subject: 'Indian Polity',
    category: 'General Studies',
    description: 'Understand the Indian Constitution in everyday language: Articles, Schedules, Amendments, President, Parliament, Supreme Court writs, and Local Self-Government.',
    cover_theme: 'blue',
    display_order: 7,
    chapters: [
      {
        chapter_number: 1,
        title: 'Making of the Constitution, Preamble & Borrowed Features',
        subtitle: 'Constituent Assembly, Drafting Committee, Preamble keywords, and 12 Schedules',
        estimated_minutes: 30,
        overview: 'Polity is one of the easiest scoring subjects in AP Constable Prelims. Start with how our Constitution was written and what the Preamble promises every citizen.',
        sections: [
          {
            id: 'ip-1-1',
            heading: '1.1 Making of the Constitution',
            body: '• Cabinet Mission Plan (1946) formed the Constituent Assembly.\n• First meeting: 9 December 1946 (Temporary President: Dr. Sachchidananda Sinha).\n• Permanent President: Dr. Rajendra Prasad (11 Dec 1946).\n• Drafting Committee Chairman: Dr. B.R. Ambedkar (7 members).\n• Adopted on: 26 November 1949 (Constitution Day / Samvidhan Diwas).\n• Came into force on: 26 January 1950 (Republic Day). Took 2 years, 11 months, 18 days.'
          },
          {
            id: 'ip-1-2',
            heading: '1.2 Preamble & Borrowed Features',
            body: '• 42nd Amendment (1976) added 3 words to the Preamble: **Socialist, Secular, Integrity**.\n• Borrowed Features: Fundamental Rights (USA), Parliamentary System & Single Citizenship (UK), DPSP (Ireland), Concurrent List (Australia), Fundamental Duties (USSR), Amendment Procedure (South Africa), Emergency Suspension of FRs (Germany/Weimar).'
          }
        ],
        solved_examples: [
          {
            question: 'Which Constitutional Amendment added the words Socialist, Secular, and Integrity to the Preamble?',
            steps: ['Called the "Mini-Constitution" of 1976.', 'It amended the Preamble only once in Indian history.'],
            answer: '42nd Constitutional Amendment Act, 1976'
          }
        ],
        formulas: [
          { title: '12 Schedules Memory (TEARS OF OLD PM)', formula: 'T-Territories, E-Emoluments, A-Affirmations/Oaths, R-Rajya Sabha, S-Scheduled Areas, O-Other Tribal Areas, F-Federal Lists (7th), O-Official Languages (8th, 22 languages), L-Land Reforms (9th), D-Defection (10th), P-Panchayats (11th), M-Municipalities (12th)', note: 'Covers all 12 Schedules in one phrase!' }
        ],
        summary_points: [
          'Kesavananda Bharati Case (1973) established the "Basic Structure" doctrine.',
          '8th Schedule currently lists 22 official languages (Telugu is one of them).'
        ],
        revision_notes: [
          '26 Nov = Constitution Day | 26 Jan = Republic Day.',
          'Constitutional Advisor to Constituent Assembly: B.N. Rau.'
        ]
      },
      {
        chapter_number: 2,
        title: 'Fundamental Rights (Articles 12–35)',
        subtitle: 'Six Fundamental Rights, Article 21, and Dr. Ambedkar’s Heart & Soul Article 32',
        estimated_minutes: 30,
        overview: 'Fundamental Rights (Part III) protect citizens from unfair state action. Memorize Articles 14 to 32 cleanly using our table.',
        sections: [
          {
            id: 'ip-2-1',
            heading: '2.1 Six Fundamental Rights Table',
            table: {
              headers: ['Right', 'Articles', 'Key Provisions'],
              rows: [
                ['Right to Equality', 'Art 14–18', '14: Equality before law; 15: No discrimination; 16: Public jobs; 17: Untouchability abolished; 18: Titles abolished'],
                ['Right to Freedom', 'Art 19–22', '19: 6 Freedoms (Speech, Assembly, etc.); 20: Conviction protection; 21: Life & Liberty; 21A: Free education (6–14 yrs); 22: Arrest rights'],
                ['Right against Exploitation', 'Art 23–24', '23: Bans human trafficking & forced labour; 24: Bans child labour below 14 in hazardous jobs'],
                ['Right to Freedom of Religion', 'Art 25–28', 'Conscience, practice & propagation of religion'],
                ['Cultural & Educational Rights', 'Art 29–30', 'Protection of minorities’ language, script & institutions'],
                ['Constitutional Remedies', 'Art 32', '5 Writs by Supreme Court; called "Heart and Soul" by Dr. Ambedkar']
              ]
            },
            important_fact: 'Right to Property (earlier Art 31) was removed from Fundamental Rights by the 44th Amendment (1978) and made a Legal Right under Article 300A!'
          }
        ],
        solved_examples: [
          {
            question: 'Which Article abolishes Untouchability in all forms?',
            steps: ['Part of Right to Equality (Articles 14–18).', 'Article 17 makes practising untouchability a punishable offence.'],
            answer: 'Article 17'
          }
        ],
        formulas: [
          { title: '5 Writs (Art 32 SC / Art 226 HC)', formula: 'Habeas Corpus (produce body), Mandamus (we command), Prohibition, Certiorari, Quo-Warranto (by what authority)', note: 'High Court writ power under Art 226 is wider than SC Art 32!' }
        ],
        summary_points: [
          'Articles 20 and 21 can NEVER be suspended even during a National Emergency.',
          'Article 21A (Right to Education) was added by the 86th Amendment Act, 2002.'
        ],
        revision_notes: [
          'Part III = Magna Carta of India (Justiciable in court).'
        ]
      },
      {
        chapter_number: 3,
        title: 'DPSP & Fundamental Duties',
        subtitle: 'Part IV (Art 36–51), Uniform Civil Code, Panchayats & 11 Fundamental Duties (Art 51A)',
        estimated_minutes: 25,
        overview: 'Directive Principles guide governments to build a welfare state; Fundamental Duties remind citizens of their responsibilities.',
        sections: [
          {
            id: 'ip-3-1',
            heading: '3.1 Key DPSP Articles & Fundamental Duties',
            body: '• Part IV (Art 36–51): Non-justiciable guidelines borrowed from Ireland.\n  - Art 40: Village Panchayats.\n  - Art 44: Uniform Civil Code (UCC).\n  - Art 48A: Protect Environment & Wildlife.\n  - Art 50: Separate Judiciary from Executive.\n  - Art 51: Promote International Peace.\n• Part IVA (Art 51A): Fundamental Duties added by 42nd Amendment (1976) on Swaran Singh Committee recommendation (originally 10; 11th added by 86th Amendment 2002).'
          }
        ],
        solved_examples: [
          {
            question: 'Which committee recommended adding Fundamental Duties to the Constitution?',
            steps: ['Formed in 1976 during Emergency.', 'Led to 42nd Amendment adding Part IVA (Article 51A).'],
            answer: 'Swaran Singh Committee'
          }
        ],
        formulas: [],
        summary_points: [
          'DPSP are non-enforceable in courts, whereas Fundamental Rights are enforceable.',
          '11th Fundamental Duty: Parents/guardians must provide education opportunities to children aged 6–14.'
        ],
        revision_notes: [
          'Art 40 = Panchayats | Art 44 = UCC | Art 50 = Separation of Judiciary | Art 51A = 11 Duties.'
        ]
      },
      {
        chapter_number: 4,
        title: 'President, Prime Minister & Parliament',
        subtitle: 'Union Executive, Lok Sabha vs Rajya Sabha, Money Bills & Ordinances',
        estimated_minutes: 30,
        overview: 'Learn how laws are made in India and the exact powers and minimum ages for President, PM, Lok Sabha, and Rajya Sabha.',
        sections: [
          {
            id: 'ip-4-1',
            heading: '4.1 Minimum Age & Tenure Quick Table',
            table: {
              headers: ['Post / House', 'Minimum Age', 'Term & Key Power'],
              rows: [
                ['President / Vice-President / Governor', '35 years', '5 years; Art 123 Ordinance (Governor Art 213)'],
                ['Rajya Sabha MP (Upper House)', '30 years', '6 years (1/3rd retire every 2 yrs); Permanent House'],
                ['Lok Sabha MP (Lower House) / MLA', '25 years', '5 years; Money Bills (Art 110) introduced ONLY here'],
                ['Panchayat / Municipality Member', '21 years', '5 years'],
                ['Voting Age (Universal Adult Suffrage)', '18 years', 'Lowered from 21 to 18 by 61st Amendment (1988)']
              ]
            }
          },
          {
            id: 'ip-4-2',
            heading: '4.2 Parliament Special Articles',
            body: '• Parliament = President + Lok Sabha + Rajya Sabha (Art 79).\n• Joint Sitting (Art 108): Summoned by President, presided over by Lok Sabha Speaker (never for Money Bills or Constitutional Amendment Bills).\n• Money Bill (Art 110): Certified by Lok Sabha Speaker; Rajya Sabha can delay at most 14 days.\n• Three Emergencies: National (Art 352), President’s Rule (Art 356), Financial (Art 360 — never imposed in India).'
          }
        ],
        solved_examples: [
          {
            question: 'Who presides over a Joint Sitting of both Houses of Parliament under Article 108?',
            steps: ['President summons the joint sitting.', 'Lok Sabha Speaker chairs/presides over it.'],
            answer: 'Speaker of the Lok Sabha'
          }
        ],
        formulas: [
          { title: 'Parliament Quorum', formula: '1/10th (10%) of total strength of the House', note: 'Minimum members needed to conduct business' }
        ],
        summary_points: [
          'Vice-President is the ex-officio Chairman of the Rajya Sabha.',
          'Council of Ministers is collectively responsible to the Lok Sabha (Art 75).'
        ],
        revision_notes: [
          'Maximum gap between two Parliament sessions cannot exceed 6 months.'
        ]
      },
      {
        chapter_number: 5,
        title: 'Judiciary, Supreme Court & High Courts',
        subtitle: 'Integrated judicial system, Judicial Review, PIL, and AP High Court',
        estimated_minutes: 25,
        overview: 'Understand India’s single integrated judiciary from Supreme Court down to District Courts.',
        sections: [
          {
            id: 'ip-5-1',
            heading: '5.1 Supreme Court & High Court Key Facts',
            body: '• Supreme Court established on 28 January 1950 (Art 124). Retirement age: 65 years.\n• High Court (Art 214): Retirement age: 62 years. Andhra Pradesh High Court is located at Nelapadu, Amaravati (25th High Court of India, started Jan 2019).\n• Public Interest Litigation (PIL) was pioneered in India by Justice P.N. Bhagwati and Justice V.R. Krishna Iyer.'
          }
        ],
        solved_examples: [
          {
            question: 'What is the retirement age of a Supreme Court Judge vs a High Court Judge?',
            steps: ['SC Judge retires at 65 years.', 'HC Judge retires at 62 years.'],
            answer: '65 years (Supreme Court) and 62 years (High Court)'
          }
        ],
        formulas: [],
        summary_points: [
          'Supreme Court is the Guardian of the Constitution and Court of Record (Art 129).',
          'Article 143 gives President power to seek Advisory Opinion from Supreme Court.'
        ],
        revision_notes: [
          'First Chief Justice of India: H.J. Kania | First woman SC judge: Justice Fathima Beevi.'
        ]
      },
      {
        chapter_number: 6,
        title: 'Panchayati Raj, Constitutional Bodies & Amendments',
        subtitle: '73rd & 74th Amendments, Election Commission, CAG, UPSC & Finance Commission',
        estimated_minutes: 30,
        overview: 'High-yield constitutional bodies and landmark amendments asked in every AP Constable exam.',
        sections: [
          {
            id: 'ip-6-1',
            heading: '6.1 Local Self-Government & Constitutional Bodies',
            body: '• Panchayati Raj first launched in Nagaur, Rajasthan (2 Oct 1959) on Balwant Rai Mehta Committee (3-tier) advice; AP was the 2nd state!\n• 73rd Amendment (1992): Part IX, 11th Schedule (29 subjects), 33% reservation for women.\n• 74th Amendment (1992): Part IXA, 12th Schedule (18 subjects) for Municipalities.\n• Constitutional Bodies: Election Commission (Art 324), UPSC (Art 315), Finance Commission (Art 280), CAG (Art 148), Attorney General (Art 76).'
          }
        ],
        solved_examples: [
          {
            question: 'Which Article deals with the Finance Commission of India?',
            steps: ['Constituted every 5 years by the President to recommend tax sharing.', 'Article 280.'],
            answer: 'Article 280'
          }
        ],
        formulas: [
          { title: 'GST Amendment', formula: '101st Constitutional Amendment Act, 2016 (Article 279A GST Council)', note: 'Implemented 1 July 2017' }
        ],
        summary_points: [
          'Article 368 (Part XX) deals with Constitutional Amendment procedure.',
          '106th Amendment Act (Nari Shakti Vandan Adhiniyam, 2023) provides 33% women reservation in Lok Sabha & State Assemblies.'
        ],
        revision_notes: [
          'National Voters Day: 25 January (Election Commission founded 25 Jan 1950).'
        ]
      }
    ]
  },
  {
    slug: 'complete-indian-economy-book',
    title: 'Complete Indian Economy Book',
    title_te: 'సంపూర్ణ భారత ఆర్థిక వ్యవస్థ పుస్తకం',
    subtitle: 'GDP, NITI Aayog, RBI Banking, Budget, GST, Inflation & 1991 Reforms',
    subject: 'Indian Economy',
    category: 'General Studies',
    description: 'Simple everyday explanations of Indian Economy concepts: GDP vs GNP, RBI Repo/CRR tools, GST slabs, fiscal deficit, poverty committees, and 1991 LPG reforms.',
    cover_theme: 'cyan',
    display_order: 8,
    chapters: [
      {
        chapter_number: 1,
        title: 'National Income, GDP & Planning (NITI Aayog)',
        subtitle: 'Primary-Secondary-Tertiary sectors, GDP vs GNP, Five-Year Plans & NITI Aayog',
        estimated_minutes: 25,
        overview: 'Learn how a country’s income is measured using simple shop and family examples.',
        sections: [
          {
            id: 'ie-1-1',
            heading: '1.1 Sectors of Economy & GDP vs GNP',
            body: '• Primary Sector: Agriculture, forestry, fishing, mining.\n• Secondary Sector: Manufacturing, construction, factories.\n• Tertiary Sector: Services (banking, IT, transport, police, teaching) — largest contributor (~54%+) to India’s GDP!\n• GDP (Gross Domestic Product): Total value of goods & services produced INSIDE India’s borders (whether by Indians or foreigners).\n• GNP = GDP + Net Factor Income from Abroad.'
          },
          {
            id: 'ie-1-2',
            heading: '1.2 Five-Year Plans & NITI Aayog',
            body: '• Planning Commission (1950) replaced by NITI Aayog on 1 January 2015 (Chairman: Prime Minister; Cooperative Federalism think tank).\n• 1st Plan (1951–56): Harrod-Domar model, Agriculture focus.\n• 2nd Plan (1956–61): Mahalanobis model, Heavy Industry.\n• 12th Plan (2012–17) was the last Five-Year Plan.'
          }
        ],
        solved_examples: [
          {
            question: 'Which sector contributes the largest share to India’s GDP today?',
            steps: ['Primary = Agriculture (~18%), Secondary = Industry (~28%).', 'Tertiary (Services) contributes over 50%.'],
            answer: 'Tertiary (Services) Sector'
          }
        ],
        formulas: [
          { title: 'Per Capita Income', formula: 'National Income ÷ Total Population', note: 'Indicates average income per person' }
        ],
        summary_points: [
          'Agriculture employs the largest share of India’s workforce (~45%), while Services generate the largest GDP share.',
          'CSO / NSO (under MoSPI) estimates National Income in India.'
        ],
        revision_notes: [
          'NITI = National Institution for Transforming India (1 Jan 2015).'
        ]
      },
      {
        chapter_number: 2,
        title: 'RBI, Banking & Monetary Policy',
        subtitle: 'Repo, Reverse Repo, CRR, SLR, Bank Nationalisation & UPI',
        estimated_minutes: 30,
        overview: 'Understand how the Reserve Bank of India controls money supply and inflation.',
        sections: [
          {
            id: 'ie-2-1',
            heading: '2.1 Reserve Bank of India (RBI) Basics',
            body: '• Established: 1 April 1935 (Hilton Young Commission; RBI Act 1934); Nationalised: 1 January 1949; HQ: Mumbai.\n• Note Issue: RBI issues ₹2 to ₹500 notes (signed by RBI Governor); ₹1 note and all coins are issued by Ministry of Finance (signed by Finance Secretary).'
          },
          {
            id: 'ie-2-2',
            heading: '2.2 Monetary Policy Tools Table',
            table: {
              headers: ['Tool', 'Simple Meaning', 'Effect on Inflation'],
              rows: [
                ['Repo Rate', 'Rate at which RBI lends short-term money to banks', 'Increase Repo -> Loans costlier -> Reduces inflation'],
                ['Reverse Repo / SDF', 'Rate at which RBI absorbs excess money from banks', 'Increase -> Absorbs liquidity from market'],
                ['CRR (Cash Reserve Ratio)', '% of deposits banks MUST keep in CASH with RBI', 'Increase CRR -> Banks have less money to lend'],
                ['SLR (Statutory Liquidity Ratio)', '% of deposits banks keep themselves (cash/gold/govt bonds)', 'Ensures bank safety']
              ]
            }
          }
        ],
        solved_examples: [
          {
            question: 'Who signs the ₹1 currency note in India?',
            steps: ['RBI Governor signs ₹2, ₹5, ₹10, ₹20, ₹50, ₹100, ₹200, ₹500 notes.', '₹1 note is issued by the Government of India (Ministry of Finance).'],
            answer: 'Finance Secretary of India'
          }
        ],
        formulas: [],
        summary_points: [
          'Monetary Policy Committee (MPC) has 6 members (3 RBI + 3 Govt) and targets 4% (±2%) CPI inflation.',
          '14 major commercial banks were nationalised in 1969; 6 more in 1980.'
        ],
        revision_notes: [
          'SBI was earlier Imperial Bank of India (nationalised as SBI in 1955).'
        ]
      },
      {
        chapter_number: 3,
        title: 'Union Budget, Taxation & GST',
        subtitle: 'Revenue vs Capital, Fiscal Deficit, Direct vs Indirect Taxes, and GST Council',
        estimated_minutes: 25,
        overview: 'Budget and GST questions test practical awareness of how government collects and spends money.',
        sections: [
          {
            id: 'ie-3-1',
            heading: '3.1 Direct vs Indirect Tax & GST',
            body: '• Direct Tax: Paid directly by the person/company on whom it is imposed (Income Tax, Corporate Tax).\n• Indirect Tax: Burden is shifted to the final buyer (GST, Customs Duty).\n• GST (Goods and Services Tax): Launched 1 July 2017 ("One Nation, One Tax"); destination-based tax; 101st Amendment; GST Council (Art 279A) chaired by Union Finance Minister.\n• Union Budget is called "Annual Financial Statement" in Article 112 of the Constitution.'
          }
        ],
        solved_examples: [
          {
            question: 'Which Article of the Indian Constitution refers to the Union Budget as the "Annual Financial Statement"?',
            steps: ['The word "Budget" is not written in the Constitution.', 'Article 112 uses "Annual Financial Statement".'],
            answer: 'Article 112'
          }
        ],
        formulas: [
          { title: 'Fiscal Deficit', formula: 'Total Expenditure - Total Receipts (excluding borrowings)', note: 'Measures total government borrowing needed in a year' }
        ],
        summary_points: [
          'FRBM Act (2003) targets fiscal discipline.',
          'GST replaced multiple indirect taxes like VAT, Excise, and Service Tax.'
        ],
        revision_notes: [
          'Direct Tax = Income Tax | Indirect Tax = GST.'
        ]
      },
      {
        chapter_number: 4,
        title: 'Inflation, Poverty & Unemployment',
        subtitle: 'CPI vs WPI, Tendulkar/Rangarajan poverty lines, and types of unemployment',
        estimated_minutes: 25,
        overview: 'Clear definitions of price rise, poverty committees, and disguised vs structural unemployment.',
        sections: [
          {
            id: 'ie-4-1',
            heading: '4.1 Inflation & Unemployment Types',
            body: '• Inflation: Continuous rise in general prices (falls in value of money). Measured by CPI (Consumer Price Index — used by RBI) and WPI (Wholesale Price Index).\n• Disguised Unemployment: More people working than needed (marginal productivity = zero), very common in Indian agriculture!\n• Seasonal Unemployment: Work only during sowing/harvesting months.\n• Structural Unemployment: Mismatch between workers’ skills and job requirements.'
          }
        ],
        solved_examples: [
          {
            question: 'If 6 family members work on a small farm that only needs 3 workers, what type of unemployment is this?',
            steps: ['Removing 3 workers does not reduce farm output.', 'Marginal productivity of extra workers is zero -> Disguised Unemployment.'],
            answer: 'Disguised Unemployment'
          }
        ],
        formulas: [],
        summary_points: [
          'Phillips Curve shows inverse relation between Inflation and Unemployment.',
          'Lorenz Curve & Gini Coefficient measure income inequality.'
        ],
        revision_notes: [
          'RBI uses CPI (Combined) as its official inflation target.'
        ]
      },
      {
        chapter_number: 5,
        title: '1991 Economic Reforms, Agriculture & Financial Markets',
        subtitle: 'LPG reforms, MSP, NABARD, SEBI, and Stock Exchanges',
        estimated_minutes: 25,
        overview: 'How India transformed in 1991 and key institutions supporting farmers and investors.',
        sections: [
          {
            id: 'ie-5-1',
            heading: '5.1 1991 LPG Reforms & Key Regulators',
            body: '• 1991 Reforms (PM P.V. Narasimha Rao, FM Dr. Manmohan Singh): Liberalisation (removing Licence Raj), Privatisation, Globalisation.\n• NABARD (12 July 1982, Sivaraman Committee): Apex body for rural & agricultural credit.\n• SEBI (Statutory status 1992): Regulates stock market (BSE/NSE) and protects investors.\n• MSP (Minimum Support Price): Recommended by CACP and approved by Cabinet Committee on Economic Affairs.'
          }
        ],
        solved_examples: [
          {
            question: 'Which committee recommended the establishment of NABARD in 1982?',
            steps: ['NABARD is National Bank for Agriculture and Rural Development.', 'Recommended by B. Sivaraman Committee.'],
            answer: 'B. Sivaraman Committee (1982)'
          }
        ],
        formulas: [],
        summary_points: [
          'BSE (Bombay Stock Exchange, 1875) is Asia’s oldest stock exchange (Index: SENSEX).',
          'NSE index is NIFTY 50.'
        ],
        revision_notes: [
          'WTO (HQ: Geneva) replaced GATT on 1 January 1995.'
        ]
      }
    ]
  },
  {
    slug: 'complete-ap-gk-book',
    title: 'Complete Andhra Pradesh General Knowledge Book',
    title_te: 'సంపూర్ణ ఆంధ్రప్రదేశ్ జనరల్ నాలెడ్జ్ పుస్తకం',
    subtitle: 'AP History, 26 Districts Geography, AP Economy, Schemes, Culture & Symbols',
    subject: 'Andhra Pradesh GK',
    category: 'Andhra Pradesh',
    description: 'Dedicated comprehensive textbook on Andhra Pradesh: Satavahanas to 2014 Bifurcation, 26 Districts, Rivers, Irrigation, Swarna Andhra @2047, Welfare Schemes, and Culture.',
    cover_theme: 'rose',
    display_order: 9,
    chapters: [
      {
        chapter_number: 1,
        title: 'AP History: Satavahanas, Ikshvakus & Eastern Chalukyas',
        subtitle: 'Ancient Andhra dynasties, Amaravati Stupa, Nagarjunakonda, and Nannaya’s Mahabharatam',
        estimated_minutes: 30,
        overview: 'Andhra Pradesh has a rich history dating back over 2,200 years. Master the key rulers, capitals, and cultural gifts of each dynasty.',
        sections: [
          {
            id: 'ap-1-1',
            heading: '1.1 Satavahanas & Ikshvakus',
            body: '• Satavahanas (First major Andhra dynasty): Founder Simuka; Capital Dhanyakataka (Amaravati) & Pratishthana. Greatest ruler: Gautamiputra Satakarni (Nasik inscription by Gautami Balasri). Hala wrote "Gatha Saptashati" in Prakrit. Amaravati Mahastupa flourished!\n• Ikshvakus (Capital: Vijayapuri / Nagarjunakonda): Founder Vasishthiputra Santamula. Famous for Buddhist Viharas & Acharya Nagarjuna’s Madhyamika philosophy.'
          },
          {
            id: 'ap-1-2',
            heading: '1.2 Eastern Chalukyas of Vengi',
            body: '• Founded by Kubja Vishnuvardhana (brother of Pulakeshin II).\n• Rajaraja Narendra (capital Rajahmundry) patronized **Nannaya Bhattaraka** ("Adikavi" of Telugu), who began translating the Mahabharata into Telugu!'
          }
        ],
        solved_examples: [
          {
            question: 'Who is known as "Adikavi" (First Poet) of Telugu literature, patronized by Eastern Chalukya king Rajaraja Narendra?',
            steps: ['He translated Adi, Sabha, and part of Aranya Parva of Mahabharata into Telugu.', 'Kavitrayam = Nannaya, Tikkana, Errapragada.'],
            answer: 'Nannaya Bhattaraka'
          }
        ],
        formulas: [],
        summary_points: [
          'Satavahana official language was Prakrit.',
          'Nagarjunakonda on Krishna river was the Ikshvaku capital.'
        ],
        revision_notes: [
          'Kavitrayam (Three Poets of Telugu Mahabharata): Nannaya, Tikkana, Errana.'
        ]
      },
      {
        chapter_number: 2,
        title: 'Kakatiyas, Reddis, Vijayanagara & AP Freedom Struggle',
        subtitle: 'Rudrama Devi, Vema Reddi, Krishnadevaraya, Alluri Sitarama Raju & Tanguturi Prakasam',
        estimated_minutes: 30,
        overview: 'From medieval Telugu kingdoms to brave freedom fighters of Andhra.',
        sections: [
          {
            id: 'ap-2-1',
            heading: '2.1 Kakatiyas, Reddis & Vijayanagara in AP',
            body: '• Kakatiyas (Orugallu/Warangal): Ganapati Deva, Rani Rudrama Devi (visited by Marco Polo), Prataparudra. Built Motupalli port.\n• Reddi Kingdom (Addanki -> Kondaveedu -> Rajahmundry): Prolaya Vema Reddi; poet Srinatha.\n• Vijayanagara (Lepakshi temple murals & hanging pillar in Sri Sathya Sai district; Chandragiri fort).'
          },
          {
            id: 'ap-2-2',
            heading: '2.2 AP Freedom Fighters',
            body: '• Uyyalawada Narasimha Reddy (1846 rebellion in Kurnool).\n• Kandukuri Veeresalingam (Father of Telugu Renaissance, Rajahmundry).\n• Tanguturi Prakasam Panthulu ("Andhra Kesari" — braved British bullets during Simon Commission protest in 1928).\n• Alluri Sitarama Raju: Led Rampa Rebellion (1922–24) in Manyam agency.\n• Duggirala Gopalakrishnayya (Chirala-Perala Satyagraha), Kanneganti Hanumanthu (Palnadu).'
          }
        ],
        solved_examples: [
          {
            question: 'Who led the Rampa Rebellion (Manyam Struggle) of 1922–24 in Andhra Pradesh?',
            steps: ['He fought British forest laws alongside tribal leaders like Gantam Dora and Mallu Dora.', 'Called "Manyam Veerudu".'],
            answer: 'Alluri Sitarama Raju'
          }
        ],
        formulas: [],
        summary_points: [
          'Pingali Venkayya (Krishna district) designed the Indian National Tricolour.',
          'Durgabai Deshmukh founded Andhra Mahila Sabha.'
        ],
        revision_notes: [
          'Andhra Kesari = Tanguturi Prakasam | Deshabhakta = Konda Venkatappayya.'
        ]
      },
      {
        chapter_number: 3,
        title: 'Andhra Movement & Formation of AP (1953–2014)',
        subtitle: 'Potti Sriramulu’s sacrifice, Kurnool capital, Gentlemen’s Agreement, and 2014 Bifurcation',
        estimated_minutes: 25,
        overview: 'Every AP Police Constable paper includes questions on how Andhra State (1953), Unified AP (1956), and Reorganized AP (2014) were formed.',
        sections: [
          {
            id: 'ap-3-1',
            heading: '3.1 Three Milestones of AP Formation',
            body: '1. **1 October 1953 (Andhra State)**: First linguistic state in India, carved out of Madras State after **Amarajeevi Potti Sriramulu’s** 56-day fast (died 15 Dec 1952). Capital: **Kurnool**; First CM: Tanguturi Prakasam Panthulu.\n2. **1 November 1956 (Andhra Pradesh)**: Merged Andhra State + Telangana (Gentlemen’s Agreement, Feb 1956; States Reorganisation Act 1956 / Fazl Ali Commission). Capital: Hyderabad; First CM: Neelam Sanjiva Reddy.\n3. **2 June 2014 (AP Reorganisation Act, 2014)**: Bifurcated into Andhra Pradesh (residual) and Telangana.'
          }
        ],
        solved_examples: [
          {
            question: 'Which city served as the capital of Andhra State formed on 1 October 1953?',
            steps: ['Potti Sriramulu’s sacrifice led to Andhra State (11 districts).', 'Sri Bagh Pact (1937) gave Rayalaseema priority for capital -> Kurnool.'],
            answer: 'Kurnool (High Court was at Guntur)'
          }
        ],
        formulas: [],
        summary_points: [
          'First CM of Andhra State (1953): Tanguturi Prakasam | First CM of Unified AP (1956): Neelam Sanjiva Reddy.',
          'Sri Bagh Pact (1937) was signed between Coastal Andhra and Rayalaseema leaders.'
        ],
        revision_notes: [
          '1 Oct 1953 (Andhra State) | 1 Nov 1956 (AP) | 2 June 2014 (Bifurcation).'
        ]
      },
      {
        chapter_number: 4,
        title: 'AP Geography: 26 Districts, Rivers, Coastline & Reserves',
        subtitle: '974 km coastline, 26 districts (2022 reorganisation), Godavari-Krishna-Penna & Kolleru/Pulicat',
        estimated_minutes: 30,
        overview: 'Master AP’s physical geography, 26 districts structure, major rivers, lakes, ports, and wildlife sanctuaries.',
        sections: [
          {
            id: 'ap-4-1',
            heading: '4.1 26 Districts & 974 km Coastline',
            body: '• On 4 April 2022, AP expanded from 13 to **26 districts** (9 coastal districts + Rayalaseema + North Andhra). Largest by area: Prakasam / Nandyal / Anantapuramu region; Coastline: **974 km** across 9 coastal districts (longest East Coast coastline in India!).\n• Highest peak in AP (and Eastern Ghats): **Jindhagada** (1,690 m, Alluri Sitharama Raju district).\n• Major Rivers: Godavari (Polavaram, Dowleswaram Barrage by Sir Arthur Cotton), Krishna (Srisailam, Nagarjuna Sagar, Prakasam Barrage), Penna (Somasila), Vamsadhara, Nagavali.'
          },
          {
            id: 'ap-4-2',
            heading: '4.2 Lakes, Parks & Ports of AP',
            table: {
              headers: ['Feature', 'Location / District', 'Exam Key Fact'],
              rows: [
                ['Kolleru Lake', 'Eluru / West Godavari', 'Largest freshwater lake between Krishna & Godavari deltas (Ramsar site)'],
                ['Pulicat Lake', 'Tirupati district (AP–TN border)', '2nd largest brackish water lagoon; Flamingo Festival'],
                ['Papikondalu National Park', 'Godavari gorge (ASR / Eluru)', 'Rich biodiversity along Godavari'],
                ['Sri Venkateswara National Park', 'Tirupati / Annamayya', 'Seshachalam Biosphere Reserve (Red Sanders)'],
                ['Coringa Wildlife Sanctuary', 'Kakinada district', '2nd largest mangrove forest in India'],
                ['Visakhapatnam Port', 'Visakhapatnam', 'Major deep natural port; Gangavaram, Krishnapatnam, Kakinada']
              ]
            }
          }
        ],
        solved_examples: [
          {
            question: 'Which freshwater lake in AP is a designated Ramsar Wetland situated between the Krishna and Godavari deltas?',
            steps: ['Pulicat is brackish (saltwater).', 'Kolleru is a large freshwater lake between the two deltas.'],
            answer: 'Kolleru Lake'
          }
        ],
        formulas: [],
        summary_points: [
          'Belam Caves (Nandyal district) are India’s second-largest natural caves open to public.',
          'Borra Caves (Alluri Sitharama Raju district) lie on Gosthani river in Ananthagiri hills.'
        ],
        revision_notes: [
          'AP Coastline = 974 km | Highest Peak = Jindhagada (1,690 m).'
        ]
      },
      {
        chapter_number: 5,
        title: 'AP Economy: Swarna Andhra @2047 & Welfare Schemes',
        subtitle: 'FY 2026–27 Budget, P4 Model, Super Six Schemes, Industrial Corridors & Aquaculture',
        estimated_minutes: 25,
        overview: 'Current governance, welfare schemes, and economic drivers of Andhra Pradesh.',
        sections: [
          {
            id: 'ap-5-1',
            heading: '5.1 Key AP Welfare Schemes & Economic Hubs',
            body: '• **Swarna Andhra @2047** & **P4 (Public-Private-People Partnership)** poverty eradication model.\n• **NTR Bharosa Pension**: ₹4,000/month for elderly/widows.\n• **Thalliki Vandanam**: ₹15,000/year per school-going child.\n• **Annadata Sukhibhava – PM KISAN**: ₹20,000/year to farmers.\n• **Deepam 2.0**: 3 free LPG cylinders per year.\n• **Dr. NTR Vaidya Seva**: Up to ₹25 lakh health coverage.\n• **Industrial Corridors**: Visakhapatnam–Chennai (VCIC), Chennai–Bengaluru (CBIC), Hyderabad–Bengaluru; Sri City (Tirupati dist); Kia Motors (Sri Sathya Sai dist).'
          }
        ],
        solved_examples: [
          {
            question: 'Under AP’s Deepam 2.0 scheme, how many free LPG cylinders are provided per year to eligible households?',
            steps: ['Launched as part of the Super Six welfare assurances.', 'Provides 3 free refills annually.'],
            answer: '3 free LPG cylinders per year'
          }
        ],
        formulas: [],
        summary_points: [
          'Andhra Pradesh is India’s #1 producer of Aquaculture/Shrimp, Chillies (Guntur), and Eggs.',
          'AP ranks high in Ease of Doing Business and Renewable Energy.'
        ],
        revision_notes: [
          'NTR Bharosa = ₹4,000/mo | Thalliki Vandanam = ₹15,000/yr | Annadata Sukhibhava = ₹20,000/yr.'
        ]
      },
      {
        chapter_number: 6,
        title: 'AP Culture, GI Tags, Temples & State Symbols',
        subtitle: 'Kuchipudi, Kalamkari, Etikoppaka, Kondapalli, State Symbols & Famous Festivals',
        estimated_minutes: 25,
        overview: 'Memorize AP’s official state symbols, GI-tagged handicrafts, and classic dance/temple heritage.',
        sections: [
          {
            id: 'ap-6-1',
            heading: '6.1 Official State Symbols & GI Tags',
            table: {
              headers: ['Category', 'AP Official Symbol / Heritage'],
              rows: [
                ['State Animal & Bird', 'Blackbuck (Krishna Jinka) & Rose-ringed Parakeet (Rama Chiluka)'],
                ['State Tree & Flower', 'Neem (Vepa) & Jasmine (Malle)'],
                ['State Dance & Song', 'Kuchipudi (Siddhendra Yogi, Krishna dist) & "Maa Telugu Thalliki" (Sankarambadi Sundarachari)'],
                ['GI Tagged Crafts', 'Kondapalli Toys (NTR dist), Etikoppaka Lacquerware (Anakapalli), Srikalahasti & Machilipatnam Kalamkari, Mangalagiri & Venkatagiri Sarees, Tirupati Laddu, Atreyapuram Pootharekulu']
              ]
            }
          }
        ],
        solved_examples: [
          {
            question: 'Who wrote the Andhra Pradesh state song "Maa Telugu Thalliki Malli Poo Danda"?',
            steps: ['First sung by Tanguturi Suryakumari in 1942.', 'Lyrics written by Sankarambadi Sundarachari.'],
            answer: 'Sankarambadi Sundarachari'
          }
        ],
        formulas: [],
        summary_points: [
          'Lepakshi (Veerabhadra Temple), Tirumala, Simhachalam, Srikalahasti, Kanaka Durga (Vijayawada), and Srisailam are iconic temples of AP.',
          'Perini / Kuchipudi / Tappeta Gullu / Dhimsa (Araku tribal dance) are key folk & classical forms.'
        ],
        revision_notes: [
          'State Tree = Neem | Flower = Jasmine | Bird = Parakeet | Animal = Blackbuck.'
        ]
      }
    ]
  },
  {
    slug: 'complete-current-affairs-book',
    title: 'Complete Current Affairs Book',
    title_te: 'సంపూర్ణ కరెంట్ అఫైర్స్ (2026–2027) పుస్తకం',
    subtitle: '2026 AP, National, International, ISRO, Sports, Awards, Appointments & Days',
    subject: 'Current Affairs',
    category: 'Current Affairs',
    description: 'Structured textbook-style current affairs compendium with dated, verified 2026 facts across AP governance, ISRO milestones, sports awards, appointments, and national days.',
    cover_theme: 'teal',
    display_order: 10,
    chapters: [
      {
        chapter_number: 1,
        title: 'Andhra Pradesh Current Affairs & Schemes Compendium',
        subtitle: '2026 AP Local Body Elections, FY 2026–27 Budget, and Sriharikota launches',
        estimated_minutes: 20,
        overview: 'Verified late-2026 Andhra Pradesh governance, election, and infrastructure highlights for the Jan 2027 Prelims.',
        sections: [
          {
            id: 'ca-1-1',
            heading: '1.1 AP Governance & Election Updates (Nov–Dec 2026)',
            body: '• **AP Rural & Urban Local Body Elections (Dec 2026)**: Concluded by AP State Election Commission headed by SEC Anil Chandra Punetha.\n• **AP FY 2026–27 Budget**: ₹3,32,205 crore outlay focusing on Swarna Andhra @2047, P4 zero-poverty model, Polavaram, and Super Six welfare schemes.\n• **Sriharikota (Tirupati dist)**: ISRO operationalised NVS-03 on 3 Dec 2026 from SDSC-SHAR.'
          }
        ],
        solved_examples: [
          {
            question: 'Who served as the State Election Commissioner of Andhra Pradesh during the Dec 2026 local body elections?',
            steps: ['APSEC conducted the 2nd ordinary elections to MPTCs, ZPTCs & ULBs.'],
            answer: 'Anil Chandra Punetha'
          }
        ],
        formulas: [],
        summary_points: [
          'Always note the exact date and source of each AP current affairs item.'
        ],
        revision_notes: [
          'Sriharikota spaceport (SDSC-SHAR) is in Tirupati district, AP.'
        ]
      },
      {
        chapter_number: 2,
        title: 'National Governance, Economy & Appointments (2026)',
        subtitle: 'Key constitutional & regulatory developments, SEBI FPI reforms, and leadership',
        estimated_minutes: 20,
        overview: 'Important national policy, economic, and appointment milestones.',
        sections: [
          {
            id: 'ca-2-1',
            heading: '2.1 National & Economic Highlights',
            body: '• **SEBI FPI Expansion (Nov 2026)**: SEBI approved Foreign Portfolio Investors participation in physically settled non-agricultural commodity derivatives.\n• **IOA Leadership Focus (Nov 2026)**: Olympic medallist Gagan Narang highlighted in Indian Olympic Association leadership responsibilities.\n• **ISRO Leadership**: ISRO Chairman V. Narayanan leading Gaganyaan final readiness and RESPOND Golden Jubilee (27 Nov 2026).'
          }
        ],
        solved_examples: [
          {
            question: 'Which regulator cleared FPI participation in physically settled non-agricultural commodity derivatives in late 2026?',
            steps: ['Stock & commodity derivatives regulator in India is SEBI.'],
            answer: 'SEBI (Securities and Exchange Board of India)'
          }
        ],
        formulas: [],
        summary_points: [
          'Link current affairs with static Polity/Economy concepts (e.g., SEBI established 1992).'
        ],
        revision_notes: [
          'Review appointments and regulatory bodies every Sunday.'
        ]
      },
      {
        chapter_number: 3,
        title: 'Science, Space (ISRO) & Defence Milestones',
        subtitle: 'NVS-03 NavIC restoration, Gaganyaan cryogenic tests, and RESPOND 50 years',
        estimated_minutes: 20,
        overview: 'Space and defence updates that frequently appear in AP Constable Science & Tech questions.',
        sections: [
          {
            id: 'ca-3-1',
            heading: '3.1 ISRO 2026 Milestones',
            body: '• **NVS-03 (3 Dec 2026)**: Restored India’s 4-satellite standalone NavIC PNT constellation.\n• **Gaganyaan Cryogenic Test (5 Nov 2026)**: 200-second hot test completed at IPRC Mahendragiri.\n• **RESPOND Golden Jubilee (27 Nov 2026)**: Marked 50 years of ISRO’s academic research partnership.'
          }
        ],
        solved_examples: [
          {
            question: 'What is the purpose of ISRO’s NVS-03 satellite operationalised on 3 December 2026?',
            steps: ['NVS series belongs to India’s regional navigation system NavIC.', 'It restored the minimum 4-satellite standalone constellation.'],
            answer: 'Restoring India’s NavIC Position, Navigation, and Timing (PNT) constellation'
          }
        ],
        formulas: [],
        summary_points: [
          'NavIC = Navigation with Indian Constellation (7-satellite design, minimum 4 for standalone 2D/3D PNT).'
        ],
        revision_notes: [
          'Mahendragiri (Tamil Nadu) hosts ISRO Propulsion Complex (IPRC).'
        ]
      },
      {
        chapter_number: 4,
        title: 'Sports, Awards & Important National/Police Dates',
        subtitle: 'National Sports Awards 2026, TOISA Dehradun, and Police/National Days',
        estimated_minutes: 20,
        overview: 'Memorize the 2026 awardees and calendar days commonly asked in Police Constable exams.',
        sections: [
          {
            id: 'ca-4-1',
            heading: '4.1 Awards & Important Days',
            body: '• **National Sports Awards 2026 (13 Nov 2026)**: Conferred by President Droupadi Murmu. 17 Arjuna Awardees (including Divya Deshmukh, Vidit Gujrathi, Tejaswin Shankar, Priyanka Goswami); Arjuna Lifetime Achievement: I. Arumainayagam.\n• **9th TOISA (Dec 2026)**: Hosted in Dehradun, Uttarakhand.\n• **Must-Know Police & National Dates**:\n  - 21 October: Police Commemoration Day\n  - 31 October: National Unity Day (Sardar Patel)\n  - 26 November: Constitution Day\n  - 7 December: Armed Forces Flag Day\n  - 25 January: National Voters Day'
          }
        ],
        solved_examples: [
          {
            question: 'On which date is Police Commemoration Day observed across India every year?',
            steps: ['Honours 10 CRPF policemen martyred at Hot Springs, Ladakh in 1959.'],
            answer: '21 October'
          }
        ],
        formulas: [],
        summary_points: [
          'Arjuna Awards 2026 were presented at Rashtrapati Bhavan on 13 November 2026.'
        ],
        revision_notes: [
          '21 Oct = Police Commemoration Day | 26 Nov = Constitution Day | 25 Jan = Voters Day.'
        ]
      }
    ]
  },
  {
    slug: 'complete-previous-papers-practice-book',
    title: 'Complete AP Constable Previous Papers and Practice Book',
    title_te: 'AP కానిస్టేబుల్ గత పత్రాలు & ప్రాక్టీస్ విశ్లేషణ పుస్తకం',
    subtitle: 'AP SLPRB Prelims Blueprint, Pattern Breakdown, High-Yield Topics & Exam Strategy',
    subject: 'Exam Strategy & Practice',
    category: 'Previous Papers & Practice',
    description: 'Understand the exact AP SLPRB Constable Prelims 200-question pattern, qualifying cutoffs, subject weightage, and syllabus-aligned model paper solving strategies.',
    cover_theme: 'slate',
    display_order: 11,
    chapters: [
      {
        chapter_number: 1,
        title: 'AP SLPRB Prelims Exam Blueprint & Qualifying Rules',
        subtitle: '200 Questions, 200 Marks, 180 Minutes, Category Cutoffs & Accuracy Strategy',
        estimated_minutes: 20,
        overview: 'Before taking 200-question tests, understand the rules of the examination hall so you do not lose easy marks.',
        sections: [
          {
            id: 'pp-1-1',
            heading: '1.1 Official Prelims Pattern & Qualifying Cutoffs',
            body: '• Total Questions: 200 (Objective MCQs) | Total Marks: 200 | Duration: 180 Minutes (3 Hours).\n• Negative Marking: 0 (No negative marking in standard Prelims pattern — verify 2027 notification when released!).\n• Qualifying Minimums: OC/EWS = 40% (80/200), BC = 35% (70/200), SC/ST/Ex-Servicemen = 30% (60/200).\n• Note on Model Papers: All simulation tests in this app clearly tag whether a question is a Syllabus-Aligned Model Question or a Verified Current Affairs item — never fabricating unverified PYQ claims.'
          }
        ],
        solved_examples: [
          {
            question: 'If there is NO negative marking in the Prelims paper, should you leave any question blank at the end?',
            steps: ['With 0 negative marking, a blank answer guarantees 0 marks.', 'An educated guess after eliminating 2 wrong options gives a 50% chance of +1 mark!'],
            answer: 'Attempt all 200 questions when negative marking is 0 (always check exam instructions on exam day).'
          }
        ],
        formulas: [
          { title: 'Time Allocation Plan (180 Min)', formula: 'GK/GS/English (150 Qs): 95 min | Maths & Reasoning (50 Qs): 70 min | Review: 15 min', note: 'Never get stuck for >90 seconds on a single question!' }
        ],
        summary_points: [
          'Aim for 130+ out of 200 in practice mocks to stay comfortably above qualifying & merit cutoffs.',
          'Solve your strongest section first to build confidence in the first 30 minutes.'
        ],
        revision_notes: [
          'OC/EWS: 40% | BC: 35% | SC/ST: 30% qualifying threshold.'
        ]
      },
      {
        chapter_number: 2,
        title: 'High-Yield Arithmetic & Reasoning Pattern Analysis',
        subtitle: 'Most repeated question types across AP Constable 2016, 2018 & 2023 pattern blueprints',
        estimated_minutes: 25,
        overview: 'See how examiners frame Arithmetic and Reasoning questions so you recognize the pattern in 5 seconds.',
        sections: [
          {
            id: 'pp-2-1',
            heading: '2.1 Top Repeated Aptitude Patterns',
            body: '1. **Percentages & Profit-Loss**: Successive discounts, percentage error, SP/CP ratio.\n2. **Time & Work / Pipes**: Two workers leaving midway, alternate days.\n3. **Trains & Boats**: Train crossing platform, upstream/downstream.\n4. **Number Series & Coding**: Square±1 series, +1/-1 letter shifts, blood relation photograph puzzles, clock angle.'
          }
        ],
        solved_examples: [
          {
            question: 'Model Pattern: If A does work in 12 days and B in 18 days, in how many days do they finish together?',
            steps: ['LCM(12, 18) = 36 units.', 'A = 3/day, B = 2/day -> Together = 5/day.', 'Time = 36/5 = 7.2 days (7 1/5 days).'],
            answer: '7.2 days'
          }
        ],
        formulas: [],
        summary_points: [
          'Arithmetic + Reasoning together carry ~50 marks where 85%+ accuracy is achievable with Zero-to-Hero practice.'
        ],
        revision_notes: [
          'Always double-check what the question asks at the end (e.g., "find B’s share", not "A’s share").'
        ]
      },
      {
        chapter_number: 3,
        title: 'High-Yield GS, Polity, History & AP GK Patterns',
        subtitle: 'Match-the-following, Constitutional Articles, Vitamins, Battles & AP Geography',
        estimated_minutes: 25,
        overview: 'Discover how General Studies questions are framed in AP SLPRB papers.',
        sections: [
          {
            id: 'pp-3-1',
            heading: '3.1 GS Examiner Favourites',
            body: '• **Polity**: Articles 14, 17, 21, 32, 40, 44, 51A, 110, 280, 324, 352/356/360.\n• **History**: Indus sites, Ashoka’s Kalinga war, Vijayanagara Krishnadevaraya, 1857–1947 timeline.\n• **AP GK**: 1953/1956/2014 milestones, Satavahanas, Kolleru/Pulicat, 26 districts, State symbols.\n• **Science**: Vitamins, mirrors/lenses, blood groups, SI units, ISRO.'
          }
        ],
        solved_examples: [
          {
            question: 'Elimination Strategy: Even if you only know 2 out of 4 pairs in a "Match the Following" question, how do you solve it?',
            steps: ['Check your 2 certain pairs against Options A, B, C, D.', 'In 90% of exam questions, 2 matches uniquely eliminate 3 wrong options!'],
            answer: 'Use Pair-Elimination on Match-the-Following MCQs'
          }
        ],
        formulas: [],
        summary_points: [
          'Never skip Match-the-Following questions — they are actually easier because partial knowledge solves them!'
        ],
        revision_notes: [
          'Read "NOT correct" / "INCORRECT" keywords twice before marking.'
        ]
      },
      {
        chapter_number: 4,
        title: '3-Pass Exam Hall Execution Plan',
        subtitle: 'How to complete 200 questions calmly with 15 minutes left for revision',
        estimated_minutes: 20,
        overview: 'Turn knowledge into maximum marks with a proven 3-round attempt strategy.',
        sections: [
          {
            id: 'pp-4-1',
            heading: '4.1 The 3-Pass Strategy',
            body: '• **Pass 1 (0–70 min)**: Sweep through all 200 questions answering ONLY 100% sure GK, English, and quick Maths questions. Mark medium Maths/Reasoning as "Marked for Review".\n• **Pass 2 (70–150 min)**: Solve all Marked Arithmetic, Reasoning, and Reading Comprehension questions calmly.\n• **Pass 3 (150–180 min)**: Review flagged doubtful questions and ensure no question is left unanswered (when 0 negative marking applies).'
          }
        ],
        solved_examples: [],
        formulas: [],
        summary_points: [
          'Use the on-screen Question Palette colours (Green = Answered, Purple = Marked for Review) just like the real CBT/OMR strategy.'
        ],
        revision_notes: [
          'Practice at least 10 full 200-question mocks in timed mode before 31 Jan 2027.'
        ]
      }
    ]
  },
  {
    slug: 'complete-final-revision-handbook',
    title: 'Complete Final Revision Handbook',
    title_te: 'సంపూర్ణ ఫైనల్ రివిజన్ హ్యాండ్‌బుక్',
    subtitle: 'All Formulas, Grammar Golden Rules, One-Liner GK & Last-15-Days Study Plan',
    subject: 'Final Revision',
    category: 'Revision Handbook',
    description: 'Your pocket-sized all-in-one revision guide for the final weeks before 31 January 2027: every Maths formula, English rule, Reasoning shortcut, and GS one-liner.',
    cover_theme: 'navy',
    display_order: 12,
    chapters: [
      {
        chapter_number: 1,
        title: 'Arithmetic Complete Formula Sheet',
        subtitle: 'Every formula from Fractions, Percentages, Profit-Loss, SI/CI, Time & Mensuration',
        estimated_minutes: 25,
        overview: 'Revise all Arithmetic formulas in 20 minutes before any mock test or on exam morning.',
        sections: [
          {
            id: 'fr-1-1',
            heading: '1.1 Master Arithmetic Formula Table',
            table: {
              headers: ['Chapter', 'Key Formula / Shortcut'],
              rows: [
                ['HCF & LCM', 'A × B = HCF × LCM | Fraction LCM = LCM(Num)/HCF(Den)'],
                ['Percentage', '% = (Part/Whole)×100 | Successive: a + b + ab/100'],
                ['Profit & Loss', 'Profit% = (Profit/CP)×100 | Discount% = (Discount/MP)×100'],
                ['SI & CI', 'SI = PRT/100 | 2-yr CI - SI = P(R/100)²'],
                ['Speed & Trains', 'km/h × 5/18 = m/s | Average Speed = 2xy/(x+y)'],
                ['Mensuration', 'Circle Area = πr² | Cylinder Vol = πr²h | Cone = ⅓πr²h | Sphere = ⁴⁄₃πr³']
              ]
            }
          }
        ],
        solved_examples: [],
        formulas: [
          { title: 'Squares 11–25 Quick Check', formula: '11²=121, 12²=144, 13²=169, 14²=196, 15²=225, 16²=256, 17²=289, 18²=324, 19²=361, 20²=400, 21²=441, 25²=625', note: 'Memorize up to 25²' }
        ],
        summary_points: ['Always check units before plugging numbers into any formula.'],
        revision_notes: ['Revise squares 1–25 and cubes 1–12 every morning.']
      },
      {
        chapter_number: 2,
        title: 'English Grammar Golden Rules Digest',
        subtitle: '20 unbreakable rules for Error Spotting, Fill-in-the-blanks & Voice/Narration',
        estimated_minutes: 20,
        overview: 'Quick recap of every high-frequency English grammar trap.',
        sections: [
          {
            id: 'fr-2-1',
            heading: '2.1 Golden Rules Rapid Check',
            body: '1. Uncountable nouns (advice, information, luggage, scenery, furniture) have NO plural.\n2. Police, cattle, people, scissors take PLURAL verbs; news, mathematics, innings take SINGULAR verbs.\n3. Senior, junior, superior, prefer take TO (not than).\n4. No sooner...than | Hardly/Scarcely...when | Lest...should.\n5. Since = point of time | For = duration.\n6. If + V1 ... will + V1 | If + had + V3 ... would have + V3.'
          }
        ],
        solved_examples: [],
        formulas: [],
        summary_points: ['Read the full sentence once after filling the blank to check sound and tense agreement.'],
        revision_notes: ['Did + V1 (never V2) | Let/Between + me/him/her/them.']
      },
      {
        chapter_number: 3,
        title: 'Reasoning Shortcuts & Diagram Templates',
        subtitle: 'EJOTY, Pythagoras triplets, Clock angle, and Venn diagram reminders',
        estimated_minutes: 15,
        overview: 'Fast visual checklist for all Reasoning chapters.',
        sections: [
          {
            id: 'fr-3-1',
            heading: '3.1 Reasoning Cheat Sheet',
            body: '• EJOTY = 5, 10, 15, 20, 25 | Opposite letter sum = 27.\n• Clock angle = |30H - 5.5M|.\n• Direction triplets: (3,4,5), (5,12,13), (8,15,17).\n• Morning shadow = West | Evening shadow = East.\n• Circular facing centre: Left = Clockwise, Right = Anti-clockwise.'
          }
        ],
        solved_examples: [],
        formulas: [],
        summary_points: ['Draw diagrams for Blood Relations, Directions, Seating, and Syllogism — never guess mentally.'],
        revision_notes: ['Total in row = Left + Right - 1.']
      },
      {
        chapter_number: 4,
        title: 'GS High-Yield One-Liners (History, Polity, Geography & Science)',
        subtitle: '100-second revision of must-remember facts across General Studies',
        estimated_minutes: 25,
        overview: 'Rapid-fire one-liners covering the highest-probability static GK facts.',
        sections: [
          {
            id: 'fr-4-1',
            heading: '4.1 Static GK Power One-Liners',
            body: '• Indus dockyard: Lothal | Satyameva Jayate: Mundaka Upanishad | First Buddhist Council: Rajagriha.\n• 42nd Amendment (1976): Added Socialist, Secular, Integrity + Fundamental Duties (Art 51A).\n• Art 17: Untouchability | Art 21A: Free Education | Art 32: 5 Writs | Art 280: Finance Commission | Art 324: Election Commission.\n• Highest AP Peak: Jindhagada (1,690 m) | AP Coastline: 974 km | Kolleru: Freshwater lake.\n• Universal Donor: O- | Universal Recipient: AB+ | Vitamin C: Ascorbic acid (Scurvy) | Blood pH: 7.4.'
          }
        ],
        solved_examples: [],
        formulas: [],
        summary_points: ['Combine these one-liners with your Personal Mistake Log daily.'],
        revision_notes: ['AP High Court: Nelapadu, Amaravati | ISRO SDSC-SHAR: Sriharikota, Tirupati dist.']
      },
      {
        chapter_number: 5,
        title: 'Countdown Study Plan to 31 January 2027',
        subtitle: 'Daily morning-to-night routine inside this app for guaranteed exam readiness',
        estimated_minutes: 15,
        overview: 'Follow this simple daily schedule inside AP CONSTABLE 2027 without needing any external books.',
        sections: [
          {
            id: 'fr-5-1',
            heading: '5.1 Your Daily All-In-One App Routine',
            body: '• **Morning (60 min)**: Open 1 Maths From Zero / Arithmetic lesson -> read Simple Example -> solve 5 Easy + 10 Exam Qs.\n• **Mid-day (60 min)**: Read 1 Digital Book chapter (English / Polity / History / AP GK) -> bookmark key points -> take Chapter Test.\n• **Evening (30 min)**: Read Daily Current Affairs & take the 20-Q CA Quiz.\n• **Night (45 min)**: Open Personal Revision Hub -> clear My Mistakes & review My Formula Book; take a 50-Q or 200-Q Mock Test every 3 days!'
          }
        ],
        solved_examples: [],
        formulas: [],
        summary_points: ['Consistency beats intensity: 3 hours daily inside one structured system beats 10 random videos.'],
        revision_notes: ['Target Date: 31 January 2027. Stay calm, steady, and consistent!']
      }
    ]
  }
];
