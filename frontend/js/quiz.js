/* ============================================
   quiz.js — Quiz Arena logic
   ============================================ */

let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let answered = false;
const MAX_QUESTIONS = 10;

function initQuiz() {
    console.log("Initializing Quiz...");
    const user = requireAuth();
    if (!user) return;
    renderNavbar('quiz');
    showDifficultySelection();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initQuiz);
} else {
    initQuiz();
}

function showDifficultySelection() {
    const scoreBar = document.getElementById('scoreBar');
    if (scoreBar) scoreBar.style.display = 'none';

    const container = document.getElementById('quizContent');
    container.innerHTML = `
        <div style="text-align: center; margin-bottom: 32px;">
            <h2 style="font-size: 2rem; margin-bottom: 12px;">Select Difficulty</h2>
            <p style="color: var(--text-secondary);">Choose your challenge level to begin the quiz.</p>
        </div>
        <div class="difficulty-cards">
            <div class="difficulty-card" onclick="startQuiz('easy')">
                <div class="diff-icon" style="color: var(--accent);">🟢</div>
                <h3>Easy</h3>
                <p>Perfect for beginners. Test your fundamental knowledge.</p>
            </div>
            <div class="difficulty-card" onclick="startQuiz('medium')">
                <div class="diff-icon" style="color: var(--warning);">🟡</div>
                <h3>Medium</h3>
                <p>Intermediate level. Requires deeper understanding.</p>
            </div>
            <div class="difficulty-card" onclick="startQuiz('hard')">
                <div class="diff-icon" style="color: var(--danger);">🔴</div>
                <h3>Hard</h3>
                <p>Advanced concepts. Only for the brave!</p>
            </div>
        </div>
    `;
}

function startQuiz(difficulty) {
    const allQuestions = QUIZ_QUESTIONS[difficulty] || [];

    // Shuffle and pick 10 questions
    const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
    let selectedQuestions = shuffled.slice(0, MAX_QUESTIONS);

    // Shuffle options for each question
    currentQuestions = selectedQuestions.map(q => {
        const options = [
            { id: 'A', text: q.optionA },
            { id: 'B', text: q.optionB },
            { id: 'C', text: q.optionC },
            { id: 'D', text: q.optionD }
        ];
        // Shuffle options
        options.sort(() => 0.5 - Math.random());

        // Find new correct answer letter after shuffle
        let newCorrectAnswer = '';
        const remappedOptions = {};
        const letters = ['A', 'B', 'C', 'D'];

        options.forEach((opt, idx) => {
            remappedOptions['option' + letters[idx]] = opt.text;
            if (opt.id === q.correctAnswer) {
                newCorrectAnswer = letters[idx];
            }
        });

        return {
            ...q,
            optionA: remappedOptions.optionA,
            optionB: remappedOptions.optionB,
            optionC: remappedOptions.optionC,
            optionD: remappedOptions.optionD,
            correctAnswer: newCorrectAnswer
        };
    });

    currentIndex = 0;
    score = 0;

    const scoreBar = document.getElementById('scoreBar');
    if (scoreBar) scoreBar.style.display = 'block';

    renderQuestion();
}

