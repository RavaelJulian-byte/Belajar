import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

// 1. Fix dynamic counts in renderModeSelectScreen
c = c.replace(
  '<div style="font-size:0.88rem; font-weight:700; color:var(--text);">120 soal siap</div>\r\n                <div style="font-size:0.75rem; color:var(--text-subtle);">6 modul · tercatat di perangkat</div>',
  '<div style="font-size:0.88rem; font-weight:700; color:var(--text);">\\${Object.values(course.bankSoal).flat().length} soal siap</div>\r\n                <div style="font-size:0.75rem; color:var(--text-subtle);">\\${Object.keys(course.bankSoal).length} modul · tercatat di perangkat</div>'
);
c = c.replace(
  '<div style="font-size:0.88rem; font-weight:700; color:var(--text);">120 soal siap</div>\n                <div style="font-size:0.75rem; color:var(--text-subtle);">6 modul · tercatat di perangkat</div>',
  '<div style="font-size:0.88rem; font-weight:700; color:var(--text);">\\${Object.values(course.bankSoal).flat().length} soal siap</div>\n                <div style="font-size:0.75rem; color:var(--text-subtle);">\\${Object.keys(course.bankSoal).length} modul · tercatat di perangkat</div>'
);

// 2. Replace renderDiktatScreen hardcoded body with dynamic course.diktat rendering
const diktatStart = c.indexOf('    function renderDiktatScreen(container, course, code) {');
const diktatEnd = c.indexOf('    function renderQuizScreen(', diktatStart);
if (diktatStart === -1 || diktatEnd === -1) throw new Error('renderDiktatScreen bounds not found');

