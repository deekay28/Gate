# GateMentor — GATE CS & DA preparation (web + Android)

GateMentor is a free GATE preparation app for **CS (Computer Science & IT)** and **DA (Data Science & AI)**. It runs as a website (installable PWA, works offline) and as an **Android APK** built from the same code.

**Stuck on a question? Hint first. Solution follows.** Every question has a hint ladder (Hint 1, then Hint 2, then the full worked solution), so students think before they look.

## Features

| | |
|---|---|
| **Hint-first practice** | MCQ / MSQ / NAT questions with answer checking, 2 hints each and a full solution. Filter by subject, topic, type, PYQ/practice, and "got wrong" or "bookmarked". |
| **Timed mock tests** | Full-length mock (GA + subject, GATE proportions), Quick 10, subject-wise tests. Uses a GATE-style question palette with *mark for review*, auto-submit when time runs out, and real GATE marking (−1/3 or −2/3 for wrong MCQs, no negative marks for MSQ/NAT). Results are broken down by subject, with a full review. |
| **Previous-year papers** | Real GATE papers as timed tests, with the official answer keys and a step-by-step solution for every question. CS: 2012, 2014–2026 (24 papers). DA: 2024–2026. |
| **Syllabus tracker** | The full official CS and DA syllabus, with approximate marks per subject, topic checkboxes and progress bars. |
| **Flashcards** | 68 formula and key-fact cards with spaced repetition (Leitner boxes). |
| **Study timer** | Start/stop timer per subject, today's time, a 7-day chart and all-time totals by subject. |
| **Progress** | Accuracy by subject, test history, and backup export/import. All data stays on the device, with no sign-up. |

### Content included now

| Paper | Previous-year questions | Practice questions | Flashcards |
|---|---|---|---|
| CS | 1560 (24 papers: 2012, 2014 ×3, 2015 ×3, 2016 ×2, 2017 ×2, 2018, 2019, 2020, 2021 ×2, 2022, 2023, 2024 ×2, 2025 ×2, 2026 ×2) | 82 | 40 |
| DA | 195 (2024, 2025, 2026) | 78 | 32 |

**Previous-year questions** are shown as crops of the official question papers, so diagrams and maths look exactly as in the exam. Answers are checked against the **official answer keys** (including "marks to all" and multiple accepted answers). Hints and step-by-step solutions were written for GateMentor. Where no official key exists (GATE 2010 and earlier), the answers were worked out and the app labels them "worked answers".

**Practice questions** are original GATE-style questions on the most frequently tested topics, each with hints and a worked solution.

## Project layout

```
www/                    the app (plain HTML/CSS/JS — no build step needed to run it)
  index.html
  css/app.css
  js/app.js             router + all screens
  data/syllabus.js      CS & DA syllabus, weightage, exam pattern
  data/questions-*.js   question bank (ga, cs, da, pyq)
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

**Easiest:** every push runs the **Build Android APK** GitHub Action. Open *Actions → Build Android APK → latest run → Artifacts → GateMentor-apk*. Download it, unzip it, and install `GateMentor-debug.apk` on the phone (allow "install unknown apps").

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

- Import GATE CS and DA papers for 2016–2026 (DA: 2024–2026).
- "Snap a question" (photo → AI hint), using an LLM API through a small backend.
- Hinglish explanations.
- Accounts and cloud sync of progress.
- More subjects (EC, EE, ME, …).
