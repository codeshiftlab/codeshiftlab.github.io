window.QUIZ_STAGES = window.QUIZ_STAGES || {};
window.QUIZ_STAGES[4] = [
  {
    "id": "rs_m1_v1",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Very Hard",
    "question": "Why does <code>let a = [1, 2, 3]; let b = a;</code> keep <code>a</code> usable, while a custom <code>struct Pair { x: i32, y: i32 }</code> moves on <code>let q = p;</code>?",
    "options": [
      "Arrays live on heap with GC.",
      "Structs cannot fit on stack.",
      "Arrays ignore move semantics.",
      "Structs must opt in to <code>Copy</code>."
    ],
    "answerIndex": 3,
    "explanation": "<p>Fixed arrays and tuples auto-implement <code>Copy</code> if every element is <code>Copy</code>. Custom structs/enums do <em>not</em> unless you explicitly add <code>#[derive(Copy, Clone)]</code>.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Keeping <code>Copy</code> opt-in prevents accidental API breakage when adding a <code>String</code> field later.</p>"
  },
  {
    "id": "rs_m1_v2",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Very Hard",
    "question": "What happens with <code>let crab = \"🦀\"; let s = &amp;crab[0..1];</code> at compile time vs. runtime?",
    "options": [
      "Compiles; panics (char boundary).",
      "Compile error (bad byte slice).",
      "Prints replacement <code>'\\u{FFFD}'</code>.",
      "Returns raw first byte <code>0xF0</code>."
    ],
    "answerIndex": 0,
    "explanation": "<p>Direct indexing (<code>crab[0]</code>) fails to compile, while byte-range slicing (<code>&amp;crab[0..1]</code>) compiles and panics at runtime because byte 1 is inside the 4-byte emoji.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Use <code>.chars()</code> or <code>.get(0..1)</code> (returns <code>None</code> instead of panicking) for safe UTF-8 handling.</p>"
  },
  {
    "id": "rs_m1_v3",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Very Hard",
    "question": "Which accurately compares <code>struct Meters(f64);</code> (newtype) against <code>type Meters = f64;</code> (alias)?",
    "options": [
      "Alias costs 16 B heap; newtype 8 B.",
      "Both reject mixing <code>Meters</code> &amp; <code>f64</code>.",
      "Newtype blocks mixing; 0 B cost.",
      "Newtype boxes <code>f64</code> on the heap."
    ],
    "answerIndex": 2,
    "explanation": "<p>A type alias is purely a synonym (mixes freely with <code>f64</code>). A single-field tuple struct newtype creates a distinct compile-time type with zero runtime overhead.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Use newtypes for IDs and physical units (<code>UserId</code>, <code>OrderId</code>, <code>Meters</code>).</p>"
  },
  {
    "id": "rs_m1_v4",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Very Hard",
    "question": "What distinguishes <code>const MAX: usize = 100;</code> from <code>static MAX: usize = 100;</code> in compiled Rust?",
    "options": [
      "<code>const</code> lives on heap; <code>static</code> stack.",
      "<code>const</code> inlines; <code>static</code> has address.",
      "<code>static</code> forbids <code>usize</code> values.",
      "<code>const</code> mutates safely in threads."
    ],
    "answerIndex": 1,
    "explanation": "<p><code>const</code> values are evaluated at compile time and inlined at every call site with no guaranteed address; <code>static</code> items occupy one fixed global memory address for the life of the program.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Default to <code>const</code> for sizes, masks, and constants; reserve <code>static</code> for globals/FFI.</p>"
  },
  {
    "id": "rs_m1_v5",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Very Hard",
    "question": "Why does Rust reject sharing <code>Rc&lt;T&gt;</code> across threads at compile time, unlike unsynchronized Java object references?",
    "options": [
      "<code>Rc</code> lacks <code>Send</code>/<code>Sync</code>; use <code>Arc</code>.",
      "<code>Rc</code> only works inside <code>const fn</code>.",
      "Threads require garbage collection.",
      "Java forbids sharing object refs."
    ],
    "answerIndex": 0,
    "explanation": "<p><code>Rc&lt;T&gt;</code> uses a non-atomic reference count, so it deliberately does not implement <code>Send</code> or <code>Sync</code>. Rust stops data races at compile time; use <code>Arc&lt;T&gt;</code> (atomic) for multi-threaded sharing.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Pair <code>Arc&lt;Mutex&lt;T&gt;&gt;</code> when threads also need to mutate the shared value.</p>"
  },
  {
    "id": "rs_m1_v6",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Very Hard",
    "question": "Converting Java's <code>List&lt;String&gt; getHobbies()</code> to Rust, which signature is idiomatic and avoids returning a dangling reference?",
    "options": [
      "<code>fn hobbies(&amp;self) -&gt; &amp;mut [u8]</code>",
      "<code>fn hobbies() -&gt; &amp;str { &amp;String::new() }</code>",
      "<code>fn hobbies(&amp;self) -&gt; &amp;str</code>",
      "<code>fn hobbies(&amp;self) -&gt; &amp;[String]</code>"
    ],
    "answerIndex": 3,
    "explanation": "<p>Returning <code>&amp;[String]</code> ties the slice's lifetime directly to <code>&amp;self</code> via lifetime elision and stays decoupled from <code>Vec&lt;String&gt;</code> internals. Returning <code>&amp;String::new()</code> creates a dangling reference and fails to compile.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Prefer borrowed slice views (<code>&amp;[T]</code>, <code>&amp;str</code>) in read-only getters.</p>"
  }
];
