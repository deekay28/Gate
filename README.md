# GateMentor — GATE CS & DA preparation (web + Android)

GateMentor is a free GATE preparation app for **CS (Computer Science & IT)** and **DA (Data Science & AI)**. It runs as a website (installable PWA, works offline) and as an **Android APK** built from the same code.

**Stuck on a question? Hint first. Solution follows.** Every question has a hint ladder (Hint 1, then Hint 2, then the full worked solution), so students think before they look.

## Features

| | |
|---|---|
| **Hint-first practice** | MCQ / MSQ / NAT questions with answer checking, 2 hints each and a full solution. Filter by subject, topic, type, PYQ/practice, and "got wrong" or "bookmarked". |
| **Timed mock tests** | Full-length mock (GA + subject, GATE proportions), Quick 10, subject-wise tests. Uses a GATE-style question palette with *mark for review*, auto-submit when time runs out, and real GATE marking (−1/3 or −2/3 for wrong MCQs, no negative marks for MSQ/NAT). Results are broken down by subject, with a full review. |
| **Previous-year papers** | Year-wise PYQ tests (2016–2026; DA from 2024). Questions are added through the import tool (see below). |
| **Syllabus tracker** | The full official CS and DA syllabus, with approximate marks per subject, topic checkboxes and progress bars. |
| **Flashcards** | 68 formula and key-fact cards with spaced repetition (Leitner boxes). |
| **Study timer** | Start/stop timer per subject, today's time, a 7-day chart and all-time totals by subject. |
| **Progress** | Accuracy by subject, test history, and backup export/import. All data stays on the device, with no sign-up. |

### Content included now

| Paper | Questions | Of which General Aptitude | Flashcards |
|---|---|---|---|
| CS | 82 | 12 | 40 |
| DA | 78 | 12 | 32 |

All included questions are **original GATE-style practice questions** written for the most frequently tested topics. Each has worked hints and solutions, and every answer has been checked. **Previous-year questions are not bundled yet**: see [Adding previous-year questions](#adding-previous-year-questions-pyqs).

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

The official question papers and answer keys are published every year by the organising IIT on the GATE website. To add a year:

1. Fill in a CSV, one row per question. Use [`tools/samples/pyq-template.csv`](tools/samples/pyq-template.csv) as the template. Columns:
   `id,paper,year,set,subject,topic,type,marks,question,optA,optB,optC,optD,answer,hint1,hint2,solution`
   - `subject`: `ga em dl coa pds algo toc cd os db cn` (CS) or `ga ps la calc pdsa dbw ml ai` (DA)
   - `answer`: MCQ `B` · MSQ `A|C` · NAT `6.5` or a range `0.16:0.17`
   - Maths goes in `$...$`, code goes between lines containing only `~~~`
2. Run `npm run import -- my-gate-2025-cs.csv`. This merges the file into `www/data/questions-pyq.js` and validates everything.
3. Commit and push. The year shows up automatically under **Tests → Previous-year papers**, and the APK rebuilds.

Use the question text and answer key from the official paper. Write the hints and solutions in your own words.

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
