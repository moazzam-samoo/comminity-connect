# Community Connect — Setup Guide

Welcome to Community Connect! This project consists of two separate Vanilla JavaScript websites (Community Website & Admin Panel) connected via Firebase in real-time.

## 🚀 1. Firebase Project Setup

Since this project relies on Firebase for its database and image storage, you must configure a Firebase project first.

### Step 1.1: Create a Project
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Click **Add project** (or create a project).
3. Name it "Community Connect" (or anything you like).
4. Google Analytics is optional (you can disable it for this uni project).
5. Click **Create project**.

### Step 1.2: Register the Web App
1. On the Firebase project overview page, click the **Web icon (</>)** to add a web app.
2. Name the app (e.g., "Community Web App").
3. Leave "Set up Firebase Hosting" unchecked for now.
4. Click **Register app**.
5. You will see a block of code containing `firebaseConfig`. **Copy the `firebaseConfig` object** (the part with API key, auth domain, etc.).
6. Click **Continue to console**.

### Step 1.3: Update Project Code
1. Open `CommunityConnect/assets/js/firebase-config.js`.
2. Replace the placeholder `const firebaseConfig = { ... }` with the one you copied.
3. Open `AdminPanel/assets/js/firebase-config.js`.
4. Replace the placeholder `const firebaseConfig = { ... }` with the exact same config. *(Both sites must connect to the same database!)*

---

## 🗄️ 2. Activate Firebase Firestore (Database)

You need to turn on the Firestore Database in the Firebase Console.

### Step 2.1: Enable Firestore Database
1. On the left sidebar in Firebase Console, click **Build > Firestore Database**.
2. Click **Create database**.
3. Choose your location (default is fine).
4. **CRITICAL:** Choose **Start in test mode**. This allows your app to read/write without authentication, which is what we built for this concept project.
    * *(Note: Test mode expires in 30 days. You can update the rules later if needed).*
5. Click **Enable**.

### Important Note on Security Rules:
Because this is a simple university project without user login (Auth), we are using test mode rules. In the Firestore "Rules" tab, your rules should look like this to allow open access:
```javascript
allow read, write: if true;
```

---

## ☁️ 3. Cloudinary Setup (Image Uploads)

Since we are not using Firebase Storage, we use Cloudinary to handle issue photo uploads.

### Step 3.1: Create an Account
1. Go to [Cloudinary](https://cloudinary.com/) and sign up for a free account.
2. Once logged in, go to your **Dashboard**.
3. Note your **Cloud Name** located at the top of the dashboard.

### Step 3.2: Create an Unsigned Upload Preset
1. Go to **Settings** (gear icon) > **Upload**.
2. Scroll down to **Upload presets** and click **Add upload preset**.
3. Set the **Upload preset name** to something recognizable (e.g., `community_connect`).
4. **CRITICAL:** Change the **Signing Mode** to **Unsigned**. *(If you do not do this, uploads will fail!)*
5. Click **Save** at the top right.

### Step 3.3: Update Project Code
1. Open `CommunityConnect/assets/js/report.js`.
2. Find the configuration block at the top of the file (around line 30).
3. Replace `'YOUR_CLOUD_NAME'` with your actual Cloud Name.
4. Replace `'YOUR_UPLOAD_PRESET'` with the specific Upload Preset name you created.

---

## 🏃 4. First-Time Setup & Testing

Now that Firebase is connected, follow these steps to use the app:

1. **Open the Admin Panel:** Right-click `AdminPanel/index.html` and open it in your browser.
2. **Create a Plaza:** Go to **Plazas** on the sidebar. Click "Add Plaza" and create at least one plaza (e.g., "Main Campus Tower").
    * *Why? The community website needs a plaza to load properly in the dropdowns.*
3. **Open the Community Site:** Right-click `CommunityConnect/index.html` and open it in your browser.
4. **Test Real-time Sync:**
    * Submit an issue from the Community Site's "Report Issue" page.
    * Switch to the Admin Panel tab and see the issue appear instantly under "Issues" or "Dashboard".
    * In the Admin Panel, click "View" on the issue, change its status to "In Progress", and add an Admin Note.
    * Switch back to the Community Site and view that specific issue to see the status automatically change!

---

## 📁 Project Structure

* **`CommunityConnect/`**: The public-facing website where users report civic issues.
* **`AdminPanel/`**: The private website where admins manage plazas, track issues, and publish notifications.
* Both projects use **Vanilla HTML/CSS/JS** and Bootstrap 5.
* Both projects use the **Teal/Ancient Blue** Light Mode and **Purple Neon** Dark Mode design system.
