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
  },
  {
    "id": "py_d2_e1",
    "topic": "Day 2: Types, Mutability & Memory",
    "grade": "Day 2 • Easy",
    "question": "What does <code>print(True + True, type(b'hi'[0]).__name__)</code> output in Python 3?",
    "options": [
      "<code>TypeError str</code>",
      "<code>True bytes</code>",
      "<code>2 int</code>",
      "<code>1 char</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p><code>bool</code> subclasses <code>int</code> (so <code>True == 1</code> and <code>True + True == 2</code>), and indexing <code>bytes</code> returns an <code>int</code> in <code>0..255</code> (not a 1-char string).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> <code>bytes</code> is a sequence of integers; <code>str</code> is a sequence of Unicode characters.</p>"
  },
  {
    "id": "py_d2_e2",
    "topic": "Day 2: Types, Mutability & Memory",
    "grade": "Day 2 • Easy",
    "question": "Which built-in Python type is <strong>mutable</strong>?",
    "options": [
      "<code>bytearray</code>",
      "<code>bytes</code>",
      "<code>tuple</code>",
      "<code>frozenset</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p><code>bytearray</code>, <code>list</code>, <code>dict</code>, and <code>set</code> mutate in place. <code>bytes</code>, <code>tuple</code>, <code>frozenset</code>, <code>str</code>, and <code>int</code> are immutable.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Pick <code>bytearray</code> for streaming buffers; pick <code>bytes</code> for immutable wire payloads.</p>"
  },
  {
    "id": "py_d2_e3",
    "topic": "Day 2: Types, Mutability & Memory",
    "grade": "Day 2 • Easy",
    "question": "Why does <code>sys.getsizeof(1)</code> return <strong>28 bytes</strong> on 64-bit CPython?",
    "options": [
      "Every integer stores a 28-byte UTF-8 text string.",
      "Python pads every scalar to match a 32-byte cache line.",
      "Small integers pre-allocate 7 backup GC pointers each.",
      "It holds a PyObject header, ob_size, and ob_digit."
    ],
    "answerIndex": 3,
    "explanation": "<p>16 bytes for the base <code>PyObject</code> header (<code>ob_refcnt</code> + <code>ob_type</code>), 8 bytes for <code>ob_size</code>, and 4 bytes for the first 30-bit <code>ob_digit</code> chunk.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Dynamic typing and arbitrary precision carry real per-object memory overhead.</p>"
  },
  {
    "id": "py_d2_e4",
    "topic": "Day 2: Types, Mutability & Memory",
    "grade": "Day 2 • Easy",
    "question": "What happens when you evaluate <code>\"3\" + 3</code> in Python?",
    "options": [
      "Returns the string <code>\"33\"</code> via auto-coercion.",
      "Raises <code>TypeError</code> (no implicit coercion).",
      "Returns the integer <code>6</code> via auto-coercion.",
      "Returns <code>None</code> with a runtime warning."
    ],
    "answerIndex": 1,
    "explanation": "<p>Unlike JavaScript, Python never auto-coerces strings and numbers together. Conversion must always be explicit (<code>int(\"3\") + 3</code> or <code>\"3\" + str(3)</code>).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Python is dynamically typed yet <em>strongly</em> typed.</p>"
  },
  {
    "id": "py_d3_e1",
    "topic": "Day 3: Collections & Data Structures",
    "grade": "Day 3 • Easy",
    "question": "What does <code>x = [3, 1, 2].sort(); print(x)</code> output?",
    "options": [
      "<code>None</code>",
      "<code>[1, 2, 3]</code>",
      "<code>[3, 1, 2]</code>",
      "<code>TypeError</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p><code>list.sort()</code> sorts in place and returns <code>None</code>. Use <code>sorted([3, 1, 2])</code> when you need a new sorted list returned.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Mutating Python list methods (<code>sort</code>, <code>reverse</code>, <code>append</code>) return <code>None</code> by convention.</p>"
  },
  {
    "id": "py_d3_e2",
    "topic": "Day 3: Collections & Data Structures",
    "grade": "Day 3 • Easy",
    "question": "Which standard library class gives <code>O(1)</code> append and pop on <em>both</em> the left and right ends?",
    "options": [
      "<code>list</code> (contiguous dynamic array)",
      "<code>tuple</code> (immutable inline array)",
      "<code>collections.deque</code> (linked blocks)",
      "<code>heapq</code> (binary min-heap wrapper)"
    ],
    "answerIndex": 2,
    "explanation": "<p><code>collections.deque</code> uses a doubly linked list of 62-slot blocks, avoiding <code>list.pop(0)</code>'s <code>O(N)</code> pointer shift.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Always pick <code>deque</code> for FIFO queues and sliding windows.</p>"
  },
  {
    "id": "py_d3_e3",
    "topic": "Day 3: Collections & Data Structures",
    "grade": "Day 3 • Easy",
    "question": "Which built-in type gives average <code>O(1)</code> membership tests (<code>x in container</code>)?",
    "options": [
      "<code>list</code>",
      "<code>set</code>",
      "<code>tuple</code>",
      "<code>deque</code>"
    ],
    "answerIndex": 1,
    "explanation": "<p>A <code>set</code> is a hash table storing keys only, making membership checks average <code>O(1)</code> instead of linear <code>O(N)</code> scanning.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Convert hot lookup lists into a <code>set</code> once before looping.</p>"
  },
  {
    "id": "py_d3_e4",
    "topic": "Day 3: Collections & Data Structures",
    "grade": "Day 3 • Easy",
    "question": "What does <code>print(list(q))</code> output?<pre><code>from collections import deque\nq = deque(maxlen=3)\nfor i in range(5):\n    q.append(i)\nprint(list(q))</code></pre>",
    "options": [
      "<code>[0, 1, 2]</code>",
      "<code>[0, 1, 2, 3, 4]</code>",
      "<code>[4, 3, 2]</code>",
      "<code>[2, 3, 4]</code>"
    ],
    "answerIndex": 3,
    "explanation": "<p><code>deque(maxlen=3)</code> automatically evicts the oldest items from the left in <code>O(1)</code> as new items append on the right, keeping <code>[2, 3, 4]</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> <code>deque(maxlen=N)</code> is a zero-boilerplate, bounded ring buffer.</p>"
  },
  {
    "id": "py_d4_e1",
    "topic": "Day 4: Control Flow & Scopes",
    "grade": "Day 4 • Easy",
    "question": "What does this print in Python?<pre><code>if True:\n    msg = 'hello'\nprint(msg)</code></pre>",
    "options": [
      "<code>NameError: msg not defined</code>",
      "<code>hello</code>",
      "<code>None</code>",
      "<code>SyntaxError</code>"
    ],
    "answerIndex": 1,
    "explanation": "<p>Unlike Java/C++, Python <code>if</code> and <code>for</code> blocks do not create a new scope, so <code>msg</code> remains visible outside the <code>if</code> block.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Only functions, classes, comprehensions, and modules create namespaces.</p>"
  },
  {
    "id": "py_d4_e2",
    "topic": "Day 4: Control Flow & Scopes",
    "grade": "Day 4 • Easy",
    "question": "What is the exact namespace lookup order of Python's <strong>LEGB</strong> rule?",
    "options": [
      "Local, Global, Enclosing, Built-in",
      "Global, Local, Enclosing, Built-in",
      "Built-in, Global, Enclosing, Local",
      "Local, Enclosing, Global, Built-in"
    ],
    "answerIndex": 3,
    "explanation": "<p>CPython searches Local first, then Enclosing functions, then Global module scope, then Built-in scope before raising <code>NameError</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Never shadow Built-ins like <code>list</code>, <code>dict</code>, or <code>id</code> with local variable names.</p>"
  },
  {
    "id": "py_d4_e3",
    "topic": "Day 4: Control Flow & Scopes",
    "grade": "Day 4 • Easy",
    "question": "When does the <code>else:</code> block attached to a Python <code>for</code> loop execute?",
    "options": [
      "Only if the loop finishes without a <code>break</code>.",
      "Only if the iterable passed in was empty.",
      "Only if a <code>break</code> exited the loop early.",
      "Always after every single iteration ends."
    ],
    "answerIndex": 0,
    "explanation": "<p>Read loop <code>else:</code> as <em>'if no break happened'</em>. It skips completely if <code>break</code> fires early, making search-and-fallback code clean.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use <code>for/else</code> to avoid noisy <code>found = False</code> flags.</p>"
  },
  {
    "id": "py_d4_e4",
    "topic": "Day 4: Control Flow & Scopes",
    "grade": "Day 4 • Easy",
    "question": "What does <code>[x for row in [[1, 2], [3, 4]] for x in row]</code> produce?",
    "options": [
      "<code>[[1, 3], [2, 4]]</code>",
      "<code>SyntaxError</code>",
      "<code>[1, 2, 3, 4]</code>",
      "<code>[1, 3, 2, 4]</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p>Nested comprehensions read left-to-right identically to nested <code>for</code> loops: outer loop <code>for row in matrix</code> first, inner loop <code>for x in row</code> second.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Stop at 2 levels; split deeper nesting into loops or <code>yield from</code> generators.</p>"
  },
  {
    "id": "py_d5_e1",
    "topic": "Day 5: Functions, Closures & Decorators",
    "grade": "Day 5 • Easy",
    "question": "What does this print?<pre><code>def modify(lst, n):\n    lst.append(9)\n    n = 42\na, x = [1], 10\nmodify(a, x)\nprint(a, x)</code></pre>",
    "options": [
      "<code>[1] 10</code>",
      "<code>[1] 42</code>",
      "<code>[1, 9] 42</code>",
      "<code>[1, 9] 10</code>"
    ],
    "answerIndex": 3,
    "explanation": "<p>Python passes object pointers by value: <code>lst.append(9)</code> mutates the shared list, while <code>n = 42</code> only rebinds the callee's local parameter name.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> In-place mutation leaks to callers; parameter rebinding never does.</p>"
  },
  {
    "id": "py_d5_e2",
    "topic": "Day 5: Functions, Closures & Decorators",
    "grade": "Day 5 • Easy",
    "question": "Which decorator preserves <code>__name__</code> and <code>__doc__</code> on the wrapper function returned by a custom decorator?",
    "options": [
      "<code>@functools.cache</code>",
      "<code>@functools.wraps(func)</code>",
      "<code>@functools.partial</code>",
      "<code>@functools.lru_cache</code>"
    ],
    "answerIndex": 1,
    "explanation": "<p>Without <code>@functools.wraps(func)</code>, every decorated function's <code>__name__</code> becomes <code>'wrapper'</code> and its docstring vanishes.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Always apply <code>@functools.wraps(func)</code> in every custom decorator.</p>"
  },
  {
    "id": "py_d5_e3",
    "topic": "Day 5: Functions, Closures & Decorators",
    "grade": "Day 5 • Easy",
    "question": "In <code>def f(a, /, b, *, c):</code>, which parameter MUST be passed by keyword name?",
    "options": [
      "<code>c</code> (after <code>*</code>)",
      "<code>a</code> (before <code>/</code>)",
      "<code>b</code> (between <code>/</code> and <code>*</code>)",
      "All three parameters"
    ],
    "answerIndex": 0,
    "explanation": "<p>Parameters after <code>*</code> are keyword-only (PEP 3102), while parameters before <code>/</code> are positional-only (PEP 570). <code>b</code> accepts either.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Put boolean flags after <code>*</code> so call sites stay self-documenting.</p>"
  },
  {
    "id": "py_d5_e4",
    "topic": "Day 5: Functions, Closures & Decorators",
    "grade": "Day 5 • Easy",
    "question": "What does <code>functools.reduce(lambda a, x: a * x, [2, 3, 4, 5])</code> return?",
    "options": [
      "<code>14</code>",
      "<code>60</code>",
      "<code>120</code>",
      "<code>[2, 6, 24, 120]</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p><code>reduce</code> folds left across the iterable: <code>((2*3)*4)*5 = 120</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use <code>reduce</code> for true folds; use explicit loops or <code>sum()</code>/<code>math.prod()</code> when clearer.</p>"
  },
  {
    "id": "py_d6_e1",
    "topic": "Day 6: Iterators & Generators",
    "grade": "Day 6 • Easy",
    "question": "What exception does Python's <code>__next__()</code> raise to signal that an iterator has no more items?",
    "options": [
      "<code>IndexError</code>",
      "<code>StopIteration</code>",
      "<code>EOFError</code>",
      "<code>GeneratorExit</code>"
    ],
    "answerIndex": 1,
    "explanation": "<p><code>for</code> loops catch <code>StopIteration</code> automatically to exit cleanly. (<code>async for</code> uses <code>StopAsyncIteration</code>.)</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Python relies on <code>StopIteration</code> instead of Java's <code>hasNext()</code>.</p>"
  },
  {
    "id": "py_d6_e2",
    "topic": "Day 6: Iterators & Generators",
    "grade": "Day 6 • Easy",
    "question": "What does this print?<pre><code>def g():\n    print('run')\n    yield 1\nx = g()\nprint('made')\nprint(next(x))</code></pre>",
    "options": [
      "<code>made</code> then <code>run</code> then <code>1</code>",
      "<code>run</code> then <code>made</code> then <code>1</code>",
      "<code>made</code> then <code>1</code> (skips print)",
      "<code>1</code> then <code>made</code> then <code>run</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p>Calling <code>g()</code> does not run any body code yet; it returns a paused <code>PyGenObject</code>. <code>'run'</code> prints only when <code>next(x)</code> begins executing.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Generator functions run lazily upon the first <code>next()</code> call.</p>"
  },
  {
    "id": "py_d6_e3",
    "topic": "Day 6: Iterators & Generators",
    "grade": "Day 6 • Easy",
    "question": "Which two bytecode opcodes power a standard Python <code>for x in xs:</code> loop?",
    "options": [
      "<code>LOAD_FAST</code> and <code>LIST_APPEND</code>",
      "<code>MAKE_ITER</code> and <code>NEXT_VAL</code>",
      "<code>CALL_ITER</code> and <code>END_LOOP</code>",
      "<code>GET_ITER</code> and <code>FOR_ITER</code>"
    ],
    "answerIndex": 3,
    "explanation": "<p><code>GET_ITER</code> calls <code>iter(xs)</code> once; <code>FOR_ITER</code> calls <code>next()</code> each loop step and jumps past the loop on <code>StopIteration</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Every Python iterable works seamlessly in <code>for</code> loops via these two opcodes.</p>"
  },
  {
    "id": "py_d6_e4",
    "topic": "Day 6: Iterators & Generators",
    "grade": "Day 6 • Easy",
    "question": "What happens if you call <code>len(g)</code> on a generator object <code>g = (x for x in range(10))</code>?",
    "options": [
      "Returns <code>10</code> immediately.",
      "Exhausts the generator and returns <code>10</code>.",
      "Raises <code>TypeError</code> (no <code>len()</code>).",
      "Returns <code>0</code> until primed."
    ],
    "answerIndex": 2,
    "explanation": "<p>Generators produce items lazily and may even be infinite, so they do not implement <code>__len__()</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Materialize to a <code>list</code> only if you genuinely need <code>len()</code> or random indexing.</p>"
  }
];
