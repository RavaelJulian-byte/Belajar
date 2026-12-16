import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const slimNavCss = `${nl}    /* Slim Navbar & Single-Line Truncated Brand Title */${nl}` +
  `    header { padding: 0.3rem 0.55rem !important; }${nl}` +
  `    .header-brand-row { padding: 0.25rem 0.65rem !important; max-width: calc(100% - 52px) !important; overflow: hidden !important; }${nl}` +
  `    #brandTitle { white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; font-size: 0.9rem !important; display: block !important; max-width: 100% !important; }${nl}` +
  `  </style>`;

c = c.replace('  </style>', slimNavCss);
fs.writeFileSync(file, c);
console.log('Applied slim navbar and single-line truncated brand title!');
