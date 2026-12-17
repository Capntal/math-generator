import test from 'node:test';
import assert from 'node:assert/strict';
import { formatAnswer, isCorrect, makeProblem, makeSet } from './math.js';

test('equivalent fractions, decimals and whole numbers are accepted', () => {
  assert.equal(isCorrect(' 2/4 ', { numerator: 1, denominator: 2 }), true);
  assert.equal(isCorrect('0.5', { numerator: 1, denominator: 2 }), true);
  assert.equal(isCorrect('3/1', { numerator: 3, denominator: 1 }), true);
  for (const invalid of ['', '1/0', '1/2junk', '0.6']) {
    assert.equal(isCorrect(invalid, { numerator: 1, denominator: 2 }), false);
  }
});

test('generated division problems divide evenly and fractions have correct answers', () => {
  for (const grade of [4, 5]) {
    for (let i = 0; i < 100; i++) {
      const division = makeProblem(grade, 'division');
      const [dividend, divisor] = division.prompt.split(' ÷ ').map(Number);
      assert.equal(dividend / divisor, division.answer.numerator);
      const fractions = makeProblem(grade, 'fractions');
      const [left, right] = fractions.prompt.split(' + ').map(part => part.split('/').map(Number));
      assert.equal(fractions.answer.numerator * left[1] * right[1],
        fractions.answer.denominator * (left[0] * right[1] + right[0] * left[1]));
    }
  }
});

test('mixed sets use grade-appropriate topics and requested size', () => {
  assert.equal(makeSet(4, 'mixed', 12).length, 12);
  assert.equal(makeSet(5, 'mixed', 6)[5].hint, 'Write your answer as a decimal');
  assert.equal(formatAnswer({ numerator: 3, denominator: 1 }), '3');
  assert.equal(formatAnswer({ numerator: 3, denominator: 2 }), '3/2');
});

test('third-grade problems use appropriate ranges and have correct answers', () => {
  for (let i = 0; i < 100; i++) {
    const addition = makeProblem(3, 'addition');
    const [addend1, addend2] = addition.prompt.split(' + ').map(Number);
    assert.ok(addend1 + addend2 <= 1000);
    assert.equal(addition.answer.numerator, addend1 + addend2);

    const subtraction = makeProblem(3, 'subtraction');
    const [minuend, subtrahend] = subtraction.prompt.split(' − ').map(Number);
    assert.ok(subtrahend <= minuend && minuend <= 999);
    assert.equal(subtraction.answer.numerator, minuend - subtrahend);

    const multiplication = makeProblem(3, 'multiplication');
    const [factor1, factor2] = multiplication.prompt.split(' × ').map(Number);
    assert.ok(factor1 <= 10 && factor2 <= 10);
    assert.equal(multiplication.answer.numerator, factor1 * factor2);

    const division = makeProblem(3, 'division');
    const [dividend, divisor] = division.prompt.split(' ÷ ').map(Number);
    assert.ok(divisor <= 10 && dividend / divisor <= 10);
    assert.equal(division.answer.numerator, dividend / divisor);

    const fraction = makeProblem(3, 'fractions');
    const [parts, whole] = fraction.prompt.split(' of ');
    const [numerator, denominator] = parts.split('/').map(Number);
    assert.ok([2, 3, 4, 6, 8].includes(denominator));
    assert.equal(fraction.answer.numerator, numerator * Number(whole) / denominator);
  }
  assert.deepEqual(makeSet(3, 'mixed', 6).map(problem => problem.topic),
    ['addition', 'subtraction', 'multiplication', 'division', 'fractions', 'addition']);
});

test('sixth-grade problems cover advanced topics with correct answers', () => {
  for (let i = 0; i < 100; i++) {
    const fractions = makeProblem(6, 'fractions');
    const [left, right] = fractions.prompt.split(' ÷ ').map(part => part.split('/').map(Number));
    assert.equal(fractions.answer.numerator * left[1] * right[0],
      fractions.answer.denominator * left[0] * right[1]);

    const decimals = makeProblem(6, 'decimals');
    const [factor1, factor2] = decimals.prompt.split(' × ').map(value => Number(value.replace('.', '')));
    assert.equal(decimals.answer.numerator * 100, decimals.answer.denominator * factor1 * factor2);
    assert.equal(isCorrect((factor1 * factor2 / 100).toFixed(2), decimals.answer), true);

    const expression = makeProblem(6, 'expressions');
    const match = expression.prompt.match(/^(\d+) × \((\d+) \+ (\d+)\)$/);
    assert.ok(match);
    assert.equal(expression.answer.numerator, Number(match[1]) * (Number(match[2]) + Number(match[3])));

    const division = makeProblem(6, 'division');
    const [dividend, divisor] = division.prompt.split(' ÷ ').map(Number);
    assert.equal(division.answer.numerator, dividend / divisor);
  }
  assert.deepEqual(makeSet(6, 'mixed', 6).map(problem => problem.topic),
    ['fractions', 'decimals', 'expressions', 'multiplication', 'division', 'addition']);
});
