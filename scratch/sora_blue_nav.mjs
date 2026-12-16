import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const soraBlueNav = `${nl}    /* Sora Blue Gradient Navbar */${nl}` +
  `    header {${nl}` +
  `      background: linear-gradient(90deg, #e2edff 0%, #68a4ff 22%, #0066ff 55%, #0047b3 100%) !important;${nl}` +
  `      border: 1px solid rgba(255, 255, 255, 0.75) !important;${nl}` +
  `      box-shadow: 0 8px 28px rgba(0, 102, 255, 0.25) !important;${nl}` +
  `    }${nl}` +
  `    .header-brand-row {${nl}` +
  `      background: rgba(255, 255, 255, 0.65) !important;${nl}` +
  `      border: 1px solid rgba(255, 255, 255, 0.85) !important;${nl}` +
  `      color: #0a1930 !important;${nl}` +
  `    }${nl}` +
  `    .header-brand-row * { color: #0a1930 !important; }${nl}` +
  `    #navLinks .btn-ghost {${nl}` +
  `      background: rgba(255, 255, 255, 0.14) !important;${nl}` +
  `      border: 1px solid rgba(255, 255, 255, 0.5) !important;${nl}` +
  `      color: #ffffff !important;${nl}` +
  `    }${nl}` +
  `    #navLinks .btn-ghost:hover {${nl}` +
  `      background: rgba(255, 255, 255, 0.26) !important;${nl}` +
  `      border-color: #ffffff !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-grid {`;

c = c.replace('.kuis2-grid {', soraBlueNav);
fs.writeFileSync(file, c);
console.log('Applied Sora blue gradient navbar!');
