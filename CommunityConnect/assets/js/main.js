/**
 * Community Connect — Main JavaScript
 * Handles: Navbar scroll, theme toggle, plaza selector, scroll reveal
 */

// ===== Theme (run immediately to prevent flash) =====
(function () {
    const saved = localStorage.getItem('cc-theme') || 'light';
    document.documentElement.setAttribute('data-bs-theme', saved);
})();

document.addEventListener('DOMContentLoaded', () => {

    // ===== Navbar Scroll Effect =====
    const navbar = document.querySelector('.cc-navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        });
    }

    // ===== Theme Toggle =====
    const themeToggles = document.querySelectorAll('.cc-theme-toggle');
    themeToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const html = document.documentElement;
            const current = html.getAttribute('data-bs-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            html.setAttribute('data-bs-theme', next);
            localStorage.setItem('cc-theme', next);
        });
    });

    // ===== Plaza Selector =====
    const plazaSelectors = document.querySelectorAll('#plazaSelector, .cc-plaza-selector');

    // Load plazas from Firestore
    if (typeof plazasRef !== 'undefined') {
        plazasRef.orderBy('name').onSnapshot(snapshot => {
            plazaSelectors.forEach(selector => {
                const currentVal = selector.value;
                selector.innerHTML = '<option value="all">All Plazas</option>';
                snapshot.forEach(doc => {
                    const plaza = doc.data();
                    const option = document.createElement('option');
                    option.value = doc.id;
                    option.textContent = plaza.name;
                    selector.appendChild(option);
                });
                // Restore selection
                const savedPlaza = getCurrentPlaza();
                if (savedPlaza && selector.querySelector(`option[value="${savedPlaza}"]`)) {
                    selector.value = savedPlaza;
                }
            });
        });
    }

    // Plaza change event
    plazaSelectors.forEach(selector => {
        selector.addEventListener('change', (e) => {
            setCurrentPlaza(e.target.value);
            // Sync other selectors on the same page
            plazaSelectors.forEach(s => { if (s !== e.target) s.value = e.target.value; });
        });
    });

    // ===== Scroll Reveal Animations =====
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger-children, .cc-timeline-step');
    if (reveals.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, { root: null, rootMargin: '0px 0px -50px 0px', threshold: 0.1 });

        reveals.forEach(el => revealObserver.observe(el));
    }
});

// ===== Shared Utilities =====
function showAlert(container, message, type = 'danger') {
    container.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>`;
}

function validateForm(name, email, description) {
    let errors = [];
    if (!name || name.trim() === '') errors.push("Name cannot be empty.");
    if (!email || !email.includes('@')) errors.push("Please provide a valid email.");
    if (!description || description.trim().length < 10) errors.push("Description must be at least 10 characters.");
    return errors;
}

function getCategoryIcon(category) {
    const icons = {
        'Garbage': 'bi-trash3-fill',
        'Water': 'bi-droplet-fill',
        'Infrastructure': 'bi-cone-striped',
        'Electricity': 'bi-lightning-charge-fill'
    };
    return icons[category] || 'bi-clipboard-fill';
}

function getStatusBadgeClass(status) {
    switch (status) {
        case 'Pending': return 'badge-pending';
        case 'In Progress': return 'badge-progress';
        case 'Resolved': return 'badge-resolved';
        default: return 'bg-secondary-subtle text-secondary';
    }
}
