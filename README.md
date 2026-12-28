# Prüfungsstart A1

Study app for the adult Goethe-Zertifikat A1, Start Deutsch 1. Plain HTML and JavaScript with no runtime packages.

## Studying

- Open [the deployed app](https://tynandebold.com/goethe-a1/) or open `dist/index.html` in Chrome or Safari. Install a German speech voice for listening. The three official recordings in Hören stream from Goethe's media host and need internet access.
- Guided practice lets you review one section at a time. Timed exams run listening for 20 minutes, reading and writing together for 45 minutes, and speaking for up to 15 minutes. Keep the exam visible and the device awake. Leaving an unfinished attempt discards it.
- Timed mode offers one reserved paper and a mixed bank. Opening the reserved paper marks it as exposed. Repeats and history use the IDs recorded since the update. Older scores retain their saved totals.
- Scores are estimates. Speaking and the short message require self-assessment. Check performance with a partner and fresh [official papers](https://www.goethe.de/ins/de/de/prf/gzsd1/ueb.html). See [Goethe's rules](https://www.goethe.de/pro/relaunch/prf/be/Durchfuehrungsbestimmungen_A1_Start_Deutsch_1.pdf) for scoring and administration.
- The vocabulary page links matched entries to the [Goethe A1 word list](https://www.goethe.de/pro/relaunch/prf/de/A1_SD1_Wortliste_02.pdf). The deck also includes supplementary words. The page references are a partial crosswalk.

## Progress and privacy

Progress stays in localStorage under `goethe-a1-v1` for the current origin and browser profile. A new build at the same origin reuses that data. A different browser, domain or local file has separate storage. Clearing site data removes progress.

Use **Guide → Backup → Download backup** before switching devices or clearing data. The JSON includes profile details, flagged form answers and written responses. Keep it private. Load the file and restore it from the text box on the destination. Restoring replaces the current data. Clear individual completed responses in exam history to keep just scores and item statistics. Optional microphone recordings stay in memory and disappear when you leave the recording view.

## Development

Edit `src/`, then run `node build.mjs` to regenerate both files in `dist/`. The GitHub Pages workflow builds from source on pushes to main. The question banks live under `src/data/`, including the separate timed paper in `paper.js`.

Install the development dependencies and Chrome, then run `npm test`. The browser suite covers normal practice and a guided exam. The regression suite checks a legacy storage fixture, every listening and reading answer, timed sections with an accelerated clock, audio errors, simulated recording, history and backup. It never uses a live browser profile. Verify pronunciation, microphone quality and streaming manually on your exam practice device.
