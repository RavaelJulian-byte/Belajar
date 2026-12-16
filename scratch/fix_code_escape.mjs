import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');

const bad = '${q.code ? `<pre><code>${String(q.code).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}</code></pre>` : ""}';
const good = '\\${q.code ? \\`<pre><code>\\${String(q.code).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}</code></pre>\\` : ""}';

if (!c.includes(bad)) {
  throw new Error('bad string not found');
}
c = c.replace(bad, good);
fs.writeFileSync(file, c);
console.log('Fixed template literal escaping for q.code!');
