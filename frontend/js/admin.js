/* ============================================
   admin.js — Admin Panel Logic
   Dashboard stats, Quiz/Debug/DSA CRUD
   ============================================ */

let currentSection = 'dashboard';

document.addEventListener('DOMContentLoaded', () => {
    const user = requireAuth();
    if (!user) return;

    // Admin guard — redirect non-admins
    if (user.role !== 'ADMIN') {
        window.location.href = 'dashboard.html';
        return;
    }

    renderNavbar('admin');
    showSection('dashboard');
});

/* ===========================
   Section Navigation
   =========================== */
function showSection(section) {
    currentSection = section;

    // Update sidebar active state
    document.querySelectorAll('#sidebarNav a').forEach(a => {
        a.classList.toggle('active', a.dataset.section === section);
    });

    const content = document.getElementById('adminContent');
    content.innerHTML = '<div class="admin-loading">Loading...</div>';

    switch (section) {
        case 'dashboard': loadDashboard(); break;
        case 'quiz': loadQuizSection(); break;
        case 'debug': loadDebugSection(); break;
        case 'dsa': loadDsaSection(); break;
    }
}

/* ===========================
   Dashboard
   =========================== */
async function loadDashboard() {
    const content = document.getElementById('adminContent');

    let userCount = 0, quizCount = 0, debugCount = 0, dsaCount = 0;

    try {
        const [users, quiz, debug, dsa] = await Promise.all([
            apiGet('/auth/users/count'),
            apiGet('/quiz/questions/count'),
            apiGet('/debug/problems/count'),
            apiGet('/dsa/problems/count')
        ]);
        userCount = users.count;
        quizCount = quiz.count;
        debugCount = debug.count;
        dsaCount = dsa.count;
    } catch (e) {
        console.error('Failed to load stats:', e);
    }

    content.innerHTML = `
        <div class="admin-page-header">
            <h1>Admin Dashboard</h1>
            <p>Overview of MindMatrix platform data</p>
        </div>
        <div class="admin-stats-grid">
            <div class="admin-stat-card">
                <div class="stat-icon">👥</div>
                <div class="stat-value">${userCount}</div>
                <div class="stat-label">Total Users</div>
            </div>
            <div class="admin-stat-card">
                <div class="stat-icon">🧠</div>
                <div class="stat-value">${quizCount}</div>
                <div class="stat-label">Quiz Questions</div>
            </div>
            <div class="admin-stat-card">
                <div class="stat-icon">🐞</div>
                <div class="stat-value">${debugCount}</div>
                <div class="stat-label">Debug Problems</div>
            </div>
            <div class="admin-stat-card">
                <div class="stat-icon">💻</div>
                <div class="stat-value">${dsaCount}</div>
                <div class="stat-label">DSA Problems</div>
            </div>
        </div>
        <div class="admin-table-wrapper" style="padding: 24px;">
            <h3 style="color: var(--text-primary); margin-bottom: 12px;">Quick Actions</h3>
            <div style="display: flex; gap: 12px; flex-wrap: wrap;">
                <button class="btn btn-primary btn-sm" onclick="showSection('quiz')">Manage Quiz →</button>
                <button class="btn btn-primary btn-sm" onclick="showSection('debug')">Manage Debug →</button>
                <button class="btn btn-primary btn-sm" onclick="showSection('dsa')">Manage DSA →</button>
            </div>
        </div>
    `;
}

/* ===========================
   Quiz Management
   =========================== */
async function loadQuizSection() {
    const content = document.getElementById('adminContent');
    content.innerHTML = `
        <div class="admin-page-header">
            <h1>Quiz Questions</h1>
            <p>Manage multiple-choice quiz questions</p>
        </div>
        <div class="admin-table-wrapper">
            <div class="admin-table-header">
                <h3>All Questions</h3>
                <button class="btn btn-primary btn-sm" onclick="openQuizModal()">+ Add Question</button>
            </div>
            <div id="quizTableBody"><div class="admin-loading">Loading questions...</div></div>
        </div>
    `;

    try {
        const questions = await apiGet('/quiz/questions');
        renderQuizTable(questions);
    } catch (e) {
        document.getElementById('quizTableBody').innerHTML =
            '<div class="admin-empty"><div class="empty-icon">⚠️</div>Failed to load questions. Is the backend running?</div>';
    }
}

