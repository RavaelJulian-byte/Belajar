import fs from 'fs';

const soraVars = `  --sora-navy: #00036E;
  --sora-dark: #00174F;
  --sora-primary: #0055CB;
  --sora-blue: #006AFE;
  --sora-electric: #0066FF;
  --sora-cyan: #5ED4FF;
  --sora-sky: #6EA8F6;
  --sora-sky-dark: #5093ED;
  --sora-ice: #E6F0FF;
  --sora-royal: #28338B;
  --sora-yellow: #FEE6B0;
  --sora-yellow-dark: #E5DC9C;
  --sora-lead: #004098;
  --sora-admin-bg: #00037A;
  --sora-admin-teal: #055787;
  --sora-card-from: #46B6FE;
  --sora-card-to: #1872E5;
  --sora-btn-from: #94C6FF;
  --sora-btn-via: #75B5F8;
  --sora-btn-to: #5BA5F8;
  --sora-mist: #F8FBFF;
  --sora-muted: #475569;
  --sora-border: #CBD5E1;
  --sora-glow-bg: #BFDBFE;
  --sora-sage: #B8C8BD;
  --sora-lavender: #86A5D2;`;

// 1. Update app/globals.css
let gcss = fs.readFileSync('app/globals.css', 'utf8');
if (!gcss.includes('--sora-navy:')) {
  gcss = gcss.replace(':root {', `:root {\n${soraVars}`);
  fs.writeFileSync('app/globals.css', gcss);
}

// 2. Update scratch/generate_index_html.mjs
const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const soraThemeBlock = `${nl}    /* Sora Design System Palette */${nl}` +
  `    :root {${nl}` +
  soraVars.split('\n').map(l => '  ' + l).join(nl) + nl +
  `      --bg: var(--sora-mist) !important;${nl}` +
  `      --surface: #ffffff !important;${nl}` +
  `      --surface-card: var(--sora-ice) !important;${nl}` +
  `      --border: var(--sora-border) !important;${nl}` +
  `      --text: var(--sora-dark) !important;${nl}` +
  `      --text-muted: var(--sora-muted) !important;${nl}` +
  `      --text-subtle: var(--sora-muted) !important;${nl}` +
  `      --accent-gold: var(--sora-primary) !important;${nl}` +
  `      --accent-gold-hover: var(--sora-navy) !important;${nl}` +
  `      --accent-gold-subtle: var(--sora-ice) !important;${nl}` +
  `      --accent-gold-border: var(--sora-sky) !important;${nl}` +
  `    }${nl}` +
  `    body { background: var(--sora-mist) !important; color: var(--sora-dark) !important; }${nl}` +
  `    header {${nl}` +
  `      background: linear-gradient(90deg, var(--sora-ice) 0%, var(--sora-sky) 25%, var(--sora-electric) 60%, var(--sora-primary) 100%) !important;${nl}` +
  `      border: 1px solid var(--sora-glow-bg) !important;${nl}` +
  `      box-shadow: 0 8px 28px rgba(0, 85, 203, 0.22) !important;${nl}` +
  `    }${nl}` +
  `    .header-brand-row { background: rgba(255, 255, 255, 0.78) !important; border: 1px solid var(--sora-glow-bg) !important; color: var(--sora-navy) !important; }${nl}` +
  `    .header-brand-row * { color: var(--sora-navy) !important; }${nl}` +
  `    .kuis2-card, .course-card, .mode-card, .quiz-card, .exp-card, .summary-donut-card {${nl}` +
  `      background: #ffffff !important;${nl}` +
  `      border: 1px solid var(--sora-border) !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-card:hover, .course-card:hover {${nl}` +
  `      border-color: var(--sora-blue) !important;${nl}` +
  `      box-shadow: 0 10px 28px rgba(0, 106, 254, 0.1) !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-card button:first-child, .btn-gold {${nl}` +
  `      background: linear-gradient(135deg, var(--sora-primary) 0%, var(--sora-electric) 100%) !important;${nl}` +
  `      color: #ffffff !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-grid {`;

c = c.replace('.kuis2-grid {', soraThemeBlock);
fs.writeFileSync(file, c);
console.log('Applied Sora CSS variables to globals.css and generate_index_html.mjs!');
