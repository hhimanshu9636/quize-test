const quizData = [
    {
        question: "What is the capital of India?",
        options: ["New Delhi", "Mumbai", "Kolkata", "Chennai"],
        answer: 0
    },
    {
        question: "What is the currency of India?",
        options: ["Dollar", "Euro", "Pound", "Rupee"],
        answer: 3
    },
    {
        question: "Who  is the best batter in the world?",
        options: ["Virat Kohli", "Rohit Sharma", "Steve Smith", "Kane Williamson"],
        answer: 0
    },
    {
        question:" who is best bolwer in the world?",
        options: ["Jasprit Bumrah", "Mohammed Shami", "Steve Smith", "Kane Williamson"],
        answer: 0
    },
    {
        question: "who is best all rounder in the world?",  
        options: ["Ravindra Jadeja", "Hardik Pandya", "Steve Smith", "Kane Williamson"],
        answer: 0
    },
    {
        question: "who is best wicket keeper in the world?",
        options: ["Rishabh Pant", "KL Rahul", "Steve Smith", "Kane Williamson"],
        answer: 0
    },
    {
        question: "who is best captain in the world?",
        options: ["Rohit Sharma", "Virat Kohli", "Steve Smith", "Kane Williamson"],
        answer: 0
    },
    {
        question: "who is best all rounder in the world?",
        options: ["Ravindra Jadeja", "Hardik Pandya", "Steve Smith", "Kane Williamson"],
        answer: 0
    },
    {
        question: "Js stand for?",
        options: ["Java Script", "Java", "Script", "Java Scripting"],
        answer: 0
    },
    {
        question: "who is the prime minister of india?",
        options: ["Narendra Modi", "Rahul Gandhi", "Sonia Gandhi", "Manmohan Singh"],
        answer: 0
    }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedOptionIndex = null;
let userAnswers = new Array(quizData.length).fill(null);


const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const currentQNum = document.getElementById("current-q-num");
const progressBar = document.getElementById("progress-bar");

const paginationContainer = document.getElementById("pagination-container");

const quizContent = document.getElementById("quiz-content");
const resultContent = document.getElementById("result-content");
const header = document.querySelector(".header");

const scoreText = document.getElementById("score-text");
const feedbackText = document.getElementById("feedback-text");
const restartBtn = document.getElementById("restart-btn");

function renderPagination() {
    if (!paginationContainer) return;
    paginationContainer.innerHTML = "";
    quizData.forEach((_, index) => {
        const btn = document.createElement("button");
        btn.classList.add("page-btn");
        if (index === currentQuestionIndex) {
            btn.classList.add("active");
        }
        if (userAnswers[index] !== null) {
            btn.classList.add("answered");
        }
        btn.innerText = index + 1;
        btn.addEventListener("click", () => {
            currentQuestionIndex = index;
            loadQuestion();
        });
        paginationContainer.appendChild(btn);
    });
}

function loadQuestion() {

    selectedOptionIndex = userAnswers[currentQuestionIndex];
    if (prevBtn) {
        prevBtn.disabled = currentQuestionIndex === 0;
    }

    const currentQuizData = quizData[currentQuestionIndex];
    quizContent.classList.remove("fade-in");
    void quizContent.offsetWidth; 
    quizContent.classList.add("fade-in");

    questionText.innerText = `${currentQuizData.question}`;
    currentQNum.innerText = currentQuestionIndex + 1;
    
    const progressPercentage = ((currentQuestionIndex) / quizData.length) * 100;
    progressBar.style.width = `${progressPercentage}%`;


    optionsContainer.innerHTML = "";
    currentQuizData.options.forEach((option, index) => {
        const optionElement = document.createElement("div");
        optionElement.classList.add("option");
        optionElement.innerText = option;
        
        if (selectedOptionIndex === index) {
            optionElement.classList.add("selected");
        }
        
        optionElement.addEventListener("click", () => selectOption(index, optionElement));
        
        optionsContainer.appendChild(optionElement);
    });

    if (selectedOptionIndex !== null) {
        nextBtn.disabled = false;
    } else {
        nextBtn.disabled = true;
    }

    if (currentQuestionIndex === quizData.length - 1) {
        nextBtn.innerText = "Finish & Show Results";
    } else {
        nextBtn.innerText = "Next Question";
    }
    
    renderPagination();
}

function selectOption(index, optionElement) {
    selectedOptionIndex = index;
    userAnswers[currentQuestionIndex] = index;

    const allOptions = document.querySelectorAll(".option");
    allOptions.forEach(opt => opt.classList.remove("selected"));


    optionElement.classList.add("selected");
    nextBtn.disabled = false;
    
    renderPagination();
}

if (prevBtn) {
    prevBtn.addEventListener("click", () => {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            loadQuestion();
        }
    });
}

nextBtn.addEventListener("click", () => {
    userAnswers[currentQuestionIndex] = selectedOptionIndex;
    currentQuestionIndex++;

    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    score = 0;
    userAnswers.forEach((ans, index) => {
        if (ans !== null && ans === quizData[index].answer) {
            score++;
        }
    });

    quizContent.classList.add("hidden");
    header.classList.add("hidden");
    resultContent.classList.remove("hidden");
    progressBar.style.width = `100%`;
    scoreText.innerText = `${score}/${quizData.length}`;
    if(score === quizData.length) {
        feedbackText.innerText = "Perfect score! You're a genius! ";
    } else if (score >= quizData.length * 0.7) {
        feedbackText.innerText = "Great job! You know your stuff! ";
    } else if (score >= quizData.length * 0.5) {
        feedbackText.innerText = "Good effort! Room for improvement. ";
    } else {
        feedbackText.innerText = "Keep learning and try again! ";
    }
}

restartBtn.addEventListener("click", () => {
    
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = new Array(quizData.length).fill(null);
    
    quizContent.classList.remove("hidden");
    header.classList.remove("hidden");
    resultContent.classList.add("hidden");
    
    loadQuestion();
});
loadQuestion();