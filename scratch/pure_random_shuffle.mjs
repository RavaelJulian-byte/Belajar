import fs from 'fs';

// 1. Shuffle options & correct in data/matkul/pkk.js so raw data has no pattern (no 40x correct:0)
const pkk = await import('../data/matkul/pkk.js');
const LETTERS = 'ABCDE';

function shuffleIndices(n) {
  const arr = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function remapExp(exp, order) {
  if (!exp) return exp;
  return exp.replace(/\b((?:opsi|pilihan|jawaban)\s+)([a-e])\b/gi, (ref, prefix, letter) => {
    const newIdx = order.indexOf(LETTERS.indexOf(letter.toUpperCase()));
    if (newIdx < 0) return ref;
    const newLetter = LETTERS[newIdx];
    return prefix + (letter === letter.toLowerCase() ? newLetter.toLowerCase() : newLetter);
  });
}

const shuffledUasPkk = pkk.BANK_SOAL.uas_pkk.map(q => {
  const order = shuffleIndices(q.options.length);
  const newOptions = order.map(i => q.options[i]);
  const newCorrect = order.indexOf(q.correct);
  const newExp = remapExp(q.explanation, order);
  return { ...q, options: newOptions, correct: newCorrect, explanation: newExp };
});

const newPkkBank = { ...pkk.BANK_SOAL, uas_pkk: shuffledUasPkk };
fs.writeFileSync(
  'data/matkul/pkk.js',
  `export const BANK_SOAL = ${JSON.stringify(newPkkBank, null, 2)};\nexport const MODULE_NAMES = ${JSON.stringify(pkk.MODULE_NAMES, null, 2)};\nexport const DIKTAT = ${JSON.stringify(pkk.DIKTAT, null, 2)};\n`
);

console.log('Shuffled raw pkk.js sequence:', shuffledUasPkk.map(q => LETTERS[q.correct]).join(''));

// 2. Replace cycle-bag createOptionOrders in scratch/generate_index_html.mjs with pure independent Fisher-Yates shuffle
const genFile = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(genFile, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const startFn = c.indexOf('    function createOptionOrders(questions) {');
const endFn = c.indexOf('    function remapOptionReferences(', startFn);
if (startFn === -1 || endFn === -1) throw new Error('createOptionOrders bounds not found');

const pureRandomFn = `    function createOptionOrders(questions) {${nl}` +
  `      return questions.map(question => {${nl}` +
  `        const order = question.options.map((_, index) => index);${nl}` +
  `        const hasFixedLabels = /\\\\b(?:opsi|pilihan|jawaban)\\\\s+[a-e]\\\\b|^\\\\s*\\\\/\\\\/\\\\s*[a-e][.)]\\\\s/im${nl}` +
  `          .test(question.question + "\\\\n" + (question.code || "")) ||${nl}` +
  `          question.options.some(option => /^[a-e][.)]\\\\s/i.test(option));${nl}` +
  `        if (hasFixedLabels || order.length < 2) {${nl}` +
  `          return [question, order];${nl}` +
  `        }${nl}` +
  `        shuffleArray(order);${nl}` +
  `        return [question, order];${nl}` +
  `      });${nl}` +
  `    }${nl}${nl}`;

c = c.slice(0, startFn) + pureRandomFn + c.slice(endFn);
fs.writeFileSync(genFile, c);
console.log('Updated createOptionOrders in generate_index_html.mjs to pure independent shuffle (no cycle pattern)!');
