import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');

c = c.replace('<span>🚀</span> <span>Mulai Kuis 2 AOK →</span>', '<span>🚀</span> <span>Mulai</span>');
c = c.replace('<span>🚀</span> <span>Mulai Kuis 2 Pemdas →</span>', '<span>🚀</span> <span>Mulai</span>');
c = c.replace('<span>🚀</span> <span>Mulai Simulasi UAS (50 Soal) →</span>', '<span>🚀</span> <span>Mulai</span>');
c = c.replace('<span>🚀</span> <span>Mulai Simulasi UAS PKK →</span>', '<span>🚀</span> <span>Mulai</span>');

fs.writeFileSync(file, c);
console.log('Updated all 4 black buttons to 🚀 Mulai!');
