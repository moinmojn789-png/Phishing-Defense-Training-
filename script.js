// Navigation Logic
const sections = document.querySelectorAll('.module-section');
const navBtns = document.querySelectorAll('.nav-btn');

function navigateTo(targetId) {
    // Hide all sections
    sections.forEach(sec => {
        sec.classList.remove('active');
        sec.classList.add('hidden');
    });
    
    // Show target section
    const targetSec = document.getElementById(targetId);
    if (targetSec) {
        targetSec.classList.remove('hidden');
        // Small delay to trigger animation
        setTimeout(() => targetSec.classList.add('active'), 10);
    }
    
    // Update nav buttons
    navBtns.forEach(btn => {
        if (btn.getAttribute('data-target') === targetId) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Attach event listeners to nav buttons
navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        navigateTo(btn.getAttribute('data-target'));
    });
});

// Toast Notification
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.remove('hidden');
    toast.style.animation = 'none';
    toast.offsetHeight; /* trigger reflow */
    toast.style.animation = '';
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

// Tooltips on Red Flags
const redFlags = document.querySelectorAll('.red-flag');
redFlags.forEach(flag => {
    flag.addEventListener('mouseenter', (e) => {
        const tooltip = e.target.getAttribute('data-tooltip');
        // The CSS handles showing the tooltip visually via pseudo-elements, 
        // but we can optionally add dynamic console logs or ARIA updates here.
    });
});

// Quiz Logic
const quizData = [
    {
        question: "You receive an email from 'paypa1.com' asking you to reset your password. What should you do?",
        options: [
            "Click the link and change my password immediately.",
            "Reply to the email asking for confirmation.",
            "Delete the email and go to the real paypal.com directly if concerned.",
            "Forward the email to my friends so they know."
        ],
        correct: 2,
        explanation: "Always check the domain. 'paypa1' is a misspelling. Never click links in suspicious emails; navigate directly to the trusted site."
    },
    {
        question: "A caller claiming to be from IT asks for your password to fix a 'critical server issue'. This is an example of:",
        options: [
            "A standard IT procedure.",
            "Vishing (Voice Phishing).",
            "Whaling.",
            "A firewall."
        ],
        correct: 1,
        explanation: "Vishing uses phone calls. Also, legitimate IT staff will never ask for your password."
    },
    {
        question: "Which of the following is NOT a common red flag in a phishing email?",
        options: [
            "A sense of extreme urgency.",
            "Generic greetings like 'Dear Customer'.",
            "Perfect spelling and grammar.",
            "Mismatched sender addresses."
        ],
        correct: 2,
        explanation: "Phishing emails often have poor spelling and grammar. Perfect spelling is not a typical red flag, although sophisticated attacks can have perfect grammar."
    },
    {
        question: "Why should you hover over a hyperlink before clicking it?",
        options: [
            "To see the actual URL destination it points to.",
            "To download the webpage faster.",
            "To automatically scan it for viruses.",
            "To translate the link into your language."
        ],
        correct: 0,
        explanation: "Hovering reveals the true destination of the link, which attackers often disguise as a legitimate website."
    }
];

let currentQuestion = 0;
let score = 0;

const quizContainer = document.getElementById('quiz-question-container');
const quizProgress = document.getElementById('quiz-progress');

function renderQuiz() {
    if (currentQuestion >= quizData.length) {
        showQuizResults();
        return;
    }
    
    const q = quizData[currentQuestion];
    quizProgress.style.width = `${((currentQuestion) / quizData.length) * 100}%`;
    
    let html = `<div class="question-blob">
        <h3>Question ${currentQuestion + 1} of ${quizData.length}</h3>
        <p>${q.question}</p>
        <div class="options-container">
    `;
    
    q.options.forEach((opt, idx) => {
        html += `<button class="quiz-option" onclick="handleAnswer(${idx})">${opt}</button>`;
    });
    
    html += `</div></div>`;
    quizContainer.innerHTML = html;
}

function handleAnswer(selectedIndex) {
    const q = quizData[currentQuestion];
    const options = document.querySelectorAll('.quiz-option');
    
    // Disable buttons
    options.forEach(btn => btn.disabled = true);
    
    if (selectedIndex === q.correct) {
        options[selectedIndex].classList.add('correct');
        score++;
        showToast("Correct! " + q.explanation);
    } else {
        options[selectedIndex].classList.add('incorrect');
        options[q.correct].classList.add('correct');
        showToast("Incorrect. " + q.explanation);
    }
    
    setTimeout(() => {
        currentQuestion++;
        renderQuiz();
    }, 3500);
}

function showQuizResults() {
    quizProgress.style.width = `100%`;
    quizContainer.classList.add('hidden');
    
    const resultContainer = document.getElementById('quiz-result');
    resultContainer.classList.remove('hidden');
    resultContainer.classList.add('fade-in');
    
    const percentage = Math.round((score / quizData.length) * 100);
    let message = "";
    if (percentage === 100) message = "Perfect! You're a security expert.";
    else if (percentage >= 75) message = "Great job! Keep staying vigilant.";
    else message = "Room for improvement. Review the modules and try again.";
    
    resultContainer.innerHTML = `
        <div class="results-blob">
            <h3>Training Complete!</h3>
            <div class="score-display">${score} / ${quizData.length}</div>
            <p>${message}</p>
            <button class="primary-btn mt-4" onclick="resetQuiz()">Retake Quiz <i class="fa-solid fa-rotate-right"></i></button>
            <button class="secondary-btn mt-4" onclick="navigateTo('hero')">Back to Start</button>
        </div>
    `;
}

function resetQuiz() {
    currentQuestion = 0;
    score = 0;
    quizContainer.classList.remove('hidden');
    document.getElementById('quiz-result').classList.add('hidden');
    renderQuiz();
}

// Initialize
renderQuiz();
