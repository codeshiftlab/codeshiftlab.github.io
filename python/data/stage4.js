window.QUIZ_STAGES[4] = [
  {
    "id": "py_d1_v1",
    "topic": "Day 1: Execution Model & Memory",
    "grade": "Day 1 • Very Hard",
    "question": "Where does CPython store the shared mutable list created by <code>def append_log(event, buf=[]):</code>?",
    "options": [
      "On the thread-local evaluation stack per call.",
      "In the function object's <code>__defaults__</code> tuple.",
      "Inside the caller frame's <code>f_locals</code> dictionary.",
      "Inside the global <code>gc</code> Generation 2 list only."
    ],
    "answerIndex": 1,
    "explanation": "<p>Default argument expressions execute <em>once</em> when the <code>def</code> statement runs, storing the object inside <code>PyFunctionObject.__defaults__</code> on the heap across all future calls.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Always default to <code>None</code> and allocate fresh mutable containers inside the call body.</p>"
  },
  {
    "id": "py_d1_v2",
    "topic": "Day 1: Execution Model & Memory",
    "grade": "Day 1 • Very Hard",
    "question": "What does Python 3.11–3.14's <em>adaptive specializing interpreter</em> do to hot bytecode loops?",
    "options": [
      "Disables the GIL across all pure-Python threads.",
      "Compiles every function ahead-of-time via LLVM.",
      "Rewrites hot generic opcodes into typed fast forms.",
      "Moves all Python objects onto fixed C++ stack boxes."
    ],
    "answerIndex": 2,
    "explanation": "<p>After observing repeated types at runtime, CPython specializes generic instructions (e.g., turning <code>BINARY_OP (*)</code> into <code>BINARY_OP_MULTIPLY_INT</code>) to skip generic dispatch overhead.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Consistent types inside hot Python loops run measurably faster on Python 3.11+.</p>"
  },
  {
    "id": "py_d1_v3",
    "topic": "Day 1: Execution Model & Memory",
    "grade": "Day 1 • Very Hard",
    "question": "Why does calling <code>sys.intern(token)</code> on millions of repeated chromosome names (e.g. <code>'chr17'</code>) speed up dictionary lookups?",
    "options": [
      "It turns Python strings into fixed 8-byte C floats.",
      "It bypasses hash calculation across dict buckets.",
      "It pins keys inside CPU L1 cache permanently.",
      "Shared addresses turn equality checks into O(1) ptr."
    ],
    "answerIndex": 3,
    "explanation": "<p>When two strings are interned to the exact same heap object, CPython verifies equality via an instantaneous pointer check (<code>a == b</code> short-circuits on identity) instead of scanning characters (<code>memcmp</code>).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Intern repetitive runtime tokens explicitly when parsing giant text/bioinformatics datasets.</p>"
  },
  {
    "id": "py_d1_v4",
    "topic": "Day 1: Execution Model & Memory",
    "grade": "Day 1 • Very Hard",
    "question": "What does PEP 703 (<code>python3.13t</code> / <code>--disable-gil</code>) replace to allow true multi-core Python bytecode safely?",
    "options": [
      "Global lock with biased refcounting &amp; thread-safe alloc.",
      "Reference counting with a single stop-the-world GC.",
      "Python threads with isolated OS fork processes.",
      "The <code>ceval.c</code> VM with a pure Java HotSpot runtime."
    ],
    "answerIndex": 0,
    "explanation": "<p>Free-threaded Python replaces the GIL with biased reference counting (fast non-atomic owner updates + safe cross-thread fallback) and a thread-safe allocator (mimalloc).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Free-threading is experimental in 3.13+; standard GIL builds remain the default in most production setups.</p>"
  }
];
