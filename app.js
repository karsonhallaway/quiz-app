const quizData = [{
    question: "Which array method adds an element to the end of an array?", 
    options: ["push()", "pop()", "shift()", "unshift()"], 
    answer: 0
}, 
{
    question: "What does === check for?",
    options: ["Value only", "Type only", "Both value and type", "Neither"],
    answer: 2
},
{
    question: "What is the result of the following expression? Typeof null",
    options: ["null", "object", "undefined", "number"],
    answer: 1
},
{
    question: "What will be printed to the console when the following code is executed? console.log('Hello World')",
    options: ["hello", "hi", "Hola", "Hello World"],
    answer: 3
},
{
    question: "Which built-in JavaScript array method executes a provided function once for each array element, but does not create a new array and returns undefined?",
    options: ["map()", ".filter()", ".reduce", ".forEach()"],
    answer: 3
}
];

let currentQuestionIndex = 0;
let score = 0;


const nextButton = document.getElementById("next-button");
const restartButton = document.getElementById("restart-button");

function loadQuestion() {
    if (currentQuestionIndex < quizData.length) {
        const currentQuestion = quizData[currentQuestionIndex];

        // get DOM elements
        const questionText = document.getElementById("question-text");
        const optionsContainer = document.getElementById("options-container");

        // display the question
        questionText.textContent = currentQuestion.question;
        
        // clear previous options
        optionsContainer.innerHTML = "";

        // create new option buttons 
        currentQuestion.options.forEach((option, index) => {
            const optionButton = document.createElement("button");
            optionButton.textContent = option;
            optionButton.addEventListener("click",() => selectOption(index));
            optionsContainer.appendChild(optionButton);
        });
    } else {
        // show the final score when quiz is done
        showScore();
    }
};

function selectOption(selectedIndex) {
    const currentQuestion = quizData[currentQuestionIndex];

    // check if answer is correct
    if (selectedIndex === currentQuestion.answer) {
        score ++;
    }

    // move to the next question
    currentQuestionIndex++;

    // load the next question (or show score if done)
    loadQuestion();
}
//Tip: Show function nextQuestion() 
// change the question index and then call the load question function
function nextQuestion() {}

// Tip: show score funtion: this function should hide the quiz contianer -
//  show the final score container
// show message answers correct out of how many
function showScore() {}

// Tip: Show restart function: reset the index 
// reset the score to 0
// call the main function - loadQuestion() 
function restartQuiz() {}

function helloWorld() {
    console.log("Hello World");
}
