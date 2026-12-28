# Reader-Ready Template (CodeShift Lab)

Reusable editorial textbook + interactive exercises + timed Sprint Quiz template.
Used by **DDIA 2E** and ready for **Comprehensive Python**, **Rust**, or any technical book.

## What's Included
- **Warm cream graph-paper canvas** + **midnight blueprint Dark Mode** (synced across all pages via `devquiz_dark_mode_v1`)
- **`Newsreader` serif** reading typography + **`JetBrains Mono`** eyebrows/code + calm **cobalt (`#2c4980`) & burnt amber (`#9a5514`)** palette
- **Pure CSS live SVG animations**: `.anim-flow`, `.anim-flow-fast`, `.anim-pulse` (respects `prefers-reduced-motion`)
- **Dedicated chapter pages** (`ch01-*.html`) with `IN THIS CHAPTER` jump box, **Appendix**, and **interactive Exercises** (`Show every solution` toggle)
- **Full Sprint Quiz Engine** (`quiz.html`) with score tracking, streaks, confidence tags, and timed mock exams

## Spin Up a New Book in 4 Steps
1. Copy `templates/reader-ready/` to a new folder (e.g., `python/` or `rust/`).
2. Edit `data/site_config.js` (update `storageKey`, `topics`, `chapterNames`, titles).
3. Add cards to `data/study_guide.js` and questions to `data/stage1.js`–`stage4.js`.
4. Duplicate `ch01-sample-chapter.html` for each new chapter (set `window.CHAPTER_NUM` and `window.CHAPTER_META`), then run:
   ```sh
   node scripts/verify.mjs
   ```
5. Preview locally before pushing:
   ```sh
   python3 -m http.server 8000
   ```
