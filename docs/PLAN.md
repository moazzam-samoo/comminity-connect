## 🧠 Implementation Plan: Dedicated Notifications Tab

### Context
Following the `ui-ux-pro-max` design guidelines, we will build a dedicated, beautifully designed **Notifications Page (`notifications.html`)** for the main Community Connect website. This ensures users have a persistent, spacious area to view all alerts sent by the Admin, rather than cramming them into a small dropdown.

---

### UI/UX Design System (ui-ux-pro-max)
We will leverage the existing aesthetic of the site (Dark/Light mode, Glassmorphism, Neon Accents) to make this page feel premium.

**1. Layout & Structure**
- Add a **"Notifications" link** to the main `index.html` navbar, complete with an unread badge counter (`<span class="badge rounded-pill bg-danger">`).
- The `notifications.html` page will feature a clean container (`max-w-4xl`) to keep the feed readable.
- A "Mark all as read" button at the top.

**2. Glassmorphism Notification Cards**
- Each notification will be a card using the glassmorphism effect: `bg-white/80 backdrop-blur-md` (light mode) and `bg-slate-900/80` (dark mode).
- **Hover States**: We will reuse the neon `--card-hover-bg` CSS variable technique. Hovering over a notification card will cast a subtle neon glow (e.g., red for urgent alerts, blue for info).
- Smooth transitions (`transition-colors duration-200`) and `cursor-pointer`.
- High contrast text (slate-900 for light mode, gray-100 for dark mode).

**3. State Management**
- **Empty State**: A beautiful empty state with a faded icon (e.g., `bi-bell-slash`) and "No notifications yet!" message if the database is empty.
- **Loading State**: A skeleton loader or spinner while bridging to Firestore.

---

### Development Steps (Orchestration Phase 2)

If you approve this plan, I will orchestrate the following agents:

1. **`@frontend-specialist`**: 
   - Create `notifications.html` by duplicating the header/footer structure from `issues.html`.
   - Build the HTML/CSS for the glassmorphism alert cards and the empty states.
   - Add the "Notifications" nav link and badge to all HTML files (`index.html`, `report.html`, `issues.html`, `about.html`, `contact.html`).

2. **`@backend-specialist`**:
   - Create `assets/js/notifications-feed.js`.
   - Fetch real-time data from Firestore `notifications` collection (ordered by `createdAt`).
   - Implement logic to track "unread" status using `localStorage` (since there's no user auth yet, we store the latest seen notification timestamp locally).
   - Update the navbar badge count across all pages dynamically.

3. **`@test-engineer`**: 
   - Verify layout responsiveness (375px to 1440px).
   - Ensure the light/dark mode contrast rules are strictly followed.

---

**Do you approve this design and implementation plan? (Y/N)**
- Y: I'll start writing the code immediately.
- N: Let me know what to change!
