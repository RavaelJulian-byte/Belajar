import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const startMarker = `<div style="display:flex; flex-direction:column; gap:1.15rem; border-top:1px solid var(--border); paddingTop:1.25rem;">`;
const endMarker = `</div>${nl}          </div>${nl}        \\\`;`;

const startIdx = c.indexOf(startMarker);
if (startIdx === -1) throw new Error('startMarker not found');
const endIdx = c.indexOf(endMarker, startIdx);
if (endIdx === -1) throw new Error('endMarker not found');

const replacement = `<div style="display:flex; flex-direction:column; gap:1rem; border-top:1px solid var(--border); padding-top:1.25rem;">${nl}` +
  `              <div style="color:var(--text); font-size:0.95rem; line-height:1.65; word-break:break-word;">${nl}` +
  `                \\\${escapeHtml(q.explanation || "Pembahasan belum tersedia.").replace(/\\\\n/g, "<br/>")}${nl}` +
  `              </div>${nl}` +
  `            </div>`;

c = c.slice(0, startIdx) + replacement + c.slice(endIdx + 6);
fs.writeFileSync(file, c);
console.log('Successfully replaced hardcoded explanation with dynamic q.explanation!');
