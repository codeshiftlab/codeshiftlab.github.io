window.QUIZ_STAGES[3] = [
  {
    "id": "py_d1_h1",
    "topic": "Day 1: Execution Model & Memory",
    "grade": "Day 1 • Hard",
    "question": "Why does <code>weakref.ref([1, 2, 3])</code> raise <code>TypeError: cannot create weak reference to 'list' object</code>?",
    "options": [
      "Lists cannot be garbage collected by CPython's GC.",
      "Weak references only work inside generator frames.",
      "Lists are immutable so caching them never leaks.",
      "Built-in lists omit the 8-byte weaklist C slot."
    ],
    "answerIndex": 3,
    "explanation": "<p>To keep basic containers compact, CPython omits the <code>tp_weaklistoffset</code> pointer from built-ins like <code>list</code>, <code>dict</code>, <code>int</code>, and <code>tuple</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> User classes support <code>weakref</code> by default (unless <code>__slots__</code> omits <code>__weakref__</code>).</p>"
  },
  {
    "id": "py_d1_h2",
    "topic": "Day 1: Execution Model & Memory",
    "grade": "Day 1 • Hard",
    "question": "Two instances <code>a</code> and <code>b</code> point at each other (<code>a.partner = b; b.partner = a</code>). You run <code>del a; del b</code>. What happens immediately?",
    "options": [
      "Both remain at <code>refcnt=1</code> until cyclic GC runs.",
      "Both free instantly because external refs hit zero.",
      "CPython raises <code>ReferenceError</code> during <code>del b</code>.",
      "Both move permanently into Python's read-only intern pool."
    ],
    "answerIndex": 0,
    "explanation": "<p>Reference counting alone cannot free isolated reference cycles because internal pointers keep <code>ob_refcnt = 1</code>. CPython's generational cyclic GC sweeps them up later (or on <code>gc.collect()</code>).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Break parent/partner cycles with <code>weakref</code> when deterministic teardown matters.</p>"
  },
  {
    "id": "py_d1_h3",
    "topic": "Day 1: Execution Model & Memory",
    "grade": "Day 1 • Hard",
    "question": "In which scenario does standard CPython's <code>threading</code> module actually deliver real multi-core speedup?",
    "options": [
      "Crunching primes across 8 pure-Python loops.",
      "Waiting on parallel HTTP, disk, or DB I/O calls.",
      "Sorting 50 million Python dicts in pure Python.",
      "Parsing JSON strings in a tight Python loop."
    ],
    "answerIndex": 1,
    "explanation": "<p>CPython releases the GIL automatically during blocking OS I/O syscalls and <code>time.sleep()</code> (plus C extensions like NumPy). Pure-Python CPU loops stay serialized by the GIL.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use <code>threading</code>/<code>asyncio</code> for I/O waits; use <code>multiprocessing</code> for CPU-bound Python.</p>"
  },
  {
    "id": "py_d1_h4",
    "topic": "Day 1: Execution Model & Memory",
    "grade": "Day 1 • Hard",
    "question": "Why should you always run <code>del frame</code> in a <code>finally</code> block after inspecting <code>inspect.currentframe()</code>?",
    "options": [
      "Frames auto-corrupt the GIL if left unbound.",
      "Python forbids calling <code>print()</code> while a frame lives.",
      "Holding a frame creates a cycle pinning all locals.",
      "Unclosed frames block module imports permanently."
    ],
    "answerIndex": 2,
    "explanation": "<p>A frame object references its <code>f_locals</code> dict, which can reference the variable holding the frame itself, delaying deterministic cleanup and pinning every local object on the heap.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Extract the filename/line string you need, then <code>del frame</code> immediately.</p>"
  }
];
