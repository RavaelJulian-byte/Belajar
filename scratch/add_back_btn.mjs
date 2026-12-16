import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const backBtnHtml = `<div style="margin-bottom:1rem;"><button onclick="switchView('home')" class="btn-ghost" style="padding:0.45rem 1rem; font-size:0.84rem; font-weight:600; display:inline-flex; align-items:center; gap:0.4rem;">← Kembali</button></div>`;

const diktatTarget = `function renderDiktatScreen(container, course, code) {`;
const diktatIdx = c.indexOf(diktatTarget);
if (diktatIdx === -1) throw new Error('renderDiktatScreen not found');
const diktatHtmlStart = c.indexOf('container.innerHTML = \\`', diktatIdx);
if (diktatHtmlStart !== -1 && !c.slice(diktatHtmlStart, diktatHtmlStart + 300).includes('← Kembali')) {
  c = c.slice(0, diktatHtmlStart + 24) + nl + '        ' + backBtnHtml + c.slice(diktatHtmlStart + 24);
}

const quizTarget = `function renderQuizScreen(container, course, code, questions) {`;
const quizIdx = c.indexOf(quizTarget);
if (quizIdx === -1) throw new Error('renderQuizScreen not found');
const quizHtmlStart = c.indexOf('container.innerHTML = \\`', quizIdx);
if (quizHtmlStart !== -1 && !c.slice(quizHtmlStart, quizHtmlStart + 300).includes('← Kembali')) {
  c = c.slice(0, quizHtmlStart + 24) + nl + '        ' + backBtnHtml + c.slice(quizHtmlStart + 24);
}

fs.writeFileSync(file, c);
console.log('Added Back button to Quiz and Diktat screens!');
