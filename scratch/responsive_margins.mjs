import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const responsiveMargins = `${nl}    /* Responsive Margins & Spacing: lg (>=1024px), md (768px-1023px), sm (<=767px) */${nl}` +
  `    @media (min-width: 1024px) {${nl}` +
  `      main { max-width: 1140px !important; margin: 0 auto !important; padding: 2.25rem 2rem 4rem 2rem !important; }${nl}` +
  `      header { width: calc(100% - 4rem) !important; margin: 1rem auto !important; }${nl}` +
  `      .kuis2-grid, .courses-grid { gap: 1.25rem !important; }${nl}` +
  `    }${nl}` +
  `    @media (min-width: 768px) and (max-width: 1023px) {${nl}` +
  `      main { max-width: 100% !important; margin: 0 auto !important; padding: 1.75rem 1.5rem 3rem 1.5rem !important; }${nl}` +
  `      header { width: calc(100% - 2.5rem) !important; margin: 0.75rem auto !important; }${nl}` +
  `      .kuis2-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 1rem !important; }${nl}` +
  `      .courses-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 1rem !important; }${nl}` +
  `    }${nl}` +
  `    @media (max-width: 767px) {${nl}` +
  `      main { max-width: 100% !important; margin: 0 auto !important; padding: 1.15rem 1rem 2.5rem 1rem !important; }${nl}` +
  `      header { width: calc(100% - 1rem) !important; margin: 0.5rem auto !important; }${nl}` +
  `      .kuis2-grid, .courses-grid { grid-template-columns: 1fr !important; gap: 0.85rem !important; }${nl}` +
  `    }${nl}` +
  `    .kuis2-grid {`;

if (!c.includes('Responsive Margins & Spacing: lg')) {
  c = c.replace('.kuis2-grid {', responsiveMargins);
}

fs.writeFileSync(file, c);
console.log('Applied lg/md/sm responsive margins!');
