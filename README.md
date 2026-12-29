# CampusCrush — Frontend UI

A responsive college dating and confession platform UI built with React, Vite, Tailwind CSS and custom CSS.

## Run locally

1. Install Node.js (LTS).
2. Extract this project and open the folder in VS Code.
3. Open the terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Included pages

- Discover: student cards, search, demo filters, likes and pass.
- Matches: mutual match cards and summary.
- Confessions: anonymous confession feed, post composer, likes and categories.
- Messages: chat list and working local demo message composer.
- My Profile: student profile and interests.
- Settings: theme toggle and demo privacy settings.

## Notes

- This is frontend-only and uses sample data.
- Likes, confessions, messages and theme are local React state; refreshing the page resets demo state.
- No authentication, database, API or real-time messaging is connected.
- Profile photos are loaded from Unsplash URLs and require an internet connection.
- For a real dating platform, implement college email verification, 18+ eligibility, privacy controls, blocking/reporting and confession moderation before launch.
