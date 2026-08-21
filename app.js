const quizzes = {
  clt: [
    {
      q: "Qual a carga horária máxima diária padrão pela CLT?",
      options: ["6 horas", "8 horas", "10 horas"],
      answer: 1
    },
    {
      q: "O trabalhador tem direito a férias após quanto tempo de trabalho?",
      options: ["6 meses", "12 meses", "24 meses"],
      answer: 1
    }
  ]
};

let currentQuestions = [];
let currentIndex = 0;
let score = 0;

function startQuiz(theme) {
  currentQuestions = quizzes[theme];
  currentIndex = 0;
  score = 0;
  
  document.getElementById('quiz-selection').classList.add('hidden');
  document.getElementById('quiz-container').classList.remove('hidden');
  showQuestion();
}

function showQuestion() {
  const q = currentQuestions[currentIndex];
  document.getElementById('question-text').innerText = q.q;
  
  const optionsDiv = document.getElementById('options-container');
  optionsDiv.innerHTML = '';

  q.options.forEach((opt, index) => {
    const btn = document.createElement('button');
    btn.innerText = opt;
    btn.onclick = () => selectOption(index);
    optionsDiv.appendChild(btn);
  });
}

function selectOption(index) {
  if (index === currentQuestions[currentIndex].answer) {
    score += 10;
  }
  
  currentIndex++;
  if (currentIndex < currentQuestions.length) {
    showQuestion();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  document.getElementById('quiz-container').classList.add('hidden');
  document.getElementById('score-container').classList.remove('hidden');
  document.getElementById('final-score').innerText = score;
}
