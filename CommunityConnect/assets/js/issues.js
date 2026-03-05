/**
 * Community Connect — Issues Feed Logic
 * Real-time Firestore queries with search, category, and status filtering
 */

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('issuesContainer');
    const noIssues = document.getElementById('noIssuesMessage');
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const statusFilters = document.querySelectorAll('.filter-status');
    const clearFiltersBtn = document.getElementById('clearFiltersBtn');

    if (!container) return;

    let allIssues = [];
    let currentStatus = 'All';

    // Real-time listener for issues
    function startListening() {
        const plazaId = getCurrentPlaza();
        let query = issuesRef.orderBy('createdAt', 'desc');

        if (plazaId !== 'all') {
            query = issuesRef.where('plazaId', '==', plazaId).orderBy('createdAt', 'desc');
        }

        query.onSnapshot(snapshot => {
            allIssues = [];
            snapshot.forEach(doc => {
                allIssues.push({ id: doc.id, ...doc.data() });
            });
            filterAndRender();
        }, err => {
            console.error('Issues listener error:', err);
            container.innerHTML = `
                <div class="col-12 text-center py-5">
                    <i class="bi bi-exclamation-triangle display-1 mb-3" style="color: var(--status-pending-text);"></i>
                    <h4 class="fw-bold">Failed to load issues</h4>
                    <p style="color: var(--text-muted);">${err.message}</p>
                </div>`;
        });
    }

    // Filter and render
    function filterAndRender() {
        const searchTerm = (searchInput?.value || '').toLowerCase();
        const category = categoryFilter?.value || 'All';

        const filtered = allIssues.filter(issue => {
            const matchesSearch = issue.title.toLowerCase().includes(searchTerm) ||
                issue.location.toLowerCase().includes(searchTerm) ||
                (issue.plazaName || '').toLowerCase().includes(searchTerm);
            const matchesCategory = category === 'All' || issue.category === category;
            const matchesStatus = currentStatus === 'All' || issue.status === currentStatus;
            return matchesSearch && matchesCategory && matchesStatus;
        });

        renderIssues(filtered);
    }

    function renderIssues(issues) {
        container.innerHTML = '';

        if (issues.length === 0) {
            noIssues?.classList.remove('d-none');
            return;
        }

        noIssues?.classList.add('d-none');

        issues.forEach(issue => {
            const statusClass = getStatusBadgeClass(issue.status);
            const icon = getCategoryIcon(issue.category);

            const categoryColors = {
                'Garbage': 'rgba(16, 185, 129, 0.15)', // Emerland/Green
                'Water': 'rgba(6, 182, 212, 0.15)',    // Cyan
                'Infrastructure': 'rgba(249, 115, 22, 0.15)', // Orange
                'Electricity': 'rgba(234, 179, 8, 0.15)', // Yellow
                'Other': 'rgba(168, 85, 247, 0.15)'    // Purple
            };
            const hoverColor = categoryColors[issue.category] || categoryColors['Other'];

            const cardHTML = `
                <div class="col-md-6 col-lg-4">
                    <a href="issue-detail?id=${issue.id}" class="text-decoration-none d-block h-100">
                        <div class="card border-0 rounded-4 h-100 cc-issue-card text-body" style="--card-hover-bg: ${hoverColor};">
                            <div class="card-body p-4 d-flex flex-column">
                            <div class="d-flex justify-content-between align-items-start mb-3">
                                <span class="badge ${statusClass} rounded-pill px-3 py-2 fw-medium">${issue.status}</span>
                                <small style="color: var(--text-muted);">${timeAgo(issue.createdAt)}</small>
                            </div>
                            <h5 class="fw-bold mb-3 flex-grow-1">${issue.title}</h5>
                            <div class="d-flex align-items-center mb-2 small" style="color: var(--text-muted);">
                                <i class="bi ${icon} me-2"></i>
                                <span class="fw-medium">${issue.category}</span>
                            </div>
                            <div class="d-flex align-items-center small" style="color: var(--text-muted);">
                                <i class="bi bi-geo-alt-fill me-2"></i>
                                <span>${issue.location}</span>
                            </div>
                            ${issue.plazaName ? `
                            <div class="d-flex align-items-center mt-2 small" style="color: var(--text-muted);">
                                <i class="bi bi-building me-2"></i>
                                <span>${issue.plazaName}</span>
                            </div>` : ''}
                        </div>
                        </div>
                    </a>
                </div>`;
            container.insertAdjacentHTML('beforeend', cardHTML);
        });
    }

    // Event listeners
    searchInput?.addEventListener('input', filterAndRender);
    categoryFilter?.addEventListener('change', filterAndRender);

    statusFilters.forEach(btn => {
        btn.addEventListener('click', (e) => {
            statusFilters.forEach(b => {
                b.classList.remove('active', 'cc-btn-primary', 'shadow-sm');
                b.classList.add('btn-outline-secondary');
            });
            const target = e.currentTarget;
            target.classList.remove('btn-outline-secondary');
            target.classList.add('active', 'cc-btn-primary', 'shadow-sm');
            currentStatus = target.dataset.status;
            filterAndRender();
        });
    });

    clearFiltersBtn?.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        if (categoryFilter) categoryFilter.value = 'All';
        statusFilters.forEach(b => {
            b.classList.remove('active', 'cc-btn-primary', 'shadow-sm');
            b.classList.add('btn-outline-secondary');
        });
        if (statusFilters[0]) {
            statusFilters[0].classList.remove('btn-outline-secondary');
            statusFilters[0].classList.add('active', 'cc-btn-primary', 'shadow-sm');
        }
        currentStatus = 'All';
        filterAndRender();
    });

    // Start listening
    startListening();

    // Re-listen when plaza changes
    window.addEventListener('plaza-changed', startListening);
});
