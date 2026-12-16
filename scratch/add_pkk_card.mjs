import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const target = `<span>Diktat Materi UAS</span></button>${nl}                </div>${nl}              </div>`;
if (!c.includes(target)) {
  throw new Error('Card 3 target not found in generate_index_html.mjs');
}

const card4 = `${nl}${nl}              <!-- CARD 4: PREDIKSI UAS PKK (50 SOAL) -->${nl}` +
  `              <div class="kuis2-card" style="background:linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(16, 24, 22, 0.98) 100%); border:1.5px solid rgba(16, 185, 129, 0.35); border-radius:var(--radius-xl); padding:1.75rem; box-shadow:0 10px 35px rgba(0,0,0,0.3); display:flex; flex-direction:column; justify-content:space-between;">${nl}` +
  `                <div>${nl}` +
  `                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">${nl}` +
  `                    <span style="color:#34d399; font-family:var(--font-mono); font-size:0.78rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em;">🌐 PKK · SESUAI KISI-KISI UAS</span>${nl}` +
  `                    <span style="font-size:0.78rem; color:var(--text-subtle); font-family:var(--font-mono);">50 Soal Pilihan Ganda</span>${nl}` +
  `                  </div>${nl}` +
  `                  <h3 style="font-size:1.65rem; font-weight:600; color:var(--text); margin-bottom:0.75rem; line-height:1.3;">Prediksi UAS PKK (50 Soal)</h3>${nl}` +
  `                  <p style="font-size:0.9rem; line-height:1.6; color:var(--text-muted); margin-bottom:1.5rem;">Disusun sesuai Rekap Kisi-Kisi UAS COM60016 (6 Sub-CPMK): <strong>Sistem Komputer</strong>, <strong>BoK & KKNI</strong>, <strong>Computational, System & Critical Thinking</strong>, <strong>Emerging Tech (AI, IoT, Big Data 3V, Blockchain)</strong>, <strong>Social Engineering & UU PDP</strong>, serta <strong>Career Planning</strong>.</p>${nl}` +
  `                </div>${nl}` +
  `                <div style="display:flex; gap:0.75rem; flex-wrap:wrap; align-items:center;">${nl}` +
  `                  <button onclick="launchPkkUasDrill('quiz')" style="background:#10B981; color:#ffffff; border:none; padding:0.75rem 1.4rem; border-radius:var(--radius-md); font-size:0.88rem; font-weight:700; display:flex; align-items:center; gap:0.45rem; cursor:pointer;"><span>🚀</span> <span>Mulai Simulasi UAS PKK →</span></button>${nl}` +
  `                  <button onclick="launchPkkUasDrill('diktat')" class="btn-ghost" style="padding:0.75rem 1.15rem; border-radius:var(--radius-md); font-size:0.85rem; display:flex; align-items:center; gap:0.4rem; cursor:pointer;"><span>📖</span> <span>Diktat Materi PKK</span></button>${nl}` +
  `                </div>${nl}` +
  `              </div>`;

c = c.replace(target, target + card4);

const fnTarget = `function launchUASDrill(targetView = "quiz") {`;
const fnNew = `function launchPkkUasDrill(targetView = "quiz") {${nl}      const targetIdx = COURSES.findIndex(c => c.id === "pkk");${nl}      if (targetIdx !== -1) {${nl}        currentCourseIndex = targetIdx;${nl}        currentModuleKey = "uas_pkk";${nl}        currentQuestionIndex = 0;${nl}        switchView(targetView);${nl}      }${nl}    }${nl}${nl}    function launchUASDrill(targetView = "quiz") {`;

if (!c.includes(fnTarget)) {
  throw new Error('launchUASDrill not found');
}
c = c.replace(fnTarget, fnNew);

fs.writeFileSync(file, c);
console.log('Successfully added Card 4 (Prediksi UAS PKK) to generate_index_html.mjs');
