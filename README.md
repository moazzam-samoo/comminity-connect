# Community Connect 🏢

Community Connect is a real-time, responsive platform designed to empower plaza and building residents through civic engagement. It provides a centralized space for residents to report communal issues, track their resolutions, and stay informed with real-time community updates.

The project consists of two main applications housed in this single repository:
1. **Community Connect (Main Web):** The resident-facing portal.
2. **Admin Panel:** The dashboard for plaza administrators to manage issues, announcements, and users.

---

## 🌟 Key Features

### For Residents (Community Connect)
- **Real-Time Issue Reporting:** Report civic problems (maintenance, security, cleanliness, etc.) with detailed descriptions and images.
- **Track Resolutions:** Monitor the status of reported issues (Pending, In Progress, Resolved) in real-time.
- **Multi-Plaza Support:** Select your specific plaza to view localized issues and filtered notifications.
- **Live Notifications:** Receive instant updates via a global banner and notification hub when administrators post important announcements or status changes.
- **Modern UI/UX:** A sleek "Liquid Glass" design aesthetic with dark/light mode, smooth animations, and responsive interactions.

### For Administrators (Admin Panel)
- **Issue Management Dashboard:** A kanban-style or list view of all resident-reported issues.
- **Status Updates:** Rapidly update issue statuses to keep residents informed.
- **Plaza Broadcaster:** Send real-time global notifications and urgent alerts to specific plazas or all users simultaneously.
- **User & Plaza Management:** Oversee registered residents and manage plaza configurations.
- **Analytics:** High-level dashboard metrics for resolved versus pending issues.

---

## 🚀 Live Demo

Both applications are deployed and hosted on Firebase Multi-Site Hosting:

- **Resident Portal (Main Website):** [https://community-connect-4d5c3.web.app](https://community-connect-4d5c3.web.app)
- **Administrator Dashboard:** [https://cc-admin-4d5c3.web.app](https://cc-admin-4d5c3.web.app)

---

## 🛠️ Technology Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Styling Framework:** Bootstrap 5 (Customized with CSS variables and glassmorphism themes)
- **Icons:** Bootstrap Icons & Custom SVG assets
- **Backend/Database:** Firebase Firestore (Real-Time Database)
- **Hosting:** Firebase Hosting (Multi-Site Configuration)
- **Font:** Google Inter

---

## 📂 Repository Structure

The repository is structured to separate the resident portal from the administrator tools:

```text
/
├── CommunityConnect/        # Main resident-facing application
│   ├── index.html           # Homepage & Hero Section
│   ├── report.html          # Submit a new issue
│   ├── issues.html          # Browse reported issues
│   ├── issue-detail.html    # Detailed view of a single issue
│   ├── notifications.html   # Notification feed
│   ├── about.html           # About page
│   ├── contact.html         # Contact & support
│   └── assets/              # CSS, JS, and image assets
│       ├── css/style.css    # Global "Liquid Glass" styling
│       └── js/              # Firebase logic (main.js, notifications.js, etc.)
│
├── AdminPanel/              # Dashboard for building/plaza managers
│   ├── index.html           # Admin Dashboard Home
│   ├── issues.html          # Issue Management
│   ├── notifications.html   # Notification Broadcaster
│   ├── plazas.html          # Plaza Configuration
│   ├── contacts.html        # Support Queries Management
│   └── assets/              # Admin CSS, JS, and image assets
│
├── firebase.json            # Firebase Hosting configuration for multi-site routing
├── .firebaserc              # Firebase project and target definitions
└── README.md                # This documentation
```

---

## 💻 Local Development Setup

To run this project locally, you will need a simple HTTP server (like `npx serve` or Live Server) since it utilizes vanilla web technologies combined with a cloud database.

### Prerequisites
- Node.js (for `npx` utility)
- A Firebase project with Firestore enabled. (The current codebase uses the `community-connect-4d5c3` environments).

### Running the Apps

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd <repository-directory>
   ```

2. **Run the Resident Portal (CommunityConnect):**
   ```bash
   npx serve -p 3000 CommunityConnect
   ```
   *The main app will be available at `http://localhost:3000`*

3. **Run the Admin Panel:**
   ```bash
   npx serve -p 3001 AdminPanel
   ```
   *The admin dashboard will be available at `http://localhost:3001`*

---

## ☁️ Deployment Instructions

This project utilizes **Firebase Hosting** with multi-site targets to serve the two distinct applications from the same repository.

### Setup Firebase CLI (If not installed)
```bash
npm install -g firebase-tools
firebase login
```

### Deploying the Applications
The `firebase.json` and `.firebaserc` files are already configured with two targets: `main` and `admin`.

To deploy both sites to production simultaneously, simply run:
```bash
firebase deploy --only hosting
```

If you wish to deploy only one of the applications individually:
```bash
# Only deploy the Resident application
firebase deploy --only hosting:main

# Only deploy the Admin Panel
firebase deploy --only hosting:admin
```

---

## 🎨 Design System: "Liquid Glass"

The UI follows a strict, modern design system codenamed "Liquid Glass":
- **Base Theme:** Dark mode by default using deep navy and purple tones (`#0A0A1A`, `#1A1A2E`).
- **Accent Gradients:** Vibrant teal to cyan (`#0D9488` to `#06B6D4`) and purple to pink (`#A855F7` to `#D946EF`).
- **Components:** High use of backdrop-blur (glassmorphism), semi-transparent borders, and soft shadows indicating depth.
- **Animations:** Subtle floating shapes, staggered fade-ins (`.reveal`), and animated counter statistics for an engaging experience.

---

*This project was developed as a real-time civic engagement platform to connect residents with property management proactively.*