function renderQuizTable(questions) {
    const container = document.getElementById('quizTableBody');
    if (!questions.length) {
        container.innerHTML = '<div class="admin-empty"><div class="empty-icon">📭</div>No quiz questions yet. Add one!</div>';
        return;
    }

    container.innerHTML = `
        <table class="admin-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Question</th>
                    <th>Answer</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${questions.map(q => `
                    <tr>
                        <td>${q.id}</td>
                        <td>${escapeHtml(q.question)}</td>
                        <td><span class="badge" style="background:var(--accent);color:#000;">${q.correctAnswer}</span></td>
                        <td class="actions-cell">
                            <button class="btn-edit" onclick='openQuizModal(${JSON.stringify(q).replace(/'/g, "&#39;")})'>✏️ Edit</button>
                            <button class="btn-delete" onclick="deleteQuiz(${q.id})">🗑️ Delete</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function openQuizModal(existing = null) {
    const isEdit = !!existing;
    document.getElementById('modalTitle').textContent = isEdit ? 'Edit Quiz Question' : 'Add Quiz Question';

    document.getElementById('modalBody').innerHTML = `
        <div class="form-group">
            <label>Question</label>
            <textarea id="mQuestion" rows="3">${isEdit ? escapeHtml(existing.question) : ''}</textarea>
        </div>
        <div class="form-group">
            <label>Option A</label>
            <input type="text" id="mOptionA" value="${isEdit ? escapeHtml(existing.optionA) : ''}">
        </div>
        <div class="form-group">
            <label>Option B</label>
            <input type="text" id="mOptionB" value="${isEdit ? escapeHtml(existing.optionB) : ''}">
        </div>
        <div class="form-group">
            <label>Option C</label>
            <input type="text" id="mOptionC" value="${isEdit ? escapeHtml(existing.optionC) : ''}">
        </div>
        <div class="form-group">
            <label>Option D</label>
            <input type="text" id="mOptionD" value="${isEdit ? escapeHtml(existing.optionD) : ''}">
        </div>
        <div class="form-group">
            <label>Correct Answer</label>
            <select id="mCorrectAnswer">
                <option value="A" ${isEdit && existing.correctAnswer === 'A' ? 'selected' : ''}>A</option>
                <option value="B" ${isEdit && existing.correctAnswer === 'B' ? 'selected' : ''}>B</option>
                <option value="C" ${isEdit && existing.correctAnswer === 'C' ? 'selected' : ''}>C</option>
                <option value="D" ${isEdit && existing.correctAnswer === 'D' ? 'selected' : ''}>D</option>
            </select>
        </div>
    `;

    document.getElementById('modalFooter').innerHTML = `
        <button class="btn btn-secondary btn-sm" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary btn-sm" onclick="saveQuiz(${isEdit ? existing.id : 'null'})">${isEdit ? 'Update' : 'Create'}</button>
    `;

    openModal();
}

async function saveQuiz(id) {
    const data = {
        question: document.getElementById('mQuestion').value.trim(),
        optionA: document.getElementById('mOptionA').value.trim(),
        optionB: document.getElementById('mOptionB').value.trim(),
        optionC: document.getElementById('mOptionC').value.trim(),
        optionD: document.getElementById('mOptionD').value.trim(),
        correctAnswer: document.getElementById('mCorrectAnswer').value
    };

    if (!data.question || !data.optionA || !data.optionB || !data.optionC || !data.optionD) {
        showToast('Please fill in all fields', 'error');
        return;
    }

    try {
        if (id) {
            await apiPut('/quiz/questions/' + id, data);
            showToast('Question updated!', 'success');
        } else {
            await apiPost('/quiz/questions', data);
            showToast('Question created!', 'success');
        }
        closeModal();
        loadQuizSection();
    } catch (e) {
        showToast('Error: ' + e.message, 'error');
    }
}

