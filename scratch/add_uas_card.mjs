import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const target = `<span>Cheat Sheet OOP</span>${nl}                  </button>${nl}                </div>${nl}              </div>${nl}            </div>`;

if (!c.includes(target)) {
  throw new Error('Target not found');
}

const card3 = `${nl}${nl}              <!-- CARD 3: PREDIKSI BOCORAN UAS PEMDAS -->${nl}` +
  `              <div class="kuis2-card" style="background:linear-gradient(135deg, rgba(139, 92, 246, 0.08) 0%, rgba(18, 18, 24, 0.98) 100%); border:1.5px solid rgba(139, 92, 246, 0.35); border-radius:var(--radius-xl); padding:1.75rem; box-shadow:0 10px 35px rgba(0,0,0,0.3); display:flex; flex-direction:column; justify-content:space-between;">${nl}` +
  `                <div>${nl}` +
  `                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">${nl}` +
  `                    <span style="color:#a78bfa; font-family:var(--font-mono); font-size:0.78rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em;">🎓 PEMDAS · UAS FINAL</span>${nl}` +
  `                    <span style="font-size:0.78rem; color:var(--text-subtle); font-family:var(--font-mono);">50 Soal Bocoran UAS</span>${nl}` +
  `                  </div>${nl}` +
  `                  <h3 style="font-size:1.65rem; font-weight:600; color:var(--text); margin-bottom:0.75rem; line-height:1.3;">Prediksi Bocoran UAS Pemdas (50 Soal)</h3>${nl}` +
  `                  <p style="font-size:0.9rem; line-height:1.6; color:var(--text-muted); margin-bottom:1.5rem;">Berdasarkan bocoran soal UAS: <strong>OOP & Class Design</strong>, <strong>Constructor & Overloading</strong>, <strong>Access Modifier</strong>, <strong>Method & Static</strong>, <strong>Rekursi</strong>, <strong>Inheritance & Polymorphism</strong>, <strong>Interface & Abstract</strong>. 50 soal pilihan ganda dengan pembahasan instan.</p>${nl}` +
  `                </div>${nl}` +
  `                <div style="display:flex; gap:0.75rem; flex-wrap:wrap; align-items:center;">${nl}` +
  `                  <button onclick="launchUASDrill('quiz')" style="background:#8b5cf6; color:#ffffff; border:none; padding:0.75rem 1.4rem; border-radius:var(--radius-md); font-size:0.88rem; font-weight:700; display:flex; align-items:center; gap:0.45rem; cursor:pointer;"><span>🚀</span> <span>Mulai Simulasi UAS (50 Soal) →</span></button>${nl}` +
  `                  <button onclick="launchUASDrill('diktat')" class="btn-ghost" style="padding:0.75rem 1.15rem; border-radius:var(--radius-md); font-size:0.85rem; display:flex; align-items:center; gap:0.4rem; cursor:pointer;"><span>📖</span> <span>Diktat Materi UAS</span></button>${nl}` +
  `                </div>${nl}` +
  `              </div>`;

c = c.replace(target, `<span>Cheat Sheet OOP</span>${nl}                  </button>${nl}                </div>${nl}              </div>${card3}${nl}            </div>`);
fs.writeFileSync(file, c);
console.log('Successfully added Card 3 to generate_index_html.mjs');
