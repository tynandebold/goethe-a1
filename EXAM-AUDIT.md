# Prüfungsstart A1 study and exam audit

> **Pre-implementation snapshot.** This report describes the original version. See the [README](README.md) for updated controls, scoring, privacy and tests. Source line numbers below refer to the audited revision.

**Use this app for daily practice. Measure readiness on unseen Goethe papers.** The app covers all four skills and the broad task structure well. The biggest risks are learning answer positions, mistaking assisted work for independent performance, and rehearsing a slower exam than the one you booked.

This review assumes the adult [Goethe-Zertifikat A1 · Start Deutsch 1 in Berlin](https://www.goethe.de/ins/de/de/prf/ort/ber/gza1.cfm), as specified in the README. Check the provider, exact exam title, paper or digital format, reporting time, venue and ID instructions on your booking. A1 alone describes a level. The format below is specific to this exam.

## What to do before your next mock

1. **Get a baseline now.** Use the [official Modellsatz, recording and speaking video](https://www.goethe.de/ins/de/de/prf/gzsd1/ueb.html). Save Übungssätze 01 and 02 for separate, unseen checks. Avoid transcripts, lookups, pausing and replaying beyond the recording. Use the [official answer sheet and key](https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_modellsatz.pdf) for paper practice.
2. **Rehearse 65 continuous written minutes.** Start with roughly 20 minutes of listening, then budget 45 minutes for reading and writing in either order. For paper practice allow about five minutes within listening and another five within the remaining time to transfer answers. Check the row numbers. Practice writing the message by hand. For digital practice follow the booked interface. Speaking is about 15 minutes shared by up to four people, without preparation. See [Goethe administration rules §§1–3](https://www.goethe.de/pro/relaunch/prf/be/Durchfuehrungsbestimmungen_A1_Start_Deutsch_1.pdf).
3. **Get an independent check.** Have a German speaker or tutor rate your message against the three prompts and conventions, then run a live speaking round. Ask which words or responses they could not understand. Keep your original text or recording before looking at examples.
4. **Use a margin.** My suggested readiness target is 75/100 or better on both fresh sets under time, with independently checked writing and speaking. This is a study buffer. Goethe requires 60/100 overall and participation in all four parts, with no separate section cutoff [under §6.3](https://www.goethe.de/pro/relaunch/prf/be/Durchfuehrungsbestimmungen_A1_Start_Deutsch_1.pdf#page=10). Track each section even when you pass.

### A repeatable 35-minute practice day

| Minutes | Activity | Evidence to keep |
|---|---|---|
| 5 | Recall missed vocabulary from English into German, including noun articles. Say one sentence per difficult word. | Words you still cannot produce |
| 8 | Listen to a new short exchange or announcement. Write down who, when, where, the first suggestion and the final decision. Then check the transcript. | The word that changed the answer, such as *erst*, *statt*, *doch* or *nicht* |
| 7 | Read a note, two ads and a sign. Underline the sentence proving your choice. | One paraphrase or time restriction |
| 8 | Alternate five form fields plus a short note with one timed message from scratch. Cover each bullet separately. | Three checked content points, greeting and closing |
| 7 | Speak without samples. Introduce yourself, spell an unexpected word, say a number, then ask, answer, request and react. Alternate *du* and *Sie* across sessions. | One recording or partner correction |

Twice a week, do the speaking block with someone who can change the question. Practice asking for repetition and politely declining. Every few days redo missed concepts with different names, prices and times. Use the grammar lesson matching a recurring error. If time is short, prioritize the official recording and live speaking over completing the deck.

## Fix first

### 1. Answer positions reward guessing

- **Grammar** — [drill rendering](src/grammar-view.js#L194) preserves the option order in [the bank](src/data/grammar.js). Of 93 multiple-choice items, 90 have A as the key, three B and none C. Always choosing A earns 96.8% on that subset. The other 87 exercises are fill-ins. Shuffle options with their original IDs on each attempt and grade by ID. Test every correct option in every displayed position.
- **Reading** — [mock assembly](src/mock-view.js#L57) always selects a three-statement text before a two-statement text. The [six source texts](src/data/exam-hl.js#L476) yield only R–F–F–F–R or R–F–R–F–R. Four answers are guaranteed. Vary statement truth values and order, preserve the key with the statement and number the actual responses 1–15. The current [counter](src/mock-view.js#L142) labels 12 containers.
- **Repeat exposure** — each listening and reading subsection draws one third of its pool per mock. Two independent mocks therefore share five listening and five reading points on average, even before practice. [Mock selection](src/mock-view.js#L57) ignores previous exposure. Reserve unseen forms, record IDs and first-attempt scores and show how many items were repeats. Keep retakes useful for learning.

### 2. A score can change when you return home

[Results](src/mock-view.js#L284) scale the whole sum. [Heute](src/home-view.js#L28) adds four independently rounded displays. Raw scores of 8, 8, 8 and 12 produce **60 on the result screen and 59 at home**. Display the saved total everywhere. Label rounded section contributions as approximations.

[Goethe §§4–6](https://www.goethe.de/pro/relaunch/prf/be/Durchfuehrungsbestimmungen_A1_Start_Deutsch_1.pdf#page=8) round the two graders’ mean for writing Teil 2 and for speaking to whole points before final scaling. Multiply by 1.66 and round the combined total. The [app](src/mock-view.js#L24) uses 100/60 and carries fractional self-ratings through. For example, 7 + 8 + (3 form + 5.5 message) + 12 gives 59 in the app. If both graders give those same marks, the message rounds to 6 and the official calculation gives 60. Use one scoring function, test these cases plus 0 and 60 raw, and label single-rater results estimates.

Before any mock, [practice accuracy](src/core.js#L183) can yield 100/100 from a single successful response in each skill, including a [self-reported speaking success](src/practice-view.js#L289) and a [6/10 message](src/items.js#L424). Show attempts and actual points by task type instead. A [3/5 form](src/items.js#L305) is logged as a failure while [the session wrapper](src/practice-view.js#L175) records it as correct. Use a single definition. Keep assisted and timed scores separate.

### 3. The mock gives extra time and help

[The guide](src/home-view.js#L241) says 80 written minutes plus speaking. Its own table correctly totals 65 written minutes. [The timer](src/mock-view.js#L34) permits unlimited overtime. [Reviews](src/mock-view.js#L145) expose answers and permit breaks between written sections. Keep that mode for learning. Add a timed mode with a visible clock, continuous audio, one shared reading/writing deadline, editable answers until hand-in and deferred feedback. Hide greeting hints and speaking samples during assessment. Mark overtime attempts separately. Save drafts locally or warn before leaving an active mock.

[Listening controls](src/items.js#L66) let users choose the order and start overlapping items. Starting another cancels the previous speech, whose delayed second play can interrupt the next item. Failed speech can also consume an attempt because [errors resolve normally](src/core.js#L338). Use one playback queue, cancel pending repeats on exit and offer a retry on technical failure. Test by switching items during the 2.5-second gap. Add a two-voice sound check before starting. Include picture choices like the [official model, Hören Teil 1](https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_modellsatz.pdf#page=8) and German instructions. Keep synthetic speech for drills and use Goethe recordings for pacing.

### 4. Correct the daily recommendation

[Skill selection](src/home-view.js#L13) uses day modulo four for rotation and replaces every even day with the weakest skill. Once all skills have data, only Lesen and Schreiben get regular rotation slots. Hören and Sprechen can disappear indefinitely. Rotate on a separate counter or schedule the least recently completed skill, with extra sessions for weak areas. Test eight days with Lesen consistently weakest. Require every skill to appear. Use the exam date to schedule fresh mocks and show remaining coverage. At 15 new cards per day, 722 cards take at least 49 days to introduce.

## Question and feedback corrections

I found no clear reversed key in the 45 listening and 45 reading decisions. Several prompts allow unintended interpretations or depend on cues the device may obscure.

| Location | Problem and proposed change |
|---|---|
| [Hören 1–15](src/data/exam-hl.js#L185) | The two daughters are eight and six. The listener must distinguish the woman from the man. [Voice fallback](src/core.js#L313) can use the same voice twice. Use names in the dialogue and question, or verify distinguishable speakers. |
| [Lesen 1–06](src/data/exam-hl.js#L529) | The technician has a 9–13 window. A key drop with Herr Kraus downstairs does not establish that he lives there. Test “Der Techniker kommt erst um 15 Uhr” and “Man kann den Schlüssel bei Herrn Kraus abgeben.” |
| [Lesen 2–11](src/data/exam-hl.js#L622) | The only walk-in dentist takes patients on weekday mornings. Specify “Es ist Dienstag, 8 Uhr” so “heute” works. |
| [Lesen 3–10](src/data/exam-hl.js#L737) | Name the pharmacy displaying the sign so “diese Apotheke” cannot be confused with the named night pharmacy. |
| [Grammar](src/data/grammar.js#L173) | Anna can look for someone else's key too. Add “her own key” to disambiguate *ihren* from *seinen*. At [line 171](src/data/grammar.js#L171), lowercasing accepts *ihr* for formal *Ihr*. Give a capitalization note. |
| [Time](src/zahlen-view.js#L65) | The 24-hour drill accepts 2:30 for *vierzehn Uhr dreißig*. Offer a strict timetable mode. At [line 127](src/zahlen-view.js#L127) the full-hour branch can produce *eins Uhr*. Use *ein Uhr*, *eins* on its own and *halb eins*. [Dates](src/zahlen-view.js#L195) exclude the 29th–31st. Generate valid calendar dates. |
| [Forms](src/data/exam-ss.js#L62) | The August form accepts 9.8 and 09.08 but rejects 9.08. Parse equivalent valid dates and let learners flag equivalent answers. Keep digit-sensitive postcodes intact. |
| [Writing checks](src/items.js#L339) | *Hallo* passes the formal greeting test. Informal address always passes its pronoun test. *Bis Samstag* in [the app's own example](src/data/exam-ss.js#L186) fails closing detection. Treat these as suggestions and run every model through the checks. |
| [Vocabulary](src/vocab-view.js#L139) | Missing plural data becomes “kein Plural” even for [Sommer](src/data/vocab.js#L535), whose plural is *die Sommer*. Separate unknown, uncommon and genuinely absent plurals. |

### Writing and speaking

The six forms each have five blanks. All ten messages have three prompts. The model bodies run 31–39 whitespace-separated words, or 39–49 including greetings and signatures. Include a shorter model to show that three simple answers suffice. For the [appointment task](src/data/exam-ss.js#L115), try this original response.

> Sehr geehrte Damen und Herren,\
> leider kann ich am Montag nicht kommen. Ich muss arbeiten. Kann ich bitte einen neuen Termin bekommen? Am Mittwoch habe ich ab 15 Uhr Zeit.\
> Mit freundlichen Grüßen\
> Alex Miller

[Speaking scoring](src/mock-view.js#L218) asks for fluency and places understandable mistakes in the half-credit band. [Goethe's model, pp. 45–47](https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_modellsatz.pdf#page=45) emphasizes completing the task intelligibly. Allow full credit for a complete, understandable response despite minor errors. Split introduction, spelling and number feedback. Vary surname, street, city, postcode and house number. Hide samples and partner pictures until the learner has responded. Mix formal questions into the 60 largely informal topic cards. Add unexpected refusals and clarification turns to the 30 request cards.

### Vocabulary and usability

The [official word list](https://www.goethe.de/pro/relaunch/prf/de/A1_SD1_Wortliste_02.pdf#page=9) includes *abgeben, abholen, Achtung, anbieten, ausmachen, bedeuten, bekommen, bisschen, bitten* and *dann*. None is a standalone headword in the 722-card deck. Several occur in exercises. Add them with examples, then map official entries to cards, phrases and inflected forms before claiming coverage. A card count alone cannot establish completeness.

At 390 px the latest mock's **total** is offscreen to the right in [history](src/mock-view.js#L355). Put date and total first. The [mobile tabs](src/styles.css#L96) hide their scrollbar and clip the previous label. Add a visible section picker. Associate each [form field](src/items.js#L267) with a real label and announce audio errors and feedback to assistive technology. Keep the clock visible on long pages. A results review should save the missed item IDs, chosen answers and the learner's message, with an option to clear them. Current [history](src/mock-view.js#L284) retains section scores only.

## Verification and limits

A clean temporary build matched both distributed HTML files byte for byte. The existing Chrome suite passed 149/149 twice using locally available Playwright 1.65.1 instead of the pinned 1.58.2. The second run used shorter timeouts and blocked external resources in the main test context. [Tests](tests/e2e.mjs#L22) simulate speech for most flows and [inspect voice selection](tests/e2e.mjs#L852). They do not measure intelligibility. I reviewed the German listening scripts and keyed choices, reading texts and keys, forms, message prompts and models, speaking cards, grammar answers, deck headwords and selected vocabulary details. I did not verify every translation, hear every device voice, test Safari, or evaluate your own German. These findings describe the study tool, not your personal pass probability.
