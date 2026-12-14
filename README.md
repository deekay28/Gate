# GateMentor — GATE CS & DA preparation (web + Android)

GateMentor is a free GATE preparation app for **CS (Computer Science & IT)** and **DA (Data Science & AI)**. It runs as a website (installable PWA, works offline) and as an **Android APK** built from the same code.

**Stuck on a question? Hint first. Solution follows.** Every question has a hint ladder (Hint 1, then Hint 2, then the full worked solution), so students think before they look.

## Features

| | |
|---|---|
| **Hint-first practice** | MCQ / MSQ / NAT questions with answer checking, 2 hints each and a full solution. Filter by subject, topic, type, PYQ/practice, and "got wrong" or "bookmarked". |
| **Timed mock tests** | Full-length mock (GA + subject, GATE proportions), Quick 10, subject-wise tests. Uses a GATE-style question palette with *mark for review*, auto-submit when time runs out, and real GATE marking (−1/3 or −2/3 for wrong MCQs, no negative marks for MSQ/NAT). Results are broken down by subject, with a full review. |
| **Previous-year papers** | Real GATE papers as timed tests, with the official answer keys and a step-by-step solution for every question. CS: 2007–2026 (31 papers). DA: 2024–2026. Papers from 2011 onwards use the official keys. 2007–2010 have no official key, so their answers are worked out and labelled "worked answers". |
| **Patterns & tricks** | Every previous-year question is sorted into one of 127 recurring question patterns (GA, Engineering Maths, each CS and DA subject). For each pattern the Tricks tab shows how often it was asked, in which years, the marks it carried, a 🔥 tag if it keeps appearing in recent papers, and a trick card: how to spot it, the shortcut steps, a worked example and the usual trap. One tap practises all past questions of that pattern; on any question, the ⚡ Trick button shows its card. |
| **GATE 2027 predicted papers** | Five full 65-question, 100-mark papers written for GATE 2027 (organised by IIT Madras), one per session: CS1, CS2, CS3, DA1 and DA2. Each has the real paper's type mix (30 MCQ, 17 MSQ, 18 NAT), weights the patterns that repeat most, and covers the topics added to the 2027 CS syllabus. Every question has hints and a full solution. These are original questions, not leaked or official ones. |
| **Print / save as PDF** | Every list can be printed or saved as a PDF: a previous-year paper, a predicted paper, any question-bank filter (subject, topic, type, pattern, got wrong, bookmarked), a single question, a test with your answers, the trick cards, the flashcards and the syllabus. Choose the answer, hints and solution under each question, an answer key at the end, or questions only. In the Android app, Print opens the same page in the phone's browser, where Print → Save as PDF works. |
| **Syllabus tracker** | The full official CS and DA syllabus (2027 version from IIT Madras, with new topics marked), with approximate marks per subject, topic checkboxes and progress bars. |
| **Flashcards** | 68 formula and key-fact cards with spaced repetition (Leitner boxes). |
| **Study timer** | Start/stop timer per subject, today's time, a 7-day chart and all-time totals by subject. |
| **Progress** | Accuracy by subject, test history, and backup export/import. All data stays on the device, with no sign-up. |

### Content included now

| Paper | Previous-year questions | Practice questions | Flashcards |
|---|---|---|---|
| CS | 1985 (31 papers: 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014 ×3, 2015 ×3, 2016 ×2, 2017 ×2, 2018, 2019, 2020, 2021 ×2, 2022, 2023, 2024 ×2, 2025 ×2, 2026 ×2) | 82 + 133 extra Engineering Maths & Aptitude + 3 predicted papers (CS1–CS3, 195 questions) | 40 |
| DA | 195 (2024, 2025, 2026) | 78 + 66 extra Aptitude + 2 predicted papers (DA1–DA2, 130 questions) | 32 |

The General Aptitude section of predicted set 1 is shared by CS1 and DA1, and set 2's by CS2 and DA2; CS3 has its own. Sets 2 and 3 are generated from compact specs: edit `tools/predicted/setN.py`, then run `python3 tools/gen-predicted.py 2 3` (it also shuffles which letter is the correct MCQ option). The extra Engineering Maths (67) and General Aptitude (66) practice bank works the same way: edit `tools/predicted/practice_em_ga.py`, then run `python3 tools/gen-predicted.py practice_em_ga`.

**Previous-year questions** are shown as crops of the official question papers, so diagrams and maths look exactly as in the exam. Answers are checked against the **official answer keys** (including "marks to all" and multiple accepted answers). Hints and step-by-step solutions were written for GateMentor. Where no official key exists (GATE 2010 and earlier), the answers were worked out and the app labels them "worked answers".

**Practice questions** are original GATE-style questions on the most frequently tested topics, each with hints and a worked solution.

## Project layout

```
www/                    the app (plain HTML/CSS/JS — no build step needed to run it)
  index.html
  css/app.css
  js/app.js             router + all screens
  data/syllabus.js      CS & DA syllabus, weightage, exam pattern
  data/questions-*.js   question bank (ga, cs, da, pyq, 2027 predicted papers)
  data/patterns.js      recurring question patterns + the classifier that tags each question
  data/tricks-*.js      a trick card for every pattern (ga, em, cs, da)
  data/flashcards.js
  vendor/katex/         maths rendering (bundled for offline use)
  sw.js                 service worker (generated)
tools/                  validate, import, icon and service-worker scripts
capacitor.config.json   Android wrapper config
.github/workflows/      APK build + website deploy
```

