import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

// 1. Fix #navBrand class + borderRadius typo + #mainContainer flexDirection typo
c = c.replace(
  '<div id="navBrand" onclick="switchView(\'home\')" style="display:flex; align-items:center; gap:0.75rem; cursor:pointer;">',
  '<div id="navBrand" class="header-brand-row" onclick="switchView(\'home\')" style="display:flex; align-items:center; gap:0.6rem; cursor:pointer;">'
);
c = c.replace('borderRadius:6px;', 'border-radius:6px; flex-shrink:0;');
c = c.replace(
  '<div id="mainContainer" style="flex:1; display:flex; flexDirection:column;"></div>',
  '<div id="mainContainer" style="flex:1; display:flex; flex-direction:column; width:100%; min-width:0;"></div>'
);

// 2. Define toggleMobileMenu() and auto-close menu in switchView()
if (!c.includes('function toggleMobileMenu()')) {
  c = c.replace(
    'function switchView(view) {',
    `function toggleMobileMenu() {${nl}` +
    `      const nav = document.getElementById("navLinks");${nl}` +
    `      if (nav) nav.classList.toggle("open");${nl}` +
    `    }${nl}${nl}` +
    `    function switchView(view) {${nl}` +
    `      const nav = document.getElementById("navLinks");${nl}` +
    `      if (nav) nav.classList.remove("open");`
  );
}

// 3. Keep quiz brandTitle concise so desktop navbar never wraps
c = c.replace(
  /brandTitle\.innerHTML = `\\\$\{code\}[\s\S]*?`;/,
  'brandTitle.innerHTML = \\`\\${code} <span style="opacity:0.6">/</span> <span>Soal \\${currentQuestionIndex + 1}</span>\\`;'
);

// 4. Add "📝 5 Soal Essay" button to Card 5 + crisp button styling for Cheat Sheet A4
const card5QuizBtn = `<button onclick="launchStpUasDrill('quiz')" style="background:linear-gradient(135deg, var(--sora-primary), var(--sora-electric)); color:#ffffff; border:none; padding:0.55rem 1.1rem; border-radius:9999px; font-size:0.85rem; font-weight:700; display:inline-flex; align-items:center; gap:0.45rem; cursor:pointer;"><span>🚀</span> <span>Mulai</span></button>`;
if (!c.includes('onclick="launchStpEssayDrill()"')) {
  c = c.replace(
    card5QuizBtn,
    card5QuizBtn + `${nl}                  <button onclick="launchStpEssayDrill()" class="btn-ghost" style="padding:0.55rem 1.1rem; border-radius:9999px; font-size:0.85rem; font-weight:600; display:inline-flex; align-items:center; gap:0.4rem; cursor:pointer;"><span>📝</span> <span>5 Soal Essay</span></button>`
  );
}
c = c.replace(
  `style="background:var(--sora-yellow); color:var(--sora-navy); border:1px solid var(--sora-yellow-dark); padding:0.55rem 1.1rem; border-radius:9999px; font-size:0.85rem; font-weight:700; display:inline-flex; align-items:center; gap:0.4rem; cursor:pointer;"`,
  `style="background:#FEE6B0; color:#00036E; border:1.5px solid #d4b85c; padding:0.55rem 1.1rem; border-radius:9999px; font-size:0.85rem; font-weight:700; display:inline-flex; align-items:center; gap:0.4rem; cursor:pointer;"`
);

