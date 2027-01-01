# CodeShift Lab - Chapter Authoring & Visual Standard

Follow this exact standard for every chapter (DDIA 2nd Ed Ch. 1-14, Rust, Python, HPC) and every book built from `templates/reader-ready/` so every card is instantly scannable, self-sufficient, mobile-friendly, and visually crystal clear.

## 1. Card Structure (Every Single Card)
- Start with a 1-sentence **`<div class="plain-anchor"><strong>In plain English:</strong> ...</div>`** anchor box before details.
- Include a compact **`<div class="terms-strip">`** right below `.plain-anchor` whenever a section introduces 2+ new acronyms or tools (zero unexplained acronyms).
- Short, scannable bullets with **bold lead-ins** (avoid dense multi-sentence paragraphs).
- Name the exact layer (never vague verbs like "reading is slow"): *database read (joining/sorting rows)*, *in-memory cache read*, *disk read*, or *HTTP network read*.
- At least **1 custom inline memory/flow SVG diagram** per card (`viewBox="0 0 640 ..."`).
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

## 3. Visual Diagram Language & Reader-Ready Components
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
- **No option-length bias:** Keep `strictLongest <= 25%` per stage/chapter (never let the correct answer systematically be the longest option) and zero bloated answers (`<= 1.45x` average distractor length).
- Add inline **`svg`** diagrams on the 3-5 trickiest visual/timeline/index questions per chapter.
- Always include a concise **`Architect's Takeaway`** inside the explanation.
- Keep feedback tone calm, neutral, and growth-oriented (`Spot on!`, `Good attempt`, `Revisit`, `Building momentum`).

## 6. Mobile, Attribution & Quality Rules (Always Check Before Pushing)
- **Zero em dashes** (`—`). Use commas, colons, parentheses, or short sentences.
- **Zero unexplained acronyms:** Spell out every tool or acronym on first mention with a crisp 1-liner.
- **100% original wording and custom SVGs** (never copy copyrighted book prose or figures), with an honest unofficial study-companion attribution footer crediting the book's authors and publisher.
- **No personal or private notes** anywhere in repo files or UI text.
- **Bump `?v=N` query strings** on edited CSS/JS/data files across **all** chapter HTML pages (`ch01`–`chNN`), `quiz.html`, and `index.html` (never leave older chapters pointing at stale `?v=` numbers).
- **Valid XML inside every `<svg>`:** Use numeric XML entities (`&#8594;`, `&#183;`, `&#8805;`, `&#8804;`) instead of HTML named entities (`&rarr;`, `&middot;`, `&ge;`, `&le;`) so every `<svg>` parses cleanly with `ET.fromstring`, and never put `<strong>` inside `<svg>`.
- **Preview locally** with `python3 -m http.server 8000` before pushing.
- **Run `node ddia/scripts/verify.mjs`** before committing:
  - Zero syntax errors, balanced CSS braces, all DOM IDs matched
  - Zero duplicate IDs/stems/options, balanced `A/B/C/D`
  - Update hub card counts in root `index.html` and `ddia/index.html`

## 7. Concept-First Headers, Eyebrows, Intros & Footers (No UI Self-Promotion!)
Every hub, topic eyebrow, `hero-intro`, and `.disc` footer must sell the **engineering concepts** and real Java/Python traps, never the website chrome:
- **DO NOT write:** *"Every diagram uses portrait-friendly SVGs with zero horizontal panning, copy buttons, and tap-to-zoom lightbox."* Also never use tool-style labels like "Aquascope" anywhere in reader-facing copy, pills, or stepper titles (use plain labels like `Step-by-Step:` or `Diagrams`).
- **DO write (Gold-Standard Example):** *"Keeping independent lifetimes uncoupled (`IndependentPair<'a, 'b>`), lifetime subtyping & variance (covariant, invariant, contravariant), outlives bounds (`'s: 'p` and `T: 'a`), and UTF-8-safe slicing vs. Java's UTF-16 surrogate trap."*
- **Eyebrow format:** `Day XX · Topic X.Y of X.N · Full Self-Contained Walkthrough` (or domain-specific subtitle like `Deep Dive for Java Engineers` / `Java-to-Rust Mental Model`).
- **Footer (`.disc`) format:** Explain how the page helps the reader (e.g., *"Built to help Java and Python engineers trade garbage-collector guesswork for compile-time ownership, deterministic cleanup, and zero-copy memory safety."*).

## 8. Rust / Multi-Step Topic Page Standard (`rust/dayXX/*.html`)
- **Typography:** `Newsreader` serif on body prose, `.toc-item`, `.section-card h3`, callouts, and `.stepper-caption`; **pure `JetBrains Mono, monospace`** inside every `<svg>` `<text>` element (no `Noto Sans` mixed inside diagrams).
- **Mobile-first portrait SVGs:** Use `viewBox="0 0 420 ..."` (auto-capped at `max-width: 460px` centered on desktop via `topic.css`, full-width on phones with zero sideways panning). Use Unicode arrows (`&#8594;`, `&#8595;`, `&#8593;`, `&#8800;`) in prose labels, keeping literal `->` only for Rust return-type syntax.
- **Interactive steppers (`.svg-stepper`):** Match tab button count to `.step-panel` count exactly, and keep every `<svg>` valid XML (`ET.fromstring` check, escape `&` as `&amp;` in `aria-label`, zero `<strong>` inside `<svg>`).
- **Quiz rigor (8 Qs per deep topic page):** Exact `[2, 2, 2, 2]` `A/B/C/D` balance, `strictLongest <= 25%`, zero bloated answers, and verify `data-ans` matches the written `Correct answer: (X)` explanation.
- **2-step verification before reporting done:**
  1. Line-by-line completeness review against source `.md` and companion crate(s).
  2. Automated checks: SVG XML (`ET.fromstring`), tag balance, internal `#anchor` and link checks, copy hygiene (`hasMd: false`, `emDashes: false`, zero UI hype), `rustc --edition 2024` for every runnable snippet, and `cargo test -p <crate>`.
- **Safe file editing:** Never rewrite a file in Python with `open(p, "w").write(open(p).read())` (truncates to 0 bytes before reading!). Always read first into a variable or use surgical edits.
