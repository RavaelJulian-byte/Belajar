import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const contrastFix = `${nl}    /* High-Contrast Light-Mode Readability Pass */${nl}` +
  `    :root {${nl}` +
  `      --text: #111111 !important;${nl}` +
  `      --text-muted: #404040 !important;${nl}` +
  `      --text-subtle: #555555 !important;${nl}` +
  `    }${nl}` +
  `    main, .quiz-card, .exp-card, .mode-card, .course-card, .summary-donut-card {${nl}` +
  `      color: #111111 !important;${nl}` +
  `    }${nl}` +
  `    .quiz-card pre, .quiz-card pre code {${nl}` +
  `      color: #f8fafc !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-card button:first-child, .kuis2-card button:first-child *, .btn-gold, .btn-gold * {${nl}` +
  `      color: #ffffff !important;${nl}` +
  `    }${nl}` +
  `    .question-nav-grid button {${nl}` +
  `      color: #111111 !important;${nl}` +
  `      border-color: #d4d4d0 !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-grid {`;

if (!c.includes('High-Contrast Light-Mode Readability Pass')) {
  c = c.replace('.kuis2-grid {', contrastFix);
}

fs.writeFileSync(file, c);
console.log('Applied high-contrast readability pass!');
