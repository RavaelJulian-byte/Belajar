import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
c = c.replace('.replace(/\n/g,"<br/>")', '.replace(/\\\\n/g,"<br/>")');
c = c.replace('.replace(/\\n/g,"<br/>")', '.replace(/\\\\n/g,"<br/>")');
fs.writeFileSync(file, c);
console.log('Fixed regex newline escaping in generate_index_html.mjs');
