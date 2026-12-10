# StudyFlow

StudyFlow is a responsive, browser-based academic workspace for managing coursework, deadlines, study blocks, focus sessions, and progress.

## Run locally

No build step or package installation is required. Open `index.html` in a browser, or serve this folder with any static file server. For example:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Features

- Dashboard with task summaries, course progress, today's study plan, deadlines, recent activity, and a weekly focus chart.
- Task creation, editing, duplication, completion, deletion with undo, search, and status/subject filters.
- Monthly calendar with task deadlines and editable study-block creation.
- Focus timer with 25-, 45-, and 60-minute presets, task association, session history, and streak tracking.
- Subject management, study-time breakdowns, profile settings, dark mode, and JSON data export.
- Workspace data and theme preferences persist in this browser using `localStorage`.

StudyFlow stores workspace data locally in the browser; it does not send student information to a server.
