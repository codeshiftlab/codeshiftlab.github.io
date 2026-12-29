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
  },
  {
    "id": "py_d2_v1",
    "topic": "Day 2: Types, Mutability & Memory",
    "grade": "Day 2 • Very Hard",
    "question": "How does <code>copy.deepcopy()</code> avoid infinite recursion when cloning a cyclic graph (<code>a.ref = b; b.ref = a</code>)?",
    "options": [
      "It silently drops back-edges after depth 100.",
      "It temporarily disables cyclic GC during cloning.",
      "It converts cyclic classes into flat JSON strings.",
      "It tracks visited object IDs in a memo dictionary."
    ],
    "answerIndex": 3,
    "explanation": "<p><code>deepcopy</code> passes a <code>memo</code> dict mapping original <code>id(obj)</code> to the newly constructed clone, immediately returning existing clones when cycles loop back.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use the same <code>seen: set[int]</code> pattern when writing custom graph walkers like <code>total_size()</code>.</p>"
  },
  {
    "id": "py_d2_v2",
    "topic": "Day 2: Types, Mutability & Memory",
    "grade": "Day 2 • Very Hard",
    "question": "You want a structured record usable as a dictionary key with type annotations, default values, and minimal boilerplate. Which choice fits best?",
    "options": [
      "<code>@dataclass(frozen=True)</code> with immutable fields.",
      "Plain <code>@dataclass</code> holding a mutable <code>list</code>.",
      "Regular Python <code>dict</code> with string keys only.",
      "Plain <code>bytearray</code> packed via raw struct offsets."
    ],
    "answerIndex": 0,
    "explanation": "<p><code>@dataclass(frozen=True)</code> auto-generates <code>__init__</code>, <code>__repr__</code>, <code>__eq__</code>, and <code>__hash__</code> (when all fields are hashable), making instances safe dictionary keys.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Reach for <code>namedtuple</code> when minimal tuple memory matters most; use frozen dataclasses for richer models.</p>"
  },
  {
    "id": "py_d2_v3",
    "topic": "Day 2: Types, Mutability & Memory",
    "grade": "Day 2 • Very Hard",
    "question": "Your code inspects <code>user_input</code> from an API form where <code>\"\"</code> means 'user cleared field' and <code>None</code> means 'field omitted'. Which check avoids a subtle bug?",
    "options": [
      "<code>if not user_input:</code> handles both identically.",
      "<code>if user_input is None:</code> vs <code>== \"\"</code> explicitly.",
      "<code>if bool(user_input) == False:</code> separates them.",
      "<code>if len(user_input) == 0:</code> returns <code>True</code> for <code>None</code>."
    ],
    "answerIndex": 1,
    "explanation": "<p>Both <code>None</code> and <code>\"\"</code> are falsy, so <code>if not user_input:</code> conflates two distinct semantics. Test <code>is None</code> and <code>== \"\"</code> explicitly.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Never use truthiness checks when <code>None</code>, <code>0</code>, and <code>\"\"</code> carry different business meanings.</p>"
  },
  {
    "id": "py_d2_v4",
    "topic": "Day 2: Types, Mutability & Memory",
    "grade": "Day 2 • Very Hard",
    "question": "You allocate <code>big = [i for i in range(100_000)]</code>. <code>sys.getsizeof(big)</code> reports ~<code>800 KiB</code>, yet RSS jumped ~<strong>3.5 MiB</strong>. Which built-in tool pinpoints the exact allocating line?",
    "options": [
      "<code>dis.dis()</code> on the enclosing module.",
      "<code>sys.intern()</code> on the list elements.",
      "<code>tracemalloc</code> grouped by <code>lineno</code>.",
      "<code>gc.collect()</code> printed in debug mode."
    ],
    "answerIndex": 2,
    "explanation": "<p><code>tracemalloc</code> hooks CPython's allocator directly, capturing all 100,000 <code>PyLongObject</code> allocations (~3.5 MiB) that shallow <code>sys.getsizeof(big)</code> misses.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Profile memory regressions with <code>tracemalloc</code> before guessing object sizes.</p>"
  },
  {
    "id": "py_d3_v1",
    "topic": "Day 3: Collections & Data Structures",
    "grade": "Day 3 • Very Hard",
    "question": "Why does Python's <strong>Timsort</strong> hit <strong>O(N)</strong> on nearly-sorted data while remaining stable and <strong>O(N log N)</strong> worst case?",
    "options": [
      "It skips comparing integers above 256.",
      "It hashes every element into dict buckets first.",
      "It delegates sorting to a background GPU thread.",
      "Merges existing sorted runs natively."
    ],
    "answerIndex": 3,
    "explanation": "<p>Timsort exploits natural ascending/descending runs already present in real-world data, combining insertion sort on short runs with smart merge passes.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Stability guarantees equal-key items keep their original order (enabling multi-pass sorts).</p>"
  },
  {
    "id": "py_d3_v2",
    "topic": "Day 3: Collections & Data Structures",
    "grade": "Day 3 • Very Hard",
    "question": "Which invariant MUST hold if you override both <code>__eq__</code> and <code>__hash__</code> on a custom class used as a dict key?",
    "options": [
      "<code>a == b</code> implies <code>id(a) == id(b)</code> always.",
      "<code>a == b</code> implies <code>hash(a) == hash(b)</code> always.",
      "<code>hash(a) == hash(b)</code> implies <code>a == b</code> always.",
      "<code>hash(a)</code> must return a new value per call."
    ],
    "answerIndex": 1,
    "explanation": "<p>Equal keys must produce identical hashes (and never mutate while stored). Hash collisions (<code>hash(a) == hash(b)</code> with <code>a != b</code>) are allowed and resolved via probing + <code>__eq__</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Breaking the equality-hash invariant causes 'invisible' keys sitting inside your dict.</p>"
  },
  {
    "id": "py_d3_v3",
    "topic": "Day 3: Collections & Data Structures",
    "grade": "Day 3 • Very Hard",
    "question": "Why does a small tuple (up to 20 items) allocate faster than a same-size list when created and discarded in a tight loop?",
    "options": [
      "Tuples are stored permanently inside CPU registers.",
      "Lists invoke <code>gc.collect()</code> on every pop.",
      "Inline block + small-tuple free list.",
      "Tuples skip incrementing <code>ob_refcnt</code> on bind."
    ],
    "answerIndex": 2,
    "explanation": "<p>Tuples need only 1 inline heap allocation (zero slack buffer) and CPython recycles destroyed tuples up to length 20 on an internal free list for instant reuse.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use tuples for short transient records inside hot loops.</p>"
  },
  {
    "id": "py_d3_v4",
    "topic": "Day 3: Collections & Data Structures",
    "grade": "Day 3 • Very Hard",
    "question": "What does <code>bisect.bisect([60, 70, 80, 90], 80)</code> return for grade-bucket lookup?",
    "options": [
      "<code>3</code> (index right after 80)",
      "<code>2</code> (exact index of 80)",
      "<code>4</code> (end of breakpoints list)",
      "<code>1</code> (index right before 70)"
    ],
    "answerIndex": 0,
    "explanation": "<p><code>bisect</code> (alias for <code>bisect_right</code>) places equal values to the <em>right</em> of existing matches, so <code>80</code> returns index <code>3</code> (<code>grades[3] == 'B'</code>), whereas <code>bisect_left</code> returns <code>2</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use <code>bisect_right</code> for inclusive lower-bound buckets like grade scales.</p>"
  },
  {
    "id": "py_d4_v1",
    "topic": "Day 4: Control Flow & Scopes",
    "grade": "Day 4 • Very Hard",
    "question": "How did Python 3.11 make non-throwing <code>try</code> blocks essentially <strong>zero-cost</strong> on the happy path?",
    "options": [
      "Deleted all <code>except</code> blocks from bytecode.",
      "Disabled stack trace generation in production.",
      "Ran <code>except</code> handlers inside a separate process.",
      "Replaced runtime setup with static unwind tables."
    ],
    "answerIndex": 3,
    "explanation": "<p>CPython 3.11+ uses static table-based exception metadata (similar to C++ DWARF tables), executing zero extra opcodes unless an exception actually fires.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> EAFP <code>try/except</code> is virtually free when errors are rare.</p>"
  },
  {
    "id": "py_d4_v2",
    "topic": "Day 4: Control Flow & Scopes",
    "grade": "Day 4 • Very Hard",
    "question": "You have 1,000 exact command strings mapping to handler functions. Why does a <code>dict</code> dispatch table beat a 1,000-branch <code>if/elif</code> chain?",
    "options": [
      "Dicts skip hashing strings longer than 4 bytes.",
      "One O(1) hash lookup vs. up to 1,000 checks.",
      "<code>if/elif</code> triggers cyclic GC on every branch.",
      "Dicts compile directly to x86 switch jump tables."
    ],
    "answerIndex": 1,
    "explanation": "<p><code>if/elif</code> scans sequentially in <code>O(N)</code>; a <code>dict[str, Callable]</code> dispatches in average <code>O(1)</code> regardless of command count.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Combine dispatch tables with <code>functools.partial</code> for pre-bound handler args.</p>"
  },
  {
    "id": "py_d4_v3",
    "topic": "Day 4: Control Flow & Scopes",
    "grade": "Day 4 • Very Hard",
    "question": "Inside a tight loop where 60% of keys are missing from a dict, which style is usually faster and why?",
    "options": [
      "LBYL (<code>if k in d</code>) avoids heavy exception overhead.",
      "EAFP (<code>try/except</code>) skips hashing keys on miss.",
      "<code>match/case</code> runs zero-cost C++ switch jumps.",
      "Both perform identically even at 100% miss rate."
    ],
    "answerIndex": 0,
    "explanation": "<p>EAFP shines when failures are rare. When misses happen 60% of the time, raising and unwinding exceptions costs far more than a cheap <code>in</code> check (or <code>d.get(k, default)</code>!).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Benchmark failure-heavy hot loops; <code>dict.get()</code> beats both.</p>"
  },
  {
    "id": "py_d4_v4",
    "topic": "Day 4: Control Flow & Scopes",
    "grade": "Day 4 • Very Hard",
    "question": "What does <code>[lambda val=i: val for i in range(3)]</code> store inside each lambda to fix late binding?",
    "options": [
      "A shared <code>PyCellObject</code> pointing to <code>range</code>.",
      "A copy of the enclosing module's <code>globals()</code>.",
      "The snapshot value in each lambda's <code>__defaults__</code>.",
      "A weak reference to the loop frame's <code>f_locals</code>."
    ],
    "answerIndex": 2,
    "explanation": "<p>Because default arguments evaluate at function creation time, each lambda stores its own <code>(0,)</code>, <code>(1,)</code>, and <code>(2,)</code> tuple inside <code>__defaults__</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Default args evaluate once at definition: a bug for <code>buf=[]</code>, a feature for early binding!</p>"
  },
  {
    "id": "py_d5_v1",
    "topic": "Day 5: Functions, Closures & Decorators",
    "grade": "Day 5 • Very Hard",
    "question": "Why should a custom class-based decorator call <code>functools.update_wrapper(self, func)</code> inside <code>__init__</code>?",
    "options": [
      "Copies metadata (<code>__name__</code>, <code>__doc__</code>) onto instance.",
      "Enables multi-core execution bypassing the GIL.",
      "Converts the class automatically to a generator.",
      "Clears expired timestamps inside <code>deque</code>."
    ],
    "answerIndex": 0,
    "explanation": "<p><code>update_wrapper</code> is the imperative equivalent of <code>@functools.wraps</code>, preserving original function identity on the callable decorator instance.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Combine <code>__call__</code> + <code>update_wrapper</code> when decorators need <code>.reset()</code> APIs.</p>"
  },
  {
    "id": "py_d5_v2",
    "topic": "Day 5: Functions, Closures & Decorators",
    "grade": "Day 5 • Very Hard",
    "question": "In a sliding-window <code>@rate_limit(max_calls, period)</code> decorator, why use <code>time.monotonic()</code> instead of <code>time.time()</code>?",
    "options": [
      "<code>time.monotonic()</code> returns formatted ISO-8601 strings.",
      "<code>time.time()</code> is unavailable on macOS and Linux.",
      "<code>time.monotonic()</code> counts CPU cycles inside C2 JIT.",
      "<code>time.time()</code> can jump backward on NTP sync."
    ],
    "answerIndex": 3,
    "explanation": "<p>Wall clocks (<code>time.time()</code>) jump forward or backward during NTP adjustments or DST glitches; <code>time.monotonic()</code> strictly moves forward for safe elapsed intervals.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Always measure durations, timeouts, and rate windows with monotonic clocks.</p>"
  },
  {
    "id": "py_d5_v3",
    "topic": "Day 5: Functions, Closures & Decorators",
    "grade": "Day 5 • Very Hard",
    "question": "When choosing between <code>@functools.cache</code> and <code>@functools.lru_cache(maxsize=1024)</code> on an API parsing user IDs, what risk does <code>@cache</code> carry?",
    "options": [
      "Returns stale entries randomly after 10 calls.",
      "Disables keyword-only parameters across the API.",
      "Unbounded growth can exhaust container memory.",
      "Throws <code>TypeError</code> on integer arguments &gt; 256."
    ],
    "answerIndex": 2,
    "explanation": "<p><code>@functools.cache</code> never evicts entries (equivalent to <code>maxsize=None</code>). On unbounded user IDs, RAM climbs monotonically until OOM-killed.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use <code>@cache</code> strictly for small bounded domains; use bounded <code>lru_cache</code> for live traffic.</p>"
  },
  {
    "id": "py_d5_v4",
    "topic": "Day 5: Functions, Closures & Decorators",
    "grade": "Day 5 • Very Hard",
    "question": "An inner callback captured inside a closure only needs one string <code>df_name</code>, yet keeps a 500 MB DataFrame alive in RAM. What is the clean fix?",
    "options": [
      "Call <code>gc.collect()</code> inside the callback body.",
      "Extract <code>name = df.name</code> before defining closure.",
      "Replace the closure with a recursive generator.",
      "Pass the DataFrame as a mutable default arg."
    ],
    "answerIndex": 1,
    "explanation": "<p>Capturing <code>df</code> directly puts the entire 500 MB object in the callback's <code>PyCellObject</code>. Extracting the tiny string <code>name = df.name</code> first lets the DataFrame free immediately.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Audit what long-lived closures capture; bind only the minimal data needed.</p>"
  },
  {
    "id": "py_d6_v1",
    "topic": "Day 6: Iterators & Generators",
    "grade": "Day 6 • Very Hard",
    "question": "Why does a 4-stage chained generator pipeline over 10 million records hold only ~<code>0.2 KiB</code> per stage instead of tens of megabytes?",
    "options": [
      "It writes intermediate lists to <code>/tmp</code> disk files.",
      "It compresses integers down to 1-bit flags.",
      "One item flows per pull; no lists are built.",
      "CPython runs all 4 stages inside a single CPU register."
    ],
    "answerIndex": 2,
    "explanation": "<p>Each stage receives an iterable, processes one item on demand, and yields immediately. Nothing buffers the full dataset, keeping RAM strictly <code>O(1)</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Compose pure generator stages whenever data exceeds RAM.</p>"
  },
  {
    "id": "py_d6_v2",
    "topic": "Day 6: Iterators & Generators",
    "grade": "Day 6 • Very Hard",
    "question": "Which compiler flag marks a compiled <code>PyCodeObject</code> as a generator function when CPython detects <code>yield</code>?",
    "options": [
      "<code>CO_GENERATOR</code> on <code>f_code.co_flags</code>",
      "<code>CO_ASYNC_WAIT</code> on <code>f_locals</code>",
      "<code>Py_LAZY_EXEC</code> on <code>ob_type</code>",
      "<code>GIL_RELEASE</code> on <code>f_globals</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p>Seeing <code>yield</code> sets <code>CO_GENERATOR</code> on the code object, telling CPython to return a paused <code>PyGenObject</code> on call instead of executing eagerly.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> One hidden <code>yield</code> anywhere inside a function turns the entire function into a generator!</p>"
  },
  {
    "id": "py_d6_v3",
    "topic": "Day 6: Iterators & Generators",
    "grade": "Day 6 • Very Hard",
    "question": "Why can keeping a reference to a paused generator unexpectedly leak gigabytes of RAM in production?",
    "options": [
      "Generators double their stack chunk on every yield.",
      "<code>PyGenObject</code> disables reference counting.",
      "<code>itertools</code> buffers all yielded values globally.",
      "Suspended <code>f_locals</code> stay pinned until closed/done."
    ],
    "answerIndex": 3,
    "explanation": "<p>While suspended, the generator retains its entire <code>f_locals</code> dictionary. Any huge objects bound to local variables stay alive until exhaustion, <code>close()</code>, or deletion.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Close abandoned generators explicitly (or use <code>contextlib.closing</code>).</p>"
  },
  {
    "id": "py_d6_v4",
    "topic": "Day 6: Iterators & Generators",
    "grade": "Day 6 • Very Hard",
    "question": "What happens inside a running <code>asyncio</code> event loop when an <code>async for</code> loop hits <code>await asyncio.sleep(0.01)</code> inside an async generator?",
    "options": [
      "The entire OS thread blocks for 10 ms idle.",
      "Only that coroutine pauses; other tasks run.",
      "<code>StopAsyncIteration</code> ends the loop early.",
      "Python spawns a new process for the next yield."
    ],
    "answerIndex": 1,
    "explanation": "<p><code>await</code> suspends just the coroutine (never the event-loop thread), allowing thousands of concurrent I/O streams to progress cleanly on one thread.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Async generators unlock smooth non-blocking streaming for WebSockets and async DB cursors.</p>"
  }
];
