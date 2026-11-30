import assert from "node:assert/strict";
import test from "node:test";
import { MATA_KULIAH } from "../data/allCourses.js";
import { createOptionOrders, remapOptionReferences } from "../data/quizOptions.js";

test("every question keeps its original choices and saved answer indexes", () => {
  for (const course of MATA_KULIAH) {
    for (const questions of Object.values(course.bankSoal)) {
      for (const [question, order] of createOptionOrders(questions)) {
        const originalIndexes = question.options.map((_, index) => index);
        assert.deepEqual([...order].sort((left, right) => left - right), originalIndexes, question.id);
        assert.ok(order.includes(question.correct), question.id);
      }
    }
  }
});

for (const [courseId, moduleKey] of [["pemdas", "kuis2"], ["aok", "prediksi_kuis_2"]]) {
  test(`${courseId}/${moduleKey} spreads correct answers across every available letter`, () => {
    const questions = MATA_KULIAH.find(course => course.id === courseId).bankSoal[moduleKey];
    const optionCount = questions[0].options.length;
    const correctPositions = createOptionOrders(questions, () => 0).map(([question, order]) =>
      order.indexOf(question.correct)
    );

    for (let index = 0; index < correctPositions.length; index += optionCount) {
      const cycle = correctPositions.slice(index, index + optionCount);
      assert.equal(new Set(cycle).size, cycle.length);
      if (index > 0) assert.notEqual(cycle[0], correctPositions[index - 1]);
    }

    const alternateOrders = createOptionOrders(questions, () => 0.99);
    assert.notDeepEqual(alternateOrders.map(([question, order]) => order.indexOf(question.correct)), correctPositions);
  });
}

test("feedback names the displayed letters without changing other text", () => {
  assert.equal(
    remapOptionReferences("Opsi A benar; opsi b dan Jawaban C salah. A = B.", [1, 2, 0, 3]),
    "Opsi C benar; opsi a dan Jawaban B salah. A = B."
  );
});

test("questions with letters embedded in their content keep those positions", () => {
  const pemdas = MATA_KULIAH.find(course => course.id === "pemdas");
  const questions = Object.values(pemdas.bankSoal).flat();
  const orders = new Map(createOptionOrders(questions, () => 0));
  for (const id of ["m4_4", "k1_8", "uts_11", "uts_37"]) {
    const question = questions.find(item => item.id === id);
    const order = orders.get(question);
    assert.deepEqual(order, question.options.map((_, index) => index));
    assert.equal(remapOptionReferences(question.explanation, order), question.explanation);
  }
});
