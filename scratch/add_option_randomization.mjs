import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

// 1. Add optionOrders state and helper functions before init()
const stateTarget = `let userAnswers = {};`;
const stateReplacement = `let userAnswers = {};${nl}` +
  `    let optionOrders = new Map();${nl}` +
  `    const OPTION_LETTERS = "ABCDE";${nl}${nl}` +
  `    function shuffleArray(items) {${nl}` +
  `      for (let i = items.length - 1; i > 0; i--) {${nl}` +
  `        const j = Math.floor(Math.random() * (i + 1));${nl}` +
  `        [items[i], items[j]] = [items[j], items[i]];${nl}` +
  `      }${nl}` +
  `      return items;${nl}` +
  `    }${nl}${nl}` +
  `    function createOptionOrders(questions) {${nl}` +
  `      const positionsByCount = new Map();${nl}` +
  `      let previousCorrectPosition;${nl}` +
  `      return questions.map(question => {${nl}` +
  `        const order = question.options.map((_, index) => index);${nl}` +
  `        const hasFixedLabels = /\\\\b(?:opsi|pilihan|jawaban)\\\\s+[a-e]\\\\b|^\\\\s*\\\\/\\\\/\\\\s*[a-e][.)]\\\\s/im${nl}` +
  `          .test(question.question + "\\n" + (question.code || "")) ||${nl}` +
  `          question.options.some(option => /^[a-e][.)]\\s/i.test(option));${nl}` +
  `        if (hasFixedLabels || order.length < 2) {${nl}` +
  `          previousCorrectPosition = question.correct;${nl}` +
  `          return [question, order];${nl}` +
  `        }${nl}` +
  `        let positions = positionsByCount.get(order.length);${nl}` +
  `        if (!positions || !positions.length) {${nl}` +
  `          positions = shuffleArray([...order]);${nl}` +
  `          if (positions[positions.length - 1] === previousCorrectPosition) {${nl}` +
  `            const last = positions.length - 1;${nl}` +
  `            [positions[0], positions[last]] = [positions[last], positions[0]];${nl}` +
  `          }${nl}` +
  `          positionsByCount.set(order.length, positions);${nl}` +
  `        }${nl}` +
  `        const correctPosition = positions.pop();${nl}` +
  `        shuffleArray(order);${nl}` +
  `        const originalPosition = order.indexOf(question.correct);${nl}` +
  `        [order[correctPosition], order[originalPosition]] = [order[originalPosition], order[correctPosition]];${nl}` +
  `        previousCorrectPosition = correctPosition;${nl}` +
  `        return [question, order];${nl}` +
  `      });${nl}` +
  `    }${nl}${nl}` +
  `    function remapOptionReferences(explanation, order) {${nl}` +
  `      if (!explanation) return explanation;${nl}` +
  `      return explanation.replace(/\\\\b((?:opsi|pilihan|jawaban)\\\\s+)([a-e])\\\\b/gi, (reference, prefix, letter) => {${nl}` +
  `        const displayIndex = order.indexOf(OPTION_LETTERS.indexOf(letter.toUpperCase()));${nl}` +
  `        if (displayIndex < 0) return reference;${nl}` +
  `        const displayLetter = OPTION_LETTERS[displayIndex];${nl}` +
  `        return prefix + (letter === letter.toLowerCase() ? displayLetter.toLowerCase() : displayLetter);${nl}` +
  `      });${nl}` +
  `    }${nl}${nl}` +
  `    function buildOptionOrders() {${nl}` +
  `      optionOrders = new Map(COURSES.flatMap(course =>${nl}` +
  `        Object.values(course.bankSoal).flatMap(questions => createOptionOrders(questions))${nl}` +
  `      ));${nl}` +
  `    }`;

if (!c.includes(stateTarget)) throw new Error('stateTarget not found');
c = c.replace(stateTarget, stateReplacement);

// 2. Call buildOptionOrders() inside init() and resetAll()
const initTarget = `function init() {`;
if (!c.includes(initTarget)) throw new Error('initTarget not found');
c = c.replace(initTarget, `function init() {${nl}      buildOptionOrders();`);

const resetTarget = `userAnswers = {};`;
const resetIdx = c.indexOf('function resetAll()');
if (resetIdx === -1) throw new Error('resetAll not found');
const resetUserAnswersIdx = c.indexOf(resetTarget, resetIdx);
if (resetUserAnswersIdx === -1) throw new Error('reset userAnswers not found');
c = c.slice(0, resetUserAnswersIdx) + `userAnswers = {};${nl}        buildOptionOrders();` + c.slice(resetUserAnswersIdx + resetTarget.length);

// 3. Update renderQuizScreen to iterate currentOptionOrder and remap explanation
const optLoopTarget = `      // Options HTML${nl}      let optionsHtml = "";${nl}      q.options.forEach((opt, optIdx) => {`;
const optLoopReplacement = `      const currentOptionOrder = optionOrders.get(q) || q.options.map((_, idx) => idx);${nl}${nl}` +
  `      // Options HTML${nl}      let optionsHtml = "";${nl}      currentOptionOrder.forEach((optIdx, displayIndex) => {${nl}        const opt = q.options[optIdx];`;

if (!c.includes(optLoopTarget)) throw new Error('optLoopTarget not found');
c = c.replace(optLoopTarget, optLoopReplacement);

const letterTarget = `\\\${String.fromCharCode(65 + optIdx)}`;
const letterReplacement = `\\\${String.fromCharCode(65 + displayIndex)}`;
if (!c.includes(letterTarget)) throw new Error('letterTarget not found');
c = c.replace(letterTarget, letterReplacement);

const expCorrectTarget = `"Jawabanmu belum tepat. Jawaban yang benar adalah " + String.fromCharCode(65 + q.correct) + "."`;
const expCorrectReplacement = `"Jawabanmu belum tepat. Jawaban yang benar adalah " + String.fromCharCode(65 + currentOptionOrder.indexOf(q.correct)) + "."`;
if (!c.includes(expCorrectTarget)) throw new Error('expCorrectTarget not found');
c = c.replace(expCorrectTarget, expCorrectReplacement);

const expTextTarget = `String(q.explanation || "Pembahasan belum tersedia.")`;
const expTextReplacement = `String(remapOptionReferences(q.explanation, currentOptionOrder) || "Pembahasan belum tersedia.")`;
if (!c.includes(expTextTarget)) throw new Error('expTextTarget not found');
c = c.replace(expTextTarget, expTextReplacement);

fs.writeFileSync(file, c);
console.log('Successfully added option randomization to generate_index_html.mjs!');
