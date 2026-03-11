// ============================================================
//  Firebase Configuration — Smart Car Care & Wash Service
// ============================================================
//  IMPORTANT: Replace the values below with your actual Firebase
//  project credentials from https://console.firebase.google.com
// ============================================================

// Import Firebase SDKs via CDN (loaded in each HTML page)
// This file assumes the compat libraries are already loaded.

const firebaseConfig = {
    apiKey: "AIzaSyDEmjVf1W_y-P6a0xxAKh3i1PAAJ2vG5VQ",
    authDomain: "car-wash-a9a0d.firebaseapp.com",
    projectId: "car-wash-a9a0d",
    storageBucket: "car-wash-a9a0d.firebasestorage.app",
    messagingSenderId: "932826045421",
    appId: "1:932826045421:web:e3693e9908ac16da6f25e4",
    measurementId: "G-P1R60RQ254"
};

// Initialize Firebase (guard against double-init)
if (!firebase.apps || !firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

// Exported references used across the app
const auth = firebase.auth();
const db = firebase.firestore();

// ── Helpers ─────────────────────────────────────────────────

/**
 * Get the currently signed-in user from Firebase Auth.
 * Returns null if not signed in.
 */
function getCurrentUser() {
    return auth.currentUser;
}

/**
 * Require authentication — redirects to login.html if not logged in.
 * Call this at the top of any protected page's onload handler.
 */
function requireAuth(callback) {
    auth.onAuthStateChanged(user => {
        if (!user) {
            window.location.href = 'login.html';
        } else {
            callback(user);
        }
    });
}

/**
 * Require admin role.
 * Fetches user doc from Firestore and checks role === 'admin'.
 */
async function requireAdmin(callback) {
    auth.onAuthStateChanged(async user => {
        // Check for hardcoded admin user
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const userData = JSON.parse(storedUser);
            if (userData.role === 'admin') {
                callback(user || { uid: userData.uid }, userData);
                return;
            }
        }

        if (!user) {
            window.location.href = 'login.html';
            return;
        }
        const doc = await db.collection('users').doc(user.uid).get();
        const data = doc.data();
        if (!data || data.role !== 'admin') {
            showToast('error', 'Access Denied', 'Admin privileges required.');
            setTimeout(() => { window.location.href = 'packages.html'; }, 2000);
            return;
        }
        callback(user, data);
    });
}

// ── Toast Notification System ────────────────────────────────

function showToast(type = 'info', title = '', message = '') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
    <span class="toast-icon">${icons[type] || '🔔'}</span>
    <div class="toast-body">
      <div class="toast-title">${title}</div>
      ${message ? `<div class="toast-msg">${message}</div>` : ''}
    </div>
  `;

    container.appendChild(toast);
    setTimeout(() => toast.remove(), 4500);
}

/**
 * Set button to loading state.
 * @param {HTMLButtonElement} btn
 * @param {boolean} loading
 */
function setButtonLoading(btn, loading) {
    if (!btn) return;
    if (loading) {
        btn.disabled = true;
        btn.classList.add('loading');
    } else {
        btn.disabled = false;
        btn.classList.remove('loading');
    }
}

/**
 * Format Firestore timestamp or date string to readable format.
 */
function formatDate(val) {
    if (!val) return '—';
    let d;
    if (val.toDate) d = val.toDate();
    else d = new Date(val);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

/**
 * Return a styled badge HTML string for booking status.
 */
function statusBadge(status) {
    const map = {
        'Pending': 'badge-pending',
        'Assigned': 'badge-assigned',
        'In Progress': 'badge-progress',
        'Completed': 'badge-completed',
    };
    const cls = map[status] || 'badge-pending';
    const dots = {
        'Pending': '🟡', 'Assigned': '🔵', 'In Progress': '🟣', 'Completed': '🟢'
    };
    return `<span class="badge ${cls}">${dots[status] || '⚪'} ${status}</span>`;
}
