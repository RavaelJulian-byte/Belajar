import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const lines = c.split(/\r?\n/);

// Replace lines 1668..1679 (0-indexed 1667..1678) with ${answerAreaHtml}
const startLine = lines.findIndex(l => l.includes('${essayMode ? `'));
const endLine = lines.findIndex((l, i) => i > startLine && l.includes('`}'));
if (startLine === -1 || endLine === -1) throw new Error('essayMode lines not found');

lines.splice(startLine, endLine - startLine + 1, '                ${answerAreaHtml}');

// Insert answerAreaHtml computation right before `container.innerHTML = \`` in renderQuizScreen
const quizRenderStart = lines.findIndex((l, i) => i > 1500 && i < startLine && l.includes('container.innerHTML ='));
if (quizRenderStart === -1) throw new Error('container.innerHTML not found');

const answerAreaBlock = [
  `      let essayDraftVal = "";`,
  `      if (essayMode) { try { essayDraftVal = localStorage.getItem("essay_draft_" + q.id) || ""; } catch (e) {} }`,
  `      const answerAreaHtml = essayMode`,
  `        ? '<div style="display:flex; flex-direction:column; gap:0.75rem; margin-top:0.5rem;">' +`,
  `          '<textarea id="essayDraft_' + q.id + '" oninput="try{localStorage.setItem(\\'essay_draft_' + q.id + '\\', this.value)}catch(e){}" placeholder="Tulis coretan perhitungan kalkulator atau jawaban essay Anda di sini..." style="width:100%; min-height:120px; padding:0.85rem; border-radius:var(--radius-md); border:1px solid var(--border); background:var(--sora-mist); color:var(--text); font-size:0.9rem; line-height:1.55; resize:vertical; box-sizing:border-box;">' + essayDraftVal.replace(/</g, "&lt;") + '</textarea>' +`,
  `          '<button class="btn-gold" ' + (isAnswered ? 'disabled ' : '') + 'onclick="chooseAnswer(\\'' + q.id + '\\', 0)" style="padding:0.75rem 1.25rem; border-radius:9999px; font-size:0.9rem; font-weight:700; cursor:' + (isAnswered ? 'default' : 'pointer') + '; opacity:' + (isAnswered ? 0.65 : 1) + '; align-self:flex-start;">' +`,
  `          (isAnswered ? '✓ Pembahasan Essay Terbuka' : '📝 Buka Kunci & Langkah Pembahasan Essay') +`,
  `          '</button></div>'`,
  `        : '<div style="display:grid; gap:0.65rem;">' + optionsHtml + '</div>';`,
  ``
];

lines.splice(quizRenderStart, 0, ...answerAreaBlock);
fs.writeFileSync(file, lines.join(nl));
console.log('Cleanly refactored answerAreaHtml in generate_index_html.mjs!');
