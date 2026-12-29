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
  },
  {
    "id": "py_d7_e1",
    "topic": "Day 7: OOP, Dunders & Protocols",
    "grade": "Day 7 • Easy",
    "question": "Which dunder method allocates the raw uninitialized instance before <code>__init__</code> runs?",
    "options": [
      "<code>__alloc__(cls, ...)</code>",
      "<code>__build__(cls, ...)</code>",
      "<code>__new__(cls, ...)</code>",
      "<code>__create__(cls, ...)</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p><code>__new__</code> allocates and returns the raw heap <code>PyObject</code>; <code>__init__</code> then receives that object as <code>self</code> to initialize fields.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Override <code>__new__</code> for immutables (like <code>tuple</code> subclasses) or instance pooling.</p>"
  },
  {
    "id": "py_d7_e2",
    "topic": "Day 7: OOP, Dunders & Protocols",
    "grade": "Day 7 • Easy",
    "question": "If a class implements <code>__repr__</code> but omits <code>__str__</code>, what does <code>str(obj)</code> do?",
    "options": [
      "Falls back to <code>__repr__</code>.",
      "Raises <code>AttributeError</code>.",
      "Returns empty string <code>\"\"</code>.",
      "Calls <code>__format__</code> first."
    ],
    "answerIndex": 0,
    "explanation": "<p>Python's <code>str(obj)</code> looks up <code>__str__</code> and automatically falls back to <code>__repr__</code> when omitted.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Always write a clear <code>__repr__</code> first; add <code>__str__</code> only for distinct user display.</p>"
  },
  {
    "id": "py_d7_e3",
    "topic": "Day 7: OOP, Dunders & Protocols",
    "grade": "Day 7 • Easy",
    "question": "What first argument does a <code>@classmethod</code> receive automatically when invoked?",
    "options": [
      "The instance (<code>self</code>).",
      "No automatic argument.",
      "The parent module object.",
      "The class object (<code>cls</code>)."
    ],
    "answerIndex": 3,
    "explanation": "<p><code>@classmethod</code> binds the class itself as <code>cls</code>, making it ideal for alternate constructors like <code>from_dict()</code> that stay subclass-safe.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use <code>@staticmethod</code> when neither <code>self</code> nor <code>cls</code> is needed.</p>"
  },
  {
    "id": "py_d7_e4",
    "topic": "Day 7: OOP, Dunders & Protocols",
    "grade": "Day 7 • Easy",
    "question": "What does this print?<pre><code>class C:\n    x = 1\na, b = C(), C()\na.x = 9\nprint(a.x, b.x, C.x)</code></pre>",
    "options": [
      "<code>9 9 9</code>",
      "<code>9 1 1</code>",
      "<code>1 1 1</code>",
      "<code>9 9 1</code>"
    ],
    "answerIndex": 1,
    "explanation": "<p>Assigning <code>a.x = 9</code> creates a shadowing key inside <code>a.__dict__</code>. Both <code>b</code> and <code>C</code> still read the unchanged class attribute <code>1</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Always update shared class state via <code>C.x = 9</code>, never via an instance.</p>"
  },
  {
    "id": "py_d8_e1",
    "topic": "Day 8: Dataclasses & Protocols",
    "grade": "Day 8 • Easy",
    "question": "Which three dunder methods does a bare <code>@dataclass</code> generate by default?",
    "options": [
      "<code>__init__</code>, <code>__hash__</code>, <code>__lt__</code>",
      "<code>__init__</code>, <code>__repr__</code>, <code>__eq__</code>",
      "<code>__new__</code>, <code>__str__</code>, <code>__len__</code>",
      "<code>__init__</code>, <code>__slots__</code>, <code>__copy__</code>"
    ],
    "answerIndex": 1,
    "explanation": "<p>A plain <code>@dataclass</code> defaults to <code>init=True, repr=True, eq=True</code>. Ordering and immutability/hashing are opt-in via <code>order=True</code> and <code>frozen=True</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Less boilerplate with identical runtime semantics to hand-written classes.</p>"
  },
  {
    "id": "py_d8_e2",
    "topic": "Day 8: Dataclasses & Protocols",
    "grade": "Day 8 • Easy",
    "question": "What happens if you declare <code>flags: list = []</code> inside a <code>@dataclass</code>?",
    "options": [
      "Shares one list across objects.",
      "Copies the list per instance.",
      "Converts it into a tuple.",
      "Raises <code>ValueError</code> at load."
    ],
    "answerIndex": 3,
    "explanation": "<p><code>@dataclass</code> rejects mutable defaults at class-definition time with <code>ValueError</code>. Use <code>field(default_factory=list)</code> instead.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Dataclasses proactively prevent the classic shared mutable default bug.</p>"
  },
  {
    "id": "py_d8_e3",
    "topic": "Day 8: Dataclasses & Protocols",
    "grade": "Day 8 • Easy",
    "question": "What does this print?<pre><code>from dataclasses import dataclass\n@dataclass\nclass U:\n    age: int\nprint(U(age='thirty').age)</code></pre>",
    "options": [
      "<code>thirty</code> (no check)",
      "Raises <code>TypeError</code>",
      "Raises <code>ValidationError</code>",
      "Coerces to integer <code>30</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p><code>@dataclass</code> treats annotations as documentation/metadata only; it performs zero runtime validation or coercion.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use Pydantic <code>BaseModel</code> when parsing untrusted external data.</p>"
  },
  {
    "id": "py_d8_e4",
    "topic": "Day 8: Dataclasses & Protocols",
    "grade": "Day 8 • Easy",
    "question": "Which helper creates a modified copy of a <code>frozen=True</code> dataclass without mutating the original?",
    "options": [
      "<code>dataclasses.update()</code>",
      "<code>dataclasses.clone()</code>",
      "<code>dataclasses.replace()</code>",
      "<code>dataclasses.mutate()</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p><code>dataclasses.replace(obj, field=new_val)</code> constructs a brand-new instance with overrides applied and leaves <code>obj</code> unchanged.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Ideal for functional pipelines and immutable configuration updates.</p>"
  },
  {
    "id": "py_d9_e1",
    "topic": "Day 9: Type Hints & Exceptions",
    "grade": "Day 9 • Easy",
    "question": "Where does CPython store a function's type hints while ignoring them during bytecode execution?",
    "options": [
      "<code>__types__</code>",
      "<code>__hints__</code>",
      "<code>__annotations__</code>",
      "<code>__signatures__</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p>Python parses annotations into <code>fn.__annotations__</code> and does not enforce them during bytecode evaluation.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Run <code>mypy</code> or <code>pyright</code> in CI to enforce hints before deployment.</p>"
  },
  {
    "id": "py_d9_e2",
    "topic": "Day 9: Type Hints & Exceptions",
    "grade": "Day 9 • Easy",
    "question": "What does <code>NewType('PatientId', str)('P9')</code> return at runtime?",
    "options": [
      "Plain <code>str</code> <code>'P9'</code>.",
      "A <code>PatientId</code> wrapper.",
      "A 1-item tuple <code>('P9',)</code>.",
      "A frozen dataclass."
    ],
    "answerIndex": 0,
    "explanation": "<p><code>NewType</code> creates zero runtime overhead: calling it simply returns the underlying string unchanged, while Mypy tracks it as a distinct semantic type.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use <code>NewType</code> to prevent swapping same-type IDs across parameters.</p>"
  },
  {
    "id": "py_d9_e3",
    "topic": "Day 9: Type Hints & Exceptions",
    "grade": "Day 9 • Easy",
    "question": "Why should you avoid a bare <code>except:</code> clause in production Python code?",
    "options": [
      "Fails to parse on Python 3.12+.",
      "Runs slower than <code>try/finally</code>.",
      "Clears <code>__annotations__</code> dicts.",
      "Catches <code>KeyboardInterrupt</code> too."
    ],
    "answerIndex": 3,
    "explanation": "<p>Bare <code>except:</code> catches <code>BaseException</code> subclasses like <code>KeyboardInterrupt</code> and <code>SystemExit</code>, preventing graceful shutdown.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Catch specific errors or <code>except Exception as err:</code> instead.</p>"
  },
  {
    "id": "py_d9_e4",
    "topic": "Day 9: Type Hints & Exceptions",
    "grade": "Day 9 • Easy",
    "question": "In Python 3.10+, which modern hint replaces <code>Optional[float]</code>?",
    "options": [
      "<code>float?</code>",
      "<code>float | None</code>",
      "<code>Maybe[float]</code>",
      "<code>Union[float]</code>"
    ],
    "answerIndex": 1,
    "explanation": "<p>PEP 604 introduced <code>X | Y</code> union syntax, letting you write <code>float | None</code> without importing <code>Optional</code> from <code>typing</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Combine with built-in generics like <code>list[str]</code> and <code>dict[str, int]</code>.</p>"
  },
  {
    "id": "py_d10_e1",
    "topic": "Day 10: File I/O & Parsing",
    "grade": "Day 10 • Easy",
    "question": "What is the default buffer size of CPython's <code>BufferedReader</code> layer?",
    "options": [
      "<code>512</code> bytes",
      "<code>8 KiB</code> (8,192 B)",
      "<code>1 MiB</code> (1,048,576 B)",
      "<code>1</code> byte (unbuffered)"
    ],
    "answerIndex": 1,
    "explanation": "<p><code>io.DEFAULT_BUFFER_SIZE</code> is <code>8192</code> bytes (8 KiB), cutting OS user-to-kernel syscall switches dramatically.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Never read files one byte at a time unbuffered.</p>"
  },
  {
    "id": "py_d10_e2",
    "topic": "Day 10: File I/O & Parsing",
    "grade": "Day 10 • Easy",
    "question": "Why should production Python code always pass <code>encoding='utf-8'</code> explicitly to <code>open()</code>?",
    "options": [
      "Skips buffering overhead.",
      "Enables gzip auto-decode.",
      "Opens files read-only.",
      "Avoids OS locale drift."
    ],
    "answerIndex": 3,
    "explanation": "<p>Omitting <code>encoding</code> falls back to the OS locale default (e.g., <code>cp1252</code> on Windows vs. <code>UTF-8</code> on Linux), causing silent corruption or crashes.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Always declare <code>encoding='utf-8'</code> explicitly.</p>"
  },
  {
    "id": "py_d10_e3",
    "topic": "Day 10: File I/O & Parsing",
    "grade": "Day 10 • Easy",
    "question": "Which <code>json</code> function parses JSON directly from a <strong>string</strong> already in memory?",
    "options": [
      "<code>json.loads()</code>",
      "<code>json.load()</code>",
      "<code>json.dumps()</code>",
      "<code>json.dump()</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p>The trailing <code>s</code> stands for string: <code>json.loads()</code> parses a string/bytes, whereas <code>json.load()</code> reads from a file object.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use <code>dumps()</code>/<code>dump()</code> for serializing back out.</p>"
  },
  {
    "id": "py_d10_e4",
    "topic": "Day 10: File I/O & Parsing",
    "grade": "Day 10 • Easy",
    "question": "Which <code>gzip.open()</code> mode reads a <code>.fastq.gz</code> file as decoded UTF-8 <strong>text</strong> lines?",
    "options": [
      "<code>'rb'</code>",
      "<code>'wb'</code>",
      "<code>'rt'</code>",
      "<code>'wt'</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p>Plain <code>gzip.open()</code> defaults to binary <code>'rb'</code>. Pass <code>'rt'</code> with <code>encoding='utf-8'</code> to stream decoded strings line by line.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Pair with <code>'wt'</code> when writing compressed text.</p>"
  },
  {
    "id": "py_d11_e1",
    "topic": "Day 11: Concurrency, GIL & Asyncio",
    "grade": "Day 11 • Easy",
    "question": "Which executor gives true multi-core parallelism for pure Python CPU-bound loops (with GIL enabled)?",
    "options": [
      "<code>ThreadPoolExecutor</code>",
      "<code>asyncio.TaskGroup</code>",
      "<code>ProcessPoolExecutor</code>",
      "<code>itertools.batched</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p><code>ProcessPoolExecutor</code> spawns separate OS processes, each with its own Python heap and independent GIL, running CPU bytecode truly in parallel.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use threads only for I/O or GIL-releasing C extensions like NumPy.</p>"
  },
  {
    "id": "py_d11_e2",
    "topic": "Day 11: Concurrency, GIL & Asyncio",
    "grade": "Day 11 • Easy",
    "question": "What is the default GIL thread switch interval returned by <code>sys.getswitchinterval()</code>?",
    "options": [
      "<code>5</code> ms (<code>0.005</code> s)",
      "<code>50</code> ms (<code>0.05</code> s)",
      "<code>500</code> ms (<code>0.5</code> s)",
      "<code>1</code> s (<code>1.0</code> s)"
    ],
    "answerIndex": 0,
    "explanation": "<p>CPython requests a GIL handoff every <code>0.005</code> seconds (5 ms) so waiting threads stay responsive.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Blocking I/O releases the GIL immediately without waiting 5 ms.</p>"
  },
  {
    "id": "py_d11_e3",
    "topic": "Day 11: Concurrency, GIL & Asyncio",
    "grade": "Day 11 • Easy",
    "question": "Which <code>asyncio</code> helper runs blocking sync code (like <code>requests.get()</code>) without freezing the event loop?",
    "options": [
      "<code>asyncio.sleep()</code>",
      "<code>asyncio.gather()</code>",
      "<code>asyncio.Lock()</code>",
      "<code>asyncio.to_thread()</code>"
    ],
    "answerIndex": 3,
    "explanation": "<p><code>await asyncio.to_thread(fn, *args)</code> offloads synchronous blocking work to a background thread pool so the event loop keeps serving other tasks.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Prefer native async clients (like <code>httpx</code>/<code>asyncpg</code>) when available.</p>"
  },
  {
    "id": "py_d11_e4",
    "topic": "Day 11: Concurrency, GIL & Asyncio",
    "grade": "Day 11 • Easy",
    "question": "Which guard is mandatory when spawning processes with <code>ProcessPoolExecutor</code> on macOS/Windows (<code>spawn</code>)?",
    "options": [
      "<code>if sys.platform == 'darwin':</code>",
      "<code>if __name__ == '__main__':</code>",
      "<code>try: ... except SpawnError:</code>",
      "<code>with threading.Lock(): ...</code>"
    ],
    "answerIndex": 1,
    "explanation": "<p>Under <code>spawn</code>, every child process re-imports your module from scratch. Without the <code>__main__</code> guard, process creation recurses infinitely.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Always wrap multiprocessing entry points in <code>if __name__ == '__main__':</code>.</p>"
  },
  {
    "id": "py_d12_e1",
    "topic": "Day 12: Testing, Profiling & Packaging",
    "grade": "Day 12 • Easy",
    "question": "How does <code>pytest</code> produce rich value diffs from plain Python <code>assert a == b</code> statements?",
    "options": [
      "Bytecode disassembly",
      "AST assert rewriting",
      "Subclassing <code>TestCase</code>",
      "Runtime <code>eval()</code> loops"
    ],
    "answerIndex": 1,
    "explanation": "<p><code>pytest</code> intercepts test modules during import and rewrites <code>assert</code> nodes in the AST so failures print full sub-expression values.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Write clean plain asserts instead of legacy <code>self.assertEqual()</code>.</p>"
  },
  {
    "id": "py_d12_e2",
    "topic": "Day 12: Testing, Profiling & Packaging",
    "grade": "Day 12 • Easy",
    "question": "Which <code>pytest</code> fixture scope executes <strong>once</strong> per entire test suite run?",
    "options": [
      "<code>scope='function'</code>",
      "<code>scope='class'</code>",
      "<code>scope='module'</code>",
      "<code>scope='session'</code>"
    ],
    "answerIndex": 3,
    "explanation": "<p><code>session</code>-scoped fixtures run once for the whole suite (great for spinning up a shared test container or database), while <code>function</code> is the isolated default.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Share expensive read-only setup carefully without mutating shared state.</p>"
  },
  {
    "id": "py_d12_e3",
    "topic": "Day 12: Testing, Profiling & Packaging",
    "grade": "Day 12 • Easy",
    "question": "In modern Python packaging (PEP 621), which single file replaces <code>setup.py</code> for metadata and tool config?",
    "options": [
      "<code>pyproject.toml</code>",
      "<code>package.json</code>",
      "<code>setup.ini</code>",
      "<code>manifest.yaml</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p><code>pyproject.toml</code> centralizes build backends (<code>hatchling</code>), dependencies, <code>pytest</code>, <code>mypy</code>, and <code>ruff</code> settings in one standard file.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Read it programmatically on Python 3.11+ with stdlib <code>tomllib</code>.</p>"
  },
  {
    "id": "py_d12_e4",
    "topic": "Day 12: Testing, Profiling & Packaging",
    "grade": "Day 12 • Easy",
    "question": "Which stdlib module isolates and micro-benchmarks a small expression across thousands of iterations?",
    "options": [
      "<code>tracemalloc</code>",
      "<code>cProfile</code>",
      "<code>timeit</code>",
      "<code>pstats</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p><code>timeit</code> disables GC jitter during measurement and repeats snippets thousands of times for precise head-to-head timing.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use <code>cProfile</code> to locate bottlenecks, then <code>timeit</code> to verify your fix.</p>"
  },
  {
    "id": "py_d13_e1",
    "topic": "Day 13: Production Pipelines",
    "grade": "Day 13 • Easy",
    "question": "Which Linux memory metric do Kubernetes pods, cgroups, and SLURM enforce when triggering the OOM killer?",
    "options": [
      "<code>VSZ</code> (virtual space)",
      "<code>SWAP</code> (disk pages)",
      "<code>RSS</code> (physical RAM)",
      "<code>HEAP</code> (arena list)"
    ],
    "answerIndex": 2,
    "explanation": "<p>Schedulers enforce memory limits against Resident Set Size (RSS), the physical RAM pages currently mapped into the process, not virtual address space (VSZ).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> High VSZ from <code>mmap</code> is fine; high RSS triggers OOM kills.</p>"
  },
  {
    "id": "py_d13_e2",
    "topic": "Day 13: Production Pipelines",
    "grade": "Day 13 • Easy",
    "question": "What exit code indicates a process was killed by the Linux OOM killer sending <code>SIGKILL</code> (signal <code>9</code>)?",
    "options": [
      "<code>137</code> (<code>128 + 9</code>)",
      "<code>143</code> (<code>128 + 15</code>)",
      "<code>130</code> (<code>128 + 2</code>)",
      "<code>127</code> (not found)"
    ],
    "answerIndex": 0,
    "explanation": "<p>POSIX shells encode signal terminations as <code>128 + signal_number</code>, so <code>SIGKILL</code> (9) reports exit code <code>137</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Exit 137 almost always means peak RSS exceeded the container/job limit.</p>"
  },
  {
    "id": "py_d13_e3",
    "topic": "Day 13: Production Pipelines",
    "grade": "Day 13 • Easy",
    "question": "What standard Unix exit code corresponds to graceful shutdown after receiving <code>SIGTERM</code> (signal <code>15</code>)?",
    "options": [
      "<code>127</code> (<code>128 - 1</code>)",
      "<code>130</code> (<code>128 + 2</code>)",
      "<code>137</code> (<code>128 + 9</code>)",
      "<code>143</code> (<code>128 + 15</code>)"
    ],
    "answerIndex": 3,
    "explanation": "<p><code>128 + SIGTERM(15) = 143</code> tells orchestrators the job exited cleanly in response to a preemption/stop request.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Catch <code>SIGTERM</code>, flush safely, remove temp files, and exit <code>143</code>.</p>"
  },
  {
    "id": "py_d13_e4",
    "topic": "Day 13: Production Pipelines",
    "grade": "Day 13 • Easy",
    "question": "Which stdlib function deduplicates repeated categorical strings like <code>'chr1'</code> or <code>'PASS'</code> into one singleton?",
    "options": [
      "<code>str.dedupe()</code>",
      "<code>sys.intern()</code>",
      "<code>gc.freeze()</code>",
      "<code>os.replace()</code>"
    ],
    "answerIndex": 1,
    "explanation": "<p><code>sys.intern()</code> stores one canonical copy in CPython's intern table and returns pointers to that singleton for repeated low-cardinality strings.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Never intern unique UUIDs or unbounded user text.</p>"
  },
  {
    "id": "py_d14_e1",
    "topic": "Day 14: Python to Rust (PyO3)",
    "grade": "Day 14 • Easy",
    "question": "Which build tool compiles a Rust PyO3 crate and installs it directly into a Python virtual environment?",
    "options": [
      "<code>cargo-pip</code>",
      "<code>maturin</code>",
      "<code>rustc-whl</code>",
      "<code>setuptools-rs</code>"
    ],
    "answerIndex": 1,
    "explanation": "<p><code>maturin</code> is the standard PyO3 build backend: <code>maturin develop --release</code> compiles optimized Rust and installs it straight into your active venv.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Always include <code>--release</code> before benchmarking.</p>"
  },
  {
    "id": "py_d14_e2",
    "topic": "Day 14: Python to Rust (PyO3)",
    "grade": "Day 14 • Easy",
    "question": "In the 90/10 Python + Rust hybrid architecture, what stays in Python?",
    "options": [
      "SIMD tight loops",
      "Multi-core parse",
      "Zero-copy codecs",
      "API &amp; glue logic"
    ],
    "answerIndex": 3,
    "explanation": "<p>Python keeps high-leverage orchestration (CLI, FastAPI, tests, config), while Rust handles only the CPU-bound hot loop (as in <code>pydantic-core</code> and <code>polars</code>).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Keep public APIs Pythonic so callers adopt speedups effortlessly.</p>"
  },
  {
    "id": "py_d14_e3",
    "topic": "Day 14: Python to Rust (PyO3)",
    "grade": "Day 14 • Easy",
    "question": "Before writing custom PyO3 Rust code for slow JSON parsing, which drop-in library gave a measured <code>2.3x</code> FHIR R4 speedup?",
    "options": [
      "<code>orjson</code>",
      "<code>json5</code>",
      "<code>ujson2</code>",
      "<code>tomlkit</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p>Swapping stdlib <code>json.loads</code> for Rust-backed <code>orjson.loads</code> dropped 200k FHIR R4 parses from <code>441.3 ms</code> to <code>194.1 ms</code> with zero custom build steps.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Always try drop-in Rust-backed packages before maintaining custom FFI.</p>"
  },
  {
    "id": "py_d14_e4",
    "topic": "Day 14: Python to Rust (PyO3)",
    "grade": "Day 14 • Easy",
    "question": "Which Rust crate provides work-stealing multi-core parallelism inside a PyO3 extension?",
    "options": [
      "<code>serde</code>",
      "<code>tokio</code>",
      "<code>rayon</code>",
      "<code>clap</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p><code>rayon</code> turns sequential iterators into parallel work-stealing pipelines (<code>par_iter()</code>, <code>par_split()</code>) across all available CPU cores.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Pair <code>rayon</code> with <code>py.detach()</code> so the GIL stays released.</p>"
  }
];
