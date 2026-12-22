# English Gym

Five minutes of speaking practice a day: small talk, stories and opinions at work, with Dave, Priya, Mike and a coffee machine that has been broken since 2019.

**Open the app:** https://ybawahab-ai.github.io/english-gym/

## Install on an Android phone
1. Open the link above in Chrome.
2. Tap the ⋮ menu, then **Add to home screen** → **Install**.
3. Open English Gym from the home screen. It works offline after the first visit.

## Your progress
- Progress is saved only on your device, never in this repository.
- It is kept in two places in the browser (localStorage and IndexedDB), and the app keeps one copy per day for the last 14 days you used it (Settings → Go back to an earlier day).
- Download a backup now and then (Settings → Download backup). Restoring one on any device (Settings → Restore from a backup) adds to what is there and never deletes anything. You can undo a restore for a week.

### Moving from the Claude version
In the Claude app, open English Gym → Settings → Backup → **Download backup** (or **Copy backup**). Then in this app: Settings → **Restore from a backup**, pick the file (or paste the text) and tap Restore.

The AI features (Ask, Talk, tutor feedback, coffee-break chats, new Translate sentences) and the one-tap microphone only work inside the Claude version. Here, use the microphone on your phone's keyboard.

## Files
- `index.html`: the whole app
- `sw.js`: offline support
- `manifest.webmanifest`, `icons/`: home-screen install
- `fonts/`: fonts, stored here so the app works offline
