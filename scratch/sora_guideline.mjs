import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const soraGuidelineCompliance = `${nl}    /* Sora Design System Guideline Compliance */${nl}` +
  `    html, body { overflow-x: hidden !important; }${nl}` +
  `    h1, h2 { color: var(--sora-navy) !important; }${nl}` +
  `    @media (prefers-reduced-motion: reduce) {${nl}` +
  `      *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }${nl}` +
  `    }${nl}` +
  `    .kuis2-grid {`;

c = c.replace('.kuis2-grid {', soraGuidelineCompliance);
fs.writeFileSync(file, c);
console.log('Applied Sora Design System Guideline compliance!');
