import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const mobileUsability = `${nl}    /* Mobile Usability & Touch-Friendly Sizing (<= 767px) */${nl}` +
  `    @media (max-width: 767px) {${nl}` +
  `      h1, .hero-title { font-size: 1.7rem !important; line-height: 1.25 !important; }${nl}` +
  `      .kuis2-card, .course-card, .quiz-card, .exp-card { padding: 1rem !important; border-radius: 16px !important; }${nl}` +
  `      .kuis2-card span[style*="text-transform:uppercase"] { white-space: normal !important; font-size: 0.7rem !important; }${nl}` +
  `      .kuis2-card button, .btn-ghost, .btn-gold { min-height: 44px !important; font-size: 0.88rem !important; }${nl}` +
  `      .quiz-card h2 { font-size: 1.08rem !important; line-height: 1.5 !important; }${nl}` +
  `      .quiz-card pre { font-size: 0.78rem !important; padding: 0.75rem !important; }${nl}` +
  `      .quiz-option-btn { min-height: 50px !important; padding: 0.85rem 0.9rem !important; font-size: 0.9rem !important; }${nl}` +
  `      .mobile-quiz-nav button { min-height: 46px !important; font-size: 0.9rem !important; }${nl}` +
  `      .question-nav-grid { grid-template-columns: repeat(5, 1fr) !important; gap: 0.45rem !important; }${nl}` +
  `      .question-nav-grid button { min-height: 42px !important; font-size: 0.85rem !important; }${nl}` +
  `    }${nl}` +
  `    .kuis2-grid {`;

c = c.replace('.kuis2-grid {', mobileUsability);
fs.writeFileSync(file, c);
console.log('Applied mobile usability & touch-friendly sizing!');
