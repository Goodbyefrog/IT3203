
// HTTP Explained - Milestone 2 Quiz
// This JavaScript grades the answers and displays feedback.

const quizForm = document.getElementById("quizForm");
const timerDisplay = document.getElementById("timer");

let timeLeft = 600; // 10 minutes in seconds
let startTime = Date.now();
let quizSubmitted = false;
let timerInterval;

// Correct answers for each question
const answers = {
    q1: "protocol",
    q2: "a",
    q3: "tls",
    q4: "c",
    q5: "b",
    q6: ["delete", "get", "post"],
    q7: "true",
    q8: "d",
    q9: "c",
    q10: "a"
};

const correctAnswers = [
    "Protocol",
    "A web browser",
    "TLS",
    "GET",
    "Resource not found",
    "GET, POST, and DELETE",
    "True",
    "4xx",
    "HTTP/3",
    "The request was successful"
];

// Display the countdown timer
function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

// Start the timer
function startTimer() {
    updateTimer();

    timerInterval = setInterval(function () {
        timeLeft--;
        updateTimer();

        if (timeLeft <= 0) {
            submitQuiz(true);
        }
    }, 1000);
}

// Get the selected answer for a question
function getAnswer(question) {
    if (question === "q1" || question === "q3") {
        return document.getElementById(question).value.trim().toLowerCase();
    }

    if (question === "q6") {
        return Array.from(
            document.querySelectorAll('input[name="q6"]:checked')
        ).map(input => input.value).sort();
    }

    const selected = document.querySelector(
        `input[name="${question}"]:checked`
    );

    return selected ? selected.value : "";
}

// Compare the user's answer with the answer key
function isCorrect(userAnswer, correctAnswer) {
    if (Array.isArray(correctAnswer)) {
        return Array.isArray(userAnswer) &&
            userAnswer.length === correctAnswer.length &&
            userAnswer.every((answer, index) => answer === correctAnswer[index]);
    }

    return userAnswer === correctAnswer;
}

// Format seconds into minutes and seconds
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return minutes + " minute(s), " + remainingSeconds + " second(s)";
}

// Grade the quiz and display the results
function submitQuiz(timeExpired = false) {
    if (quizSubmitted) return;

    quizSubmitted = true;
    clearInterval(timerInterval);

    const elapsedTime = Math.min(
        600,
        Math.floor((Date.now() - startTime) / 1000)
    );

    let score = 0;
    const feedback = document.getElementById("feedback");
    feedback.innerHTML = "";

    for (let i = 1; i <= 10; i++) {
        const question = "q" + i;
        const userAnswer = getAnswer(question);
        const correct = isCorrect(userAnswer, answers[question]);

        if (correct) {
            score++;
        }

        const item = document.createElement("li");
        item.className = correct ? "correct-answer" : "incorrect-answer";

        let displayedAnswer = userAnswer || "No answer";

        if (Array.isArray(userAnswer)) {
            displayedAnswer = userAnswer.length
                ? userAnswer.join(", ").toUpperCase()
                : "No answer";
        }

        const heading = document.createElement("strong");
        heading.textContent = "Question " + i + ": " +
            (correct ? "Correct" : "Incorrect");

        const yourAnswer = document.createElement("p");
        yourAnswer.textContent = "Your answer: " + displayedAnswer;

        const rightAnswer = document.createElement("p");
        rightAnswer.textContent = "Correct answer: " + correctAnswers[i - 1];

        item.appendChild(heading);
        item.appendChild(yourAnswer);
        item.appendChild(rightAnswer);
        feedback.appendChild(item);
    }

    const passed = score >= 7;

    document.getElementById("passFail").textContent =
        timeExpired
            ? (passed ? "Time is up — you passed!" : "Time is up — you did not pass.")
            : (passed ? "You passed! Good work!" : "You did not pass. Review and try again.");

    document.getElementById("passFail").className =
        passed ? "passed" : "failed";

    document.getElementById("score").textContent =
        score + " out of 10 (" + (score * 10) + "%)";

    document.getElementById("timeSpent").textContent =
        formatTime(elapsedTime);

    document.getElementById("results").hidden = false;

    // Prevent answers from changing after submission
    document.querySelectorAll("#quizForm input").forEach(input => {
        input.disabled = true;
    });

    document.getElementById("submitButton").disabled = true;

    document.getElementById("results").scrollIntoView({
        behavior: "smooth"
    });
}

// Handle quiz submission
quizForm.addEventListener("submit", function (event) {
    event.preventDefault();
    submitQuiz(false);
});

// Reset the quiz and restart the timer
document.getElementById("resetButton").addEventListener("click", function () {
    clearInterval(timerInterval);

    quizForm.reset();

    document.getElementById("results").hidden = true;
    document.getElementById("feedback").innerHTML = "";

    document.querySelectorAll("#quizForm input").forEach(input => {
        input.disabled = false;
    });

    document.getElementById("submitButton").disabled = false;

    timeLeft = 600;
    startTime = Date.now();
    quizSubmitted = false;

    startTimer();
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Start the timer when the page loads
startTimer();
