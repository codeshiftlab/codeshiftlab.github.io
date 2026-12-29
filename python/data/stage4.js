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
  },
  {
    "id": "py_d7_v1",
    "topic": "Day 7: OOP, Dunders & Protocols",
    "grade": "Day 7 • Very Hard",
    "question": "In Python's <code>obj.attr</code> lookup chain, what takes HIGHEST precedence?",
    "options": [
      "Data descriptor on MRO.",
      "Entry in <code>obj.__dict__</code>.",
      "Non-data descriptor on type.",
      "Plain attribute on <code>object</code>."
    ],
    "answerIndex": 0,
    "explanation": "<p>CPython checks data descriptors on <code>type(obj).__mro__</code> <em>before</em> looking in <code>obj.__dict__</code>, letting <code>@property</code> setters and validators intercept every read/write.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Non-data descriptors (only <code>__get__</code>) lose to <code>obj.__dict__</code>.</p>"
  },
  {
    "id": "py_d7_v2",
    "topic": "Day 7: OOP, Dunders & Protocols",
    "grade": "Day 7 • Very Hard",
    "question": "What distinguishes a <strong>data descriptor</strong> from a <strong>non-data descriptor</strong>?",
    "options": [
      "Subclasses <code>object</code> directly.",
      "Stores values in <code>__slots__</code>.",
      "Defines <code>__set__</code> or <code>__delete__</code>.",
      "Decorated with <code>@classmethod</code>."
    ],
    "answerIndex": 2,
    "explanation": "<p>A data descriptor implements <code>__set__</code> or <code>__delete__</code> (alongside or without <code>__get__</code>). A non-data descriptor implements only <code>__get__</code> (like regular functions).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> That distinction drives both <code>@property</code> priority and <code>@cached_property</code> speed.</p>"
  },
  {
    "id": "py_d7_v3",
    "topic": "Day 7: OOP, Dunders & Protocols",
    "grade": "Day 7 • Very Hard",
    "question": "If a subclass defines <code>__slots__ = ('z',)</code> while inheriting from a parent without <code>__slots__</code>, what happens to memory?",
    "options": [
      "Parent fields are dropped.",
      "Raises <code>TypeError</code> at load.",
      "Converts parent to slots.",
      "Instances still get <code>__dict__</code>."
    ],
    "answerIndex": 3,
    "explanation": "<p>Because the parent class lacks <code>__slots__</code>, subclasses inherit a per-instance <code>__dict__</code> anyway, negating the memory optimization.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Every ancestor in a slotted hierarchy must declare <code>__slots__</code>.</p>"
  },
  {
    "id": "py_d7_v4",
    "topic": "Day 7: OOP, Dunders & Protocols",
    "grade": "Day 7 • Very Hard",
    "question": "When Python runs a <code>class</code> statement, which metaclass creates the live <code>PyTypeObject</code> on the heap by default?",
    "options": [
      "<code>object</code> (root class)",
      "<code>type</code> (default meta)",
      "<code>abc.ABCMeta</code> (meta)",
      "<code>super</code> (proxy type)"
    ],
    "answerIndex": 1,
    "explanation": "<p>Python executes the class body to build its namespace dict, then calls <code>type(name, bases, namespace)</code> to allocate the live class object on the heap.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> That is why <code>type(MyClass) is type</code> and <code>isinstance(MyClass, object)</code> are both <code>True</code>.</p>"
  },
  {
    "id": "py_d8_v1",
    "topic": "Day 8: Dataclasses & Protocols",
    "grade": "Day 8 • Very Hard",
    "question": "Why can <code>dataclasses.asdict(obj)</code> become a bottleneck inside ultra-hot serialization loops?",
    "options": [
      "Runs a JSON parser per call.",
      "Acquires a global GC lock.",
      "Compiles bytecode each call.",
      "Deep-copies nested fields."
    ],
    "answerIndex": 3,
    "explanation": "<p><code>asdict()</code> recursively deep-copies nested objects to decouple mutable state from the original instance. Direct dict literals avoid that overhead.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Build <code>{'id': obj.id}</code> manually on hot paths.</p>"
  },
  {
    "id": "py_d8_v2",
    "topic": "Day 8: Dataclasses & Protocols",
    "grade": "Day 8 • Very Hard",
    "question": "Roughly how much per-instance struct overhead does switching 1M 3-field records from <code>__dict__</code> to <code>slots=True</code> save?",
    "options": [
      "~5% (~8 MB saved)",
      "~68% (~100 MB saved)",
      "~100% (0 B per object)",
      "Increases RAM by ~20%"
    ],
    "answerIndex": 1,
    "explanation": "<p>Removing each instance's <code>__dict__</code> drops per-object overhead from roughly ~152 B to ~48 B, saving over 100 MB per million instances.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Profile real workloads with <code>tracemalloc</code> to confirm actual savings.</p>"
  },
  {
    "id": "py_d8_v3",
    "topic": "Day 8: Dataclasses & Protocols",
    "grade": "Day 8 • Very Hard",
    "question": "If a parent defines <code>__slots__ = ('x',)</code> and a child writes <code>class BadChild(Parent): pass</code>, what happens?",
    "options": [
      "Child regains a <code>__dict__</code>.",
      "Child inherits no attributes.",
      "Raises <code>TypeError</code> at load.",
      "Shares parent slot array."
    ],
    "answerIndex": 0,
    "explanation": "<p>Every subclass must declare <code>__slots__</code> (even <code>__slots__ = ()</code>) to prevent CPython from automatically attaching a new <code>__dict__</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Always verify with <code>hasattr(instance, '__dict__') == False</code>.</p>"
  },
  {
    "id": "py_d8_v4",
    "topic": "Day 8: Dataclasses & Protocols",
    "grade": "Day 8 • Very Hard",
    "question": "When should you prefer Pydantic <code>BaseModel</code> over standard-library <code>@dataclass</code>?",
    "options": [
      "Internal 1M-row compute.",
      "Tuple-unpackable points.",
      "API boundaries &amp; raw input.",
      "Zero-dependency CLI tools."
    ],
    "answerIndex": 2,
    "explanation": "<p>Pydantic validates, coerces, and serializes external data at runtime, catching malformed payloads at the API edge while keeping internal domain models lightweight with <code>@dataclass</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Validate once at the boundary; run fast dataclasses internally.</p>"
  },
  {
    "id": "py_d9_v1",
    "topic": "Day 9: Type Hints & Exceptions",
    "grade": "Day 9 • Very Hard",
    "question": "With <code>P = ParamSpec('P')</code> and <code>R = TypeVar('R')</code>, what annotation is required on a decorator's inner wrapper?",
    "options": [
      "<code>(*args: P, **kwargs: P) -&gt; R</code>",
      "<code>(*args: Any, **kwargs: P) -&gt; R</code>",
      "<code>(*args: P.args, **kwargs: P.kwargs) -&gt; R</code>",
      "<code>(*args: list[P], **kwargs: dict[P]) -&gt; R</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p>PEP 612 requires pairing <code>*args: P.args</code> and <code>**kwargs: P.kwargs</code> together so the full callable signature threads cleanly into the returned <code>Callable[P, R]</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Both annotations must always appear together.</p>"
  },
  {
    "id": "py_d9_v2",
    "topic": "Day 9: Type Hints & Exceptions",
    "grade": "Day 9 • Very Hard",
    "question": "What does <code>def add(a: int, b: int) -&gt; int: return a + b</code> return for <code>add('hi', '!')</code> in CPython?",
    "options": [
      "<code>'hi!'</code> (no check)",
      "Raises <code>TypeError</code> at call",
      "Raises <code>ValueError</code> at call",
      "Returns <code>None</code> with warning"
    ],
    "answerIndex": 0,
    "explanation": "<p>Type hints are erased during runtime execution; CPython executes <code>'hi' + '!'</code> dynamically and returns <code>'hi!'</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Never rely on type annotations alone for input sanitization.</p>"
  },
  {
    "id": "py_d9_v3",
    "topic": "Day 9: Type Hints & Exceptions",
    "grade": "Day 9 • Very Hard",
    "question": "Which exception attributes are set by <code>raise DomainError('x') from None</code> inside an <code>except KeyError:</code> block?",
    "options": [
      "<code>__cause__=KeyError</code>, <code>__suppress_context__=False</code>",
      "<code>__context__=None</code>, <code>__cause__=KeyError</code>",
      "<code>__traceback__=None</code>, <code>__suppress_context__=False</code>",
      "<code>__cause__=None</code>, <code>__suppress_context__=True</code>"
    ],
    "answerIndex": 3,
    "explanation": "<p><code>from None</code> leaves <code>__context__</code> intact internally while setting <code>__cause__ = None</code> and <code>__suppress_context__ = True</code> so Python omits the inner traceback.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use <code>from err</code> for debugging; <code>from None</code> for sanitized errors.</p>"
  },
  {
    "id": "py_d9_v4",
    "topic": "Day 9: Type Hints & Exceptions",
    "grade": "Day 9 • Very Hard",
    "question": "Which combination cleanly validates untrusted JSON at a system boundary while keeping internal code type-safe?",
    "options": [
      "<code>TypedDict</code> alone without checks",
      "Boundary checks + <code>TypedDict</code>",
      "Bare <code>except:</code> + <code>Any</code> everywhere",
      "<code>NewType</code> string wrappers alone"
    ],
    "answerIndex": 1,
    "explanation": "<p>Static hints (<code>TypedDict</code>, <code>NewType</code>) cannot inspect raw external JSON. Pair explicit boundary checks (or Pydantic) with domain exceptions chained via <code>from err</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Validate once at the edge; trust static types inside.</p>"
  },
  {
    "id": "py_d10_v1",
    "topic": "Day 10: File I/O & Parsing",
    "grade": "Day 10 • Very Hard",
    "question": "How does <code>mmap.mmap(fd, 0, access=mmap.ACCESS_READ)</code> avoid extra data copies on a 20 GB binary file?",
    "options": [
      "Splits file into 8 KiB JSON rows.",
      "Loads all 20 GB into heap RAM.",
      "Maps OS page cache virtually.",
      "Packs bytes into CPU L1 cache."
    ],
    "answerIndex": 2,
    "explanation": "<p><code>mmap</code> maps the OS page cache directly into the process virtual address space, letting slices read bytes without user-space <code>read()</code> copies.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Always close mappings cleanly using a <code>with</code> block.</p>"
  },
  {
    "id": "py_d10_v2",
    "topic": "Day 10: File I/O & Parsing",
    "grade": "Day 10 • Very Hard",
    "question": "In Python 3.11+, which built-in stdlib module parses <code>pyproject.toml</code> (read-only)?",
    "options": [
      "<code>tomllib</code>",
      "<code>tomlkit</code>",
      "<code>configtoml</code>",
      "<code>pytoml</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p>Python 3.11 added <code>tomllib</code> to the standard library for read-only TOML parsing (<code>loads()</code> and binary <code>load()</code>).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Open TOML files in <code>'rb'</code> mode when calling <code>tomllib.load(f)</code>.</p>"
  },
  {
    "id": "py_d10_v3",
    "topic": "Day 10: File I/O & Parsing",
    "grade": "Day 10 • Very Hard",
    "question": "In an atomic JSON write, what does <code>os.fsync(f.fileno())</code> guarantee <em>before</em> <code>os.replace()</code> runs?",
    "options": [
      "Releases file-descriptor lock.",
      "Validates JSON schema rules.",
      "Clears Python text buffers.",
      "Flushes OS pages down to disk."
    ],
    "answerIndex": 3,
    "explanation": "<p><code>f.flush()</code> pushes Python's buffer to the OS kernel; <code>os.fsync()</code> pushes dirty kernel pages to durable storage so a crash after rename never reveals empty bytes.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Call <code>f.flush()</code> first, then <code>os.fsync(f.fileno())</code>.</p>"
  },
  {
    "id": "py_d10_v4",
    "topic": "Day 10: File I/O & Parsing",
    "grade": "Day 10 • Very Hard",
    "question": "Why is JSON Lines (JSONL) strongly preferred over one giant JSON array for multi-GB log ingestion?",
    "options": [
      "Uses binary format automatically.",
      "Streams line-by-line in <code>O(1)</code> RAM.",
      "Supports random <code>O(1)</code> key lookup.",
      "Skips UTF-8 validation cleanly."
    ],
    "answerIndex": 1,
    "explanation": "<p>Standard JSON arrays must parse completely before returning objects; JSONL puts one self-contained JSON document per line for constant-memory streaming.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Combine JSONL with <code>gzip.open(..., 'rt')</code> for compact streaming logs.</p>"
  },
  {
    "id": "py_d11_v1",
    "topic": "Day 11: Concurrency, GIL & Asyncio",
    "grade": "Day 11 • Very Hard",
    "question": "What primary memory-management problem does CPython's GIL solve?",
    "options": [
      "Prevents circular refs",
      "Keeps dict order stable",
      "Protects <code>ob_refcnt</code> ops",
      "Compacts heap segments"
    ],
    "answerIndex": 2,
    "explanation": "<p>The GIL serializes bytecode execution so CPython's reference-count increments/decrements stay thread-safe without expensive atomic instructions on every pointer.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Cyclic garbage collection handles circular references separately.</p>"
  },
  {
    "id": "py_d11_v2",
    "topic": "Day 11: Concurrency, GIL & Asyncio",
    "grade": "Day 11 • Very Hard",
    "question": "Why does PEP 703 free-threaded Python (<code>python3.13t</code>) carry a slight single-threaded slowdown?",
    "options": [
      "Atomic refcount ops",
      "Drops bytecode cache",
      "Copies heap per call",
      "Pickles thread calls"
    ],
    "answerIndex": 0,
    "explanation": "<p>Without the global lock, updating <code>ob_refcnt</code> safely across CPU cores requires atomic CPU instructions, adding roughly 5–10% single-threaded overhead.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Expect steady optimizations across Python 3.14+.</p>"
  },
  {
    "id": "py_d11_v3",
    "topic": "Day 11: Concurrency, GIL & Asyncio",
    "grade": "Day 11 • Very Hard",
    "question": "Which <code>sys</code> helper added in Python 3.13 reports whether the GIL is currently enabled?",
    "options": [
      "<code>sys.getgilstatus()</code>",
      "<code>sys.gil_active()</code>",
      "<code>sys.is_free_threaded()</code>",
      "<code>sys._is_gil_enabled()</code>"
    ],
    "answerIndex": 3,
    "explanation": "<p><code>sys._is_gil_enabled()</code> returns <code>True</code> on standard builds and <code>False</code> when running free-threaded <code>python3.13t</code> with GIL disabled.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use <code>hasattr(sys, '_is_gil_enabled')</code> for compatibility with Python &lt; 3.13.</p>"
  },
  {
    "id": "py_d11_v4",
    "topic": "Day 11: Concurrency, GIL & Asyncio",
    "grade": "Day 11 • Very Hard",
    "question": "Why is <code>asyncio.TaskGroup()</code> (Python 3.11+) preferred over uncoordinated <code>create_task()</code> calls?",
    "options": [
      "Runs on many CPU cores.",
      "Structured task cleanup.",
      "Disables <code>pickle</code> cost.",
      "Allows blocking I/O calls."
    ],
    "answerIndex": 1,
    "explanation": "<p><code>TaskGroup</code> enforces structured concurrency: exiting the <code>async with</code> block awaits every task and cancels siblings cleanly if any task fails.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Eliminates leaked background tasks and silent errors.</p>"
  },
  {
    "id": "py_d12_v1",
    "topic": "Day 12: Testing, Profiling & Packaging",
    "grade": "Day 12 • Very Hard",
    "question": "Why is the <code>src/my_pkg/</code> layout preferred over putting <code>my_pkg/</code> directly at the repository root?",
    "options": [
      "Tests hit installed package.",
      "Compiles Python to C speed.",
      "Removes need for <code>__init__</code>.",
      "Enables branch coverage."
    ],
    "answerIndex": 0,
    "explanation": "<p>With <code>src/</code> layout, Python won't accidentally import the raw working directory during <code>pytest</code>, immediately exposing missing package files or bad entry points.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Pair with <code>pip install -e .[dev]</code> during local development.</p>"
  },
  {
    "id": "py_d12_v2",
    "topic": "Day 12: Testing, Profiling & Packaging",
    "grade": "Day 12 • Very Hard",
    "question": "In <code>pytest-cov</code>, what does <code>--cov-fail-under=90</code> enforce inside a CI/CD pipeline?",
    "options": [
      "Caps runtime at 90 seconds.",
      "Runs 90% of discovered tests.",
      "Fails build if coverage &lt; 90%.",
      "Skips the first 10% of lines."
    ],
    "answerIndex": 2,
    "explanation": "<p><code>--cov-fail-under=90</code> exits with a non-zero status whenever total coverage falls below 90%, preventing untested regressions from merging.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Always combine with <code>--cov-branch</code> for honest test gates.</p>"
  },
  {
    "id": "py_d12_v3",
    "topic": "Day 12: Testing, Profiling & Packaging",
    "grade": "Day 12 • Very Hard",
    "question": "Comparing 2 snippets head-to-head vs. finding an unknown CPU bottleneck across a full pipeline uses which pair?",
    "options": [
      "<code>cProfile</code> micro, <code>timeit</code> macro",
      "<code>timeit</code> micro, <code>cProfile</code> macro",
      "<code>tracemalloc</code> for CPU timing",
      "<code>pytest</code> for runtime profiling"
    ],
    "answerIndex": 1,
    "explanation": "<p><code>timeit</code> isolates micro-benchmarks cleanly across many runs; <code>cProfile</code> maps call counts and time across an entire end-to-end workload.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Find the slow function with <code>cProfile</code>, then benchmark fixes with <code>timeit</code>.</p>"
  },
  {
    "id": "py_d12_v4",
    "topic": "Day 12: Testing, Profiling & Packaging",
    "grade": "Day 12 • Very Hard",
    "question": "What is the main risk of mocking internal domain classes instead of only external boundaries?",
    "options": [
      "Disables pytest AST rewriting.",
      "Forces session-scoped fixtures.",
      "Breaks pyproject.toml loading.",
      "Tests mocks, misses real bugs."
    ],
    "answerIndex": 3,
    "explanation": "<p>Over-mocking couples tests to internal wiring instead of real behavior, letting breaking changes slip past a green test suite into production.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Mock I/O boundaries (HTTP, DB, clock); execute real domain code.</p>"
  },
  {
    "id": "py_d13_v1",
    "topic": "Day 13: Production Pipelines",
    "grade": "Day 13 • Very Hard",
    "question": "What are the sizes of CPython's <code>pymalloc</code> <strong>Arena</strong>, <strong>Pool</strong>, and alignment <strong>Block</strong> step?",
    "options": [
      "1 MB arena, 64 KB pool, 16 B step",
      "256 KB arena, 4 KB pool, 8 B step",
      "64 KB arena, 8 KB pool, 4 B step",
      "4 MB arena, 4 KB pool, 32 B step"
    ],
    "answerIndex": 1,
    "explanation": "<p><code>pymalloc</code> requests 256 KB arenas, carves them into 4 KB pools, and hands out blocks aligned in multiples of 8 bytes (up to 512 bytes).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> One pinned block prevents freeing its entire 256 KB arena.</p>"
  },
  {
    "id": "py_d13_v2",
    "topic": "Day 13: Production Pipelines",
    "grade": "Day 13 • Very Hard",
    "question": "In a hardened cluster pipeline, what is the safest action inside a <code>SIGTERM</code> handler?",
    "options": [
      "Flush, call <code>os.replace</code>, &amp; exit.",
      "Run <code>gc.collect()</code> then sleep.",
      "Raise inside C extension loop.",
      "Flip a flag for clean loop exit."
    ],
    "answerIndex": 3,
    "explanation": "<p>Signal handlers can interrupt arbitrary code mid-operation. Flipping a boolean flag lets the main loop finish the current record, flush cleanly, and exit <code>143</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Keep signal handlers tiny and side-effect-free.</p>"
  },
  {
    "id": "py_d13_v3",
    "topic": "Day 13: Production Pipelines",
    "grade": "Day 13 • Very Hard",
    "question": "Roughly how big is the view object <code>memoryview(bytearray(b'A' * 5_000_000))[0:1_000_000]</code> itself?",
    "options": [
      "~<code>184–200</code> bytes",
      "~<code>1</code> megabyte",
      "~<code>5</code> megabytes",
      "~<code>64</code> kilobytes"
    ],
    "answerIndex": 0,
    "explanation": "<p>A <code>memoryview</code> slice stores only view metadata (pointer, length, strides), consuming roughly 184–200 bytes regardless of slice width.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Contrast that with <code>bytes(buf[0:1_000_000])</code>, which allocates ~1 MB.</p>"
  },
  {
    "id": "py_d13_v4",
    "topic": "Day 13: Production Pipelines",
    "grade": "Day 13 • Very Hard",
    "question": "Combining <code>yield</code> generators, <code>slots=True</code>, <code>sys.intern()</code>, and <code>os.replace()</code> delivers what guarantee on a 50 GB VCF?",
    "options": [
      "Zero disk I/O and zero CPU cost",
      "Removes the GIL on all threads",
      "<code>O(1)</code> RAM &amp; atomic outputs",
      "Automatic K8s cluster scaling"
    ],
    "answerIndex": 2,
    "explanation": "<p>Together these patterns keep heap memory strictly bounded in <code>O(1)</code> space while guaranteeing downstream readers never observe a half-written corrupt file.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> That is the blueprint for production-grade Python data pipelines.</p>"
  },
  {
    "id": "py_d14_v1",
    "topic": "Day 14: Python to Rust (PyO3)",
    "grade": "Day 14 • Very Hard",
    "question": "Why is calling <code>std::str::from_utf8_unchecked()</code> sound after calling <code>bytes.par_split(|&amp;b| b == b'\\n')</code> on a valid UTF-8 <code>&amp;str</code>?",
    "options": [
      "UTF-8 allows arbitrary splits.",
      "<code>0x0A</code> never inside multi-byte.",
      "<code>rayon</code> re-validates every byte.",
      "CPython forces pure ASCII text."
    ],
    "answerIndex": 1,
    "explanation": "<p>In UTF-8, multi-byte continuation bytes always have the high bit set (<code>0x80–0xFF</code>). Splitting on ASCII <code>0x0A</code> can never split inside a character.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Document every <code>unsafe</code> invariant right above the call site.</p>"
  },
  {
    "id": "py_d14_v2",
    "topic": "Day 14: Python to Rust (PyO3)",
    "grade": "Day 14 • Very Hard",
    "question": "In free-threaded Python (no GIL), why should a shared Rust <code>#[pyclass]</code> prefer <code>Mutex&lt;T&gt;</code> over raw <code>&amp;mut self</code> methods?",
    "options": [
      "Raw <code>&amp;mut self</code> fails to link.",
      "<code>Mutex</code> enables SIMD math.",
      "<code>&amp;mut self</code> skips refcounting.",
      "Prevents concurrent borrow errors."
    ],
    "answerIndex": 3,
    "explanation": "<p>Multiple OS threads can call methods on the same Python instance concurrently without the GIL; unsynchronized <code>&amp;mut self</code> triggers runtime <code>Already borrowed</code> errors.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Interior mutability keeps <code>#[pyclass]</code> types truly thread-safe.</p>"
  },
  {
    "id": "py_d14_v3",
    "topic": "Day 14: Python to Rust (PyO3)",
    "grade": "Day 14 • Very Hard",
    "question": "In our 200k-record benchmark, why did <code>Rust file stream (128K)</code> beat <code>PyO3 batch (Vec)</code> yet trail <code>blob + rayon</code>?",
    "options": [
      "1-thread disk read, low RSS.",
      "File reader skipped <code>serde_json</code>.",
      "Disk reader copied into Python.",
      "<code>rayon</code> disabled UTF-8 checks."
    ],
    "answerIndex": 0,
    "explanation": "<p><code>BufReader</code> avoided copying 200k Python strings (beating <code>Vec&lt;String&gt;</code>) and kept RAM strictly <code>O(1)</code>, while running single-threaded instead of fanning across 10 cores.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Combine chunked disk reads with <code>rayon</code> for both <code>O(1)</code> RAM and multi-core speed.</p>"
  },
  {
    "id": "py_d14_v4",
    "topic": "Day 14: Python to Rust (PyO3)",
    "grade": "Day 14 • Very Hard",
    "question": "Which real-world scenario most clearly justifies maintaining a custom <code>PyO3 + maturin</code> extension?",
    "options": [
      "Slow HTTPS REST calls via sync lib",
      "Simple SQL joins over Parquet files",
      "Custom HL7/VCF CPU parser hot loop",
      "Small CLI reading one 10 KB config"
    ],
    "answerIndex": 2,
    "explanation": "<p>I/O waits belong in <code>asyncio</code>/threads, Parquet joins belong in <code>polars</code>/<code>DuckDB</code>, and 10 KB configs stay pure Python. Custom high-volume wire formats earn custom PyO3.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use Rust surgically where measured CPU work justifies dual-language CI.</p>"
  }
];
