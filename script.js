const questions = [
  {
    q: "Which of the following is a fundamental right in most constitutions?",
    options: ["Freedom of expression", "Right to unlimited wealth", "Right to ignore the law", "Right to vote multiple times"],
    answer: 0,
    explanation: "Freedom of expression is commonly protected as a fundamental right in democratic constitutions."
  },
  {
    q: "What is a basic civic duty of citizens?",
    options: ["Obeying the law", "Ignoring elections", "Refusing public services", "Avoiding community participation"],
    answer: 0,
    explanation: "Obeying the law is a basic civic duty that supports social order and governance."
  },
  {
    q: "Why is voting important in a democracy?",
    options: ["It helps leaders know public opinion", "It has no effect", "It only benefits politicians", "It is optional in all countries"],
    answer: 0,
    explanation: "Voting allows citizens to express their choices and influence governance."
  },
  {
    q: "What does equality before the law mean?",
    options: ["Everyone is treated the same by the law", "Only leaders follow the law", "Laws apply only to certain people", "Some people are above the law"],
    answer: 0,
    explanation: "Equality before the law means all people are subject to the same legal standards."
  },
  {
    q: "Which institution typically interprets the constitution?",
    options: ["Courts", "Schools", "Private companies", "Media organizations"],
    answer: 0,
    explanation: "Courts are generally responsible for interpreting and applying constitutional law."
  }
];

let current = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");

function loadQuestion() {
  feedbackEl.textContent = "";
  nextBtn.style.display = "none";
  optionsEl.innerHTML = "";

  const q = questions[current];
  questionEl.textContent = q.q;

  q.options.forEach((opt, index) => {
    const div = document.createElement("div");
    div.className = "option";
    div.textContent = opt;
    div.onclick = () => selectOption(div, index);
    optionsEl.appendChild(div);
  });
}

function selectOption(element, index) {
  const q = questions[current];
  const options = document.querySelectorAll(".option");

  options.forEach(opt => opt.onclick = null);

  if (index === q.answer) {
    element.classList.add("correct");
    feedbackEl.textContent = "Correct! " + q.explanation;
    score++;
  } else {
    element.classList.add("wrong");
    feedbackEl.textContent = "Incorrect. " + q.explanation;
    options[q.answer].classList.add("correct");
  }

  nextBtn.style.display = "block";
}

function nextQuestion() {
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    showScore();
  }
}

function showScore() {
  document.getElementById("quiz").style.display = "none";
  scoreEl.style.display = "block";
  scoreEl.textContent = `Your Score: ${score} / ${questions.length}`;
}

loadQuestion();