import { MATA_KULIAH } from '../data/allCourses.js';

let totalTested = 0;
let replacedCount = 0;

MATA_KULIAH.forEach(c => {
  Object.entries(c.bankSoal).forEach(([mKey, questions]) => {
    questions.forEach(q => {
      if (q.explanation && /Opsi\s+[A-E]/i.test(q.explanation)) {
        totalTested++;
        const oldLetter = String.fromCharCode(65 + q.correct);
        const newLetter = 'C';
        const regex = new RegExp(`(Opsi\\s+)${oldLetter}(?![a-zA-Z])`, 'gi');
        if (regex.test(q.explanation)) {
          replacedCount++;
        } else {
          console.log(`Failed match on ${q.id} (oldLetter ${oldLetter}):`, q.explanation.slice(-50));
        }
      }
    });
  });
});

console.log({ totalTested, replacedCount });
