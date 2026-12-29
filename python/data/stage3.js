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
  }
];
