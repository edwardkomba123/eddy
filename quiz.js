 const quizData = [
  {
    question: 'what is the real name of EDDY BENZO',
    answer:[ 'Edward Sahr Komba',
            'Ezabella Saidu',
            'Edward Komba',
            'Edward Conteh'
    ],
    correct: 0
  },

   {
    question: 'what is the real name of BENZO girlfriend?',
    answer:[ 'Ramatu',
            'Elizabeth',
            'Ezabella',
            'Mamayo'
    ],
    correct: 2
  },

  {
    question: 'what is the favorite color of BENZO?',
    answer:[ 'White',
            'Blue',
            'Black',
            'Red'
    ],
    correct: 1
  },

  {
    question: 'what is the favorite sport of BENZO?',
    answer:[ 'Volley Ball',
            'Football',
            'Basket Ball',
            'Cricket'
    ],
    correct: 1
  },

   {
    question: 'what is the favorite place of BENZO?',
    answer:[ 'Campus',
            'Home',
            'Bar',
            'Church'
    ],
    correct: 3
  },
]

const question = document.querySelector("#question");
const answers = document.querySelector("#answers");
const nextBtn = document.querySelector("#nextBtn");
const progress = document.querySelector("#progress");
const quizBox = document.querySelector("#quizBox");
const resultsBox = document.querySelector("#resultsBox");
const restartBtn = document.querySelector("#restartBtn");

let currentQuestionIndex = 0;
let selectedAnswer = null;
let score = 0;

function loadQuestion() {

  selectedAnswer = null;
  
  const currentQuestion = quizData[currentQuestionIndex];
  question.textContent = currentQuestion.question;
  progress.textContent = `${currentQuestionIndex +1} / ${quizData.length}`;

answers.innerHTML = '';
currentQuestion.answer.forEach((answer, index)=>{
  const answerBtn = document.createElement("button");
  answerBtn.className = "answers-one";
  answerBtn.textContent = answer;
  answerBtn.addEventListener("click", ()=> selectAnswer(answerBtn, index));
  answers.append(answerBtn);
});
}

function selectAnswer(clickedAnswer, index) {
    selectedAnswer = index;

   const buttons = document.querySelectorAll('.answers-one');
   buttons.forEach(btn=> btn.classList.remove('selected'));

   clickedAnswer.classList.add('selected');
   

   nextBtn.computedStyleMap.display = 'block';

}

function checkAnswer() {
    const currentQuestion = quizData[currentQuestionIndex];
    const buttons = document.querySelectorAll('.answers-one');

    

     if(selectedAnswer === currentQuestion. correct){
         score++;
      buttons[selectedAnswer].classList.add('correct');
      
     }
     else
     {buttons[currentQuestion.correct].classList.add('correct');
          buttons[selectedAnswer].classList.add('wrong');
     }
     


}


function nextQuestion() {
  checkAnswer();
  currentQuestionIndex++;
  

  if(currentQuestionIndex < quizData.length) {
    setTimeout(loadQuestion, 1500);
  }
  else{
    
     setTimeout(showResults, 1500);
  }

}

function showResults() {
  quizBox.style.display = 'none';
  resultsBox.style.display = 'block';


  const percentage = Math.round((score / quizData.length) * 100);
  document.querySelector('.score-number').textContent = `
  ${score} / ${quizData.length}
  `;

  document.querySelector('.score-percentage').textContent = `
      ${percentage}%
     `;

  const resultMessage = document.querySelector("#resultMessage");
  if(percentage >= 80) {
    resultMessage.textContent = "Wow seems like you know EDDY BENZO well.";
  }
  else if(percentage >= 60) {
    resultMessage.textContent = "Good try, but you need to ask EDDY BENZO more.";
  }

   else if(percentage >= 40) {
    resultMessage.textContent = "Better luck next time okay!";
  }

  else{
    resultMessage.textContent = "oops..... Not bad, you really try.";
  }
}

function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  selectedAnswer = null;


  quizBox.style.display = 'block';
  resultsBox.style.display = 'none';

  loadQuestion();
}

nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

loadQuestion();
