/* ============================================
   ui.js — Shared UI utilities
   ============================================ */

/**
 * Show a temporary toast notification.
 */
function showToast(message, type = 'info') {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.style.cssText = `
        position: fixed; bottom: 24px; right: 24px; z-index: 9999;
        padding: 14px 24px; border-radius: 8px; font-family: 'Inter', sans-serif;
        font-size: 0.9rem; font-weight: 500; animation: slideUp 0.3s ease;
        max-width: 360px; box-shadow: 0 4px 20px rgba(0,0,0,0.5);
    `;

    if (type === 'success') {
        toast.style.background = 'rgba(0,255,128,0.15)';
        toast.style.border = '1px solid #00ff80';
        toast.style.color = '#00ff80';
    } else if (type === 'error') {
        toast.style.background = 'rgba(255,71,87,0.15)';
        toast.style.border = '1px solid #ff4757';
        toast.style.color = '#ff4757';
    } else {
        toast.style.background = 'rgba(255,255,255,0.1)';
        toast.style.border = '1px solid #333';
        toast.style.color = '#f0f0f0';
    }

    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/**
 * Format a timestamp string for display.
 */
function formatTime(timestamp) {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/**
 * Render the navbar with active page highlighted and mobile hamburger.
 */
function renderNavbar(activePage) {
    const user = getCurrentUser();
    const displayName = user ? user.displayName : 'Guest';

    const nav = document.getElementById('navbar');
    if (!nav) return;

    nav.innerHTML = `
        <div class="logo" onclick="window.location.href='dashboard.html'" style="cursor:pointer">🧠 MindMatrix</div>
        <button class="nav-hamburger" id="navHamburger" aria-label="Toggle menu">
            <span></span><span></span><span></span>
        </button>
        <div class="nav-links" id="navLinks">
            <a href="dashboard.html" class="${activePage === 'dashboard' ? 'active' : ''}">Dashboard</a>
            <a href="quiz.html" class="${activePage === 'quiz' ? 'active' : ''}">Quiz</a>
            <a href="debug.html" class="${activePage === 'debug' ? 'active' : ''}">Debug</a>
            <a href="dsa.html" class="${activePage === 'dsa' ? 'active' : ''}">DSA</a>
            <a href="chat.html" class="${activePage === 'chat' ? 'active' : ''}">Chat</a>
            <a href="placement.html" class="${activePage === 'placement' ? 'active' : ''}">Placement Prep</a>
        </div>
        <div class="user-profile-trigger" id="profileTrigger">
            <div class="avatar-sm">
                <img src="https://ui-avatars.com/api/?name=${displayName}&background=00ff80&color=0a0a0a" alt="Avatar" id="navAvatar">
                <div class="status-dot"></div>
            </div>
            <span class="user-name-text">${displayName}</span>
            <i class="chevron-down"></i>
        </div>
    `;

    // Inline styles for the trigger to avoid breaking other things
    const trigger = document.getElementById('profileTrigger');
    if (trigger) {
        trigger.style.cssText = `
            display: flex; align-items: center; gap: 12px; cursor: pointer;
            padding: 6px 12px; border-radius: 30px; transition: var(--transition);
            background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05);
        `;
        trigger.addEventListener('mouseover', () => {
            trigger.style.background = 'rgba(0,255,128,0.05)';
            trigger.style.borderColor = 'var(--accent)';
        });
        trigger.addEventListener('mouseout', () => {
            trigger.style.background = 'rgba(255,255,255,0.03)';
            trigger.style.borderColor = 'rgba(255,255,255,0.05)';
        });
        trigger.addEventListener('click', () => toggleProfilePanel(true));

        const avatarSm = trigger.querySelector('.avatar-sm');
        avatarSm.style.cssText = `
            position: relative; width: 32px; height: 32px;
        `;
        const navAvatar = document.getElementById('navAvatar');
        navAvatar.style.cssText = `
            width: 100%; height: 100%; border-radius: 50%; border: 2px solid var(--accent);
        `;
        const statusDot = trigger.querySelector('.status-dot');
        statusDot.style.cssText = `
            position: absolute; bottom: 0; right: 0; width: 10px; height: 10px;
            background: var(--accent); border: 2px solid var(--bg-primary); border-radius: 50%;
        `;
        const nameText = trigger.querySelector('.user-name-text');
        nameText.style.cssText = `
            font-size: 0.85rem; font-weight: 600; color: var(--text-primary);
        `;
    }

    // Hamburger toggle for mobile
    const hamburger = document.getElementById('navHamburger');
    const links = document.getElementById('navLinks');
    if (hamburger && links) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('open');
            links.classList.toggle('mobile-open');
        });
    }
}

