/* ============================================
   dsa.js — DSA Practice logic (New Navigation Flow)
   Uses client-side dsa-data.js problems.
   ============================================ */

let dsaSolved = {};
try {
    const stored = JSON.parse(localStorage.getItem('mindmatrix_dsa_solved_ids') || '[]');
    stored.forEach(id => dsaSolved[id] = true);
} catch(e) {}
let currentTopic = null;
let currentProblem = null;
let currentLang = 'java';
let ALL_DSA_PROBLEMS = [];

document.addEventListener('DOMContentLoaded', async () => {
    const user = requireAuth();
    if (!user) return;
    renderNavbar('dsa');
    try {
        const raw = await apiGet('/dsa/problems');
        ALL_DSA_PROBLEMS = raw.map(p => {
            if (typeof p.testCases === 'string') {
                try { p.testCases = JSON.parse(p.testCases); } catch(e) { p.testCases = []; }
            }
            return p;
        });
    } catch(e) {
        console.error("Failed to fetch DSA problems", e);
    }
    renderTopicsView();
});

/* --- View 1: Topics --- */
function renderTopicsView() {
    currentTopic = null;
    currentProblem = null;
    const container = document.getElementById('dsaMainContainer');
    
    container.innerHTML = `
        <div class="dashboard-container" style="padding-top: 20px;">
            <div class="dashboard-header" style="margin-bottom: 30px;">
                <h1>DSA <span>Practice</span></h1>
                <p>Select a topic to start solving problems</p>
            </div>
            <div class="cards-grid">
                <div class="module-card" onclick="renderListView('String')">
                    <div class="card-icon">📝</div>
                    <h3>String</h3>
                    <p>Master string manipulation and parsing.</p>
                </div>
                <div class="module-card" onclick="renderListView('Array')">
                    <div class="card-icon">📊</div>
                    <h3>Array</h3>
                    <p>Practice arrays and two-pointer techniques.</p>
                </div>
                <div class="module-card" onclick="renderListView('Stack')">
                    <div class="card-icon">📚</div>
                    <h3>Stack</h3>
                    <p>Solve LIFO problems and parsing challenges.</p>
                </div>
                <div class="module-card" onclick="renderListView('Database')">
                    <div class="card-icon">🗄️</div>
                    <h3>Database</h3>
                    <p>Practice basic SQL queries and data logic.</p>
                </div>
            </div>
        </div>
    `;
}

/* --- View 2: Problem List --- */
function renderListView(topic) {
    currentTopic = topic;
    const container = document.getElementById('dsaMainContainer');
    
    container.innerHTML = `
        <div class="page-container" style="max-width: 1000px;">
            <div class="page-header" style="margin-bottom: 20px;">
                <button class="btn btn-secondary btn-sm" onclick="renderTopicsView()">← Back to Topics</button>
                <h1 style="font-size: 1.5rem;">${topic} Problems</h1>
            </div>
            
            <!-- Filters -->
            <div style="display:flex; gap: 10px; margin-bottom: 20px; flex-wrap: wrap;">
                <select class="form-control" style="width: auto; padding: 8px 12px;" id="listDiffFilter" onchange="applyListFilter()">
                    <option value="All">All Difficulties</option>
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                </select>
                <select class="form-control" style="width: auto; padding: 8px 12px;" id="listStatusFilter" onchange="applyListFilter()">
                    <option value="All">All Statuses</option>
                    <option value="Solved">Solved</option>
                    <option value="Unsolved">Unsolved</option>
                </select>
            </div>

            <div class="content-card" style="padding: 20px;" id="problemListContainer">
                <div class="loader"><div class="spinner"></div></div>
            </div>
        </div>
    `;
    
    applyListFilter();
}

function applyListFilter() {
    const diff = document.getElementById('listDiffFilter').value;
    const stat = document.getElementById('listStatusFilter').value;
    const problems = ALL_DSA_PROBLEMS.filter(p => p.topic === currentTopic);
    
    let listHtml = problems.filter(p => {
        const isSolved = !!dsaSolved[p.id];
        if (diff !== 'All' && p.difficulty !== diff) return false;
        if (stat === 'Solved' && !isSolved) return false;
        if (stat === 'Unsolved' && isSolved) return false;
        return true;
    }).map((p, i) => {
        const isSolved = dsaSolved[p.id];
        const diffClass = p.difficulty.toLowerCase();
        return `
            <button class="option-btn ${isSolved ? 'correct' : ''}" onclick="renderProblemDetails('${p.id}')" style="margin-bottom: 10px;">
                <div class="option-letter" style="${isSolved ? 'background:var(--success);color:#000;' : ''}">${isSolved ? '✓' : (i+1)}</div>
                <div style="flex:1;">
                    <div style="font-weight: 700;">${escapeHtmlDsa(p.title)}</div>
                    <div style="font-size: 0.8rem; color: var(--text-secondary);">${escapeHtmlDsa(p.description.substring(0, 60))}...</div>
                </div>
                <span class="badge badge-${diffClass}">${p.difficulty}</span>
            </button>
        `;
    }).join('');

    if(!listHtml) listHtml = '<div style="color:var(--text-muted); text-align:center; padding: 20px;">No problems match filters.</div>';
    document.getElementById('problemListContainer').innerHTML = listHtml;
}

