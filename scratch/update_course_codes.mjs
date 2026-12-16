import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');

const re = /const COURSE_CODES\s*=\s*\{[\s\S]*?\};/;
if (!re.test(c)) {
  throw new Error('COURSE_CODES not found');
}

const replacement = `const COURSE_CODES = {
      pemdas: "Pemrograman Dasar",
      aok: "AOK",
      kalkulus: "Kalkulus",
      pkk: "PKK",
      rpl: "RPL",
      statprob: "Statistika",
      agama: "PAI"
    };`;

c = c.replace(re, replacement);
fs.writeFileSync(file, c);
console.log('Updated COURSE_CODES successfully!');
