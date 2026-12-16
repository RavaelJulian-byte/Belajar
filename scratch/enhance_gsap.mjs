import fs from 'fs';

const file = 'scratch/generate_index_html.mjs';
let c = fs.readFileSync(file, 'utf8');
const nl = c.includes('\r\n') ? '\r\n' : '\n';

const target = `gsap.fromTo("#mainContainer", { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });`;
if (!c.includes(target)) {
  throw new Error('GSAP target not found');
}

const enhanced = `gsap.fromTo("#mainContainer", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" });${nl}` +
  `        if (document.querySelectorAll(".kuis2-card").length) {${nl}` +
  `          gsap.fromTo(".kuis2-card", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: "power2.out", clearProps: "transform" });${nl}` +
  `        }${nl}` +
  `        if (document.querySelectorAll(".card-hover-fx").length) {${nl}` +
  `          gsap.fromTo(".card-hover-fx", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.04, ease: "power2.out", clearProps: "transform" });${nl}` +
  `        }${nl}` +
  `        if (document.querySelectorAll(".quiz-option-btn").length) {${nl}` +
  `          gsap.fromTo(".quiz-option-btn", { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.3, stagger: 0.04, ease: "power2.out", clearProps: "transform" });${nl}` +
  `        }${nl}` +
  `        if (document.querySelector(".exp-card")) {${nl}` +
  `          gsap.fromTo(".exp-card", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" });${nl}` +
  `        }`;

c = c.replace(target, enhanced);
fs.writeFileSync(file, c);
console.log('Enhanced GSAP interactive animations!');
