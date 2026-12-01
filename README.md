# Prüfungsstart A1

Study app for the Goethe-Zertifikat A1: Start Deutsch 1. Plain HTML/JS, no dependencies.

- Open `dist/index.html` in Chrome or Safari (German text-to-speech voice needed for listening).
- Edit sources in `src/`, then run `node build.mjs` to rebuild `dist/`.
- Content lives in `src/data/` (vocab, grammar, Hören/Lesen, Schreiben/Sprechen).
- Progress is stored in the browser's localStorage. Use Prüfung > Backup to move it between devices.
- Tests: `npm install` once, then `npm test` (drives Google Chrome through every feature, 129 checks).
