/* ============================================
   admin-login.js — Admin Login Logic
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

    const adminLoginForm = document.getElementById('adminLoginForm');
    const loginError = document.getElementById('loginError');

    // Show previously used emails as a clickable suggestion
    const loginEmailInput = document.getElementById('loginEmail');
    let savedEmails = [];
    try {
        savedEmails = JSON.parse(localStorage.getItem('loginEmails') || '[]');
    } catch (e) { }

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

    // Toggle password visibility
    document.querySelectorAll('.toggle-password').forEach(btn => {
        btn.addEventListener('click', () => {
            const input = document.getElementById(btn.dataset.target);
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

    // Handle admin login
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value;

            if (!email || !password) {
                loginError.textContent = 'Please enter both email and password.';
                loginError.classList.add('show');
                return;
            }

            try {
                const btn = adminLoginForm.querySelector('button[type="submit"]');
                const originalText = btn.textContent;
                btn.disabled = true;
                btn.textContent = 'Authenticating...';

                const result = await apiPost('/auth/login', { email, password });

                // CRITICAL: Ensure only admins can log in through this portal
                if (result.role !== 'ADMIN') {
                    loginError.textContent = 'Access Denied: You do not have administrative privileges.';
                    loginError.classList.add('show');
                    btn.disabled = false;
                    btn.textContent = originalText;
                    return;
                }

                saveUser(result);
                let emails = [];
                try { emails = JSON.parse(localStorage.getItem('loginEmails') || '[]'); } catch (e) { }
                emails = emails.filter(e => e !== email);
                emails.unshift(email);
                if (emails.length > 5) emails.pop();
                localStorage.setItem('loginEmails', JSON.stringify(emails));
                localStorage.setItem('lastLoginEmail', email);
                window.location.href = 'admin.html';
            } catch (err) {
                loginError.textContent = err.message || 'Login failed';
                loginError.classList.add('show');
                const btn = adminLoginForm.querySelector('button[type="submit"]');
                btn.disabled = false;
                btn.textContent = 'Admin Login';
            }
        });
    }

    // Hide error on input
    document.querySelectorAll('input').forEach(input => {
        input.addEventListener('input', () => {
            if (loginError) loginError.classList.remove('show');
        });
    });
});
