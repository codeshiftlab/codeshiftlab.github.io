window.QUIZ_STUDY_GUIDE = [
  {
    chapter: 1,
    level: "beginner",
    title: "1.1 Welcome to Rust &amp; The Cargo Ecosystem",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Rust compiles straight to native machine code (like C/C++) with <strong>no garbage collector and no VM</strong>, yet prevents memory bugs and data races at compile time. <strong><code>cargo</code></strong> is your all-in-one Maven/Gradle + JUnit + linter.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>rustup</code></strong> (installs/updates Rust)</span>
        <span class="term-chip">&middot; <strong><code>cargo</code></strong> (build, run, test, deps)</span>
        <span class="term-chip">&middot; <strong><code>rustc</code></strong> (compiler, LLVM backend)</span>
        <span class="term-chip">&middot; <strong><code>clippy</code> / <code>rustfmt</code></strong> (linter / formatter)</span>
      </div>

      <h4>The Rust Toolchain &amp; Cargo Package Layout</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 210" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Rust toolchain diagram showing rustup managing cargo, rustc, clippy, and rustfmt, plus Cargo package layout with Cargo.toml, Cargo.lock, and src/main.rs">
          <rect x="8" y="8" width="624" height="194" rx="10" fill="#faf8f4" stroke="#d8d1c2" stroke-width="1.5"/>
          <text x="26" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#2c4980">CHAPTER 1: RUST TOOLCHAIN &amp; CARGO PACKAGE</text>

          <rect x="26" y="50" width="320" height="134" rx="7" fill="#eef2fb" stroke="#7d97cc" stroke-width="1.4"/>
          <text x="186" y="71" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#1e3563">rustup (toolchain manager)</text>
          <rect x="42" y="84" width="136" height="38" rx="5" fill="#ffffff" stroke="#a6b9df"/>
          <text x="110" y="101" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#1e3563">cargo</text>
          <text x="110" y="114" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="8.5" fill="#524d44">build / run / test</text>
          <rect x="194" y="84" width="136" height="38" rx="5" fill="#ffffff" stroke="#a6b9df"/>
          <text x="262" y="101" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#1e3563">rustc (LLVM)</text>
          <text x="262" y="114" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="8.5" fill="#524d44">native machine code</text>
          <rect x="42" y="132" width="136" height="38" rx="5" fill="#ffffff" stroke="#a6b9df"/>
          <text x="110" y="149" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#1e3563">clippy</text>
          <text x="110" y="162" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="8.5" fill="#524d44">official linter</text>
          <rect x="194" y="132" width="136" height="38" rx="5" fill="#ffffff" stroke="#a6b9df"/>
          <text x="262" y="149" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#1e3563">rustfmt</text>
          <text x="262" y="162" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="8.5" fill="#524d44">auto-formatter</text>

          <rect x="362" y="50" width="252" height="134" rx="7" fill="#eaf5ed" stroke="#5fa675" stroke-width="1.4"/>
          <text x="378" y="71" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#185227">my_project/</text>
          <rect x="378" y="82" width="220" height="24" rx="4" fill="#ffffff" stroke="#8ec49e"/><text x="390" y="98" font-family="JetBrains Mono, monospace" font-size="9" fill="#185227">Cargo.toml   (manifest / deps)</text>
          <rect x="378" y="112" width="220" height="24" rx="4" fill="#ffffff" stroke="#8ec49e"/><text x="390" y="128" font-family="JetBrains Mono, monospace" font-size="9" fill="#185227">Cargo.lock   (exact versions)</text>
          <rect x="378" y="142" width="220" height="28" rx="4" fill="#ffffff" stroke="#8ec49e"/><text x="390" y="160" font-family="JetBrains Mono, monospace" font-size="9" fill="#185227">src/main.rs  (or src/lib.rs)</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Command</th><th>What It Does</th><th>Java Analogy</th></tr>
        <tr><td><code>cargo new app</code></td><td>Creates binary project (<code>src/main.rs</code>)</td><td>New Maven/Gradle app</td></tr>
        <tr><td><code>cargo check</code></td><td>Fast type/borrow check, no binary emitted</td><td>Quick IDE compile check</td></tr>
        <tr><td><code>cargo run</code> / <code>build</code></td><td>Debug build (<code>opt-level=0</code>, overflow checks ON)</td><td>Running without flags</td></tr>
        <tr><td><code>cargo build --release</code></td><td>Optimized build (<code>opt-level=3</code>, 10x–50x faster!)</td><td>Production artifact</td></tr>
        <tr><td><code>cargo test</code></td><td>Runs unit, integration, and <code>///</code> doc tests</td><td><code>mvn test</code> / JUnit</td></tr>
        <tr><td><code>cargo clippy</code> / <code>fmt</code></td><td>Official lints &amp; standard formatting</td><td>SpotBugs + Prettier</td></tr>
      </table>

      <h4>Why Does <code>println!</code> Have an Exclamation Mark?</h4>
      <p>The <code>!</code> means it is a <strong>macro</strong>, not a normal function. Rust functions cannot accept variable numbers of arguments, so <code>println!</code> expands at compile time to validate your format string and generate type-safe printing code.</p>

      <h4>Rust Editions vs. Compiler Versions</h4>
      <p>Compiler versions (e.g., <code>rustc 1.100.0</code>) ship every 6 weeks and stay backwards compatible. <strong>Editions</strong> (<code>2015</code>, <code>2018</code>, <code>2021</code>, <code>2024</code>) ship roughly every 3 years to allow small opt-in syntax updates per crate. Different editions link together cleanly in the same binary!</p>

      <div class="callout-watchout"><strong>Common Trap (Benchmarking Debug Builds):</strong> Unoptimized <code>cargo run</code> keeps bounds checks and skips inlining, running 10x–50x slower than real Rust. Always measure with <code>cargo run --release</code>!</div>

      <h4>How to Verify It</h4>
      <pre><code>rustc --version &amp;&amp; cargo --version</code></pre>
    `,
    tip: "In Cargo workspaces (like comprehensive-rust/exercises/), pass --manifest-path exercises/Cargo.toml -p crate_name to test a single exercise from anywhere.",
    selfCheck: [
      { q: "Why does println! end with an exclamation mark (!) in Rust?", a: "It is a compile-time macro (Rust functions cannot accept varargs); it checks format placeholders statically and generates type-safe code." },
      { q: "When should you run cargo check instead of cargo build?", a: "Frequently while coding: cargo check verifies types and borrows without spending time emitting machine code." },
      { q: "What is the difference between Cargo.toml and Cargo.lock?", a: "Cargo.toml declares project metadata and dependency version ranges; Cargo.lock records the exact resolved versions for reproducible builds." }
    ]
  },
  {
    chapter: 1,
    level: "beginner",
    title: "1.2 Types, Variables &amp; Arithmetic",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> In Java, variables are mutable unless you write <code>final</code>. In Rust, variables are <strong>immutable by default</strong> unless you write <code>mut</code>! Rust also has zero undefined behavior on integer overflow: debug builds <strong>panic</strong>, release builds <strong>wrap</strong>.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>let</code> / <code>let mut</code></strong> (immutable default)</span>
        <span class="term-chip">&middot; <strong><code>i32</code> / <code>f64</code></strong> (numeric defaults)</span>
        <span class="term-chip">&middot; <strong><code>usize</code></strong> (mandatory index type)</span>
        <span class="term-chip">&middot; <strong><code>char</code></strong> (4 B Unicode) vs. <strong><code>u8</code></strong> (1 B byte)</span>
      </div>

      <h4>Bindings, Immutability &amp; Integer Overflow</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 220" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Diagram showing immutable let binding, mutable let mut binding, numeric widths, and u8 overflow panic in debug versus wrap in release">
          <rect x="8" y="8" width="624" height="204" rx="10" fill="#faf8f4" stroke="#d8d1c2" stroke-width="1.5"/>
          <text x="26" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#2c4980">CHAPTER 2: BINDINGS, SCALARS &amp; OVERFLOW</text>

          <rect x="26" y="48" width="188" height="76" rx="7" fill="#eef2fb" stroke="#7d97cc" stroke-width="1.4"/>
          <text x="38" y="69" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#1e3563">let x: i32 = 10;</text>
          <rect x="38" y="79" width="164" height="22" rx="4" fill="#ffffff" stroke="#a6b9df"/><text x="120" y="94" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#1e3563">immutable (default)</text>
          <text x="38" y="116" font-family="Noto Sans, sans-serif" font-size="9" fill="#8f2f1e">x = 20 -&gt; Compile Error</text>

          <rect x="226" y="48" width="188" height="76" rx="7" fill="#fbf4e9" stroke="#d99a56" stroke-width="1.4"/>
          <text x="238" y="69" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#85450b">let mut y = 10;</text>
          <rect x="238" y="79" width="164" height="22" rx="4" fill="#ffffff" stroke="#e0b583"/><text x="320" y="94" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#85450b">y: i32 = 10 -&gt; 20</text>
          <text x="238" y="116" font-family="Noto Sans, sans-serif" font-size="9" fill="#85450b">Same type only!</text>

          <rect x="426" y="48" width="188" height="76" rx="7" fill="#eaf5ed" stroke="#5fa675" stroke-width="1.4"/>
          <text x="438" y="69" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#185227">Scalar Sizes</text>
          <text x="438" y="88" font-family="JetBrains Mono, monospace" font-size="9" fill="#185227">bool = 1 B   u8 = 1 B</text>
          <text x="438" y="103" font-family="JetBrains Mono, monospace" font-size="9" fill="#185227">i32  = 4 B   f64 = 8 B</text>
          <text x="438" y="118" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#185227">char = 4 B (Unicode!)</text>

          <rect x="26" y="138" width="588" height="58" rx="7" fill="#f3f1ec" stroke="#b9b09f" stroke-width="1.3"/>
          <text x="42" y="158" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#524d44">250u8 + 10 (defined behavior, never C/C++ UB):</text>
          <rect x="42" y="166" width="166" height="22" rx="4" fill="#fdf2ef" stroke="#d4806e"/><text x="125" y="181" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#8f2f1e">Debug build: PANIC</text>
          <rect x="218" y="166" width="176" height="22" rx="4" fill="#fbf4e9" stroke="#d99a56"/><text x="306" y="181" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#85450b">Release build: wraps (4)</text>
          <rect x="404" y="166" width="194" height="22" rx="4" fill="#eaf5ed" stroke="#5fa675"/><text x="501" y="181" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#185227">Explicit: wrapping / checked / sat</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Method on <code>250u8</code></th><th>Result for <code>+ 10</code></th><th>When to Use</th></tr>
        <tr><td><code>wrapping_add(10)</code></td><td><code>4</code></td><td>Hashes, ring counters</td></tr>
        <tr><td><code>checked_add(10)</code></td><td><code>None</code> (<code>Option&lt;u8&gt;</code>)</td><td>Strict / financial math</td></tr>
        <tr><td><code>saturating_add(10)</code></td><td><code>255</code> (<code>u8::MAX</code>)</td><td>Pixels, audio, clamping</td></tr>
        <tr><td><code>overflowing_add(10)</code></td><td><code>(4, true)</code></td><td>Detecting carry bit</td></tr>
      </table>

      <h4>Printing Values: <code>{}</code> vs. <code>{:?}</code></h4>
      <p>Use <code>println!("{x}")</code> (<code>Display</code> trait) for numbers and strings, and <code>println!("{x:?}")</code> (<code>Debug</code> trait) for arrays, tuples, <code>Option</code>, and structs. Unannotated integer literals default to <code>i32</code>, floats default to <code>f64</code>, and you can use visual underscores like <code>98_222</code> or byte literals like <code>b'A'</code> (<code>u8</code>).</p>

      <div class="callout-watchout"><strong>Common Trap (No Implicit Coercion + Silent <code>as</code> Truncation):</strong> Rust rejects <code>1 + 2.0</code> and even <code>let b: i32 = 10i16;</code>. Yet explicit narrowing <code>300i32 as u8</code> silently truncates to <code>44</code>! Prefer <code>u8::try_from(big)</code> when truncation would be a bug.</div>

      <h4>How to Verify It</h4>
      <pre><code>rustc -o /tmp/m1_c2 - &lt;&lt;'EOF' &amp;&amp; /tmp/m1_c2 &amp;&amp; rm -f /tmp/m1_c2
fn main() {
    let x: u8 = 250;
    println!("wrap={} checked={:?} sat={}", x.wrapping_add(10), x.checked_add(10), x.saturating_add(10));
    println!("300 as u8 = {} | 7 / 2 = {}", 300i32 as u8, 7 / 2);
}
EOF
cd /Users/karthik/dev/rust_workspace/comprehensive-rust
cargo test --manifest-path exercises/Cargo.toml -p day1_fibonacci</code></pre>
    `,
    tip: "Rust deliberately omits ++ / -- (use += 1 / -= 1) and rejects truthy ints inside if conditions (strict bool only!).",
    selfCheck: [
      { q: "How does 250u8 + 10 behave in debug vs. release builds?", a: "Debug panics with 'attempt to add with overflow'; release wraps cleanly using two's complement to 4." },
      { q: "Why is Rust's char 4 bytes instead of 1 byte (C) or 2 bytes (Java)?", a: "Rust's char represents any full Unicode Scalar Value (UTF-32); an 8-bit byte is u8." },
      { q: "What does 300i32 as u8 evaluate to?", a: "44 (300 mod 256); narrowing as casts silently truncate without warning." }
    ]
  },
  {
    chapter: 1,
    level: "beginner",
    title: "1.3 Control Flow Basics &amp; Functions",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Rust is <strong>expression-oriented</strong>: blocks, <code>if</code>, <code>match</code>, and <code>loop</code> all return values! Omit the trailing semicolon to return the value; add a semicolon and the block evaluates to the <strong>0-byte unit type <code>()</code></strong>.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Shadowing</strong> (<code>let s = s.len();</code>, new type OK)</span>
        <span class="term-chip">&middot; <strong>Expression</strong> (no <code>;</code>) vs. <strong>Statement</strong> (with <code>;</code>)</span>
        <span class="term-chip">&middot; <strong>Exhaustive <code>match</code></strong></span>
        <span class="term-chip">&middot; <strong><code>'outer:</code></strong> loop label</span>
      </div>

      <h4>Trailing Semicolon Flips Return Value to Unit <code>()</code></h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 198" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Comparison showing block ending in a + b evaluating to 35 i32 versus a + b; evaluating to unit type (), plus if, match, and loop returning values">
          <rect x="8" y="8" width="624" height="182" rx="10" fill="#faf8f4" stroke="#d8d1c2" stroke-width="1.5"/>
          <text x="26" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#2c4980">CHAPTER 3: EXPRESSIONS VS. STATEMENTS</text>

          <rect x="26" y="50" width="286" height="72" rx="7" fill="#eaf5ed" stroke="#5fa675" stroke-width="1.4"/>
          <text x="42" y="72" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#185227">let r = { let a = 10; let b = 25; a + b };</text>
          <rect x="42" y="84" width="254" height="24" rx="4" fill="#ffffff" stroke="#8ec49e"/><text x="169" y="100" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#185227">No semicolon -&gt; r: i32 = 35</text>

          <rect x="328" y="50" width="286" height="72" rx="7" fill="#fdf2ef" stroke="#d4806e" stroke-width="1.4"/>
          <text x="344" y="72" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#8f2f1e">let r = { let a = 10; let b = 25; a + b; };</text>
          <rect x="344" y="84" width="254" height="24" rx="4" fill="#ffffff" stroke="#d99a8e"/><text x="471" y="100" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#8f2f1e">With semicolon -&gt; r: ()  (0 bytes!)</text>

          <rect x="26" y="136" width="188" height="38" rx="6" fill="#eef2fb" stroke="#7d97cc"/>
          <text x="120" y="159" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#1e3563">if c { 'A' } else { 'B' }</text>
          <rect x="226" y="136" width="188" height="38" rx="6" fill="#eef2fb" stroke="#7d97cc"/>
          <text x="320" y="159" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#1e3563">match n { 1 =&gt; &quot;a&quot;, _ =&gt; &quot;b&quot; }</text>
          <rect x="426" y="136" width="188" height="38" rx="6" fill="#eef2fb" stroke="#7d97cc"/>
          <text x="520" y="159" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#1e3563">loop { break c * 2; }</text>
        </svg>
      </div>

      <h4>Shadowing vs. <code>mut</code> + Expression Loops</h4>
      <pre><code>let spaces = "   ";              // &amp;str
let spaces = spaces.len();       // shadowed as usize (3)!

let mut c = 0;
let val = loop {
    c += 1;
    if c == 4 { break c * 3; }   // loop returns 12
};
let word = match val {
    12 =&gt; "twelve",
    _  =&gt; "other",               // '_' matches everything else
};
println!("{spaces} | {val} is {word}");</code></pre>

      <table class="guide-table">
        <tr><th>Common Macro</th><th>Purpose</th></tr>
        <tr><td><code>println!</code> / <code>eprintln!</code></td><td>Formatted print to stdout / stderr</td></tr>
        <tr><td><code>format!</code></td><td>Builds an owned heap <code>String</code></td></tr>
        <tr><td><code>dbg!(expr)</code></td><td>Prints file, line, expr &amp; value, returns value</td></tr>
        <tr><td><code>todo!</code> / <code>unreachable!</code></td><td>Placeholder / impossible-branch panic</td></tr>
        <tr><td><code>assert!</code> / <code>assert_eq!</code></td><td>Runtime test assertions</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Mismatched Branch Types):</strong> <code>if ok { 10 } else { "hi" }</code> fails to compile: every arm of <code>if</code> or <code>match</code> must evaluate to the exact same concrete type!</div>

      <h4>How to Verify It</h4>
      <pre><code>cd /Users/karthik/dev/rust_workspace/comprehensive-rust
cargo test --manifest-path exercises/Cargo.toml -p day1_collatz</code></pre>
    `,
    tip: "Loop labels ('outer: for ...) and lifetime names ('a) both start with a single quote, but they live in totally separate namespaces.",
    selfCheck: [
      { q: "What does let r = { let a = 10; let b = 25; a + b; }; assign to r?", a: "The 0-byte unit type (), because the trailing semicolon turns a + b into a statement." },
      { q: "How does shadowing differ from let mut?", a: "let mut changes the value while keeping the same type; shadowing creates a new binding that can change both type and mutability." },
      { q: "Why does Rust have no ternary operator cond ? a : b?", a: "Because if cond { a } else { b } is already an expression returning a value." }
    ]
  },
  {
    chapter: 1,
    level: "intermediate",
    title: "1.4 Tuples, Arrays &amp; Destructuring",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Unlike Java where <code>byte[]</code> is a pointer to a heap object with a header, a Rust array <code>[i8; 5]</code> sits <strong>directly inline on the stack (5 bytes total, zero indirection!)</strong>. Its length <code>N</code> is part of its compile-time type!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>[T; N]</code></strong> (fixed length <code>N</code>)</span>
        <span class="term-chip">&middot; <strong><code>[0u8; 1024]</code></strong> (repeat init)</span>
        <span class="term-chip">&middot; <strong><code>::&lt;T&gt;</code></strong> (turbofish: explicit type arg)</span>
        <span class="term-chip">&middot; <strong><code>Copy</code></strong> (duplicates bits on assign)</span>
      </div>

      <h4>Java Heap Array vs. Rust Stack-Inline Array</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 198" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Memory comparison between Java byte array using stack reference pointing to heap object header plus elements versus Rust [i8; 5] stored contiguously inline on the stack in 5 bytes">
          <rect x="8" y="8" width="624" height="182" rx="10" fill="#faf8f4" stroke="#d8d1c2" stroke-width="1.5"/>
          <text x="26" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#2c4980">CHAPTER 4: JAVA HEAP ARRAY VS. RUST STACK-INLINE [i8; 5]</text>

          <rect x="26" y="50" width="286" height="122" rx="7" fill="#fbf4e9" stroke="#d99a56" stroke-width="1.4"/>
          <text x="42" y="72" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#85450b">Java: byte[] a = {5,4,3,2,1};</text>
          <rect x="42" y="88" width="64" height="32" rx="4" fill="#ffffff" stroke="#e0b583"/><text x="74" y="108" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#85450b">ref ptr</text>
          <line x1="106" y1="104" x2="132" y2="104" stroke="#9a5514" stroke-width="2"/><polygon points="128,100 136,104 128,108" fill="#9a5514"/>
          <rect x="136" y="84" width="160" height="44" rx="5" fill="#ffffff" stroke="#e0b583"/>
          <text x="216" y="101" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#85450b">[header 12B | len 4B]</text>
          <text x="216" y="118" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#151412">[ 5 | 4 | 3 | 2 | 1 ]</text>
          <text x="42" y="152" font-family="Noto Sans, sans-serif" font-size="9.5" fill="#85450b">Heap alloc + pointer indirection</text>

          <rect x="328" y="50" width="286" height="122" rx="7" fill="#eaf5ed" stroke="#5fa675" stroke-width="1.4"/>
          <text x="344" y="72" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#185227">Rust: let a: [i8; 5] = [5,4,3,2,1];</text>
          <text x="344" y="92" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#185227">Directly in stack frame (no ptr!):</text>
          <rect x="344" y="100" width="50" height="30" rx="3" fill="#ffffff" stroke="#5fa675"/><text x="369" y="119" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#185227">5</text>
          <rect x="394" y="100" width="50" height="30" rx="3" fill="#ffffff" stroke="#5fa675"/><text x="419" y="119" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#185227">4</text>
          <rect x="444" y="100" width="50" height="30" rx="3" fill="#ffffff" stroke="#5fa675"/><text x="469" y="119" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#185227">3</text>
          <rect x="494" y="100" width="50" height="30" rx="3" fill="#ffffff" stroke="#5fa675"/><text x="519" y="119" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#185227">2</text>
          <rect x="544" y="100" width="50" height="30" rx="3" fill="#ffffff" stroke="#5fa675"/><text x="569" y="119" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#185227">1</text>
          <text x="344" y="152" font-family="Noto Sans, sans-serif" font-size="9.5" fill="#185227">Exactly 5 bytes total. Zero heap cost!</text>
        </svg>
      </div>

      <h4>Tuples, Destructuring &amp; Turbofish Syntax</h4>
      <pre><code>let triple: (i32, f64, &amp;str) = (500, 6.4, "rust");
let (first, _, last) = triple;             // ignore middle with '_'
let nums = [1, 2, 3, 4, 5];
let [head, rest @ ..] = nums;              // head=1, rest=[2,3,4,5]
println!("{first} {last} {head} {rest:?}");
println!("unit bytes = {}", std::mem::size_of::&lt;()&gt;());  // 0 bytes!</code></pre>

      <div class="callout-watchout"><strong>Common Trap (<code>Copy</code> Auto-Rule Difference):</strong> Assigning a <code>Copy</code> value duplicates its raw bits so the original variable stays usable (explored deeply in Module 03). Arrays and tuples auto-implement <code>Copy</code> when all elements are <code>Copy</code>, but custom <code>struct</code>s and <code>enum</code>s do <strong>not</strong> unless you write <code>#[derive(Copy, Clone)]</code>!</div>

      <h4>How to Verify It</h4>
      <pre><code>cd /Users/karthik/dev/rust_workspace/comprehensive-rust
cargo test --manifest-path exercises/Cargo.toml -p day1_nested_arrays</code></pre>
    `,
    tip: "Constant out-of-bounds indices like a[10] fail at compile time; dynamic indices are bounds-checked and panic safely instead of corrupting memory.",
    selfCheck: [
      { q: "Are [u8; 3] and [u8; 4] interchangeable types?", a: "No; the fixed length N is part of the array's compile-time type." },
      { q: "Why does let b = a; keep a valid for [1, 2, 3] but move a custom struct?", a: "Arrays and tuples auto-implement Copy when all elements are Copy; custom structs/enums must opt in with #[derive(Copy, Clone)]." },
      { q: "What is std::mem::size_of::<()>()?", a: "0 bytes (the unit type is a Zero-Sized Type, ZST)." }
    ]
  },
  {
    chapter: 1,
    level: "hard",
    title: "1.5 References, Slices &amp; Strings (<code>&amp;T</code>, <code>&amp;mut T</code>, <code>&amp;str</code>, <code>String</code>)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Rust enforces <strong>Aliasing XOR Mutability</strong>: unlimited shared readers (<code>&amp;T</code>) OR exactly one exclusive writer (<code>&amp;mut T</code>), never both! Slices (<code>&amp;[T]</code>) and <code>&amp;str</code> are <strong>16-byte fat pointers</strong> <code>(ptr, len)</code>; <code>String</code> is a <strong>24-byte stack header</strong> <code>(ptr, len, cap)</code> pointing to heap UTF-8.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>&amp;[T]</code> / <code>&amp;str</code></strong> (16 B fat ptr)</span>
        <span class="term-chip">&middot; <strong><code>String</code></strong> (24 B stack + heap)</span>
        <span class="term-chip">&middot; <strong><code>&quot;🦀&quot;.len() == 4</code></strong> (bytes, not chars!)</span>
        <span class="term-chip">&middot; <strong>No null / no dangling (<code>E0597</code>)</strong></span>
      </div>

      <h4>Aliasing XOR Mutability, Fat Pointers &amp; UTF-8 Strings</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 248" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Diagram showing unlimited shared &amp;T readers or one exclusive &amp;mut T writer, 16-byte &amp;str fat pointer vs 24-byte String heap buffer, and 4-byte crab emoji UTF-8 bytes">
          <rect x="8" y="8" width="624" height="232" rx="10" fill="#faf8f4" stroke="#d8d1c2" stroke-width="1.5"/>
          <text x="26" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#2c4980">CHAPTER 5: REFERENCES, SLICES &amp; UTF-8 STRINGS</text>

          <rect x="26" y="48" width="286" height="64" rx="7" fill="#eef2fb" stroke="#7d97cc" stroke-width="1.4"/>
          <text x="42" y="69" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#1e3563">Many Shared Readers: &amp;T</text>
          <text x="42" y="92" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#1e3563">r1 --&gt; [ 42 ] &lt;-- r2 &lt;-- r3  (safe!)</text>

          <rect x="328" y="48" width="286" height="64" rx="7" fill="#fbf4e9" stroke="#d99a56" stroke-width="1.4"/>
          <text x="344" y="69" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#85450b">One Exclusive Writer: &amp;mut T</text>
          <text x="344" y="92" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#85450b">r_mut --&gt; [ 99 ]  (no other refs!)</text>

          <rect x="26" y="124" width="286" height="62" rx="7" fill="#eef2fb" stroke="#7d97cc" stroke-width="1.3"/>
          <text x="42" y="145" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#1e3563">&amp;str / &amp;[T]  (16 B Fat Pointer)</text>
          <text x="42" y="167" font-family="JetBrains Mono, monospace" font-size="9" fill="#1e3563">[ ptr 8B | len 8B ] --&gt; borrowed slice</text>

          <rect x="328" y="124" width="286" height="62" rx="7" fill="#eaf5ed" stroke="#5fa675" stroke-width="1.3"/>
          <text x="344" y="145" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#185227">String  (24 B stack + owned heap)</text>
          <text x="344" y="167" font-family="JetBrains Mono, monospace" font-size="9" fill="#185227">[ ptr 8B | len 8B | cap 8B ] --&gt; heap</text>

          <rect x="26" y="196" width="588" height="32" rx="6" fill="#fdf2ef" stroke="#d4806e" stroke-width="1.3"/>
          <text x="42" y="216" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#8f2f1e">let crab = &quot;🦀&quot;;  [ F0 | 9F | A6 | 80 ] -&gt; len() = 4 bytes, chars().count() = 1   (&amp;crab[0..1] PANICS!)</text>
        </svg>
      </div>

      <h4>Why Mixing <code>&amp;</code> and <code>&amp;mut</code> Fails (Error <code>E0502</code>)</h4>
      <pre><code>let mut x = 10;
let r1 = &amp;x;        // shared reader starts
let r2 = &amp;mut x;    // ERROR E0502: cannot borrow x as mutable while r1 is still used!
println!("{r1} {r2}");</code></pre>

      <h4>Literal <code>&quot;hello&quot;</code> vs. Owned <code>String::from(&quot;hello&quot;)</code></h4>
      <p>Writing <code>let a = "hello";</code> produces a borrowed <code>&amp;'static str</code> baked right into the binary (zero heap cost, immutable). Writing <code>let mut b = String::from("hello");</code> copies those bytes onto the heap so you can grow it with <code>b.push_str("!")</code>. Also handy: raw strings <code>r#"He said "hi""#</code> and slice helpers like <code>.first()</code>, <code>.split_at(2)</code>, and <code>.chunks(2)</code>.</p>

      <div class="callout-watchout"><strong>Common Trap (UTF-8 Slicing Panic):</strong> Direct indexing <code>crab[0]</code> is a compile error; byte slicing <code>&amp;crab[0..1]</code> <em>compiles</em> and then <strong>panics at runtime</strong>! Use <code>.chars()</code> or <code>.get(0..1)</code> (returns <code>None</code> safely).</div>

      <h4>How to Verify It</h4>
      <pre><code>rustc -o /tmp/m1_c5 - &lt;&lt;'EOF' &amp;&amp; /tmp/m1_c5 &amp;&amp; rm -f /tmp/m1_c5
fn main() {
    let crab = "🦀";
    println!("bytes={} chars={} safe_get={:?}", crab.len(), crab.chars().count(), crab.get(0..1));
}
EOF
cd /Users/karthik/dev/rust_workspace/comprehensive-rust
cargo test --manifest-path exercises/Cargo.toml -p day1_geometry</code></pre>
    `,
    tip: "Take &str (not &String) in read-only parameters: Rust automatically converts &String into &str (deref coercion), accepting literals, slices, and owned Strings with zero allocation.",
    selfCheck: [
      { q: "State Rust's aliasing XOR mutability rule.", a: "Unlimited shared references (&T) OR exactly one exclusive reference (&mut T) at a time, never both simultaneously." },
      { q: "What does println!(\"{} {}\", \"🦀\".len(), \"🦀\".chars().count()); print?", a: "4 1 (4 UTF-8 bytes, 1 Unicode scalar value)." },
      { q: "What is the stack size of &[i32] vs. String on 64-bit?", a: "&[i32] is 16 bytes (ptr + len); String is 24 bytes (ptr + len + cap)." }
    ]
  },
  {
    chapter: 1,
    level: "hard",
    title: "1.6 User-Defined Types: Structs, Enums, <code>const</code> &amp; <code>static</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> This is Rust's data-modeling superpower! You build custom types from <strong>named structs</strong>, <strong>tuple structs (newtypes)</strong>, and <strong>algebraic enums</strong> (tagged unions whose variants hold any payload). Better yet, <strong>niche optimization</strong> packs <code>Option&lt;&amp;T&gt;</code> into <strong>8 bytes total</strong> (using <code>0x0</code> for <code>None</code>!).</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Named struct</strong> (<code>struct Person { name, age }</code>)</span>
        <span class="term-chip">&middot; <strong>Newtype</strong> (<code>struct Meters(f64);</code>)</span>
        <span class="term-chip">&middot; <strong>Enum</strong> (tagged union)</span>
        <span class="term-chip">&middot; <strong><code>Option&lt;&amp;i32&gt;</code></strong> (8 B niche!)</span>
        <span class="term-chip">&middot; <strong><code>const</code> vs. <code>static</code></strong></span>
      </div>

      <h4>Enum Layout, Null-Pointer Niche, Newtypes &amp; <code>const</code> vs. <code>static</code></h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 220" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Diagram showing enum discriminant tag plus largest payload, Option&lt;&amp;i32&gt; occupying only 8 bytes via null pointer niche, struct UserId(u64) taking 8 bytes versus Java 16+ byte heap wrapper, and const inlined versus static fixed address">
          <rect x="8" y="8" width="624" height="204" rx="10" fill="#faf8f4" stroke="#d8d1c2" stroke-width="1.5"/>
          <text x="26" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#2c4980">CHAPTER 6: USER-DEFINED TYPES &amp; ZERO-COST LAYOUT</text>

          <rect x="26" y="48" width="588" height="44" rx="6" fill="#eef2fb" stroke="#7d97cc" stroke-width="1.3"/>
          <rect x="38" y="57" width="128" height="26" rx="4" fill="#2c4980"/><text x="102" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#ffffff">Discriminant Tag</text>
          <rect x="172" y="57" width="430" height="26" rx="4" fill="#ffffff" stroke="#a6b9df"/><text x="387" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#1e3563">Payload sized for largest variant (e.g., String 24 B or Click { x, y } 16 B)</text>

          <rect x="26" y="102" width="286" height="54" rx="7" fill="#eaf5ed" stroke="#5fa675" stroke-width="1.4"/>
          <text x="42" y="122" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#185227">Option&lt;&amp;i32&gt; == 8 B (Niche Opt!)</text>
          <text x="42" y="142" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#185227">0x0000... -&gt; None   |   non-zero -&gt; Some</text>

          <rect x="328" y="102" width="286" height="54" rx="7" fill="#fbf4e9" stroke="#d99a56" stroke-width="1.4"/>
          <text x="344" y="122" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#85450b">Newtype: struct UserId(u64);</text>
          <text x="344" y="142" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#85450b">Rust: 8 B stack   |   Java: 16+ B heap</text>

          <rect x="26" y="166" width="286" height="34" rx="6" fill="#f3f1ec" stroke="#b9b09f"/>
          <text x="42" y="187" font-family="JetBrains Mono, monospace" font-size="9" fill="#524d44">const: inlined at use site (no address)</text>
          <rect x="328" y="166" width="286" height="34" rx="6" fill="#f3f1ec" stroke="#b9b09f"/>
          <text x="344" y="187" font-family="JetBrains Mono, monospace" font-size="9" fill="#524d44">static: fixed global memory address</text>
        </svg>
      </div>

      <h4>1. Named Structs, Field Init Shorthand &amp; Struct Update (<code>..base</code>)</h4>
      <pre><code>struct Person { name: String, age: u8 }

fn make_person(name: String, age: u8) -&gt; Person {
    Person { name, age }                // field init shorthand!
}
let peter = make_person(String::from("Peter"), 27);
let alice = Person {
    name: String::from("Alice"),
    ..peter                             // copies age (u8 is Copy); peter stays valid!
};</code></pre>

      <h4>2. Tuple Structs (Newtypes) vs. Type Aliases</h4>
      <pre><code>struct Meters(f64);                     // DISTINCT type (0 bytes overhead!)
struct Miles(f64);                      // Cannot pass Miles where Meters is expected!
type Kilometers = f64;                  // Synonym only (mixes freely with f64!)</code></pre>

      <h4>3. Algebraic Enums (Unit, Tuple &amp; Struct Variants) + <code>match</code></h4>
      <pre><code>#[derive(Debug, PartialEq, Eq)]
enum Event {
    Quit,                               // 1. Unit variant (no payload)
    Key(char),                          // 2. Tuple variant (unnamed payload)
    Click { x: i32, y: i32 },           // 3. Struct variant (named fields)
}
let ev = Event::Click { x: 4, y: 9 };
match ev {
    Event::Quit           =&gt; println!("bye"),
    Event::Key(c)         =&gt; println!("key {c}"),
    Event::Click { x, y } =&gt; println!("click ({x}, {y})"),
}</code></pre>

      <h4>4. <code>const</code>, <code>const fn</code> &amp; <code>static</code></h4>
      <pre><code>const MAX_USERS: usize = 10_000;
const fn buf_size() -&gt; usize { MAX_USERS * 64 }   // evaluated at compile time!
const BUFFER_SIZE: usize = buf_size();
static SERVER_NAME: &amp;str = "AuthService-v1";      // fixed address for full run</code></pre>

      <div class="callout-watchout"><strong>Common Trap (Partial Move With <code>..base</code>):</strong> Struct update syntax copies <code>Copy</code> fields, but <strong>moves</strong> (transfers ownership of) any non-<code>Copy</code> field like <code>String</code> you didn't overwrite, making that field on <code>base</code> unusable afterward!</div>

      <h4>How to Verify It</h4>
      <pre><code>cd /Users/karthik/dev/rust_workspace/comprehensive-rust
cargo test --manifest-path exercises/Cargo.toml -p day1_elevator</code></pre>
    `,
    tip: "Add #[derive(Debug, PartialEq, Eq)] on structs and enums right away so {:?} printing and assert_eq! tests work out of the box.",
    selfCheck: [
      { q: "What are the three kinds of variants a Rust enum can hold?", a: "Unit variants (no payload, Quit), tuple variants (unnamed fields, Key(char)), and struct variants (named fields, Click { x, y })." },
      { q: "Why is std::mem::size_of::<Option<&i32>>() only 8 bytes?", a: "Safe references can never be null (0), so rustc packs None into the 0x0 niche bit pattern with zero extra bytes." },
      { q: "How does struct Meters(f64); differ from type Meters = f64;?", a: "The tuple struct newtype prevents mixing incompatible units at compile time with 0 B overhead; type creates only a synonym." }
    ]
  },
  {
    chapter: 1,
    level: "intermediate",
    title: "1.7 Java &rarr; Rust Mental Model Comparison",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Rust syntax looks familiar to Java engineers, yet its mental model is inverted in almost every place: <strong>immutable by default</strong>, <strong>stack-first ownership</strong> instead of GC, <strong>data separate from behavior</strong> (<code>struct</code> + <code>impl</code> + <code>trait</code>), and <strong>errors as values</strong> (<code>Result&lt;T, E&gt;</code>)!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms previewed (covered deeply in Mod. 02–05):</span>
        <span class="term-chip"><strong><code>trait</code></strong> (interface)</span>
        <span class="term-chip">&middot; <strong><code>Result&lt;T, E&gt;</code></strong> (no exceptions!)</span>
        <span class="term-chip">&middot; <strong><code>Send</code> / <code>Sync</code></strong> (compile-time thread safety)</span>
        <span class="term-chip">&middot; <strong><code>PhantomData</code></strong> (typestate)</span>
      </div>

      <h4>Java vs. Rust Architecture Shift</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 206" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Side-by-side comparison of Java (mutable default, GC, classes/inheritance, exceptions, runtime synchronized) versus Rust (immutable default, ownership, struct+impl+trait, Result, compile-time Send/Sync)">
          <rect x="8" y="8" width="624" height="190" rx="10" fill="#faf8f4" stroke="#d8d1c2" stroke-width="1.5"/>
          <text x="26" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#2c4980">CHAPTER 7: JAVA -&gt; RUST MENTAL MODEL SHIFT</text>

          <rect x="26" y="48" width="286" height="136" rx="7" fill="#fbf4e9" stroke="#d99a56" stroke-width="1.4"/>
          <text x="169" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="#85450b">Java (Runtime + GC)</text>
          <text x="42" y="94" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#524d44">- Mutable default (final to lock)</text>
          <text x="42" y="114" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#524d44">- Heap objects + GC pauses</text>
          <text x="42" y="134" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#524d44">- Class bundles data + inheritance</text>
          <text x="42" y="154" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#524d44">- Exceptions unwind stack</text>
          <text x="42" y="174" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#524d44">- synchronized (runtime races ok)</text>

          <rect x="328" y="48" width="286" height="136" rx="7" fill="#eaf5ed" stroke="#5fa675" stroke-width="1.4"/>
          <text x="471" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="#185227">Rust (Compile-Time Safety)</text>
          <text x="344" y="94" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#185227">- Immutable default (mut to unlock)</text>
          <text x="344" y="114" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#185227">- Stack-first + deterministic Drop</text>
          <text x="344" y="134" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#185227">- struct + impl + trait composition</text>
          <text x="344" y="154" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#185227">- Result&lt;T, E&gt; + ? operator</text>
          <text x="344" y="174" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#185227">- Send + Sync (0 data races!)</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Java</th><th>Rust</th><th>Key Difference</th></tr>
        <tr><td><code>final int x = 10;</code></td><td><code>let x = 10;</code></td><td>Immutability is default</td></tr>
        <tr><td><code>interface Foo</code></td><td><code>trait Foo</code></td><td>Static dispatch by default, no vtable</td></tr>
        <tr><td><code>throw new Exception()</code></td><td><code>Err(e)</code> / <code>Result&lt;T, E&gt;</code></td><td>Exhaustive handling; cannot ignore</td></tr>
        <tr><td><code>Optional&lt;T&gt;</code></td><td><code>Option&lt;T&gt;</code></td><td>Replaces <code>null</code> completely</td></tr>
        <tr><td><code>Stream&lt;T&gt;</code></td><td><code>Iterator&lt;T&gt;</code></td><td>Zero-cost lazy fusion</td></tr>
        <tr><td><code>synchronized(lock)</code></td><td><code>Arc&lt;Mutex&lt;T&gt;&gt;</code></td><td>RAII guard auto-unlocks; <code>Send</code>/<code>Sync</code></td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Searching for <code>extends</code> or Sharing <code>Rc&lt;T&gt;</code> Across Threads):</strong> Rust skips class inheritance in favor of traits + composition, and rejects sharing non-thread-safe <code>Rc&lt;T&gt;</code> / <code>RefCell&lt;T&gt;</code> across threads at compile time! Use <code>Arc&lt;Mutex&lt;T&gt;&gt;</code> for shared mutable state across threads.</div>

      <h4>How to Verify It</h4>
      <pre><code># Preview: thread-safe Send/Sync types compile, Rc does not!
