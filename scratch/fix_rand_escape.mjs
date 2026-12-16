import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');

c = c.replace('question.question + "\n" + (question.code || "")', 'question.question + "\\n" + (question.code || "")');
c = c.replace('/^[a-e][.)]\s/i', '/^[a-e][.)]\\\\s/i');

fs.writeFileSync(file, c);
console.log('Fixed template literal escaping in generate_index_html.mjs');
