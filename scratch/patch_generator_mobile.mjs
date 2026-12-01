import fs from 'fs';

let gen = fs.readFileSync('scratch/generate_index_html.mjs', 'utf8');

// 1. Add UAS button to navbar
if (!gen.includes('launchUASDrill')) {
  gen = gen.replace(
    `<button onclick="launchKuis2Drill('pemdas', 'quiz')" class="btn-ghost" style="background:rgba(0,169,181,0.12); border:1px solid rgba(0,169,181,0.35); color:#00d2df; font-weight:700; font-size:0.82rem; padding:0.35rem 0.85rem; border-radius:9999px; cursor:pointer;">💻 Kuis 2 Pemdas</button>`,
    `<button onclick="launchKuis2Drill('pemdas', 'quiz')" class="btn-ghost" style="background:rgba(0,169,181,0.12); border:1px solid rgba(0,169,181,0.35); color:#00d2df; font-weight:700; font-size:0.82rem; padding:0.35rem 0.85rem; border-radius:9999px; cursor:pointer;">💻 Kuis 2 Pemdas</button>
        <button onclick="launchUASDrill('quiz')" class="btn-ghost" style="background:rgba(139,92,246,0.12); border:1px solid rgba(139,92,246,0.35); color:#a78bfa; font-weight:700; font-size:0.82rem; padding:0.35rem 0.85rem; border-radius:9999px; cursor:pointer;">🎓 UAS Pemdas (50 Soal)</button>`
  );
}

// 2. Add Card 3 for UAS in kuis2-grid
const uasCardHtml = `
                <!-- CARD 3: PREDIKSI BOCORAN UAS PEMDAS (50 SOAL) -->
                <div class="kuis2-card" style="background:linear-gradient(135deg, rgba(139,92,246,0.08) 0%, rgba(20,18,28,0.98) 100%); border:1.5px solid rgba(139,92,246,0.35); border-radius:var(--radius-xl); padding:1.75rem; box-shadow:0 10px 35px rgba(0,0,0,0.3); display:flex; flex-direction:column; justify-content:space-between;">
                  <div>
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
                      <span style="color:#a78bfa; font-family:var(--font-mono); font-size:0.78rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em;">
                        🎓 BOCORAN RESMI · UAS PEMDAS
                      </span>
                      <span style="font-size:0.78rem; color:var(--text-subtle); font-family:var(--font-mono);">
                        50 Soal Analisis Java
                      </span>
                    </div>

                    <h3 style="font-size:1.65rem; font-weight:600; color:var(--text); margin-bottom:0.75rem; line-height:1.3;">
                      Prediksi Bocoran UAS Pemdas
                    </h3>

                    <p style="font-size:0.9rem; line-height:1.6; color:var(--text-muted); margin-bottom:1.5rem;">
                      Disusun dari kompilasi bocoran soal UAS dan materi final: <strong>Variable Shadowing (warna = warna)</strong>, <strong>Counter Static vs Non-Static Lingkaran</strong>, <strong>Constructor Chaining this()</strong>, <strong>Recursive Call Stack & Base Case</strong>, <strong>Strictly Pass-by-Value Array vs Primitif</strong>, <strong>Enkapsulasi & Access Modifiers</strong>, serta <strong>UML Class Diagram</strong>.
                    </p>
                  </div>

                  <div style="display:flex; gap:0.75rem; flex-wrap:wrap; align-items:center;">
                    <button onclick="launchUASDrill('quiz')" style="background:#8B5CF6; color:#ffffff; border:none; padding:0.75rem 1.4rem; border-radius:var(--radius-md); font-size:0.88rem; font-weight:700; display:flex; align-items:center; gap:0.45rem; cursor:pointer;">
                      <span>🚀</span> <span>Mulai Simulasi UAS (50 Soal) →</span>
                    </button>
                    <button onclick="launchUASDrill('diktat')" class="btn-ghost" style="padding:0.75rem 1.15rem; border-radius:var(--radius-md); font-size:0.85rem; display:flex; align-items:center; gap:0.4rem; cursor:pointer;">
                      <span>📖</span> <span>Diktat Materi UAS</span>
                    </button>
                  </div>
                </div>`;

const card2Anchor = '                    <span>📖</span> <span>Cheat Sheet OOP</span>\n                  </button>\n                </div>\n              </div>\n            </div>';
if (gen.includes(card2Anchor) && !gen.includes('CARD 3: PREDIKSI BOCORAN UAS PEMDAS')) {
  gen = gen.replace(
    card2Anchor,
    `                    <span>📖</span> <span>Cheat Sheet OOP</span>\n                  </button>\n                </div>\n              </div>` + uasCardHtml + `\n            </div>`
  );
  console.log("Added Card 3 (UAS) to kuis2-grid!");
}

