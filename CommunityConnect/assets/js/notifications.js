/**
 * Community Connect — Real-time Notifications & Alerts Feed
 * Listens for admin notifications, shows banners, updates unread badge, and powers notifications.html
 */

document.addEventListener('DOMContentLoaded', () => {
    if (typeof notificationsRef === 'undefined') return;

    const banner = document.getElementById('notificationBanner');
    const bannerText = document.getElementById('notificationText');
    const navBade = document.getElementById('navUnreadBadge');

    // Setup banner dismissal logic (lasts until browser refresh/close)
    if (banner) {
        const closeBtn = banner.querySelector('.close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                sessionStorage.setItem('cc_banner_dismissed', 'true');
                banner.classList.remove('active');
            });
        }
    }

    // Elements specific to returning the full feed (notifications.html)
    const container = document.getElementById('notificationsContainer');
    const noNotificationsMsg = document.getElementById('noNotificationsMsg');
    const markAllReadBtn = document.getElementById('markAllReadBtn');
    const isNotificationsPage = !!container;

    // Track unread status using localStorage
    let lastSeenNotifTime = parseInt(localStorage.getItem('cc_last_seen_notif')) || 0;

    // We fetch a larger limit to power both the badge and the feed page
    const fetchLimit = isNotificationsPage ? 50 : 10;

    // Listen for active notifications
    notificationsRef
        .orderBy('createdAt', 'desc')
        .limit(fetchLimit)
        .onSnapshot(snapshot => {

            const currentPlaza = getCurrentPlaza();
            let activeAlerts = [];
            let unreadCount = 0;

            snapshot.forEach(doc => {
                const notif = { id: doc.id, ...doc.data() };

                // Only show active alerts and filter by current plaza locally
                if (notif.isActive === true && (notif.plazaId === 'all' || notif.plazaId === currentPlaza || currentPlaza === 'all')) {
                    activeAlerts.push(notif);

                    // Check if it's unread
                    const notifTime = notif.createdAt ? notif.createdAt.toMillis() : Date.now();
                    if (notifTime > lastSeenNotifTime) {
                        unreadCount++;
                    }
                }
            });

            // 1. Update the Notification Banner (Only show the MOST RECENT alert in banner)
            if (banner && bannerText) {
                // Check if user has dismissed the banner in this session
                const isDismissed = sessionStorage.getItem('cc_banner_dismissed') === 'true';

                if (activeAlerts.length > 0 && !isDismissed) {
                    const latestNotif = activeAlerts[0];
                    const icon = getTypeIcon(latestNotif.type);
                    bannerText.innerHTML = `${icon} <strong>${latestNotif.title}</strong> — ${latestNotif.message}`;
                    banner.classList.add('active');
                } else {
                    banner.classList.remove('active');
                }
            }

            // 2. Update the Navbar Badge
            if (navBade) {
                if (unreadCount > 0) {
                    navBade.textContent = unreadCount > 9 ? '9+' : unreadCount;
                    navBade.classList.remove('d-none');
                } else {
                    navBade.classList.add('d-none');
                }
            }

            // 3. Update the Notifications Page Feed
            if (isNotificationsPage) {
                renderNotificationsFeed(activeAlerts, lastSeenNotifTime);
            }
        }, err => {
            console.error("Error fetching notifications:", err);
            if (isNotificationsPage && document.getElementById('notifLoadingState')) {
                document.getElementById('notifLoadingState').innerHTML = `<p class="text-danger">Failed to load notifications.</p>`;
            }
        });

    // Handle "Mark All as Read"
    if (markAllReadBtn) {
        markAllReadBtn.addEventListener('click', () => {
            lastSeenNotifTime = Date.now();
            localStorage.setItem('cc_last_seen_notif', lastSeenNotifTime);

            if (navBade) navBade.classList.add('d-none');

            // visually remove "unread" dots from existing cards
            document.querySelectorAll('.cc-notif-unread-dot').forEach(el => el.remove());
        });
    }

    // Handlers
    function renderNotificationsFeed(alerts, lastSeenTime) {
        if (!container || !noNotificationsMsg) return;

        container.innerHTML = '';

        if (alerts.length === 0) {
            noNotificationsMsg.classList.remove('d-none');
            if (markAllReadBtn) markAllReadBtn.style.display = 'none';
            return;
        }

        noNotificationsMsg.classList.add('d-none');
        if (markAllReadBtn) markAllReadBtn.style.display = 'inline-block';

        alerts.forEach(alert => {
            const alertTime = alert.createdAt ? alert.createdAt.toMillis() : 0;
            const isUnread = alertTime > lastSeenTime;

            const categoryColors = {
                'info': 'rgba(6, 182, 212, 0.15)',    // Cyan
                'warning': 'rgba(249, 115, 22, 0.15)', // Orange
                'success': 'rgba(16, 185, 129, 0.15)', // Green
                'urgent': 'rgba(239, 68, 68, 0.15)'   // Red
            };
            const hoverColor = categoryColors[alert.type] || categoryColors['info'];
            const icon = getTypeIcon(alert.type);

            const timeAgoStr = alert.createdAt ? timeAgo(alert.createdAt) : 'Just now';

            // Using glassmorphism UI card structure matching the issues layout
            container.innerHTML += `
                <div class="card border-0 rounded-4 cc-issue-card cc-notif-card position-relative ${isUnread ? 'unread-bg' : ''}" style="--card-hover-bg: ${hoverColor};">
                    <div class="card-body p-4">
                        ${isUnread ? '<span class="position-absolute top-0 start-0 translate-middle p-2 bg-danger border border-light rounded-circle cc-notif-unread-dot" style="margin-top: 25px; margin-left: 15px;"></span>' : ''}
                        
                        <div class="d-flex align-items-start gap-3">
                            <div class="d-flex align-items-center justify-content-center rounded-circle" style="width: 48px; height: 48px; background: ${hoverColor}; font-size: 1.2rem;">
                                ${icon}
                            </div>
                            <div class="flex-grow-1">
                                <div class="d-flex justify-content-between align-items-start mb-1">
                                    <h5 class="fw-bold mb-0 flex-grow-1 pe-3" style="color: var(--text-color);">${alert.title}</h5>
                                    <small class="text-nowrap" style="color: var(--text-muted); font-size: 0.8rem;">${timeAgoStr}</small>
                                </div>
                                
                                <span class="badge rounded-pill mb-2 px-2 py-1" style="background: var(--bg-surface); color: var(--text-muted); font-size: 0.75rem; border: 1px solid var(--border-color);">
                                    <i class="bi bi-building me-1"></i>${alert.plazaId === 'all' ? 'All Plazas' : (alert.plazaName || alert.plazaId)}
                                </span>
                                
                                <p class="mb-0" style="color: var(--text-muted); line-height: 1.6;">${alert.message}</p>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });

        // Auto mark read if visiting notifications page
        if (isNotificationsPage) {
            // mark them read after 2 seconds
            setTimeout(() => {
                lastSeenNotifTime = Date.now();
                localStorage.setItem('cc_last_seen_notif', lastSeenNotifTime);
                if (navBade) navBade.classList.add('d-none');
            }, 2000);
        }
    }

    function getTypeIcon(type) {
        const icons = {
            'info': '💡',
            'warning': '⚠️',
            'success': '✅',
            'urgent': '🚨'
        };
        return icons[type] || '📢';
    }

    // Need minimal timeAgo function directly in this file if main.js is loaded after
    function timeAgo(timestamp) {
        if (!timestamp) return 'Just now';

        const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
        const seconds = Math.floor((new Date() - date) / 1000);

        let interval = seconds / 31536000;
        if (interval > 1) return Math.floor(interval) + " years ago";
        interval = seconds / 2592000;
        if (interval > 1) return Math.floor(interval) + " months ago";
        interval = seconds / 86400;
        if (interval > 1) return Math.floor(interval) + " days ago";
        interval = seconds / 3600;
        if (interval > 1) return Math.floor(interval) + " hours ago";
        interval = seconds / 60;
        if (interval > 1) return Math.floor(interval) + " minutes ago";
        if (seconds < 10) return "Just now";
        return Math.floor(seconds) + " seconds ago";
    }

    // Re-check when plaza changes
    window.addEventListener('plaza-changed', () => {
        // The onSnapshot already filters locally, but since currentPlaza is cached, 
        // we might need to force a re-render if we were purely local.
        // For now, refreshing page on plaza change is the standard behavior in this app.
    });
});
