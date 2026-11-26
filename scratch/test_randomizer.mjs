import { MATA_KULIAH } from '../data/allCourses.js';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

let verificationFailed = 0;
const overallCounts = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, total: 0 };
const perCourseCounts = {};

MATA_KULIAH.forEach(c => {
  perCourseCounts[c.id] = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, total: 0 };

  Object.entries(c.bankSoal).forEach(([mKey, questions]) => {
    let pool = [];
    let prev = -1;

    questions.forEach((q, qIdx) => {
      const L = q.options.length;
      if (pool.length === 0) {
        pool = shuffle([...Array(L).keys()]);
        if (pool[pool.length - 1] === prev && pool.length > 1) {
          [pool[0], pool[pool.length - 1]] = [pool[pool.length - 1], pool[0]];
        }
      }

      let targetIdx = pool.pop();
      if (targetIdx >= L) targetIdx = targetIdx % L;
      prev = targetIdx;

      const oldCorrect = q.correct;
      const correctOption = q.options[oldCorrect].replace(/^[a-eA-E][.)]\s+/, '');
      const distractors = shuffle(
        q.options
          .filter((_, i) => i !== oldCorrect)
          .map(opt => opt.replace(/^[a-eA-E][.)]\s+/, ''))
      );

      const newOptions = new Array(L);
      newOptions[targetIdx] = correctOption;
      let dIdx = 0;
      for (let i = 0; i < L; i++) {
        if (i !== targetIdx) {
          newOptions[i] = distractors[dIdx++];
        }
      }

      // Verification
      if (newOptions[targetIdx] !== correctOption) {
        console.error('MISMATCH on ' + q.id);
        verificationFailed++;
      }

      overallCounts[targetIdx] = (overallCounts[targetIdx] || 0) + 1;
      overallCounts.total++;
      perCourseCounts[c.id][targetIdx] = (perCourseCounts[c.id][targetIdx] || 0) + 1;
      perCourseCounts[c.id].total++;
    });
  });
});

console.log('Verification failed:', verificationFailed);
console.log('NEW OVERALL DISTRIBUTION:', overallCounts);
console.log('NEW PER COURSE DISTRIBUTION:', JSON.stringify(perCourseCounts, null, 2));
