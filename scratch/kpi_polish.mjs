import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const kpiPolish = `${nl}    /* KPI Dashboard Design Polish: tabular-nums & crisp progress bars */${nl}` +
  `    .summary-donut-card, .card-hover-fx, .quiz-card {${nl}` +
  `      font-variant-numeric: tabular-nums !important;${nl}` +
  `    }${nl}` +
  `    .card-hover-fx div[style*="height:3px"] {${nl}` +
  `      height: 6px !important;${nl}` +
  `      border-radius: 9999px !important;${nl}` +
  `      background: var(--sora-ice) !important;${nl}` +
  `    }${nl}` +
  `    .card-hover-fx div[style*="height:100%"] {${nl}` +
  `      background: linear-gradient(90deg, var(--sora-primary), var(--sora-cyan)) !important;${nl}` +
  `      border-radius: 9999px !important;${nl}` +
  `      transition: width 0.4s ease !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-grid {`;

c = c.replace('.kuis2-grid {', kpiPolish);
fs.writeFileSync(file, c);
console.log('Applied KPI Dashboard Design polish!');