function escapeHTML(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function renderQuestion() {
    answered = false;
    const q = currentQuestions[currentIndex];
    updateScore();

    const container = document.getElementById('quizContent');
    container.style.opacity = '0';

    setTimeout(() => {
        container.innerHTML = `
            <div class="content-card">
                <p style="color:var(--text-secondary);margin-bottom:8px;font-size:0.85rem">
                    Question ${currentIndex + 1} of ${currentQuestions.length}
                </p>
                <h2>${escapeHTML(q.question)}</h2>
                <div class="options-list">
                    <button class="option-btn" onclick="selectAnswer('A', this)" data-answer="A">
                        <span class="option-letter">A</span> <span>${escapeHTML(q.optionA)}</span>
                    </button>
                    <button class="option-btn" onclick="selectAnswer('B', this)" data-answer="B">
                        <span class="option-letter">B</span> <span>${escapeHTML(q.optionB)}</span>
                    </button>
                    <button class="option-btn" onclick="selectAnswer('C', this)" data-answer="C">
                        <span class="option-letter">C</span> <span>${escapeHTML(q.optionC)}</span>
                    </button>
                    <button class="option-btn" onclick="selectAnswer('D', this)" data-answer="D">
                        <span class="option-letter">D</span> <span>${escapeHTML(q.optionD)}</span>
                    </button>
                </div>
                <div id="resultMsg" class="result-display"></div>
            </div>
            <div class="nav-arrows">
                <button class="btn btn-secondary btn-sm" onclick="showDifficultySelection()">Quit Quiz</button>
                <button class="btn btn-primary btn-sm" onclick="nextQuestion()" id="nextBtn" style="display:none">Next →</button>
            </div>
        `;
        container.style.transition = 'opacity 0.3s ease';
        container.style.opacity = '1';
    }, 150);
}

function selectAnswer(letter, btn) {
    if (answered) return;
    answered = true;

    // Disable all buttons
    document.querySelectorAll('.option-btn').forEach(b => b.style.pointerEvents = 'none');

    const q = currentQuestions[currentIndex];
    const isCorrect = letter === q.correctAnswer;
    const resultMsg = document.getElementById('resultMsg');

    if (isCorrect) {
        btn.classList.add('correct');
        score++;
        resultMsg.className = 'result-display show pass';
        resultMsg.innerHTML = '🎉 Correct! Well done!';

        // Track progress locally
        try {
            const solvedIds = JSON.parse(localStorage.getItem('mindmatrix_quiz_solved_ids') || '[]');
            if (!solvedIds.includes(q.id)) {
                solvedIds.push(q.id);
                localStorage.setItem('mindmatrix_quiz_solved_ids', JSON.stringify(solvedIds));
            }
        } catch(e) {
            console.error("Failed to save quiz progress locally", e);
        }
    } else {
        btn.classList.add('wrong');
        // Highlight correct answer
        document.querySelectorAll('.option-btn').forEach(b => {
            if (b.dataset.answer === q.correctAnswer) b.classList.add('correct');
        });
        resultMsg.className = 'result-display show fail';
        resultMsg.innerHTML = '❌ Wrong! The correct answer was ' + q.correctAnswer;
    }

    updateScore();

    // Show next or finish button
    const nextBtn = document.getElementById('nextBtn');
    if (nextBtn) {
        nextBtn.style.display = 'inline-flex';
        if (currentIndex === currentQuestions.length - 1) {
            nextBtn.textContent = 'Finish Quiz';
            nextBtn.onclick = showFinalScore;
        }
    }
}

function nextQuestion() {
    if (currentIndex < currentQuestions.length - 1) {
        currentIndex++;
        renderQuestion();
    }
}

function updateScore() {
    const scoreEl = document.getElementById('scoreValue');
    if (scoreEl) scoreEl.textContent = `${score} / ${currentQuestions.length}`;

    const progressFill = document.getElementById('progressFill');
    if (progressFill) {
        const percentage = ((currentIndex + (answered ? 1 : 0)) / currentQuestions.length) * 100;
        progressFill.style.width = percentage + '%';
    }
}

function showFinalScore() {
    const container = document.getElementById('quizContent');
    const scoreBar = document.getElementById('scoreBar');
    if (scoreBar) scoreBar.style.display = 'none';

    const percentage = Math.round((score / currentQuestions.length) * 100);
    let emoji = percentage >= 80 ? '🏆' : percentage >= 50 ? '👍' : '💪';

    container.style.opacity = '0';

    setTimeout(() => {
        container.innerHTML = `
            <div class="content-card" style="text-align:center;padding:48px">
                <div style="font-size:4rem;margin-bottom:16px">${emoji}</div>
                <h2>Quiz Complete!</h2>
                <p style="font-size:1.5rem;color:var(--accent);font-weight:700;margin:16px 0">
                    ${score} / ${currentQuestions.length} (${percentage}%)
                </p>
                <p style="color:var(--text-secondary);margin-bottom:32px">
                    ${percentage >= 80 ? 'Excellent work!' : percentage >= 50 ? 'Good effort, keep practicing!' : 'Keep learning, you will get there!'}
                </p>
            <div style="display:flex; gap:16px; justify-content:center;">
                <button class="btn btn-secondary" onclick="showDifficultySelection()">Change Difficulty</button>
                <button class="btn btn-primary" onclick="startQuiz('${getDifficultyFromQuestions()}')">Try Again</button>
            </div>
            </div >
            `;
        container.style.opacity = '1';
    }, 150);
}

function getDifficultyFromQuestions() {
    // Determine difficulty based on the first question id
    if (!currentQuestions.length) return 'easy';
    const id = currentQuestions[0].id;
    if (id.startsWith('e')) return 'easy';
    if (id.startsWith('m')) return 'medium';
    if (id.startsWith('h')) return 'hard';
    return 'easy';
}
