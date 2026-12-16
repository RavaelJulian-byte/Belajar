import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const finalPolish = `${nl}    /* Final Mobile & Desktop Component Polish */${nl}` +
  `    button:active { transform: scale(0.97) !important; transition: transform 0.1s ease !important; }${nl}` +
  `    .kuis2-card, .course-card, .mode-card, .quiz-card, .exp-card {${nl}` +
  `      box-shadow: 0 4px 18px rgba(0, 23, 79, 0.04) !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-card:hover, .course-card:hover {${nl}` +
  `      box-shadow: 0 12px 30px rgba(0, 102, 255, 0.12) !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-grid {`;

c = c.replace('.kuis2-grid {', finalPolish);
fs.writeFileSync(file, c);
console.log('Applied final mobile & desktop component polish!');
