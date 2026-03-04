// main.js — shared utility (kept for backward compatibility)
// Most logic has been moved inline to HTML pages using firebase-config.js helpers.

function logout() {
    if (typeof auth !== 'undefined') {
        auth.signOut().then(() => {
            localStorage.clear();
            window.location.href = 'login.html';
        });
    } else {
        localStorage.removeItem('user');
        window.location.href = 'login.html';
    }
}