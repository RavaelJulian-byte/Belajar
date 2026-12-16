import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const typoAndColorFix = `${nl}    /* Typography & Color Harmony Refinement */${nl}` +
  `    body {${nl}` +
  `      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;${nl}` +
  `      -webkit-font-smoothing: antialiased !important;${nl}` +
  `      line-height: 1.6 !important;${nl}` +
  `    }${nl}` +
  `    h1, .hero-title {${nl}` +
  `      font-family: Georgia, "Times New Roman", serif !important;${nl}` +
  `      font-weight: 700 !important;${nl}` +
  `      line-height: 1.22 !important;${nl}` +
  `    }${nl}` +
  `    h2, h3, .quiz-card h2 {${nl}` +
  `      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;${nl}` +
  `      font-weight: 600 !important;${nl}` +
  `      line-height: 1.45 !important;${nl}` +
  `    }${nl}` +
  `    .quiz-card h2 {${nl}` +
  `      font-size: 1.15rem !important;${nl}` +
  `      color: #111111 !important;${nl}` +
  `    }${nl}` +
  `    /* High-contrast accessible badge colors on light surface */${nl}` +
  `    .kuis2-card:nth-child(1) span[style*="text-transform:uppercase"] { color: #b45309 !important; background: #fef3c7; padding: 0.25rem 0.65rem; border-radius: 9999px; }${nl}` +
  `    .kuis2-card:nth-child(2) span[style*="text-transform:uppercase"] { color: #0e7490 !important; background: #cffafe; padding: 0.25rem 0.65rem; border-radius: 9999px; }${nl}` +
  `    .kuis2-card:nth-child(3) span[style*="text-transform:uppercase"] { color: #6d28d9 !important; background: #ede9fe; padding: 0.25rem 0.65rem; border-radius: 9999px; }${nl}` +
  `    .kuis2-card:nth-child(4) span[style*="text-transform:uppercase"] { color: #047857 !important; background: #d1fae5; padding: 0.25rem 0.65rem; border-radius: 9999px; }${nl}` +
  `    .kuis2-grid {`;

if (!c.includes('Typography & Color Harmony Refinement')) {
  c = c.replace('.kuis2-grid {', typoAndColorFix);
}

fs.writeFileSync(file, c);
console.log('Applied typography & color harmony refinement!');
