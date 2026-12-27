# ExamPath — Study with direction

ExamPath is an offline-first study companion for secondary-school students. It brings a simple study plan, topic checklist, practice questions and revision guidance into one lightweight website. The goal is practical: help a student decide what to work on next, even when internet access is unreliable.

## What it does

- **Study plan:** add tasks by subject, date and estimated time; mark them complete or remove them.
- **Topic checklist:** create a personal list of topics and track which ones are complete.
- **Practice corner:** work through a locally stored set of multiple-choice questions and read explanations after checking an answer.
- **Timed practice test:** take a 10-question mixed test with a 10-minute countdown and a saved result.
- **Revision path:** uses the student's own answer history and unfinished topic list to suggest areas to revisit. This feature runs locally; it does not call an AI service.
- **Study-session timer:** run a short focus session without leaving the app.
- **Progress view:** see task totals, topic completion and practice accuracy.
- **Backup and restore:** export study data as JSON and import a previous ExamPath backup.
- **Offline app shell:** a service worker caches the core application files after the first successful visit.

## Run it

Open the deployed HTTPS site once while connected to the internet. The browser needs that first visit to cache the app shell. Then switch off the connection and reopen the site. For local testing, serve this folder from `localhost`; service workers do not work when opening the HTML file directly.

## Publish with GitHub Pages

1. Upload the contents of this folder to the root of a GitHub repository.
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**, choose the `main` branch and `/ (root)`, then save.
4. Visit the published HTTPS address once while online.
5. Test the planner, practice, timed test, backup import/export and offline reload on a real phone.

## Data and privacy

ExamPath does not currently use accounts, cloud sync, analytics or a server-side database. Study records are saved in browser `localStorage` on the current device. Browser storage may be cleared by the user or browser, so export a backup regularly. Importing a backup replaces the current local records; export first if you need to keep both copies.

## Question content and accuracy

The built-in questions are original demonstration practice items covering selected introductory topics in Physics, Mathematics, Chemistry, Biology and English. They are **not an official EUEE question bank**, and the set has not been independently verified as complete or fully aligned with the current Ethiopian curriculum. Before using the app for formal exam preparation, review every item and explanation with trusted curriculum materials or a qualified teacher. ExamPath is a learning aid, not an examination authority or a guarantee of exam performance.

## Technology

The app uses HTML, CSS and plain JavaScript, browser local storage, JSON file import/export and a service worker. It has no external JavaScript framework, paid API or required online database.

## Development and attribution

This project was developed for the Syntax Hacks 2026 project period. The participant should review the event's official rules and accurately describe the work completed during the event. AI assistance was used to generate and refine parts of the source code and documentation. The participant should understand, test and adapt the code, and disclose AI assistance and any other external tools or assets as required by the event. Do not claim that AI-assisted portions were written entirely without assistance.

## Current limitations

- Data is stored in one browser on one device; there is no account or cross-device sync.
- The question set is limited and is not an official or comprehensive examination bank.
- Revision suggestions are rule-based summaries of local activity, not machine-learning predictions.
- The app has no teacher dashboard, class sharing or cloud backup.
- Offline use depends on a successful initial visit and the browser retaining its cached files.
