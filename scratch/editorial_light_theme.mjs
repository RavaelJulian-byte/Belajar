import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const editorialTheme = `${nl}    /* Editorial Light-Mode Theme (Inspired by Modern SaaS Reference) */${nl}` +
  `    :root {${nl}` +
  `      --bg: #ffffff !important;${nl}` +
  `      --surface: #f7f7f5 !important;${nl}` +
  `      --surface-elevated: #ffffff !important;${nl}` +
  `      --border: #e5e5e2 !important;${nl}` +
  `      --text: #111111 !important;${nl}` +
  `      --text-muted: #555555 !important;${nl}` +
  `      --text-subtle: #777777 !important;${nl}` +
  `      --accent-gold: #111111 !important;${nl}` +
  `      --accent-gold-hover: #2b2b2b !important;${nl}` +
  `      --accent-gold-subtle: #f1f1ee !important;${nl}` +
  `      --accent-gold-border: #d4d4d0 !important;${nl}` +
  `      --success: #16a34a !important;${nl}` +
  `      --danger: #dc2626 !important;${nl}` +
  `    }${nl}` +
  `    body {${nl}` +
  `      background: #ffffff !important;${nl}` +
  `      background-image: none !important;${nl}` +
  `      color: #111111 !important;${nl}` +
  `    }${nl}` +
  `    h1, h2, h3 {${nl}` +
  `      font-family: Georgia, "Times New Roman", serif !important;${nl}` +
  `      letter-spacing: -0.02em !important;${nl}` +
  `      color: #111111 !important;${nl}` +
  `    }${nl}` +
  `    header {${nl}` +
  `      background: rgba(255, 255, 255, 0.9) !important;${nl}` +
  `      border: 1px solid #e5e5e2 !important;${nl}` +
  `      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05) !important;${nl}` +
  `    }${nl}` +
  `    .header-brand-row {${nl}` +
  `      background: #f4f4f1 !important;${nl}` +
  `      border: 1px solid #e5e5e2 !important;${nl}` +
  `      color: #111111 !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-card, .course-card, .mode-card, .quiz-card, .exp-card, .summary-donut-card {${nl}` +
  `      background: #f7f7f5 !important;${nl}` +
  `      border: 1px solid #e5e5e2 !important;${nl}` +
  `      border-radius: 20px !important;${nl}` +
  `      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.03) !important;${nl}` +
  `      color: #111111 !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-card:hover, .course-card:hover {${nl}` +
  `      background: #ffffff !important;${nl}` +
  `      border-color: #111111 !important;${nl}` +
  `      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.06) !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-card button:first-child, .btn-gold {${nl}` +
  `      background: #111111 !important;${nl}` +
  `      color: #ffffff !important;${nl}` +
  `      border-radius: 9999px !important;${nl}` +
  `      font-weight: 600 !important;${nl}` +
  `    }${nl}` +
  `    .btn-ghost {${nl}` +
  `      background: #ffffff !important;${nl}` +
  `      color: #111111 !important;${nl}` +
  `      border: 1px solid #d4d4d0 !important;${nl}` +
  `      border-radius: 9999px !important;${nl}` +
  `    }${nl}` +
  `    .btn-ghost:hover {${nl}` +
  `      background: #f1f1ee !important;${nl}` +
  `      border-color: #111111 !important;${nl}` +
  `    }${nl}` +
  `    .quiz-option-btn {${nl}` +
  `      background: #ffffff !important;${nl}` +
  `      border: 1px solid #e2e2df !important;${nl}` +
  `      color: #111111 !important;${nl}` +
  `      border-radius: 14px !important;${nl}` +
  `    }${nl}` +
  `    .quiz-option-btn:hover:not(:disabled) {${nl}` +
  `      background: #f4f4f1 !important;${nl}` +
  `      border-color: #111111 !important;${nl}` +
  `    }${nl}` +
  `    .quiz-card pre {${nl}` +
  `      background: #14161a !important;${nl}` +
  `      color: #f8fafc !important;${nl}` +
  `      border: 1px solid #27272a !important;${nl}` +
  `    }${nl}` +
  `    .kuis2-grid {`;

if (!c.includes('Editorial Light-Mode Theme')) {
  c = c.replace('.kuis2-grid {', editorialTheme);
}

fs.writeFileSync(file, c);
console.log('Applied Editorial Light-Mode Theme to generate_index_html.mjs!');
