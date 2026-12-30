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
    "explanation": "<p>Struct update syntax (<code>..p</code>) copies <code>Copy</code> fields but <strong>moves</strong> non-<code>Copy</code> fields like <code>String</code> unless overwritten, performing a partial move out of <code>p</code>.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Clone explicitly (<code>p.a.clone()</code>) if you still need <code>p</code> afterward.</p>"
  }
];
