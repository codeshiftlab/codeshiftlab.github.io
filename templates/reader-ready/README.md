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

## Authoring Quality Rules (Use on Every Book!)
Follow these rules for **DDIA**, **Comprehensive Python**, **Rust**, and all future editions so any reader can follow effortlessly with zero guesswork:

1. **Zero unexplained acronyms:** Spell out every tool or acronym on first mention with a crisp 1-liner (for example, `JFR` = Java Flight Recorder, a built-in low-overhead profiler; `JMC` = JDK Mission Control, the visual desktop viewer for `.jfr` files; `GIL` = Global Interpreter Lock).
2. **Use Option C on dense lab/concept cards:** Combine **natural inline explanations** with a compact **`<div class="terms-strip">`** box right below the plain-English anchor when a section introduces 2+ new terms or tools.
3. **Name the exact layer (no vague verbs):** Instead of *"when reading is slow"*, specify **what** is being read: *database read (joining/sorting rows)*, *in-memory cache read*, *disk read*, or *HTTP network read*.
4. **No illegal HTML tags inside `<svg>`:** Use `<tspan font-weight="700">` instead of `<strong>` inside SVG `<text>` elements.
5. **Test locally before pushing:** Preview with `python3 -m http.server 8000` and run `node scripts/verify.mjs`.
6. **Honest attribution footer:** Keep prose, diagrams, and benchmark experiments 100% original, and include a brief unofficial study-companion attribution crediting the book's authors and publisher.

- **Built-in Editorial Components:** `.terms-strip` (per-section acronym glossary), `.callout-watchout` (common-trap warning box), and `.read-progress` (2px top reading progress bar).

## Self-Sufficiency Checklist (For Every Card)
Before finishing any study card in **DDIA**, **Comprehensive Python**, or **Rust**, verify it answers:
- **What is it?** Plain-English analogy + exact layer (DB vs cache vs memory vs HTTP).
- **Why should I care?** Concrete failure mode or bug it prevents in real code.
- **How do I verify it?** One command, metric, or tiny runnable example (not hand-waving).
- **When should I NOT use it?** Add a `.callout-watchout` box naming the common trap or trade-off.
