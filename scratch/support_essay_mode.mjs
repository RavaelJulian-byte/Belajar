import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

// 1. Add launchStpEssayDrill helper next to launchStpUasDrill
if (!c.includes('function launchStpEssayDrill')) {
  c = c.replace(
    'function launchStpUasDrill(targetView = "quiz") {',
    `function launchStpEssayDrill() {${nl}` +
    `      const targetIdx = COURSES.findIndex(c => c.id === "statprob");${nl}` +
    `      if (targetIdx !== -1) {${nl}` +
    `        currentCourseIndex = targetIdx;${nl}` +
    `        currentModuleKey = "uas_stp_essay";${nl}` +
    `        currentQuestionIndex = 0;${nl}` +
    `        switchView("quiz");${nl}` +
    `      }${nl}` +
    `    }${nl}${nl}    function launchStpUasDrill(targetView = "quiz") {`
  );
}

// 2. Add "📝 5 Soal Essay" button on Card 5
const card5BtnTarget = `<span>🚀</span> <span>Mulai</span></button>`;
const lastCard5Idx = c.lastIndexOf(card5BtnTarget);
if (lastCard5Idx !== -1 && !c.includes('launchStpEssayDrill()')) {
  c = c.slice(0, lastCard5Idx + card5BtnTarget.length) +
    `${nl}                  <button onclick="launchStpEssayDrill()" class="btn-ghost" style="padding:0.55rem 1.1rem; border-radius:9999px; font-size:0.85rem; display:inline-flex; align-items:center; gap:0.4rem; cursor:pointer;"><span>📝</span> <span>5 Soal Essay</span></button>` +
    c.slice(lastCard5Idx + card5BtnTarget.length);
}

// 3. Support essay mode in renderQuizScreen + white-space: pre-line on question h2
c = c.replace(
  `style="font-size:1.45rem; font-weight:600; line-height:1.45; color:var(--text); margin-bottom:1.25rem;"`,
  `style="font-size:1.45rem; font-weight:600; line-height:1.5; color:var(--text); margin-bottom:1.25rem; white-space:pre-line;"`
);

const optLoopHook = `const currentOptionOrder = optionOrders.get(q) || q.options.map((_, idx) => idx);`;
const essayRenderCode = `const currentOptionOrder = optionOrders.get(q) || q.options.map((_, idx) => idx);${nl}` +
  `      let essayMode = q.type === "essay";`;

if (!c.includes('let essayMode = q.type === "essay";')) {
  c = c.replace(optLoopHook, essayRenderCode);

  const optionsGridTarget = `<div style="display:grid; gap:0.65rem;">${nl}                  \\\${optionsHtml}${nl}                </div>`;
  const essayOrOptionsReplacement = `\\\${essayMode ? \`${nl}` +
    `                  <div style="display:flex; flex-direction:column; gap:0.75rem; margin-top:0.5rem;">${nl}` +
    `                    <textarea id="essayDraft_\\\${q.id}" oninput="try{localStorage.setItem('essay_draft_\\\${q.id}', this.value)}catch(e){}" placeholder="Tulis coretan perhitungan kalkulator atau jawaban essay Anda di sini..." style="width:100%; min-height:120px; padding:0.85rem; border-radius:var(--radius-md); border:1px solid var(--border); background:var(--sora-mist); color:var(--text); font-size:0.9rem; line-height:1.55; resize:vertical; box-sizing:border-box;">\\\${(function(){try{return localStorage.getItem('essay_draft_' + q.id)||''}catch(e){return ''}})()}</textarea>${nl}` +
    `                    <button class="btn-gold" \${isAnswered ? "disabled" : ""} onclick="chooseAnswer('\\\${q.id}', 0)" style="padding:0.75rem 1.25rem; border-radius:9999px; font-size:0.9rem; font-weight:700; cursor:\${isAnswered ? 'default' : 'pointer'}; opacity:\${isAnswered ? 0.65 : 1}; align-self:flex-start;">${nl}` +
    `                      \\\${isAnswered ? "✓ Pembahasan Essay Terbuka" : "📝 Buka Kunci & Langkah Pembahasan Essay"}${nl}` +
    `                    </button>${nl}` +
    `                  </div>${nl}` +
    `                \` : \`${nl}` +
    `                  <div style="display:grid; gap:0.65rem;">${nl}` +
    `                    \\\${optionsHtml}${nl}` +
    `                  </div>${nl}` +
    `                \`}`;

  if (!c.includes(optionsGridTarget)) {
    throw new Error('optionsGridTarget not found');
  }
  c = c.replace(optionsGridTarget, essayOrOptionsReplacement);
}

fs.writeFileSync(file, c);
console.log('Successfully added Essay Mode support to generate_index_html.mjs!');
