import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const lines = c.split(/\r?\n/);

lines[957] = '        const hasFixedLabels = /\\\\b(?:opsi|pilihan|jawaban)\\\\s+[a-e]\\\\b|^\\\\s*\\\\/\\\\/\\\\s*[a-e][.)]\\\\s/im';
lines[958] = '          .test(question.question + "\\\\n" + (question.code || "")) ||';
lines[959] = '          question.options.some(option => /^[a-e][.)]\\\\s/i.test(option));';
lines[984] = '      return explanation.replace(/\\\\b((?:opsi|pilihan|jawaban)\\\\s+)([a-e])\\\\b/gi, (reference, prefix, letter) => {';

const nl = c.includes('\r\n') ? '\r\n' : '\n';
fs.writeFileSync(file, lines.join(nl));
console.log('Replaced lines 958-960 and 985 cleanly!');
