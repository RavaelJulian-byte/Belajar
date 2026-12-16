import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const burgerVisibleFix = `${nl}    @media (max-width: 767px) {${nl}` +
  `      #burgerBtn { display: inline-flex !important; flex-shrink: 0 !important; background: rgba(255,255,255,0.88) !important; color: var(--sora-navy) !important; border: 1px solid var(--sora-glow-bg) !important; }${nl}` +
  `    }${nl}  </style>`;

c = c.replace('  </style>', burgerVisibleFix);
fs.writeFileSync(file, c);
console.log('Enforced visible high-contrast #burgerBtn on mobile!');
