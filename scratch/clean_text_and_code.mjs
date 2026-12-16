import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

// 1. Hide verbose <p> inside .kuis2-card or make it ultra-short 1-line, and style <pre> cleanly
const extraCss = `${nl}    .kuis2-card p { display: none !important; }${nl}` +
  `    .quiz-card pre {${nl}` +
  `      background: #0d0f14 !important;${nl}` +
  `      border: 1px solid #232734 !important;${nl}` +
  `      border-radius: 8px !important;${nl}` +
  `      padding: 0.85rem 1rem !important;${nl}` +
  `      margin: 0.75rem 0 1.25rem 0 !important;${nl}` +
  `      font-size: 0.84rem !important;${nl}` +
  `      line-height: 1.55 !important;${nl}` +
  `      overflow-x: auto !important;${nl}` +
  `      max-width: 100% !important;${nl}` +
  `      width: 100% !important;${nl}` +
  `      box-sizing: border-box !important;${nl}` +
  `      white-space: pre !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-grid {`;

if (!c.includes('.kuis2-card p { display: none')) {
  c = c.replace('.kuis2-grid {', extraCss);
}

fs.writeFileSync(file, c);
console.log('Applied ultra-clean card text & <pre> code block styling!');
