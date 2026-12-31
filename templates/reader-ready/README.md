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
7. **Concept-first headers, eyebrows, intros & footers (no UI self-promotion):** Lead with concrete language/system concepts, exact APIs, and real Java/Python traps instead of advertising site chrome (avoid phrases like "mobile-first", "portrait SVGs", "tap-to-zoom", "copy buttons", or "lightbox" in reader-facing copy).
8. **Typography & pure-mono SVGs:** Use `Newsreader` serif on prose, `.toc-item`, `.section-card h3`, callouts, and `.stepper-caption`; use pure `JetBrains Mono, monospace` inside every `<svg>` `<text>` element with Unicode arrows (`&#8594;`, `&#8595;`, `&#8593;`, `&#8800;`), keeping literal `->` only for Rust return-type syntax. Validate every `<svg>` with `ET.fromstring` (escape `&` as `&amp;` in `aria-label`).
9. **Quiz balance & 2-step verification:** Maintain exact `A/B/C/D` balance (`[2, 2, 2, 2]` on 8-Q pages), keep `strictLongest <= 25%`, zero bloated options, verify `data-ans` matches `Correct answer: (X)`, check internal links/#anchors, compile snippets (`rustc --edition 2024`), and run `cargo test -p <crate>`.
10. **Safe in-place updates:** Never run `open(p, "w").write(open(p).read())` in Python (it truncates the file to 0 bytes before reading). Always read into a variable first or use targeted edits.

- **Built-in Editorial Components:** `.terms-strip` (per-section acronym glossary), `.callout-watchout` (common-trap warning box), and `.read-progress` (2px top reading progress bar).

## Self-Sufficiency Checklist (For Every Card)
Before finishing any study card in **DDIA**, **Comprehensive Python**, or **Rust**, verify it answers:
- **What is it?** Plain-English analogy + exact layer (DB vs cache vs memory vs HTTP).
- **Why should I care?** Concrete failure mode or bug it prevents in real code.
- **How do I verify it?** One command, metric, or tiny runnable example (not hand-waving).
- **When should I NOT use it?** Add a `.callout-watchout` box naming the common trap or trade-off.
