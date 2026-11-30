const OPTION_LETTERS = "ABCDE";

function shuffle(items, random) {
  for (let index = items.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(random() * (index + 1));
    [items[index], items[swapIndex]] = [items[swapIndex], items[index]];
  }
  return items;
}

export function createOptionOrders(questions, random = Math.random) {
  const positionsByCount = new Map();
  let previousCorrectPosition;

  return questions.map(question => {
    const order = question.options.map((_, index) => index);
    const hasFixedLabels = /\b(?:opsi|pilihan|jawaban)\s+[a-e]\b|^\s*\/\/\s*[a-e][.)]\s/im
      .test(`${question.question}\n${question.code || ""}`) ||
      question.options.some(option => /^[a-e][.)]\s/i.test(option));

    if (hasFixedLabels || order.length < 2) {
      previousCorrectPosition = question.correct;
      return [question, order];
    }

    let positions = positionsByCount.get(order.length);
    if (!positions?.length) {
      positions = shuffle([...order], random);
      if (positions.at(-1) === previousCorrectPosition) {
        const last = positions.length - 1;
        [positions[0], positions[last]] = [positions[last], positions[0]];
      }
      positionsByCount.set(order.length, positions);
    }

    const correctPosition = positions.pop();
    shuffle(order, random);
    const originalPosition = order.indexOf(question.correct);
    [order[correctPosition], order[originalPosition]] = [order[originalPosition], order[correctPosition]];
    previousCorrectPosition = correctPosition;
    return [question, order];
  });
}

export function remapOptionReferences(explanation, order) {
  return explanation?.replace(/\b((?:opsi|pilihan|jawaban)\s+)([a-e])\b/gi, (reference, prefix, letter) => {
    const displayIndex = order.indexOf(OPTION_LETTERS.indexOf(letter.toUpperCase()));
    if (displayIndex < 0) return reference;
    const displayLetter = OPTION_LETTERS[displayIndex];
    return prefix + (letter === letter.toLowerCase() ? displayLetter.toLowerCase() : displayLetter);
  });
}
