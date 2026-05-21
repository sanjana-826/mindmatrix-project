/* ============================================
   api.js — Central API helper
   All backend calls go through here
   ============================================ */

// Base URL — change this if your backend runs on a different port
const API_BASE = 'http://localhost:8080/api';

/**
 * Make a GET request to the backend.
 * @param {string} endpoint — e.g. '/quiz/questions'
 * @returns {Promise<any>} — parsed JSON response
 */
async function apiGet(endpoint) {
    try {
        const response = await fetch(API_BASE + endpoint, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
        });
        if (!response.ok) {
            const error = await response.json().catch(() => ({}));
            throw new Error(error.message || `HTTP ${response.status}`);
        }
        return await response.json();
    } catch (err) {
        console.error(`[API GET ${endpoint}]`, err);
        if (err instanceof TypeError && err.message === 'Failed to fetch') {
            throw new Error('Cannot connect to backend server. Make sure the Spring Boot backend is running on port 8080.');
        }
        throw err;
    }
}

/**
 * Make a POST request to the backend.
 * @param {string} endpoint — e.g. '/auth/login'
 * @param {object} data — request body
 * @returns {Promise<any>} — parsed JSON response
 */
async function apiPost(endpoint, data) {
    try {
        const response = await fetch(API_BASE + endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const result = await response.json();
        if (!response.ok) {
            throw new Error(result.message || `HTTP ${response.status}`);
        }
        return result;
    } catch (err) {
        console.error(`[API POST ${endpoint}]`, err);
        if (err instanceof TypeError && err.message === 'Failed to fetch') {
            throw new Error('Cannot connect to backend server. Make sure the Spring Boot backend is running on port 8080.');
        }
        throw err;
    }
}

/**
 * Get current logged-in user from localStorage.
 * Returns null if not logged in.
 */
function getCurrentUser() {
    const user = localStorage.getItem('mindmatrix_user');
    return user ? JSON.parse(user) : null;
}

/**
 * Save user session to localStorage.
 */
function saveUser(userData) {
    localStorage.setItem('mindmatrix_user', JSON.stringify(userData));
}

/**
 * Clear user session (logout).
 */
function clearUser() {
    localStorage.removeItem('mindmatrix_user');
}
