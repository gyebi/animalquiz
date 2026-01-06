const translations = {
  en: {
    next: "Next Question",
    playAgain: "Play Again",
    scoreText: (score, total) => `You scored ${score} out of ${total}`
  },
  fr: {
    next: "Question suivante",
    playAgain: "Rejouer",
    scoreText: (score, total) => `Vous avez obtenu ${score} sur ${total}`
  }
};


const animalQuestions = [
  {
    question: {
      en: "Which is the largest land animal in the world?",
      fr: "Quel est le plus grand animal terrestre du monde ?"
    },
    answers: [
      { text: { en: "African Elephant", fr: "Éléphant d’Afrique" }, correct: true },
      { text: { en: "Rhinoceros", fr: "Rhinocéros" }, correct: false },
      { text: { en: "Hippopotamus", fr: "Hippopotame" }, correct: false },
      { text: { en: "Giraffe", fr: "Girafe" }, correct: false }
    ]
  },

  {
    question: {
      en: "Which animal is the fastest on land?",
      fr: "Quel est l’animal le plus rapide sur terre ?"
    },
    answers: [
      { text: { en: "Lion", fr: "Lion" }, correct: false },
      { text: { en: "Horse", fr: "Cheval" }, correct: false },
      { text: { en: "Cheetah", fr: "Guépard" }, correct: true },
      { text: { en: "Leopard", fr: "Léopard" }, correct: false }
    ]
  },

  {
    question: {
      en: "Which animal is known for its long neck?",
      fr: "Quel animal est connu pour son long cou ?"
    },
    answers: [
      { text: { en: "Camel", fr: "Chameau" }, correct: false },
      { text: { en: "Giraffe", fr: "Girafe" }, correct: true },
      { text: { en: "Ostrich", fr: "Autruche" }, correct: false },
      { text: { en: "Llama", fr: "Lama" }, correct: false }
    ]
  },

  {
    question: {
      en: "Which animal is called the king of the jungle?",
      fr: "Quel animal est appelé le roi de la jungle ?"
    },
    answers: [
      { text: { en: "Tiger", fr: "Tigre" }, correct: false },
      { text: { en: "Lion", fr: "Lion" }, correct: true },
      { text: { en: "Elephant", fr: "Éléphant" }, correct: false },
      { text: { en: "Leopard", fr: "Léopard" }, correct: false }
    ]
  },

  {
    question: {
      en: "Which animal can live both on land and in water?",
      fr: "Quel animal peut vivre sur terre et dans l’eau ?"
    },
    answers: [
      { text: { en: "Frog", fr: "Grenouille" }, correct: true },
      { text: { en: "Snake", fr: "Serpent" }, correct: false },
      { text: { en: "Dog", fr: "Chien" }, correct: false },
      { text: { en: "Horse", fr: "Cheval" }, correct: false }
    ]
  },

  {
    question: {
      en: "Which animal is the largest mammal in the world?",
      fr: "Quel est le plus grand mammifère du monde ?"
    },
    answers: [
      { text: { en: "Elephant", fr: "Éléphant" }, correct: false },
      { text: { en: "Blue Whale", fr: "Baleine bleue" }, correct: true },
      { text: { en: "Shark", fr: "Requin" }, correct: false },
      { text: { en: "Dolphin", fr: "Dauphin" }, correct: false }
    ]
  },

  {
    question: {
      en: "Which bird cannot fly?",
      fr: "Quel oiseau ne peut pas voler ?"
    },
    answers: [
      { text: { en: "Eagle", fr: "Aigle" }, correct: false },
      { text: { en: "Penguin", fr: "Pingouin" }, correct: true },
      { text: { en: "Parrot", fr: "Perroquet" }, correct: false },
      { text: { en: "Pigeon", fr: "Pigeon" }, correct: false }
    ]
  },

  {
    question: {
      en: "Which animal is known for changing its color?",
      fr: "Quel animal est connu pour changer de couleur ?"
    },
    answers: [
      { text: { en: "Snake", fr: "Serpent" }, correct: false },
      { text: { en: "Chameleon", fr: "Caméléon" }, correct: true },
      { text: { en: "Lizard", fr: "Lézard" }, correct: false },
      { text: { en: "Frog", fr: "Grenouille" }, correct: false }
    ]
  },

  {
    question: {
      en: "Which animal is famous for its black and white stripes?",
      fr: "Quel animal est célèbre pour ses rayures noires et blanches ?"
    },
    answers: [
      { text: { en: "Tiger", fr: "Tigre" }, correct: false },
      { text: { en: "Zebra", fr: "Zèbre" }, correct: true },
      { text: { en: "Horse", fr: "Cheval" }, correct: false },
      { text: { en: "Cow", fr: "Vache" }, correct: false }
    ]
  },

  {
    question: {
      en: "Which animal is known for carrying its baby in a pouch?",
      fr: "Quel animal est connu pour porter son bébé dans une poche ?"
    },
    answers: [
      { text: { en: "Bear", fr: "Ours" }, correct: false },
      { text: { en: "Kangaroo", fr: "Kangourou" }, correct: true },
      { text: { en: "Monkey", fr: "Singe" }, correct: false },
      { text: { en: "Koala", fr: "Koala" }, correct: false }
    ]
  }
];


const langToggle = document.getElementById("lang-toggle");


const questionElement = document.getElementById("question-container");
const answerElement = document.getElementById("answer-buttons");
const nextQuestion = document.getElementById("next-btn");

let currentLanguage = "en";

let currentanimalQuestionIndex = 0;
let score = 0; 
let quizEnded = false;

langToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "fr" : "en";
  langToggle.textContent = currentLanguage === "en" ? "FR" : "EN";
  loadQuestion();
});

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

  questionElement.innerHTML = questionNumber + ". " + currentQuestion.question[currentLanguage]; 


  currentQuestion.answers.forEach(answer => {

    const button = document.createElement("button");
    button.innerHTML = answer.text[currentLanguage];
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

  questionElement.textContent = translations[currentLanguage].scoreText(score,animalQuestions.length);
  nextQuestion.innerHTML = translations[currentLanguage].playAgain;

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