# Reusable Study Guide & Quiz Site Template

Drop in **only** your study materials, never rebuild UI, CSS, mobile layouts, dark mode, or mock exams again!

## Built-In Features (Already Done)
- BC-gov-inspired navy/gold (`#003366` / `#FCBA19`) + open-source **Noto Sans** (zero proprietary assets)
- **Desktop 5-node stepper** + **mobile sticky single-row pill bar** (`flex-shrink: 0`, `min-height: 100dvh`)
- **iPhone zero-scroll question screen** + **pinned bottom thumb bar** (`env(safe-area-inset-bottom)`)
- **Collapsible mobile Filters**, Question Map, Retry, Show Answer/Explanation, `localStorage` persistence
- **Bedtime Dark Mode** (`🌙`) saved in `localStorage`
- **No double-tap zoom** (`touch-action: manipulation;`) while preserving pinch-to-zoom on tables
- **Searchable Study Guide** with level filters, swipeable chapter jump strip, comparison tables & clickable self-checks
- **Configurable Timed Mock Exam** (question count, duration, passing %, optional topic quotas, Flag-for-Review, topic breakdown & full review)
- **Supports 4-option (`A–D`) OR 5-option (`A–E`)** exams automatically (plus optional inline `svg` diagrams!)
- Keyboard shortcuts (`A–D`/`A–E`, `N`, `P`)

## Start a New Exam Site in 4 Steps
1. **Copy this folder** to a new name (e.g., `aws-quiz/` or `grade8-math-quiz/`).
2. **Edit only `data/`:**
   - `data/site_config.js`, badge, title, `storageKey`, `letters` (`A–D` or `A–E`), topics, chapters, mock exam rules
   - `data/study_guide.js`, concept cards (Beginner / Intermediate / Advanced) + A–Z acronym glossary
   - `data/stage1.js` … `data/stage4.js` - Easy, Medium, Hard, Very Hard questions
3. **Verify everything:**
   ```bash
   node scripts/verify.mjs
   ```
4. **Push to GitHub Pages** (remember your private GitHub noreply email!):
   ```bash
   git init -b main
   git config user.name "<ORG_OR_USER>"
   git config user.email "109982646+karthikaiyasamy@users.noreply.github.com"
   git add .
   git commit -m "Initial quiz site"
   git remote add origin https://github.com/<ORG>/<REPO>.git
   git push -u origin main
   ```
   Then enable **Settings → Pages → Deploy from a branch → `main` / `(root)`**.

## Optional: Turn Into a GitHub Template Repo
Push this untouched `quiz-site-template/` folder to a public repo on GitHub and tick **Settings → Template repository**. Next time, click **"Use this template"** to spin up a new site repo in 1 click!

## Cache-Busting Reminder
When editing CSS/JS on an already-live site, bump `?v=1` → `?v=2` in `index.html` so iPhone Safari grabs the fresh files immediately.
