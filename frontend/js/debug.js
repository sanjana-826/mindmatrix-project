/* ============================================
   debug.js — Debug Lab logic (Complete Rewrite)
   Uses client-side debug-data.js questions.
   No backend dependency for content.
   ============================================ */

let currentLang = 'java';
let currentQuestions = [];
let currentIdx = 0;
let currentGridPage = 0;
let solvedMap = {}; // track solved: { 'j1': true, ... }
let ALL_DEBUG_QUESTIONS = [];

document.addEventListener('DOMContentLoaded', async () => {
    const user = requireAuth();
    if (!user) return;
    renderNavbar('debug');
    initLangSelector();
    await loadProgress(user.id);
    try {
        ALL_DEBUG_QUESTIONS = await apiGet('/debug/problems');
    } catch (e) {
        console.error("Failed to fetch debug problems", e);
    }
    loadQuestions('java');
});

async function loadProgress(userId) {
    try {
        const solvedIds = await apiGet(`/debug/progress/${userId}`);
        solvedIds.forEach(id => {
            solvedMap[String(id)] = true;
        });

        // Sync to local storage for the UI profile dropdown
        try {
            localStorage.setItem('mindmatrix_debug_solved_ids', JSON.stringify(solvedIds.map(String)));
        } catch (e) { }
    } catch (e) {
        console.error("Failed to load debug progress", e);
    }
}

/* --- Language Selector --- */
function initLangSelector() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const lang = btn.getAttribute('data-lang');
            loadQuestions(lang);
        });
    });
}

/* --- Load Questions for Language --- */
function loadQuestions(lang) {
    currentLang = lang;
    currentQuestions = ALL_DEBUG_QUESTIONS; // Show all questions

    // Jump to the first question of the selected language
    const firstIdx = currentQuestions.findIndex(q => q.language === lang);
    if (firstIdx !== -1) {
        currentIdx = firstIdx;
        currentGridPage = Math.floor(firstIdx / 20);
    } else {
        currentIdx = 0;
        currentGridPage = 0;
    }

    renderQuestionGrid();
    renderQuestion();
}

function syncLangSelector(lang) {
    document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
    const btn = document.querySelector(`.lang-btn[data-lang="${lang}"]`);
    if (btn) btn.classList.add('active');
}

/* --- Question Grid (dot navigation) --- */
function renderQuestionGrid() {
    const grid = document.getElementById('questionGrid');
    const PAGE_SIZE = 20;
    const totalPages = Math.ceil(currentQuestions.length / PAGE_SIZE);

    if (currentGridPage >= totalPages) currentGridPage = Math.max(0, totalPages - 1);

    const startIdx = currentGridPage * PAGE_SIZE;
    const endIdx = Math.min(startIdx + PAGE_SIZE, currentQuestions.length);

    let html = '';
    for (let i = startIdx; i < endIdx; i++) {
        const q = currentQuestions[i];
        const isSolved = solvedMap[String(q.id)];
        const solved = isSolved ? 'solved' : '';
        const active = i === currentIdx ? 'active' : '';
        const displayLabel = isSolved ? '✓' : (i + 1);
        html += `<button class="q-dot ${solved} ${active}" onclick="jumpToQuestion(${i})" title="Q${i + 1}: ${q.title}">${displayLabel}</button>`;
    }

    if (totalPages > 1) {
        html += `<button class="q-dot" onclick="nextGridPage()" title="Next Questions" style="background: transparent; border: 1px solid var(--accent); color: var(--accent); font-weight: bold;">→</button>`;
    }

    grid.innerHTML = html;
}

function nextGridPage() {
    const PAGE_SIZE = 20;
    const totalPages = Math.ceil(currentQuestions.length / PAGE_SIZE);
    currentGridPage++;
    if (currentGridPage >= totalPages) {
        currentGridPage = 0;
    }
    currentIdx = currentGridPage * PAGE_SIZE;
    renderQuestionGrid();
    renderQuestion();
}

function jumpToQuestion(idx) {
    currentIdx = idx;
    currentGridPage = Math.floor(idx / 20);
    renderQuestionGrid();
    renderQuestion();
}

