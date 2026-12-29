# CodeShift Lab - Chapter Authoring & Visual Standard

Follow this exact standard for every chapter (DDIA 2nd Ed Ch. 1-14, Rust, Python, HPC) and every book built from `templates/reader-ready/` so every card is instantly scannable, self-sufficient, mobile-friendly, and visually crystal clear.

## 1. Card Structure (Every Single Card)
- Start with a 1-sentence **`<div class="plain-anchor"><strong>In plain English:</strong> ...</div>`** anchor box before details.
- Include a compact **`<div class="terms-strip">`** right below `.plain-anchor` whenever a section introduces 2+ new acronyms or tools (zero unexplained acronyms).
- Short, scannable bullets with **bold lead-ins** (avoid dense multi-sentence paragraphs).
- Name the exact layer (never vague verbs like "reading is slow"): *database read (joining/sorting rows)*, *in-memory cache read*, *disk read*, or *HTTP network read*.
- At least **1 custom inline Aquascope-style SVG diagram** per card (`viewBox="0 0 640 ..."`).
- **1 compact table** whenever comparing trade-offs, modes, or metrics.
- Include a **`<div class="callout-watchout">`** box naming the common trap, failure mode, or when NOT to use the pattern.
- Include a concrete **How to verify it** check (one command, metric, SQL snippet, or tiny runnable example).
- **1 crisp takeaway** (`tip`) - practical, memorable, concrete.
- **3 clickable self-check questions** (`selfCheck`) testing real mental models, not rote trivia.

## 2. Self-Sufficiency Checklist (Every Card)
Before finishing any study card, verify it clearly answers:
- **What is it?** Plain-English analogy + exact layer (DB vs. cache vs. memory vs. disk vs. HTTP).
- **Why should I care?** Concrete failure mode or bug it prevents in real code.
- **How do I verify it?** One command, metric, query, or tiny runnable example (no hand-waving).
- **When should I NOT use it?** A `.callout-watchout` box naming the common trap or trade-off.

## 3. Aquascope Visual Language & Reader-Ready Components
- **Built-in template components (`chapter.css`):** `.plain-anchor`, `.terms-strip`, `.callout-watchout`, `.guide-table`, `.guide-tip`, `.fig-caption`, and the automatic 2px top `.read-progress` bar.
- **Pure CSS live SVG animations (respects `prefers-reduced-motion`):** `.anim-flow`, `.anim-flow-fast`, `.anim-pulse`.
- **Pills:** `R` (read, soft blue `#dbeafe` / `#003366`), `W` (write, soft amber `#fef3c7` / `#8f5600`), exact row/byte/ms counts wherever possible.
- **Color meaning:**
  - `#1c5b2a` / `#eaf4ec` - Fast / safe / recommended
  - `#003366` / `#eef3f8` - Normal flow / source of truth
  - `#b45309` / `#fef6df` - Trade-off / caution / skew
  - `#a61b1b` / `#fef2f2` - Bottleneck / failure / anti-pattern
- **Dark-mode safe:** Keep light filled boxes with dark ink inside SVGs. On chapter pages (`chapter.css`), `body.dark .svg-wrap` renders on warm paper (`#f4f1ea`); in quiz mode (`styles.css`), `body.dark .svg-wrap svg` and `body.dark .question-diagram svg` render on `#e8eef5` so labels never wash out.
- **No illegal HTML tags inside `<svg>`:** Use `<tspan font-weight="700">` instead of `<strong>` inside SVG `<text>` elements.
- **Favorite layouts:**
  - Step-by-step horizontal execution lanes (`BEFORE` vs `AFTER`)
  - Number lines & timelines (epochs, latency tails, interleavings)
  - Side-by-side failure vs. tolerated fault panels

## 4. Dedicated Chapter Pages (`templates/reader-ready/`)
- Copy `templates/reader-ready/ch01-sample-chapter.html` for each new chapter.
- Set `window.CHAPTER_NUM` and `window.CHAPTER_META` (`titleHtml`, `intro`, `prevHref`/`prevLabel`, `nextHref`/`nextLabel`, `appendixTitle`, `appendixLead`, `appendixHtml`).
- `chapter.js` automatically builds the `IN THIS CHAPTER` jump box, renders the Appendix, groups interactive Exercises (`Show every solution` toggle), syncs dark mode (`devquiz_dark_mode_v1`), adds the `.read-progress` bar, and appends the unofficial study-companion attribution footer.

## 5. Quiz Question Quality (40 per Chapter: 10 Easy / 10 Med / 10 Hard / 10 Very Hard)
- Realistic production, benchmark, or trade-off scenarios (never shallow definitions only).
- Balanced **`A / B / C / D`** answer distribution across every stage.
- Add inline **`svg`** diagrams on the 3-5 trickiest visual/timeline/index questions per chapter.
- Always include a concise **`Architect's Takeaway`** inside the explanation.
- Keep feedback tone calm, neutral, and growth-oriented (`Spot on!`, `Good attempt`, `Revisit`, `Building momentum`).

## 6. Mobile, Attribution & Quality Rules (Always Check Before Pushing)
- **Zero em dashes** (`—`). Use commas, colons, parentheses, or short sentences.
- **Zero unexplained acronyms:** Spell out every tool or acronym on first mention with a crisp 1-liner.
- **100% original wording and custom SVGs** (never copy copyrighted book prose or figures), with an honest unofficial study-companion attribution footer crediting the book's authors and publisher.
- **No personal or private notes** anywhere in repo files or UI text.
- **Bump `?v=N` query strings** on edited CSS/JS/data files across chapter HTML pages, `quiz.html`, and `index.html`.
- **Preview locally** with `python3 -m http.server 8000` before pushing.
- **Run `node ddia/scripts/verify.mjs`** before committing:
  - Zero syntax errors, balanced CSS braces, all DOM IDs matched
  - Zero duplicate IDs/stems/options, balanced `A/B/C/D`
  - Update hub card counts in root `index.html` and `ddia/index.html`
