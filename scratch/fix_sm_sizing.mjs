import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const smSizingFix = `${nl}    /* Compact & Proportional sm (<= 767px) Margins, Question, Code/Image & Options */${nl}` +
  `    @media (max-width: 767px) {${nl}` +
  `      main { padding: 0.65rem 0.5rem 1.75rem 0.5rem !important; }${nl}` +
  `      .quiz-card, .exp-card { padding: 0.85rem 0.75rem !important; margin: 0 !important; border-radius: 14px !important; }${nl}` +
  `      .quiz-card h2 { font-size: 0.96rem !important; line-height: 1.45 !important; margin-bottom: 0.75rem !important; }${nl}` +
  `      .quiz-card pre { font-size: 0.74rem !important; padding: 0.65rem !important; margin: 0.5rem 0 0.85rem 0 !important; }${nl}` +
  `      .quiz-card img { max-width: 100% !important; height: auto !important; border-radius: 10px !important; }${nl}` +
  `      .quiz-option-btn { padding: 0.65rem 0.75rem !important; min-height: 42px !important; font-size: 0.84rem !important; gap: 0.5rem !important; border-radius: 10px !important; }${nl}` +
  `      .mobile-quiz-nav { margin-top: 0.85rem !important; gap: 0.5rem !important; }${nl}` +
  `      .mobile-quiz-nav button { padding: 0.55rem 0.75rem !important; min-height: 40px !important; font-size: 0.82rem !important; }${nl}` +
  `    }${nl}  </style>`;

c = c.replace('  </style>', smSizingFix);
fs.writeFileSync(file, c);
console.log('Applied compact sm margins and proportional question/answer sizing!');
