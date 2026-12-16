import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');

const re = /<div id="navLinks"[\s\S]*?<\/div>/;
if (!re.test(c)) {
  throw new Error('navLinks not found');
}

const replacement = `<div id="navLinks" style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
        <button onclick="switchView('home')" class="btn-ghost" style="padding:0.5rem 1.15rem; font-weight:600; font-size:0.85rem; white-space:nowrap;">Mata kuliah</button>
        <button onclick="switchView('summary')" class="btn-ghost" style="padding:0.5rem 1.15rem; font-weight:500; font-size:0.85rem; white-space:nowrap;">Riwayat skor</button>
        <button onclick="switchView('diktat')" class="btn-ghost" style="padding:0.5rem 1.15rem; font-weight:500; font-size:0.85rem; white-space:nowrap;">Ringkasan materi</button>
      </div>`;

c = c.replace(re, replacement);
fs.writeFileSync(file, c);
console.log('Updated navLinks successfully!');
