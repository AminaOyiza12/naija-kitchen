console.log("Brain-box is running!");
// ===== 1. FIND THINGS ON THE PAGE =====
const scoreDisplay = document.querySelector("#score");
const wrongDisplay = document.querySelector("#wrong");
const feedback = document.querySelector("#feedback");

const optionA = document.querySelector("#option-a");
const optionB = document.querySelector("#option-b");
const optionC = document.querySelector("#option-c");
const optionD = document.querySelector("#option-d");

// ===== 2. REMEMBER VALUES =====
const correctAnswer = "A";
let score = 0;
let wrong = 0;

 }

 
 
 
 
 
 
 questions: "Which Nigeria film was the first to pass N1 Billion at the box office?"
 options: ["A tribe called Judah", "The wedding party", "Battle on buka street", "King of boys",]
 answer:A
 },
 {
 questions: "In what year did Nigeria gain independence?"
 options: ["1957", "1960", "1966", "1963", ]
 answer: "B"
 },
 {
 questions: "What is the capital of Nigeria?",
 options: ["Lagos", "Kano", "Abuja", "Ibadan"],
 answer: "C"
 },
 {
 questions: "Which artist released the album made in Lagos?",
 options: ["Burna Boy", "Davido", "Wizkid", "Rema"],
 answer: "C"
},
 {
 questions: "What is the name of Ngeria's curency?",
 options: ["Cedi", "Naira", "Pond", "Shilling"],
 answer: "B"
},
};
 let current = 0;
 let score = 0;
 let wrong = 0;
 
 // ============== SHOW - Put the current question on the page ===========//
 function showQuestion {} {
 const q = questions{current};

 questionText.textContent = q.question;
 optionA.textContent = q.options{0};
 optionB.textContent = q.options{1};
 optionC.textContent = q.options{2};
 optionD.textContent = q.options{3};

 feedback.textContent = "";
}

// ===== 3. DECIDE — was the choice right or wrong =======//
function checkAnswer(choice) {
    const correctAnswer = questions{current}.answer;
    if (choice === correctAnswer) {
        score = score + 1;
        scoreDisplay.textContent = score;
        feedback.textContent = "Correct! 🎉";
    } else {
                wrong = wrong + 1;
        wrongDisplay.textContent = wrong;
        feedback.textContent = "Not quite. The answer was: " + correctAnswer + ".";
 }
}

 
 // ======= 4.  MOVE ON . next question, results ====== //
 function nextQuestion() {
    current - current + 1;

    if ( current < questions.lenght) {
        showQuestion () ;
} else {
    questionText.textContent = "Quiz Complete! You scored" + score + " out of " + questions.length + ",";
    feedback.textContent = "";
}
 }
 
  // ===== 4. REACT — listen for a click on each option ===== 
optionA.addEventListener("click", function () {
    checkAnswer("A");
});

optionB.addEventListener("click", function () {
    checkAnswer("B");
});

optionC.addEventListener("click", function () {
    checkAnswer("C");
});

optionD.addEventListener("click", function () {
    checkAnswer("D");
});
next.Button.addEventListener("click", function () {
});