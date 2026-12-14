OfflineStudy is a lightweight Progressive Web App (PWA) built to help students study without needing a reliable internet connection, addressing digital equity and the homework gap.

* Key Features
 - Offline Support: Uses a Service Worker (`sw.js`), Web App Manifest (`manifest.json`), and `localStorage` persistence so decks and study progress stay available offline.
 - Flashcards & Cloze Parsing: Flip 3D study cards, shuffle or navigate through terms, delete individual cards, and generate fill-in-the-blank Cloze cards from pasted notes or `.json` imports.
 - Multiple-Choice Quiz Mode: Auto-generates practice quizzes with score tracking from your saved card deck.
 - Offline Pomodoro Timer: Includes 25-minute focus and 5-minute break modes with a synthesized Web Audio chime and zero external audio files.

* Project Structure
 - `index.html` — Main user interface, styling, study modes, storage logic, and Pomodoro timer
 - `sw.js` — Service Worker for offline caching
 - `manifest.json` — PWA metadata and installation configuration

*  Running & Testing
1. Serve the project over HTTP/HTTPS (such as VS Code Live Server or GitHub Pages) rather than opening `index.html` directly via `file://`, ensuring `localStorage` and Service Worker registration work properly.
2. Load the sample deck or paste your own notes (`Term - Definition` per line or paragraph text for Cloze cards).
3. Test offline behavior by disconnecting Wi-Fi or switching to offline mode in browser DevTools.
