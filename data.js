/**
 * Jamil's Learning Grove — Study Content Data
 * Edit this file whenever you upload a new PDF, add notes, or add practice questions.
 */
window.LIBRARY_DATA = [
  {
    id: 'history',
    title: 'History',
    subtitle: 'Chronicles of civilizations, empires, movements, and world heritage.',
    folder: 'history',
    accent: 'forest',
    icon: `<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h6"/><path d="M8 11h8"/></svg>`,
    groups: [
      {
        groupTitle: '',
        chapters: [
          { id: 'ancient-history', title: 'Ancient History' },
          { id: 'medieval-history', title: 'Medieval History' },
          { id: 'modern-history', title: 'Modern History' },
          { id: 'world-history', title: 'World History' },
          { id: 'history-other', title: 'Other' }
        ]
      }
    ]
  },
  {
    id: 'education',
    title: 'Education',
    subtitle: 'Philosophy, psychology, pedagogy, curriculum, research, and inclusive learning.',
    folder: 'education',
    accent: 'terracotta',
    icon: `<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-9"/><path d="M12 13c-4 0-7-3-7-7 4 0 7 3 7 7Z"/><path d="M12 10c4 0 7-3 7-7-4 0-7 3-7 7Z"/><path d="M7 22h10"/></svg>`,
    groups: [
      {
        groupTitle: '',
        chapters: [
          { id: 'philosophical-sociological-foundations', title: 'Philosophical & Sociological Foundations of Education' },
          { id: 'history-politics-economics-education', title: 'History, Politics & Economics of Education' },
          { id: 'learner-learning-process', title: 'Learner & Learning Process' },
          { id: 'teacher-education', title: 'Teacher Education' },
          { id: 'curriculum-studies', title: 'Curriculum Studies' },
          { id: 'research-in-education', title: 'Research in Education' },
          { id: 'pedagogy-andragogy-assessment', title: 'Pedagogy, Andragogy & Assessment' },
          { id: 'technology-in-education', title: 'Technology in & for Education' },
          { id: 'educational-management-leadership', title: 'Educational Management, Administration & Leadership' },
          { id: 'inclusive-education', title: 'Inclusive Education' },
          { id: 'education-other', title: 'Other' }
        ]
      }
    ]
  },
  {
    id: 'grammar',
    title: 'English Grammar',
    subtitle: 'Rules, usage, vocabulary, comprehension, and composition with clear exercises.',
    folder: 'grammar',
    accent: 'forest',
    icon: `<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>`,
    groups: [
      {
        groupTitle: 'Core Grammar & Sentence Foundations',
        chapters: [
          { id: 'parts-of-speech', title: 'Parts of Speech' },
          { id: 'articles-determiners', title: 'Articles & Determiners' },
          { id: 'prepositions', title: 'Prepositions & Appropriate Prepositions' },
          { id: 'tense-conjugation', title: 'Tense & Conjugation of Verbs', pdfUrl: 'tense-mind-map1.pdf' },
          { id: 'modal-non-finite-verbs', title: 'Modal & Non-Finite Verbs' },
          { id: 'subject-verb-agreement', title: 'Subject-Verb Agreement' },
          { id: 'voice-change', title: 'Voice Change' },
          { id: 'narration-change', title: 'Narration Change' },
          { id: 'sentence-structure-transformation', title: 'Sentence Structure, Clauses & Transformation' },
          { id: 'punctuation-capitalization', title: 'Punctuation & Capitalization' }
        ]
      },
      {
        groupTitle: 'Correct Usage & Error Analysis',
        chapters: [
          { id: 'spotting-correction-errors', title: 'Spotting & Correction of Errors' },
          { id: 'sentence-improvement', title: 'Sentence Improvement' },
          { id: 'fill-blanks-cloze-test', title: 'Fill in the Blanks & Cloze Test' }
        ]
      },
      {
        groupTitle: 'Vocabulary & Word Power',
        chapters: [
          { id: 'confusing-words-homophones', title: 'Confusing Words & Homophones' },
          { id: 'synonyms-antonyms', title: 'Synonyms & Antonyms' },
          { id: 'idioms-phrases', title: 'Idioms & Phrases' },
          { id: 'phrasal-verbs', title: 'Phrasal Verbs' },
          { id: 'one-word-substitution', title: 'One-Word Substitution' },
          { id: 'word-formation-affixes', title: 'Word Formation, Prefixes & Suffixes' },
          { id: 'foreign-phrases-collective-nouns', title: 'Foreign Phrases, Collective Nouns, Animal Sounds & Diminutives' }
        ]
      },
      {
        groupTitle: 'Verbal Logic & Comprehension',
        chapters: [
          { id: 'spelling-rules', title: 'Spelling Rules & Commonly Misspelled Words' },
          { id: 'para-jumbles', title: 'Para-Jumbles & Sentence Arrangement' },
          { id: 'sentence-paragraph-completion', title: 'Sentence & Paragraph Completion' },
          { id: 'word-pair-analogy', title: 'Word Pair & Word Analogy' },
          { id: 'reading-comprehension-grammar', title: 'Reading Comprehension' }
        ]
      },
      {
        groupTitle: 'Applied & Descriptive Writing',
        chapters: [
          { id: 'paragraph-essay-letter-precis', title: 'Paragraph, Essay, Letter & Précis Writing' }
        ]
      },
      {
        groupTitle: 'Additional Notes',
        chapters: [
          { id: 'grammar-other', title: 'Other' }
        ]
      }
    ]
  },
  {
    id: 'net-paper-1',
    title: 'NET Paper - 1',
    subtitle: 'Teaching, research, reasoning, communication, ICT, environment, and higher education.',
    folder: 'net-paper-1',
    accent: 'terracotta',
    icon: `<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    groups: [
      {
        groupTitle: '',
        chapters: [
          { id: 'teaching-aptitude', title: 'Teaching Aptitude' },
          { id: 'research-aptitude', title: 'Research Aptitude' },
          { id: 'reading-comprehension-p1', title: 'Reading Comprehension' },
          { id: 'communication', title: 'Communication' },
          { id: 'mathematical-reasoning', title: 'Mathematical Reasoning and Aptitude' },
          { id: 'logical-reasoning', title: 'Logical Reasoning' },
          { id: 'data-interpretation', title: 'Data Interpretation' },
          { id: 'ict', title: 'Information and Communication Technology' },
          { id: 'people-development-environment', title: 'People, Development and Environment' },
          { id: 'higher-education-system', title: 'Higher Education System' },
          { id: 'net-paper-1-other', title: 'Other' }
        ]
      }
    ]
  },
  {
    id: 'other-topics',
    title: 'Other Topics',
    subtitle: 'Psychology, sociology, philosophy, general knowledge, essays, and reflections.',
    folder: 'other-topics',
    accent: 'forest',
    icon: `<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 10c2-2 5-2 7 0 2-2 5-2 7 0"/><path d="M5 16c2-2 5-2 7 0 2-2 5-2 7 0"/></svg>`,
    groups: [
      {
        groupTitle: '',
        chapters: [
          { id: 'psychology', title: 'Psychology' },
          { id: 'sociology', title: 'Sociology' },
          { id: 'philosophy', title: 'Philosophy' },
          { id: 'general-knowledge', title: 'General Knowledge' },
          { id: 'essays', title: 'Essays' },
          { id: 'other-topics-other', title: 'Other' }
        ]
      }
    ]
  }
];

