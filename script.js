// Sample questions
let questions = [
    {
        question: "What is the capital of France?",
        options: ["Paris", "London", "Rome", "Berlin"],
        answer: "Paris"
    },
    {
        question: "Which language runs in a web browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        answer: "JavaScript"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: "Mars"
    },
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Text Markup Language", "Hyperloop Machine Language", "None"],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which company developed the React framework?",
        options: ["Facebook", "Google", "Microsoft", "Apple"],
        answer: "Facebook"
    }
];

// Shuffle questions and options
questions = questions.sort(() => Math.random() - 0.5);
questions.forEach(q => q.options = q.options.sort(() => Math.random() - 0.5));

let currentQuestion = 0;
let score = 0;
let time = 15;
let timer;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const scoreboard = document.getElementById("scoreboard");
const scoreEl = document.getElementById("score");
const totalQuestionsEl = document.getElementById("total-questions");
const messageEl = document.getElementById("message");
const timeEl = document.getElementById("time");
const timerBar = document.getElementById("timer-bar");
const progressBar = document.getElementById("progress-bar");

const generateBtn = document.getElementById("generate-certificate-btn");
const canvas = document.getElementById("certificate-canvas");
const downloadLink = document.getElementById("download-link");

// Load a question
function loadQuestion() {
    resetTimer();
    const q = questions[currentQuestion];
    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";

    q.options.forEach(option => {
        const btn = document.createElement("button");
        btn.classList.add("option-btn");
        btn.textContent = option;
        btn.onclick = () => selectAnswer(option, btn);
        optionsEl.appendChild(btn);
    });

    updateProgress();
}

// Handle answer selection
function selectAnswer(selected, btn) {
    const correct = questions[currentQuestion].answer;
    const buttons = document.querySelectorAll(".option-btn");
    buttons.forEach(b => b.disabled = true);

    if (selected === correct) {
        score++;
        btn.classList.add("correct");
    } else {
        btn.classList.add("wrong");
        buttons.forEach(b => {
            if (b.textContent === correct) b.classList.add("correct");
        });
    }

    clearInterval(timer);
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < questions.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }, 1000);
}

// Show quiz result
function showResult() {
    document.getElementById("quiz").classList.add("hidden");
    scoreboard.classList.remove("hidden");
    scoreEl.textContent = score;
    totalQuestionsEl.textContent = questions.length;

    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) messageEl.textContent = "Excellent!";
    else if (percentage >= 50) messageEl.textContent = "Good job!";
    else messageEl.textContent = "Better luck next time!";
}

// Restart quiz
function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    document.getElementById("quiz").classList.remove("hidden");
    scoreboard.classList.add("hidden");

    questions = questions.sort(() => Math.random() - 0.5);
    questions.forEach(q => q.options = q.options.sort(() => Math.random() - 0.5));

    loadQuestion();
}

// Timer
function resetTimer() {
    clearInterval(timer);
    time = 15;
    timeEl.textContent = time;
    timerBar.style.width = "100%";

    timer = setInterval(() => {
        time--;
        timeEl.textContent = time;
        timerBar.style.width = `${(time / 15) * 100}%`;
        if (time === 0) {
            clearInterval(timer);
            selectAnswer(""); // treat as wrong
        }
    }, 1000);
}

// Update progress bar
function updateProgress() {
    const percent = ((currentQuestion) / questions.length) * 100;
    progressBar.style.width = `${percent}%`;
}

// Generate certificate
generateBtn.onclick = () => {
    const name = document.getElementById("student-name").value.trim();
    if (!name) {
        alert("Please enter your name!");
        return;
    }
    generateCertificate(name);
};

function generateCertificate(name) {
    const ctx = canvas.getContext("2d");
    canvas.width = 800;
    canvas.height = 600;

    // Background
    ctx.fillStyle = "#f9f9f9";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Border
    ctx.strokeStyle = "#2d89ef";
    ctx.lineWidth = 8;
    ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

    // Title
    ctx.fillStyle = "#2d89ef";
    ctx.font = "40px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Certificate of Completion", canvas.width/2, 100);

    // Student Name
    ctx.fillStyle = "#333";
    ctx.font = "30px Arial";
    ctx.fillText(name, canvas.width/2, 250);

    // Message
    ctx.font = "24px Arial";
    ctx.fillText(`has successfully completed the Quiz`, canvas.width/2, 300);

    // Score
    ctx.fillText(`Score: ${score} / ${questions.length}`, canvas.width/2, 350);

    // Date
    const date = new Date().toLocaleDateString();
    ctx.font = "20px Arial";
    ctx.fillText(`Date: ${date}`, canvas.width/2, 500);

    // Show canvas and download link
    canvas.classList.remove("hidden");
    downloadLink.classList.remove("hidden");

    // Convert to image for download
    const dataURL = canvas.toDataURL("image/png");
    downloadLink.href = dataURL;
}
loadQuestion();
