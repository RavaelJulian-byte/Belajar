import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const cssTarget = `.kuis2-grid {`;
const cssInject = `.kuis2-card {${nl}` +
  `      background: #13151b !important;${nl}` +
  `      border: 1px solid #232734 !important;${nl}` +
  `      border-radius: 12px !important;${nl}` +
  `      padding: 1.15rem 1.25rem !important;${nl}` +
  `      box-shadow: 0 4px 20px rgba(0,0,0,0.25) !important;${nl}` +
  `      transition: border-color 0.18s ease, transform 0.18s ease !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-card:hover {${nl}` +
  `      border-color: #353b4e !important;${nl}` +
  `      transform: translateY(-2px);${nl}` +
  `    }${nl}` +
  `    .kuis2-card h3 {${nl}` +
  `      font-size: 1.15rem !important;${nl}` +
  `      font-weight: 600 !important;${nl}` +
  `      margin-bottom: 0.45rem !important;${nl}` +
  `      letter-spacing: -0.01em;${nl}` +
  `    }${nl}` +
  `    .kuis2-card p {${nl}` +
  `      font-size: 0.82rem !important;${nl}` +
  `      line-height: 1.5 !important;${nl}` +
  `      margin-bottom: 1rem !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-card button {${nl}` +
  `      padding: 0.52rem 0.95rem !important;${nl}` +
  `      font-size: 0.8rem !important;${nl}` +
  `      border-radius: 8px !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-grid {`;

if (!c.includes('.kuis2-card:hover')) {
  c = c.replace(cssTarget, cssInject);
}

// Make grid more compact (2 columns on desktop, tighter gap)
c = c.replace('grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));', 'grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));');

fs.writeFileSync(file, c);
console.log('Updated generate_index_html.mjs with compact, clean UI!');