window.CHAPTER_CONTENT = {
  'ancient-history': {
    notes: [
      {
        heading: 'Overview of Ancient Indian Civilization',
        body: 'Ancient history traces the earliest human settlements from the Stone Age cultures through the urban planning of the Indus Valley Civilization (Harappa and Mohenjo-daro), the Vedic age, the rise of Mahajanapadas, Buddhism and Jainism, the Mauryan Empire, and the classical Gupta era.'
      },
      {
        heading: 'Key Themes to Study',
        bullets: [
          'Archaeological sources: inscriptions, coinage, pottery, and monument architecture.',
          'Urban layout, drainage systems, and trade networks of the Harappan sites.',
          'Social, economic, and philosophical shifts from Early to Later Vedic periods.',
          'Mauryan administration, Ashokan edicts, and the spread of Dhamma.'
        ]
      }
    ],
    files: [
      {
        title: 'Indus Valley & Vedic Period — Summary Notes',
        type: 'PDF Document',
        path: 'pdfs/history/ancient-history-notes.pdf',
        size: 'Sample File Path'
      },
      {
        title: 'Mauryan & Gupta Architecture — Visual Slides',
        type: 'Presentation',
        path: 'presentations/history/ancient-architecture.pdf',
        size: 'Sample File Path'
      }
    ],
    exercises: [
      {
        question: 'Which ancient site is renowned for its advanced dockyard structure during the Harappan Civilization?',
        options: ['Kalibangan', 'Lothal', 'Banawali', 'Rakhigarhi'],
        answerIndex: 1,
        explanation: 'Lothal, located in present-day Gujarat, featured a well-engineered tidal dockyard connecting the city to ancient maritime trade routes.'
      },
      {
        question: 'Most of Emperor Ashoka’s inscriptions were written in which script across the Indian subcontinent?',
        options: ['Devanagari', 'Brahmi', 'Grantha', 'Sharada'],
        answerIndex: 1,
        explanation: 'Brahmi was the primary script used for Ashokan Prakrit inscriptions across most of India, while Kharosthi was used in the northwest.'
      }
    ]
  },
  'philosophical-sociological-foundations': {
    notes: [
      {
        heading: 'Relationship Between Philosophy and Education',
        body: 'Philosophy provides the foundational aims, values, and worldview of education, while education serves as the dynamic, practical instrument through which philosophical ideals are realized in human life.'
      },
      {
        heading: 'Core Indian & Western Schools',
        bullets: [
          'Indian Schools: Sankhya, Yoga, Vedanta, Buddhism, and Jainism — emphasizing self-realization, discipline, and liberation.',
          'Western Schools: Idealism (ideas and values), Naturalism (nature and child-centric growth), Pragmatism (learning by doing and experience), and Existentialism (individual freedom and choice).',
          'Thinkers: Swami Vivekananda, Rabindranath Tagore, Mahatma Gandhi, Sri Aurobindo, Jiddu Krishnamurti, John Dewey, and Paulo Freire.'
        ]
      }
    ],
    files: [
      {
        title: 'Indian & Western Schools of Philosophy — Handout',
        type: 'PDF Document',
        path: 'pdfs/education/philosophical-foundations.pdf',
        size: 'Sample File Path'
      }
    ],
    exercises: [
      {
        question: 'Which educational philosophy strongly emphasizes "learning by doing" and testing truth through practical experience?',
        options: ['Idealism', 'Pragmatism', 'Perennialism', 'Scholasticism'],
        answerIndex: 1,
        explanation: 'Pragmatism, associated with thinkers like John Dewey, views experience, experimentation, and practical problem-solving as central to education.'
      }
    ]
  },
  'voice-change': {
    notes: [
      {
        heading: 'Active Voice vs. Passive Voice',
        body: 'In the Active Voice, the subject performs the action expressed by the verb. In the Passive Voice, the subject receives the action, shifting focus onto the action or the object.'
      },
      {
        heading: 'Essential Transformation Rules',
        bullets: [
          'The object of the active verb becomes the subject of the passive verb.',
          'Use the appropriate form of the auxiliary verb "be" matching the original tense, followed by the Past Participle (V3) of the main verb.',
          'Imperative sentences (orders/requests) often begin with "Let + object + be + V3" or "You are requested/ordered to...".',
          'Intransitive verbs (verbs without an object) generally cannot be changed into the passive voice.'
        ]
      }
    ],
    files: [
      {
        title: 'Complete Rules of Voice Change (Rules 1–20)',
        type: 'PDF Document',
        path: 'pdfs/grammar/voice-change-rules.pdf',
        size: 'Sample File Path'
      }
    ],
    exercises: [
      {
        question: 'Choose the correct passive form: "She writes a letter every Sunday."',
        options: [
          'A letter was written by her every Sunday.',
          'A letter is written by her every Sunday.',
          'A letter has been written by her every Sunday.',
          'A letter is being written by her every Sunday.'
        ],
        answerIndex: 1,
        explanation: 'Because the active sentence is in the Simple Present tense ("writes"), the passive structure uses "is + past participle (written)".'
      },
      {
        question: 'Choose the correct passive form: "Open the window."',
        options: [
          'Let the window be opened.',
          'The window is opened.',
          'Let the window opened.',
          'The window was being opened.'
        ],
        answerIndex: 0,
        explanation: 'Imperative commands with an object follow the pattern: Let + Object + be + Past Participle (V3).'
      }
    ]
  }
};
