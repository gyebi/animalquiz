const animalQuestions = [
  {
    question: "Which is the largest land animal in the world?",
    answers: [
      { text: "African Elephant", correct: true },
      { text: "White Rhinoceros", correct: false },
      { text: "Hippopotamus", correct: false },
      { text: "Giraffe", correct: false }
    ]
  },
  {
    question: "Which animal is known as the fastest land animal?",
    answers: [
      { text: "Lion", correct: false },
      { text: "Horse", correct: false },
      { text: "Cheetah", correct: true },
      { text: "Leopard", correct: false }
    ]
  },
  {
    question: "Which animal is famous for having a long neck?",
    answers: [
      { text: "Camel", correct: false },
      { text: "Ostrich", correct: false },
      { text: "Giraffe", correct: true },
      { text: "Llama", correct: false }
    ]
  },
  {
    question: "Which animal is known as the king of the jungle?",
    answers: [
      { text: "Tiger", correct: false },
      { text: "Elephant", correct: false },
      { text: "Lion", correct: true },
      { text: "Leopard", correct: false }
    ]
  }
];

const questionElement = document.getElementById("question-container");
const answerElement = document.getElementById("answer-buttons");
const nextQuestion = document.getElementById("next-btn");

let currentanimalQuestionIndex = 0;
let score = 0; 
let quizEnded = false;

function startQuiz(){

    currentanimalQuestionIndex= 0;
    score = 0; 
    quizEnded = false;
    nextQuestion.innerHTML = "Next Question";
    loadQuestion();

}


function loadQuestion(){

  resetState();

  let currentQuestion = animalQuestions[currentanimalQuestionIndex];
  let questionNumber = currentanimalQuestionIndex + 1;

  questionElement.innerHTML = questionNumber + ". " + currentQuestion.question; 


  currentQuestion.answers.forEach(answer => {

    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");

    answerElement.appendChild(button);

    if(answer.correct){

      button.dataset.correct = "true";
    }

    button.addEventListener("click", selectAnswer)

  });

}

function resetState (){

  nextQuestion.style.display ="none"
  while(answerElement.firstChild){

    answerElement.removeChild(answerElement.firstChild);

  }
}


function selectAnswer(e){

  const selectedButton = e.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  if (isCorrect){

    selectedButton.classList.add("correct");
    score++;

  } else {

    selectedButton.classList.add("incorrect");
    
  }

  Array.from(answerElement.children).forEach(button =>{

    if(button.dataset.correct === "true"){
      button.classList.add("correct");
    }
    button.disabled = true;

  })

  nextQuestion.style.display = "block";

} 


function showScore (){

  resetState();

  questionElement.textContent = `You scored ${score} out of ${animalQuestions.length}`;
  nextQuestion.innerHTML = "Play Again";
  nextQuestion.style.display = "block"

  quizEnded = true;



}


function handleNextQuestion(){

  currentanimalQuestionIndex++;

  if(currentanimalQuestionIndex < animalQuestions.length){

    loadQuestion();

  } else {

    showScore();
  }

}

nextQuestion.addEventListener("click",() =>{

  if(quizEnded){
    startQuiz();
    return;
  } else if (

    currentanimalQuestionIndex < animalQuestions.length
  ){
    handleNextQuestion();
  } else {
    showScore();
  }
    
  });

 startQuiz()