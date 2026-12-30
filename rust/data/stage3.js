window.QUIZ_STAGES = window.QUIZ_STAGES || {};
window.QUIZ_STAGES[3] = [
  {
    "id": "rs_m1_h1",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Hard",
    "question": "What does <code>std::mem::size_of::&lt;Option&lt;&amp;i32&gt;&gt;()</code> return on a 64-bit CPU?",
    "options": [
      "<code>24</code> bytes (tag + pad + ptr)",
      "<code>16</code> bytes (tag + ptr)",
      "<code>8</code> bytes (null-ptr niche)",
      "<code>4</code> bytes (compressed ptr)"
    ],
    "answerIndex": 2,
    "explanation": "<p>Because safe references <code>&amp;T</code> can never be null (<code>0</code>), Rust stores <code>None</code> in the <code>0x0</code> bit pattern, keeping <code>Option&lt;&amp;i32&gt;</code> at <strong>8 bytes</strong>.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Zero-cost null safety without Java's <code>Optional</code> boxing overhead.</p>"
  },
  {
    "id": "rs_m1_h2",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Hard",
    "question": "How does <code>let x = 250u8; let y = x + 10;</code> behave in a <strong>debug</strong> build vs. a <strong>release</strong> build?",
    "options": [
      "Debug panics; release wraps to <code>4</code>.",
      "Both panic immediately on overflow.",
      "Both wrap silently to <code>4</code> (no UB).",
      "Debug wraps to <code>4</code>; release panics."
    ],
    "answerIndex": 0,
    "explanation": "<p>Integer overflow in Rust is always defined (never C/C++ UB): debug panics loudly to catch bugs, release wraps via two's complement to <code>4</code>.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Always pick explicit <code>checked_*</code>/<code>wrapping_*</code>/<code>saturating_*</code> when overflow matters.</p>"
  },
  {
    "id": "rs_m1_h3",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Hard",
    "question": "What happens when compiling:<pre><code>let spaces = \"   \";\nlet spaces = spaces.len();</code></pre>",
    "options": [
      "Fails (cannot change type).",
      "Fails (missing <code>mut</code> flag).",
      "Keeps <code>spaces</code> as <code>&amp;str</code> <code>\"3\"</code>.",
      "Succeeds (<code>usize</code> value <code>3</code>)."
    ],
    "answerIndex": 3,
    "explanation": "<p>Shadowing introduces a brand-new binding with the same name, allowing both type changes (<code>&amp;str</code> -&gt; <code>usize</code>) and mutability changes cleanly.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Avoid awkward names like <code>spaces_str</code> and <code>spaces_len</code>.</p>"
  },
  {
    "id": "rs_m1_h4",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Hard",
    "question": "Given <code>struct P { a: String, b: u8 }</code>, after <code>let q = P { b: 2, ..p };</code> what happens to <code>p.a</code>?",
    "options": [
      "Cloned automatically into <code>q.a</code>.",
      "Moved into <code>q.a</code>; <code>p.a</code> unusable.",
      "Borrowed immutably by <code>q.a</code>.",
      "Compile error (<code>..</code> forbids <code>String</code>)."
    ],
    "answerIndex": 1,
    "explanation": "<p>Struct update syntax (<code>..p</code>) copies <code>Copy</code> fields but <strong>moves</strong> (transfers ownership of) non-<code>Copy</code> fields like <code>String</code> unless overwritten, so <code>p.a</code> can no longer be read afterward.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Clone explicitly (<code>p.a.clone()</code>) if you still need <code>p</code> afterward.</p>"
  },
  {
    "id": "rs_m1_h5",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Hard",
    "question": "What happens with this code?<pre><code>const MAX: usize = 10;\nconst fn buf_size() -&gt; usize { MAX * 4 }\nconst SIZE: usize = buf_size();</code></pre>",
    "options": [
      "Fails: functions cannot run in <code>const</code>.",
      "Compiles: sets <code>SIZE = 40</code> at compile time.",
      "Runs <code>buf_size()</code> lazily on first read.",
      "Allocates 40 bytes in a global <code>static</code>."
    ],
    "answerIndex": 1,
    "explanation": "<p>A <code>const fn</code> is guaranteed deterministic and safe to evaluate during compilation, so <code>SIZE</code> becomes the compile-time constant <code>40</code> with zero runtime cost or global storage.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Use <code>const fn</code> for table sizes, bitmasks, and derived constants.</p>"
  },
  {
    "id": "rs_m1_h6",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Hard",
    "question": "What is the <strong>primary</strong> reason <code>let v = Vec::new(); v.push(1);</code> fails to compile?",
    "options": [
      "<code>Vec</code> cannot hold <code>i32</code> values.",
      "<code>push</code> requires an explicit lifetime.",
      "<code>v</code> is immutable (missing <code>mut</code>).",
      "<code>Vec::new()</code> returns an <code>Option</code>."
    ],
    "answerIndex": 2,
    "explanation": "<p><code>v</code> lacks <code>mut</code>. Once you write <code>let mut v = Vec::new(); v.push(1);</code>, Rust automatically infers <code>v: Vec&lt;i32&gt;</code> from the pushed literal.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Only write <code>Vec::&lt;i32&gt;::new()</code> when nothing else constrains the element type.</p>"
  }
];
