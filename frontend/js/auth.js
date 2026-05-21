/* ============================================
   auth.js — Auth guard for protected pages
   Include this on every page EXCEPT index.html
   ============================================ */

/**
 * Check if user is logged in.
 * If not, redirect to login page.
 * Call this at the top of every protected page's JS.
 */
function requireAuth() {
    const user = getCurrentUser();
    if (!user) {
        window.location.href = 'index.html';
        return null;
    }
    return user;
}
