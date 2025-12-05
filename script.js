const questions = [
    {
        question : "1. Which planet is known as the Red Planet?",
        answers: [
            {text : "Venus",correct:false},
            {text : "Earth",correct:false},
            {text : "Mars",correct:true},
            {text : "Jupiter",correct:false},
        ]
    },
    {
      question : "2. What is the largest ocean in the world?",
      answers: [
            {text : "Pacific Ocean",correct:true},
            {text : "Atlantic Ocean",correct:false},
            {text : "Indian Ocean",correct:false},
            {text : "Arctic Ocean",correct:false},
        ]  
    },
    {
      question : "3. Who invented the telephone?",
      answers: [
            {text : "Alexander Graham Bell",correct:true},
            {text : "Albert Einstein",correct:false},
            {text : "Issac Newton",correct:false},
            {text : "Thomas Elva Edison",correct:false},
        ]  
    },
    {
        question : "4. Which is the smallest country in the world?",
        answers: [
            {text : "Maldives",correct:false},
            {text : "Monaco",correct:false},
            {text : "Singapore",correct:false},
            {text : "Vatican City",correct:true},
        ]
    }
]

const buttons = document.querySelector(".answer");
const nextBtn = document.getElementById("next");
const Question = document.getElementById("question");

let currentQuestionIndex = 0;
let score = 0;
function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextBtn.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let questionNo = questions[currentQuestionIndex];
    Question.innerHTML = questionNo.question;

    questionNo.answers.forEach(answer=>{
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        buttons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click",selectAnswer);
    });

}

function resetState(){
    nextBtn.style.display = "none";
    buttons.innerHTML = "";
}

function selectAnswer(e){
    const target = e.target;
    const isCorrect = target.dataset.correct === "true";
    if(isCorrect){
        target.classList.add("correct");
        score++;
    }
    else{
        target.classList.add("incorrect");
    }
    Array.from(buttons.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextBtn.style.display = "block";

}

function showScore(){
    resetState();
    Question.innerHTML = `You scored ${score} out of ${questions.length}!`
    nextBtn.innerHTML = "Play Again";
    nextBtn.style.display = "block";
}

function handleNext(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }
    else{
        showScore();
    }

}

nextBtn.addEventListener("click",()=>{

    if(currentQuestionIndex < questions.length){
        handleNext();
    }
    else{
        startQuiz();
    }
})

startQuiz();