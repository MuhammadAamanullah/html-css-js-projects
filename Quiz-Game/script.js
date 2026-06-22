const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const questionEl = document.getElementById("question");
const currentQuestionSpan = document.getElementById("current-question");
const optionsEl = document.getElementById("options");
const scoreEl = document.getElementById("score");
const questionTextEl = document.getElementById("question-text");
const answerButtonsEl = document.getElementById("answer-buttons");
const answersContainer = document.getElementById("answers-container");
const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

startBtn.addEventListener("click", startQuix);
restartBtn.addEventListener("click", restartQuiz);

function startQuix() {
  console.log("quiz started");
  currentQuestionIndex = 0;
  score = 0;
  scoreEl.textContent = score;
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  loadQuestion();
}
function loadQuestion() {
  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  questionTextEl.textContent = quizQuestions[currentQuestionIndex].question;
  let progressPercent =
    ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
  document.getElementById("progress-bar").style.width = progressPercent + "%";
  answersContainer.innerHTML = "";
  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.classList.add("answer-btn");
    button.textContent = answer.text;
    button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    answersContainer.appendChild(button);
  });
}

function selectAnswer(e) {
  if (answersDisabled) return;
  answersDisabled = true;
  const selectedButton = e.target;
  const isCorrect = selectedButton.dataset.correct === "true";
  if (isCorrect) {
    selectedButton.classList.add("correct");
    score++;
    scoreEl.textContent = score;
  } else {
    selectedButton.classList.add("incorrect");
  }
  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
      loadQuestion();
    } else {
      showResults();
    }
    answersDisabled = false;
  }, 1000);
}
function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
  document.getElementById("final-score").textContent = score;
}
function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  answersDisabled = false;
  scoreEl.textContent = score;
  resultScreen.classList.remove("active");
  quizScreen.classList.add("active");
  progressPercent = 0;
  document.getElementById("progress-bar").style.width = progressPercent + "%";
  loadQuestion();
}