// 3. Add launchUASDrill function
if (!gen.includes('function launchUASDrill')) {
  gen = gen.replace(
    'function launchKuis2Drill(courseId = "aok", targetView = "quiz") {',
    `function launchUASDrill(targetView = "quiz") {
      const targetIdx = COURSES.findIndex(c => c.id === "pemdas");
      if (targetIdx !== -1) {
        currentCourseIndex = targetIdx;
        currentModuleKey = "uas";
        currentQuestionIndex = 0;
        switchView(targetView);
      }
    }

    function launchKuis2Drill(courseId = "aok", targetView = "quiz") {`
  );
  console.log("Added launchUASDrill function in generator!");
}

// 4. Update explanation in renderQuizScreen to use actual q.explanation
const oldExpBlock = `            <div style="display:flex; flex-direction:column; gap:1.15rem; border-top:1px solid var(--border); paddingTop:1.25rem;">
              <div class="exp-row">
                <span style="font-family:var(--font-mono); font-size:0.75rem; font-weight:700; letter-spacing:0.06em; color:var(--accent-gold); text-transform:uppercase;">KONSEP DASAR</span>
                <span style="color:var(--text);">Modus adalah nilai yang paling sering muncul. Median adalah nilai tengah setelah data diurutkan dari yang terkecil.</span>
              </div>
              <div class="exp-row">
                <span style="font-family:var(--font-mono); font-size:0.75rem; font-weight:700; letter-spacing:0.06em; color:var(--text-muted); text-transform:uppercase;">ANALISIS PENYELESAIAN</span>
                <span style="color:var(--text);">Urutkan data: 4, 6, 6, 7, 9, 10, 12.<br/>Angka 6 muncul dua kali, angka lain satu kali, jadi modus = 6.<br/>Jumlah data n = 7 (ganjil), maka median ada di urutan ke-(7 + 1) / 2 = ke-4, yaitu 7.</span>
              </div>
              <div class="exp-row">
                <span style="font-family:var(--font-mono); font-size:0.75rem; font-weight:700; letter-spacing:0.06em; color:var(--danger); text-transform:uppercase;">POIN KRITIS</span>
                <span style="color:var(--text-muted);">Urutkan data sebelum mencari median. Untuk n ganjil, median adalah satu nilai tengah, tanpa dirata-rata. Jawaban E muncul dari membulatkan rata-rata (7,71), padahal itu mean.</span>
              </div>
            </div>`;

const newExpBlock = `            <div style="color:var(--text); line-height:1.65; white-space:pre-line; word-break:break-word; border-top:1px solid var(--border); padding-top:1.25rem; font-size:0.92rem;">
              \\\${q.explanation || 'Pembahasan lengkap tersedia untuk nomor ini.'}
            </div>`;

if (gen.includes(oldExpBlock)) {
  gen = gen.replace(oldExpBlock, newExpBlock);
  console.log("Replaced hardcoded explanation with dynamic q.explanation in generator!");
}

// 5. Update options formatting
gen = gen.replace(
  '<span style="flex:1; line-height:1.45;">\\${opt}</span>',
  '<span style="flex:1; line-height:1.5; white-space:pre-line; word-break:break-word;">\\${opt}</span>'
);

// 6. Mobile rules in @media (max-width: 768px)
const oldMediaTarget = '/* Quiz Screen */\n      .quiz-grid {';
if (gen.includes(oldMediaTarget) && !gen.includes('.kuis2-card > div:last-child')) {
  gen = gen.replace(
    oldMediaTarget,
    `/* Kuis 2 & UAS Card Mobile Actions */
      .kuis2-card > div:last-child {
        display: flex !important;
        flex-direction: column !important;
        width: 100% !important;
        gap: 0.6rem !important;
      }
      .kuis2-card > div:last-child button {
        width: 100% !important;
        justify-content: center !important;
        min-height: 48px !important;
      }
      .quiz-option-btn {
        padding: 0.95rem 1rem !important;
        font-size: 0.92rem !important;
        min-height: 52px !important;
        align-items: flex-start !important;
        gap: 0.75rem !important;
      }
      .quiz-card pre {
        padding: 0.85rem !important;
        font-size: 0.8rem !important;
        line-height: 1.48 !important;
        border-radius: var(--radius-md) !important;
        margin-bottom: 1.25rem !important;
        overflow-x: auto !important;
        -webkit-overflow-scrolling: touch !important;
        max-width: 100% !important;
      }

      /* Quiz Screen */
      .quiz-grid {`
  );
  console.log("Added mobile CSS rules in generator!");
}

fs.writeFileSync('scratch/generate_index_html.mjs', gen, 'utf8');
console.log("scratch/generate_index_html.mjs patched successfully!");
