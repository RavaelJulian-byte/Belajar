import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const backBtnTop = `<div style="margin-bottom:1rem;"><button onclick="switchView('home')" class="btn-ghost" style="padding:0.45rem 1rem; font-size:0.84rem; font-weight:600; display:inline-flex; align-items:center; gap:0.4rem;">← Kembali</button></div>`;
const backBtnBottom = `<div style="margin-top:1.5rem; display:flex; justify-content:center;"><button onclick="switchView('home')" class="btn-ghost" style="padding:0.6rem 1.5rem; font-size:0.88rem; font-weight:600; display:inline-flex; align-items:center; gap:0.4rem;">← Kembali ke Beranda</button></div>`;

// Remove top back buttons
c = c.split(backBtnTop).join('');

// Add bottom back button before </main> in renderDiktatScreen & renderQuizScreen
// Find the last 2 occurrences of </main> in the file (which are Diktat and Quiz/Summary)
const diktatIdx = c.indexOf('function renderDiktatScreen(');
const diktatMainEnd = c.indexOf('</main>', diktatIdx);
if (diktatMainEnd !== -1) {
  c = c.slice(0, diktatMainEnd) + backBtnBottom + nl + '        ' + c.slice(diktatMainEnd);
}

const quizIdx = c.indexOf('function renderQuizScreen(');
const quizMainEnd = c.indexOf('</main>', quizIdx);
if (quizMainEnd !== -1) {
  c = c.slice(0, quizMainEnd) + backBtnBottom + nl + '        ' + c.slice(quizMainEnd);
}

// Put final mobile burger & quiz layout CSS right before </style> so nothing overrides it
const finalMobileCss = `${nl}    @media (max-width: 767px) {${nl}` +
  `      #burgerBtn { display: inline-flex !important; }${nl}` +
  `      #navLinks { display: none !important; }${nl}` +
  `      #navLinks.open { display: flex !important; flex-direction: column !important; width: 100% !important; padding-top: 0.5rem !important; }${nl}` +
  `      main { display: block !important; width: 100% !important; padding: 0.75rem 0.5rem 2rem 0.5rem !important; }${nl}` +
  `      .quiz-grid, .diktat-grid { display: flex !important; flex-direction: column !important; gap: 1rem !important; width: 100% !important; }${nl}` +
  `      .quiz-card, .exp-card { width: 100% !important; padding: 1rem !important; box-sizing: border-box !important; }${nl}` +
  `    }${nl}  </style>`;

c = c.replace('  </style>', finalMobileCss);
fs.writeFileSync(file, c);
console.log('Moved Back button to bottom and enforced mobile burger & layout CSS!');