## Run it locally

```bash
npm install
npm run build      # copies KaTeX, validates all questions, regenerates sw.js
npm run serve      # http://localhost:8080
```

## Get the Android APK

**Easiest:** download [GateMentor-debug.apk](https://github.com/deekay28/Gate/releases/download/apk-latest/GateMentor-debug.apk) and open it on the phone (allow "install unknown apps"). Every push to the default branch runs the **Build Android APK** GitHub Action, which rebuilds the APK and replaces this `apk-latest` release. Each run also keeps the APK under *Artifacts → GateMentor-apk*.

**Website:** https://deekay28.github.io/Gate/

**Build it yourself** (needs Node 24, JDK 21 and the Android SDK):

```bash
npm ci && npm run build
npx cap add android && bash tools/android-icons.sh && npx cap sync android
cd android && ./gradlew assembleDebug     # → app/build/outputs/apk/debug/app-debug.apk
```

For the Google Play Store, build a signed release instead (`./gradlew bundleRelease` with your keystore). Play requires a signed AAB.

## Publish the website

- **GitHub Pages:** in *Settings → Pages*, set the source to **GitHub Actions**, then run the *Deploy website* workflow (it also runs on every push to `main`). Pages on a private repository needs a paid GitHub plan.
- **Any static host** (Netlify, Vercel, Cloudflare Pages, Firebase Hosting): upload the `www/` folder as it is. There is nothing to compile. Point the domain (e.g. `gatementor.in`) at it.

## Adding previous-year questions (PYQs)

The official question papers and answer keys are published by the organising IIT on the GATE website. `gate2027.iitm.ac.in/download` lists 2021 onwards, and its *Bulk Download of Question Papers (2007 to 2026)* link has one zip per paper (CS.zip, DA.zip) with every year's paper. The PYQ pipeline crops each question from the official PDF and pairs it with the official key and a hand-written solution:

1. **Crop questions.** Pick the script for the paper's layout:
   - `tools/extract.py`: text PDFs with `Q.n` labels (2022 onwards, DA papers).
   - `tools/extract5.py`: scanned papers in a table layout (2021). Clean up with `tools/trimblank.py`.
   - `tools/extract20.py`: the 2020 web-print layout (`Q.No. n`).
   - `tools/extract19.py`: scanned plain layout with labels in the margin (2019). Needs `tesseract`.
   - `tools/extractS.py` (via `tools/runS.sh`): scanned papers with shifting margins (2007–2010; 2011 uses `tools/extract11b.py`). Deskew pages first with `tools/deskew.py`; env `NQ` = number of questions, `NOREMAP=1` for papers without a separate GA section, `NOHDR=1` for pages without a header line. `tools/commondata.py`, `tools/cleanfrag.py` and `tools/trimlast.py` tidy common-data statements and stray fragments.
   Each writes `q-<paper>.json` and `img/<paper>/qNN.webp` into a work folder (internal numbering: GA 1–10, subject questions 11–65).
2. **Answer keys.** `tools/keys3.py <paper> <key.pdf>` reads the official key table into `keys.json`. Alternatives such as `C or D` or `2 to 2 OR 4 to 4` are kept, and the app accepts any of them (`answerAlt`). `MTA` means marks to all.
3. **Solutions.** Write `sol/<paper>.txt` (examples in `tools/pyq-solutions/`):
   ```
   ## 23 | os | Paging
   H: first hint
   H: second hint
   S: step-by-step solution, ending with the answer
   K: 12 to 12        (only when there is no official key)
   ```
   For a paper without an official key, put `K: MCQ <answer> <marks>` (or `K: 12 to 12` for a numerical answer) under each heading: `A_or_B` for two accepted answers, `MTA` for marks to all. The paper is then shown as "worked answers".
4. **Build.** `python3 tools/build-pyq.py <work-folder>` writes `www/data/questions-pyq.js` and copies the images, then run `npm run validate`.

For a quick manual addition you can also use the CSV importer: fill in [`tools/samples/pyq-template.csv`](tools/samples/pyq-template.csv) and run `npm run import -- my-file.csv`.

## Question format (for adding practice questions)

```js
{ id: 'cs-os-008', papers: ['CS'], subject: 'os', topic: 'Deadlock', type: 'NAT', marks: 1,
  source: 'practice',                // or 'pyq' with year: 2025, set: 1
  q: 'Question text with $\\LaTeX$',
  options: ['…','…','…','…'],        // MCQ / MSQ only
  answer: [10, 10],                  // MCQ 'B' · MSQ ['A','C'] · NAT [low, high]
  hints: ['first nudge', 'stronger nudge'],
  sol: 'Full worked solution' }
```

Run `npm run validate` after editing.

## Roadmap ideas

- "Snap a question" (photo → AI hint), using an LLM API through a small backend.
- Hinglish explanations.
- Accounts and cloud sync of progress.
- More subjects (EC, EE, ME, …).
