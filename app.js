import { formatAnswer, isCorrect, makeSet } from './math.js';

const topicSelect = document.querySelector('#topic');
const countSelect = document.querySelector('#count');
const problemsElement = document.querySelector('#problems');
const result = document.querySelector('#result');
let problems = [];
const encouragement = [
  'Not quite — you can try again!',
  'Keep going — you’re learning!',
  'Almost there — give it another try!',
  'Mistakes help your brain grow!'
];

function selectedGrade() {
  return Number(document.querySelector('input[name="grade"]:checked').value);
}

function updateTopics() {
  const grade = selectedGrade();
  for (const [value, label, available] of [
    ['decimals', 'Decimals', grade >= 5],
    ['expressions', 'Expressions', grade === 6]
  ]) {
    const existing = topicSelect.querySelector(`option[value="${value}"]`);
    if (available && !existing) {
      topicSelect.add(new Option(label, value));
    } else if (!available && existing) {
      if (topicSelect.value === value) topicSelect.value = 'mixed';
      existing.remove();
    }
  }
}

function updateProgress() {
  const answered = [...problemsElement.querySelectorAll('input')].filter(input => input.value.trim()).length;
  document.querySelector('#progress-text').textContent = `${answered} of ${problems.length} answered`;
  document.querySelector('#progress-bar').style.width = `${answered / problems.length * 100}%`;
}

function generate() {
  const grade = selectedGrade();
  const topic = topicSelect.value;
  problems = makeSet(grade, topic, Number(countSelect.value));
  document.querySelector('#grade-tag').textContent = grade === 3 ? '3RD GRADE' : `${grade}TH GRADE`;
  document.querySelector('#topic-tag').textContent = topic === 'mixed' ? 'MIXED PRACTICE' : topic.toUpperCase();
  result.textContent = '';
  problemsElement.replaceChildren();

  problems.forEach((problem, index) => {
    const item = document.createElement('div');
    item.className = 'problem';
    const number = document.createElement('span');
    number.className = 'problem-number';
    number.textContent = String(index + 1).padStart(2, '0');
    const content = document.createElement('div');
    content.className = 'problem-content';
    const row = document.createElement('div');
    row.className = 'problem-row';
    const equation = document.createElement('label');
    equation.className = 'equation';
    equation.htmlFor = `answer-${index}`;
    equation.textContent = `${problem.prompt} `;
    const equals = document.createElement('span');
    equals.className = 'equals';
    equals.textContent = '=';
    equation.append(equals);
    const input = document.createElement('input');
    input.id = `answer-${index}`;
    input.className = 'answer';
    input.type = 'text';
    input.inputMode = problem.topic === 'fractions' ? 'text' : 'decimal';
    input.autocomplete = 'off';
    input.placeholder = '?';
    input.setAttribute('aria-label', `Problem ${index + 1}: ${problem.prompt}`);
    const feedback = document.createElement('div');
    feedback.className = 'feedback';
    feedback.id = `feedback-${index}`;
    feedback.textContent = problem.hint;
    input.setAttribute('aria-describedby', feedback.id);
    input.addEventListener('input', () => {
      input.classList.remove('correct', 'incorrect');
      feedback.className = 'feedback';
      feedback.textContent = problem.hint;
      result.textContent = '';
      updateProgress();
    });
    row.append(equation, input);
    content.append(row, feedback);
    item.append(number, content);
    problemsElement.append(item);
  });
  updateProgress();
}

function checkAnswers() {
  let correct = 0;
  let answered = 0;
  problemsElement.querySelectorAll('input').forEach((input, index) => {
    const feedback = document.querySelector(`#feedback-${index}`);
    input.classList.remove('correct', 'incorrect');
    if (!input.value.trim()) {
      feedback.className = 'feedback';
      feedback.textContent = 'Give this one a try!';
      return;
    }
    answered++;
    const right = isCorrect(input.value, problems[index].answer);
    if (right) correct++;
    input.classList.add(right ? 'correct' : 'incorrect');
    feedback.className = `feedback ${right ? 'good' : 'try'}`;
    feedback.textContent = right ? 'Nice work!' : encouragement[index % encouragement.length];
    if (right) {
      const sparkles = document.createElement('span');
      sparkles.className = 'sparkles';
      sparkles.setAttribute('aria-hidden', 'true');
      sparkles.textContent = ' ✦ ✧ ✦';
      feedback.append(sparkles);
    }
  });
  result.textContent = answered === 0
    ? 'Try a problem first — you can do it!'
    : `${correct} of ${answered} correct${answered < problems.length ? ` · ${problems.length - answered} left to try` : ''}. ${correct === problems.length ? 'Amazing work!' : 'Keep going!'}`;
}

function showAnswers() {
  problemsElement.querySelectorAll('input').forEach((input, index) => {
    const feedback = document.querySelector(`#feedback-${index}`);
    feedback.className = 'feedback good';
    const problem = problems[index];
    const answer = problem.topic === 'decimals'
      ? (problem.answer.numerator / problem.answer.denominator).toFixed(2)
      : formatAnswer(problem.answer);
    feedback.textContent = `Answer: ${answer}`;
    input.classList.remove('correct', 'incorrect');
  });
  result.textContent = 'Answers are shown below each problem.';
}

document.querySelectorAll('input[name="grade"]').forEach(input => input.addEventListener('change', updateTopics));
document.querySelector('#generate').addEventListener('click', generate);
document.querySelector('#check').addEventListener('click', checkAnswers);
document.querySelector('#reveal').addEventListener('click', showAnswers);
generate();