# We dive deep into traits in Mod. 02, Result in Mod. 04, and Arc/Mutex in Mod. 05.</code></pre>
    `,
    tip: "In Rust, Java's wrapper class UserId { long id; } (16+ B on heap) collapses into struct UserId(u64); (8 B on stack, zero allocation).",
    selfCheck: [
      { q: "What replaces Java's checked/unchecked exceptions in idiomatic Rust?", a: "The Result<T, E> enum paired with match or the ? propagation operator (errors as values)." },
      { q: "Which pair of marker traits enforces thread safety at compile time in Rust?", a: "Send (safe to move ownership across threads) and Sync (safe to share &T across threads)." },
      { q: "Why should you not look for extends when modeling polymorphism in Rust?", a: "Rust separates data (struct/enum) from behavior (impl) and uses traits + composition instead of class inheritance." }
    ]
  },
  {
    chapter: 1,
    level: "intermediate",
    title: "1.8 Debugging Rust for Java Developers: Top 6 Compiler Errors",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Every Rust learner hits the exact same 6 compiler errors in Week 1. Rust's compiler messages are unusually friendly: read them top-to-bottom and ask three questions: <strong>Who owns it? Is it borrowed (<code>&amp;</code> or <code>&amp;mut</code>)? Where does the borrow end?</strong></div>

      <div class="terms-strip">
        <span class="terms-strip-label">Debugging toolkit:</span>
        <span class="term-chip"><strong><code>cargo check</code></strong> (fast feedback)</span>
        <span class="term-chip">&middot; <strong><code>cargo clippy</code></strong> (idiomatic fixes)</span>
        <span class="term-chip">&middot; <strong><code>RUST_BACKTRACE=1</code></strong> (full panic stack)</span>
        <span class="term-chip">&middot; <strong><code>cargo expand</code></strong> (macro expansion)</span>
      </div>

      <h4>3-Step Borrow-Checker Debugging Loop</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 164" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="4-step debugging flow for Rust compiler errors: read message carefully, ask who owns the value, check &amp; or &amp;mut borrows, then fix with mut, scopes, &amp;ref, or clone()">
          <rect x="8" y="8" width="624" height="148" rx="10" fill="#faf8f4" stroke="#d8d1c2" stroke-width="1.5"/>
          <text x="26" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#2c4980">CHAPTER 8: DEBUG COMPILER ERRORS WITHOUT FIGHTING RUSTC</text>

          <rect x="26" y="54" width="132" height="74" rx="7" fill="#eef2fb" stroke="#7d97cc" stroke-width="1.4"/>
          <text x="92" y="76" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#1e3563">1. Read Message</text>
          <text x="92" y="96" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="9" fill="#1e3563">Note error code</text>
          <text x="92" y="111" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#2c4980">rustc --explain</text>

          <line x1="158" y1="91" x2="174" y2="91" stroke="#5d584f" stroke-width="1.8"/><polygon points="170,87 178,91 170,95" fill="#5d584f"/>

          <rect x="178" y="54" width="132" height="74" rx="7" fill="#fbf4e9" stroke="#d99a56" stroke-width="1.4"/>
          <text x="244" y="76" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#85450b">2. Who Owns It?</text>
          <text x="244" y="96" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="9" fill="#85450b">Was it moved?</text>
          <text x="244" y="111" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#85450b">Use &amp;val or .clone()</text>

          <line x1="310" y1="91" x2="326" y2="91" stroke="#5d584f" stroke-width="1.8"/><polygon points="322,87 330,91 322,95" fill="#5d584f"/>

          <rect x="330" y="54" width="132" height="74" rx="7" fill="#fbf4e9" stroke="#d99a56" stroke-width="1.4"/>
          <text x="396" y="76" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#85450b">3. Active Borrows?</text>
          <text x="396" y="96" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="9" fill="#85450b">Overlap &amp; / &amp;mut?</text>
          <text x="396" y="111" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#85450b">Shrink with { ... }</text>

          <line x1="462" y1="91" x2="478" y2="91" stroke="#5d584f" stroke-width="1.8"/><polygon points="474,87 482,91 474,95" fill="#5d584f"/>

          <rect x="482" y="54" width="132" height="74" rx="7" fill="#eaf5ed" stroke="#5fa675" stroke-width="1.4"/>
          <text x="548" y="76" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#185227">4. Clean Fix</text>
          <text x="548" y="96" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="9" fill="#185227">mut / turbofish</text>
          <text x="548" y="111" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#185227">::&lt;Vec&lt;_&gt;&gt; / &amp;[T]</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Compiler Error</th><th>Usual Fix</th></tr>
        <tr><td><code>cannot assign twice to immutable variable</code></td><td>Add <code>mut</code> or use shadowing</td></tr>
        <tr><td><code>borrow of moved value</code></td><td>Pass <code>&amp;value</code> (borrow) or call <code>.clone()</code></td></tr>
        <tr><td><code>cannot borrow as mutable more than once</code></td><td>Wrap first borrow in <code>{ ... }</code> scope or use <code>for x in &amp;mut v</code></td></tr>
        <tr><td><code>missing lifetime specifier</code></td><td>Tie returned ref to input ref (e.g. <code>fn f&lt;'a&gt;(x: &amp;'a str) -&gt; &amp;'a str</code>)</td></tr>
        <tr><td><code>mismatched types</code></td><td>Cast explicitly (<code>as</code> or <code>try_from</code>)</td></tr>
        <tr><td><code>type annotations needed</code></td><td>Add binding type or turbofish (<code>"42".parse::&lt;i32&gt;()</code>)</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (<code>let v = Vec::new(); v.push(1);</code>):</strong> The error is usually <strong>missing <code>mut</code></strong>, not type inference! Once you write <code>let mut v = Vec::new(); v.push(1);</code>, Rust automatically infers <code>Vec&lt;i32&gt;</code>. You only need <code>Vec::&lt;i32&gt;::new()</code> when nothing constrains the element type.</div>

      <h4>How to Verify It</h4>
      <pre><code>rustc --explain E0502
RUST_BACKTRACE=1 cargo run --manifest-path /Users/karthik/dev/rust_workspace/comprehensive-rust/exercises/Cargo.toml -p day1_collatz 2&gt;/dev/null || true</code></pre>
    `,
    tip: "When converting a Java getter like getHobbies(), returning &[String] (lifetime elided from &self) is cleaner and more flexible than &Vec<String>; returning a local String's &str fails to compile!",
    selfCheck: [
      { q: "Why does let v = Vec::new(); v.push(1); fail to compile?", a: "v is missing mut; once written as let mut v = Vec::new(); v.push(1); Rust infers Vec<i32> automatically." },
      { q: "How do you get a detailed explanation and mini-example for any Rust error code like E0502?", a: "Run rustc --explain E0502." },
      { q: "How do you print a full stack trace when a Rust program panics at runtime?", a: "Run it with the environment variable RUST_BACKTRACE=1." }
    ]
  }
];