async function deleteQuiz(id) {
    if (!confirm('Are you sure you want to delete this question?')) return;
    try {
        await apiDelete('/quiz/questions/' + id);
        showToast('Question deleted', 'success');
        loadQuizSection();
    } catch (e) {
        showToast('Error: ' + e.message, 'error');
    }
}

/* ===========================
   Debug Management
   =========================== */
async function loadDebugSection() {
    const content = document.getElementById('adminContent');
    content.innerHTML = `
        <div class="admin-page-header">
            <h1>Debug Problems</h1>
            <p>Manage buggy code problems for debugging practice</p>
        </div>
        <div class="admin-table-wrapper">
            <div class="admin-table-header">
                <h3>All Debug Problems</h3>
                <button class="btn btn-primary btn-sm" onclick="openDebugModal()">+ Add Problem</button>
            </div>
            <div id="debugTableBody"><div class="admin-loading">Loading problems...</div></div>
        </div>
    `;

    try {
        const problems = await apiGet('/debug/problems');
        renderDebugTable(problems);
    } catch (e) {
        document.getElementById('debugTableBody').innerHTML =
            '<div class="admin-empty"><div class="empty-icon">⚠️</div>Failed to load problems. Is the backend running?</div>';
    }
}

function renderDebugTable(problems) {
    const container = document.getElementById('debugTableBody');
    if (!problems.length) {
        container.innerHTML = '<div class="admin-empty"><div class="empty-icon">📭</div>No debug problems yet. Add one!</div>';
        return;
    }

    container.innerHTML = `
        <table class="admin-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Error</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${problems.map(p => `
                    <tr>
                        <td>${p.id}</td>
                        <td>${escapeHtml(p.title)}</td>
                        <td>${escapeHtml(p.hint || '').substring(0, 60)}...</td>
                        <td class="actions-cell">
                            <button class="btn-edit" onclick='openDebugModal(${JSON.stringify(p).replace(/'/g, "&#39;")})'>✏️ Edit</button>
                            <button class="btn-delete" onclick="deleteDebug(${p.id})">🗑️ Delete</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function openDebugModal(existing = null) {
    const isEdit = !!existing;
    document.getElementById('modalTitle').textContent = isEdit ? 'Edit Debug Problem' : 'Add Debug Problem';

    document.getElementById('modalBody').innerHTML = `
        <div class="form-group">
            <label>Title</label>
            <input type="text" id="mTitle" value="${isEdit ? escapeHtml(existing.title) : ''}">
        </div>
        <div class="form-group">
            <label>Buggy Code</label>
            <textarea id="mCode" rows="6">${isEdit ? escapeHtml(existing.buggyCode) : ''}</textarea>
        </div>
        <div class="form-group">
            <label>Error Description</label>
            <textarea id="mError" rows="2">${isEdit ? escapeHtml(existing.hint) : ''}</textarea>
        </div>
        <div class="form-group">
            <label>Correct Solution</label>
            <textarea id="mSolution" rows="6">${isEdit ? escapeHtml(existing.correctCode) : ''}</textarea>
        </div>
        <div class="form-group">
            <label>Explanation</label>
            <textarea id="mExplanation" rows="3">${isEdit ? escapeHtml(existing.explanation) : ''}</textarea>
        </div>
    `;

    document.getElementById('modalFooter').innerHTML = `
        <button class="btn btn-secondary btn-sm" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary btn-sm" onclick="saveDebug(${isEdit ? existing.id : 'null'})">${isEdit ? 'Update' : 'Create'}</button>
    `;

    openModal();
}

