import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const fixQuizMobile = `${nl}    /* Fix Quiz & Diktat Mobile Full-Width Stacking */${nl}` +
  `    @media (max-width: 767px) {${nl}` +
  `      main { display: block !important; width: 100% !important; box-sizing: border-box !important; }${nl}` +
  `      .quiz-grid, .diktat-grid { display: flex !important; flex-direction: column !important; gap: 1rem !important; width: 100% !important; }${nl}` +
  `      .quiz-card, .exp-card { width: 100% !important; box-sizing: border-box !important; }${nl}` +
  `      .btn-ghost { white-space: nowrap !important; }${nl}` +
  `    }${nl}` +
  `    .kuis2-grid {`;

c = c.replace('.kuis2-grid {', fixQuizMobile);
fs.writeFileSync(file, c);
console.log('Fixed mobile quiz & diktat full-width stacking!');
