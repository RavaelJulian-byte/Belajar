import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const motionCss = `${nl}    /* Continuous Ambient Motion Animations */${nl}` +
  `    @keyframes soraGradientFlow {${nl}` +
  `      0% { background-position: 0% 50%; }${nl}` +
  `      50% { background-position: 100% 50%; }${nl}` +
  `      100% { background-position: 0% 50%; }${nl}` +
  `    }${nl}` +
  `    @keyframes floatGentle {${nl}` +
  `      0%, 100% { transform: translateY(0px); }${nl}` +
  `      50% { transform: translateY(-6px); }${nl}` +
  `    }${nl}` +
  `    header {${nl}` +
  `      background-size: 200% 200% !important;${nl}` +
  `      animation: soraGradientFlow 10s ease infinite !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-card button:first-child:hover span:first-child {${nl}` +
  `      transform: translate(2px, -2px) scale(1.1);${nl}` +
  `      transition: transform 0.2s ease;${nl}` +
  `    }${nl}` +
  `    .kuis2-grid {`;

c = c.replace('.kuis2-grid {', motionCss);
fs.writeFileSync(file, c);
console.log('Added continuous ambient motion animations!');
