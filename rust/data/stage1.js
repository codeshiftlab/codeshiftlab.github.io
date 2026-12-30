window.QUIZ_STAGES = window.QUIZ_STAGES || {};
window.QUIZ_STAGES[1] = [
  {
    "id": "rs_m1_e1",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Easy",
    "question": "What happens when you compile <code>fn main() { let x = 10; x = 20; }</code> in Rust?",
    "options": [
      "Prints <code>20</code> silently",
      "Warns, keeps value <code>10</code>",
      "Compile error (immutable)",
      "Panics at runtime"
    ],
    "answerIndex": 2,
    "explanation": "<p>Bindings declared with <code>let</code> are immutable by default. Write <code>let mut x = 10;</code> to permit reassignment.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Opposite of Java, where variables are mutable unless marked <code>final</code>.</p>"
  },
  {
    "id": "rs_m1_e2",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Easy",
    "question": "What does <code>std::mem::size_of::&lt;char&gt;()</code> return in Rust?",
    "options": [
      "<code>4</code> bytes (Unicode scalar)",
      "<code>1</code> byte (ASCII byte)",
      "<code>2</code> bytes (UTF-16 unit)",
      "<code>8</code> bytes (fat pointer)"
    ],
    "answerIndex": 0,
    "explanation": "<p>Rust's <code>char</code> holds any Unicode Scalar Value (32 bits / 4 bytes). Use <code>u8</code> for raw 1-byte ASCII/binary bytes.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Unlike Java's 2-byte UTF-16 <code>char</code> or C's 1-byte <code>char</code>.</p>"
  },
  {
    "id": "rs_m1_e3",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Easy",
    "question": "What does <code>let r = { let a = 10; let b = 25; a + b; };</code> bind <code>r</code> to?",
    "options": [
      "<code>35</code> (<code>i32</code>)",
      "<code>None</code> (<code>Option</code>)",
      "Compile error",
      "<code>()</code> (unit type)"
    ],
    "answerIndex": 3,
    "explanation": "<p>The trailing semicolon turns <code>a + b;</code> into a statement, so the block evaluates to the 0-byte unit type <code>()</code> instead of <code>35</code>.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Omit the final semicolon to return an expression's value.</p>"
  },
  {
    "id": "rs_m1_e4",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Easy",
    "question": "What does <code>(250u8).saturating_add(10)</code> evaluate to?",
    "options": [
      "<code>4</code> (wraps around)",
      "<code>255</code> (<code>u8::MAX</code>)",
      "<code>None</code> (<code>Option</code>)",
      "Runtime panic"
    ],
    "answerIndex": 1,
    "explanation": "<p><code>saturating_add</code> clamps at the type's boundary (<code>255</code> for <code>u8</code>) instead of panicking or wrapping.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Use <code>checked_add</code> for <code>Option</code>, <code>wrapping_add</code> for modular arithmetic.</p>"
  },
  {
    "id": "rs_m1_e5",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Easy",
    "question": "Which Cargo command type-checks and borrow-checks your Rust code <em>without</em> emitting an executable binary?",
    "options": [
      "<code>cargo check</code>",
      "<code>cargo run --release</code>",
      "<code>cargo build --lib</code>",
      "<code>cargo fmt --check</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p><code>cargo check</code> runs the full frontend (types, traits, borrow checker) while skipping slow LLVM code generation, making your edit-check loop much faster.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Run <code>cargo check</code> constantly while editing, and <code>cargo build --release</code> for benchmarks.</p>"
  },
  {
    "id": "rs_m1_e6",
    "topic": "Mod. 1: Basics (Java -> Rust)",
    "grade": "Mod. 1 • Easy",
    "question": "What is the difference between <code>Cargo.toml</code> and <code>Cargo.lock</code>?",
    "options": [
      "<code>.lock</code> holds tests; <code>.toml</code> holds binaries.",
      "<code>.toml</code> declares deps; <code>.lock</code> pins exact versions.",
      "<code>.toml</code> is auto-generated; <code>.lock</code> is hand-edited.",
      "<code>.lock</code> compiles crates; <code>.toml</code> lints style."
    ],
    "answerIndex": 1,
    "explanation": "<p>You edit <code>Cargo.toml</code> to declare project metadata and dependency version ranges; Cargo writes <code>Cargo.lock</code> to record the exact resolved dependency graph for reproducible builds.</p><p class='exp-tip'><strong>Rust Takeaway:</strong> Commit <code>Cargo.lock</code> for applications/binaries so every machine builds the same versions.</p>"
  }
];
