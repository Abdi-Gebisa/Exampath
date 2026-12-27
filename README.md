# ExamPath

ExamPath is a small, offline-first study companion for secondary-school students. It is designed around a practical need: keeping study tasks, topic coverage and practice in one place, including when internet access is unreliable.

## What is included

- **Study plan:** add tasks by subject, date and estimated time; mark tasks complete or remove them.
- **Topic checklist:** add topics, group them by subject and record when each topic is covered.
- **Practice corner:** answer a small set of demonstration questions and read an explanation after checking an answer.
- **Progress view:** see task totals, completed topics and practice accuracy.
- **Local data:** study records are stored in the browser on the current device.
- **Backup:** export your records as a JSON file.
- **Offline app shell:** a service worker caches the core files after the first successful visit.

## Try it

Open the deployed site over HTTPS. The first visit needs an internet connection so the browser can save the application files. After that, try switching off the connection and reopening the app.

For local testing, serve this folder from `localhost` rather than opening `index.html` directly. Service workers require HTTPS or localhost.

## Publish with GitHub Pages

1. Create a new public GitHub repository named `exampath`.
2. Upload the files in this folder to the repository root.
3. Open the repository's **Settings → Pages**.
4. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
5. Open the published HTTPS address once while online.
6. Test the planner and practice page, then test again with the device offline.

## Data and privacy

ExamPath does not currently have accounts, cloud sync, analytics or a server-side database. It saves tasks, topics and practice attempts in browser `localStorage` on the device. Browser storage can be cleared by the user or by the browser, so use the backup export if the records matter.

## Content note

The included questions are short demonstration examples. They are not an official EUEE question bank and have not been presented as a complete or syllabus-verified set. Before using ExamPath for formal exam preparation, add questions that have been checked against the current curriculum and include reliable explanations.

## Development and attribution

This project was created for the Syntax Hacks 2026 hackathon period. The participant should review, test, understand and make their own changes to every part before submission.

AI assistance was used to generate and refine parts of the initial source code and documentation. The application uses standard browser technologies and does not bundle third-party JavaScript libraries, external images or paid APIs. The participant is responsible for verifying the implementation and describing any further tools, assets or code used in the final submission.

## Current limitations

- No user accounts or cross-device synchronisation.
- No teacher dashboard or shared class workspace.
- No import function for question banks yet.
- The sample question set is intentionally small.
- Data is local to one browser and device.
