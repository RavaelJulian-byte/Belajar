import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const tightSidePadding = `${nl}    /* Tight Side Padding (Mepet ke Samping) */${nl}` +
  `    main { max-width: 100% !important; width: 100% !important; margin: 0 !important; padding: 1.25rem 0.5rem 2.5rem 0.5rem !important; }${nl}` +
  `    header { max-width: 100% !important; width: calc(100% - 1rem) !important; margin: 0.5rem auto !important; }${nl}` +
  `    .kuis2-grid {`;

c = c.replace('.kuis2-grid {', tightSidePadding);
fs.writeFileSync(file, c);
console.log('Applied tight side padding!');
