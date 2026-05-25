const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Home Tool Markup Language",
            "Hyperlinks and Text Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },

    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "CSS", "Python", "Java"],
        answer: "CSS"
    },

    {
        question: "Which language is used for web interactivity?",
        options: ["C++", "Java", "JavaScript", "PHP"],
        answer: "JavaScript"
    }
];

const questionElement = document.getElementById('question');
const optionsElement = document.getElementById('options');
const nextButton = document.getElementById('next-btn');
const resultBox = document.getElementById('result-box');
const quizBox = document.getElementById('quiz-box');
const scoreElement = document.getElementById('score');

let currentQuestion = 0;
let score = 0;

function loadQuestion() {

    const currentQuiz = questions[currentQuestion];

    questionElement.innerText = currentQuiz.question;

    optionsElement.innerHTML = '';

    currentQuiz.options.forEach(option => {

        const button = document.createElement('button');

        button.innerText = option;
        button.classList.add('option-btn');

        button.addEventListener('click', () => {
            checkAnswer(option);
        });

        optionsElement.appendChild(button);
    });
}

function checkAnswer(selectedOption) {

    if(selectedOption === questions[currentQuestion].answer) {
        score++;
    }

    nextButton.style.display = 'inline-block';
}

nextButton.addEventListener('click', () => {

    currentQuestion++;

    if(currentQuestion < questions.length) {
        loadQuestion();
    }
    else {
        showResult();
    }

    nextButton.style.display = 'none';
});

function showResult() {

    quizBox.classList.add('hidden');
    resultBox.classList.remove('hidden');

    scoreElement.innerText = `You scored ${score} out of ${questions.length}`;
}

function restartQuiz() {

    currentQuestion = 0;
    score = 0;

    resultBox.classList.add('hidden');
    quizBox.classList.remove('hidden');

    loadQuestion();
}

loadQuestion();