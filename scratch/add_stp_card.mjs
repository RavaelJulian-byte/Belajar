import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const target = `<span>Diktat Materi PKK</span></button>${nl}                </div>${nl}              </div>`;
if (!c.includes(target)) {
  throw new Error('Card 4 target not found in generate_index_html.mjs');
}

const card5 = `${nl}${nl}              <!-- CARD 5: PREDIKSI UAS STP -->${nl}` +
  `              <div class="kuis2-card" style="background:#ffffff; border:1px solid var(--sora-border); border-radius:var(--radius-xl); padding:1.15rem 1.25rem; display:flex; flex-direction:column; justify-content:space-between;">${nl}` +
  `                <div>${nl}` +
  `                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; gap:0.5rem; flex-wrap:wrap;">${nl}` +
  `                    <span style="color:var(--sora-primary); background:var(--sora-ice); font-family:var(--font-mono); font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; padding:0.32rem 0.8rem; border-radius:9999px;">📊 STP · OPEN 1 A4 + KALKULATOR</span>${nl}` +
  `                    <span style="font-size:0.78rem; color:var(--text-subtle); font-family:var(--font-mono);">5 Paket Essay × 5 Bab</span>${nl}` +
  `                  </div>${nl}` +
  `                  <h3 style="font-size:1.15rem; font-weight:600; color:var(--text); margin-bottom:0.45rem; line-height:1.3;">Prediksi UAS STP (25 Soal Essay)</h3>${nl}` +
  `                </div>${nl}` +
  `                <div style="display:flex; gap:0.75rem; flex-wrap:wrap; align-items:center;">${nl}` +
  `                  <button onclick="launchStpUasDrill('quiz')" style="background:linear-gradient(135deg, var(--sora-primary), var(--sora-electric)); color:#ffffff; border:none; padding:0.55rem 1.1rem; border-radius:9999px; font-size:0.85rem; font-weight:700; display:inline-flex; align-items:center; gap:0.45rem; cursor:pointer;"><span>🚀</span> <span>Mulai</span></button>${nl}` +
  `                  <button onclick="launchStpUasDrill('diktat')" class="btn-ghost" style="padding:0.55rem 1.1rem; border-radius:9999px; font-size:0.85rem; display:inline-flex; align-items:center; gap:0.4rem; cursor:pointer;"><span>📖</span> <span>Cheat Sheet 1 Lembar A4</span></button>${nl}` +
  `                </div>${nl}` +
  `              </div>`;

if (!c.includes('launchStpUasDrill')) {
  c = c.replace(target, target + card5);
  const fnTarget = `function launchPkkUasDrill(targetView = "quiz") {`;
  const fnNew = `function launchStpUasDrill(targetView = "quiz") {${nl}      const targetIdx = COURSES.findIndex(c => c.id === "statprob");${nl}      if (targetIdx !== -1) {${nl}        currentCourseIndex = targetIdx;${nl}        currentModuleKey = "uas_stp";${nl}        currentQuestionIndex = 0;${nl}        switchView(targetView);${nl}      }${nl}    }${nl}${nl}    function launchPkkUasDrill(targetView = "quiz") {`;
  c = c.replace(fnTarget, fnNew);
}

fs.writeFileSync(file, c);
console.log('Added Prediksi UAS STP card to generate_index_html.mjs!');