// 5. Define renderCheatsheetA4Screen(container) right before renderSummaryScreen
if (!c.includes('function renderCheatsheetA4Screen(container)')) {
  const sumTarget = 'function renderSummaryScreen(container, course, code, questions) {';
  if (!c.includes(sumTarget)) throw new Error('renderSummaryScreen signature not found');
  const cheatsheetFn = `function renderCheatsheetA4Screen(container) {${nl}` +
    `      container.innerHTML = \\\`${nl}` +
    `        <main style="max-width:860px; margin:0 auto; width:100%; padding:1rem 0.75rem 3rem 0.75rem; box-sizing:border-box;">${nl}` +
    `          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; flex-wrap:wrap; margin-bottom:1.25rem;">${nl}` +
    `            <button onclick="switchView('home')" class="btn-ghost" style="padding:0.5rem 1.1rem; font-size:0.85rem; font-weight:600;">← Kembali</button>${nl}` +
    `            <button onclick="window.print()" class="btn-gold" style="padding:0.5rem 1.15rem; font-size:0.85rem; font-weight:700;">🖨️ Cetak / Print A4</button>${nl}` +
    `          </div>${nl}${nl}` +
    `          <div class="quiz-card" style="background:#ffffff; border:1px solid var(--sora-border); border-radius:var(--radius-xl); padding:1.5rem;">${nl}` +
    `            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; border-bottom:1px solid var(--sora-border); padding-bottom:1rem; margin-bottom:1.25rem;">${nl}` +
    `              <div>${nl}` +
    `                <span style="background:#FEE6B0; color:#00036E; border:1px solid #d4b85c; font-family:var(--font-mono); font-size:0.72rem; font-weight:700; padding:0.25rem 0.65rem; border-radius:9999px; display:inline-block;">OPEN 1 LEMBAR A4 · KALKULATOR</span>${nl}` +
    `                <h1 style="font-size:1.5rem; font-weight:700; color:var(--sora-navy); margin:0.5rem 0 0 0;">Cheat Sheet Ringkas UAS STP</h1>${nl}` +
    `              </div>${nl}` +
    `              <span style="font-size:0.8rem; color:var(--sora-muted); font-family:var(--font-mono);">5 Pokok Bahasan Inti</span>${nl}` +
    `            </div>${nl}${nl}` +
    `            <div style="display:grid; gap:0.9rem;">${nl}` +
    `              <div style="background:var(--sora-mist); border:1px solid var(--sora-border); border-radius:12px; padding:1rem;">${nl}` +
    `                <div style="font-weight:700; color:var(--sora-navy); margin-bottom:0.35rem;">1. Pencacahan & Kombinatorika</div>${nl}` +
    `                <div style="font-family:var(--font-mono); font-size:0.82rem; color:var(--sora-dark); line-height:1.6;">• Urutan penting (jabatan/kode): P(n,r) = n! / (n - r)!<br/>• Unsur sama: n! / (n₁! · n₂! · ...)<br/>• Duduk melingkar (siklis): (n - 1)!<br/>• Urutan bebas (tim/kelompok): C(n,r) = n! / [r! (n - r)!]</div>${nl}` +
    `              </div>${nl}${nl}` +
    `              <div style="background:var(--sora-mist); border:1px solid var(--sora-border); border-radius:12px; padding:1rem;">${nl}` +
    `                <div style="font-weight:700; color:var(--sora-navy); margin-bottom:0.35rem;">2. Teori Peluang</div>${nl}` +
    `                <div style="font-family:var(--font-mono); font-size:0.82rem; color:var(--sora-dark); line-height:1.6;">• P(A) = n(A) / n(S) &nbsp;|&nbsp; Komplemen: P(A') = 1 - P(A)<br/>• Gabungan: P(A ∪ B) = P(A) + P(B) - P(A ∩ B)<br/>• Saling bebas (independen): P(A ∩ B) = P(A) × P(B)<br/>• Bersyarat: P(A | B) = P(A ∩ B) / P(B)</div>${nl}` +
    `              </div>${nl}${nl}` +
    `              <div style="background:var(--sora-mist); border:1px solid var(--sora-border); border-radius:12px; padding:1rem;">${nl}` +
    `                <div style="font-weight:700; color:var(--sora-navy); margin-bottom:0.35rem;">3. Teorema Bayes</div>${nl}` +
    `                <div style="font-family:var(--font-mono); font-size:0.82rem; color:var(--sora-dark); line-height:1.6;">• P(Aᵢ | B) = [ P(Aᵢ) · P(B | Aᵢ) ] / P(B)<br/>• Peluang Total: P(B) = Σ [ P(Aⱼ) · P(B | Aⱼ) ]<br/>• Trik tulis: Kalikan tiap cabang dulu → jumlahkan semua jadi penyebut → bagi cabang yang ditanya.</div>${nl}` +
    `              </div>${nl}${nl}` +
    `              <div style="background:var(--sora-mist); border:1px solid var(--sora-border); border-radius:12px; padding:1rem;">${nl}` +
    `                <div style="font-weight:700; color:var(--sora-navy); margin-bottom:0.35rem;">4. Regresi Linier Sederhana (Ŷ = a + bX)</div>${nl}` +
    `                <div style="font-family:var(--font-mono); font-size:0.82rem; color:var(--sora-dark); line-height:1.6;">• b = [ n·ΣXY - (ΣX)(ΣY) ] / [ n·ΣX² - (ΣX)² ]<br/>• a = (ΣY - b·ΣX) / n &nbsp;atau&nbsp; a = Ȳ - b·X̄<br/>• Catatan: Buat tabel 5 kolom (X, Y, X², Y², XY) lalu jumlahkan ke bawah.</div>${nl}` +
    `              </div>${nl}${nl}` +
    `              <div style="background:var(--sora-mist); border:1px solid var(--sora-border); border-radius:12px; padding:1rem;">${nl}` +
    `                <div style="font-weight:700; color:var(--sora-navy); margin-bottom:0.35rem;">5. Korelasi & Koefisien Determinasi</div>${nl}` +
    `                <div style="font-family:var(--font-mono); font-size:0.82rem; color:var(--sora-dark); line-height:1.6;">• Pearson r = [ n·ΣXY - (ΣX)(ΣY) ] / √( [n·ΣX² - (ΣX)²] · [n·ΣY² - (ΣY)²] )<br/>• Rentang: -1 ≤ r ≤ +1 (tanda + searah, - berlawanan; |r| ≥ 0,8 sangat kuat)<br/>• Determinasi: R² = r² × 100% &nbsp;|&nbsp; Spearman: ρ = 1 - [ 6·Σdᵢ² ] / [ n(n² - 1) ]</div>${nl}` +
    `              </div>${nl}` +
    `            </div>${nl}` +
    `          </div>${nl}` +
    `        </main>${nl}` +
    `      \\\`;${nl}` +
    `    }${nl}${nl}` +
    `    ` + sumTarget;
  c = c.replace(sumTarget, cheatsheetFn);
}

