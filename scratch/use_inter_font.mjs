import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

if (!c.includes('fonts.googleapis.com/css2?family=Inter')) {
  c = c.replace('</head>', `  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />${nl}</head>`);
}

const interOverride = `${nl}    /* Global Inter Font */${nl}` +
  `    body, h1, h2, h3, h4, p, button, input, select, textarea, .quiz-card h2, .kuis2-card h3, .hero-title {${nl}` +
  `      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-grid {`;

c = c.replace('.kuis2-grid {', interOverride);
fs.writeFileSync(file, c);
console.log('Applied Inter font globally!');