/**
 * Render the Profile Panel (Futuristic Popup)
 */
function renderProfilePanel() {
    const user = getCurrentUser();
    const displayName = user ? user.displayName : 'Guest';

    // Check if it already exists
    if (document.getElementById('profilePanel')) return;

    const overlay = document.createElement('div');
    overlay.className = 'profile-panel-overlay';
    overlay.id = 'profileOverlay';
    overlay.onclick = () => toggleProfilePanel(false);

    const panel = document.createElement('div');
    panel.className = 'profile-panel';
    panel.id = 'profilePanel';

    panel.innerHTML = `
        <div class="profile-panel-header">
            <div class="profile-avatar-wrapper">
                <svg class="progress-ring">
                    <circle cx="58" cy="58" r="52"></circle>
                </svg>
                <img src="https://ui-avatars.com/api/?name=${displayName}&background=00ff80&color=0a0a0a&size=128" alt="Profile" class="profile-avatar">
                <div class="online-indicator"></div>
            </div>
            <h2 class="profile-name">${displayName}</h2>
        </div>

        ${(() => {
            const getSolvedCount = (key) => {
                try { return JSON.parse(localStorage.getItem(key) || '[]').length; }
                catch(e) { return 0; }
            };
            const quizSolved = getSolvedCount('mindmatrix_quiz_solved_ids');
            const debugSolved = getSolvedCount('mindmatrix_debug_solved_ids');
            const dsaSolved = getSolvedCount('mindmatrix_dsa_solved_ids');
            return `
        <div style="padding: 16px 24px; border-top: 1px solid rgba(255,255,255,0.05); border-bottom: 1px solid rgba(255,255,255,0.05); background: rgba(0,0,0,0.2);">
            <div style="font-size: 0.75rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; font-weight: 600;">Progress Overview</div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                <span style="color: var(--text-primary); font-size: 0.9rem; display: flex; align-items: center; gap: 8px;">🧠 Quiz Solved</span>
                <span style="color: var(--accent); font-weight: 600;">${quizSolved}/60</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                <span style="color: var(--text-primary); font-size: 0.9rem; display: flex; align-items: center; gap: 8px;">🐞 Debug Solved</span>
                <span style="color: var(--accent); font-weight: 600;">${debugSolved}/60</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
                <span style="color: var(--text-primary); font-size: 0.9rem; display: flex; align-items: center; gap: 8px;">💻 DSA Solved</span>
                <span style="color: var(--accent); font-weight: 600;">${dsaSolved}/20</span>
            </div>
        </div>`;
        })()}

        <div style="padding: 16px 24px; display: flex; flex-direction: column; gap: 8px;">
            <div class="action-card" onclick="logout()" style="justify-content: center; background: rgba(255,71,87,0.1); border-color: rgba(255,71,87,0.2); cursor: pointer; transition: all 0.3s ease;">
                <span class="action-icon" style="color: #ff4757;">🚪</span>
                <span class="action-label" style="color: #ff4757; font-weight: 500;">Logout</span>
            </div>
        </div>

        <div style="padding: 0 24px 24px;">
            <button class="btn btn-secondary btn-block btn-sm" style="border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); color: var(--text-secondary); cursor: pointer; width: 100%; transition: all 0.3s ease;">
                ⚙️ Account Settings
            </button>
        </div>
    `;

    document.body.appendChild(overlay);
    document.body.appendChild(panel);
}

/**
 * Toggle Profile Panel Visibility
 */
function toggleProfilePanel(show) {
    renderProfilePanel(); // Ensure it exists

    const panel = document.getElementById('profilePanel');
    const overlay = document.getElementById('profileOverlay');

    if (show) {
        overlay.classList.add('show');
        panel.classList.add('show');
        document.body.style.overflow = 'hidden'; // Prevent scroll
    } else {
        overlay.classList.remove('show');
        panel.classList.remove('show');
        document.body.style.overflow = '';

        // Remove from DOM after animation if needed, but keeping it is smoother for re-opening
    }
}

/**
 * Logout the user and redirect to login page.
 */
function logout() {
    clearUser();
    window.location.href = 'index.html';
}
