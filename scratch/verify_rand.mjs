import fs from 'fs';

const h = fs.readFileSync('index.html', 'utf8');
const m = h.match(/<script>([\s\S]*?)<\/script>/g);
const last = m[m.length - 1].replace(/<\/?script>/g, '');
new Function(last);
console.log('JS Syntax OK!');

const sandboxCode = last.replace(/init\(\);[\s\S]*$/, '') + `
  buildOptionOrders();
  for (const c of COURSES) {
    const qs = Object.values(c.bankSoal).flat();
    const d = {};
    qs.forEach(q => {
      const p = optionOrders.get(q).indexOf(q.correct);
      d[p] = (d[p] || 0) + 1;
    });
    console.log(c.id, qs.length, 'dist:', d);
  }
`;
new Function(sandboxCode)();
