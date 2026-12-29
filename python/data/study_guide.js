// Comprehensive Python - Reader-Ready Study Guide Cards
window.QUIZ_STUDY_GUIDE = [
  {
    chapter: 1,
    level: "beginner",
    title: "1.1 CPython Bytecode &amp; the VM Evaluation Stack",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Just like Java compiles <code>.java</code> to <code>.class</code> bytecode for the JVM, CPython compiles <code>.py</code> source to platform-independent <code>.pyc</code> bytecode and runs it on a stack-based virtual machine written in C (<code>ceval.c</code>).</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>AST</strong> (Abstract Syntax Tree parsed from source before bytecode)</span>
        <span class="term-chip">&middot; <strong><code>.pyc</code> / <code>__pycache__</code></strong> (cached compiled bytecode per Python version)</span>
        <span class="term-chip">&middot; <strong><code>dis</code></strong> (built-in bytecode disassembler module)</span>
        <span class="term-chip">&middot; <strong>Adaptive interpreter</strong> (Python 3.11–3.14 runtime specializing hot opcodes)</span>
      </div>

      <h4>CPython Evaluation Stack (<code>result = a + b * 2</code>)</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day01/day01_01_eval_stack.png" alt="CPython VM evaluation stack executing LOAD_FAST a, b, LOAD_CONST 2, BINARY_OP multiply, BINARY_OP add, and STORE_FAST result" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>
      <p class="fig-caption">Click to expand! <code>LOAD_FAST</code> pushes object pointers onto the thread-local stack, <code>BINARY_OP (*)</code> pops <code>2</code> and <code>b</code> and pushes the product, then <code>BINARY_OP (+)</code> pops the product and <code>a</code> and stores the final pointer in <code>result</code>.</p>

      <pre><code>import dis

def calculate(a: int, b: int) -> int:
    result = a + b * 2
    return result

dis.dis(calculate)
# LOAD_FAST 0 (a) -> LOAD_FAST 1 (b) -> LOAD_CONST 1 (2)
# BINARY_OP 5 (*) -> BINARY_OP 0 (+) -> STORE_FAST 2 (result) -> RETURN_VALUE</code></pre>

      <div class="callout-watchout"><strong>Common Trap (Calling Python "Purely Interpreted"):</strong> Python parses and compiles to <code>PyCodeObject</code> bytecode first (cached in <code>__pycache__/*.pyc</code>). In Python 3.11–3.14, hot opcodes also self-specialize (e.g., <code>BINARY_OP_MULTIPLY_INT</code>) to skip generic dispatch overhead.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import dis; dis.dis(lambda a, b: a + b * 2)'</code></pre>
    `,
    tip: "Whenever Python performance surprises you, run dis.dis(fn) to see the exact CPython opcodes your function executes.",
    selfCheck: [
      { q: "What are the three stages when CPython runs app.py?", a: "Lex/parse source into an AST, compile AST into PyCodeObject bytecode (cached as .pyc when imported), and execute opcodes inside ceval.c." },
      { q: "Why does Python 3.11+ run noticeably faster than older 3.x releases on identical Python code?", a: "Its adaptive specializing interpreter rewrites hot generic opcodes at runtime into type-specialized forms (e.g., int multiplication) to skip dispatch overhead." },
      { q: "Does CPython's VM use CPU registers or a stack for intermediate expression math?", a: "A stack-based evaluation loop (similar to the JVM), pushing and popping PyObject pointers." }
    ]
  },
  {
    chapter: 1,
    level: "beginner",
    title: "1.2 Names vs. Boxes, <code>id()</code>, <code>is</code> vs. <code>==</code> &amp; Interning",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> In Java/C++, variables are typed memory boxes holding copied bits; in Python, variables are sticky-note <em>name pointers</em> attached to heap objects, so <code>b = a</code> never copies data!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>id(obj)</code></strong> (unique object identity; memory address in CPython)</span>
        <span class="term-chip">&middot; <strong><code>is</code></strong> (identity check: <code>id(a) == id(b)</code>)</span>
        <span class="term-chip">&middot; <strong><code>==</code></strong> (value equality: calls <code>__eq__</code>)</span>
        <span class="term-chip">&middot; <strong>Interning</strong> (reusing one shared object for small ints <code>[-5, 256]</code> or identifier strings)</span>
      </div>

      <h4>Java/C++ Memory Boxes vs. Python Name Pointers</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day01/day01_02_names_vs_boxes.png" alt="Comparison between C++ typed memory boxes copying bits and Python name pointers bound to heap PyObject instances" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>
      <p class="fig-caption">Rebinding <code>b = 20</code> never mutates the <code>PyLong(10)</code> object; it decrements <code>10</code>'s refcount and moves sticky note <code>b</code> onto a separate <code>PyLong(20)</code>.</p>

      <h4>Object Identity (<code>is</code>) vs. Value Equality (<code>==</code>)</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day01/day01_03_identity_aliasing.png" alt="Object identity diagram showing list_one and list_three aliasing the same heap address while list_two holds an equal but distinct list" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Expression</th><th>Java Equivalent</th><th>Checks What?</th></tr>
        <tr><td><code>a is b</code></td><td><code>a == b</code> (references)</td><td>Exact same heap object (<code>id(a) == id(b)</code>)</td></tr>
        <tr><td><code>a == b</code></td><td><code>a.equals(b)</code></td><td>Equivalent payload via <code>a.__eq__(b)</code></td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Using <code>is</code> on Numbers or Strings):</strong> CPython pre-allocates integers <code>-5</code> through <code>256</code> as singletons, so <code>int("250") is int("250")</code> returns <code>True</code> by coincidence while <code>int("1000") is int("1000")</code> returns <code>False</code>! Reserve <code>is</code> strictly for singletons like <code>None</code>.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'a, b = int("250"), int("250"); x, y = int("1000"), int("1000"); print(a is b, x is y, x == y)'
# True False True</code></pre>
    `,
    tip: "Flip your Java reflex immediately: use == for all values (ints, strings, lists) and reserve is strictly for None (and custom sentinels).",
    selfCheck: [
      { q: "What does list_one == list_two vs list_one is list_two return when both are freshly created [1, 2, 3]?", a: "== returns True (matching contents); is returns False (two separate heap objects at different addresses)." },
      { q: "What are the exact bounds of CPython's pre-allocated small integer cache?", a: "-5 through 256 inclusive (262 singleton PyLong objects)." },
      { q: "How does explicit string interning via sys.intern(s) speed up millions of dict lookups?", a: "Identical strings share one heap address, turning O(N) character comparisons into O(1) pointer comparisons." }
    ]
  },
  {
    chapter: 1,
    level: "intermediate",
    title: "1.3 Reference Counting &amp; Generational Cyclic GC",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Unlike Java's tracing-only GC, CPython frees objects the <em>exact instant</em> their reference count (<code>ob_refcnt</code>) hits zero, and uses a backup generational cycle detector only for isolated loops like <code>A &harr; B</code>.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>ob_refcnt</code></strong> (reference counter in every <code>PyObject</code> C header)</span>
        <span class="term-chip">&middot; <strong><code>pymalloc</code></strong> (CPython's small-object allocator receiving freed blocks)</span>
        <span class="term-chip">&middot; <strong>Gen 0 / 1 / 2</strong> (3 generations in CPython's cyclic garbage collector)</span>
      </div>

      <h4>How Reference Cycles Escape <code>ob_refcnt</code> Until <code>gc.collect()</code></h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day01/day01_04_refcount_cycle.png" alt="Two mutually referencing objects remaining at refcount 1 after deleting external names until generational gc.collect reclaims the cycle" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>
      <p class="fig-caption">Deleting <code>node_a</code> and <code>node_b</code> drops external links, yet both objects stay pinned at <code>refcnt: 1</code> pointing at each other until CPython's cyclic GC detects and breaks the unreachable island.</p>

      <table class="guide-table">
        <tr><th>Engine</th><th>Trigger</th><th>Strength &amp; Blind Spot</th></tr>
        <tr><td><strong>Reference counting</strong></td><td>Every bind, rebind, scope exit</td><td>Immediate deterministic free; leaks circular graphs</td></tr>
        <tr><td><strong>Cyclic GC (Gen 0/1/2)</strong></td><td>Container allocation thresholds</td><td>Reclaims isolated cycles; tracks container objects only</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (<code>sys.getrefcount(x)</code> Off-by-One):</strong> Calling <code>sys.getrefcount(x)</code> passes <code>x</code> as a temporary argument, so a single variable binding normally prints <strong><code>2</code></strong> (not <code>1</code>)!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import sys; x = [1, 2]; print(sys.getrefcount(x))'  # typically 2</code></pre>
    `,
    tip: "Design tree/graph parent pointers with weakref when possible so objects reclaim deterministically at refcount 0 without waiting for cyclic GC sweeps.",
    selfCheck: [
      { q: "Why does Java not have ob_refcnt on every object while CPython does?", a: "CPython uses immediate reference counting as its primary memory manager plus a backup cycle detector; HotSpot uses generational tracing GC (G1GC/ZGC)." },
      { q: "Why can deleting both external names node_a and node_b still leave Node A and Node B in RAM?", a: "Their internal cross-references keep each object's ob_refcnt at 1 until the cyclic GC identifies the unreachable island." },
      { q: "Which GC generation in CPython inspects newly allocated containers most frequently?", a: "Generation 0 (survivors promote to Gen 1, then Gen 2)." }
    ]
  },
  {
    chapter: 1,
    level: "intermediate",
    title: "1.4 Call Stack Frames (<code>PyFrameObject</code>) &amp; Weak References",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Every Python function call allocates a linked <code>PyFrameObject</code> holding its locals and caller pointer; a <strong><code>weakref</code></strong> lets caches point at objects without incrementing <code>ob_refcnt</code>, preventing memory leaks.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>f_back</code></strong> (pointer to the caller frame; <code>None</code> at module level)</span>
        <span class="term-chip">&middot; <strong><code>WeakValueDictionary</code></strong> (cache dropping entries automatically when owners release strong refs)</span>
        <span class="term-chip">&middot; <strong><code>tp_weaklistoffset</code></strong> (8-byte C slot needed to support weak references)</span>
      </div>

      <h4>Strong Reference vs. Weak Reference Eviction</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day01/day01_05_call_stack_weakref.png" alt="Strong reference incrementing ob_refcnt and retaining the object versus weak reference keeping refcount zero so GC evicts it automatically" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Frame Field</th><th>Purpose</th></tr>
        <tr><td><code>f_code</code></td><td>Compiled bytecode, arg names, constants</td></tr>
        <tr><td><code>f_locals</code> / <code>f_globals</code></td><td>Local fast array / module global dict</td></tr>
        <tr><td><code>f_back</code></td><td>Parent caller frame (forming call stack)</td></tr>
        <tr><td><code>f_lineno</code></td><td>Currently executing source line number</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Weakrefs on Built-Ins &amp; Leaking Frames):</strong> Calling <code>weakref.ref([1, 2, 3])</code> raises <code>TypeError</code> because built-in <code>list</code>/<code>dict</code>/<code>int</code>/<code>tuple</code> omit the 8-byte <code>tp_weaklistoffset</code> slot to stay compact. Also, always <code>del frame</code> after inspecting <code>inspect.currentframe()</code> so you never pin local variables in a frame cycle!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import weakref; weakref.ref([1, 2, 3])'  # TypeError: cannot create weak reference to list</code></pre>
    `,
    tip: "Wrap caller frame inspection in try / finally: del frame so diagnostic logging never keeps an entire function's local variables alive on the heap.",
    selfCheck: [
      { q: "Why does weakref.ref([1, 2, 3]) raise TypeError in CPython?", a: "Built-in types like list, dict, int, and tuple omit the extra 8-byte tp_weaklistoffset pointer to stay lightweight." },
      { q: "What happens to a key inside weakref.WeakValueDictionary when the caller deletes the only strong reference?", a: "The object is collected immediately and the dictionary entry evaporates automatically." },
      { q: "Why should you always run del frame after calling inspect.currentframe()?", a: "Holding a reference to a frame creates a cycle with f_locals and pins every local variable in that frame on the heap." }
    ]
  },
  {
    chapter: 1,
    level: "hard",
    title: "1.5 The GIL, Threading vs. Multiprocessing &amp; PEP 703",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Standard CPython protects <code>ob_refcnt</code> with one Global Interpreter Lock (GIL), so only one OS thread runs Python bytecode at a time: threads help I/O-bound waits, while CPU-bound parallelism needs multiple processes (or C extensions / free-threaded Python).</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>GIL</strong> (Global Interpreter Lock: single mutex around Python bytecode execution)</span>
        <span class="term-chip">&middot; <strong><code>Py_BEGIN_ALLOW_THREADS</code></strong> (C-extension macro dropping GIL during heavy C work like NumPy)</span>
        <span class="term-chip">&middot; <strong>PEP 703</strong> (experimental free-threaded builds: <code>python3.13t</code> / <code>--disable-gil</code>)</span>
      </div>

      <h4>Two Python Threads Contending for the GIL</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 120" width="640" height="120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GIL timeline showing Thread 1 and Thread 2 alternating bytecode execution because only one holds the GIL at a time">
          <rect x="12" y="14" width="616" height="92" rx="6" fill="#fff" stroke="#cbd5e1"/>
          <text x="320" y="31" text-anchor="middle" font-size="8.2" font-weight="700" fill="#003366">Standard CPython Timeline (CPU-Bound Code: 1 Thread Executes Bytecode at a Time)</text>

          <text x="24" y="54" font-size="7.3" font-weight="700" fill="#1c5b2a">Thread 1</text>
          <rect x="92"  y="42" width="170" height="18" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/><text x="177" y="54" text-anchor="middle" font-size="6.7" font-weight="700" fill="#1c5b2a">Bytecode Eval</text>
          <rect x="266" y="42" width="170" height="18" rx="3" fill="#fef2f2" stroke="#dc2626"/><text x="351" y="54" text-anchor="middle" font-size="6.7" fill="#991b1b">Waiting for GIL</text>
          <rect x="440" y="42" width="170" height="18" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/><text x="525" y="54" text-anchor="middle" font-size="6.7" font-weight="700" fill="#1c5b2a">Bytecode Eval</text>

          <text x="24" y="77" font-size="7.3" font-weight="700" fill="#8f5600">GIL Owner</text>
          <rect x="92"  y="66" width="170" height="14" rx="2" fill="#fef6df" stroke="#b45309"/><text x="177" y="76" text-anchor="middle" font-size="6.2" font-weight="700" fill="#8f5600">Held by T1</text>
          <rect x="266" y="66" width="170" height="14" rx="2" fill="#fef6df" stroke="#b45309"/><text x="351" y="76" text-anchor="middle" font-size="6.2" font-weight="700" fill="#8f5600">Held by T2</text>
          <rect x="440" y="66" width="170" height="14" rx="2" fill="#fef6df" stroke="#b45309"/><text x="525" y="76" text-anchor="middle" font-size="6.2" font-weight="700" fill="#8f5600">Held by T1</text>

          <text x="24" y="99" font-size="7.3" font-weight="700" fill="#003366">Thread 2</text>
          <rect x="92"  y="87" width="170" height="18" rx="3" fill="#fef2f2" stroke="#dc2626"/><text x="177" y="99" text-anchor="middle" font-size="6.7" fill="#991b1b">Waiting for GIL</text>
          <rect x="266" y="87" width="170" height="18" rx="3" fill="#dbeafe" stroke="#003366"/><text x="351" y="99" text-anchor="middle" font-size="6.7" font-weight="700" fill="#003366">Bytecode Eval</text>
          <rect x="440" y="87" width="170" height="18" rx="3" fill="#fef2f2" stroke="#dc2626"/><text x="525" y="99" text-anchor="middle" font-size="6.7" fill="#991b1b">Waiting for GIL</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Workload</th><th><code>threading</code></th><th><code>multiprocessing</code></th></tr>
        <tr><td><strong>CPU-bound</strong> (math, compression, pure parsing)</td><td>No speedup (GIL serializes)</td><td><strong>True parallelism</strong> (separate heap &amp; GIL)</td></tr>
        <tr><td><strong>I/O-bound</strong> (HTTP, disk, DB sockets, <code>sleep</code>)</td><td><strong>Effective</strong> (GIL released!)</td><td>Works, heavier RAM overhead</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Assuming Threads Never Help in Python):</strong> The GIL drops automatically during blocking OS I/O syscalls, <code>time.sleep()</code>, and C extensions like NumPy! Only pure-Python CPU loops are serialized by it.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import sys; print(sys.version, "GIL enabled:", getattr(sys, "_is_gil_enabled", lambda: True)())'</code></pre>
    `,
    tip: "Java developers expect threads to scale across CPU cores automatically; in standard Python, pick threading/asyncio for I/O waits and multiprocessing (or C extensions) for CPU crunching.",
    selfCheck: [
      { q: "Why does CPython have a GIL in the first place?", a: "To protect internal state and non-atomic reference counting (ob_refcnt) across OS threads without adding expensive locks to every PyObject." },
      { q: "Name three situations where CPython releases the GIL automatically.", a: "Blocking OS I/O syscalls (network/files), time.sleep(), and C extensions calling Py_BEGIN_ALLOW_THREADS (such as NumPy)." },
      { q: "What did PEP 703 add starting in Python 3.13?", a: "Experimental free-threaded builds (--disable-gil / python3.13t) replacing the GIL with biased refcounting and thread-safe allocation." }
    ]
  },
  {
    chapter: 1,
    level: "hard",
    title: "1.6 Aliasing &amp; Mutable-Default Traps (Java &rarr; Python)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Two bugs trip up almost every Java engineer in week one: <code>[[0]*3]*3</code> duplicates <em>pointers</em> to one single row list, and <code>def f(buf=[])</code> evaluates that list <strong>once at function definition time</strong> inside <code>f.__defaults__</code>!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Aliasing</strong> (two names or slots referencing the same mutable heap object)</span>
        <span class="term-chip">&middot; <strong><code>__defaults__</code></strong> (tuple stored on the function object holding evaluated defaults)</span>
        <span class="term-chip">&middot; <strong>Sentinel <code>None</code></strong> (safe default pattern allocated inside each call frame)</span>
      </div>

      <h4><code>[[0] * 3] * 3</code> Shared Row Aliasing vs. List Comprehension</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day01/day01_06_pitfalls_aliasing.png" alt="Bug diagram showing [[0]*3]*3 pointing all three rows at one shared heap list versus list comprehension allocating three distinct rows" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <pre><code># Trap 1: Shared inner row pointers!
m = [[0] * 3] * 3
m[0][0] = 99
print(m)  # [[99, 0, 0], [99, 0, 0], [99, 0, 0]]

# Fix: allocate a fresh list per row
clean = [[0] * 3 for _ in range(3)]

# Trap 2: Mutable default evaluated ONCE at def time!
def append_log(event, buf=[]):
    buf.append(event)
    return buf

print(append_log("a"))  # ['a']
print(append_log("b"))  # ['a', 'b']  <-- leaked from __defaults__!

# Fix: None sentinel
def safe_append_log(event, buf=None):
    if buf is None:
        buf = []
    buf.append(event)
    return buf</code></pre>

      <div class="callout-watchout"><strong>Common Trap (Thinking Default Args Reset Per Call):</strong> Unlike Java overloads or fresh local variables, Python evaluates default expressions when executing the <code>def</code> statement once at import time, saving the result in <code>fn.__defaults__</code> for the lifetime of the process.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'def f(b=[]): b.append(1); return b
print(f(), f(), f.__defaults__)'  # [1] [1, 1] ([1, 1],)</code></pre>
    `,
    tip: "Never put a mutable literal ([], {}, set()) as a Python default argument; default to None and construct a fresh container inside the function body.",
    selfCheck: [
      { q: "What does m = [[0]*3]*3; m[0][0] = 99; print(m) output?", a: "[[99, 0, 0], [99, 0, 0], [99, 0, 0]] because all three outer slots hold pointers to the exact same inner list object." },
      { q: "Where does Python store the shared list created by def append_log(event, buf=[])?", a: "Directly inside the PyFunctionObject.__defaults__ tuple on the heap, created once when the def statement executes." },
      { q: "What is the idiomatic fix for mutable default arguments?", a: "Use buf: list | None = None and create buf = [] inside the function body when buf is None." }
    ]
  }
];
