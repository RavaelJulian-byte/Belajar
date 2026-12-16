import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const unifiedSerif = `${nl}    /* Unified Editorial Serif Font Across Entire Website */${nl}` +
  `    body, h1, h2, h3, h4, p, button, input, select, textarea, .quiz-card h2, .kuis2-card h3 {${nl}` +
  `      font-family: Georgia, "Times New Roman", serif !important;${nl}` +
  `    }${nl}` +
  `    pre, code, .font-mono {${nl}` +
  `      font-family: var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-grid {`;

if (!c.includes('Unified Editorial Serif Font Across Entire Website')) {
  c = c.replace('.kuis2-grid {', unifiedSerif);
}

fs.writeFileSync(file, c);
console.log('Applied unified editorial serif font across entire website!');
