import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const target = `\${q.question}${nl}                </h2>`;
if (!c.includes(target)) {
  throw new Error('q.question target not found');
}

const codeBlockExpr = `\${q.code ? \`<pre><code>\${String(q.code).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}</code></pre>\` : ""}`;
c = c.replace(target, `\${q.question}${nl}                </h2>${nl}                ${codeBlockExpr}`);

fs.writeFileSync(file, c);
console.log('Added q.code rendering to renderQuizScreen!');
