import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const uiuxPolish = `${nl}    body {${nl}` +
  `      background-image: radial-gradient(ellipse 80% 45% at 50% -5%, rgba(229, 168, 59, 0.07), transparent) !important;${nl}` +
  `      background-attachment: fixed !important;${nl}` +
  `    }${nl}` +
  `    .course-card, .mode-card, .quiz-option-btn, .btn-ghost {${nl}` +
  `      transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1) !important;${nl}` +
  `    }${nl}` +
  `    .course-card {${nl}` +
  `      border-radius: 12px !important;${nl}` +
  `      padding: 1.15rem !important;${nl}` +
  `    }${nl}` +
  `    .course-card:hover {${nl}` +
  `      transform: translateY(-2px) !important;${nl}` +
  `      border-color: rgba(255, 255, 255, 0.18) !important;${nl}` +
  `      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3) !important;${nl}` +
  `    }${nl}` +
  `    .quiz-option-btn:hover:not(:disabled) {${nl}` +
  `      background: rgba(255, 255, 255, 0.04) !important;${nl}` +
  `      border-color: rgba(255, 255, 255, 0.22) !important;${nl}` +
  `    }${nl}` +
  `    button:focus-visible {${nl}` +
  `      outline: 2px solid var(--accent-gold) !important;${nl}` +
  `      outline-offset: 2px !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-grid {`;

if (!c.includes('cubic-bezier(0.16, 1, 0.3, 1)')) {
  c = c.replace('.kuis2-grid {', uiuxPolish);
}

fs.writeFileSync(file, c);
console.log('Applied UI/UX polish to generate_index_html.mjs!');
