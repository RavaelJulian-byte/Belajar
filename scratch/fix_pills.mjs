import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const pillFix = `${nl}    /* Fix dark pill badges on light background */${nl}` +
  `    :root {${nl}` +
  `      --surface-card: #f1f1ee !important;${nl}` +
  `    }${nl}` +
  `    .hero-pills span, span[style*="var(--surface-card)"] {${nl}` +
  `      background: #f1f1ee !important;${nl}` +
  `      color: #333333 !important;${nl}` +
  `      border: 1px solid #e2e2df !important;${nl}` +
  `    }${nl}` +
  `    span[style*="PERSIAPAN"], span[style*="rgba(229, 168, 59"] {${nl}` +
  `      background: #fef3c7 !important;${nl}` +
  `      color: #92400e !important;${nl}` +
  `      border: 1px solid #fde68a !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-grid {`;

if (!c.includes('Fix dark pill badges on light background')) {
  c = c.replace('.kuis2-grid {', pillFix);
}

fs.writeFileSync(file, c);
console.log('Fixed pill badges for light mode!');
