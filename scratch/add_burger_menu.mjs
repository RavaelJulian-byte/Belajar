import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

// 1. Add burger button next to brand row inside header-inner
const navTarget = `<div id="navLinks"`;
const burgerBtn = `<button id="burgerBtn" onclick="toggleMobileMenu()" aria-label="Menu" style="display:none; align-items:center; justify-content:center; width:40px; height:40px; border-radius:9999px; background:rgba(255,255,255,0.22); border:1px solid rgba(255,255,255,0.6); color:#ffffff; font-size:1.2rem; cursor:pointer;">☰</button>${nl}      <div id="navLinks"`;

if (!c.includes('id="burgerBtn"')) {
  c = c.replace(navTarget, burgerBtn);
}

// 2. Add mobile burger CSS
const burgerCss = `${nl}    /* Mobile Hamburger Menu */${nl}` +
  `    @media (max-width: 767px) {${nl}` +
  `      .header-inner { flex-direction: row !important; flex-wrap: wrap !important; align-items: center !important; justify-content: space-between !important; gap: 0.5rem !important; }${nl}` +
  `      #burgerBtn { display: inline-flex !important; }${nl}` +
  `      #navLinks { display: none !important; width: 100% !important; flex-direction: column !important; gap: 0.4rem !important; padding-top: 0.5rem !important; }${nl}` +
  `      #navLinks.open { display: flex !important; }${nl}` +
  `      #navLinks button { width: 100% !important; justify-content: flex-start !important; }${nl}` +
  `    }${nl}` +
  `    .kuis2-grid {`;

if (!c.includes('Mobile Hamburger Menu')) {
  c = c.replace('.kuis2-grid {', burgerCss);
}

// 3. Add toggleMobileMenu() JS function and close menu on switchView
const switchTarget = `function switchView(v) {`;
const toggleFn = `function toggleMobileMenu() {${nl}` +
  `      const nav = document.getElementById("navLinks");${nl}` +
  `      if (nav) nav.classList.toggle("open");${nl}` +
  `    }${nl}${nl}` +
  `    function switchView(v) {${nl}` +
  `      const nav = document.getElementById("navLinks");${nl}` +
  `      if (nav) nav.classList.remove("open");`;

if (!c.includes('function toggleMobileMenu()')) {
  c = c.replace(switchTarget, toggleFn);
}

fs.writeFileSync(file, c);
console.log('Added mobile hamburger menu!');
