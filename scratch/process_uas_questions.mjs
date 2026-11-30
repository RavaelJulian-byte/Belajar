import fs from 'fs';
import { PEMDAS_DIKTAT } from './pemdas_diktat.mjs';

// Read raw questions from apply_pemdas_uas_50.mjs
const rawScript = fs.readFileSync('scratch/apply_pemdas_uas_50.mjs', 'utf8');
const match = rawScript.match(/const uasQuestions = (\[[\s\S]*?\]);\s*\n\/\/ Inject/);
if (!match) {
  console.error("Failed to extract questions from apply_pemdas_uas_50.mjs");
  process.exit(1);
}

const rawQuestions = eval(match[1]);
console.log("Extracted", rawQuestions.length, "raw questions");

// Target distributions for correct answers: 0=A, 1=B, 2=C, 3=D, 4=E
// 50 questions -> exactly 10 A, 10 B, 10 C, 10 D, 10 E!
// Deterministic pattern of target indices for indices 0..49
const targetIndices = [];
for (let i = 0; i < 50; i++) {
  // Let's create an alternating, natural distribution:
  // e.g. [2, 0, 1, 3, 4, 1, 0, 2, 4, 3, ...]
  const pattern = [2, 0, 1, 3, 4, 1, 4, 2, 0, 3];
  targetIndices.push(pattern[i % 10]);
}

const letters = ['A', 'B', 'C', 'D', 'E'];

const processedQuestions = rawQuestions.map((q, idx) => {
  const targetCorrect = targetIndices[idx];
  const oldCorrectIndex = q.correct; // currently 0
  const correctOptionValue = q.options[oldCorrectIndex];
  
  // Create a copy of options
  const otherOptions = q.options.filter((_, i) => i !== oldCorrectIndex);
  
  // Insert correctOptionValue at targetCorrect position
  const newOptions = [];
  let otherIdx = 0;
  for (let pos = 0; pos < 5; pos++) {
    if (pos === targetCorrect) {
      newOptions.push(correctOptionValue);
    } else {
      newOptions.push(otherOptions[otherIdx++]);
    }
  }

  // Update explanation to reflect the new option letter
  const correctLetter = letters[targetCorrect];
  let updatedExp = q.explanation;
  
  // Replace old references to "Opsi A" or "(Opsi A)" with the new letter
  updatedExp = updatedExp.replace(/Opsi [A-E]/g, `Opsi ${correctLetter}`);
  updatedExp = updatedExp.replace(/\(Opsi [A-E]\)/g, `(Opsi ${correctLetter})`);
  
  // If no "Opsi X" was present, append or replace final answer mention
  if (!updatedExp.includes(`Opsi ${correctLetter}`)) {
    updatedExp += `\n\n🎯 Jawaban: Opsi ${correctLetter}.`;
  }

  return {
    id: `uas_${idx + 1}`,
    topic: q.topic,
    question: q.question,
    code: q.code,
    options: newOptions,
    correct: targetCorrect,
    explanation: updatedExp
  };
});

console.log("Processed 50 questions.");
const distCounts = [0, 0, 0, 0, 0];
processedQuestions.forEach(q => distCounts[q.correct]++);
console.log("Answer distribution (A, B, C, D, E):", distCounts);

// Now let's cleanly update data/matkul/pemdas.js
// Read existing pemdas.js
let pemdasContent = fs.readFileSync('data/matkul/pemdas.js', 'utf8');

// First: if there is an accidental duplicate "uas" at the start of BANK_SOAL, clean it out.
// Notice earlier: BANK_SOAL had "uas": [...] inserted right after "export const BANK_SOAL = {"
// Let's check if BANK_SOAL has "uas" before "kuis2"
if (pemdasContent.includes('export const BANK_SOAL = {\n  "uas": [')) {
  console.log("Cleaning up top duplicate 'uas' from BANK_SOAL...");
  // Find where "kuis2": [ starts
  const kuis2Idx = pemdasContent.indexOf('"kuis2": [');
  if (kuis2Idx !== -1) {
    pemdasContent = 'export const BANK_SOAL = {\n  ' + pemdasContent.slice(kuis2Idx);
  }
}

// Next: Replace the old 30-question "uas": [ ... ] block at the end of BANK_SOAL with processedQuestions
// Find "uas": [ near the end
const lastUasIdx = pemdasContent.lastIndexOf('"uas": [');
if (lastUasIdx !== -1) {
  // Find the closing bracket of this uas array
  // The structure is: "uas": [ ... \n  ]\n};
  const closeBracketIdx = pemdasContent.indexOf('\n  ]\n};', lastUasIdx);
  if (closeBracketIdx !== -1) {
    const formattedUas = '"uas": ' + JSON.stringify(processedQuestions, null, 4);
    pemdasContent = pemdasContent.slice(0, lastUasIdx) + formattedUas + pemdasContent.slice(closeBracketIdx + 4);
    console.log("Successfully replaced old uas questions with 50 new UAS prediction questions!");
  } else {
    console.error("Could not find closing bracket of old uas array");
  }
} else {
  console.log("No existing uas array found at bottom, adding uas to BANK_SOAL...");
  const closeBankSoal = pemdasContent.lastIndexOf('\n};');
  if (closeBankSoal !== -1) {
    const formattedUas = ',\n  "uas": ' + JSON.stringify(processedQuestions, null, 4);
    pemdasContent = pemdasContent.slice(0, closeBankSoal) + formattedUas + pemdasContent.slice(closeBankSoal);
  }
}

// Update MODULE_NAMES
pemdasContent = pemdasContent.replace(
  /"uas": ".*?"/,
  '"uas": "🎓 PREDIKSI BOCORAN UAS (50 Soal - OOP, Method, Rekursi & Static)"'
);

// Append DIKTAT export to pemdas.js if not already present
if (!pemdasContent.includes('export const DIKTAT =')) {
  pemdasContent += '\n\nexport const DIKTAT = ' + JSON.stringify(PEMDAS_DIKTAT, null, 2) + ';\n';
  console.log("Appended DIKTAT to pemdas.js!");
} else {
  // Replace existing DIKTAT
  const diktatIdx = pemdasContent.indexOf('export const DIKTAT =');
  pemdasContent = pemdasContent.slice(0, diktatIdx) + 'export const DIKTAT = ' + JSON.stringify(PEMDAS_DIKTAT, null, 2) + ';\n';
  console.log("Updated DIKTAT in pemdas.js!");
}

fs.writeFileSync('data/matkul/pemdas.js', pemdasContent, 'utf8');
console.log("pemdas.js updated successfully!");
