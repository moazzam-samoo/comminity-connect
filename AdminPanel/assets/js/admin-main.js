/**
 * Admin Panel — Main JavaScript
 * Theme toggle + shared utilities
 */

// Theme (prevent flash)
(function () {
    const saved = localStorage.getItem('cc-admin-theme') || 'light';
    document.documentElement.setAttribute('data-bs-theme', saved);
})();

document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('themeToggle');
    if (toggle) {
        const updateLabel = () => {
            const current = document.documentElement.getAttribute('data-bs-theme');
            toggle.innerHTML = current === 'dark'
                ? '<i class="bi bi-sun-fill"></i> <span>Light Mode</span>'
                : '<i class="bi bi-moon-fill"></i> <span>Dark Mode</span>';
        };
        updateLabel();
        toggle.addEventListener('click', () => {
            const html = document.documentElement;
            const next = html.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
            html.setAttribute('data-bs-theme', next);
            localStorage.setItem('cc-admin-theme', next);
            updateLabel();
        });
    }
});

function getStatusBadgeClass(status) {
    switch (status) {
        case 'Pending': return 'badge-pending';
        case 'In Progress': return 'badge-progress';
        case 'Resolved': return 'badge-resolved';
        default: return 'bg-secondary';
    }
}
