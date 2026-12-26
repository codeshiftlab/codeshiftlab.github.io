# CodeShift Lab - Chapter Authoring & Visual Standard

Follow this exact standard for every new chapter (DDIA 2nd Ed Ch. 3-14, Rust, Python, HPC) so every card is instantly scannable, mobile-friendly, and visually crystal clear.

## 1. Card Structure (Every Single Card)
- Start with a 1-sentence **`<div class="plain-anchor"><strong>In plain English:</strong> ...</div>`** anchor box before details.
- Short, scannable bullets with **bold lead-ins** (avoid dense multi-sentence paragraphs).
- At least **1 custom inline Aquascope-style SVG diagram** per card (`viewBox="0 0 640 ..."`).
- **1 compact table** whenever comparing trade-offs, modes, or metrics.
- **1 crisp takeaway** (`tip`) - practical, memorable, concrete.
- **3 clickable self-check questions** (`selfCheck`) testing real mental models, not rote trivia.

## 2. Aquascope Visual Language (Consistent Across All Chapters)
- **Pills:** `R` (read, soft blue `#dbeafe` / `#003366`), `W` (write, soft amber `#fef3c7` / `#8f5600`), exact row/byte/ms counts wherever possible.
- **Color meaning:**
  - `#1c5b2a` / `#eaf4ec` - Fast / safe / recommended
  - `#003366` / `#eef3f8` - Normal flow / source of truth
  - `#b45309` / `#fef6df` - Trade-off / caution / skew
  - `#a61b1b` / `#fef2f2` - Bottleneck / failure / anti-pattern
- **Dark-mode safe:** Keep light filled boxes with dark ink inside SVGs; `.svg-wrap svg` and `.question-diagram svg` render on `#e8eef5` in dark mode so labels never wash out.
- **Favorite layouts:**
  - Step-by-step horizontal execution lanes (`BEFORE` vs `AFTER`)
  - Number lines & timelines (epochs, latency tails, interleavings)
  - Side-by-side failure vs. tolerated fault panels

## 3. Quiz Question Quality (40 per Chapter: 10 Easy / 10 Med / 10 Hard / 10 Very Hard)
- Realistic production, benchmark, or trade-off scenarios (never shallow definitions only).
- Balanced **`A / B / C / D`** answer distribution across every stage.
- Add inline **`svg`** diagrams on the 3-5 trickiest visual/timeline/index questions per chapter.
- Always include a concise **`Architect's Takeaway`** inside the explanation.
- Keep feedback tone calm, neutral, and growth-oriented (`Spot on!`, `Good attempt`, `Revisit`, `Building momentum`).

## 4. Mobile & Quality Rules (Always Check Before Pushing)
- **Zero em dashes** (`—`). Use commas, colons, parentheses, or short sentences.
- **100% original wording and custom SVGs** (never copy copyrighted book prose or figures).
- **No personal or private notes** anywhere in repo files or UI text.
- Bump `?v=N` query strings on edited CSS/JS/data files in `index.html`.
- Run **`node ddia/scripts/verify.mjs`** before committing:
  - Zero syntax errors, balanced CSS braces, all DOM IDs matched
  - Zero duplicate IDs/stems/options, balanced `A/B/C/D`
  - Update hub card counts in `devquiz/index.html`