async function saveDebug(id) {
    const data = {
        title: document.getElementById('mTitle').value.trim(),
        buggyCode: document.getElementById('mCode').value.trim(),
        hint: document.getElementById('mError').value.trim(),
        correctCode: document.getElementById('mSolution').value.trim(),
        explanation: document.getElementById('mExplanation').value.trim(),
        language: 'java',
        difficulty: 'Medium'
    };

    if (!data.title || !data.buggyCode || !data.hint || !data.correctCode || !data.explanation) {
        showToast('Please fill in all fields', 'error');
        return;
    }

    try {
        if (id) {
            await apiPut('/debug/problems/' + id, data);
            showToast('Problem updated!', 'success');
        } else {
            await apiPost('/debug/problems', data);
            showToast('Problem created!', 'success');
        }
        closeModal();
        loadDebugSection();
    } catch (e) {
        showToast('Error: ' + e.message, 'error');
    }
}

async function deleteDebug(id) {
    if (!confirm('Are you sure you want to delete this problem?')) return;
    try {
        await apiDelete('/debug/problems/' + id);
        showToast('Problem deleted', 'success');
        loadDebugSection();
    } catch (e) {
        showToast('Error: ' + e.message, 'error');
    }
}

/* ===========================
   DSA Management
   =========================== */
async function loadDsaSection() {
    const content = document.getElementById('adminContent');
    content.innerHTML = `
        <div class="admin-page-header">
            <h1>DSA Problems</h1>
            <p>Manage Data Structures & Algorithms problems</p>
        </div>
        <div class="admin-table-wrapper">
            <div class="admin-table-header">
                <h3>All DSA Problems</h3>
                <button class="btn btn-primary btn-sm" onclick="openDsaModal()">+ Add Problem</button>
            </div>
            <div id="dsaTableBody"><div class="admin-loading">Loading problems...</div></div>
        </div>
    `;

    try {
        const problems = await apiGet('/dsa/problems');
        renderDsaTable(problems);
    } catch (e) {
        document.getElementById('dsaTableBody').innerHTML =
            '<div class="admin-empty"><div class="empty-icon">⚠️</div>Failed to load problems. Is the backend running?</div>';
    }
}

function renderDsaTable(problems) {
    const container = document.getElementById('dsaTableBody');
    if (!problems.length) {
        container.innerHTML = '<div class="admin-empty"><div class="empty-icon">📭</div>No DSA problems yet. Add one!</div>';
        return;
    }

    container.innerHTML = `
        <table class="admin-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Topic</th>
                    <th>Difficulty</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${problems.map(p => `
                    <tr>
                        <td>${p.id}</td>
                        <td>${escapeHtml(p.title)}</td>
                        <td>${escapeHtml(p.topic || 'N/A')}</td>
                        <td><span class="badge badge-${(p.difficulty || '').toLowerCase()}">${escapeHtml(p.difficulty)}</span></td>
                        <td class="actions-cell">
                            <button class="btn-edit" onclick='openDsaModal(${JSON.stringify(p).replace(/'/g, "&#39;")})'>✏️ Edit</button>
                            <button class="btn-delete" onclick="deleteDsa(${p.id})">🗑️ Delete</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function openDsaModal(existing = null) {
    const isEdit = !!existing;
    document.getElementById('modalTitle').textContent = isEdit ? 'Edit DSA Problem' : 'Add DSA Problem';

    document.getElementById('modalBody').innerHTML = `
        <div class="form-group">
            <label>Title</label>
            <input type="text" id="mTitle" value="${isEdit ? escapeHtml(existing.title) : ''}">
        </div>
        <div class="form-group">
            <label>Topic</label>
            <select id="mTopic">
                <option value="String" ${isEdit && existing.topic === 'String' ? 'selected' : ''}>String</option>
                <option value="Array" ${isEdit && existing.topic === 'Array' ? 'selected' : ''}>Array</option>
                <option value="Stack" ${isEdit && existing.topic === 'Stack' ? 'selected' : ''}>Stack</option>
                <option value="Database" ${isEdit && existing.topic === 'Database' ? 'selected' : ''}>Database</option>
            </select>
        </div>
        <div class="form-group">
            <label>Difficulty</label>
            <select id="mDifficulty">
                <option value="Easy" ${isEdit && existing.difficulty === 'Easy' ? 'selected' : ''}>Easy</option>
                <option value="Medium" ${isEdit && existing.difficulty === 'Medium' ? 'selected' : ''}>Medium</option>
                <option value="Hard" ${isEdit && existing.difficulty === 'Hard' ? 'selected' : ''}>Hard</option>
            </select>
        </div>
        <div class="form-group">
            <label>Description</label>
            <textarea id="mDescription" rows="4">${isEdit ? escapeHtml(existing.description) : ''}</textarea>
        </div>
        <div class="form-group">
            <label>Sample Input</label>
            <textarea id="mSampleInput" rows="2">${isEdit ? escapeHtml(existing.examples) : ''}</textarea>
        </div>
        <div class="form-group">
            <label>Expected Output</label>
            <textarea id="mExpectedOutput" rows="2">${isEdit ? escapeHtml(existing.expectedOutput) : ''}</textarea>
        </div>
    `;

    document.getElementById('modalFooter').innerHTML = `
        <button class="btn btn-secondary btn-sm" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary btn-sm" onclick="saveDsa(${isEdit ? existing.id : 'null'})">${isEdit ? 'Update' : 'Create'}</button>
    `;

    openModal();
}

