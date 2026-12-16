import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

// 1. Add distinct button "📄 Cheat Sheet A4" on Card 5 (replacing/separating from Diktat button)
const oldCard5Btn = `<button onclick="launchStpUasDrill('diktat')" class="btn-ghost" style="padding:0.55rem 1.1rem; border-radius:9999px; font-size:0.85rem; display:inline-flex; align-items:center; gap:0.4rem; cursor:pointer;"><span>📖</span> <span>Cheat Sheet 1 Lembar A4</span></button>`;
const newCard5Btns = `<button onclick="switchView('cheatsheet_a4')" style="background:var(--sora-yellow); color:var(--sora-navy); border:1px solid var(--sora-yellow-dark); padding:0.55rem 1.1rem; border-radius:9999px; font-size:0.85rem; font-weight:700; display:inline-flex; align-items:center; gap:0.4rem; cursor:pointer;"><span>📄</span> <span>Cheat Sheet A4</span></button>${nl}` +
  `                  <button onclick="launchStpUasDrill('diktat')" class="btn-ghost" style="padding:0.55rem 1.1rem; border-radius:9999px; font-size:0.85rem; display:inline-flex; align-items:center; gap:0.4rem; cursor:pointer;"><span>📖</span> <span>Materi STP</span></button>`;

if (!c.includes(oldCard5Btn)) {
  throw new Error('oldCard5Btn not found');
}
c = c.replace(oldCard5Btn, newCard5Btns);

// 2. Wire `cheatsheet_a4` in renderView()
const renderViewTarget = `else if (currentView === "summary") {`;
const renderViewReplacement = `else if (currentView === "cheatsheet_a4") {${nl}        renderCheatsheetA4Screen(container);${nl}      } else if (currentView === "summary") {`;
if (!c.includes('renderCheatsheetA4Screen')) {
  c = c.replace(renderViewTarget, renderViewReplacement);
}

// 3. Add renderCheatsheetA4Screen(container) function right before renderSummaryScreen
const summaryFnTarget = `function renderSummaryScreen(container, course, code) {`;
const cheatsheetFn = `function renderCheatsheetA4Screen(container) {${nl}` +
  `      container.innerHTML = \\\`${nl}` +
  `        <main style="max-width:860px; margin:0 auto; width:100%; padding:1rem 0.75rem 3rem 0.75rem;">${nl}` +
  `          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; flex-wrap:wrap; margin-bottom:1.25rem;">${nl}` +
  `            <button onclick="switchView('home')" class="btn-ghost" style="padding:0.5rem 1.1rem; font-size:0.85rem; font-weight:600;">← Kembali</button>${nl}` +
  `            <button onclick="window.print()" class="btn-gold" style="padding:0.5rem 1.15rem; font-size:0.85rem; font-weight:700;">🖨️ Cetak / Print A4</button>${nl}` +
  `          </div>${nl}${nl}` +
  `          <div class="quiz-card" style="background:#ffffff; border:1px solid var(--sora-border); border-radius:var(--radius-xl); padding:1.5rem;">${nl}` +
  `            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; border-bottom:1px solid var(--sora-border); padding-bottom:1rem; margin-bottom:1.25rem;">${nl}` +
  `              <div>${nl}` +
  `                <span style="background:var(--sora-yellow); color:var(--sora-navy); font-family:var(--font-mono); font-size:0.72rem; font-weight:700; padding:0.25rem 0.65rem; border-radius:9999px;">OPEN 1 LEMBAR A4 · KALKULATOR</span>${nl}` +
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
  `    function renderSummaryScreen(container, course, code) {`;

c = c.replace(summaryFnTarget, cheatsheetFn);
fs.writeFileSync(file, c);
console.log('Added dedicated Cheat Sheet A4 page and distinct button to generate_index_html.mjs!');
