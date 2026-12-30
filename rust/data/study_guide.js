window.QUIZ_STUDY_GUIDE = [
  {
    chapter: 1,
    level: "beginner",
    title: "1.1 Immutability, Shadowing, Scalars &amp; Integer Overflow",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> In Java, variables are mutable unless you write <code>final</code>. In Rust, variables are <strong>immutable by default</strong> unless you write <code>mut</code>! Rust also guarantees defined overflow behavior (debug <strong>panics</strong>, release <strong>wraps</strong>, zero UB) and treats <code>char</code> as a <strong>4-byte Unicode scalar</strong>.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>let</code> vs. <code>let mut</code></strong> (immutable default)</span>
        <span class="term-chip">&middot; <strong>Shadowing</strong> (new binding, can change type!)</span>
        <span class="term-chip">&middot; <strong><code>usize</code></strong> (mandatory index type)</span>
        <span class="term-chip">&middot; <strong><code>char</code></strong> (4 B) vs. <strong><code>u8</code></strong> (1 B)</span>
      </div>

      <h4><code>let</code> vs. <code>mut</code> vs. Shadowing &amp; Overflow Semantics</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 230" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Diagram comparing let immutable binding, let mut in-place mutation, shadowing to a new type, and u8 integer overflow panic in debug versus wrap in release">
          <rect x="8" y="8" width="624" height="214" rx="10" fill="#faf8f4" stroke="#d8d1c2" stroke-width="1.5"/>
          <text x="26" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#2c4980">BINDINGS &amp; INTEGER OVERFLOW (JAVA -&gt; RUST)</text>

          <rect x="26" y="48" width="184" height="82" rx="7" fill="#eef2fb" stroke="#7d97cc" stroke-width="1.4"/>
          <text x="38" y="69" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#1e3563">let x = 10;</text>
          <rect x="38" y="79" width="160" height="22" rx="4" fill="#ffffff" stroke="#a6b9df"/><text x="118" y="94" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#1e3563">x: i32 = 10 (locked)</text>
          <text x="38" y="118" font-family="Noto Sans, sans-serif" font-size="9.5" fill="#8f2f1e">x = 20 -&gt; Compile Error!</text>

          <rect x="228" y="48" width="184" height="82" rx="7" fill="#fbf4e9" stroke="#d99a56" stroke-width="1.4"/>
          <text x="240" y="69" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#85450b">let mut y = 10;</text>
          <rect x="240" y="79" width="160" height="22" rx="4" fill="#ffffff" stroke="#e0b583"/><text x="320" y="94" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#85450b">y: i32 = 10 -&gt; 20</text>
          <text x="240" y="118" font-family="Noto Sans, sans-serif" font-size="9.5" fill="#85450b">Same type only (no str!)</text>

          <rect x="430" y="48" width="184" height="82" rx="7" fill="#eaf5ed" stroke="#5fa675" stroke-width="1.4"/>
          <text x="442" y="69" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#185227">let s = &quot;   &quot;; let s = s.len();</text>
          <rect x="442" y="79" width="160" height="22" rx="4" fill="#ffffff" stroke="#8ec49e"/><text x="522" y="94" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#185227">s: &amp;str  --&gt;  s: usize (3)</text>
          <text x="442" y="118" font-family="Noto Sans, sans-serif" font-size="9.5" fill="#185227">New binding, new type OK!</text>

          <rect x="26" y="144" width="588" height="62" rx="7" fill="#f3f1ec" stroke="#b9b09f" stroke-width="1.3"/>
          <text x="42" y="165" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#524d44">250u8 + 10 (defined behavior, NEVER C/C++ UB):</text>
          <rect x="42" y="175" width="166" height="22" rx="4" fill="#fdf2ef" stroke="#d4806e"/><text x="125" y="190" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#8f2f1e">Debug build: PANIC</text>
          <rect x="218" y="175" width="176" height="22" rx="4" fill="#fbf4e9" stroke="#d99a56"/><text x="306" y="190" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#85450b">Release build: wraps (4)</text>
          <rect x="404" y="175" width="194" height="22" rx="4" fill="#eaf5ed" stroke="#5fa675"/><text x="501" y="190" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#185227">Explicit: wrapping / checked / sat</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Method on <code>250u8</code></th><th>Result for <code>+ 10</code></th><th>Use Case</th></tr>
        <tr><td><code>wrapping_add(10)</code></td><td><code>4</code></td><td>Hashes, ring counters</td></tr>
        <tr><td><code>checked_add(10)</code></td><td><code>None</code> (<code>Option&lt;u8&gt;</code>)</td><td>Financial / strict checks</td></tr>
        <tr><td><code>saturating_add(10)</code></td><td><code>255</code> (<code>u8::MAX</code>)</td><td>Pixels, audio, clamping</td></tr>
        <tr><td><code>overflowing_add(10)</code></td><td><code>(4, true)</code></td><td>Carry-flag math</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Narrowing <code>as</code> Casts):</strong> Rust forbids implicit widening (<code>i16</code> -&gt; <code>i32</code>), yet <code>300i32 as u8</code> silently truncates to <code>44</code> without warning! Prefer <code>u8::try_from(big)</code> when you want overflow caught.</div>

      <h4>How to Verify It</h4>
      <pre><code>rustc -e /dev/null --version 2&gt;/dev/null || rustc --version
# Try: let x: u8 = 250; println!("{} {:?} {}", x.wrapping_add(10), x.checked_add(10), x.saturating_add(10));</code></pre>
    `,
    tip: "Rust also drops ++ / -- (use += 1 / -= 1) and rejects truthy ints inside if conditions (strict bool only!).",
    selfCheck: [
      { q: "How does shadowing differ from let mut?", a: "let mut mutates the same binding and cannot change its type; shadowing creates a brand-new binding with the same name and can change both type and mutability." },
      { q: "How does 250u8 + 10 behave in a debug build vs. a release build?", a: "Debug panics with 'attempt to add with overflow'; release wraps silently using two's complement to 4." },
      { q: "Why is Rust's char 4 bytes instead of 1 byte (C) or 2 bytes (Java)?", a: "Rust's char stores any full Unicode Scalar Value (UTF-32 code point); raw 8-bit bytes are u8." }
    ]
  },
  {
    chapter: 1,
    level: "beginner",
    title: "1.2 Expression-Oriented Control Flow (<code>if</code>, <code>match</code>, <code>loop</code> &amp; <code>()</code>)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Almost everything in Rust evaluates to a value! Omit the trailing semicolon on the last line of a block to return it; add a semicolon and the block evaluates to the <strong>0-byte unit type <code>()</code></strong> instead!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Expression</strong> (no trailing <code>;</code>, yields value)</span>
        <span class="term-chip">&middot; <strong>Statement</strong> (ends with <code>;</code>, yields <code>()</code>)</span>
        <span class="term-chip">&middot; <strong><code>match</code></strong> (must be exhaustive!)</span>
      </div>

      <h4>Trailing Semicolon Flips Value to Unit <code>()</code></h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 198" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Comparison showing block ending in a + b evaluating to 35 i32 versus a + b; evaluating to unit type (), plus if, match, and loop returning values">
          <rect x="8" y="8" width="624" height="182" rx="10" fill="#faf8f4" stroke="#d8d1c2" stroke-width="1.5"/>
          <text x="26" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#2c4980">EXPRESSIONS VS. STATEMENTS (ONE SEMICOLON CHANGES EVERYTHING)</text>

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

      <table class="guide-table">
        <tr><th>Construct</th><th>Key Rule</th></tr>
        <tr><td><code>if cond { a } else { b }</code></td><td>Replaces ternary <code>cond ? a : b</code>; all branches must share one type</td></tr>
        <tr><td><code>match x { ... }</code></td><td>Exhaustive at compile time; missing case fails build</td></tr>
        <tr><td><code>loop { break val; }</code></td><td>Returns <code>val</code> directly from an infinite loop</td></tr>
        <tr><td><code>'outer: for ... { break 'outer; }</code></td><td>Loop label (separate namespace from <code>'a</code> lifetimes!)</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Mismatched Branch Types):</strong> <code>let v = if ok { 10 } else { &quot;hi&quot; };</code> refuses to compile because every arm of an <code>if</code> or <code>match</code> expression must return the exact same concrete type!</div>

      <h4>How to Verify It</h4>
      <pre><code>cd /Users/karthik/dev/rust_workspace/comprehensive-rust
cargo test --manifest-path exercises/Cargo.toml -p day1_collatz</code></pre>
    `,
    tip: "Functions also omit return on the final expression: a * b returns cleanly, while a * b; returns () and triggers a clear type mismatch error.",
    selfCheck: [
      { q: "What does let r = { let a = 10; let b = 25; a + b; }; assign to r?", a: "The unit type () (a zero-sized value), because the trailing semicolon turns a + b into a statement." },
      { q: "Why does Rust not have Java's ternary operator cond ? a : b?", a: "Because if cond { a } else { b } is already an expression that evaluates to a value." },
      { q: "How do you exit an outer nested loop from inside an inner loop?", a: "Attach a loop label like 'outer: for ... and execute break 'outer;." }
    ]
  },
  {
    chapter: 1,
    level: "intermediate",
    title: "1.3 Stack-Inline Arrays, Tuples, Destructuring &amp; <code>Copy</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Unlike Java where <code>int[]</code> is a pointer to a heap object with a header, a Rust array <code>[i8; 5]</code> lives <strong>directly inline on the stack (5 bytes total, zero indirection!)</strong>. Its length <code>N</code> is part of its type!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>[T; N]</code></strong> (fixed length <code>N</code> in type)</span>
        <span class="term-chip">&middot; <strong><code>[0u8; 1024]</code></strong> (repeat init)</span>
        <span class="term-chip">&middot; <strong><code>::{T}</code></strong> (turbofish syntax)</span>
        <span class="term-chip">&middot; <strong><code>Copy</code></strong> (automatic on arrays/tuples of <code>Copy</code>, manual on structs!)</span>
      </div>

      <h4>Java Heap Array vs. Rust Stack-Inline Array</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 198" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Memory comparison between Java int array using stack reference pointing to heap object header plus elements versus Rust [i8; 5] stored contiguously inline on the stack in 5 bytes">
          <rect x="8" y="8" width="624" height="182" rx="10" fill="#faf8f4" stroke="#d8d1c2" stroke-width="1.5"/>
          <text x="26" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#2c4980">MEMORY LAYOUT: JAVA HEAP ARRAY VS. RUST STACK-INLINE [i8; 5]</text>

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

      <div class="callout-watchout"><strong>Common Trap (<code>Copy</code> Auto-Rule Difference):</strong> Arrays and tuples automatically implement <code>Copy</code> if all elements are <code>Copy</code> (so <code>let b = a;</code> leaves <code>a</code> valid!). Custom <code>struct</code>s and <code>enum</code>s do <strong>not</strong> implement <code>Copy</code> automatically unless you write <code>#[derive(Copy, Clone)]</code>!</div>

      <h4>How to Verify It</h4>
      <pre><code>cd /Users/karthik/dev/rust_workspace/comprehensive-rust
cargo test --manifest-path exercises/Cargo.toml -p day1_nested_arrays</code></pre>
    `,
    tip: "Use {:?} (Debug) instead of {} (Display) to print arrays and tuples, and use rest patterns like let [head, .., tail] = nums; for clean destructuring.",
    selfCheck: [
      { q: "Are [u8; 3] and [u8; 4] interchangeable types in Rust?", a: "No; the fixed length N is part of the array's compile-time type." },
      { q: "Why does let a = [1, 2, 3]; let b = a; keep a valid while a custom struct moves?", a: "Arrays and tuples auto-implement Copy when all elements are Copy; user-defined structs/enums must opt in explicitly via #[derive(Copy, Clone)]." },
      { q: "What is std::mem::size_of::<()>()?", a: "0 bytes (the unit type is a Zero-Sized Type, ZST)." }
    ]
  },
  {
    chapter: 1,
    level: "hard",
    title: "1.4 Aliasing XOR Mutability &amp; Fat-Pointer Slices (<code>&amp;[T]</code>)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Rust's golden borrow rule prevents data races and iterator invalidation at compile time: at any moment, you may hold <strong>many shared readers (<code>&amp;T</code>) OR exactly ONE exclusive writer (<code>&amp;mut T</code>), never both!</strong> Slices (<code>&amp;[T]</code>) are <strong>16-byte fat pointers</strong>: <code>(ptr, len)</code>.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>&amp;T</code></strong> (shared, 8 B thin ptr)</span>
        <span class="term-chip">&middot; <strong><code>&amp;mut T</code></strong> (exclusive read/write)</span>
        <span class="term-chip">&middot; <strong><code>&amp;[T]</code></strong> (16 B fat ptr: <code>ptr + len</code>)</span>
        <span class="term-chip">&middot; <strong>No null / no dangling</strong></span>
      </div>

      <h4>Shared vs. Exclusive References &amp; 16-Byte Fat Pointer</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 220" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Diagram showing unlimited shared &amp;T references OR one exclusive &amp;mut T reference, plus a 16-byte slice fat pointer [ptr, len] borrowing elements [30, 40] from an array">
          <rect x="8" y="8" width="624" height="204" rx="10" fill="#faf8f4" stroke="#d8d1c2" stroke-width="1.5"/>
          <text x="26" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#2c4980">ALIASING XOR MUTABILITY  +  16-BYTE SLICE FAT POINTER</text>

          <rect x="26" y="48" width="286" height="72" rx="7" fill="#eef2fb" stroke="#7d97cc" stroke-width="1.4"/>
          <text x="42" y="69" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#1e3563">Many Shared Readers: &amp;T</text>
          <text x="42" y="89" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#1e3563">r1 --&gt; [ 42 ] &lt;-- r2 &lt;-- r3</text>
          <text x="42" y="108" font-family="Noto Sans, sans-serif" font-size="9" fill="#1e3563">Aliased reads = safe &amp; race-free</text>

          <rect x="328" y="48" width="286" height="72" rx="7" fill="#fbf4e9" stroke="#d99a56" stroke-width="1.4"/>
          <text x="344" y="69" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#85450b">One Exclusive Writer: &amp;mut T</text>
          <text x="344" y="89" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#85450b">r_mut --&gt; [ 99 ]  (no other refs!)</text>
          <text x="344" y="108" font-family="Noto Sans, sans-serif" font-size="9" fill="#85450b">Mixing &amp;T + &amp;mut T = Compile Error</text>

          <rect x="26" y="134" width="588" height="64" rx="7" fill="#eaf5ed" stroke="#5fa675" stroke-width="1.4"/>
          <text x="42" y="155" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#185227">Slice Fat Pointer: let s: &amp;[i32] = &amp;a[2..4];   (16 bytes on 64-bit)</text>
          <rect x="42" y="164" width="144" height="24" rx="4" fill="#ffffff" stroke="#5fa675"/><text x="114" y="180" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#185227">ptr (8B) | len: 2 (8B)</text>
          <line x1="186" y1="176" x2="296" y2="176" stroke="#1f6b33" stroke-width="2"/><polygon points="292,172 300,176 292,180" fill="#1f6b33"/>
          <text x="304" y="180" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#524d44">[10 | 20 |</text>
          <rect x="372" y="164" width="76" height="24" rx="4" fill="#ffffff" stroke="#1f6b33" stroke-width="1.6"/>
          <text x="410" y="180" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#185227">30 | 40</text>
          <text x="454" y="180" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#524d44">| 50 | 60 ]</text>
        </svg>
      </div>

      <div class="callout-watchout"><strong>Common Trap (Taking <code>&amp;[T; N]</code> Instead of <code>&amp;[T]</code>):</strong> Accept slice parameters (<code>&amp;[T]</code>) whenever length isn't a strict invariant: callers can pass arrays of any size, slices, or <code>Vec&lt;T&gt;</code> seamlessly!</div>

      <h4>How to Verify It</h4>
      <pre><code>cd /Users/karthik/dev/rust_workspace/comprehensive-rust
cargo test --manifest-path exercises/Cargo.toml -p day1_geometry</code></pre>
    `,
    tip: "Safe Rust references can never be null (use Option<&T>) and never dangle (rustc rejects returning &x to a local stack variable with error E0597).",
    selfCheck: [
      { q: "State Rust's aliasing XOR mutability rule.", a: "You may have unlimited shared references (&T) OR exactly one exclusive reference (&mut T) at a time, never both simultaneously." },
      { q: "What is std::mem::size_of::<&[i32]>() on a 64-bit machine?", a: "16 bytes: an 8-byte data pointer plus an 8-byte usize element length (fat pointer)." },
      { q: "Why prefer &mut [T] / &[T] over &[T; N] in function parameters?", a: "Slices accept arrays of any length, sub-slices, and Vecs without tying the API to one compile-time N." }
    ]
  },
  {
    chapter: 1,
    level: "intermediate",
    title: "1.5 Rust Strings: <code>&amp;str</code> vs. <code>String</code> &amp; UTF-8 Indexing Rules",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> <code>&amp;str</code> is a borrowed <strong>16-byte fat pointer</strong> (<code>ptr, len</code>) viewing UTF-8 bytes; <code>String</code> is an owned <strong>24-byte stack header</strong> (<code>ptr, len, cap</code>) pointing to a growable heap buffer. <strong><code>s.len()</code> counts bytes, never characters!</strong></div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>&amp;'static str</code></strong> (literal in binary ROM)</span>
        <span class="term-chip">&middot; <strong><code>String</code></strong> (owned, growable heap buffer)</span>
        <span class="term-chip">&middot; <strong><code>&quot;🦀&quot;.len() == 4</code></strong> (4 UTF-8 bytes, 1 <code>char</code>!)</span>
      </div>

      <h4><code>&amp;str</code> (16 B) vs. <code>String</code> (24 B) &amp; Why <code>crab[0]</code> Won't Compile</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 212" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Memory layout comparing 16-byte &amp;str fat pointer, 24-byte String stack struct pointing to heap UTF-8 bytes, and 4-byte crab emoji showing s.len() = 4 vs chars().count() = 1">
          <rect x="8" y="8" width="624" height="196" rx="10" fill="#faf8f4" stroke="#d8d1c2" stroke-width="1.5"/>
          <text x="26" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#2c4980">&amp;str  VS.  String  +  UTF-8 BYTE BOUNDARIES</text>

          <rect x="26" y="50" width="286" height="82" rx="7" fill="#eef2fb" stroke="#7d97cc" stroke-width="1.4"/>
          <text x="42" y="71" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#1e3563">&amp;str (16 B Fat Pointer, read-only)</text>
          <rect x="42" y="82" width="124" height="24" rx="4" fill="#ffffff" stroke="#a6b9df"/><text x="104" y="98" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#1e3563">ptr (8B) | len (8B)</text>
          <line x1="166" y1="94" x2="190" y2="94" stroke="#2c4980" stroke-width="1.8"/><polygon points="186,90 194,94 186,98" fill="#2c4980"/>
          <rect x="194" y="82" width="104" height="24" rx="4" fill="#ffffff" stroke="#a6b9df"/><text x="246" y="98" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#1e3563">borrowed UTF-8</text>
          <text x="42" y="122" font-family="Noto Sans, sans-serif" font-size="9" fill="#1e3563">Literals &quot;...&quot; live in binary (&amp;'static str)</text>

          <rect x="328" y="50" width="286" height="82" rx="7" fill="#eaf5ed" stroke="#5fa675" stroke-width="1.4"/>
          <text x="344" y="71" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#185227">String (24 B on stack, owned heap)</text>
          <rect x="344" y="82" width="160" height="24" rx="4" fill="#ffffff" stroke="#8ec49e"/><text x="424" y="98" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#185227">ptr (8) | len (8) | cap (8)</text>
          <line x1="504" y1="94" x2="526" y2="94" stroke="#1f6b33" stroke-width="1.8"/><polygon points="522,90 530,94 522,98" fill="#1f6b33"/>
          <rect x="530" y="82" width="70" height="24" rx="4" fill="#ffffff" stroke="#8ec49e"/><text x="565" y="98" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#185227">heap buf</text>
          <text x="344" y="122" font-family="Noto Sans, sans-serif" font-size="9" fill="#185227">Can grow via push_str() / format!</text>

          <rect x="26" y="144" width="588" height="44" rx="7" fill="#fdf2ef" stroke="#d4806e" stroke-width="1.3"/>
          <text x="42" y="170" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#8f2f1e">let crab = &quot;🦀&quot;;  [ F0 | 9F | A6 | 80 ]  -&gt;  len() = 4 bytes, chars().count() = 1</text>
          <text x="598" y="170" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#8f2f1e">&amp;crab[0..1] PANICS!</text>
        </svg>
      </div>

      <div class="callout-watchout"><strong>Common Trap (<code>&amp;s[0..1]</code> on Multi-Byte UTF-8):</strong> Indexing <code>s[0]</code> is a <em>compile error</em>; slicing <code>&amp;crab[0..1]</code> <em>compiles</em> because byte indices are valid syntax, then <strong>panics at runtime</strong> for splitting inside a 4-byte UTF-8 character! Use <code>.chars()</code> to iterate characters safely.</div>

      <h4>How to Verify It</h4>
      <pre><code># Print byte len vs char count:
let crab = &quot;🦀&quot;;
assert_eq!(crab.len(), 4);
assert_eq!(crab.chars().count(), 1);</code></pre>
    `,
    tip: "Take &str (not &String) in read-only function parameters: it accepts &String (via deref coercion), &str slices, and &'static str literals with zero allocation.",
    selfCheck: [
      { q: "What does let crab = \"🦀\"; println!(\"{} {}\", crab.len(), crab.chars().count()); print?", a: "4 1 (4 UTF-8 bytes, 1 Unicode scalar value)." },
      { q: "What happens if you write let x = &crab[0..1];?", a: "It compiles cleanly, then panics at runtime because byte index 1 is not a UTF-8 char boundary." },
      { q: "How big are &str and String on the stack on a 64-bit platform?", a: "&str is 16 bytes (ptr + len); String is 24 bytes (ptr + len + capacity)." }
    ]
  },
  {
    chapter: 1,
    level: "hard",
    title: "1.6 Structs, Algebraic Enums, Niche Optimization, Newtypes &amp; <code>const</code>/<code>static</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Rust enums are full <strong>tagged unions</strong> that can hold different data in every variant. Better yet, <strong>null-pointer niche optimization</strong> packs <code>Option&lt;&amp;T&gt;</code> into <strong>8 bytes total</strong> (using <code>0x0</code> for <code>None</code>!). And tuple-struct newtypes like <code>UserId(u64)</code> enforce type safety with <strong>0 bytes of overhead</strong>.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>Option&lt;&amp;i32&gt;</code></strong> (8 B, zero overhead!)</span>
        <span class="term-chip">&middot; <strong>Newtype</strong> (<code>struct Meters(f64);</code>) vs. alias (<code>type</code>)</span>
        <span class="term-chip">&middot; <strong>Partial move</strong> (<code>..base</code> moves non-<code>Copy</code> fields!)</span>
      </div>

      <h4>Zero-Cost Niche Optimization, Newtypes &amp; <code>const</code> vs. <code>static</code></h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 206" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Diagram showing Option&lt;&amp;i32&gt; occupying only 8 bytes via null pointer niche, struct UserId(u64) taking 8 bytes versus Java 16+ byte wrapper object, and const inlined versus static fixed address">
          <rect x="8" y="8" width="624" height="190" rx="10" fill="#faf8f4" stroke="#d8d1c2" stroke-width="1.5"/>
          <text x="26" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#2c4980">ZERO-COST DATA MODELING IN RUST</text>

          <rect x="26" y="48" width="286" height="68" rx="7" fill="#eaf5ed" stroke="#5fa675" stroke-width="1.4"/>
          <text x="42" y="69" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#185227">Option&lt;&amp;i32&gt;  ==  8 bytes (Niche!)</text>
          <rect x="42" y="80" width="120" height="24" rx="4" fill="#ffffff" stroke="#8ec49e"/><text x="102" y="96" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#524d44">0x0000... -&gt; None</text>
          <rect x="172" y="80" width="126" height="24" rx="4" fill="#ffffff" stroke="#5fa675"/><text x="235" y="96" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#185227">non-zero -&gt; Some</text>

          <rect x="328" y="48" width="286" height="68" rx="7" fill="#eef2fb" stroke="#7d97cc" stroke-width="1.4"/>
          <text x="344" y="69" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#1e3563">Newtype: struct UserId(u64);</text>
          <rect x="344" y="80" width="120" height="24" rx="4" fill="#ffffff" stroke="#a6b9df"/><text x="404" y="96" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#1e3563">Rust: 8 B stack</text>
          <rect x="474" y="80" width="124" height="24" rx="4" fill="#fbf4e9" stroke="#d99a56"/><text x="536" y="96" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#85450b">Java: 16+ B heap</text>

          <rect x="26" y="128" width="286" height="54" rx="7" fill="#f3f1ec" stroke="#b9b09f"/>
          <text x="42" y="150" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#524d44">const MAX: usize = 10_000;</text>
          <text x="42" y="168" font-family="Noto Sans, sans-serif" font-size="9.5" fill="#524d44">Inlined at every use; no unique address</text>

          <rect x="328" y="128" width="286" height="54" rx="7" fill="#f3f1ec" stroke="#b9b09f"/>
          <text x="344" y="150" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#524d44">static NAME: &amp;str = &quot;svc&quot;;</text>
          <text x="344" y="168" font-family="Noto Sans, sans-serif" font-size="9.5" fill="#524d44">Fixed global address for full program life</text>
        </svg>
      </div>

      <div class="callout-watchout"><strong>Common Trap (Struct Update <code>..base</code> Partial Moves):</strong> Writing <code>let q = P { b: 2, ..p };</code> copies <code>Copy</code> fields, but <strong>moves</strong> any non-<code>Copy</code> field (like <code>String</code>) you didn't overwrite, making <code>p.a</code> (and whole <code>p</code>) unusable afterward!</div>

      <h4>How to Verify It</h4>
      <pre><code>cd /Users/karthik/dev/rust_workspace/comprehensive-rust
cargo test --manifest-path exercises/Cargo.toml -p day1_elevator</code></pre>
    `,
    tip: "Prefer newtypes (struct PatientId(u64);) over type aliases (type PatientId = u64;) whenever swapping two same-primitive arguments would cause a bug.",
    selfCheck: [
      { q: "Why is std::mem::size_of::<Option<&i32>>() 8 bytes instead of 16 bytes?", a: "References can never be null (0), so rustc uses the 0 bit pattern (niche) to represent None with zero extra tag bytes." },
      { q: "How does a newtype struct Meters(f64) differ from type Meters = f64?", a: "A newtype is a distinct compile-time type preventing accidental mixing (still 0 bytes overhead); a type alias is completely interchangeable with f64." },
      { q: "What is the key memory difference between const and static?", a: "const values are inlined at every use site with no fixed address; static items occupy one fixed memory address for the entire program lifetime." }
    ]
  }
];
