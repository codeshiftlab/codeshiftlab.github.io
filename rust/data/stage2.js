window.QUIZ_STAGES = window.QUIZ_STAGES || {};
window.QUIZ_STAGES[2] = [
  {
    "id": "rs_m1_m1",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Medium",
    "question": "What does this print?<pre><code>let s = \"🦀\";\nprintln!(\"{} {}\", s.len(), s.chars().count());</code></pre>",
    "options": [
      "<code>1 1</code>",
      "<code>4 1</code>",
      "<code>2 1</code>",
      "<code>4 4</code>"
    ],
    "answerIndex": 1,
    "explanation": "<p>Strings in Rust are UTF-8: <code>.len()</code> counts raw bytes (<code>4</code> for <code>🦀</code>), while <code>.chars().count()</code> counts Unicode scalar values (<code>1</code>).</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Never assume <code>s.len()</code> equals character count.</p>"
  },
  {
    "id": "rs_m1_m2",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Medium",
    "question": "What does <code>x</code> equal after:<pre><code>let mut c = 0;\nlet x = loop {\n    c += 1;\n    if c == 4 { break c * 3; }\n};</code></pre>",
    "options": [
      "<code>4</code>",
      "<code>()</code>",
      "<code>9</code>",
      "<code>12</code>"
    ],
    "answerIndex": 3,
    "explanation": "<p><code>loop</code> is an expression in Rust: passing a value to <code>break c * 3;</code> exits the loop and evaluates to <code>12</code>.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Super clean for retry loops that eventually return a result.</p>"
  },
  {
    "id": "rs_m1_m3",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Medium",
    "question": "What does this print?<pre><code>let big: i32 = 300;\nlet t: u8 = big as u8;\nprintln!(\"{t}\");</code></pre>",
    "options": [
      "<code>44</code> (truncates mod 256)",
      "<code>255</code> (clamps at max)",
      "Compile error (narrowing)",
      "Runtime overflow panic"
    ],
    "answerIndex": 0,
    "explanation": "<p>Narrowing <code>as</code> casts silently truncate without warning: <code>300 mod 256 = 44</code>.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Prefer <code>u8::try_from(big)</code> whenever silent truncation would be a bug.</p>"
  },
  {
    "id": "rs_m1_m4",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Medium",
    "question": "On a 64-bit platform, what is <code>std::mem::size_of::&lt;&amp;[i32]&gt;()</code> (a slice reference)?",
    "options": [
      "<code>4</code> bytes (element size)",
      "<code>8</code> bytes (thin pointer)",
      "<code>16</code> bytes (ptr + len)",
      "<code>24</code> bytes (ptr+len+cap)"
    ],
    "answerIndex": 2,
    "explanation": "<p>Slices are <strong>fat pointers</strong> holding an 8-byte address plus an 8-byte <code>usize</code> length (<code>16</code> bytes total). <code>Vec</code>/<code>String</code> add capacity (24 B).</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Pass <code>&amp;[T]</code> instead of <code>&amp;[T; N]</code> for flexible APIs.</p>"
  },
  {
    "id": "rs_m1_m5",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Medium",
    "question": "Why does <code>println!</code> end with an exclamation mark (<code>!</code>) in Rust?",
    "options": [
      "It panics loudly on any I/O failure.",
      "It skips UTF-8 validation for speed.",
      "It is a macro (no function varargs).",
      "It mutates stdout without <code>mut</code>."
    ],
    "answerIndex": 2,
    "explanation": "<p>The <code>!</code> marks a compile-time <strong>macro</strong>. Because Rust functions cannot accept variable numbers of arguments, <code>println!</code> expands at compile time to validate placeholders and emit type-safe formatting code.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Same rule applies to <code>vec!</code>, <code>format!</code>, <code>dbg!</code>, and <code>assert_eq!</code>.</p>"
  },
  {
    "id": "rs_m1_m6",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Medium",
    "question": "What are the three variant kinds supported by a Rust <code>enum</code>?<pre><code>enum Event {\n    Quit,\n    Key(char),\n    Click { x: i32, y: i32 },\n}</code></pre>",
    "options": [
      "Static, dynamic, and boxed variants",
      "Void, scalar, and array variants",
      "Public, private, and crate variants",
      "Unit, tuple, and struct variants"
    ],
    "answerIndex": 3,
    "explanation": "<p>Rust enums are algebraic tagged unions: <code>Quit</code> is a <strong>unit</strong> variant (no payload), <code>Key(char)</code> is a <strong>tuple</strong> variant (unnamed fields), and <code>Click { x, y }</code> is a <strong>struct</strong> variant (named fields).</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Pair enums with exhaustive <code>match</code> so the compiler catches every unhandled case.</p>"
  }
];
