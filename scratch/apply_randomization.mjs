import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Seeded PRNG for reproducible, high quality balanced randomization
function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rng = mulberry32(424242);

function shuffleWithRng(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function processBankSoal(bankSoal) {
  const updatedBank = {};
  const stats = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, total: 0 };

  Object.entries(bankSoal).forEach(([modKey, questions]) => {
    let prevTarget = -1;
    let pool = [];

    updatedBank[modKey] = questions.map((q, idx) => {
      const L = q.options.length;

      // Replenish pool if empty
      if (pool.length === 0) {
        pool = shuffleWithRng([...Array(L).keys()]);
        // Avoid same answer consecutively if possible
        if (pool[pool.length - 1] === prevTarget && pool.length > 1) {
          [pool[0], pool[pool.length - 1]] = [pool[pool.length - 1], pool[0]];
        }
      }

      let targetIdx = pool.pop();
      if (targetIdx >= L) targetIdx = targetIdx % L;
      if (targetIdx === prevTarget && pool.length > 0) {
        // Swap with next in pool to prevent consecutive duplicates
        const nextIdx = pool.pop();
        pool.push(targetIdx);
        targetIdx = nextIdx % L;
      }
      prevTarget = targetIdx;

      const oldCorrect = q.correct;
      const oldLetter = String.fromCharCode(65 + oldCorrect);
      const newLetter = String.fromCharCode(65 + targetIdx);

      const rawCorrect = q.options[oldCorrect];
      const cleanCorrect = rawCorrect.replace(/^[a-eA-E][.)]\s+/, '');

      const distractors = shuffleWithRng(
        q.options
          .filter((_, i) => i !== oldCorrect)
          .map(opt => opt.replace(/^[a-eA-E][.)]\s+/, ''))
      );

      const newOptions = new Array(L);
      newOptions[targetIdx] = cleanCorrect;
      let d = 0;
      for (let i = 0; i < L; i++) {
        if (i !== targetIdx) {
          newOptions[i] = distractors[d++];
        }
      }

      // Verification check
      if (newOptions[targetIdx] !== cleanCorrect) {
        throw new Error(`Integrity error in question ${q.id}`);
      }

      // Update explanation if option letters are mentioned
      let newExplanation = q.explanation;
      if (newExplanation && oldLetter !== newLetter) {
        // Replace "(Opsi A)" or "Opsi A" with newLetter
        newExplanation = newExplanation.replace(
          new RegExp(`(Opsi\\s+)${oldLetter}(?![a-zA-Z])`, 'gi'),
          `$1${newLetter}`
        );
        newExplanation = newExplanation.replace(
          new RegExp(`\\(Opsi\\s+${oldLetter}\\)`, 'gi'),
          `(Opsi ${newLetter})`
        );
      }

      stats[targetIdx] = (stats[targetIdx] || 0) + 1;
      stats.total++;

      return {
        ...q,
        options: newOptions,
        correct: targetIdx,
        explanation: newExplanation
      };
    });
  });

  return { updatedBank, stats };
}

async function run() {
  const matkulFiles = ['pemdas', 'aok', 'kalkulus', 'pkk', 'rpl', 'statprob', 'agama'];

  for (const name of matkulFiles) {
    const filePath = path.join(__dirname, `../data/matkul/${name}.js`);
    const mod = await import(`../data/matkul/${name}.js`);

    const { updatedBank, stats } = processBankSoal(mod.BANK_SOAL);
    console.log(`[${name}] Randomized:`, stats);

    let outputCode = `export const BANK_SOAL = ${JSON.stringify(updatedBank, null, 2)};\n`;
    outputCode += `export const MODULE_NAMES = ${JSON.stringify(mod.MODULE_NAMES, null, 2)};\n`;
    if (mod.DIKTAT) {
      outputCode += `export const DIKTAT = ${JSON.stringify(mod.DIKTAT, null, 2)};\n`;
    }

    fs.writeFileSync(filePath, outputCode, 'utf8');
  }

  // Also update data/bankSoal.js
  const bankSoalPath = path.join(__dirname, '../data/bankSoal.js');
  const bankMod = await import('../data/bankSoal.js');
  const { updatedBank: updatedLegacyBank, stats: legacyStats } = processBankSoal(bankMod.BANK_SOAL);
  console.log('[bankSoal.js] Randomized:', legacyStats);

  let bankOutput = `export const BANK_SOAL = ${JSON.stringify(updatedLegacyBank, null, 2)};\n`;
  bankOutput += `export const MODULE_NAMES = ${JSON.stringify(bankMod.MODULE_NAMES, null, 2)};\n`;
  fs.writeFileSync(bankSoalPath, bankOutput, 'utf8');

  console.log('Successfully randomized all question options across all courses!');
}

run().catch(console.error);
