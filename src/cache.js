const { LRUCache } = require('lru-cache');

/** The latest answers: a hundred at most, each for a minute. */
const answers = new LRUCache({ max: 100, ttl: 60_000 });

/** Keeps an answer for the question it belongs to, and returns it. */
const remember = (question, answer) => {
  answers.set(question, answer);
  return answer;
};

/** The answer that was kept for a question, when it is still fresh. */
const recall = (question) => answers.get(question);

module.exports = { remember, recall };
