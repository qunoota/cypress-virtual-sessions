# Cypress Virtual Sessions

This project simulates **multiple virtual user sessions** visiting [my-fashion-wardrobe.web.app](https://my-fashion-wardrobe.web.app).
Each run is treated as a **new user** because we clear all browser state (cookies, localStorage, sessionStorage, IndexedDB) **and** launch a fresh Chrome profile for every session.

This ensures analytics tools like **New Relic** capture them as completely independent sessions.

---

##  Why not loop inside one Cypress run?

When you run many iterations inside a single Cypress execution, the same browser process/profile is reused.
Even if you clear cookies and storage, New Relic may still stitch events together (leading to fewer sessions showing up).

 To guarantee **unique sessions**, we run **one Cypress execution per session**, each with a fresh Chrome profile (`--user-data-dir`).

* `npm run run:50` → 50 separate Cypress runs → \~50 unique New Relic sessions.
* `npm run run:600` → 600 separate runs → \~600 unique New Relic sessions.

---

##  What each session does

1. **Clear state**

   * Deletes cookies, localStorage, sessionStorage, and IndexedDB.
2. **Visit the site**

   * Opens the homepage of the fashion wardrobe app.
3. **Simulate user activity**

   * Waits for a short delay.
   * Scrolls down and up.
   * Clicks one random internal link (if available).
4. **End session**

   * Clears state again.
   * Closes browser.

---

##  Getting started

### 1. Clone the repo

```bash
git clone https://github.com/qunoota/cypress-virtual-sessions.git
cd my-virtual-sessions
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run Cypress sessions

#### Run 1 session (for testing)

```bash
npm run run:one
```

#### Run 50 sessions

```bash
npm run run:50
```

#### Run 600 sessions

```bash
npm run run:600
```

Each command runs Cypress multiple times sequentially, with a new Chrome profile for every run.

---

##  Project structure

```
cypress-virtual-sessions/
│── cypress/
│   └── e2e/
│       └── virtual_sessions.cy.js   # One-session spec
│   └── support/
│       └── e2e.js                   # Exception handling
│── tools/
│   └── multi-run.js                 # Script to repeat Cypress runs N times
│── cypress.config.js                # Config (fresh profile per run)
│── package.json                     # Scripts & dependencies
│── README.md                        # This file
```

---

##  Notes for QA team

* Use **run\:one** when debugging.
* Use **run:50** or **run:600** to generate multiple independent sessions for New Relic.
* Every run launches Chrome with a **unique user profile**, so sessions don’t bleed into each other.
* You can change the number of runs by editing the command, e.g.:

  ```bash
  node tools/multi-run.js 100
  ```