async function saveDsa(id) {
    const data = {
        title: document.getElementById('mTitle').value.trim(),
        topic: document.getElementById('mTopic').value,
        difficulty: document.getElementById('mDifficulty').value,
        description: document.getElementById('mDescription').value.trim(),
        examples: document.getElementById('mSampleInput').value.trim(),
        expectedOutput: document.getElementById('mExpectedOutput').value.trim()
    };

    if (!data.title || !data.description || !data.examples || !data.expectedOutput) {
        showToast('Please fill in all fields', 'error');
        return;
    }

    try {
        if (id) {
            await apiPut('/dsa/problems/' + id, data);
            showToast('Problem updated!', 'success');
        } else {
            await apiPost('/dsa/problems', data);
            showToast('Problem created!', 'success');
        }
        closeModal();
        loadDsaSection();
    } catch (e) {
        showToast('Error: ' + e.message, 'error');
    }
}

async function deleteDsa(id) {
    if (!confirm('Are you sure you want to delete this problem?')) return;
    try {
        await apiDelete('/dsa/problems/' + id);
        showToast('Problem deleted', 'success');
        loadDsaSection();
    } catch (e) {
        showToast('Error: ' + e.message, 'error');
    }
}

/* ===========================
   Modal Helpers
   =========================== */
function openModal() {
    document.getElementById('adminModal').classList.add('show');
}

function closeModal() {
    document.getElementById('adminModal').classList.remove('show');
}

/* ===========================
   API Helpers (PUT, DELETE)
   =========================== */
async function apiPut(endpoint, data) {
    try {
        const response = await fetch(API_BASE + endpoint, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const result = await response.json();
        if (!response.ok) {
            throw new Error(result.message || `HTTP ${response.status}`);
        }
        return result;
    } catch (err) {
        if (err instanceof TypeError && err.message === 'Failed to fetch') {
            throw new Error('Cannot connect to backend server.');
        }
        throw err;
    }
}

async function apiDelete(endpoint) {
    try {
        const response = await fetch(API_BASE + endpoint, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        });
        if (!response.ok) {
            const error = await response.json().catch(() => ({}));
            throw new Error(error.message || `HTTP ${response.status}`);
        }
        return await response.json().catch(() => ({}));
    } catch (err) {
        if (err instanceof TypeError && err.message === 'Failed to fetch') {
            throw new Error('Cannot connect to backend server.');
        }
        throw err;
    }
}

/* ===========================
   Utility
   =========================== */
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
