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
  },
  {
    "id": "py_d2_h1",
    "topic": "Day 2: Types, Mutability & Memory",
    "grade": "Day 2 • Hard",
    "question": "What happens when you run:<pre><code>t = (1, [2])\nt[1] += [3]</code></pre>",
    "options": [
      "Succeeds silently and sets <code>t = (1, [2, 3])</code>.",
      "Raises <code>TypeError</code> AND mutates <code>t</code>.",
      "Raises <code>TypeError</code> and leaves <code>t</code> untouched.",
      "Converts <code>t</code> automatically into a mutable list."
    ],
    "answerIndex": 1,
    "explanation": "<p><code>__iadd__</code> first extends the inner list to <code>[2, 3]</code> in place, <em>then</em> Python tries to reassign <code>t[1]</code>, which raises <code>TypeError</code> on the immutable tuple!</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Never use augmented assignment (<code>+=</code>) on mutable items inside tuples.</p>"
  },
  {
    "id": "py_d2_h2",
    "topic": "Day 2: Types, Mutability & Memory",
    "grade": "Day 2 • Hard",
    "question": "Under PEP 393, what happens to the memory footprint of a 1,000,000-character ASCII string when you append a single emoji (code point &gt; <code>0xFFFF</code>)?",
    "options": [
      "Only the last character uses 4 bytes; rest stays 1 B.",
      "String converts automatically to UTF-8 <code>bytes</code>.",
      "Python splits it into two separate heap chunks.",
      "The whole buffer widens from 1 B/char to 4 B/char."
    ],
    "answerIndex": 3,
    "explanation": "<p>PEP 393 picks one uniform character width per string object so indexing stays <code>O(1)</code>. One wide emoji promotes the entire string from 1 B/char to 4 B/char (~4 MB vs ~1 MB).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Be mindful of wide code points in giant in-memory text buffers.</p>"
  },
  {
    "id": "py_d2_h3",
    "topic": "Day 2: Types, Mutability & Memory",
    "grade": "Day 2 • Hard",
    "question": "Why does <code>sys.getsizeof([1, 2, 3])</code> return ~<strong>88 bytes</strong> instead of the real <strong>172 bytes</strong>?",
    "options": [
      "It ignores the 16-byte <code>PyObject</code> base header.",
      "Python compresses small integers down to 1 byte.",
      "It counts the outer pointer array only, not items.",
      "Integers inside lists live on CPU stack registers."
    ],
    "answerIndex": 2,
    "explanation": "<p><code>sys.getsizeof</code> is strictly shallow: it measures only the <code>PyListObject</code> plus 3 pointer slots (88 B), omitting the three 28-byte <code>PyLongObject</code>s (84 B).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use <code>tracemalloc</code> or a cycle-safe recursive walker for real memory usage.</p>"
  },
  {
    "id": "py_d2_h4",
    "topic": "Day 2: Types, Mutability & Memory",
    "grade": "Day 2 • Hard",
    "question": "Why can <code>hash((1, [2, 3]))</code> fail with <code>TypeError: unhashable type: 'list'</code> even though tuples are immutable?",
    "options": [
      "Only if all nested items are hashable too.",
      "Tuples containing integers are never hashable.",
      "Tuple hashing requires <code>@dataclass(frozen=True)</code>.",
      "Only 1-element tuples can be used as dict keys."
    ],
    "answerIndex": 0,
    "explanation": "<p>Because the inner list can mutate in place, its hash could change after insertion into a dict/set. Python recursively checks hashability of every element.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Immutability in Python is shallow; nested mutables break hashability.</p>"
  },
  {
    "id": "py_d3_h1",
    "topic": "Day 3: Collections & Data Structures",
    "grade": "Day 3 • Hard",
    "question": "How does CPython resolve hash collisions inside a <code>dict</code> without linked-list chaining?",
    "options": [
      "Rebuilds the entire dict into a red-black tree.",
      "Stores duplicate keys inside a nested Python list.",
      "Open addressing with perturb probing.",
      "Spills colliding buckets into an OS temp file."
    ],
    "answerIndex": 2,
    "explanation": "<p>CPython probes alternative array slots via <code>j = (5*j + 1 + perturb) % size</code>, right-shifting <code>perturb</code> each step to break clustering without linked-list pointers.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Open addressing keeps dict lookups cache-friendly in contiguous memory.</p>"
  },
  {
    "id": "py_d3_h2",
    "topic": "Day 3: Collections & Data Structures",
    "grade": "Day 3 • Hard",
    "question": "Why does <code>bisect.insort(sorted_list, x)</code> still run in <strong>O(N)</strong> overall even though binary search is <strong>O(log N)</strong>?",
    "options": [
      "Inserting into a list shifts trailing pointers.",
      "<code>bisect</code> re-runs Timsort after every insert.",
      "Python checks hash uniqueness across every item.",
      "Binary search scans linearly on integers &gt; 256."
    ],
    "answerIndex": 0,
    "explanation": "<p>Finding the insertion index takes <code>O(log N)</code>, yet inserting into the middle of a contiguous array still requires <code>memmove</code> shifting trailing elements (<code>O(N)</code>).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use <code>bisect_left</code> on static sorted lists; use <code>heapq</code> for dynamic priority inserts.</p>"
  },
  {
    "id": "py_d3_h3",
    "topic": "Day 3: Collections & Data Structures",
    "grade": "Day 3 • Hard",
    "question": "What happens in RAM when you drain 100,000 items from a plain <code>list</code> using <code>while q: q.pop(0)</code>?",
    "options": [
      "Runs in O(N) total with zero pointer shifts.",
      "Uses a free list so each pop takes 1 CPU cycle.",
      "Raises <code>IndexError</code> after 62 consecutive pops.",
      "Runs in O(N^2) total shifting pointers each pop."
    ],
    "answerIndex": 3,
    "explanation": "<p>Every <code>pop(0)</code> shifts all remaining pointers left via <code>memmove</code>. Draining 100K items performs ~5 billion pointer copies vs. 100K O(1) ops with <code>deque.popleft()</code>!</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Never drain a large list from index 0 in a loop.</p>"
  },
  {
    "id": "py_d3_h4",
    "topic": "Day 3: Collections & Data Structures",
    "grade": "Day 3 • Hard",
    "question": "Which workload makes a plain <code>list</code> beat <code>collections.deque</code>?",
    "options": [
      "Popping items continuously from index 0.",
      "Frequent random middle indexing (<code>items[k]</code>).",
      "Bounded sliding window keeping last 500 events.",
      "Appending items continuously to both ends."
    ],
    "answerIndex": 1,
    "explanation": "<p><code>list[k]</code> is instant <code>O(1)</code> pointer arithmetic, whereas <code>deque[k]</code> walks doubly linked 62-slot blocks in <code>O(N)</code> for middle positions.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Random access &rarr; <code>list</code>; both-end queue &rarr; <code>deque</code>.</p>"
  },
  {
    "id": "py_d4_h1",
    "topic": "Day 4: Control Flow & Scopes",
    "grade": "Day 4 • Hard",
    "question": "Why is a list comprehension typically faster than a manual <code>for</code> loop calling <code>result.append(x)</code>?",
    "options": [
      "Uses <code>LIST_APPEND</code> opcode, skipping lookup.",
      "Runs iterations in parallel across CPU cores.",
      "Bypasses Python reference counting completely.",
      "Stores raw C ints without <code>PyObject</code> headers."
    ],
    "answerIndex": 0,
    "explanation": "<p>Comprehensions emit the dedicated <code>LIST_APPEND</code> bytecode pushing straight onto the C list array, skipping repeated <code>getattr(result, 'append')</code> lookups.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Prefer comprehensions for clean single-expression transforms.</p>"
  },
  {
    "id": "py_d4_h2",
    "topic": "Day 4: Control Flow & Scopes",
    "grade": "Day 4 • Hard",
    "question": "In <code>try / except / else / finally</code>, why should you place success-path parsing code inside <code>else:</code> instead of the bottom of <code>try:</code>?",
    "options": [
      "<code>else:</code> runs on a separate background thread.",
      "<code>finally:</code> skips running if <code>try:</code> succeeds.",
      "Avoids catching unrelated bugs in <code>except</code>.",
      "Python forbids calling functions inside <code>try:</code>."
    ],
    "answerIndex": 2,
    "explanation": "<p>Putting follow-up logic inside <code>else:</code> ensures only the exact risky operation is guarded by the <code>except</code> clause, preventing swallowed bugs.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Keep <code>try:</code> bodies as narrow as possible.</p>"
  },
  {
    "id": "py_d4_h3",
    "topic": "Day 4: Control Flow & Scopes",
    "grade": "Day 4 • Hard",
    "question": "How does Python's <code>nonlocal</code> keyword share a variable between an enclosing function and an inner closure at the C level?",
    "options": [
      "Copies the value into module-level <code>globals()</code>.",
      "Writes the variable to a temp file in <code>/tmp</code>.",
      "Freezes the variable inside <code>__defaults__</code>.",
      "Links both frames to a shared <code>PyCellObject</code>."
    ],
    "answerIndex": 3,
    "explanation": "<p>Both the enclosing frame and inner closure reference the same heap-allocated <code>PyCellObject</code>, keeping state alive after the outer function returns.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use <code>nonlocal</code> for tiny stateful factories instead of polluting globals.</p>"
  },
  {
    "id": "py_d4_h4",
    "topic": "Day 4: Control Flow & Scopes",
    "grade": "Day 4 • Hard",
    "question": "What happens in Python 3.10+ <code>match/case</code> when you write a bare unqualified name like <code>case ADMIN:</code>?",
    "options": [
      "Compares strictly against global constant <code>ADMIN</code>.",
      "Captures any value and binds it to <code>ADMIN</code>.",
      "Raises <code>SyntaxError</code> for missing quotes.",
      "Falls through directly into the next <code>case</code>."
    ],
    "answerIndex": 1,
    "explanation": "<p>An unqualified name in a pattern is a <em>capture variable</em>, matching everything and binding it! Use a dotted enum/namespace name (e.g., <code>Role.ADMIN</code>) to match a constant value.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Always qualify constants with a dot inside <code>match/case</code>.</p>"
  },
  {
    "id": "py_d5_h1",
    "topic": "Day 5: Functions, Closures & Decorators",
    "grade": "Day 5 • Hard",
    "question": "Where does <code>@functools.cached_property</code> store its computed value after the first access?",
    "options": [
      "Inside the function's <code>__defaults__</code> tuple.",
      "Inside a global thread-safe LRU dictionary.",
      "Directly inside <code>instance.__dict__</code>.",
      "Inside the class's read-only <code>__closure__</code>."
    ],
    "answerIndex": 2,
    "explanation": "<p>Writing straight into <code>instance.__dict__</code> lets subsequent reads bypass the descriptor completely with zero recomputation (and frees memory cleanly when the instance is GC'd).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Unlike <code>@lru_cache</code>, <code>@cached_property</code> is per-instance and NOT thread-safe.</p>"
  },
  {
    "id": "py_d5_h2",
    "topic": "Day 5: Functions, Closures & Decorators",
    "grade": "Day 5 • Hard",
    "question": "Why is decorating an ordinary instance method with <code>@functools.lru_cache</code> often a memory leak in long-running services?",
    "options": [
      "Shared cache holds <code>self</code> refs alive forever.",
      "Methods cannot accept hashable arguments safely.",
      "<code>lru_cache</code> disables cyclic GC on the module.",
      "Instance methods bypass <code>ob_refcnt</code> cleanup."
    ],
    "answerIndex": 0,
    "explanation": "<p>Because <code>self</code> is the first argument passed to an instance method, the function-level cache retains strong references to every instance ever called (until evicted or cleared).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use <code>@cached_property</code> for per-instance caching instead of <code>@lru_cache</code> on methods.</p>"
  },
  {
    "id": "py_d5_h3",
    "topic": "Day 5: Functions, Closures & Decorators",
    "grade": "Day 5 • Hard",
    "question": "What subtle bug happens if you write <code>def log(msg, ts=datetime.now()):</code> in Python?",
    "options": [
      "Raises <code>SyntaxError</code> on function calls.",
      "Freezes <code>ts</code> at import time for all calls.",
      "Evaluates <code>datetime.now()</code> twice per call.",
      "Converts <code>ts</code> to UTC only on odd calls."
    ],
    "answerIndex": 1,
    "explanation": "<p>Default expressions evaluate once when <code>def</code> executes. Every call omitting <code>ts</code> gets the stale module-import timestamp! Default to <code>None</code> and call <code>datetime.now()</code> inside the body.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Avoid both mutable defaults and dynamic calls in parameter defaults.</p>"
  },
  {
    "id": "py_d5_h4",
    "topic": "Day 5: Functions, Closures & Decorators",
    "grade": "Day 5 • Hard",
    "question": "Why do library authors place parameters before <code>/</code> (positional-only) in public Python APIs?",
    "options": [
      "Forces callers to pass keyword dicts explicitly.",
      "Makes parameters run without creating frames.",
      "Automatically caches return values per call.",
      "Allows renaming params without breaking callers."
    ],
    "answerIndex": 3,
    "explanation": "<p>Because callers cannot reference positional-only parameters by name, library maintainers can freely rename them later as a non-breaking change.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Positional-only protects rename freedom; keyword-only protects call-site clarity.</p>"
  },
  {
    "id": "py_d6_h1",
    "topic": "Day 6: Iterators & Generators",
    "grade": "Day 6 • Hard",
    "question": "In <code>@contextlib.contextmanager</code>, why must you wrap <code>yield</code> inside <code>try: yield finally: cleanup()</code>?",
    "options": [
      "Generators forbid <code>return</code> without <code>try</code>.",
      "Python skips <code>yield</code> unless inside <code>finally</code>.",
      "<code>with</code> blocks swallow all exceptions silently.",
      "Exceptions in <code>with</code> skip code after <code>yield</code>."
    ],
    "answerIndex": 3,
    "explanation": "<p>Exceptions raised inside the caller's <code>with</code> block are thrown straight into the paused <code>yield</code> point. Without <code>try/finally</code>, cleanup code after <code>yield</code> never executes!</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Always wrap <code>@contextmanager</code> yields in <code>try/finally</code>.</p>"
  },
  {
    "id": "py_d6_h2",
    "topic": "Day 6: Iterators & Generators",
    "grade": "Day 6 • Hard",
    "question": "How does <code>yield from sub()</code> improve on <code>for x in sub(): yield x</code>?",
    "options": [
      "Runs <code>sub()</code> inside a separate OS process.",
      "Delegates <code>send()</code>, <code>throw()</code>, &amp; <code>close()</code> directly.",
      "Materializes <code>sub()</code> into a tuple for speed.",
      "Prevents <code>StopIteration</code> from ever being raised."
    ],
    "answerIndex": 1,
    "explanation": "<p><code>yield from</code> (PEP 380) establishes a direct two-way channel between caller and sub-generator, forwarding values, sent payloads, exceptions, and close signals.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Prefer <code>yield from</code> whenever chaining or flattening sub-generators.</p>"
  },
  {
    "id": "py_d6_h3",
    "topic": "Day 6: Iterators & Generators",
    "grade": "Day 6 • Hard",
    "question": "What exception does <code>gen.close()</code> inject into a suspended generator frame to run cleanup blocks?",
    "options": [
      "<code>GeneratorExit</code>",
      "<code>StopIteration</code>",
      "<code>KeyboardInterrupt</code>",
      "<code>StopAsyncIteration</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p><code>GeneratorExit</code> unwinds the suspended frame so <code>finally:</code> blocks release files or sockets cleanly. Yielding again while handling it raises <code>RuntimeError</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Never yield inside a <code>finally</code> block triggered by <code>GeneratorExit</code>.</p>"
  },
  {
    "id": "py_d6_h4",
    "topic": "Day 6: Iterators & Generators",
    "grade": "Day 6 • Hard",
    "question": "What happens if you iterate an <code>async def</code> generator using a normal <code>for x in agen():</code> loop?",
    "options": [
      "Blocks the thread and returns values normally.",
      "Skips every <code>await</code> statement silently.",
      "Raises <code>TypeError</code> (not iterable).",
      "Converts it into a regular list automatically."
    ],
    "answerIndex": 2,
    "explanation": "<p>Async generators implement <code>__aiter__</code> / <code>__anext__</code> (not <code>__iter__</code> / <code>__next__</code>), so they must be consumed with <code>async for</code> inside an <code>async def</code> coroutine.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Match <code>async def + yield</code> strictly with <code>async for</code>.</p>"
  },
  {
    "id": "py_d7_h1",
    "topic": "Day 7: OOP, Dunders & Protocols",
    "grade": "Day 7 • Hard",
    "question": "In diamond <code>class D(B, C)</code> where both <code>B</code> and <code>C</code> subclass <code>A</code> and every class calls <code>super().setup()</code>, what is the call order?",
    "options": [
      "<code>D, B, A, C, A</code> (twice)",
      "<code>D, C, B, A</code> (reverse)",
      "<code>A, B, C, D</code> (base first)",
      "<code>D, B, C, A</code> (once each)"
    ],
    "answerIndex": 3,
    "explanation": "<p>C3 linearization produces <code>[D, B, C, A, object]</code>. Cooperative <code>super()</code> walks that exact list so <code>A.setup()</code> runs once.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Inspect any class's lookup order with <code>cls.__mro__</code>.</p>"
  },
  {
    "id": "py_d7_h2",
    "topic": "Day 7: OOP, Dunders & Protocols",
    "grade": "Day 7 • Hard",
    "question": "What happens when you instantiate a subclass of <code>abc.ABC</code> that omits one <code>@abstractmethod</code>?",
    "options": [
      "Raises <code>TypeError</code> on init.",
      "Fails at class load time.",
      "Runs until method is called.",
      "Logs warning and binds <code>pass</code>."
    ],
    "answerIndex": 0,
    "explanation": "<p>Python lets the incomplete class definition succeed, then raises <code>TypeError: Can't instantiate abstract class...</code> when you try to construct it.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use <code>abc.ABC</code> for runtime checks and <code>typing.Protocol</code> for static structural checks.</p>"
  },
  {
    "id": "py_d7_h3",
    "topic": "Day 7: OOP, Dunders & Protocols",
    "grade": "Day 7 • Hard",
    "question": "With <code>class P: __slots__ = ('x',)</code>, what happens on <code>p = P(); p.y = 2</code>?",
    "options": [
      "Creates <code>p.__dict__</code> lazily.",
      "Overwrites slot <code>x</code> with <code>2</code>.",
      "Raises <code>AttributeError</code>.",
      "Ignores assignment silently."
    ],
    "answerIndex": 2,
    "explanation": "<p>Slotted classes without <code>'__dict__'</code> in <code>__slots__</code> forbid arbitrary new attributes and raise <code>AttributeError</code> immediately.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Free typo detection plus major RAM savings in one feature.</p>"
  },
  {
    "id": "py_d7_h4",
    "topic": "Day 7: OOP, Dunders & Protocols",
    "grade": "Day 7 • Hard",
    "question": "If a singleton <code>__new__</code> returns the existing instance of the same class, what happens on the second call <code>S('DB')</code>?",
    "options": [
      "Skips <code>__init__</code> automatically.",
      "Runs <code>__init__</code> again on it.",
      "Raises <code>RuntimeError</code> on reuse.",
      "Returns a shallow copy instead."
    ],
    "answerIndex": 1,
    "explanation": "<p>Whenever <code>__new__</code> returns an instance of <code>cls</code>, Python still invokes <code>__init__</code>, overwriting fields unless guarded by an initialized flag.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> In Python, a module-level instance is usually cleaner than a singleton class.</p>"
  },
  {
    "id": "py_d8_h1",
    "topic": "Day 8: Dataclasses & Protocols",
    "grade": "Day 8 • Hard",
    "question": "On <code>@dataclass(frozen=True) class C: items: list</code>, what happens if you run <code>c.items.append(4)</code>?",
    "options": [
      "Succeeds; inner list mutates.",
      "Raises <code>FrozenInstanceError</code>.",
      "Raises <code>TypeError</code> on append.",
      "Silently ignores the append."
    ],
    "answerIndex": 0,
    "explanation": "<p><code>frozen=True</code> only locks field reassignment (<code>c.items = ...</code>). Nested mutable objects like lists can still be mutated in-place.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use <code>tuple</code> or <code>frozenset</code> for true deep immutability and hashability.</p>"
  },
  {
    "id": "py_d8_h2",
    "topic": "Day 8: Dataclasses & Protocols",
    "grade": "Day 8 • Hard",
    "question": "What happens when a child <code>@dataclass</code> adds a required field while its parent <code>@dataclass</code> has a defaulted field?",
    "options": [
      "Reorders required args first.",
      "Assigns <code>None</code> as default.",
      "Raises <code>TypeError</code> (bad order).",
      "Drops parent's default value."
    ],
    "answerIndex": 2,
    "explanation": "<p>Dataclasses concatenate <code>[parent fields] + [child fields]</code> in <code>__init__</code>, violating Python's rule that non-default parameters cannot follow default ones.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Fix cleanly with <code>@dataclass(kw_only=True)</code> on Python 3.10+.</p>"
  },
  {
    "id": "py_d8_h3",
    "topic": "Day 8: Dataclasses & Protocols",
    "grade": "Day 8 • Hard",
    "question": "How does <code>typing.Protocol</code> differ from <code>abc.ABC</code>?",
    "options": [
      "Requires explicit subclassing.",
      "Uses structural duck typing.",
      "Disables static mypy checks.",
      "Forces <code>__slots__</code> layout."
    ],
    "answerIndex": 1,
    "explanation": "<p><code>Protocol</code> (PEP 544) lets any class with matching attributes/methods satisfy the type without inheriting from it.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Add <code>@runtime_checkable</code> only if you truly need runtime <code>isinstance()</code> checks.</p>"
  },
  {
    "id": "py_d8_h4",
    "topic": "Day 8: Dataclasses & Protocols",
    "grade": "Day 8 • Hard",
    "question": "Which Python 3.10+ flag fixes the dataclass inheritance ordering <code>TypeError</code> while keeping the child field required?",
    "options": [
      "<code>order=True</code>",
      "<code>unsafe_hash=True</code>",
      "<code>slots=True</code>",
      "<code>kw_only=True</code>"
    ],
    "answerIndex": 3,
    "explanation": "<p><code>kw_only=True</code> turns the child's generated fields into keyword-only arguments, completely avoiding positional default ordering conflicts.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Keyword-only constructors also make call sites clearer.</p>"
  },
  {
    "id": "py_d9_h1",
    "topic": "Day 9: Type Hints & Exceptions",
    "grade": "Day 9 • Hard",
    "question": "What does <code>raise PermissionError('Denied') from None</code> do to the exception traceback?",
    "options": [
      "Suppresses inner context.",
      "Re-raises the inner error.",
      "Deletes PermissionError.",
      "Forces a <code>SyntaxError</code>."
    ],
    "answerIndex": 0,
    "explanation": "<p><code>from None</code> sets <code>__cause__ = None</code> and <code>__suppress_context__ = True</code>, hiding low-level internal details from callers and logs.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Useful when sanitizing secrets or internal vault errors at API edges.</p>"
  },
  {
    "id": "py_d9_h2",
    "topic": "Day 9: Type Hints & Exceptions",
    "grade": "Day 9 • Hard",
    "question": "Why does <code>def wrapper(*args, **kwargs)</code> weaken static type checking on decorated functions?",
    "options": [
      "Strips <code>__annotations__</code>.",
      "Blocks <code>functools.wraps()</code>.",
      "Loses original signature.",
      "Forces return type <code>None</code>."
    ],
    "answerIndex": 2,
    "explanation": "<p>Without <code>ParamSpec</code>, Mypy sees the decorated callable as accepting arbitrary <code>(*args: Any, **kwargs: Any)</code>, losing parameter checking at call sites.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Pair <code>@functools.wraps</code> (runtime) with <code>ParamSpec</code> (static).</p>"
  },
  {
    "id": "py_d9_h3",
    "topic": "Day 9: Type Hints & Exceptions",
    "grade": "Day 9 • Hard",
    "question": "What does <code>TypeGuard[list[str]]</code> let you express that plain <code>isinstance()</code> cannot?",
    "options": [
      "Mutate tuples in-place.",
      "Speed up loops by 2x.",
      "Skip importing <code>typing</code>.",
      "Narrow element types."
    ],
    "answerIndex": 3,
    "explanation": "<p><code>isinstance()</code> checks only the outer container (<code>list</code>); <code>TypeGuard[list[str]]</code> lets a custom predicate prove the inner element types to Mypy.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Combine with <code>all(isinstance(x, str) for x in val)</code> for safe narrowing.</p>"
  },
  {
    "id": "py_d9_h4",
    "topic": "Day 9: Type Hints & Exceptions",
    "grade": "Day 9 • Hard",
    "question": "Why is <code>typing.Self</code> (Python 3.11+) important for fluent builder methods returning <code>self</code>?",
    "options": [
      "Makes objects immutable.",
      "Keeps subclass return type.",
      "Avoids heap allocation entirely.",
      "Replaces <code>__init__</code> completely."
    ],
    "answerIndex": 1,
    "explanation": "<p>Returning <code>Self</code> ensures that calling a base builder method on a subclass preserves the subclass type for subsequent chained calls.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Import <code>Self</code> from <code>typing_extensions</code> on Python 3.9/3.10.</p>"
  },
  {
    "id": "py_d10_h1",
    "topic": "Day 10: File I/O & Parsing",
    "grade": "Day 10 • Hard",
    "question": "What is the exact layer order of CPython's text file stack from user code down to the OS kernel?",
    "options": [
      "<code>TextIOWrapper &rarr; BufferedReader &rarr; FileIO</code>",
      "<code>FileIO &rarr; TextIOWrapper &rarr; BufferedReader</code>",
      "<code>BufferedReader &rarr; FileIO &rarr; TextIOWrapper</code>",
      "<code>TextIOWrapper &rarr; FileIO &rarr; BufferedReader</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p><code>TextIOWrapper</code> decodes UTF-8, <code>BufferedReader</code> batches 8 KiB reads in C, and <code>FileIO</code> invokes the raw OS file-descriptor syscalls.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Binary mode skips <code>TextIOWrapper</code> entirely.</p>"
  },
  {
    "id": "py_d10_h2",
    "topic": "Day 10: File I/O & Parsing",
    "grade": "Day 10 • Hard",
    "question": "Why must the temp file for an atomic write live in the <strong>same directory</strong> as the target file?",
    "options": [
      "Enables faster UTF-8 mode.",
      "Allows gzip compression.",
      "Same mount enables atomic swap.",
      "Grants root write permissions."
    ],
    "answerIndex": 2,
    "explanation": "<p>Renames across different filesystems/mounts fail with <code>EXDEV</code> and cannot happen atomically. Same directory guarantees a single atomic rename syscall.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Always pass <code>dir=target_path.parent</code> to <code>tempfile.mkstemp()</code>.</p>"
  },
  {
    "id": "py_d10_h3",
    "topic": "Day 10: File I/O & Parsing",
    "grade": "Day 10 • Hard",
    "question": "Why is <code>os.replace(tmp, target)</code> preferred over <code>Path.rename(target)</code> for cross-platform atomic writes?",
    "options": [
      "Compresses bytes automatically.",
      "Atomic overwrite on Win + POSIX.",
      "Calls <code>fsync()</code> automatically.",
      "Works across separate disks."
    ],
    "answerIndex": 1,
    "explanation": "<p>On Windows, <code>Path.rename()</code> fails if the target already exists; <code>os.replace()</code> atomically replaces existing targets across both Windows and POSIX.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Standardize on <code>os.replace()</code> for every atomic write helper.</p>"
  },
  {
    "id": "py_d10_h4",
    "topic": "Day 10: File I/O & Parsing",
    "grade": "Day 10 • Hard",
    "question": "What happens if another process reads a newly written file before the 8 KiB buffer fills, closes, or calls <code>f.flush()</code>?",
    "options": [
      "OS auto-flushes every byte.",
      "Raises <code>BlockingIOError</code>.",
      "Reader gets corrupt UTF-8.",
      "File looks empty or stale."
    ],
    "answerIndex": 3,
    "explanation": "<p>Small writes stay inside CPython's user-space <code>BufferedWriter</code> RAM buffer until flushed or closed, making them invisible to other processes.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Flush explicitly before handing a path to subprocesses.</p>"
  },
  {
    "id": "py_d11_h1",
    "topic": "Day 11: Concurrency, GIL & Asyncio",
    "grade": "Day 11 • Hard",
    "question": "Roughly how much memory overhead does one <code>asyncio</code> task use compared to an OS thread stack?",
    "options": [
      "~8 MB vs ~2 KiB thread",
      "~2 KiB vs ~8 MB thread",
      "Identical (~4 MB each)",
      "~50 MB per async task"
    ],
    "answerIndex": 1,
    "explanation": "<p>Coroutines are tiny heap frame objects (~2 KiB), whereas OS threads reserve multi-megabyte stacks (~8 MB), letting asyncio hold tens of thousands of sockets.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Asyncio scales I/O concurrency orders of magnitude past threads.</p>"
  },
  {
    "id": "py_d11_h2",
    "topic": "Day 11: Concurrency, GIL & Asyncio",
    "grade": "Day 11 • Hard",
    "question": "What happens if you call <code>time.sleep(2)</code> directly inside an <code>async def</code> coroutine?",
    "options": [
      "Freezes whole event loop.",
      "Pauses only that coroutine.",
      "Raises <code>RuntimeError</code> right away.",
      "Auto-converts to async sleep."
    ],
    "answerIndex": 0,
    "explanation": "<p><code>time.sleep()</code> blocks the single event-loop OS thread directly, stalling every other concurrent coroutine until it returns. Always use <code>await asyncio.sleep(2)</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Never call blocking sync functions directly inside coroutines.</p>"
  },
  {
    "id": "py_d11_h3",
    "topic": "Day 11: Concurrency, GIL & Asyncio",
    "grade": "Day 11 • Hard",
    "question": "Which module lets two worker processes read and write the <strong>same physical RAM bytes</strong> with zero <code>pickle</code> copy?",
    "options": [
      "<code>multiprocessing.PipeQueue</code>",
      "<code>concurrent.futures.Shared</code>",
      "<code>multiprocessing.shared_memory</code>",
      "<code>threading.local_storage</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p><code>shared_memory.SharedMemory</code> maps one shared OS memory segment into multiple process address spaces with zero serialization overhead.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Remember to call both <code>close()</code> and <code>unlink()</code> when finished.</p>"
  },
  {
    "id": "py_d11_h4",
    "topic": "Day 11: Concurrency, GIL & Asyncio",
    "grade": "Day 11 • Hard",
    "question": "In <code>multiprocessing.shared_memory</code>, what does <code>shm.unlink()</code> do that <code>shm.close()</code> alone does NOT?",
    "options": [
      "Flushes dirty Python dicts.",
      "Terminates child worker PIDs.",
      "Re-enables the global GIL.",
      "Frees the OS shared block."
    ],
    "answerIndex": 3,
    "explanation": "<p><code>close()</code> only detaches one process's view of the mapping; <code>unlink()</code> requests the OS to delete and free the shared memory block itself.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Call <code>unlink()</code> exactly once from the owning/coordinator process.</p>"
  },
  {
    "id": "py_d12_h1",
    "topic": "Day 12: Testing, Profiling & Packaging",
    "grade": "Day 12 • Hard",
    "question": "If <code>my_service.py</code> runs <code>from requests import get</code>, where MUST <code>@patch(...)</code> target?",
    "options": [
      "<code>'requests.get'</code>",
      "<code>'my_service.get'</code>",
      "<code>'builtins.get'</code>",
      "<code>'http.client.get'</code>"
    ],
    "answerIndex": 1,
    "explanation": "<p>Always patch where the name is <em>looked up</em>, not where it is defined. <code>from requests import get</code> binds a local reference inside <code>my_service.__dict__</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Pass <code>autospec=True</code> to catch signature mismatches on mocks.</p>"
  },
  {
    "id": "py_d12_h2",
    "topic": "Day 12: Testing, Profiling & Packaging",
    "grade": "Day 12 • Hard",
    "question": "What does <code>hypothesis</code> automatically do when it discovers a giant random input that fails a test?",
    "options": [
      "Skips the failing input.",
      "Disables that assertion.",
      "Pads input with zeroes.",
      "Shrinks to minimal case."
    ],
    "answerIndex": 3,
    "explanation": "<p>Shrinking simplifies massive failing inputs down to the smallest counterexample and saves it locally so future runs replay it automatically.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Great for testing round-trip parsers and numeric invariants.</p>"
  },
  {
    "id": "py_d12_h3",
    "topic": "Day 12: Testing, Profiling & Packaging",
    "grade": "Day 12 • Hard",
    "question": "A test calls <code>f(5)</code> on:<pre><code>def f(x):\n    res = 'non-pos'\n    if x &gt; 0:\n        res = 'pos'\n    return res</code></pre>What are line vs. branch coverage?",
    "options": [
      "100% line, 50% branch",
      "50% line, 100% branch",
      "100% line, 100% branch",
      "67% line, 67% branch"
    ],
    "answerIndex": 0,
    "explanation": "<p>Every executable line runs for <code>x = 5</code> (100% line coverage), yet the <code>False</code> branch of <code>if x &gt; 0</code> never executes (50% branch coverage).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Always enable <code>--cov-branch</code> in CI so untested <code>if</code> False paths surface immediately.</p>"
  },
  {
    "id": "py_d12_h4",
    "topic": "Day 12: Testing, Profiling & Packaging",
    "grade": "Day 12 • Hard",
    "question": "Which built-in Python profiler tracks <strong>heap memory allocations by line number</strong> to hunt leaks?",
    "options": [
      "<code>cProfile</code>",
      "<code>timeit</code>",
      "<code>tracemalloc</code>",
      "<code>line_profiler</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p><code>tracemalloc</code> snapshots Python memory blocks and attributes bytes back to exact source files and lines, pinpointing memory leaks fast.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Combine with <code>cProfile</code> (CPU) for full performance visibility.</p>"
  },
  {
    "id": "py_d13_h1",
    "topic": "Day 13: Production Pipelines",
    "grade": "Day 13 • Hard",
    "question": "Why can a single tiny living object keep an entire <code>256 KB</code> <code>pymalloc</code> arena pinned inside process RSS?",
    "options": [
      "Frees only when all pools empty.",
      "<code>del</code> marks arenas locked forever.",
      "<code>gc.collect()</code> skips small pools.",
      "OS refuses 256 KB free requests."
    ],
    "answerIndex": 0,
    "explanation": "<p>A 256 KB arena returns to the OS only when every single 4 KB pool inside it is completely empty. One surviving object pins the whole arena.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Stream in <code>O(1)</code> rather than spiking heap memory then calling <code>gc.collect()</code>.</p>"
  },
  {
    "id": "py_d13_h2",
    "topic": "Day 13: Production Pipelines",
    "grade": "Day 13 • Hard",
    "question": "Can a Python signal handler catch <code>SIGKILL</code> (sent by the OOM killer) to flush buffers before dying?",
    "options": [
      "Yes, via <code>signal.signal()</code>.",
      "Yes, inside a <code>finally:</code> block.",
      "No; <code>SIGKILL</code> is uncatchable.",
      "Only inside <code>asyncio</code> tasks."
    ],
    "answerIndex": 2,
    "explanation": "<p>The kernel handles <code>SIGKILL</code> immediately without delivering it to the process. No handler, <code>try/finally</code>, or buffer flush ever runs.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use atomic temp-file writes so even sudden <code>SIGKILL</code> leaves old files intact.</p>"
  },
  {
    "id": "py_d13_h3",
    "topic": "Day 13: Production Pipelines",
    "grade": "Day 13 • Hard",
    "question": "Why should production pipelines use stdlib <code>logging</code> instead of <code>print()</code>?",
    "options": [
      "<code>print()</code> blocks <code>SIGTERM</code> signals.",
      "No timestamps/levels &amp; interleaves.",
      "<code>print()</code> leaks 4 KB memory pools.",
      "Fails on non-ASCII UTF-8 strings."
    ],
    "answerIndex": 1,
    "explanation": "<p><code>logging</code> provides ISO timestamps, severity levels, PIDs, dynamic filtering, and avoids raw interleaved stdout lines across threads/processes.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Format logs consistently for automated cluster ingestion.</p>"
  },
  {
    "id": "py_d13_h4",
    "topic": "Day 13: Production Pipelines",
    "grade": "Day 13 • Hard",
    "question": "When comparing two strings both returned by <code>sys.intern()</code>, what complexity does <code>a is b</code> achieve?",
    "options": [
      "<code>O(n log n)</code> hash sort",
      "<code>O(n)</code> char-by-char scan",
      "<code>O(log n)</code> trie search",
      "<code>O(1)</code> pointer compare"
    ],
    "answerIndex": 3,
    "explanation": "<p>Because both strings point to the exact same canonical heap object, <code>is</code> executes a single pointer comparison instead of scanning characters.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use <code>is</code> only when you explicitly interned both operands.</p>"
  },
  {
    "id": "py_d14_h1",
    "topic": "Day 14: Python to Rust (PyO3)",
    "grade": "Day 14 • Hard",
    "question": "Why did PyO3 <code>batch(lines: Vec&lt;String&gt;)</code> run <em>slower</em> than per-line <code>parse_fhir_one(&amp;str)</code> on 200k FHIR R4 lines?",
    "options": [
      "Cloned 200k strings (69.5 MiB).",
      "Skipped <code>serde_json</code> SIMD.",
      "Held the GIL longer per line.",
      "Converted JSON to Python dicts."
    ],
    "answerIndex": 0,
    "explanation": "<p>Extracting <code>Vec&lt;String&gt;</code> allocates and copies 200,000 Rust heap strings (~69.5 MiB) before parsing even starts, wiping out batch savings. Borrowing a single <code>&amp;str</code> blob eliminated that copy completely.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Watch allocation counts across the FFI seam.</p>"
  },
  {
    "id": "py_d14_h2",
    "topic": "Day 14: Python to Rust (PyO3)",
    "grade": "Day 14 • Hard",
    "question": "What does the Rust compiler enforce inside a PyO3 <code>py.detach(|| { ... })</code> closure?",
    "options": [
      "All values must be <code>String</code>.",
      "Only one CPU core may execute.",
      "No Python objects may be used.",
      "Exceptions become panics only."
    ],
    "answerIndex": 2,
    "explanation": "<p>Because the thread no longer holds the GIL (or is detached from GC coordination), Rust's type system forbids touching Python-managed objects inside the closure.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Compile-time safety replaces subtle C-extension segfaults.</p>"
  },
  {
    "id": "py_d14_h3",
    "topic": "Day 14: Python to Rust (PyO3)",
    "grade": "Day 14 • Hard",
    "question": "Why do free-threaded Python <code>3.13t</code> and <code>3.14t</code> builds require separate wheels instead of one standard <code>abi3</code> wheel?",
    "options": [
      "Rust drops support for PEP 703.",
      "<code>abi3</code> targets GIL-enabled ABI.",
      "<code>maturin</code> lacks macOS ARM.",
      "<code>rayon</code> requires Python 3.15."
    ],
    "answerIndex": 1,
    "explanation": "<p>Standard limited API (<code>abi3</code>) assumes traditional GIL-enabled CPython ABI details; ship explicit <code>cp313t</code>/<code>cp314t</code> wheels alongside your <code>abi3</code> wheel.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Guard mutable <code>#[pyclass]</code> state with <code>Mutex</code> or <code>RwLock</code>.</p>"
  },
  {
    "id": "py_d14_h4",
    "topic": "Day 14: Python to Rust (PyO3)",
    "grade": "Day 14 • Hard",
    "question": "What does <code>#[serde(borrow)]</code> achieve when parsing FHIR R4 <code>Observation</code> JSON in Rust?",
    "options": [
      "Caches parsed JSON on disk.",
      "Auto-generates Python stubs.",
      "Converts floats to integers.",
      "Slices <code>&amp;'a str</code> with 0 copies."
    ],
    "answerIndex": 3,
    "explanation": "<p>Borrowing directly from the input buffer avoids allocating new Rust <code>String</code> objects for every <code>resourceType</code>, <code>status</code>, and interpretation code.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Lifetimes (<code>'a</code>) are Rust's superpower for zero-copy parsers.</p>"
  }
];