// 6. Add gap to Navigasi soal header row
c = c.replace(
  '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">\r\n                  <span style="font-size:0.95rem; font-weight:700; color:var(--text);">Navigasi soal</span>',
  '<div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; width:100%; margin-bottom:1rem;">\r\n                  <span style="font-size:0.95rem; font-weight:700; color:var(--text);">Navigasi soal</span>'
);
c = c.replace(
  '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">\n                  <span style="font-size:0.95rem; font-weight:700; color:var(--text);">Navigasi soal</span>',
  '<div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; width:100%; margin-bottom:1rem;">\n                  <span style="font-size:0.95rem; font-weight:700; color:var(--text);">Navigasi soal</span>'
);

// 7. Add authoritative mobile & desktop CSS overrides right before </style>
const finalOverrides = `${nl}    /* Authoritative QA Bugfixes: Header 1-Row & Anti-Overflow Quiz/Pre */${nl}` +
  `    @media (min-width: 768px) {${nl}` +
  `      .header-inner { display: flex !important; flex-direction: row !important; flex-wrap: nowrap !important; align-items: center !important; justify-content: space-between !important; gap: 1rem !important; width: 100% !important; }${nl}` +
  `      #navBrand, .header-brand-row { flex: 0 1 auto !important; min-width: 0 !important; max-width: 55% !important; }${nl}` +
  `      #navLinks { flex-shrink: 0 !important; flex-wrap: nowrap !important; }${nl}` +
  `    }${nl}` +
  `    @media (max-width: 767px) {${nl}` +
  `      .header-inner { display: flex !important; flex-direction: row !important; flex-wrap: wrap !important; align-items: center !important; justify-content: space-between !important; gap: 0.45rem !important; width: 100% !important; }${nl}` +
  `      #navBrand, .header-brand-row { flex: 1 1 auto !important; min-width: 0 !important; max-width: calc(100% - 50px) !important; width: auto !important; }${nl}` +
  `      #burgerBtn { display: inline-flex !important; flex-shrink: 0 !important; width: 38px !important; height: 38px !important; }${nl}` +
  `      #navLinks { display: none !important; width: 100% !important; flex-direction: column !important; gap: 0.4rem !important; padding-top: 0.45rem !important; }${nl}` +
  `      #navLinks.open { display: flex !important; }${nl}` +
  `      #navLinks button { width: 100% !important; justify-content: flex-start !important; }${nl}` +
  `      main { display: block !important; width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; overflow-x: hidden !important; }${nl}` +
  `      .quiz-grid, .diktat-grid { display: flex !important; flex-direction: column !important; gap: 1rem !important; width: 100% !important; max-width: 100% !important; min-width: 0 !important; }${nl}` +
  `      .quiz-grid > div, .diktat-grid > div { min-width: 0 !important; max-width: 100% !important; width: 100% !important; box-sizing: border-box !important; }${nl}` +
  `      .quiz-card, .exp-card { width: 100% !important; max-width: 100% !important; min-width: 0 !important; box-sizing: border-box !important; overflow-x: hidden !important; }${nl}` +
  `      .quiz-card pre { display: block !important; width: 100% !important; max-width: 100% !important; overflow-x: auto !important; -webkit-overflow-scrolling: touch !important; box-sizing: border-box !important; }${nl}` +
  `    }${nl}  </style>`;

c = c.replace('  </style>', finalOverrides);
fs.writeFileSync(file, c);
console.log('Applied all QA bugfixes to generate_index_html.mjs!');
