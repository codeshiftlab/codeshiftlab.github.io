window.QUIZ_STAGES[1] = [
  {
    "id": "py_d1_e1",
    "topic": "Day 1: Execution Model & Memory",
    "grade": "Day 1 • Easy",
    "question": "In Python, what is the difference between <code>a is b</code> and <code>a == b</code>?",
    "options": [
      "<code>is</code> compares value; <code>==</code> compares address.",
      "<code>is</code> compares identity; <code>==</code> compares value.",
      "Both compare raw bytes identically on every object.",
      "<code>is</code> works only on integers, never on lists."
    ],
    "answerIndex": 1,
    "explanation": "<p><code>a is b</code> checks <code>id(a) == id(b)</code> (same heap address, like Java reference <code>==</code>). <code>a == b</code> invokes <code>__eq__</code> (like Java <code>.equals()</code>).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use <code>==</code> for values and reserve <code>is</code> for <code>None</code> and singletons.</p>"
  },
  {
    "id": "py_d1_e2",
    "topic": "Day 1: Execution Model & Memory",
    "grade": "Day 1 • Easy",
    "question": "What does this print?<pre><code>x = [1, 2, 3]\ny = [1, 2, 3]\nprint(x == y, x is y)</code></pre>",
    "options": [
      "<code>True False</code>",
      "<code>True True</code>",
      "<code>False True</code>",
      "<code>False False</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p>Both lists hold identical contents (<code>x == y</code> is <code>True</code>), yet they are two distinct heap objects at different addresses (<code>x is y</code> is <code>False</code>).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Equal values do not imply shared identity.</p>"
  },
  {
    "id": "py_d1_e3",
    "topic": "Day 1: Execution Model & Memory",
    "grade": "Day 1 • Easy",
    "question": "Which built-in standard library module disassembles a Python function into CPython bytecode instructions?",
    "options": [
      "<code>gc</code> (cycle garbage collector)",
      "<code>weakref</code> (non-retaining refs)",
      "<code>dis</code> (bytecode disassembler)",
      "<code>sys</code> (runtime interpreter info)"
    ],
    "answerIndex": 2,
    "explanation": "<p><code>dis.dis(fn)</code> prints exact CPython opcodes such as <code>LOAD_FAST</code>, <code>BINARY_OP</code>, and <code>RETURN_VALUE</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Inspect bytecode with <code>dis</code> whenever micro-performance looks mysterious.</p>"
  },
  {
    "id": "py_d1_e4",
    "topic": "Day 1: Execution Model & Memory",
    "grade": "Day 1 • Easy",
    "question": "When you execute <code>b = a</code> in Python, what happens under the hood?",
    "options": [
      "Python deep-copies every field of <code>a</code> into <code>b</code>.",
      "Python allocates a new typed stack box for <code>b</code>.",
      "Python freezes <code>a</code> so neither name can mutate it.",
      "Python binds name <code>b</code> to <code>a</code>'s object and bumps refcnt."
    ],
    "answerIndex": 3,
    "explanation": "<p>Variables in Python are name pointers to heap objects. Assignment never copies underlying data; it just binds another name and increments <code>ob_refcnt</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Think sticky notes on heap objects, not C++/Java value boxes.</p>"
  }
];
