# Module 08 Plan: High-Assurance Testing & Verification (Beyond Unit Tests)

Planned capstone module for Java & Python engineers moving from sample-based unit testing to mutation testing, fuzzing, UB detection, and formal verification in Rust.

## Important Framing Distinction
- **"Lean testing" vs. Lean 4:** Clarify upfront that **Lean 4** is not lightweight unit testing — it is an interactive **theorem prover** that mathematically proves invariants hold for *all possible inputs*.
- **Honest engineering boundary:** Do not formally verify HTTP/DB/UI glue. Teach the **Thin I/O Shell + Pure Verified Core** architecture (verify parsers, math kernels, or state machines; test the outer shell with normal integration tests).

## Planned Topics (4 Chapters · 8 Qs Each)

### Topic 8.1 · Mutation Testing (`cargo-mutants` — Java Pitest Equivalent)
- Side-by-side comparison: **PIT (Pitest, JVM bytecode)** vs. **`cargo-mutants` (Rust source AST)**
- What mutants look like: `<` → `<=`, returning `0` / `false` / `Default::default()`, emptying function bodies
- Interpreting results: **Caught** vs. **Missed** (weak assertion gap!) vs. **Timeout** vs. **Unviable**
- Verify exact CLI flags before writing (e.g. `cargo install --locked cargo-mutants`, `--test-tool nextest` vs `--tool`, `--file`, `--in-diff` for PR CI runs, `#[cfg_attr(test, mutants::skip)]` for equivalent mutants)
- **Live demo candidate:** Run `cargo mutants` on `day4_luhn_algorithm` (or a small dedicated example) to show real caught vs. surviving mutants!

### Topic 8.2 · Property-Based Testing & Fuzzing (`proptest` + `cargo-fuzz`)
- Java jqwik / QuickCheck → **`proptest`** (generators + automatic shrinking to minimal counterexample)
- Coverage-guided fuzzing with **`cargo-fuzz` (libFuzzer)** for untrusted inputs (protocol/HL7/JSON-style parser robustness, panic/OOM hunting)
- Round-trip, idempotence, and invariant properties (no hard-coded golden outputs only)

### Topic 8.3 · Faster Test Runners & Dynamic UB Detection (`cargo-nextest` + `Miri`)
- **`cargo-nextest`**: process-per-test isolation, faster scheduling, retry/flaky reporting vs. default `cargo test`
- **`Miri`** (nightly): detecting Undefined Behavior, Stacked Borrows / Tree Borrows aliasing violations, unaligned reads, uninitialized memory, and leaks in `unsafe` code (links back to Day 04 Topic 4.4 & Module 07!)

### Topic 8.4 · Formal Verification (`Kani` & Lean 4 via Aeneas/Charon, Hax)
- The **Rust Assurance Pyramid**:
  1. Unit / Integration Tests (finite examples)
  2. Mutation Testing (`cargo-mutants` — tests your tests)
  3. Property-Based & Fuzz Testing (`proptest` / `cargo-fuzz` — random & guided inputs)
  4. Dynamic UB Interpreter (`Miri` — checks concrete executions)
  5. Bounded Model Checking (`Kani` — symbolic execution within bounds)
  6. Full Theorem Proving (**Lean 4** via **Aeneas / Charon**, **Hax**, or experimental MIR bridges — mathematical proofs for *all* inputs)
- **Thin I/O Shell + Pure Verified Core** diagram + practical decision table (when each layer pays off vs. overkill)

## Style & Verification Checklist (per `CHAPTER_STYLE_GUIDE.md` §7 & §8)
- Concept-first eyebrows/intros/footers, zero UI hype, zero `"Aquascope"`, zero em dashes
- Pure `JetBrains Mono, monospace` inside every `viewBox="0 0 420 ..."` SVG (`ET.fromstring` check)
- Verify **every** CLI flag and snippet output live before publishing (never quote flags from memory!)
- Exact `[2, 2, 2, 2]` quiz balance, `strictLongest <= 25%`, `bloated: []`
