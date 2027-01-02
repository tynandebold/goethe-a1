# Prüfungsstart A1

Study app for the adult Goethe-Zertifikat A1, Start Deutsch 1. Plain HTML and JavaScript with no runtime packages.

## Today’s 35 minutes

Heute opens with five blocks. Wortschatz (5 minutes) mixes new words and reviews, then offers extra sentence practice when the queue is empty. Hören (8) and Lesen (7) add another set automatically after you answer every question in a set. They draw from all three parts and use the whole practice bank before repeating exercises within a block. Notes are optional. Schreiben (8) alternates a form plus a note with a standalone message. Sprechen (7) alternates informal and formal exchanges. Grammar, numbers, additional practice and the weekly mock are separate.

Start any block. Use Pause or leave the block to save your remaining time. Resume from Heute. At zero the block is complete and stays open for review. Finish early and Undo completion are available. The next timer only starts when you choose it. Completion tracks time or manual check-off, independently of scores. Each local calendar day starts fresh. Previous study days shows the last seven sessions. Notes and drafts are stored in the same local backup as other progress.

## Optional AI feedback

[Set up the personal Cloudflare Worker](worker/README.md) to check writing and speaking in practice and after submitting a mock exam. Review German transcripts before grading. AI estimates never replace existing scores.

There are 300 listening and 250 reading tasks in practice. Some use variations on a scenario with different details. The app spaces related items out and remembers exposure dates and counts locally. Practice targets 16 fresh tasks, three misses and one older success per 20 draws when available. It avoids correct items for seven days when alternatives exist. Mixed mocks prioritize unseen material. Multiple-choice and ad positions vary while resumed drafts keep their original order.

## Vocabulary rotation

The five-minute routine and the Wortschatz review share a daily limit. Seeing the German introduction counts once, even if you leave before the quick check. Each group of 20 distinct cards aims for eight new words, seven scheduled reviews, three unresolved misses and two mastered words due for review. The scheduler skips empty categories, rotates topics and favours Goethe matches. Choosing Again adds a short retry. Recalling a word clears its missed-word priority and keeps its lifetime mistake count.

Wortschatz shows whole-deck coverage, including cards still unseen. The exam pace counts today through the day before the exam, takes account of introductions already made today and never changes the daily cap. The extra sentence round uses familiar words without changing their review dates. All progress stays in the existing browser storage and backup.

## Studying

- Open [the deployed app](https://tynandebold.com/goethe-a1/) or open `dist/index.html` in Chrome or Safari. Install a German speech voice for listening. The three official recordings in Hören stream from Goethe's media host and need internet access.
- In Settings, test each German voice separately or play a dialogue. Automatic chooses from available voices. If a selected voice is missing or fails, playback stops with a warning. Retry or select a different voice.
- For a baseline, open **Heute → Official Goethe papers** and take the adult A1-Modellsatz with its matching recording. Wait until the end to read the transcripts and key. Save Übungssatz 01 and 02 for timed checks 14 and 7 days before the exam if still unseen. The app’s own Probeprüfung papers are unofficial.
- Guided practice lets you review one section at a time. Timed exams run listening for 20 minutes, reading and writing together for 45 minutes, and speaking for up to 15 minutes. Keep the exam visible and the device awake. Leaving an unfinished attempt discards it.
- Timed mode offers six reserved papers and a mixed bank. The selector defaults to the first unopened paper. Starting one marks it as exposed. Repeats and history use the IDs recorded since the update. Older scores retain their saved totals.
- Scores are estimates. Speaking and the short message require self-assessment. Check performance with a partner and fresh [official papers](https://www.goethe.de/ins/de/de/prf/gzsd1/ueb.html). See [Goethe's rules](https://www.goethe.de/pro/relaunch/prf/be/Durchfuehrungsbestimmungen_A1_Start_Deutsch_1.pdf) for scoring and administration.
- The vocabulary page links matched entries to the [Goethe A1 word list](https://www.goethe.de/pro/relaunch/prf/de/A1_SD1_Wortliste_02.pdf). The deck also includes supplementary words. The page references are a partial crosswalk.

## Progress and privacy

Progress stays in localStorage under `goethe-a1-v1` for the current origin and browser profile. A new build at the same origin reuses that data. A different browser, domain or local file has separate storage. Clearing site data removes progress.

Use **Guide → Backup → Download backup** before switching devices or clearing data. The JSON includes profile details, flagged form answers and written responses. Keep it private. Load the file and restore it from the text box on the destination. Restoring replaces the current data. Clear individual completed responses in exam history to keep just scores and item statistics. Recordings stay in memory until you leave the recording view. If you confirm transcription, audio is sent to Cloudflare. Optional grading sends the task and answer to Claude via your Worker. Checked answers and feedback are included in backups.

## Development

Edit `src/`, then run `node build.mjs` to regenerate both files in `dist/`. The GitHub Pages workflow builds from source on pushes to main. The question banks live under `src/data/`, including the original paper in `paper.js` and five more in `reserved.mjs`. The build expands fixed scenarios in `extra.mjs` into static content. No AI calls are needed to create, play or score the listening and reading tasks.

When editing exercises, keep IDs stable and check the rendered variants. In the source rows, ¶ starts a new line in a message. The ^ marker inserts a variant-specific detail with a matching true (+) or false (-) claim. For listening answers expressed indirectly, update the expected answer and evidence in `tests/content.mjs` together. Read the whole dialogue to check that the other choices are ruled out even when both voices sound similar.

Install the development dependencies and Chrome, then run `npm test`. The browser suite covers normal practice and a guided exam. The daily suite tests all five blocks with a virtual clock. The regression suite checks a legacy storage fixture, every listening and reading answer, timed sections with an accelerated clock, audio errors, simulated recording, history and backup. It never uses a live browser profile. Verify pronunciation, microphone quality and streaming manually on your exam practice device.