const dynamicDiktatFn = `    function renderDiktatScreen(container, course, code) {${nl}` +
  `      const modEntries = Object.entries(course.moduleNames || {});${nl}` +
  `      let moduleListHtml = "";${nl}` +
  `      modEntries.forEach(([key, name], i) => {${nl}` +
  `        const isActive = currentModuleKey === key;${nl}` +
  `        const num = String(i + 1).padStart(2, "0");${nl}` +
  `        moduleListHtml += \\\`${nl}` +
  `          <button onclick="currentModuleKey='\\\${key}'; renderView();" style="text-align:left; padding:0.6rem 0.85rem; border-radius:var(--radius-md); background:\\\${isActive ? 'var(--sora-ice)' : 'transparent'}; border:\\\${isActive ? '1px solid var(--sora-sky)' : '1px solid transparent'}; color:\\\${isActive ? 'var(--sora-navy)' : 'var(--text-muted)'}; font-size:0.85rem; font-weight:\\\${isActive ? 700 : 500}; cursor:pointer; display:flex; align-items:center; gap:0.65rem;">${nl}` +
  `            <span style="font-family:var(--font-mono); font-size:0.75rem; opacity:0.7;">\\\${num}</span>${nl}` +
  `            <span style="flex:1; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">\\\${name}</span>${nl}` +
  `          </button>${nl}` +
  `        \\\`;${nl}` +
  `      });${nl}${nl}` +
  `      const moduleTitle = (course.moduleNames && course.moduleNames[currentModuleKey]) || course.name || code;${nl}` +
  `      const diktatItems = Array.isArray(course.diktat) ? course.diktat : [];${nl}` +
  `      let diktatCardsHtml = "";${nl}` +
  `      if (diktatItems.length === 0) {${nl}` +
  `        diktatCardsHtml = '<div style="background:var(--surface); border:1px solid var(--border); border-radius:var(--radius-lg); padding:1.5rem; color:var(--text-muted);">Ringkasan materi belum tersedia untuk mata kuliah ini.</div>';${nl}` +
  `      } else {${nl}` +
  `        diktatItems.forEach((sec) => {${nl}` +
  `          let innerHtml = "";${nl}` +
  `          if (Array.isArray(sec.poinTeori) && sec.poinTeori.length) {${nl}` +
  `            innerHtml += '<div style="margin-bottom:1rem;"><div style="font-family:var(--font-mono); font-size:0.72rem; font-weight:700; letter-spacing:0.08em; color:var(--sora-primary); text-transform:uppercase; margin-bottom:0.65rem;">POIN TEORI</div><div style="display:flex; flex-direction:column; gap:0.65rem;">';${nl}` +
  `            sec.poinTeori.forEach(pt => {${nl}` +
  `              innerHtml += '<div class="diktat-theory-row"><span style="font-weight:700; color:var(--sora-navy);">' + pt.term + '</span><span style="color:var(--text-muted);">' + pt.desc + '</span></div>';${nl}` +
  `            });${nl}` +
  `            innerHtml += '</div></div>';${nl}` +
  `          }${nl}` +
  `          if (Array.isArray(sec.rumus) && sec.rumus.length) {${nl}` +
  `            innerHtml += '<div style="margin-bottom:1rem;"><div style="font-family:var(--font-mono); font-size:0.72rem; font-weight:700; letter-spacing:0.08em; color:var(--sora-primary); text-transform:uppercase; margin-bottom:0.65rem;">RUMUS INTI</div><div class="diktat-formula-grid">';${nl}` +
  `            sec.rumus.forEach(r => {${nl}` +
  `              innerHtml += '<div style="background:var(--sora-mist); border:1px solid var(--sora-border); border-radius:var(--radius-md); padding:0.9rem;"><div style="font-size:0.75rem; color:var(--text-subtle); margin-bottom:0.25rem;">' + r.label + '</div><div style="font-size:0.92rem; font-family:var(--font-mono); font-weight:600; color:var(--sora-dark); word-break:break-word;">' + r.formula + '</div></div>';${nl}` +
  `            });${nl}` +
  `            innerHtml += '</div></div>';${nl}` +
  `          }${nl}` +
  `          if (Array.isArray(sec.points) && sec.points.length) {${nl}` +
  `            innerHtml += '<div style="display:flex; flex-direction:column; gap:0.55rem;">';${nl}` +
  `            sec.points.forEach(p => {${nl}` +
  `              innerHtml += '<div style="display:flex; align-items:flex-start; gap:0.55rem; font-size:0.92rem; line-height:1.55; color:var(--text-muted);"><span style="color:var(--sora-primary); font-weight:700;">✦</span><span style="flex:1; word-break:break-word;">' + p + '</span></div>';${nl}` +
  `            });${nl}` +
  `            innerHtml += '</div>';${nl}` +
  `          }${nl}` +
  `          diktatCardsHtml += \\\`${nl}` +
  `            <div style="background:var(--surface); border:1px solid var(--border); border-radius:var(--radius-lg); padding:1.35rem; margin-bottom:1.15rem;">${nl}` +
  `              <h3 style="font-size:1.15rem; font-weight:700; color:var(--sora-navy); margin-bottom:0.9rem;">\\\${sec.title}</h3>${nl}` +
  `              \\\${innerHtml}${nl}` +
  `            </div>${nl}` +
  `          \\\`;${nl}` +
  `        });${nl}` +
  `      }${nl}${nl}` +
  `      container.innerHTML = \\\`${nl}` +
  `        <main style="max-width:1140px; margin:2rem auto 4rem auto; width:100%; padding:0 1.5rem;">${nl}` +
  `          <div class="diktat-grid">${nl}` +
  `            <div>${nl}` +
  `              <button onclick="switchView('mode_select')" style="background:transparent; border:none; color:var(--text-muted); font-size:0.85rem; cursor:pointer; display:flex; align-items:center; gap:0.4rem; margin-bottom:1rem;">← Mode belajar</button>${nl}` +
  `              <div style="font-size:1.8rem; font-weight:800; color:var(--sora-navy); line-height:1.15;">\\\${code}</div>${nl}` +
  `              <div style="font-size:0.82rem; color:var(--text-subtle); margin-top:0.25rem; margin-bottom:1rem;">\\\${modEntries.length} modul</div>${nl}` +
  `              <div class="diktat-module-list">\\\${moduleListHtml}</div>${nl}` +
  `            </div>${nl}` +
  `            <div>${nl}` +
  `              <div style="color:var(--sora-primary); font-family:var(--font-mono); font-size:0.75rem; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; margin-bottom:0.4rem;">RINGKASAN MATERI · \\\${code}</div>${nl}` +
  `              <h1 style="font-size:1.85rem; font-weight:700; color:var(--sora-navy); margin-bottom:1.5rem;">\\\${moduleTitle}</h1>${nl}` +
  `              \\\${diktatCardsHtml}${nl}` +
  `              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; border-top:1px solid var(--border); padding-top:1.25rem;">${nl}` +
  `                <button onclick="switchView('home')" class="btn-ghost" style="padding:0.55rem 1.2rem; font-size:0.85rem; font-weight:600;">← Kembali ke Beranda</button>${nl}` +
  `                <button onclick="switchView('quiz')" class="btn-gold" style="padding:0.55rem 1.3rem; font-size:0.85rem; font-weight:700;">Mulai Latihan Soal →</button>${nl}` +
  `              </div>${nl}` +
  `            </div>${nl}` +
  `          </div>${nl}` +
  `        </main>${nl}` +
  `      \\\`;${nl}` +
  `    }${nl}${nl}`;

c = c.slice(0, diktatStart) + dynamicDiktatFn + c.slice(diktatEnd);
fs.writeFileSync(file, c);
console.log('Replaced renderDiktatScreen with dynamic course.diktat rendering!');
