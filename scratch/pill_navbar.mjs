import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const pillNavCss = `${nl}    header {${nl}` +
  `      background: rgba(19, 21, 27, 0.85) !important;${nl}` +
  `      backdrop-filter: blur(14px) !important;${nl}` +
  `      -webkit-backdrop-filter: blur(14px) !important;${nl}` +
  `      border: 1px solid var(--border) !important;${nl}` +
  `      border-radius: 9999px !important;${nl}` +
  `      padding: 0.45rem 0.65rem !important;${nl}` +
  `      margin: 0.75rem auto !important;${nl}` +
  `      max-width: 1140px !important;${nl}` +
  `      width: calc(100% - 2rem) !important;${nl}` +
  `      position: sticky !important;${nl}` +
  `      top: 0.75rem !important;${nl}` +
  `      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.35) !important;${nl}` +
  `    }${nl}` +
  `    .header-brand-row {${nl}` +
  `      padding: 0.35rem 0.9rem !important;${nl}` +
  `      border-radius: 9999px !important;${nl}` +
  `      background: rgba(255, 255, 255, 0.04) !important;${nl}` +
  `      border: 1px solid var(--border) !important;${nl}` +
  `    }${nl}` +
  `    @media (max-width: 768px) {${nl}` +
  `      header {${nl}` +
  `        border-radius: 20px !important;${nl}` +
  `        width: calc(100% - 1rem) !important;${nl}` +
  `        margin: 0.5rem auto !important;${nl}` +
  `        top: 0.5rem !important;${nl}` +
  `      }${nl}` +
  `    }${nl}` +
  `    .kuis2-grid {`;

if (!c.includes('border-radius: 9999px !important;')) {
  c = c.replace('.kuis2-grid {', pillNavCss);
}

fs.writeFileSync(file, c);
console.log('Applied floating pill navbar to generate_index_html.mjs!');