/* --- Render Current Question --- */
function renderQuestion() {
    const q = currentQuestions[currentIdx];
    if (!q) return;

    syncLangSelector(q.language);

    const ws = document.getElementById('debugWorkspace');
    const diffClass = q.difficulty.toLowerCase();
    const displayBuggy = q.buggyCode ? q.buggyCode.replace(/\\n/g, '\n').replace(/\\t/g, '\t') : '';
    const displayCorrect = q.correctCode ? q.correctCode.replace(/\\n/g, '\n').replace(/\\t/g, '\t') : '';

    ws.innerHTML = `
        <div class="debug-header-bar">
            <div class="debug-meta">
                <span class="debug-q-num">Question ${currentIdx + 1} / ${currentQuestions.length}</span>
                <span class="badge badge-${diffClass}">${q.difficulty}</span>
                ${solvedMap[String(q.id)] ? '<span class="badge" style="background:var(--success);color:#000;">✓ Solved</span>' : ''}
            </div>
            <h2 class="debug-title">🐞 ${escapeHtml(q.title)}</h2>
        </div>

        <div class="debug-split">
            <div class="debug-code-panel">
                <div class="panel-header">
                    <span class="panel-dot red"></span>
                    <span class="panel-dot yellow"></span>
                    <span class="panel-dot green"></span>
                    <span class="panel-title">Buggy Code — Find the error</span>
                </div>
                <pre class="code-editor-display">${escapeHtml(displayBuggy)}</pre>
            </div>

            <div class="debug-answer-panel">
                <div class="panel-header">
                    <span class="panel-dot red"></span>
                    <span class="panel-dot yellow"></span>
                    <span class="panel-dot green"></span>
                    <span class="panel-title">Your Corrected Code</span>
                </div>
                <textarea class="code-textarea" id="userCode" placeholder="Write the corrected code here..." spellcheck="false">${solvedMap[String(q.id)] ? escapeHtml(displayCorrect) : ''}</textarea>
            </div>
        </div>

        <div class="debug-actions">
            <button class="btn btn-primary" onclick="checkDebugAnswer()" id="checkBtn">✅ Check Answer</button>
            <button class="btn btn-secondary" onclick="showHint()" id="hintBtn">💡 Hint</button>
        </div>

        <div class="debug-result" id="debugResult"></div>

        <div class="nav-arrows">
            <button class="btn btn-secondary btn-sm" onclick="prevDebugQ()" ${currentIdx === 0 ? 'disabled' : ''}>← Previous</button>
            <button class="btn btn-primary btn-sm" onclick="nextDebugQ()" ${currentIdx === currentQuestions.length - 1 ? 'disabled' : ''}>Next →</button>
        </div>
    `;
}

/* --- Check Answer --- */
async function checkDebugAnswer() {
    const q = currentQuestions[currentIdx];
    const userCode = document.getElementById('userCode').value;
    const result = document.getElementById('debugResult');

    if (!userCode.trim()) {
        result.className = 'debug-result show fail';
        result.innerHTML = '⚠️ Please write your corrected code first.';
        return;
    }

    // Normalize whitespace for comparison
    const normalize = s => (s || '').replace(/\\n/g, ' ').replace(/\\t/g, ' ').replace(/\s+/g, ' ').trim();
    const isCorrect = normalize(userCode) === normalize(q.correctCode);

    if (isCorrect) {
        const strId = String(q.id);
        const wasAlreadySolved = solvedMap[strId];
        solvedMap[strId] = true;

        if (!wasAlreadySolved) {
            const user = getCurrentUser();
            if (user) {
                try {
                    await apiPost('/debug/progress', {
                        userId: user.id,
                        language: q.language,
                        questionId: strId
                    });
                } catch (e) {
                    console.error("Failed to save progress", e);
                }
            }

            // Track progress locally
            try {
                const solvedIds = JSON.parse(localStorage.getItem('mindmatrix_debug_solved_ids') || '[]');
                if (!solvedIds.includes(strId)) {
                    solvedIds.push(strId);
                    localStorage.setItem('mindmatrix_debug_solved_ids', JSON.stringify(solvedIds));
                }
            } catch (e) {
                console.error("Failed to save debug progress locally", e);
            }
        }

        result.className = 'debug-result show pass';
        result.innerHTML = `🎉 <strong>Correct!</strong> ${q.explanation}`;
        renderQuestionGrid();

        // Update the solved badge inline
        const debugMeta = document.querySelector('.debug-meta');
        if (debugMeta && !debugMeta.querySelector('.badge[style*="success"]')) {
            const badge = document.createElement('span');
            badge.className = 'badge';
            badge.style.cssText = 'background:var(--success);color:#000;';
            badge.textContent = '✓ Solved';
            debugMeta.appendChild(badge);
        }
    } else {
        result.className = 'debug-result show fail';
        result.innerHTML = `❌ <strong>Not quite right.</strong> Try again or use the hint button.`;
    }
}

/* --- Show Hint --- */
function showHint() {
    const q = currentQuestions[currentIdx];
    const result = document.getElementById('debugResult');
    result.className = 'debug-result show hint';
    result.innerHTML = `💡 <strong>Hint:</strong> ${q.hint}`;
}

/* --- Navigation --- */
function nextDebugQ() {
    if (currentIdx < currentQuestions.length - 1) {
        currentIdx++;
        currentGridPage = Math.floor(currentIdx / 20);
        renderQuestionGrid();
        renderQuestion();
    }
}

function prevDebugQ() {
    if (currentIdx > 0) {
        currentIdx--;
        currentGridPage = Math.floor(currentIdx / 20);
        renderQuestionGrid();
        renderQuestion();
    }
}

/* --- Utility --- */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
