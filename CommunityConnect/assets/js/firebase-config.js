
const firebaseConfig = {
    apiKey: "AIzaSyAx5JE0VqSZGcHetaMH7B_TJJYCj96gZtA",
    authDomain: "community-connect-4d5c3.firebaseapp.com",
    projectId: "community-connect-4d5c3",
    storageBucket: "ccommunity-connect-4d5c3.firebasestorage.app",
    messagingSenderId: "636825064104",
    appId: "1:636825064104:web:37a620e45e10b43630a89d"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize services
const db = firebase.firestore();

// Collection references
const plazasRef = db.collection('plazas');
const issuesRef = db.collection('issues');
const notificationsRef = db.collection('notifications');
const contactsRef = db.collection('contacts');

// Helper: Get current plaza filter from localStorage
function getCurrentPlaza() {
    return localStorage.getItem('cc-selected-plaza') || 'all';
}

// Helper: Set current plaza filter
function setCurrentPlaza(plazaId) {
    localStorage.setItem('cc-selected-plaza', plazaId);
    window.dispatchEvent(new CustomEvent('plaza-changed', { detail: plazaId }));
}

// Helper: Format Firestore timestamp
function formatDate(timestamp) {
    if (!timestamp) return 'N/A';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric'
    });
}

// Helper: Format time ago
function timeAgo(timestamp) {
    if (!timestamp) return '';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    const now = new Date();
    const diff = Math.floor((now - date) / 1000);

    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
    return formatDate(timestamp);
}

console.log('🔥 Firebase initialized for Community Connect');
