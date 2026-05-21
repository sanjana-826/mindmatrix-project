/* ============================================
   dashboard.js — Dashboard page logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    const user = requireAuth();
    if (!user) return;

    renderNavbar('dashboard');

    // Update welcome message
    const welcomeEl = document.getElementById('welcomeUser');
    if (welcomeEl) {
        welcomeEl.textContent = user.displayName || user.email;
    }
});
