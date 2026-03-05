/**
 * Firebase Configuration — Community Connect Admin Panel
 * Uses the SAME Firebase project as the community site
 */

const firebaseConfig = {
    apiKey: "AIzaSyAx5JE0VqSZGcHetaMH7B_TJJYCj96gZtA",
    authDomain: "community-connect-4d5c3.firebaseapp.com",
    projectId: "community-connect-4d5c3",
    storageBucket: "ccommunity-connect-4d5c3.firebasestorage.app",
    messagingSenderId: "636825064104",
    appId: "1:636825064104:web:37a620e45e10b43630a89d"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.firestore();

const plazasRef = db.collection('plazas');
const issuesRef = db.collection('issues');
const notificationsRef = db.collection('notifications');
const contactsRef = db.collection('contacts');

function formatDate(timestamp) {
    if (!timestamp) return 'N/A';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric',
        hour: '2-digit', minute: '2-digit'
    });
}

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

console.log('🛡 Firebase initialized for Admin Panel');
