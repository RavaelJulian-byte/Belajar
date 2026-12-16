import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const oldStr = 'escapeHtml(q.explanation || "Pembahasan belum tersedia.").replace(/\\\\n/g, "<br/>")';
const newStr = 'String(q.explanation || "Pembahasan belum tersedia.").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\\n/g,"<br/>")';

if (!c.includes(oldStr)) {
  throw new Error('oldStr not found');
}
c = c.replace(oldStr, newStr);
fs.writeFileSync(file, c);
console.log('Successfully fixed escapeHtml!');
