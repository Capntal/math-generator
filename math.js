const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const gcd = (a, b) => b === 0 ? Math.abs(a) : gcd(b, a % b);

function fraction(numerator, denominator) {
  const divisor = gcd(numerator, denominator);
  return { numerator: numerator / divisor, denominator: denominator / divisor };
}

export function formatAnswer(answer) {
  return answer.denominator === 1 ? String(answer.numerator) : `${answer.numerator}/${answer.denominator}`;
}

export function isCorrect(input, answer) {
  const value = input.trim();
  const match = value.match(/^(-?\d+)\s*\/\s*(\d+)$/);
  if (match) {
    const denominator = Number(match[2]);
    return denominator !== 0 && Number(match[1]) * answer.denominator === answer.numerator * denominator;
  }
  if (!/^-?\d+(?:\.\d+)?$/.test(value)) return false;
  return Math.abs(Number(value) - answer.numerator / answer.denominator) < 1e-9;
}

export function makeProblem(grade, topic) {
  const max = grade === 6 ? 99999 : grade === 5 ? 9999 : 999;
  let a, b, answer, prompt, hint = '';
  switch (topic) {
    case 'addition':
      if (grade === 3) {
        a = randomInt(100, 900); b = randomInt(10, 1000 - a);
      } else {
        a = randomInt(100, max); b = randomInt(100, max);
      }
      prompt = `${a.toLocaleString('en-US')} + ${b.toLocaleString('en-US')}`;
      answer = fraction(a + b, 1);
      break;
    case 'subtraction':
      a = randomInt(200, max); b = randomInt(grade === 3 ? 10 : 100, a);
      prompt = `${a.toLocaleString('en-US')} − ${b.toLocaleString('en-US')}`;
      answer = fraction(a - b, 1);
      break;
    case 'multiplication':
      a = randomInt(grade === 3 ? 2 : grade === 6 ? 100 : grade === 5 ? 12 : 11, grade === 3 ? 10 : grade === 6 ? 999 : 99);
      b = randomInt(grade === 6 ? 11 : 2, grade === 3 ? 10 : grade >= 5 ? 25 : 9);
      prompt = `${a} × ${b}`;
      answer = fraction(a * b, 1);
      break;
    case 'division': {
      const quotient = randomInt(grade >= 5 ? 10 : 2, grade === 3 ? 10 : grade === 6 ? 999 : grade === 5 ? 99 : 30);
      b = randomInt(2, grade === 3 ? 10 : grade === 6 ? 25 : grade === 5 ? 12 : 9);
      prompt = `${quotient * b} ÷ ${b}`;
      answer = fraction(quotient, 1);
      break;
    }
    case 'fractions': {
      if (grade === 3) {
        const denominators = [2, 3, 4, 6, 8];
        const denominator = denominators[randomInt(0, denominators.length - 1)];
        const numerator = randomInt(1, denominator - 1);
        const groups = randomInt(1, 4);
        prompt = `${numerator}/${denominator} of ${denominator * groups}`;
        answer = fraction(numerator * groups, 1);
        hint = 'Find the fraction of the number';
        break;
      }
      if (grade === 6) {
        const denominator = randomInt(2, 9);
        const secondDenominator = randomInt(2, 9);
        a = randomInt(1, denominator - 1); b = randomInt(1, secondDenominator - 1);
        prompt = `${a}/${denominator} ÷ ${b}/${secondDenominator}`;
        answer = fraction(a * secondDenominator, denominator * b);
        hint = 'Use a fraction or whole number';
        break;
      }
      const denominator = randomInt(2, 9);
      const secondDenominator = grade === 5 ? denominator * 2 : denominator;
      a = randomInt(1, denominator - 1); b = randomInt(1, secondDenominator - 1);
      prompt = `${a}/${denominator} + ${b}/${secondDenominator}`;
      answer = fraction(a * (secondDenominator / denominator) + b, secondDenominator);
      hint = 'Use a fraction or whole number';
      break;
    }
    case 'decimals': {
      if (grade === 6) {
        a = randomInt(10, 99); b = randomInt(10, 99);
        prompt = `${(a / 10).toFixed(1)} × ${(b / 10).toFixed(1)}`;
        answer = fraction(a * b, 100);
      } else {
        a = randomInt(10, 999); b = randomInt(10, 999);
        prompt = `${(a / 100).toFixed(2)} + ${(b / 100).toFixed(2)}`;
        answer = fraction(a + b, 100);
      }
      hint = 'Write your answer as a decimal';
      break;
    }
    case 'expressions': {
      a = randomInt(2, 12); b = randomInt(2, 20);
      const c = randomInt(2, 20);
      prompt = `${a} × (${b} + ${c})`;
      answer = fraction(a * (b + c), 1);
      hint = 'Work inside the parentheses first';
      break;
    }
    default:
      throw new Error(`Unknown topic: ${topic}`);
  }
  return { prompt, answer, hint, topic };
}

export function makeSet(grade, topic, count) {
  const topics = grade === 6
    ? ['fractions', 'decimals', 'expressions', 'multiplication', 'division', 'addition', 'subtraction']
    : ['addition', 'subtraction', 'multiplication', 'division', 'fractions'];
  if (grade === 5) topics.push('decimals');
  return Array.from({ length: count }, (_, index) =>
    makeProblem(grade, topic === 'mixed' ? topics[index % topics.length] : topic)
  );
}
