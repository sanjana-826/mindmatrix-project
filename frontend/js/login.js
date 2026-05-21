/* ============================================
   login.js — Login & Registration page logic
   Used on index.html only
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // If already logged in, redirect based on role
    const existingUser = getCurrentUser();
    if (existingUser) {
        if (existingUser.role === 'ADMIN') {
            window.location.href = 'admin.html';
        } else {
            window.location.href = 'dashboard.html';
        }
        return;
    }

    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const showSignup = document.getElementById('showSignup');
    const showLogin = document.getElementById('showLogin');
    const loginSection = document.getElementById('loginSection');
    const signupSection = document.getElementById('signupSection');
    const loginError = document.getElementById('loginError');
    const signupError = document.getElementById('signupError');

    // Show previously used emails as a clickable suggestion
    const loginEmailInput = document.getElementById('loginEmail');
    let savedEmails = [];
    try {
        savedEmails = JSON.parse(localStorage.getItem('loginEmails') || '[]');
    } catch(e) {}
    
    // Migration from old single email format
    const lastLoginEmail = localStorage.getItem('lastLoginEmail');
    if (lastLoginEmail && !savedEmails.includes(lastLoginEmail)) {
        savedEmails.push(lastLoginEmail);
        localStorage.setItem('loginEmails', JSON.stringify(savedEmails));
    }

    if (savedEmails.length > 0 && loginEmailInput) {
        // Create clickable suggestion container
        const suggestion = document.createElement('div');
        suggestion.style.position = 'absolute';
        suggestion.style.backgroundColor = 'var(--bg-lighter, #1e1e2e)';
        suggestion.style.padding = '4px 0';
        suggestion.style.borderRadius = '6px';
        suggestion.style.border = '1px solid var(--accent, #00f0ff)';
        suggestion.style.opacity = '0';
        suggestion.style.pointerEvents = 'none';
        suggestion.style.transition = 'all 0.2s ease';
        suggestion.style.zIndex = '100';
        suggestion.style.right = '0';
        suggestion.style.left = '0';
        suggestion.style.top = '100%';
        suggestion.style.marginTop = '6px';
        suggestion.style.boxShadow = '0 4px 15px rgba(0, 240, 255, 0.2)';
        suggestion.style.maxHeight = '150px';
        suggestion.style.overflowY = 'auto';

        savedEmails.forEach(email => {
            const item = document.createElement('div');
            item.innerHTML = `Continue as <strong style="color:white;">${email}</strong>`;
            item.style.padding = '8px 12px';
            item.style.fontSize = '0.9rem';
            item.style.color = 'var(--accent, #00f0ff)';
            item.style.cursor = 'pointer';
            item.addEventListener('mouseenter', () => item.style.backgroundColor = 'rgba(0, 240, 255, 0.1)');
            item.addEventListener('mouseleave', () => item.style.backgroundColor = 'transparent');
            item.addEventListener('mousedown', (e) => {
                e.preventDefault();
                loginEmailInput.value = email;
                suggestion.style.opacity = '0';
                suggestion.style.pointerEvents = 'none';
                const passInput = document.getElementById('loginPassword');
                if (passInput) passInput.focus();
            });
            suggestion.appendChild(item);
        });

        const wrapper = loginEmailInput.parentElement;
        wrapper.style.position = 'relative';
        wrapper.appendChild(suggestion);

        let hideTimeout;

        const showSuggestion = () => {
            if (loginEmailInput.value === '') {
                clearTimeout(hideTimeout);
                suggestion.style.opacity = '1';
                suggestion.style.pointerEvents = 'auto';
            }
        };

        const hideSuggestion = () => {
            clearTimeout(hideTimeout);
            hideTimeout = setTimeout(() => {
                suggestion.style.opacity = '0';
                suggestion.style.pointerEvents = 'none';
            }, 200); // slight delay to allow click
        };

        loginEmailInput.addEventListener('mouseenter', showSuggestion);
        loginEmailInput.addEventListener('focus', showSuggestion);
        loginEmailInput.addEventListener('click', showSuggestion);
        loginEmailInput.addEventListener('mouseleave', hideSuggestion);
        loginEmailInput.addEventListener('blur', hideSuggestion);
        loginEmailInput.addEventListener('input', () => {
            if (loginEmailInput.value !== '') hideSuggestion();
            else showSuggestion();
        });

        suggestion.addEventListener('mouseenter', () => {
            clearTimeout(hideTimeout);
            suggestion.style.opacity = '1';
            suggestion.style.pointerEvents = 'auto';
        });
        suggestion.addEventListener('mouseleave', hideSuggestion);
    }

    // --- Password visibility toggle ---
    document.querySelectorAll('.toggle-password').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const input = document.getElementById(targetId);
            const eyeOpen = btn.querySelector('.eye-open');
            const eyeClosed = btn.querySelector('.eye-closed');

            if (input.type === 'password') {
                input.type = 'text';
                eyeOpen.style.display = 'none';
                eyeClosed.style.display = 'block';
            } else {
                input.type = 'password';
                eyeOpen.style.display = 'block';
                eyeClosed.style.display = 'none';
            }
        });
    });

    // Toggle between login and signup
    showSignup.addEventListener('click', (e) => {
        e.preventDefault();
        loginSection.style.display = 'none';
        signupSection.style.display = 'block';
    });
    showLogin.addEventListener('click', (e) => {
        e.preventDefault();
        signupSection.style.display = 'none';
        loginSection.style.display = 'block';
    });

    // Handle Login
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        loginError.classList.remove('show');

        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;

        if (!email || !password) {
            loginError.textContent = 'Please fill in all fields';
            loginError.classList.add('show');
            return;
        }

        try {
            const btn = loginForm.querySelector('button[type="submit"]');
            btn.disabled = true;
            btn.textContent = 'Logging in...';

            const result = await apiPost('/auth/login', { email, password });

            // Restrict admin login from student portal
            if (result.role === 'ADMIN') {
                loginError.innerHTML = 'Admins must use the <a href="admin-login.html" style="color: var(--accent); text-decoration: underline;">Admin Login</a> portal.';
                loginError.classList.add('show');
                btn.disabled = false;
                btn.textContent = 'Login';
                return;
            }

            saveUser(result);
            let emails = [];
            try { emails = JSON.parse(localStorage.getItem('loginEmails') || '[]'); } catch(e) {}
            emails = emails.filter(e => e !== email);
            emails.unshift(email);
            if (emails.length > 5) emails.pop();
            localStorage.setItem('loginEmails', JSON.stringify(emails));
            localStorage.setItem('lastLoginEmail', email);
            window.location.href = 'dashboard.html';
        } catch (err) {
            loginError.textContent = err.message || 'Login failed';
            loginError.classList.add('show');
            const btn = loginForm.querySelector('button[type="submit"]');
            btn.disabled = false;
            btn.textContent = 'Login';
        }
    });

    // Handle Signup
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        signupError.classList.remove('show');

        const displayName = document.getElementById('signupName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const password = document.getElementById('signupPassword').value;

        if (!displayName || !email || !password) {
            signupError.textContent = 'Please fill in all fields';
            signupError.classList.add('show');
            return;
        }
        if (password.length < 6) {
            signupError.textContent = 'Password must be at least 6 characters';
            signupError.classList.add('show');
            return;
        }

        try {
            const btn = signupForm.querySelector('button[type="submit"]');
            btn.disabled = true;
            btn.textContent = 'Creating account...';

            const result = await apiPost('/auth/register', { email, password, displayName });
            saveUser(result);
            let emails = [];
            try { emails = JSON.parse(localStorage.getItem('loginEmails') || '[]'); } catch(e) {}
            emails = emails.filter(e => e !== email);
            emails.unshift(email);
            if (emails.length > 5) emails.pop();
            localStorage.setItem('loginEmails', JSON.stringify(emails));
            localStorage.setItem('lastLoginEmail', email);
            window.location.href = 'dashboard.html';
        } catch (err) {
            signupError.textContent = err.message || 'Registration failed';
            signupError.classList.add('show');
            const btn = signupForm.querySelector('button[type="submit"]');
            btn.disabled = false;
            btn.textContent = 'Create Account';
        }
    });
});
