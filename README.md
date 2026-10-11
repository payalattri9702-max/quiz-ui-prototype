# Fedible Financial Assessment - UI Prototype

A progressive-disclosure financial health assessment prototype built for Fedible. 

## UX & Architectural Decisions
Rather than using a standard linear wizard (which causes high friction for 40-question forms), this UI utilizes a **Vertical Timeline Architecture**. 

* **Frictionless Navigation:** Users can scroll freely, answer out of order, and preview upcoming categories without being gated by "Next" buttons.
* **Smart Auto-Scroll:** If a user attempts to calculate their score with missing answers, the UI intercepts the action and smoothly auto-scrolls them directly to the exact question they skipped.
* **Progressive Focus:** Completed and future questions sit at a lower opacity to naturally draw the user's eye to the current active question card.

## Tech Stack
* **Framework:** Next.js (App Router)
* **Language:** TypeScript
* **Styling:** Tailwind CSS v4
* **Animations:** Framer Motion
* **Components:** Aceternity UI

## Running Locally
```bash
npm install
npm run dev