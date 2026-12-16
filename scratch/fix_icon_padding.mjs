import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const iconPaddingFix = `${nl}    /* Icon & Badge Padding Alignment */${nl}` +
  `    .kuis2-card span[style*="text-transform:uppercase"], .hero-pills span, span[style*="var(--surface-card)"] {${nl}` +
  `      display: inline-flex !important;${nl}` +
  `      align-items: center !important;${nl}` +
  `      gap: 0.35rem !important;${nl}` +
  `      padding: 0.32rem 0.8rem !important;${nl}` +
  `      line-height: 1.25 !important;${nl}` +
  `      white-space: nowrap !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-card button, .btn-ghost, .btn-gold {${nl}` +
  `      display: inline-flex !important;${nl}` +
  `      align-items: center !important;${nl}` +
  `      justify-content: center !important;${nl}` +
  `      gap: 0.45rem !important;${nl}` +
  `      padding: 0.55rem 1.1rem !important;${nl}` +
  `      line-height: 1.25 !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-grid {`;

c = c.replace('.kuis2-grid {', iconPaddingFix);
fs.writeFileSync(file, c);
console.log('Fixed icon and badge padding alignment!');
