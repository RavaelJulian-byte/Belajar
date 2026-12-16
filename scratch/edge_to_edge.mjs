import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const edgeToEdge = `${nl}    /* Full-width Edge-to-Edge Layout (Mepet Pojok) */${nl}` +
  `    @media (min-width: 1024px) {${nl}` +
  `      main { max-width: 100% !important; width: 100% !important; margin: 0 !important; padding: 1.5rem 1.5rem 3rem 1.5rem !important; }${nl}` +
  `      header { max-width: 100% !important; width: calc(100% - 2rem) !important; margin: 0.75rem 1rem !important; }${nl}` +
  `      .header-inner { max-width: 100% !important; }${nl}` +
  `    }${nl}` +
  `    @media (min-width: 768px) and (max-width: 1023px) {${nl}` +
  `      main { max-width: 100% !important; width: 100% !important; margin: 0 !important; padding: 1.25rem 1rem 2.5rem 1rem !important; }${nl}` +
  `      header { max-width: 100% !important; width: calc(100% - 1.5rem) !important; margin: 0.5rem 0.75rem !important; }${nl}` +
  `    }${nl}` +
  `    @media (max-width: 767px) {${nl}` +
  `      main { max-width: 100% !important; width: 100% !important; margin: 0 !important; padding: 0.85rem 0.65rem 2rem 0.65rem !important; }${nl}` +
  `      header { max-width: 100% !important; width: calc(100% - 0.8rem) !important; margin: 0.4rem 0.4rem !important; }${nl}` +
  `    }${nl}` +
  `    .kuis2-grid {`;

c = c.replace('.kuis2-grid {', edgeToEdge);
fs.writeFileSync(file, c);
console.log('Applied full-width edge-to-edge layout!');