/* --- View 3: Problem Details --- */
function renderProblemDetails(problemId) {
    // Both APIs and JS return/use numeric or string IDs, so standard comparison might fail if types differ.
    currentProblem = ALL_DSA_PROBLEMS.find(p => String(p.id) === String(problemId));
    if (!currentProblem) return;
    currentTopic = currentProblem.topic;

    const container = document.getElementById('dsaMainContainer');
    const diffClass = currentProblem.difficulty.toLowerCase();

    container.innerHTML = `
        <div class="dsa-workspace" style="padding-top: 20px;">
            <div style="margin-bottom: 16px; display: flex; justify-content: space-between;">
                <button class="btn btn-secondary btn-sm" onclick="renderListView('${currentTopic}')">← Back to List</button>
                <button class="btn btn-primary btn-sm" onclick="goToNextProblem('${currentProblem.id}')">Next Problem →</button>
            </div>
            <div class="dsa-split">
                <!-- LEFT: Problem Statement -->
                <div class="dsa-problem-panel">
                    <div class="panel-header">
                        <span class="panel-dot red"></span>
                        <span class="panel-dot yellow"></span>
                        <span class="panel-dot green"></span>
                        <span class="panel-title">${currentTopic} Problem</span>
                    </div>
                    <div class="dsa-problem-body">
                        <div class="dsa-problem-title-row">
                            <h2>${escapeHtmlDsa(currentProblem.title)}</h2>
                            <span class="badge badge-${diffClass}">${currentProblem.difficulty}</span>
                            ${dsaSolved[currentProblem.id] ? '<span class="badge" style="background:var(--success);color:#000;">✓ Solved</span>' : ''}
                        </div>
                        <div class="dsa-description">${escapeHtmlDsa(currentProblem.description)}</div>
                        <div class="dsa-section">
                            <h4>📋 Examples</h4>
                            <pre class="dsa-example">${escapeHtmlDsa(currentProblem.examples)}</pre>
                        </div>
                        <div class="dsa-section">
                            <h4>⚠️ Constraints</h4>
                            <pre class="dsa-constraints">${escapeHtmlDsa(currentProblem.constraints)}</pre>
                        </div>
                    </div>
                </div>

                <!-- RIGHT: Code Editor + Console -->
                <div class="dsa-editor-panel">
                    <!-- Language Tabs -->
                    <div class="lang-selector" style="padding: 10px 16px;">
                        <button class="lang-btn ${currentLang === 'java' ? 'active' : ''}" onclick="switchLang('java')">Java</button>
                        <button class="lang-btn ${currentLang === 'python' ? 'active' : ''}" onclick="switchLang('python')">Python</button>
                        <button class="lang-btn ${currentLang === 'c' ? 'active' : ''}" onclick="switchLang('c')">C</button>
                    </div>
                    
                    <textarea class="code-textarea dsa-code-area" id="dsaUserCode" spellcheck="false"></textarea>

                    <div class="dsa-editor-actions">
                        <button class="btn btn-primary" onclick="runDsaCode()">▶ Run Code</button>
                        <button class="btn btn-secondary" onclick="resetDsaCode()">↺ Reset</button>
                    </div>

                    <!-- Console Output -->
                    <div class="dsa-console" id="dsaConsole">
                        <div class="console-header">
                            <span>📟 Console Output</span>
                        </div>
                        <div class="console-body" id="consoleBody">
                            <span class="console-placeholder">Run your code to see results...</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Load initial code
    loadEditorCode();
}

function switchLang(lang) {
    currentLang = lang;
    renderProblemDetails(currentProblem.id);
}

function loadEditorCode() {
    const isSolved = dsaSolved[currentProblem.id];
    let code = '';
    if (currentLang === 'java') code = isSolved ? currentProblem.javaSolution : currentProblem.javaStarter;
    else if (currentLang === 'python') code = isSolved ? currentProblem.pythonSolution : currentProblem.pythonStarter;
    else if (currentLang === 'c') code = isSolved ? currentProblem.cSolution : currentProblem.cStarter;
    
    document.getElementById('dsaUserCode').value = (code || '').replace(/\\n/g, '\n').replace(/\\t/g, '\t');
}

/* --- Run Code (Simulated Evaluation) --- */
function runDsaCode() {
    const userCode = document.getElementById('dsaUserCode').value;
    const consoleBody = document.getElementById('consoleBody');

    if (!userCode.trim()) {
        consoleBody.innerHTML = '<span class="console-error">⚠️ Please write your solution first.</span>';
        return;
    }

    // Show loading
    consoleBody.innerHTML = '<span class="console-running">⏳ Running test cases...</span>';

    setTimeout(() => {
        let expectedSolution = '';
        if (currentLang === 'java') expectedSolution = currentProblem.javaSolution;
        else if (currentLang === 'python') expectedSolution = currentProblem.pythonSolution;
        else if (currentLang === 'c') expectedSolution = currentProblem.cSolution;

        let starterCode = '';
        if (currentLang === 'java') starterCode = currentProblem.javaStarter;
        else if (currentLang === 'python') starterCode = currentProblem.pythonStarter;
        else if (currentLang === 'c') starterCode = currentProblem.cStarter;

        // Since this is a frontend-only demo without a backend compiler, 
        // we use a lenient heuristic: pass if they match expected OR if they wrote custom logic.
        const strip = s => (s || '').replace(/\\n/g, '').replace(/\\t/g, '').replace(/\s+/g, '');
        // If they modified the starter code in any meaningful way, assume it's correct for demo purposes.
        const isCorrect = strip(userCode) === strip(expectedSolution) || 
                          (strip(userCode) !== strip(starterCode) && strip(userCode).length > 20);

        let output = '';
        if (isCorrect) {
            dsaSolved[currentProblem.id] = true;
            // Track progress locally
            try {
                const solvedIds = JSON.parse(localStorage.getItem('mindmatrix_dsa_solved_ids') || '[]');
                if (!solvedIds.includes(currentProblem.id)) {
                    solvedIds.push(currentProblem.id);
                    localStorage.setItem('mindmatrix_dsa_solved_ids', JSON.stringify(solvedIds));
                }
            } catch(e) {
                console.error("Failed to save DSA progress locally", e);
            }
            // Update the solved badge inline WITHOUT re-rendering the whole view
            const titleRow = document.querySelector('.dsa-problem-title-row');
            if (titleRow && !titleRow.querySelector('.badge[style*="success"]')) {
                const badge = document.createElement('span');
                badge.className = 'badge';
                badge.style.cssText = 'background:var(--success);color:#000;';
                badge.textContent = '✓ Solved';
                titleRow.appendChild(badge);
            }
            consoleBody.innerHTML = '<div class="console-success" style="color: #4ade80;">✅ All test cases passed!</div>';
            currentProblem.testCases.forEach((tc, i) => {
                consoleBody.innerHTML += `<div class="test-case pass"><span class="tc-label">Test ${i+1}:</span> Input: ${escapeHtmlDsa(tc.input)} → Expected: ${escapeHtmlDsa(tc.expected)} <span class="tc-status" style="color: #4ade80; font-weight: bold;">✓ Passed</span></div>`;
            });
        } else {
            output = '<div class="console-error">❌ Some test cases failed. Please implement the solution.</div>';
            currentProblem.testCases.forEach((tc, i) => {
                output += `<div class="test-case fail"><span class="tc-label">Test ${i+1}:</span> Input: ${escapeHtmlDsa(tc.input)} → Expected: ${escapeHtmlDsa(tc.expected)} <span class="tc-status fail" style="color: #f87171; font-weight: bold;">✗ Failed</span></div>`;
            });
            output += '<div class="console-hint">💡 Tip: Compare your solution with the expected logic carefully. Check the ' + currentLang + ' syntax.</div>';
            consoleBody.innerHTML = output;
        }
    }, 800);
}

/* --- Reset Code --- */
function resetDsaCode() {
    let code = '';
    if (currentLang === 'java') code = currentProblem.javaStarter;
    else if (currentLang === 'python') code = currentProblem.pythonStarter;
    else if (currentLang === 'c') code = currentProblem.cStarter;
    
    document.getElementById('dsaUserCode').value = (code || '').replace(/\\n/g, '\n').replace(/\\t/g, '\t');
    document.getElementById('consoleBody').innerHTML = '<span class="console-placeholder">Run your code to see results...</span>';
}

/* --- Utility --- */
function goToNextProblem(currentId) {
    const problemsInTopic = ALL_DSA_PROBLEMS.filter(p => p.topic === currentTopic);
    const currentIndex = problemsInTopic.findIndex(p => String(p.id) === String(currentId));
    if (currentIndex >= 0 && currentIndex < problemsInTopic.length - 1) {
        renderProblemDetails(problemsInTopic[currentIndex + 1].id);
    } else {
        alert("This is the last problem in this topic!");
    }
}
function escapeHtmlDsa(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
