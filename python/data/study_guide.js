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
  },
  {
    chapter: 2,
    level: "beginner",
    title: "2.1 Everything Is a <code>PyObject</code> (Why <code>int 0</code> Costs 28 Bytes)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Unlike Java's 4-byte stack <code>int</code>, Python has zero raw primitive values: even the integer <code>1</code> is a 28-byte heap-allocated C struct (<code>PyObject</code>) carrying a refcount, type pointer, and digit array (<code>0</code> is 24 B with 0 digit limbs).</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>PyObject</code></strong> (16-byte C base header: 8 B <code>ob_refcnt</code> + 8 B <code>ob_type</code>)</span>
        <span class="term-chip">&middot; <strong><code>PyVarObject</code></strong> (adds 8 B <code>ob_size</code> for variable-length objects)</span>
        <span class="term-chip">&middot; <strong>PEP 393</strong> (flexible string storage: 1, 2, or 4 bytes per character)</span>
      </div>

      <h4><code>PyLongObject</code> Memory Layout (28 Bytes on 64-bit)</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day02/day02_01_pyobject_layout.png" alt="PyObject 28-byte layout showing 8-byte ob_refcnt, 8-byte ob_type, 8-byte ob_size, and 4-byte ob_digit chunk" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Scalar Type</th><th>64-bit Size</th><th>Key Internal Behavior</th></tr>
        <tr><td><strong><code>int</code></strong></td><td><code>24–28 B</code>, grows</td><td><code>0</code> = 24 B (no limb); <code>1</code> = 28 B; arbitrary precision!</td></tr>
        <tr><td><strong><code>float</code></strong></td><td><code>24 B</code></td><td>16 B header + 8 B IEEE 754 C <code>double</code></td></tr>
        <tr><td><strong><code>bool</code></strong></td><td>Singleton</td><td>Subclass of <code>int</code>: <code>True == 1</code>, <code>True + True == 2</code></td></tr>
        <tr><td><strong><code>str</code></strong></td><td>1 / 2 / 4 B per char</td><td>PEP 393 picks ASCII/Latin-1, UCS-2 (BMP), or UCS-4 (emoji)</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (One Emoji Quadruples String RAM):</strong> Under PEP 393, appending a single emoji (code point &gt; <code>0xFFFF</code>) to a million-character ASCII string upgrades the <em>entire</em> string buffer from 1 byte/char to 4 bytes/char!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import sys; print(sys.getsizeof(0), sys.getsizeof(1), sys.getsizeof(2**30), sys.getsizeof(0.0), True + True)'</code></pre>
    `,
    tip: "Remember the 28-byte cost of a Python int when storing millions of numbers: switch to array('q'), numpy arrays, or columnar formats instead of huge Python lists.",
    selfCheck: [
      { q: "Why does Python's integer 1 consume 28 bytes on a 64-bit platform (while 0 is 24 bytes)?", a: "16 bytes for the base PyObject header (ob_refcnt + ob_type), 8 bytes for ob_size, plus 4 bytes for the first 30-bit ob_digit chunk (0 needs no limb)." },
      { q: "Why can Python compute 2**1000 cleanly where Java int/long overflows?", a: "PyLongObject dynamically allocates extra 30-bit digit chunks instead of using a fixed 32- or 64-bit width." },
      { q: "How does PEP 393 save memory for plain English strings?", a: "It picks the smallest fixed width covering every code point in the string: 1 byte/char for ASCII/Latin-1, 2 for BMP, and 4 for emojis/wide chars." }
    ]
  },
  {
    chapter: 2,
    level: "beginner",
    title: "2.2 Mutability vs. Immutability &amp; <code>bytes</code> / <code>bytearray</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Immutable objects (<code>int</code>, <code>str</code>, <code>tuple</code>, <code>bytes</code>) never change in place, so every "edit" allocates a new heap object; mutable objects (<code>list</code>, <code>dict</code>, <code>set</code>, <code>bytearray</code>) edit right at the same address.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>bytes</code></strong> (immutable sequence of <code>int</code> 0–255; indexing returns <code>int</code>!)</span>
        <span class="term-chip">&middot; <strong><code>bytearray</code></strong> (mutable raw byte buffer for streaming/in-place edits)</span>
        <span class="term-chip">&middot; <strong><code>"".join()</code></strong> (single-pass <code>O(N)</code> string builder replacing <code>O(N^2)</code> loop <code>+=</code>)</span>
      </div>

      <h4>Re-Allocation (Immutable) vs. In-Place Edit (Mutable)</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day02/day02_02_mutability_vs_immutability.png" alt="Comparison between string concatenation allocating a new heap object versus list append mutating the same object in place" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Type</th><th>Mutable?</th><th>Element Type</th><th>Best For</th></tr>
        <tr><td><strong><code>str</code></strong></td><td>No</td><td>Unicode char (len-1 <code>str</code>)</td><td>Human text; encode to UTF-8 for sockets/files</td></tr>
        <tr><td><strong><code>bytes</code></strong></td><td>No</td><td><code>int</code> (0–255)</td><td>HTTP bodies, crypto, binary files</td></tr>
        <tr><td><strong><code>bytearray</code></strong></td><td><strong>Yes</strong></td><td><code>int</code> (0–255)</td><td>Streaming protocol buffers &amp; chunk decoding</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (<code>+=</code> String Loop &amp; Indexing <code>bytes</code>):</strong> Using <code>result += chunk</code> inside a big loop allocates a new string every iteration (<code>O(N^2)</code>); collect into a list and call <code>"".join(chunks)</code>. Also, <code>b"hi"[0]</code> returns <strong><code>104</code></strong> (an <code>int</code>), NOT <code>b"h"</code>!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'raw = b"hi"; print(raw[0], type(raw[0]), "café".encode("utf-8"))'</code></pre>
    `,
    tip: "In Java you reach for StringBuilder inside loops; in Python you append chunks to a list and finish once with ''.join(chunks).",
    selfCheck: [
      { q: "What does type(b'hello'[0]) return in Python 3?", a: "<class 'int'> (value 104): indexing bytes returns an integer 0 to 255, not a 1-char string." },
      { q: "Why is ''.join(chunks) asymptotically faster than result += chunk in a loop?", a: "join computes the total required buffer length up front and copies once (O(N)), avoiding repeated full-string reallocations (O(N^2))." },
      { q: "Does s = s + 's' mutate the original string object?", a: "No. Strings are immutable, so Python allocates a brand-new string object and rebinds the name s." }
    ]
  },
  {
    chapter: 2,
    level: "intermediate",
    title: "2.3 Shallow Copy vs. Deep Copy (<code>copy.copy</code> vs. <code>deepcopy</code>)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> <code>b = a</code> copies zero objects (alias); <code>copy.copy(a)</code> duplicates only the outer shell (nested lists stay shared!); <code>copy.deepcopy(a)</code> recursively clones the entire graph (even handling reference cycles safely via memoization).</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Shallow copy</strong> (<code>a.copy()</code>, <code>a[:]</code>, <code>copy.copy(a)</code>: new outer container, shared inner pointers)</span>
        <span class="term-chip">&middot; <strong>Deep copy</strong> (<code>copy.deepcopy(a)</code>: recursively clones nested objects)</span>
        <span class="term-chip">&middot; <strong>Memo dict</strong> (internal visited-ID map preventing infinite recursion on cycles)</span>
      </div>

      <h4>Shallow Copy (Shared Inner Lists) vs. Deep Copy (Isolated Graph)</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day02/day02_03_shallow_vs_deep_copy.png" alt="Diagram showing shallow copy sharing inner list pointers 0x111 and 0x222 while deep copy creates fully independent nested lists" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Operation</th><th>Outer Container</th><th>Nested Mutable Objects</th></tr>
        <tr><td><code>b = a</code> (alias)</td><td>Shared</td><td>Shared</td></tr>
        <tr><td><code>copy.copy(a)</code> / <code>a[:]</code></td><td><strong>New</strong></td><td>Shared (mutation leaks!)</td></tr>
        <tr><td><code>copy.deepcopy(a)</code></td><td><strong>New</strong></td><td><strong>New</strong> (fully isolated)</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (<code>a.copy()</code> on Nested Config Dicts):</strong> Calling <code>safe = cfg.copy()</code> protects top-level keys, yet mutating <code>safe["retries"].append(10)</code> still corrupts <code>cfg["retries"]</code> silently!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import copy; a=[[1],[2]]; s=copy.copy(a); d=copy.deepcopy(a); s[0].append(9); d[1].append(8); print(a)'</code></pre>
    `,
    tip: "Reach for copy.deepcopy() when handing nested mutable configs or state snapshots to workers; avoid slicing a[:] as a 'safe clone' for nested structures.",
    selfCheck: [
      { q: "What happens if you run orig = [[1], [2]]; s = orig.copy(); s.append([3]); s[0].append(9)?", a: "orig stays length 2 (outer list is distinct), yet orig[0] becomes [1, 9] because the inner list pointer is shared." },
      { q: "Why doesn't copy.deepcopy() hit infinite recursion on a circular reference graph?", a: "deepcopy maintains an internal memo dict mapping already-visited object IDs to their newly created clones." },
      { q: "Are list slices like a[:] shallow or deep copies?", a: "Shallow copies: they allocate a new outer list containing pointers to the same inner objects." }
    ]
  },
  {
    chapter: 2,
    level: "intermediate",
    title: "2.4 Immutable Tuples With Mutable Elements &amp; <code>+=</code> vs. <code>+</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Tuple immutability is <em>shallow</em> (its slot pointers cannot change, yet a list inside a tuple can still mutate in place!), and <code>list += [3]</code> calls <code>__iadd__</code> in place while <code>list = list + [3]</code> creates a brand-new list.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>__iadd__</code></strong> (in-place <code>+=</code> hook mutating lists directly)</span>
        <span class="term-chip">&middot; <strong><code>__add__</code></strong> (creates a new list object for <code>+</code>)</span>
        <span class="term-chip">&middot; <strong>Shallow immutability</strong> (container slots frozen; nested contents may mutate)</span>
      </div>

      <h4>Mutable List Inside an Immutable Tuple</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day02/day02_04_tuple_mutable_element.png" alt="Tuple with frozen pointer slots where slot 1 points to a mutable list that allows in-place append" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <h4><code>+=</code> (<code>__iadd__</code> In-Place) vs. <code>+</code> (<code>__add__</code> New Object)</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day02/day02_05_iadd_vs_add.png" alt="Comparison showing list_a += [3] mutating shared alias_a in place while list_b = list_b + [3] leaves alias_b untouched" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (The <code>t = (1, [2]); t[1] += [3]</code> Double Surprise!):</strong> Running <code>t[1] += [3]</code> raises <code>TypeError: 'tuple' object does not support item assignment</code> <strong>AND</strong> still leaves <code>t</code> mutated to <code>(1, [2, 3])</code> because <code>__iadd__</code> extended the list <em>before</em> reassigning the tuple slot!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'a=[1,2]; x=a; a+=[3]; b=[1,2]; y=b; b=b+[3]; print(x, y)'  # [1, 2, 3] [1, 2]</code></pre>
    `,
    tip: "A tuple is hashable (usable as a dict key or set item) only if every nested item inside it is also immutable and hashable.",
    selfCheck: [
      { q: "Why can hash((1, [2, 3])) raise TypeError even though tuples are immutable?", a: "Because the tuple contains a mutable unhashable list, making shallow tuple immutability insufficient for a stable hash." },
      { q: "What is the key aliasing difference between a += [3] and a = a + [3] on a Python list?", a: "a += [3] calls __iadd__ and mutates the existing list in place (aliases see it); a = a + [3] allocates a new list and rebinds a (aliases stay unchanged)." },
      { q: "Why does mixed_tuple[1].append('gamma') succeed without TypeError?", a: "The tuple slot pointer itself never changes; only the heap list that the pointer refers to mutates." }
    ]
  },
  {
    chapter: 2,
    level: "intermediate",
    title: "2.5 Truthiness, Coercion &amp; <code>namedtuple</code> vs. <code>dataclass</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Python never auto-coerces <code>"3" + 3</code> (raises <code>TypeError</code>), checks <code>__bool__</code> then <code>__len__</code> for truthiness, and offers lightweight <code>namedtuple</code> vs. richer <code>@dataclass(frozen=True)</code> for structured records.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Falsy values</strong> (<code>None</code>, <code>0</code>, <code>0.0</code>, <code>0j</code>, <code>""</code>, <code>[]</code>, <code>{}</code>, <code>set()</code>, <code>()</code>)</span>
        <span class="term-chip">&middot; <strong><code>namedtuple</code></strong> (tuple-sized immutable record with field names)</span>
        <span class="term-chip">&middot; <strong><code>@dataclass(frozen=True)</code></strong> (immutable, hashable class with auto <code>__init__</code>/<code>__repr__</code>/<code>__eq__</code>)</span>
      </div>

      <table class="guide-table">
        <tr><th>Feature</th><th><code>tuple</code></th><th><code>namedtuple</code></th><th><code>dataclass</code></th><th><code>dataclass(frozen=True)</code></th></tr>
        <tr><td>Mutable</td><td>No</td><td>No</td><td>Yes</td><td>No</td></tr>
        <tr><td>Named fields</td><td>No</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
        <tr><td>Hashable</td><td>If contents are</td><td>If contents are</td><td>No (default)</td><td><strong>Yes</strong> (if contents are)</td></tr>
        <tr><td>Memory overhead</td><td>Minimal</td><td>Minimal</td><td>Moderate (<code>__dict__</code>)</td><td>Moderate</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Confusing <code>None</code> With <code>""</code>):</strong> Both <code>None</code> (missing result) and <code>""</code> (empty submitted string) are falsy! Never write <code>if not val:</code> when you specifically mean <code>if val is None:</code>.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'print(bool(None), bool(0), bool(""), bool([]), bool({}), bool(()))'  # all False</code></pre>
    `,
    tip: "Choose namedtuple for tiny read-only records needing tuple unpacking; choose @dataclass(frozen=True) when you want methods, defaults, and clear typing.",
    selfCheck: [
      { q: "What happens in Python when you evaluate '3' + 3?", a: "TypeError: Python never performs implicit JS-style string/number coercion." },
      { q: "In what order does Python check dunder methods to determine an object's truthiness?", a: "__bool__ first; if absent, __len__ (returning 0 means falsy)." },
      { q: "How do you make a @dataclass immutable and hashable (usable as a dict key)?", a: "Decorate it with @dataclass(frozen=True) (and keep all field types immutable)." }
    ]
  },
  {
    chapter: 2,
    level: "hard",
    title: "2.6 Memory Profiling: <code>sys.getsizeof</code> (Shallow) vs. <code>tracemalloc</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> <code>sys.getsizeof([1, 2, 3])</code> reports only the <strong>88-byte pointer array</strong> (missing all three 28-byte <code>int</code>s = <strong>172 bytes real total</strong>!); use <code>tracemalloc</code> to see real line-by-line total allocations.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>sys.getsizeof()</code></strong> (shallow size of 1 object only; misses referenced children)</span>
        <span class="term-chip">&middot; <strong><code>tracemalloc</code></strong> (built-in allocator tracker showing total bytes &amp; allocation lines)</span>
      </div>

      <h4><code>sys.getsizeof</code> (88 B Shallow) vs. Real Graph Footprint (172 B Total)</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day02/day02_06_sys_getsizeof_shallow.png" alt="Diagram showing sys.getsizeof([1,2,3]) returning 88 bytes for the outer list while ignoring three 28-byte PyLong elements that push total size to 172 bytes" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Tool</th><th>Scope</th><th>Best For</th></tr>
        <tr><td><strong><code>sys.getsizeof(obj)</code></strong></td><td>Shallow (1 object)</td><td>Quick single-struct check</td></tr>
        <tr><td><strong><code>tracemalloc</code></strong></td><td>All heap allocations</td><td>Pinpointing which lines allocate GiB in prod/tests</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Under-Counting Huge Nested Dicts):</strong> Running <code>sys.getsizeof(big_list)</code> on 100,000 ints reports ~<code>800 KiB</code>, completely hiding the <strong>~3.5 MiB</strong> of actual <code>PyLongObject</code> allocations revealed instantly by <code>tracemalloc</code>!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import tracemalloc, sys
tracemalloc.start(); xs = list(range(100_000))
print("getsizeof:", sys.getsizeof(xs))
print("top:", tracemalloc.take_snapshot().statistics("lineno")[0])'</code></pre>
    `,
    tip: "Use tracemalloc before and after optimization changes to measure real total bytes allocated, never relying on shallow sys.getsizeof() on containers.",
    selfCheck: [
      { q: "Why does sys.getsizeof([1, 2, 3]) NOT equal the total RAM consumed by that list?", a: "It measures only the PyListObject header and array of pointers, ignoring the heap memory of every referenced element (each int is 28 bytes)." },
      { q: "What problem does passing a seen=set() of object IDs solve in a recursive total_size() helper?", a: "It avoids double-counting shared aliases and prevents infinite recursion on reference cycles." },
      { q: "Which built-in Python module ranks memory allocations by source file and line number?", a: "tracemalloc (start(), take_snapshot(), statistics('lineno'))." }
    ]
  },
  {
    chapter: 3,
    level: "beginner",
    title: "3.1 Dynamic <code>list</code> Over-Allocation &amp; <code>memmove</code> Costs",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Just like Java's <code>ArrayList</code>, a Python <code>list</code> is a contiguous array of object pointers (<code>PyObject**</code>) that over-allocates slack capacity so <code>append()</code> stays amortized <code>O(1)</code>, while <code>insert(0, x)</code> and <code>pop(0)</code> shift every pointer (<code>O(N)</code>).</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>ob_item</code></strong> (contiguous pointer array inside <code>PyListObject</code>)</span>
        <span class="term-chip">&middot; <strong><code>memmove</code></strong> (C memory shift copying N-1 pointers on front insert/pop)</span>
        <span class="term-chip">&middot; <strong>Amortized O(1)</strong> (rare resize cost averaged across many cheap appends)</span>
      </div>

      <h4>List Over-Allocation Growth &amp; Front-Insert Shift</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day03/day03_01_list_overalloc_memmove.png" alt="Python list showing slack slot growth for O(1) append versus realloc and memmove shifting all pointers on insert(0, 99)" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Operation</th><th>Complexity</th><th>Physical Reason</th></tr>
        <tr><td><code>list.append(x)</code> / <code>pop()</code></td><td><code>O(1)</code></td><td>Writes/decrements end slack slot</td></tr>
        <tr><td><code>list.insert(0, x)</code> / <code>pop(0)</code></td><td><strong><code>O(N)</code></strong></td><td><code>memmove</code> shifts all remaining pointers</td></tr>
        <tr><td><code>list[i]</code></td><td><code>O(1)</code></td><td>Pointer arithmetic <code>ob_item + i * 8</code></td></tr>
        <tr><td><code>list[a:b]</code> (slice)</td><td><code>O(K)</code></td><td>Allocates new list &amp; copies K pointers</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Using <code>list.pop(0)</code> as a Queue):</strong> Draining a 100,000-item job queue with <code>jobs.pop(0)</code> performs ~5 billion pointer moves (<code>O(N^2)</code> total)! Use <code>collections.deque.popleft()</code> instead.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import sys; a=[]; p=0
for i in range(20):
    a.append(i); s=sys.getsizeof(a)
    if s!=p: print(len(a), s); p=s'</code></pre>
    `,
    tip: "CPython grows list capacity roughly as 0 -> 4 -> 8 -> 16 -> 25 -> 35 -> 46... keeping append() cheap while bounding wasted slack to ~12.5% on large lists.",
    selfCheck: [
      { q: "Why does list.append(x) avoid O(N^2) total cost when appending 100,000 items?", a: "CPython over-allocates extra pointer slots ahead of time, so resizing occurs infrequently enough that append() averages O(1)." },
      { q: "Why is list.pop(0) O(N) while list.pop() is O(1)?", a: "pop() simply decrements ob_size; pop(0) must call memmove to shift all N-1 remaining pointers left by one slot." },
      { q: "What does slicing a[10:20] allocate?", a: "A brand-new list object containing shallow copies of those 10 element pointers (O(K))." }
    ]
  },
  {
    chapter: 3,
    level: "beginner",
    title: "3.2 <code>tuple</code> Static Arrays &amp; Free Lists",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Because a <code>tuple</code> never resizes, CPython packs its pointers inline inside a single allocation with zero over-allocation slack, and caches freed small tuples (up to 20 items) on an internal free list for instant reuse.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Inline allocation</strong> (1 heap block instead of header + separate pointer array)</span>
        <span class="term-chip">&middot; <strong>Tuple free list</strong> (CPython cache holding destroyed tuples up to size 20)</span>
      </div>

      <h4>List (2 Allocations + Slack) vs. Tuple (1 Inline Allocation)</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day03/day03_02_list_vs_tuple_layout.png" alt="Memory comparison between Python list requiring two allocations plus slack slots versus tuple storing pointers inline in one compact block" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Creating Lists for Fixed Coordinates):</strong> Using <code>[lat, lon]</code> millions of times wastes an extra heap allocation plus over-allocation slack per record compared to <code>(lat, lon)</code>.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import sys; l=[1,2,3,4]; t=(1,2,3,4); print("list:", sys.getsizeof(l), "tuple:", sys.getsizeof(t))'</code></pre>
    `,
    tip: "Default to tuples for fixed-length heterogeneous records (coordinates, composite keys, multiple return values); reach for lists only when sequences grow or mutate.",
    selfCheck: [
      { q: "Why does a tuple require only one heap allocation whereas a non-empty list needs two?", a: "A tuple never resizes, so its element pointers sit inline right after the PyTupleObject header; a list points separately to a resizable ob_item array." },
      { q: "Does a tuple carry over-allocation slack slots?", a: "No: allocated always equals ob_size." },
      { q: "How does CPython speed up repeated creation of short tuples (up to 20 items)?", a: "It caches destroyed small tuples on an internal free list instead of returning memory to the allocator every time." }
    ]
  },
  {
    chapter: 3,
    level: "intermediate",
    title: "3.3 Compact <code>dict</code> Hash Tables (PEP 468) &amp; <code>set</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Since Python 3.6, <code>dict</code> splits into a tiny sparse <code>indices</code> array plus a dense insertion-ordered <code>entries</code> array, cutting RAM by 30–40% and keeping insertion order automatically while delivering average <code>O(1)</code> lookups.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Open addressing</strong> (collision resolution probing new array slots, no linked lists)</span>
        <span class="term-chip">&middot; <strong>Perturbation</strong> (<code>j = (5*j + 1 + perturb) % size</code> spreading colliding hashes)</span>
        <span class="term-chip">&middot; <strong>Hashable invariant</strong> (if <code>a == b</code>, then <code>hash(a) == hash(b)</code> always!)</span>
      </div>

      <h4>PEP 468 Compact Dictionary Lookup Trace</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day03/day03_03_compact_dict_lookup.png" alt="Compact dict architecture showing sparse integer indices array mapping into dense insertion-ordered entries array" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Set Operator</th><th>Meaning</th><th>Avg Complexity</th></tr>
        <tr><td><code>a | b</code></td><td>Union (items in either)</td><td><code>O(len(a) + len(b))</code></td></tr>
        <tr><td><code>a &amp; b</code></td><td>Intersection (items in both)</td><td><code>O(min(len(a), len(b)))</code></td></tr>
        <tr><td><code>a - b</code> / <code>a ^ b</code></td><td>Difference / Symmetric diff</td><td><code>O(len(a))</code> / <code>O(len(a)+len(b))</code></td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Deleting From a Dict While Iterating):</strong> Running <code>del d[k]</code> inside <code>for k, v in d.items():</code> raises <code>RuntimeError: dictionary changed size during iteration</code>! Iterate over <code>list(d.keys())</code> or build a filtered dict comprehension.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'd={"id":1,"ok":True}; print(list(d.keys()), {1,2,3} &amp; {2,3,4})'  # ['id', 'ok'] {2, 3}</code></pre>
    `,
    tip: "Never check membership in a large list ('x in big_list' is O(N)); convert lookup tables to a set or dict once for instant O(1) checks.",
    selfCheck: [
      { q: "How does Python 3.6+ compact dict cut memory by 30-40% and preserve insertion order?", a: "It stores small integer offsets in a sparse indices array pointing into a tightly packed dense entries array appended in insertion order." },
      { q: "How does CPython handle hash collisions inside a dict without linked-list chaining?", a: "Open addressing with pseudo-random probing using the shifted perturb value of the key's hash." },
      { q: "What invariant MUST hold between __eq__ and __hash__ for a valid dict key?", a: "Whenever a == b is True, hash(a) == hash(b) must also be True, and the hash must never mutate while stored." }
    ]
  },
  {
    chapter: 3,
    level: "intermediate",
    title: "3.4 <code>collections.deque</code>, <code>defaultdict</code> &amp; <code>Counter</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> When <code>list.pop(0)</code> chokes, <code>deque</code> gives true <code>O(1)</code> operations on <em>both</em> ends via a doubly linked list of 62-slot blocks (and <code>maxlen=N</code> builds a free ring buffer!).</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>deque(maxlen=N)</code></strong> (fixed-capacity ring buffer auto-evicting oldest items)</span>
        <span class="term-chip">&middot; <strong><code>defaultdict(list)</code></strong> (auto-creates missing group lists cleanly)</span>
        <span class="term-chip">&middot; <strong><code>Counter</code></strong> (multiset frequency counter with <code>most_common(k)</code>)</span>
      </div>

      <h4><code>deque</code> Doubly Linked Fixed Blocks (62 Slots Each)</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day03/day03_04_deque_vs_list_blocks.png" alt="Doubly linked fixed-size 62-slot blocks inside collections.deque enabling O(1) appendleft and popleft" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Structure</th><th>Use Case</th><th>Key Win</th></tr>
        <tr><td><code>deque(maxlen=K)</code></td><td>FIFO queues, sliding windows, ring buffers</td><td><code>O(1)</code> both ends; bounded RAM</td></tr>
        <tr><td><code>defaultdict(list)</code></td><td>Grouping events by key</td><td>Skips boilerplate <code>if k not in d:</code></td></tr>
        <tr><td><code>Counter(items)</code></td><td>Top-K frequencies</td><td>C-speed counts + <code>most_common(k)</code></td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Random Indexing Into a Huge <code>deque</code>):</strong> Fast at both ends, <em>slow</em> in the middle (<code>dq[500_000]</code> is <code>O(N)</code> because it walks block links!). Pick <code>list</code> when random middle indexing dominates.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'from collections import deque, Counter; q=deque(maxlen=3); [q.append(i) for i in range(5)]; print(list(q), Counter("ababa").most_common(1))'</code></pre>
    `,
    tip: "Need a bounded telemetry buffer keeping the latest 100,000 events with zero leaks? deque(maxlen=100_000) beats hand-rolled list slicing every time.",
    selfCheck: [
      { q: "Why does deque.popleft() run in O(1) while list.pop(0) takes O(N)?", a: "deque stores items in doubly linked 62-slot blocks and just increments a head index pointer instead of shifting the whole array." },
      { q: "What happens when you append a new item to deque(maxlen=3) that already holds [1, 2, 3]?", a: "The oldest item (1) is evicted automatically in O(1), leaving [2, 3, 4]." },
      { q: "When is list still better than deque?", a: "When you need frequent O(1) random middle indexing (items[i]) or binary search with bisect." }
    ]
  },
  {
    chapter: 3,
    level: "intermediate",
    title: "3.5 List Comprehensions vs. Generator Expressions",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Square brackets <code>[x*x for x in ...]</code> allocate every single result in RAM right now; parentheses <code>(x*x for x in ...)</code> create a tiny lazy generator producing one value at a time in <code>O(1)</code> memory!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Eager</strong> (computes &amp; stores entire collection up front)</span>
        <span class="term-chip">&middot; <strong>Lazy</strong> (computes next item only when requested via <code>next()</code>)</span>
      </div>

      <h4>Eager List Comprehension vs. Lazy Generator Object</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day03/day03_05_listcomp_vs_gen.png" alt="Comparison between list comprehension allocating all values in RAM immediately versus generator expression yielding one value on demand" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Need</th><th><code>[... for ...]</code> (List Comp)</th><th><code>(... for ...)</code> (Gen Expr)</th></tr>
        <tr><td>Random access / reuse twice</td><td><strong>Yes</strong></td><td>No (single-pass exhausted)</td></tr>
        <tr><td><code>sum()</code> / <code>any()</code> / <code>max()</code> over 10M rows</td><td>Huge RAM spike</td><td><strong>Constant O(1) RAM!</strong></td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Iterating a Generator Twice):</strong> Once exhausted, a second <code>for x in gen:</code> loop yields <strong>zero items</strong> silently (no error!). Convert to a <code>list</code> only if you must scan multiple times.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import sys; l=[x*x for x in range(100000)]; g=(x*x for x in range(100000)); print(sys.getsizeof(l), sys.getsizeof(g))'</code></pre>
    `,
    tip: "Pass generator expressions directly into sum(), min(), max(), any(), and all() without wrapping them in square brackets.",
    selfCheck: [
      { q: "What happens if you pass a generator expression to sum(g) and then call list(g) right after?", a: "list(g) returns [] because the generator was already exhausted by sum(g)." },
      { q: "Why does sum(x*x for x in range(1_000_000)) use almost zero RAM compared to sum([x*x for x in range(1_000_000)])?", a: "The generator computes and discards one square at a time instead of allocating a 1-million-element list." },
      { q: "When MUST you prefer a list comprehension over a generator expression?", a: "When you need len(), random indexing (xs[i]), sorting, or iterating over the results more than once." }
    ]
  },
  {
    chapter: 3,
    level: "hard",
    title: "3.6 Timsort, <code>heapq</code> Min-Heap &amp; <code>bisect</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Python's built-in sort (<strong>Timsort</strong>) is stable and <code>O(N)</code> on already-sorted data; <code>heapq</code> turns any plain list into an <code>O(log N)</code> priority queue, and <code>bisect</code> searches sorted lists in <code>O(log N)</code>!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Timsort</strong> (hybrid merge/insertion sort; stable, exploits natural sorted runs)</span>
        <span class="term-chip">&middot; <strong><code>heapq</code></strong> (min-heap on plain list: parent <code>(i-1)//2</code>, children <code>2i+1, 2i+2</code>)</span>
        <span class="term-chip">&middot; <strong><code>bisect_left</code></strong> (binary search insertion point in <code>O(log N)</code>)</span>
      </div>

      <h4><code>heapq</code> Binary Min-Heap Mapped Onto a Plain List</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day03/day03_06_heapq_array_tree.png" alt="Array-to-binary-tree mapping inside heapq where parent index is (i-1)//2 and children are 2i+1 and 2i+2" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Tool</th><th>Return / Behavior</th><th>Complexity</th></tr>
        <tr><td><code>list.sort(key=...)</code> vs. <code>sorted()</code></td><td>In-place (returns <code>None</code>!) vs. new list</td><td><code>O(N log N)</code> worst / <code>O(N)</code> sorted</td></tr>
        <tr><td><code>heapq.heappush</code> / <code>heappop</code></td><td>Min-heap smallest item first (<code>heap[0]</code>)</td><td><code>O(log N)</code> push/pop, <code>O(1)</code> peek</td></tr>
        <tr><td><code>bisect.bisect_left</code> / <code>insort</code></td><td>Find index / insert keeping sorted</td><td><code>O(log N)</code> search / <code>O(N)</code> shift</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (<code>x = nums.sort()</code> Sets <code>x = None</code>!):</strong> Like other mutating list methods, <code>nums.sort()</code> sorts in place and returns <code>None</code>. Use <code>x = sorted(nums)</code> when you want a new sorted list.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import heapq, bisect; h=[9,3,7,1]; heapq.heapify(h); print(heapq.heappop(h), bisect.bisect_left([10,20,30], 25))'  # 1 2</code></pre>
    `,
    tip: "Need just the top 5 alerts out of 1 million rows? heapq.nlargest(5, items, key=...) avoids paying for a full sort.",
    selfCheck: [
      { q: "What does x = [3, 1, 2].sort(); print(x) output?", a: "None, because list.sort() mutates the list in place and returns None." },
      { q: "In heapq's array representation, where are the children of index i located?", a: "2*i + 1 and 2*i + 2 (and its parent is at (i - 1) // 2)." },
      { q: "Why is bisect.insort(sorted_list, x) still O(N) overall even though the search is O(log N)?", a: "Because inserting into the middle of a Python list still shifts trailing pointers via memmove." }
    ]
  },
  {
    chapter: 4,
    level: "beginner",
    title: "4.1 LEGB Scope Chain (No Block Scope for <code>if</code> / <code>for</code>!)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Unlike Java/C++ curly-brace block scoping, Python <code>if</code>, <code>for</code>, <code>while</code>, and <code>try</code> blocks do <em>not</em> create scopes: only functions, classes, and modules do, searched strictly in <strong>L &rarr; E &rarr; G &rarr; B</strong> order.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>LEGB</strong> (Local &rarr; Enclosing &rarr; Global &rarr; Built-in lookup chain)</span>
        <span class="term-chip">&middot; <strong><code>NameError</code></strong> (raised when a name is missing across all four scopes)</span>
      </div>

      <h4>CPython LEGB Scope Resolution Chain</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day04/day04_01_legb_scope_chain.png" alt="LEGB scope resolution order showing Local, Enclosing, Global, and Built-in nested namespaces" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Shadowing Built-Ins):</strong> Naming a local variable <code>list = [1, 2]</code> or <code>id = 42</code> silently shadows the Built-in scope inside that function, breaking later calls to <code>list(...)</code>!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'if True: msg="leaks out"\nprint(msg)'  # leaks out</code></pre>
    `,
    tip: "Only def, lambda, class, comprehensions, and modules introduce new namespaces in Python; loop/if variables stay visible in the surrounding function.",
    selfCheck: [
      { q: "What does if True: x = 42; print(x) do in Python vs. Java?", a: "Prints 42 in Python because if-blocks do not create a new scope; fails to compile in Java." },
      { q: "What is the exact lookup order when CPython resolves a variable name?", a: "Local (L), Enclosing (E), Global (G), Built-in (B)." },
      { q: "What exception fires when a name is absent in all four LEGB scopes?", a: "NameError." }
    ]
  },
  {
    chapter: 4,
    level: "intermediate",
    title: "4.2 <code>UnboundLocalError</code>, <code>global</code> &amp; <code>nonlocal</code> (<code>PyCellObject</code>)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Assigning anywhere inside a function marks that name as <em>local at compile time</em>, so <code>counter += 1</code> without <code>global</code> or <code>nonlocal</code> crashes with <code>UnboundLocalError</code> before even reaching the outer value!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>UnboundLocalError</code></strong> (reading a compile-time local variable before it is assigned)</span>
        <span class="term-chip">&middot; <strong><code>nonlocal</code></strong> (rebinds a variable in the nearest enclosing function via a <code>PyCellObject</code>)</span>
        <span class="term-chip">&middot; <strong><code>global</code></strong> (rebinds a module-level name; use sparingly)</span>
      </div>

      <h4><code>UnboundLocalError</code> vs. Shared <code>PyCellObject</code> via <code>nonlocal</code></h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day04/day04_02_unboundlocal_nonlocal_cell.png" alt="Comparison showing UnboundLocalError when f_locals slot is NULL versus nonlocal sharing a PyCellObject between outer and inner frames" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Keyword</th><th>Target Namespace</th><th>Typical Use</th></tr>
        <tr><td><em>(none)</em></td><td>Local frame</td><td>Standard assignments</td></tr>
        <tr><td><code>nonlocal</code></td><td>Enclosing function frame</td><td>Stateful closures / accumulators</td></tr>
        <tr><td><code>global</code></td><td>Module globals dict</td><td>Rare module-level state</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Assuming Reading Works Only Until Assignment):</strong> Even if <code>counter += 1</code> appears at the <em>bottom</em> of a function, CPython marks <code>counter</code> as local for the <em>entire</em> function body at compile time!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'c=0
def f(): c+=1
f()'  # UnboundLocalError</code></pre>
    `,
    tip: "Prefer nonlocal inside small stateful factories (or return values from pure functions) instead of mutating module globals.",
    selfCheck: [
      { q: "Why does def inc(): counter += 1 raise UnboundLocalError even when counter = 0 exists at module scope?", a: "Any assignment inside a function causes CPython to classify that name as local at compile time, so reading it first sees NULL." },
      { q: "How does nonlocal differ from global?", a: "nonlocal targets the nearest enclosing function scope (via PyCellObject), whereas global targets the module-level namespace." },
      { q: "Can you read a global variable inside a function without declaring global?", a: "Yes! You only need global when assigning/rebinding that name inside the function." }
    ]
  },
  {
    chapter: 4,
    level: "intermediate",
    title: "4.3 Comprehension Bytecode (<code>LIST_APPEND</code>) &amp; Nested Flattening",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> List comprehensions compile to a dedicated <code>LIST_APPEND</code> opcode that pushes straight into the C list array, skipping repeated <code>.append</code> attribute lookups on every iteration!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>LIST_APPEND</code></strong> (specialized bytecode skipping <code>getattr(res, 'append')</code>)</span>
        <span class="term-chip">&middot; <strong>Nested comprehension order</strong> (outer loop first, inner loop second: same left-to-right order as <code>for</code> loops)</span>
      </div>

      <h4>Bytecode: <code>[x*2 for x in r]</code> vs. Manual <code>result.append()</code></h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day04/day04_03_comprehension_bytecode.png" alt="Comparison between comprehension using LIST_APPEND opcode directly versus manual loop performing LOAD_METHOD append lookup every iteration" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <pre><code>matrix = [[1, 2], [3, 4]]
flat = [x for row in matrix for x in row]   # [1, 2, 3, 4] (outer loop first!)</code></pre>

      <div class="callout-watchout"><strong>Common Trap (3+ Level Nested Comprehensions):</strong> Anything beyond 2 short loops becomes write-only puzzle code; switch to a clean <code>yield from</code> generator function when nesting deepens.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import dis; dis.dis(lambda r: [x*2 for x in r])' | grep LIST_APPEND</code></pre>
    `,
    tip: "Read nested comprehensions left to right identically to nested for loops: [x for row in matrix for x in row].",
    selfCheck: [
      { q: "Which CPython optimization makes a list comprehension faster than a manual for-loop calling result.append(x)?", a: "The dedicated LIST_APPEND opcode writes straight into the internal C list array, avoiding per-iteration .append attribute lookups." },
      { q: "What does [x for row in [[1,2],[3,4]] for x in row] produce?", a: "[1, 2, 3, 4]: the outer loop (for row in matrix) appears first, then the inner loop." },
      { q: "What is the cleanest alternative to a 3-level nested comprehension on a large dataset?", a: "A named generator function using yield from for both readability and O(1) streaming memory." }
    ]
  },
  {
    chapter: 4,
    level: "hard",
    title: "4.4 Late-Binding Closures &amp; Loop Variable Mechanics",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Lambdas created inside a <code>for</code> loop share a single cell pointing to <code>i</code> and look it up at <strong>call time</strong> (printing <code>[2, 2, 2]</code>!); capture early with <code>lambda val=i: val</code>!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Late binding</strong> (closure resolves free variable when <em>called</em>, not when defined)</span>
        <span class="term-chip">&middot; <strong>Early binding</strong> (default argument <code>val=i</code> freezes the current loop value inside <code>__defaults__</code>)</span>
      </div>

      <h4>Late-Binding Bug (<code>[2, 2, 2]</code>) vs. Default-Arg Early Binding (<code>[0, 1, 2]</code>)</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day04/day04_04_late_binding_closure_bug.png" alt="Three lambdas sharing one PyCellObject holding i=2 at loop end versus default argument binding 0, 1, 2 separately" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <pre><code>bugs = [lambda: i for i in range(3)]
print([f() for f in bugs])             # [2, 2, 2]

fixed = [lambda val=i: val for i in range(3)]
print([f() for f in fixed])            # [0, 1, 2]</code></pre>

      <div class="callout-watchout"><strong>Common Trap (Reassigning <code>i</code> Inside <code>for i in range(5):</code>):</strong> Unlike C/Java <code>for (int i=0; ...)</code>, setting <code>i = 99</code> inside a Python <code>for</code> loop does <strong>not</strong> skip iterations: the next step just pulls <code>3</code> from the iterator!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'print([f() for f in [lambda: i for i in range(3)]], [f() for f in [lambda v=i: v for i in range(3)]])'</code></pre>
    `,
    tip: "Whenever you create callbacks/lambdas inside a loop, freeze loop values immediately with val=i or functools.partial.",
    selfCheck: [
      { q: "What does [f() for f in [lambda: i for i in range(3)]] print?", a: "[2, 2, 2]: all three lambdas share the same PyCellObject for i, which holds 2 when the loop finishes." },
      { q: "How does lambda val=i: val fix the late-binding closure bug?", a: "Default arguments evaluate once at lambda creation time, saving 0, 1, and 2 inside each function's own __defaults__ tuple." },
      { q: "What does for i in range(5): i = 99 if i == 2 else i; print(i, end=' ') output?", a: "0 1 99 3 4: reassigning i never alters what range(5) yields on the next step." }
    ]
  },
  {
    chapter: 4,
    level: "intermediate",
    title: "4.5 <code>try/except/else/finally</code>, <code>for/else</code> &amp; EAFP vs. LBYL",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Put success-only code inside <code>else:</code> (never at the bottom of <code>try:</code>) so you don't accidentally catch unrelated bugs; Python favors <strong>EAFP</strong> ("try first, catch failure"), which runs at zero setup cost in Python 3.11+!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>for / else</code></strong> (<code>else</code> runs ONLY if the loop finished without <code>break</code>)</span>
        <span class="term-chip">&middot; <strong>EAFP</strong> (Easier to Ask for Forgiveness than Permission: Pythonic)</span>
        <span class="term-chip">&middot; <strong>LBYL</strong> (Look Before You Leap: C/Java check-first style)</span>
      </div>

      <h4>Complete 4-Part <code>try / except / else / finally</code> Flow</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day04/day04_05_try_except_else_finally.png" alt="Execution flow diagram for try, except, else running only on success, and finally always running" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Style</th><th>Example</th><th>Best When</th></tr>
        <tr><td><strong>EAFP</strong> (Python)</td><td><code>try: v = d[k] except KeyError: v = 0</code></td><td>Success is common; avoids check-then-act race</td></tr>
        <tr><td><strong>LBYL</strong> (C/Java)</td><td><code>v = d[k] if k in d else 0</code></td><td>Failure is common or hot-loop exceptions are pricey</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Misreading <code>for/else</code>):</strong> Read Python's loop <code>else:</code> as <strong>"if no break happened"</strong> (NOT "if the loop never ran"!). If the loop exits via <code>break</code>, <code>else:</code> is skipped completely.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'for x in [1,2]:\n    if x==2: break\nelse: print("no break")'  # prints nothing!</code></pre>
    `,
    tip: "On Python 3.11+, static exception tables make non-throwing try blocks zero-cost, making EAFP both cleaner and faster on the happy path.",
    selfCheck: [
      { q: "When does the else block of a try/except/else/finally statement execute?", a: "Only when the try block finishes without raising any exception (keeping downstream bugs out of the except clause)." },
      { q: "When does the else block of a for/else loop execute?", a: "Only when the loop finishes naturally without executing a break statement." },
      { q: "When should you prefer LBYL over EAFP in Python?", a: "When failures are common (e.g., inside a tight hot loop) so avoiding exception-handling overhead matters." }
    ]
  },
  {
    chapter: 4,
    level: "hard",
    title: "4.6 <code>match/case</code>, Walrus (<code>:=</code>) &amp; <code>O(1)</code> Dispatch Tables",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Python 3.10's <code>match/case</code> destructures nested dicts/dataclasses with zero fall-through, walrus (<code>:=</code>) binds and checks in one expression, and a <code>dict</code> dispatch table turns an <code>O(N)</code> <code>if/elif</code> chain into <code>O(1)</code> lookup!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>match / case</code></strong> (PEP 634 structural pattern matcher; no <code>break</code> needed!)</span>
        <span class="term-chip">&middot; <strong>Walrus <code>:=</code></strong> (PEP 572 assignment expression inside <code>if</code> / <code>while</code> / comps)</span>
        <span class="term-chip">&middot; <strong>Dispatch table</strong> (<code>dict[str, Callable]</code> mapping command keys to handlers in <code>O(1)</code>)</span>
      </div>

      <h4><code>O(N)</code> <code>if/elif</code> Chain vs. <code>O(1)</code> Dictionary Dispatch Table</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day04/day04_06_dispatch_table_vs_elif.png" alt="Comparison between linear O(N) if/elif checks and constant O(1) dictionary hash dispatch table" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <pre><code># Walrus operator avoids calling calc(x) twice!
filtered = [m for x in readings if (m := calc(x)) > 100.0]

# Structural pattern matching with guard (zero fall-through):
match event:
    case {"type": "METRIC", "cpu": float(u)} if u > 90.0:
        alert(u)
    case _:
        ignore()</code></pre>

      <div class="callout-watchout"><strong>Common Trap (Unnecessary <code>break</code> or Bare Name Capture):</strong> In <code>match/case</code>, only the first matching branch runs (no fall-through!). Also, writing <code>case FOO:</code> (unqualified bare name) <em>binds a capture variable</em> named <code>FOO</code> instead of comparing against a constant unless dotted (<code>Status.FOO</code>)!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'xs=[10,20,30]; print([y for x in xs if (y:=x*2)>30])'  # [40, 60]</code></pre>
    `,
    tip: "Use match/case for nested structural shapes, a dict dispatch table (+ functools.partial) for exact command keys, and simple if/elif for numeric ranges.",
    selfCheck: [
      { q: "How does Python match/case avoid a common C/Java switch bug?", a: "There is zero fall-through: only the first matching case runs, so break statements are never needed." },
      { q: "Why is a dict dispatch table faster than a 50-branch if/elif chain for exact string commands?", a: "The dict computes a single hash lookup (O(1)) instead of scanning up to 50 sequential comparisons (O(N))." },
      { q: "What problem does (m := expensive(x)) solve inside [m for x in xs if (m := expensive(x)) > 100]?", a: "It evaluates expensive(x) once per element instead of calling it twice (once for the filter, once for the output)." }
    ]
  },
  {
    chapter: 5,
    level: "beginner",
    title: "5.1 First-Class <code>PyFunctionObject</code> &amp; <code>/</code> / <code>*</code> Signatures",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Python functions are full heap objects (<code>PyFunctionObject</code>) you can store, pass, and return like any value, and <code>/</code> plus <code>*</code> let you lock down positional-only vs. keyword-only API parameters!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>PyFunctionObject</code></strong> (C heap struct holding code, globals, defaults, closure, metadata)</span>
        <span class="term-chip">&middot; <strong>Positional-only (<code>/</code>)</strong> (PEP 570: callers cannot pass by keyword)</span>
        <span class="term-chip">&middot; <strong>Keyword-only (<code>*</code>)</strong> (PEP 3102: callers must pass by explicit name)</span>
        <span class="term-chip">&middot; <strong><code>inspect.signature</code></strong> (runtime parser for parameter kinds and defaults)</span>
      </div>

      <h4><code>PyFunctionObject</code> Living on the Heap</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day05/day05_01_pyfunctionobject_heap.png" alt="PyFunctionObject struct on heap holding func_code, func_globals, func_defaults, func_closure, doc, and annotations" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <pre><code>def configure(buf_size: int, /, timeout: float = 5.0, *, tls: bool) -> dict: ...
configure(1024, 2.0, tls=True)        # OK
# configure(buf_size=1024, tls=True)  # TypeError (before '/')
# configure(1024, 2.0, True)          # TypeError (after '*')</code></pre>

      <div class="callout-watchout"><strong>Common Trap (Ambiguous Boolean Positional Flags):</strong> Writing <code>connect(host, True, False)</code> hides meaning at call sites; putting <code>*, tls: bool, verify: bool</code> forces crystal-clear named arguments!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import inspect
def f(a, /, b=2, *, c): pass
print([(n, p.kind.name) for n, p in inspect.signature(f).parameters.items()])'</code></pre>
    `,
    tip: "Put '/' after parameters whose names you may refactor later, and put '*' before boolean/tuning flags so call sites stay self-documenting.",
    selfCheck: [
      { q: "In def f(a, /, b, *, c):, how must a and c be passed?", a: "a must be passed positionally (before '/'); c must be passed by keyword (after '*'); b accepts either." },
      { q: "Why do library authors use positional-only parameters before '/'?", a: "So they can rename internal parameter names in future versions without breaking existing callers." },
      { q: "Which standard library call inspects a function's parameter kinds and return annotation at runtime?", a: "inspect.signature(func)." }
    ]
  },
  {
    chapter: 5,
    level: "beginner",
    title: "5.2 Call-by-Object-Sharing: Mutation vs. Reassignment",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Python copies object <em>pointers</em> by value onto the callee's frame: mutating a passed list (<code>lst.append(9)</code>) is visible to the caller, while reassigning the parameter name (<code>x = 42</code>) only moves the local sticky note!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Call-by-object-sharing</strong> (also called pass-by-object-reference; identical mental model to Java references!)</span>
      </div>

      <h4>Caller &amp; Callee Sharing the Same Heap Object Pointer</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day05/day05_02_call_by_object_sharing.png" alt="Caller and callee frames both pointing to the same list on the heap where append mutates caller state while scalar rebinding does not" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Expecting Reassignment to Swap Caller Variables):</strong> Calling <code>def swap(a, b): a, b = b, a</code> only swaps the local pointers inside <code>swap</code>'s frame; the caller's names remain untouched!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'def m(lst, n): lst.append(9); n=42
a=[1]; x=10; m(a, x); print(a, x)'  # [1, 9] 10</code></pre>
    `,
    tip: "Mutate passed containers only when documented explicitly; otherwise copy or return a new collection for fewer side-effect bugs.",
    selfCheck: [
      { q: "What does def m(lst, n): lst.append(9); n=42; a=[1]; x=10; m(a, x); print(a, x) output?", a: "[1, 9] 10: append mutates the shared list in place, while n=42 only rebinds the local parameter name." },
      { q: "Is Python call-by-value or call-by-reference?", a: "Call-by-object-sharing: object pointers are passed by value, pointing at the exact same heap object." },
      { q: "Why can't a Python function swap two caller integers with a, b = b, a?", a: "Rebinding parameter names only modifies the callee's local frame, never the caller's bindings." }
    ]
  },
  {
    chapter: 5,
    level: "intermediate",
    title: "5.3 The Mutable Default Argument Trap (<code>__defaults__</code>)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Python evaluates default parameter expressions <strong>once when <code>def</code> executes</strong> (saving them in <code>func.__defaults__</code>), so <code>def f(buf=[]):</code> silently reuses the same list across every single call!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>func.__defaults__</code></strong> (tuple storing pre-evaluated positional defaults on the heap)</span>
        <span class="term-chip">&middot; <strong><code>func.__kwdefaults__</code></strong> (dict storing keyword-only defaults)</span>
      </div>

      <h4>Shared <code>__defaults__</code> List vs. Fresh <code>None</code> Sentinel</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day05/day05_03_mutable_default_trap.png" alt="Shared default list stored in func.__defaults__ accumulating items across calls versus None sentinel allocating a fresh list per call" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Also Bites <code>timestamp=datetime.now()</code>!):</strong> Putting <code>def log(msg, ts=datetime.now()):</code> freezes <code>ts</code> at module import time, stamping every log line hours later with the startup timestamp!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'def f(b=[]): b.append(1); return b
print(f(), f(), f.__defaults__)'  # [1] [1, 1] ([1, 1],)</code></pre>
    `,
    tip: "Use None as default for every mutable argument AND every dynamic expression like datetime.now() or uuid4().",
    selfCheck: [
      { q: "When is the default list [] evaluated in def append_event(ev, reg=[]):?", a: "Once when the def statement runs at import/definition time, stored inside append_event.__defaults__." },
      { q: "Why is ts=datetime.now() as a default argument just as buggy as reg=[]?", a: "It captures the single import-time timestamp instead of computing the current time on each invocation." },
      { q: "What is the standard Pythonic fix?", a: "Default to None and allocate a fresh list (or call datetime.now()) inside the function body when the argument is None." }
    ]
  },
  {
    chapter: 5,
    level: "intermediate",
    title: "5.4 Closures &amp; <code>PyCellObject</code> Survival",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> When an outer function returns an inner function referencing local variable <code>factor</code>, CPython moves <code>factor</code> into a heap <code>PyCellObject</code> so it outlives the collapsed outer stack frame cleanly!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Closure</strong> (inner function + captured free variables from enclosing scope)</span>
        <span class="term-chip">&middot; <strong><code>__closure__</code></strong> (tuple of <code>PyCellObject</code>s attached to the function)</span>
        <span class="term-chip">&middot; <strong><code>cell_contents</code></strong> (inspects the live object stored inside a closure cell)</span>
      </div>

      <h4><code>PyCellObject</code> Bridging Collapsed Outer Frame to Inner Function</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day05/day05_04_closure_cell_survival.png" alt="Outer stack frame collapsing while PyCellObject keeps captured variable alive on the heap referenced by inner.__closure__" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Holding Huge Objects in a Closure):</strong> Capturing a 500 MB DataFrame inside a tiny returned callback keeps that entire DataFrame pinned on the heap for as long as the callback lives! Extract only the tiny value you need first.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'def mk(k): return lambda x: x*k
d = mk(3); print(d(10), d.__closure__[0].cell_contents)'  # 30 3</code></pre>
    `,
    tip: "Remember: in C, returning a pointer to a stack local is undefined behavior; in Python, PyCellObject moves captured locals safely to the heap.",
    selfCheck: [
      { q: "How does CPython prevent dangling pointers when a closure outlives its enclosing function?", a: "Any enclosing local referenced by an inner function is wrapped in a heap-allocated PyCellObject pointed to by __closure__." },
      { q: "How can you inspect the live value captured inside a closure from Python code?", a: "Read fn.__closure__[0].cell_contents." },
      { q: "When should you prefer a standard class over a closure?", a: "When you need multiple methods coordinating shared mutable state cleanly." }
    ]
  },
  {
    chapter: 5,
    level: "hard",
    title: "5.5 Decorators, <code>@functools.wraps</code>, Stacking &amp; Class Decorators",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> A decorator wraps a callable (<code>@d1 @d2 def f</code> equals <code>d1(d2(f))</code>: wrapped <strong>bottom-up</strong>, called <strong>top-down</strong>); always add <code>@functools.wraps(func)</code> so <code>__name__</code>, <code>__doc__</code>, and signatures survive!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>@functools.wraps</code></strong> (copies <code>__name__</code>, <code>__doc__</code>, <code>__annotations__</code> onto wrapper)</span>
        <span class="term-chip">&middot; <strong>Parameterized decorator</strong> (3-level factory: config &rarr; decorator &rarr; wrapper)</span>
        <span class="term-chip">&middot; <strong>Class decorator</strong> (class implementing <code>__call__</code> + <code>update_wrapper</code> for rich state/<code>.reset()</code>)</span>
      </div>

      <h4>Decorator Stacking: Wrap Bottom-Up, Execute Top-Down</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day05/day05_05_decorator_stacking_wrapping.png" alt="Stacking decorators showing bottom-up wrapping at definition time and top-down wrapper execution at call time" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Forgetting <code>@functools.wraps</code>):</strong> Skipping <code>@functools.wraps(func)</code> turns every decorated function's <code>__name__</code> into <code>"wrapper"</code> and wipes <code>__doc__</code>, breaking logging, FastAPI/Click introspection, and docs!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'def d(tag):
    def dec(fn):
        def w(): print(tag, end=" "); fn()
        return w
    return dec
@d("1")
@d("2")
def hi(): print("hi")
hi()'  # 1 2 hi</code></pre>
    `,
    tip: "Need a decorator with .reset() or live counters? Use a class-based decorator implementing __call__ and functools.update_wrapper(self, func).",
    selfCheck: [
      { q: "In @d1 / @d2 / def target():, which decorator wraps target first and which wrapper executes first at call time?", a: "d2 wraps target first (bottom-up: d1(d2(target))); d1's wrapper executes first at call time (top-down)." },
      { q: "Why is @functools.wraps(func) essential in production decorators?", a: "It preserves __name__, __doc__, __annotations__, and __wrapped__ so logs, docs, and test tools still identify the original function." },
      { q: "How many nested def levels does a parameterized decorator like @retry(max_attempts=3) require?", a: "Three: factory(config) -> decorator(func) -> wrapper(*args, **kwargs)." }
    ]
  },
  {
    chapter: 5,
    level: "hard",
    title: "5.6 <code>partial</code>, <code>lru_cache</code>, <code>cache</code>, <code>cached_property</code> &amp; <code>map/filter/reduce</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> <code>functools.partial</code> freezes args while keeping identity, <code>@cache</code>/<code>@lru_cache</code> store results on the <em>function</em> (shared across calls, thread-safe), while <code>@cached_property</code> caches per <em>instance</em> inside <code>self.__dict__</code>!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>lru_cache(maxsize=N)</code></strong> (bounded LRU memoization; args MUST be hashable!)</span>
        <span class="term-chip">&middot; <strong><code>@functools.cache</code></strong> (Python 3.9+ unbounded fast memoization)</span>
        <span class="term-chip">&middot; <strong><code>@cached_property</code></strong> (computes once, stores directly in <code>instance.__dict__</code>; NOT thread-safe)</span>
        <span class="term-chip">&middot; <strong><code>functools.partial</code></strong> (pre-fills args, preserves <code>__name__</code>/<code>.func</code>/<code>.keywords</code>)</span>
      </div>

      <h4>Where Cache Results Live: <code>@cache</code> vs. <code>@cached_property</code></h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day05/day05_06_cache_vs_cached_property.png" alt="Comparison showing functools.cache storing shared entries on the function object versus cached_property writing directly into instance.__dict__" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Decorator</th><th>Cache Location</th><th>Eviction</th><th>Thread-Safe?</th></tr>
        <tr><td><code>@lru_cache(maxsize=N)</code></td><td>Function object</td><td>LRU</td><td>Yes</td></tr>
        <tr><td><code>@functools.cache</code></td><td>Function object</td><td>Never (unbounded!)</td><td>Yes</td></tr>
        <tr><td><code>@cached_property</code></td><td><code>instance.__dict__</code></td><td>Never (until <code>del obj.prop</code>)</td><td>No</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (<code>@lru_cache</code> on Instance Methods Leaks <code>self</code>!):</strong> Decorating a normal instance method with <code>@lru_cache</code> caches <code>self</code> inside the shared function-level dict, keeping every instance alive forever! Use <code>@cached_property</code> for per-instance values.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import functools
@functools.lru_cache(maxsize=4)
def sq(n): return n*n
print(sq(5), sq(5), sq.cache_info())'  # 25 25 CacheInfo(hits=1, misses=1, ...)</code></pre>
    `,
    tip: "Pass already-named functions straight to lazy map()/filter(), prefer comprehensions over lambdas, and reserve functools.reduce() for true folds.",
    selfCheck: [
      { q: "Where does @functools.cached_property store its computed value after the first access?", a: "Directly inside the instance's __dict__, bypassing the descriptor on subsequent attribute reads." },
      { q: "Why does passing a list argument to an @lru_cache function raise TypeError?", a: "lru_cache keys its internal dictionary by function arguments, so every argument must be hashable (use tuple instead)." },
      { q: "How does functools.partial beat lambda for pre-filling function arguments?", a: "partial keeps readable introspection (.func, .args, .keywords) and avoids cryptic <lambda> names." }
    ]
  },
  {
    chapter: 6,
    level: "beginner",
    title: "6.1 Iterator Protocol &amp; <code>for</code>-Loop Bytecode",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Every Python <code>for</code> loop lowers to <code>GET_ITER</code> (calls <code>__iter__</code>) plus <code>FOR_ITER</code> (calls <code>__next__</code> until <code>StopIteration</code> fires), separating <em>iterables</em> (containers) from stateful <em>iterators</em>!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Iterable</strong> (implements <code>__iter__()</code> returning an iterator)</span>
        <span class="term-chip">&middot; <strong>Iterator</strong> (implements <code>__iter__()</code> returning <code>self</code> + <code>__next__()</code>)</span>
        <span class="term-chip">&middot; <strong><code>StopIteration</code></strong> (signal ending the <code>FOR_ITER</code> loop cleanly)</span>
      </div>

      <h4>Bytecode Lowering of <code>for item in collection:</code></h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day06/day06_01_iterator_protocol_for_loop.png" alt="Python for-loop bytecode sequence showing GET_ITER, FOR_ITER calling next, STORE_FAST, and StopIteration exit" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Confusing Iterable vs. Iterator):</strong> A <code>list</code> is an <em>iterable</em> (calling <code>iter(xs)</code> twice gives two independent cursors), while an <em>iterator</em> or generator yields items once and returns <code>self</code> from <code>__iter__</code>!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import dis
def f(xs):
    for x in xs: pass
dis.dis(f)' | grep -E "GET_ITER|FOR_ITER"</code></pre>
    `,
    tip: "Java uses hasNext() + next(); Python uses next() directly and raises StopIteration when exhausted (caught automatically by for loops).",
    selfCheck: [
      { q: "What two dunder methods define a Python Iterator?", a: "__iter__ (returning self) and __next__ (returning the next value or raising StopIteration)." },
      { q: "Which two opcodes drive a CPython for-loop?", a: "GET_ITER (calls iter() once) and FOR_ITER (calls next() repeatedly until StopIteration)." },
      { q: "Why can you loop over a list twice but not over a generator twice?", a: "A list is an iterable that produces a fresh iterator on each iter(list) call; a generator is its own single-pass iterator." }
    ]
  },
  {
    chapter: 6,
    level: "beginner",
    title: "6.2 Generator Frame Suspension (<code>CO_GENERATOR</code>)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Calling a function containing <code>yield</code> does <em>not</em> run a single line yet: CPython returns a tiny heap <code>PyGenObject</code> whose execution frame freezes locals and instruction pointer at each <code>yield</code>!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>CO_GENERATOR</code></strong> (flag set on <code>f_code.co_flags</code> when compiler sees <code>yield</code>)</span>
        <span class="term-chip">&middot; <strong><code>PyGenObject</code></strong> (heap object holding suspended <code>f_locals</code> + <code>f_lasti</code>)</span>
      </div>

      <h4>Generator Frame Suspension &amp; Resumption</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day06/day06_02_generator_frame_suspension.png" alt="Generator execution suspending f_locals and instruction pointer at yield 1 and resuming seamlessly on next()" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Forgetting Validation Runs Late):</strong> If you put argument validation inside a generator function, it won't execute until the caller calls <code>next(gen)</code> for the first time! Validate eagerly inside a wrapper function if needed.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'def g(): print("started"); yield 1
x = g(); print("created"); print(next(x))'  # prints: created, started, 1</code></pre>
    `,
    tip: "A generator object consumes only ~0.2 KiB whether it streams 1,000 or 1,000,000,000 items: memory stays O(1) until a consumer stores results.",
    selfCheck: [
      { q: "What happens immediately when you call gen = count_up() on a function containing yield?", a: "Zero body code runs; CPython allocates and returns a paused PyGenObject." },
      { q: "What two pieces of state stay frozen inside a suspended generator frame?", a: "Local variables (f_locals) and the bytecode instruction pointer (f_lasti)." },
      { q: "What happens if you call len(gen) on a generator object?", a: "TypeError: object of type 'generator' has no len() because values are produced lazily on demand." }
    ]
  },
  {
    chapter: 6,
    level: "intermediate",
    title: "6.3 Bi-Directional Generators: <code>send()</code> &amp; <code>close()</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Generators can also <em>consume</em> data: <code>gen.send(val)</code> injects <code>val</code> right back as the result of the paused <code>yield</code> expression, and <code>gen.close()</code> raises <code>GeneratorExit</code> so <code>finally:</code> cleans up resources!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Priming</strong> (calling <code>next(gen)</code> once to reach the first <code>yield</code> before <code>send()</code>)</span>
        <span class="term-chip">&middot; <strong><code>GeneratorExit</code></strong> (special exception raised by <code>gen.close()</code> to run <code>finally</code>)</span>
      </div>

      <h4>Two-Way <code>yield</code> &amp; <code>send()</code> Data Flow</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day06/day06_03_coroutine_send_yield.png" alt="Bi-directional coroutine diagram showing next priming the generator to yield, then send(10) injecting value back as new_val" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Sending Non-<code>None</code> Before Priming):</strong> Calling <code>gen.send(10)</code> on a brand-new unstarted generator raises <code>TypeError: can't send non-None value to a just-started generator</code>! Always call <code>next(gen)</code> (or <code>gen.send(None)</code>) first.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'def avg():
    t=c=0; a=None
    while True:
        v=yield a; t+=v; c+=1; a=t/c
g=avg(); next(g); print(g.send(10), g.send(20))'  # 10.0 15.0</code></pre>
    `,
    tip: "Remember: calling gen.close() raises GeneratorExit inside the suspended frame so finally blocks release open files or sockets cleanly.",
    selfCheck: [
      { q: "Why must you call next(gen) before calling gen.send(10) on a fresh generator?", a: "The generator must advance to its first yield expression before there is a paused receiver waiting for a sent value." },
      { q: "What exception does gen.close() inject into a suspended generator?", a: "GeneratorExit, triggering finally cleanup blocks immediately." },
      { q: "What happens if a generator catches GeneratorExit and tries to yield another value?", a: "CPython raises RuntimeError: generator ignored GeneratorExit." }
    ]
  },
  {
    chapter: 6,
    level: "intermediate",
    title: "6.4 <code>yield from</code> Delegation &amp; <code>@contextlib.contextmanager</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> <code>yield from sub()</code> wires the caller straight through to a sub-generator (forwarding <code>next()</code>, <code>send()</code>, and exceptions transparently), and <code>@contextmanager</code> turns one single-<code>yield</code> generator into a <code>with</code> block!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>yield from</code></strong> (PEP 380 delegation forwarding values, <code>send()</code>, and exceptions)</span>
        <span class="term-chip">&middot; <strong><code>@contextmanager</code></strong> (before <code>yield</code> = <code>__enter__</code>; <code>finally</code> after <code>yield</code> = <code>__exit__</code>)</span>
      </div>

      <h4><code>yield from</code> Sub-Generator Delegation Pipeline</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day06/day06_04_yield_from_delegation.png" alt="Caller communicating transparently through parent generator gi_yieldfrom directly with sub-generators" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <pre><code>@contextmanager
def timer(label):
    t0 = time.perf_counter()
    try:
        yield
    finally:
        print(f"{label}: {time.perf_counter() - t0:.4f}s")</code></pre>

      <div class="callout-watchout"><strong>Common Trap (Omitting <code>try / finally</code> Inside <code>@contextmanager</code>):</strong> If code inside the caller's <code>with</code> block raises an exception and your generator lacks <code>try: yield finally: cleanup()</code>, the cleanup code <em>after</em> <code>yield</code> never runs!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'def a(): yield 1; yield 2
def both(): yield from a(); yield 3
print(list(both()))'  # [1, 2, 3]</code></pre>
    `,
    tip: "Use yield from whenever forwarding sub-generators or flattening nested iterables; wrap @contextmanager yields inside try / finally always.",
    selfCheck: [
      { q: "How does yield from sub() beat writing for x in sub(): yield x?", a: "It transparently delegates send(), throw(), and close() directly to the sub-generator with lower overhead." },
      { q: "In @contextlib.contextmanager, what runs if an exception happens inside the caller's with-block?", a: "The exception is thrown into the yield point, so cleanup runs ONLY if wrapped in try: yield finally: cleanup()." },
      { q: "How many times must a @contextmanager generator yield?", a: "Exactly once (yielding 0 or 2+ times raises RuntimeError)." }
    ]
  },
  {
    chapter: 6,
    level: "intermediate",
    title: "6.5 <code>O(1)</code> Streaming Pipelines vs. Batch Materialization &amp; <code>itertools</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Chaining pure generator stages (<code>stringify(keep_even(double(source(N))))</code>) processes 100 GB datasets with <strong>one item in flight at a time (~200 B RAM!)</strong>, whereas batch lists materialize tens of megabytes at every single stage!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Pipeline stage</strong> (accepts <code>Iterable[T]</code>, yields <code>Iterator[U]</code>)</span>
        <span class="term-chip">&middot; <strong><code>itertools.batched</code></strong> (Python 3.12+ chunking into fixed tuples for bulk inserts)</span>
        <span class="term-chip">&middot; <strong><code>itertools.islice / chain / compress</code></strong> (C-speed zero-copy combinators)</span>
      </div>

      <h4>Batch Intermediate Lists vs. <code>O(1)</code> Generator Pipeline</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day06/day06_05_batch_vs_pipeline_memory.png" alt="Comparison showing batch list stages holding megabytes in RAM simultaneously versus generator pipeline holding one item in O(1) memory" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Holding a Reference to a Suspended Generator With Huge Locals):</strong> Even in streaming code, if a paused generator holds a big local buffer in <code>f_locals</code>, that RAM stays pinned until the generator exhausts or is deleted!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import itertools
print(list(itertools.compress(["A","B","C"], [True, False, True])))  # ["A", "C"]
print(list(itertools.takewhile(lambda x: x < 5, [1,2,4,9,2])))       # [1, 2, 4]'</code></pre>
    `,
    tip: "Use generator functions for branching/stateful/try-finally stages and compact generator expressions for one-line maps and filters.",
    selfCheck: [
      { q: "Why does stringify(keep_even(double(source(1_000_000)))) use constant O(1) memory?", a: "Each stage pulls and emits one item at a time on demand; no intermediate list is ever allocated." },
      { q: "How does itertools.takewhile(lambda x: x < 90, [12, 18, 95, 11]) differ from filter()?", a: "takewhile stops permanently at the first element failing the predicate (returning [12, 18]); filter checks every element ([12, 18, 11])." },
      { q: "Which Python 3.12+ helper chunks a streaming generator into fixed-size batches for bulk DB inserts?", a: "itertools.batched(iterable, batch_size)." }
    ]
  },
  {
    chapter: 6,
    level: "hard",
    title: "6.6 Async Generators (<code>async def</code> + <code>yield</code> &amp; <code>async for</code>)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Combining <code>async def</code> with <code>yield</code> creates an <strong>async generator</strong> iterated via <code>async for</code>: each <code>await</code> suspends only the coroutine (never the OS thread!), letting the event loop handle thousands of concurrent streams!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Async generator</strong> (Python 3.6+: <code>async def</code> containing <code>yield</code>)</span>
        <span class="term-chip">&middot; <strong><code>StopAsyncIteration</code></strong> (signals end of an <code>async for</code> loop)</span>
      </div>

      <h4>How <code>async for</code> Cooperates With the Event Loop</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day06/day06_06_async_generator_event_loop.png" alt="Async generator suspending at await asyncio.sleep to free the event loop for other coroutines before yielding next record to async for" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Loop</th><th>Blocks Thread?</th><th>Exhaustion Signal</th><th>Use Case</th></tr>
        <tr><td><code>for x in gen():</code></td><td>Yes (until <code>next()</code> returns)</td><td><code>StopIteration</code></td><td>Files, CPU streams</td></tr>
        <tr><td><code>async for x in agen():</code></td><td><strong>No</strong> (suspends coroutine)</td><td><code>StopAsyncIteration</code></td><td>WebSockets, async DB cursors, paginated APIs</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Using <code>for</code> Instead of <code>async for</code>):</strong> Looping over an async generator with a normal <code>for</code> raises <code>TypeError: 'async_generator' object is not iterable</code>! Always consume with <code>async for</code> inside an <code>async def</code> function.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import asyncio
async def s():
    for i in range(3): await asyncio.sleep(0); yield i
async def m(): print([x async for x in s()])
asyncio.run(m())'  # [0, 1, 2]</code></pre>
    `,
    tip: "Async comprehensions ([x async for x in stream()]) work cleanly in Python 3.6+ whenever you genuinely need to materialize a small bounded async feed.",
    selfCheck: [
      { q: "What exception ends an async for loop cleanly?", a: "StopAsyncIteration." },
      { q: "What is the key concurrency difference between regular for and async for?", a: "Regular for blocks the thread while waiting; async for yields control to the event loop at every await so other tasks keep progressing." },
      { q: "What happens if you accidentally iterate an async generator using a plain for loop?", a: "TypeError: 'async_generator' object is not iterable." }
    ]
  },
  {
    chapter: 7,
    level: "beginner",
    title: "7.1 Classes as Live Heap Objects (<code>type</code>, <code>__new__</code>, <code>__init__</code> &amp; Method Kinds)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Unlike Java where classes vanish into compile-time blueprints, every Python <code>class</code> is a <strong>live mutable heap object</strong> (<code>PyTypeObject</code>) created at runtime by the metaclass <code>type</code>.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>__new__(cls, ...)</code></strong> (allocates raw instance)</span>
        <span class="term-chip">&middot; <strong><code>__init__(self, ...)</code></strong> (initializes fields)</span>
        <span class="term-chip">&middot; <strong><code>@classmethod</code> / <code>@staticmethod</code></strong> (<code>cls</code> vs. no implicit arg)</span>
      </div>

      <h4>Metaclass &rarr; Class &rarr; Instance Heap Hierarchy</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day07/day07_01_class_instance_metaclass.png" alt="Hierarchy showing metaclass type creating a class PyTypeObject on the heap, which instantiates individual PyObject instances holding __dict__" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Method Type</th><th>First Arg</th><th>Best Use Case</th></tr>
        <tr><td>Instance method</td><td><code>self</code></td><td>Operates on one object's state</td></tr>
        <tr><td><code>@classmethod</code></td><td><code>cls</code></td><td>Alternate constructors (<code>from_dict</code>), subclass-safe</td></tr>
        <tr><td><code>@staticmethod</code></td><td><em>(none)</em></td><td>Pure helper/validator grouped with the class</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Singleton <code>__new__</code> Still Runs <code>__init__</code>):</strong> If <code>__new__</code> returns an existing instance of the same class, Python <em>still</em> invokes <code>__init__</code> on it, silently overwriting existing fields unless you guard initialization!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'class Sample: pass
s = Sample()
print(type(s) is Sample, type(Sample) is type, isinstance(Sample, object))'  # True True True</code></pre>
    `,
    tip: "Use @classmethod instead of cramming conditional parsing logic into __init__: subclasses inherit alternate constructors cleanly because cls points to the caller class.",
    selfCheck: [
      { q: "What is the structural difference between __new__ and __init__?", a: "__new__(cls, ...) allocates and returns the raw PyObject on the heap; __init__(self, ...) initializes attributes on that already-allocated object." },
      { q: "What metaclass creates ordinary Python class objects on the heap?", a: "type (every class is an instance of type)." },
      { q: "When should you reach for @classmethod over @staticmethod?", a: "When you need cls, such as alternate constructors (from_dict) that must return the right subclass." }
    ]
  },
  {
    chapter: 7,
    level: "intermediate",
    title: "7.2 Instance <code>__dict__</code> Overhead vs. <code>__slots__</code> Memory Layout",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Every ordinary Python instance carries its own hash table (<code>__dict__</code>), costing <strong>~150 to 200 bytes before storing any real data</strong>. Declaring <code>__slots__</code> replaces that dictionary with fixed C-level pointer slots and blocks typo attributes!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>self.__dict__</code></strong> (per-instance dynamic hash table)</span>
        <span class="term-chip">&middot; <strong><code>__slots__</code></strong> (fixed-schema pointer array, no <code>__dict__</code>)</span>
      </div>

      <h4>Standard <code>__dict__</code> Instance vs. Slotted Instance</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day07/day07_02_dict_vs_slots_memory.png" alt="Memory layout comparing a standard Python object pointing to a PyDictObject hash table versus a compact slotted object storing inline slot pointers with no __dict__" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Feature</th><th>Standard Class</th><th><code>__slots__ = ("x", "y")</code></th></tr>
        <tr><td>Per-instance dict</td><td>Yes (<code>~152+ B</code> total)</td><td>No (<code>~48 B</code> total)</td></tr>
        <tr><td>Dynamic new attrs</td><td>Allowed</td><td>Raises <code>AttributeError</code></td></tr>
        <tr><td>1M instances overhead</td><td>~150+ MB wasted</td><td>Massive RAM reduction</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Inheriting From an Unslotted Parent):</strong> If a child class defines <code>__slots__ = ("z",)</code> but its parent class does <em>not</em> declare <code>__slots__</code>, Python still attaches a <code>__dict__</code> from the parent and you lose the memory savings!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import sys
class A:
    def __init__(self, x, y): self.x, self.y = x, y
class B:
    __slots__ = ("x", "y")
    def __init__(self, x, y): self.x, self.y = x, y
a, b = A(1, 2), B(1, 2)
print("A:", sys.getsizeof(a) + sys.getsizeof(a.__dict__), "B:", sys.getsizeof(b))'</code></pre>
    `,
    tip: "On Python 3.10+, @dataclass(slots=True) gives you both zero boilerplate and compact slotted storage (covered in Day 08).",
    selfCheck: [
      { q: "Why does a standard Python object consume roughly 150+ bytes before holding much data?", a: "Each instance owns a separate __dict__ hash table to allow arbitrary dynamic attributes." },
      { q: "What happens if you assign an undeclared attribute p.z = 3 on a slotted instance?", a: "Python raises AttributeError, giving built-in typo protection." },
      { q: "What happens if a slotted subclass inherits from a parent without __slots__?", a: "The parent re-introduces __dict__, negating the memory savings." }
    ]
  },
  {
    chapter: 7,
    level: "hard",
    title: "7.3 Multiple Inheritance, <code>super()</code>, C3 MRO &amp; Abstract Base Classes",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> When classes form a diamond hierarchy, CPython uses <strong>C3 linearization</strong> (<code>cls.__mro__</code>) so every ancestor runs <strong>exactly once</strong> when every class cooperates via <code>super()</code>. Use <code>abc.ABC</code> when you want runtime-enforced interface contracts.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>C3 MRO</strong> (deterministic left-to-right linearization in <code>__mro__</code>)</span>
        <span class="term-chip">&middot; <strong>Cooperative <code>super()</code></strong> (calls <em>next class in MRO</em>, not always direct parent)</span>
        <span class="term-chip">&middot; <strong><code>abc.ABC</code></strong> (raises <code>TypeError</code> if abstract methods are missing)</span>
      </div>

      <h4>C3 Linearization Order in a Diamond Hierarchy</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day07/day07_03_mro_c3_diamond.png" alt="Diamond inheritance graph of SmartSensor inheriting from NetworkDevice and StorageDevice which both inherit from Device, linearized to SmartSensor -> NetworkDevice -> StorageDevice -> Device -> object" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Concept</th><th>Behavior</th></tr>
        <tr><td><code>SmartSensor.__mro__</code></td><td><code>SmartSensor &rarr; NetworkDevice &rarr; StorageDevice &rarr; Device &rarr; object</code></td></tr>
        <tr><td><code>super().setup()</code> inside <code>NetworkDevice</code></td><td>Calls <code>StorageDevice.setup()</code> (NOT <code>Device</code> directly!)</td></tr>
        <tr><td>Missing <code>@abstractmethod</code></td><td>Raises <code>TypeError</code> on instantiation (class definition still succeeds)</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Calling <code>Parent.setup(self)</code> Directly):</strong> Hardcoding a parent name inside a diamond breaks C3 cooperation and executes the shared base class <code>Device.setup()</code> twice! Always call <code>super()</code>.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'class A:
    def f(self): print("A")
class B(A):
    def f(self): print("B"); super().f()
class C(A):
    def f(self): print("C"); super().f()
class D(B, C):
    def f(self): print("D"); super().f()
print([k.__name__ for k in D.__mro__]); D().f()'  # D -> B -> C -> A -> object</code></pre>
    `,
    tip: "Think of super() as 'next in line in type(self).__mro__', not 'my immediate superclass'.",
    selfCheck: [
      { q: "In diamond D(B, C) inheriting from A with cooperative super(), what is the call order?", a: "D, B, C, A (each class runs exactly once)." },
      { q: "How can you inspect the exact method lookup order of any class?", a: "Read cls.__mro__ (or call cls.mro())." },
      { q: "When does abc.ABC raise TypeError if a subclass forgets an @abstractmethod?", a: "At instantiation time when calling SubClass(), not when the class statement runs." }
    ]
  },
  {
    chapter: 7,
    level: "intermediate",
    title: "7.4 Class Attribute Shadowing, Dunder Protocols &amp; the Hash Contract",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Assigning <code>cfg1.threads = 16</code> does <strong>not</strong> mutate the shared class attribute; it silently creates a shadowing entry inside <code>cfg1.__dict__</code>! Meanwhile, overriding <code>__eq__</code> disables <code>__hash__</code> automatically so mutable objects cannot corrupt sets or dicts.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>__repr__</code> vs. <code>__str__</code></strong> (debug/code vs. user display)</span>
        <span class="term-chip">&middot; <strong><code>NotImplemented</code></strong> (comparison fallback sentinel)</span>
        <span class="term-chip">&middot; <strong><code>@total_ordering</code></strong> (generates missing order ops from <code>__eq__</code> + <code>__lt__</code>)</span>
      </div>

      <h4>Shadowing a Class Attribute Through an Instance</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day07/day07_04_class_attr_shadowing.png" alt="Diagram showing cfg1.active_threads = 16 creating a local entry in cfg1.__dict__ while cfg2.__dict__ stays empty and still resolves to the class attribute 4" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Dunder / Rule</th><th>Contract</th></tr>
        <tr><td><code>__repr__</code> / <code>__str__</code></td><td><code>str()</code> falls back to <code>__repr__</code> if omitted</td></tr>
        <tr><td>Incompatible comparison</td><td>Return <code>NotImplemented</code> (never raise <code>TypeError</code> directly)</td></tr>
        <tr><td>Override <code>__eq__</code> only</td><td>Python sets <code>__hash__ = None</code> (raises <code>TypeError: unhashable</code>)</td></tr>
        <tr><td>Hash contract</td><td>If <code>a == b</code>, then <code>hash(a) == hash(b)</code> and immutable fields only</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Forgetting <code>__hash__</code> on Value Objects):</strong> Adding <code>__eq__</code> to a coordinate or key class without <code>__hash__</code> immediately breaks putting it in a <code>set</code>, <code>dict</code>, or <code>@lru_cache</code>!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'class K:
    def __init__(self, x): self.x = x
    def __eq__(self, o): return isinstance(o, K) and self.x == o.x
print(K.__hash__)'  # None</code></pre>
    `,
    tip: "Mutate shared class attributes explicitly via ClassName.attr = value, never through an instance reference.",
    selfCheck: [
      { q: "What happens when you run cfg1.active_threads = 16 when active_threads is a class attribute?", a: "It writes a new shadowing key into cfg1.__dict__; cfg2 and the class keep the old value." },
      { q: "What should __lt__ or __eq__ return when given an unrelated object type?", a: "Return the singleton NotImplemented so Python can try the reflected operation before raising TypeError." },
      { q: "Why does Python set __hash__ = None when a class overrides __eq__?", a: "To protect the hash-equality contract (equal objects must produce identical hashes)." }
    ]
  },
  {
    chapter: 7,
    level: "beginner",
    title: "7.5 Encapsulation Conventions (<code>_</code>, <code>__</code> Mangling) &amp; <code>@property</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Python skips Java's compiler-enforced <code>private</code>/<code>protected</code> keywords. A single underscore (<code>_buf</code>) is a gentleman's agreement; a double underscore (<code>__key</code>) triggers <strong>name mangling</strong> to <code>_ClassName__key</code> to prevent accidental subclass collisions, not real security.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>_attr</code></strong> (internal convention)</span>
        <span class="term-chip">&middot; <strong><code>__attr</code></strong> (mangled to <code>_ClassName__attr</code>)</span>
        <span class="term-chip">&middot; <strong><code>@property</code></strong> (zero-churn validation without Java <code>getX()</code>/<code>setX()</code>)</span>
      </div>

      <h4>How Double-Underscore Name Mangling Appears in <code>__dict__</code></h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day07/day07_05_name_mangling_private.png" alt="Instance __dict__ showing public_id, _internal_buffer, and __secret_key stored physically as _BasePipeline__secret_key" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Syntax</th><th>Stored Key in <code>__dict__</code></th><th>Meaning</th></tr>
        <tr><td><code>self.name</code></td><td><code>"name"</code></td><td>Public API</td></tr>
        <tr><td><code>self._name</code></td><td><code>"_name"</code></td><td>Protected by convention</td></tr>
        <tr><td><code>self.__name</code></td><td><code>"_ClassName__name"</code></td><td>Avoids accidental subclass name clash</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Treating <code>__secret</code> as True Access Control):</strong> Any caller can still read or write <code>obj._BaseClass__secret</code> directly. It prevents accidental overriding in subclasses, not deliberate inspection.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'class Base:
    def __init__(self): self.__k = 42
b = Base()
print(b.__dict__, b._Base__k)'  # {'_Base__k': 42} 42</code></pre>
    `,
    tip: "Expose clean public attributes from day one. Add @property + @attr.setter later only when validation or computation is needed, keeping call sites unchanged.",
    selfCheck: [
      { q: "What key is physically stored in obj.__dict__ when class Vault sets self.__secret = 'x'?", a: "'_Vault__secret' (name mangling prepends _ClassName)." },
      { q: "What is the main purpose of double-underscore name mangling in Python?", a: "Preventing accidental attribute collisions in inheritance hierarchies (not cryptographic security)." },
      { q: "Why does idiomatic Python skip writing Java-style getX() / setX() boilerplate upfront?", a: "@property lets you add getter/setter validation later without breaking obj.x caller syntax." }
    ]
  },
  {
    chapter: 7,
    level: "hard",
    title: "7.6 Descriptor Protocol (<code>__get__</code>, <code>__set__</code>, <code>__delete__</code>) &amp; Lookup Order",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> A <strong>descriptor</strong> is a class attribute defining <code>__get__</code>, <code>__set__</code>, or <code>__delete__</code>. It is the engine behind <code>@property</code>, methods, <code>@classmethod</code>, and <code>@staticmethod</code>, and <strong>data descriptors beat <code>obj.__dict__</code></strong> on every attribute lookup!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Data descriptor</strong> (defines <code>__set__</code> or <code>__delete__</code>)</span>
        <span class="term-chip">&middot; <strong>Non-data descriptor</strong> (defines <code>__get__</code> only, e.g. functions)</span>
      </div>

      <h4>Exact Precedence of <code>obj.attr</code> Attribute Lookup</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day07/day07_06_descriptor_lookup_precedence.png" alt="Lookup precedence flowchart: 1. Data descriptor on type(obj).__mro__, 2. obj.__dict__, 3. Non-data descriptor or class attr on type(obj).__mro__, 4. __getattr__ or AttributeError" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Priority</th><th>Where CPython Looks</th><th>Example</th></tr>
        <tr><td>1 (Highest)</td><td>Data descriptor on <code>type(obj).__mro__</code></td><td><code>@property</code> with setter, <code>TypedField</code></td></tr>
        <tr><td>2</td><td>Instance dictionary <code>obj.__dict__</code></td><td>Normal instance fields</td></tr>
        <tr><td>3</td><td>Non-data descriptor / class attr</td><td>Regular methods, <code>@cached_property</code></td></tr>
        <tr><td>4 (Fallback)</td><td><code>__getattr__</code> or <code>AttributeError</code></td><td>Dynamic proxies</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Forgetting <code>if obj is None: return self</code>):</strong> When a descriptor is accessed on the <em>class</em> (<code>SensorReading.value</code>), Python passes <code>obj=None</code> to <code>__get__</code>. Returning <code>self</code> prevents crashes during introspection!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'class DataDesc:
    def __get__(self, obj, t=None): return "from_desc"
    def __set__(self, obj, v): pass
class C: x = DataDesc()
c = C(); c.__dict__["x"] = "from_dict"
print(c.x)'  # from_desc (data descriptor wins over __dict__!)</code></pre>
    `,
    tip: "Use @property for one-off validation on a single class; write a reusable descriptor (like TypedField) when many classes share the exact same invariant.",
    selfCheck: [
      { q: "What makes a descriptor a data descriptor vs. a non-data descriptor?", a: "A data descriptor implements __set__ or __delete__ (in addition to __get__); a non-data descriptor implements only __get__." },
      { q: "In obj.attr lookup, which wins if both a data descriptor and obj.__dict__['attr'] exist?", a: "The data descriptor on type(obj).__mro__ always wins over obj.__dict__." },
      { q: "Why does @functools.cached_property act as a non-data descriptor?", a: "It only defines __get__, so once it writes the computed value into obj.__dict__, future reads hit __dict__ directly in O(1)." }
    ]
  },
  {
    chapter: 8,
    level: "beginner",
    title: "8.1 <code>@dataclass</code> Code Generation &amp; 1M-Object Memory (<code>__dict__</code> vs. <code>slots=True</code>)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> <code>@dataclass</code> (PEP 557) auto-generates <code>__init__</code>, <code>__repr__</code>, and <code>__eq__</code> from your type hints at class load time. Adding <code>slots=True</code> (Python 3.10+) swaps out each object's <code>~128 B</code> <code>__dict__</code> hash table for a flat C-pointer array, slashing 1M-object overhead from <strong>~152 MB down to ~48 MB (~68% saved!)</strong>.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>@dataclass</code></strong> (generates <code>__init__</code>, <code>__repr__</code>, <code>__eq__</code>)</span>
        <span class="term-chip">&middot; <strong><code>slots=True</code></strong> (Python 3.10+: flat pointer layout, no <code>__dict__</code>)</span>
        <span class="term-chip">&middot; <strong><code>order=True</code></strong> (adds <code>&lt;, &lt;=, &gt;, &gt;=</code>)</span>
      </div>

      <h4>1,000,000 Instances: Standard <code>__dict__</code> vs. Slotted Layout</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day08/day08_01_dict_vs_slots_1m.png" alt="Memory comparison showing 1,000,000 standard __dict__ instances taking roughly 152 MB overhead versus slotted instances taking roughly 48 MB overhead" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Feature</th><th><code>@dataclass</code></th><th><code>@dataclass(slots=True)</code></th><th><code>namedtuple</code></th></tr>
        <tr><td>Storage</td><td><code>__dict__</code> hash table</td><td>Flat C pointer array</td><td>C tuple array</td></tr>
        <tr><td>Overhead / instance</td><td>~152 B</td><td>~48 B</td><td>~48 B</td></tr>
        <tr><td>Typo protection</td><td>No</td><td>Yes (<code>AttributeError</code>)</td><td>Yes</td></tr>
        <tr><td>Tuple unpackable</td><td>No</td><td>No</td><td>Yes</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Expecting Runtime Type Checks):</strong> <code>@dataclass</code> ignores type hints at runtime! Passing <code>age="thirty"</code> to <code>age: int</code> succeeds silently without raising any error.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'from dataclasses import dataclass
@dataclass
class Read:
    read_id: str
    pos: int = 0
print(Read("R1"), Read("R1") == Read("R1", 0))'  # Read(read_id='R1', pos=0) True</code></pre>
    `,
    tip: "Default to @dataclass(slots=True, frozen=True) on Python 3.10+ for high-volume immutable records: compact, hashable, and typo-proof in one line.",
    selfCheck: [
      { q: "Which three methods does a bare @dataclass generate by default?", a: "__init__, __repr__, and __eq__ (order=True adds comparison operators; frozen=True adds __hash__)." },
      { q: "Roughly how much instance-overhead RAM does slots=True save for 1M 3-field records?", a: "About 68% (~152 MB down to ~48 MB) by eliminating each instance's __dict__ hash table." },
      { q: "Does @dataclass enforce type annotations at runtime?", a: "No; hints are metadata for readers, IDEs, and mypy. Use Pydantic or explicit checks at system boundaries." }
    ]
  },
  {
    chapter: 8,
    level: "intermediate",
    title: "8.2 <code>field()</code>, <code>default_factory</code>, <code>__post_init__</code> &amp; Serialization",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Unlike plain functions (which silently share mutable defaults!), <code>@dataclass</code> <strong>blocks</strong> <code>flags: list = []</code> with a <code>ValueError</code> at class definition time. Use <code>field(default_factory=list)</code> so every instance gets its own isolated list!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>default_factory</code></strong> (fresh mutable object per instance)</span>
        <span class="term-chip">&middot; <strong><code>__post_init__</code></strong> (validation &amp; derived fields after <code>__init__</code>)</span>
        <span class="term-chip">&middot; <strong><code>asdict()</code> / <code>astuple()</code></strong> (deep-copy conversion)</span>
      </div>

      <h4>Isolated Per-Instance Lists via <code>default_factory=list</code></h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day08/day08_02_default_factory_isolation.png" alt="Two dataclass instances s1 and s2 pointing to separate heap list objects created by field(default_factory=list)" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th><code>field(...)</code> Option</th><th>Effect</th></tr>
        <tr><td><code>default_factory=list</code></td><td>Calls <code>list()</code> freshly per instance</td></tr>
        <tr><td><code>repr=False</code></td><td>Hides secrets/tokens from <code>repr(obj)</code></td></tr>
        <tr><td><code>compare=False</code></td><td>Excludes noisy timestamps from <code>==</code></td></tr>
        <tr><td><code>init=False</code></td><td>Marks derived fields populated in <code>__post_init__</code></td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (<code>asdict()</code> in Hot Loops):</strong> <code>dataclasses.asdict()</code> recursively <em>deep-copies</em> nested fields to detach references. Inside tight serialization loops, building <code>{"id": obj.id}</code> manually is dramatically faster!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'from dataclasses import dataclass, field
@dataclass
class Sample:
    name: str
    flags: list = field(default_factory=list)
    token: str = field(default="SECRET", repr=False)
a, b = Sample("A"), Sample("B"); a.flags.append("PASS")
print(a, b.flags)'  # Sample(name='A', flags=['PASS']) []</code></pre>
    `,
    tip: "Mark derived fields with field(init=False) and compute + validate invariants inside __post_init__ so invalid objects can never be constructed.",
    selfCheck: [
      { q: "What happens if you write flags: list = [] in a @dataclass?", a: "Python raises ValueError: mutable default <class 'list'> for field flags is not allowed; use default_factory=list." },
      { q: "How do you hide an API token from repr(obj) while keeping it accessible?", a: "Declare it with field(default='...', repr=False)." },
      { q: "Why is dataclasses.asdict() slow on hot serialization paths?", a: "It deep-copies nested structures internally to avoid shared references." }
    ]
  },
  {
    chapter: 8,
    level: "hard",
    title: "8.3 Slotted Inheritance Trap &amp; <code>typing.Protocol</code> Structural Subtyping",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> If a slotted parent class is subclassed <em>without</em> declaring <code>__slots__</code> on the child, CPython quietly adds a <code>__dict__</code> back onto the child! Separately, <code>typing.Protocol</code> (PEP 544) gives Python static duck typing: any class with matching fields and methods qualifies <strong>without subclassing</strong>.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Nominal typing</strong> (<code>abc.ABC</code>: must inherit)</span>
        <span class="term-chip">&middot; <strong>Structural typing</strong> (<code>typing.Protocol</code>: matches shape)</span>
        <span class="term-chip">&middot; <strong><code>@runtime_checkable</code></strong> (allows <code>isinstance(x, MyProto)</code>)</span>
      </div>

      <h4>Why Omitting <code>__slots__</code> in a Child Re-Introduces <code>__dict__</code></h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day08/day08_03_slots_inheritance_trap.png" alt="Comparison between BadChild(Parent) omitting __slots__ and regaining a __dict__ versus GoodChild(Parent) declaring __slots__=('y',) and staying compact" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Mechanism</th><th>Requires Subclassing?</th><th>Primary Check</th></tr>
        <tr><td><code>abc.ABC</code> + <code>@abstractmethod</code></td><td>Yes (nominal)</td><td>Runtime <code>TypeError</code> on init</td></tr>
        <tr><td><code>typing.Protocol</code></td><td>No (structural)</td><td>Static (<code>mypy</code> / <code>pyright</code>)</td></tr>
        <tr><td><code>@runtime_checkable Protocol</code></td><td>No (structural)</td><td>Static + basic <code>isinstance()</code></td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Empty <code>class Child(SlottedParent): pass</code>):</strong> Forgetting <code>__slots__ = ()</code> on even an empty subclass silently brings <code>__dict__</code> back and cancels the RAM optimization!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'class Parent: __slots__ = ("x",)
class Bad(Parent): pass
class Good(Parent): __slots__ = ("y",)
print("Bad dict:", hasattr(Bad(), "__dict__"), "Good dict:", hasattr(Good(), "__dict__"))'  # True False</code></pre>
    `,
    tip: "Prefer typing.Protocol when accepting third-party or unrelated classes (like mocks, DNA objects, and slotted dataclasses) through one clean function signature.",
    selfCheck: [
      { q: "What happens if class BadChild(SlottedParent): pass omits __slots__?", a: "CPython attaches a __dict__ to BadChild instances, undoing the memory savings." },
      { q: "What is the core difference between typing.Protocol and abc.ABC?", a: "Protocol uses structural subtyping (duck typing without inheritance); ABC uses nominal subtyping (explicit subclassing) enforced at runtime." },
      { q: "Which decorator enables isinstance(obj, MyProtocol) checks at runtime?", a: "@typing.runtime_checkable." }
    ]
  },
  {
    chapter: 8,
    level: "intermediate",
    title: "8.4 <code>frozen=True</code> Hashing &amp; the Shallow Immutability Trap",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> <code>@dataclass(frozen=True)</code> locks every field pointer so <code>c.items = [4, 5]</code> raises <code>FrozenInstanceError</code>, and auto-generates <code>__hash__</code>. <strong>Warning:</strong> immutability is <em>shallow</em>, so a nested <code>list</code> can still mutate in-place via <code>c.items.append(4)</code>!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>FrozenInstanceError</code></strong> (subclass of <code>AttributeError</code>)</span>
        <span class="term-chip">&middot; <strong>Shallow immutability</strong> (pointers locked, mutable targets still open)</span>
      </div>

      <h4>Locked Outer Pointer vs. Mutable Inner <code>list</code></h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day08/day08_04_frozen_shallow_immutability.png" alt="Frozen dataclass Container locking the items attribute pointer against reassignment while allowing c.items.append(4) to mutate the heap list in place" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Using a Frozen Dataclass With a Nested <code>list</code> as a Dict Key):</strong> Even with <code>frozen=True</code>, calling <code>hash(Container([1, 2]))</code> raises <code>TypeError: unhashable type: 'list'</code>! Switch nested collections to <code>tuple</code> or <code>frozenset</code> for true deep immutability.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'from dataclasses import dataclass, FrozenInstanceError
@dataclass(frozen=True)
class Box: items: list
b = Box([1, 2]); b.items.append(3); print(b.items)
try: b.items = []
except FrozenInstanceError as e: print("blocked:", type(e).__name__)'  # [1, 2, 3] / blocked: FrozenInstanceError</code></pre>
    `,
    tip: "Pair frozen=True with tuple fields instead of list fields whenever an instance needs to be safely cached, hashed, or shared across threads.",
    selfCheck: [
      { q: "What exception does assigning to a field on a @dataclass(frozen=True) raise?", a: "dataclasses.FrozenInstanceError (a subclass of AttributeError)." },
      { q: "Why does c.items.append(4) succeed on a frozen dataclass containing a list?", a: "frozen=True locks field reassignment (the pointer), not the internal state of mutable containers it points to." },
      { q: "How do you make a frozen dataclass with collection fields truly immutable and hashable?", a: "Store immutable containers such as tuple or frozenset instead of list or dict." }
    ]
  },
  {
    chapter: 8,
    level: "hard",
    title: "8.5 Dataclass Inheritance Field Ordering, <code>kw_only=True</code> &amp; Pydantic",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Generated dataclass <code>__init__</code> signatures concatenate <code>[parent fields] + [child fields]</code>. If a parent has a default value and a child adds a <em>required</em> field, Python raises <code>TypeError</code> unless you give the child a default or set <code>kw_only=True</code> (Python 3.10+).</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>kw_only=True</code></strong> (Python 3.10+: avoids positional ordering conflict)</span>
        <span class="term-chip">&middot; <strong>Pydantic <code>BaseModel</code></strong> (runtime validation + coercion at API edges)</span>
      </div>

      <h4>Why Child Required Fields Clash With Parent Defaults</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day08/day08_05_dataclass_inheritance_kw_only.png" alt="Diagram comparing broken positional concatenation (parent default before child required raises TypeError) versus fixing it with @dataclass(kw_only=True)" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Concern</th><th><code>@dataclass</code></th><th>Pydantic <code>BaseModel</code></th></tr>
        <tr><td>Runtime validation</td><td>No (hints ignored)</td><td>Yes (<code>ValidationError</code>)</td></tr>
        <tr><td>Type coercion</td><td>No</td><td>Yes (<code>"5" &rarr; 5</code>)</td></tr>
        <tr><td>Dependency</td><td>Standard library</td><td>Third-party (<code>pip install pydantic</code>)</td></tr>
        <tr><td>Sweet spot</td><td>Internal domain models</td><td>API payloads, JSON configs, user input</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Using <code>@dataclass</code> at Untrusted API Boundaries):</strong> Because dataclasses never validate types or coerce strings at runtime, malformed JSON fields slip silently deep into business logic before crashing far from the source.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'from dataclasses import dataclass
@dataclass
class P: name: str = "default"
try:
    @dataclass
    class Bad(P): value: int
except TypeError as e:
    print("caught:", e)'  # non-default argument 'value' follows default argument</code></pre>
    `,
    tip: "Clean architecture rule: Pydantic BaseModel at the outer boundary (HTTP/CLI/config), lightweight @dataclass(slots=True) inside the core domain layer.",
    selfCheck: [
      { q: "Why does class BadChild(ParentWithDefault): value: int raise TypeError?", a: "Dataclass __init__ puts parent fields first, placing required value after a defaulted parent parameter." },
      { q: "Which Python 3.10+ flag lets a child dataclass keep required fields after a defaulted parent?", a: "@dataclass(kw_only=True), making child fields keyword-only." },
      { q: "When should you pick Pydantic BaseModel over stdlib @dataclass?", a: "At system boundaries (APIs, config files, untrusted input) where runtime validation, coercion, and JSON serialization matter." }
    ]
  },
  {
    chapter: 8,
    level: "beginner",
    title: "8.6 Immutable Updates With <code>dataclasses.replace()</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Frozen dataclasses never mutate in-place. Instead, <code>dataclasses.replace(config, threads=16)</code> returns a <strong>brand-new instance</strong> with just those overridden fields changed while leaving the original safely untouched!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>dataclasses.replace()</code></strong> (copies fields + applies overrides into a new instance)</span>
        <span class="term-chip">&middot; <strong>Functional / Event-sourced update</strong> (no shared-state side effects)</span>
      </div>

      <h4>Producing a New Frozen Instance via <code>replace()</code></h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day08/day08_06_dataclasses_replace_immutable.png" alt="Diagram showing config (threads=4, unchanged) passed into dataclasses.replace(config, threads=16, timeout_ms=10000) producing a distinct new object high_perf_config" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Forgetting to Capture the Return Value):</strong> Calling <code>replace(cfg, threads=16)</code> without assigning it does <em>nothing</em> to <code>cfg</code>! Always bind the returned object (<code>fast_cfg = replace(cfg, threads=16)</code>).</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'from dataclasses import dataclass, replace
@dataclass(frozen=True)
class Cfg: sample: str; threads: int = 4
c1 = Cfg("S1"); c2 = replace(c1, threads=16)
print(c1.threads, c2.threads, c1 is c2)'  # 4 16 False</code></pre>
    `,
    tip: "replace() even re-runs __post_init__ validation on the new instance, guaranteeing derived fields and invariants stay consistent after every update.",
    selfCheck: [
      { q: "Does dataclasses.replace(cfg, threads=16) mutate cfg in-place?", a: "No; it constructs and returns a new instance with the specified overrides, leaving cfg untouched." },
      { q: "What happens to derived fields computed in __post_init__ when you call replace()?", a: "replace() calls __init__ (and therefore __post_init__) on the new instance, keeping derived fields and validations up to date." },
      { q: "What does (c1 is replace(c1, threads=16)) evaluate to?", a: "False; replace() always returns a distinct object." }
    ]
  },
  {
    chapter: 9,
    level: "beginner",
    title: "9.1 Gradual Typing, Runtime Erasure &amp; Modern Syntax",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Python type hints have <strong>zero effect on runtime speed or memory layout</strong>. CPython saves them in <code>__annotations__</code> and erases them from execution; only static analyzers like <code>mypy</code> or <code>pyright</code> enforce them before code ships!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>__annotations__</code></strong> (metadata dict stored on functions/classes)</span>
        <span class="term-chip">&middot; <strong><code>list[str]</code> / <code>T | None</code></strong> (modern Python 3.10+ syntax, no <code>typing.List</code>/<code>Optional</code>)</span>
      </div>

      <h4>Static Analyzer vs. CPython Runtime Execution</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day09/day09_01_gradual_typing_erasure.png" alt="Split pipeline showing type hints inspected by Mypy/Pyright statically while CPython ignores them during bytecode execution" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Legacy (3.8)</th><th>Modern (3.10+)</th></tr>
        <tr><td><code>typing.List[str]</code></td><td><code>list[str]</code></td></tr>
        <tr><td><code>typing.Dict[str, int]</code></td><td><code>dict[str, int]</code></td></tr>
        <tr><td><code>typing.Optional[float]</code></td><td><code>float | None</code></td></tr>
        <tr><td><code>typing.Union[int, str]</code></td><td><code>int | str</code></td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Assuming Hints Guard Bad Runtime Inputs):</strong> Calling <code>add("hi", "!")</code> on <code>def add(a: int, b: int) -&gt; int</code> returns <code>"hi!"</code> with zero error in CPython! Always validate untrusted boundary payloads explicitly.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'def add(a: int, b: int) -> int: return a + b
print(add("hi", "!"), add.__annotations__)'</code></pre>
    `,
    tip: "Run mypy --strict in CI so type mismatches fail the build before they ever hit production.",
    selfCheck: [
      { q: "Where does CPython store type annotations while skipping runtime enforcement?", a: "In the function or class __annotations__ dictionary." },
      { q: "What happens at runtime if you pass strings to def add(a: int, b: int) -> int: return a + b?", a: "CPython runs it normally and returns the concatenated string because hints are erased during execution." },
      { q: "What modern Python 3.10+ syntax replaces Optional[float]?", a: "float | None." }
    ]
  },
  {
    chapter: 9,
    level: "intermediate",
    title: "9.2 <code>Any</code> vs. <code>object</code>, <code>Literal</code>, <code>TypedDict</code> &amp; <code>TypeVar</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> <code>Any</code> tells Mypy <em>"turn off checking completely"</em> (dangerous!), whereas <code>object</code> says <em>"any valid Python value, so narrow it with <code>isinstance()</code> before calling methods"</em> (100% type-safe!).</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>Literal["A", "B"]</code></strong> (restricts values to exact constants)</span>
        <span class="term-chip">&middot; <strong><code>TypedDict</code></strong> (static schema for plain dicts)</span>
        <span class="term-chip">&middot; <strong><code>TypeVar</code> / <code>Generic[T]</code></strong> (reusable typed containers)</span>
      </div>

      <h4><code>Any</code> (Safety Disabled) vs. <code>object</code> (Narrowing Required)</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day09/day09_02_any_vs_object_narrowing.png" alt="Comparison showing Any allowing unchecked method calls that crash at runtime versus object requiring isinstance narrowing before calling .strip()" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Construct</th><th>Use When</th></tr>
        <tr><td><code>object</code></td><td>Accepting unknown values safely before narrowing</td></tr>
        <tr><td><code>Literal["DEBUG", "RELEASE"]</code></td><td>Small fixed set of allowed string/int constants</td></tr>
        <tr><td><code>TypedDict</code></td><td>Heterogeneous JSON dicts without class overhead</td></tr>
        <tr><td><code>TypeVar</code> + <code>Generic[T]</code></td><td>Generic stacks, caches, and algorithms</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Using <code>dict[str, Any]</code> Everywhere):</strong> <code>Any</code> spreads silently through expressions and hides <code>KeyError</code> / <code>AttributeError</code> bugs from Mypy. Prefer <code>TypedDict</code> or <code>@dataclass</code>!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'from typing import TypedDict, Literal
class Payload(TypedDict):
    chrom: str
    mode: Literal["DEBUG", "RELEASE"]
print(Payload(chrom="chr1", mode="RELEASE"))'</code></pre>
    `,
    tip: "Default to object over Any for unknown inputs: Mypy forces you to prove the type before calling any type-specific method.",
    selfCheck: [
      { q: "What is the key safety difference between Any and object in Mypy?", a: "Any disables type checking completely (allowing crashing calls); object only permits base object operations until narrowed with isinstance()." },
      { q: "When is TypedDict preferred over a @dataclass?", a: "When validating heterogeneous JSON-like dictionaries without converting them into class instances." },
      { q: "How do you restrict a parameter strictly to 'DEBUG', 'RELEASE', or 'PROFILE'?", a: "Annotate it with Literal['DEBUG', 'RELEASE', 'PROFILE']." }
    ]
  },
  {
    chapter: 9,
    level: "intermediate",
    title: "9.3 <code>NewType</code> Zero-Overhead Semantic Safety &amp; PEP 8 / 257",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> <code>NewType("PatientId", str)</code> stops you from accidentally swapping <code>patient_id</code> and <code>sample_id</code> arguments in Mypy while returning a <strong>plain <code>str</code> with zero wrapper object and zero extra bytes at runtime!</strong></div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>NewType</code></strong> (static identity, runtime identity function)</span>
        <span class="term-chip">&middot; <strong>PEP 8 naming</strong> (<code>snake_case</code>, <code>PascalCase</code>, <code>SCREAMING_SNAKE_CASE</code>)</span>
        <span class="term-chip">&middot; <strong>PEP 257 docstrings</strong> (Google Args / Returns / Raises)</span>
      </div>

      <h4>Distinct Static Types, Identical Runtime String</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day09/day09_03_newtype_zero_overhead.png" alt="NewType showing Mypy rejecting PatientId vs SampleId swaps statically while runtime keeps a plain zero-overhead str object" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Using <code>isinstance(x, PatientId)</code>):</strong> Because <code>NewType</code> creates no real runtime class (it is just an identity function in Python), <code>isinstance(x, PatientId)</code> fails at runtime! Use it purely for static safety.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'from typing import NewType
PatientId = NewType("PatientId", str)
p = PatientId("P_909")
print(p, type(p), p == "P_909")'  # P_909 <class 'str'> True</code></pre>
    `,
    tip: "Wrap same-primitive domain IDs (UserId, OrderId, SampleId, PatientId) in NewType so argument-order bugs fail immediately during static checks.",
    selfCheck: [
      { q: "What is the runtime cost of PatientId = NewType('PatientId', str); p = PatientId('P9')?", a: "Zero extra wrapper overhead: p is just the plain str 'P9'." },
      { q: "What bug does NewType prevent in functions taking (patient_id, sample_id)?", a: "Mypy catches accidental argument swaps even though both values are strings at runtime." },
      { q: "Can you pass a NewType to isinstance() at runtime?", a: "No; NewType is not a real runtime class, only a static typing marker." }
    ]
  },
  {
    chapter: 9,
    level: "hard",
    title: "9.4 Defensive Exceptions, <code>raise ... from</code> Chaining &amp; Bare <code>except:</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Build a clean module exception tree under a base class (<code>BasePipelineError</code>), always wrap low-level failures using <code>raise DomainError(...) from err</code> to preserve <code>__cause__</code>, and <strong>never write bare <code>except:</code></strong> (it traps Ctrl+C!).</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>from err</code></strong> (sets <code>__cause__</code>, preserves root traceback)</span>
        <span class="term-chip">&middot; <strong><code>from None</code></strong> (sets <code>__cause__ = None</code>, <code>__suppress_context__ = True</code>)</span>
      </div>

      <h4>Explicit Exception Chaining With <code>__cause__</code></h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day09/day09_04_exception_chaining_cause.png" alt="Diagram contrasting raise DomainError from err (preserves FileNotFoundError in __cause__) versus raise ... from None (suppresses internal context)" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Pattern</th><th>Effect</th></tr>
        <tr><td><code>except:</code> (bare)</td><td>Swallows <code>KeyboardInterrupt</code> &amp; <code>SystemExit</code> (avoid!)</td></tr>
        <tr><td><code>except Exception as err:</code></td><td>Safe broad catch; signals still terminate cleanly</td></tr>
        <tr><td><code>raise HighLevel(...) from err</code></td><td>Attaches <code>err</code> to <code>__cause__</code></td></tr>
        <tr><td><code>raise PermissionError(...) from None</code></td><td>Hides noisy/sensitive internal details</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Bare <code>except:</code> in Worker/Cluster Jobs):</strong> Catching bare <code>except:</code> traps <code>SystemExit</code> and <code>KeyboardInterrupt</code>, preventing Ctrl+C and job schedulers from terminating stuck processes cleanly!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'try:
    try: int("bad")
    except ValueError as e: raise RuntimeError("parse failed") from e
except RuntimeError as outer:
    print("cause:", type(outer.__cause__).__name__)
try:
    try: 1/0
    except ZeroDivisionError: raise PermissionError("denied") from None
except PermissionError as p:
    print("suppressed:", p.__cause__, p.__suppress_context__)'</code></pre>
    `,
    tip: "Give every package a root BaseXxxError(Exception) so callers can catch your whole domain cleanly without catching unrelated bugs.",
    selfCheck: [
      { q: "Why is a bare except: clause dangerous in long-running services?", a: "It catches BaseException subclasses including KeyboardInterrupt and SystemExit, blocking graceful shutdown." },
      { q: "Which exception attribute stores the original error when using raise DomainError(...) from err?", a: "__cause__." },
      { q: "What does raise PermissionError('denied') from None set?", a: "__cause__ = None and __suppress_context__ = True, hiding internal implementation details from the traceback." }
    ]
  },
  {
    chapter: 9,
    level: "hard",
    title: "9.5 <code>ParamSpec</code> Decorator Signatures &amp; <code>Self</code> Fluent Builders",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> A decorator typed with <code>(*args, **kwargs)</code> blinds Mypy to the wrapped function's real parameters. <code>ParamSpec</code> (Python 3.10+) threads the exact signature straight through, while <code>Self</code> (Python 3.11+) keeps fluent builder chains returning the <em>subclass</em> type!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>P = ParamSpec("P")</code></strong> (captures full parameter list)</span>
        <span class="term-chip">&middot; <strong><code>*args: P.args, **kwargs: P.kwargs</code></strong> (required paired spelling)</span>
        <span class="term-chip">&middot; <strong><code>typing.Self</code></strong> (binds to actual caller class in subclasses)</span>
      </div>

      <h4>Threading Signatures Through Decorators With <code>ParamSpec</code></h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day09/day09_05_paramspec_signature_threading.png" alt="Comparison showing decorator without ParamSpec erasing parameter types to (*args, **kwargs) versus with ParamSpec preserving exact parameter names, defaults, and keyword-only flags" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Using <code>P</code> Without <code>.args</code> / <code>.kwargs</code>):</strong> Mypy requires both <code>*args: P.args</code> and <code>**kwargs: P.kwargs</code> together on the wrapper function. Writing <code>*args: P</code> fails static checking!</div>

      <h4>How to Verify It</h4>
      <pre><code># In Python 3.10+ (or via typing_extensions on 3.9):
from typing import ParamSpec, TypeVar, Callable
import functools
P = ParamSpec("P"); R = TypeVar("R")
def audit(fn: Callable[P, R]) -> Callable[P, R]:
    @functools.wraps(fn)
    def wrapper(*args: P.args, **kwargs: P.kwargs) -> R:
        return fn(*args, **kwargs)
    return wrapper</code></pre>
    `,
    tip: "On Python 3.9/3.10 projects that want Self today, write from __future__ import annotations and import Self from typing_extensions.",
    selfCheck: [
      { q: "Why do naive (*args, **kwargs) decorators weaken Mypy checking?", a: "They erase the wrapped function's parameter names, types, and keyword-only constraints." },
      { q: "What exact parameter annotations must a ParamSpec decorator wrapper use?", a: "def wrapper(*args: P.args, **kwargs: P.kwargs) -> R:." },
      { q: "What problem does typing.Self solve in fluent builder classes?", a: "Subclasses calling inherited builder methods keep their subclass return type instead of widening back to the base class." }
    ]
  },
  {
    chapter: 9,
    level: "hard",
    title: "9.6 Type Narrowing With <code>isinstance</code> &amp; <code>TypeGuard</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Mypy automatically narrows a variable inside <code>if isinstance(x, str):</code>, but <code>isinstance</code> cannot inspect <em>inside</em> generic collections like <code>list[str]</code>. Returning <code>TypeGuard[list[str]]</code> (Python 3.10+) teaches Mypy your custom predicate!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>isinstance()</code> narrowing</strong> (built into Mypy for single objects)</span>
        <span class="term-chip">&middot; <strong><code>TypeGuard[T]</code></strong> (custom predicate narrowing for collections/complex rules)</span>
      </div>

      <h4>Narrowing Collection Contents With <code>TypeGuard[list[str]]</code></h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day09/day09_06_typeguard_collection_narrowing.png" alt="Side-by-side showing isinstance narrowing a single variable versus TypeGuard narrowing list[unknown] to list[str] so data[0].upper() passes Mypy" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Empty List Passing <code>all(...)</code>):</strong> <code>all(isinstance(i, str) for i in [])</code> returns <code>True</code> vacuously, which is fine for <code>list[str]</code> iteration, though remember <code>data[0]</code> still requires a non-empty check!</div>

      <h4>How to Verify It</h4>
      <pre><code># Python 3.10+ (or typing_extensions.TypeGuard on 3.9):
def is_list_of_str(val):
    return isinstance(val, list) and all(isinstance(x, str) for x in val)
print(is_list_of_str(["a", "b"]), is_list_of_str([1, "b"]))  # True False</code></pre>
    `,
    tip: "Combine isinstance() checks for top-level unions (int | str | None) with TypeGuard predicates whenever validating homogeneous lists or dict payloads.",
    selfCheck: [
      { q: "What can TypeGuard[list[str]] express that isinstance() cannot?", a: "Narrowing the element types inside a generic collection (or arbitrary custom predicate logic)." },
      { q: "What does Mypy automatically do inside if isinstance(val, str): when val is typed as object?", a: "It narrows val to str inside the block, allowing safe calls like val.strip()." },
      { q: "What does is_list_of_str([]) return if written as all(isinstance(x, str) for x in val)?", a: "True (vacuously true for empty iterables), so still guard against IndexError before indexing [0]." }
    ]
  },
  {
    chapter: 10,
    level: "beginner",
    title: "10.1 CPython 3-Layer <code>_io</code> Stack &amp; Explicit UTF-8",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> When you open a text file in Python, you actually get a 3-layer stack in C: <code>TextIOWrapper</code> decodes UTF-8, <code>BufferedReader</code> grabs <strong>8 KiB chunks</strong> to cut OS syscalls, and <code>FileIO</code> talks to the kernel file descriptor (FD).</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>File descriptor (FD)</strong> (integer OS handle)</span>
        <span class="term-chip">&middot; <strong>8 KiB buffer</strong> (<code>io.DEFAULT_BUFFER_SIZE = 8192</code>)</span>
        <span class="term-chip">&middot; <strong><code>encoding="utf-8"</code></strong> (always pass explicitly!)</span>
      </div>

      <h4>CPython 3-Layer Text I/O Architecture</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day10/day10_01_cpython_3layer_io.png" alt="Layered diagram showing User Code -> TextIOWrapper (UTF-8) -> BufferedReader (8 KiB RAM buffer) -> FileIO (raw OS syscalls) -> Kernel FD" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Mode</th><th>Top Layer</th><th>Behavior</th></tr>
        <tr><td><code>"r"</code> / <code>"w"</code></td><td><code>TextIOWrapper</code></td><td>Decodes/encodes bytes &harr; <code>str</code></td></tr>
        <tr><td><code>"rb"</code> / <code>"wb"</code></td><td><code>BufferedReader</code> / <code>Writer</code></td><td>Raw <code>bytes</code>, zero decoding cost</td></tr>
        <tr><td><code>buffering=0</code> (binary)</td><td><code>FileIO</code></td><td>Unbuffered raw OS syscall per call</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Omitting <code>encoding="utf-8"</code>):</strong> Python falls back to <code>locale.getpreferredencoding()</code> (often <code>cp1252</code> on Windows vs. <code>UTF-8</code> on Linux/macOS), silently corrupting non-ASCII text or throwing <code>UnicodeDecodeError</code> across machines.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import io; print("default buf:", io.DEFAULT_BUFFER_SIZE)'  # 8192</code></pre>
    `,
    tip: "In Python 3, always pass encoding='utf-8' on every text open(), Path.read_text(), and Path.write_text() call.",
    selfCheck: [
      { q: "What is the layer order from user code down to the OS kernel for open(p, 'r')?", a: "TextIOWrapper -> BufferedReader -> FileIO -> OS kernel read()." },
      { q: "What is CPython's default BufferedReader chunk size?", a: "8,192 bytes (8 KiB), amortizing user/kernel syscall switches." },
      { q: "Why should you always specify encoding='utf-8' explicitly?", a: "Without it, open() depends on the OS locale default, which breaks portability across Windows/Linux/macOS." }
    ]
  },
  {
    chapter: 10,
    level: "intermediate",
    title: "10.2 Context Managers (<code>__enter__</code>/<code>__exit__</code>, <code>@contextmanager</code> &amp; <code>ExitStack</code>)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Python's <code>with</code> block works like Java's <code>try-with-resources</code> or C++ RAII: <code>__exit__</code> is <strong>guaranteed to run</strong> even when an exception crashes the body. Use <code>contextlib.ExitStack</code> when you open a dynamic number of files at runtime!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>__exit__(exc_type, exc_val, exc_tb)</code></strong> (returns <code>True</code> to suppress error)</span>
        <span class="term-chip">&middot; <strong><code>@contextmanager</code></strong> (single-<code>yield</code> generator shortcut)</span>
        <span class="term-chip">&middot; <strong><code>ExitStack</code></strong> (manages N dynamic resources)</span>
      </div>

      <h4>Normal vs. Exception Exit Lifecycle</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day10/day10_02_context_manager_exit_flow.png" alt="Flowchart showing __enter__ binding resource, normal exit calling __exit__(None, None, None), and exception path calling __exit__(typ, val, tb) with False propagating or True suppressing" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Accidentally Returning <code>True</code> From <code>__exit__</code>):</strong> Returning a truthy value from <code>__exit__</code> <em>silently swallows exceptions</em> raised inside the <code>with</code> block! Return <code>False</code> or <code>None</code> unless suppression is genuinely intended.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'class CM:
    def __enter__(self): print("enter"); return self
    def __exit__(self, t, v, tb): print("exit:", t.__name__ if t else None); return False
with CM(): pass
try:
    with CM(): raise ValueError("boom")
except ValueError: print("propagated")'</code></pre>
    `,
    tip: "With contextlib.ExitStack, stack.enter_context(open(p)) closes all opened handles in reverse (LIFO) order even if opening file #37 fails.",
    selfCheck: [
      { q: "What happens if __exit__ returns True after an exception occurs inside the with block?", a: "The exception is suppressed and execution continues after the with block." },
      { q: "When should you reach for contextlib.ExitStack?", a: "When managing a dynamic, runtime-determined number of files or context managers cleanly." },
      { q: "What arguments does __exit__ receive when a with block exits normally without errors?", a: "(None, None, None)." }
    ]
  },
  {
    chapter: 10,
    level: "hard",
    title: "10.3 Zero-Copy <code>mmap</code> &amp; Modern <code>pathlib.Path</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> For multi-gigabyte binary indices or reference files, <code>mmap.mmap()</code> maps the file straight into your process's virtual address space so <code>mm[100:200]</code> reads directly from the OS page cache with <strong>zero extra <code>read()</code> copies</strong>!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>mmap.ACCESS_READ</code></strong> (read-only virtual mapping)</span>
        <span class="term-chip">&middot; <strong><code>pathlib.Path</code></strong> (PEP 428: <code>/</code> join operator, <code>.stem</code>, <code>.suffix</code>, <code>.parent</code>)</span>
      </div>

      <h4>Standard <code>read()</code> Copy vs. Zero-Copy <code>mmap</code></h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day10/day10_03_mmap_zero_copy_virtual_mem.png" alt="Comparison showing standard read() copying from disk to kernel page cache to user buffer versus mmap mapping kernel page cache directly into virtual address space" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th><code>Path("/data/runs/sample.vcf")</code></th><th>Value</th></tr>
        <tr><td><code>.parent</code></td><td><code>Path("/data/runs")</code></td></tr>
        <tr><td><code>.name</code></td><td><code>"sample.vcf"</code></td></tr>
        <tr><td><code>.stem</code></td><td><code>"sample"</code></td></tr>
        <tr><td><code>.suffix</code></td><td><code>".vcf"</code></td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Forgetting to Close <code>mmap</code>):</strong> Always wrap <code>mmap.mmap(...)</code> inside a <code>with</code> block so virtual mappings and file descriptors are released promptly (especially critical on Windows where mapped files cannot be deleted).</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'from pathlib import Path
p = Path("/data/runs/sample.vcf")
print(p.parent, "|", p.name, "|", p.stem, "|", p.suffix)'</code></pre>
    `,
    tip: "Use mmap.mmap(f.fileno(), length=0, access=mmap.ACCESS_READ) for fast binary .find() and slicing across 10+ GB files without blowing RAM.",
    selfCheck: [
      { q: "How does mmap reduce overhead on massive binary files?", a: "It maps the OS page cache directly into the process virtual address space, eliminating extra kernel-to-user read() buffer copies." },
      { q: "What does Path('/data/runs/sample.vcf').stem return?", a: "'sample' (filename without its final extension)." },
      { q: "What does length=0 mean in mmap.mmap(f.fileno(), length=0, access=mmap.ACCESS_READ)?", a: "Map the entire file." }
    ]
  },
  {
    chapter: 10,
    level: "beginner",
    title: "10.4 <code>for line in f:</code> Streaming vs. <code>readlines()</code> OOM &amp; Flushing",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Calling <code>f.readlines()</code> on a 50 GB file tries to materialize every line into one giant RAM list and gets OOM-killed. Iterating <code>for line in f:</code> keeps <strong>constant <code>O(1)</code> memory</strong> using CPython's internal 8 KiB buffer!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>for line in f:</code></strong> (<code>O(1)</code> lazy line iterator)</span>
        <span class="term-chip">&middot; <strong><code>f.flush()</code></strong> (pushes user-space buffer to OS kernel)</span>
      </div>

      <h4><code>readlines()</code> Memory Spike vs. Constant Streaming</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day10/day10_04_readlines_oom_vs_streaming.png" alt="Memory comparison showing f.readlines() loading a massive list into RAM until OOM kill versus for line in f keeping flat O(1) memory" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Unflushed Writes Invisible to Subprocesses):</strong> Data passed to <code>f.write()</code> stays in CPython's 8 KiB user-space buffer until the buffer fills, the file closes, or you call <code>f.flush()</code>. Another process reading the file early sees empty or stale contents!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import tempfile, os
fd, p = tempfile.mkstemp(); os.close(fd)
with open(p, "w", encoding="utf-8") as f:
    f.write("hello\\n")
    print("before flush bytes:", os.path.getsize(p))
    f.flush()
    print("after flush bytes:", os.path.getsize(p))
os.unlink(p)'</code></pre>
    `,
    tip: "Reserve f.read() and Path.read_text() strictly for tiny configs (< 10 MB); stream everything else line by line.",
    selfCheck: [
      { q: "Why does f.readlines() crash on 50 GB logs while for line in f: finishes smoothly?", a: "readlines() allocates a Python list holding every line simultaneously (O(N) RAM); for line in f yields one line at a time (O(1) RAM)." },
      { q: "When does CPython flush BufferedWriter data to the OS kernel automatically?", a: "When the 8 KiB buffer fills up, when the file is closed, or when f.flush() is called explicitly." },
      { q: "What happens if a subprocess reads a file while the parent still holds small unflushed writes?", a: "The subprocess sees an empty or incomplete file." }
    ]
  },
  {
    chapter: 10,
    level: "hard",
    title: "10.5 Atomic File Writes (Temp File + <code>fsync</code> + <code>os.replace</code>)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> If a job crashes halfway through writing <code>output.json</code>, downstream readers choke on corrupt half-JSON. Instead, write to a temp file in the <strong>same directory</strong>, call <code>flush() + os.fsync()</code>, then swap atomically with <code>os.replace()</code>!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Same directory = same filesystem</strong> (guarantees atomic rename syscall)</span>
        <span class="term-chip">&middot; <strong><code>os.fsync(fd)</code></strong> (pushes dirty OS pages to disk)</span>
        <span class="term-chip">&middot; <strong><code>os.replace()</code></strong> (atomic on both POSIX &amp; Windows)</span>
      </div>

      <h4>Crash-Safe Atomic Replacement</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day10/day10_05_atomic_file_write_rename.png" alt="Diagram showing writing to output.json.tmp, flushing and fsyncing to disk, then atomically swapping over output.json via os.replace so readers never see partial files" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Using <code>Path.rename()</code> on Windows or Temp in <code>/tmp</code>):</strong> Writing the temp file to <code>/tmp</code> fails with cross-device link error (<code>EXDEV</code>) if target is on another mount; and <code>Path.rename()</code> isn't atomic overwrite on Windows. Use same-directory temp + <code>os.replace()</code>!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import os, tempfile, pathlib
d = pathlib.Path(tempfile.mkdtemp()); t = d / "out.json"
fd, tmp = tempfile.mkstemp(dir=d, suffix=".tmp")
with os.fdopen(fd, "w", encoding="utf-8") as f:
    f.write("{\"ok\": true}"); f.flush(); os.fsync(f.fileno())
os.replace(tmp, t); print(t.read_text(encoding="utf-8"))
t.unlink(); d.rmdir()'</code></pre>
    `,
    tip: "Wrap atomic writes in try/except that deletes the orphaned .tmp file before re-raising on any failure.",
    selfCheck: [
      { q: "Why must the temp file for an atomic write be created in the same directory as the target?", a: "So both paths reside on the same filesystem mount, guaranteeing the rename/replace happens as one atomic OS syscall." },
      { q: "Why prefer os.replace() over Path.rename()?", a: "os.replace() atomically overwrites existing targets on both POSIX and Windows." },
      { q: "What does os.fsync(f.fileno()) do before the swap?", a: "Forces the OS kernel to flush dirty buffered pages down to physical storage so a power loss cannot leave a zero-byte file after rename." }
    ]
  },
  {
    chapter: 10,
    level: "intermediate",
    title: "10.6 Compressed Streams (<code>gzip</code>), CSV, JSON/JSONL &amp; <code>tomllib</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> <code>gzip.open(path, "rt", encoding="utf-8")</code> decompresses multi-GB <code>.fastq.gz</code> / <code>.vcf.gz</code> files on the fly in fixed chunks (<strong><code>O(1)</code> RAM!</strong>). Pair that with <code>csv.reader</code>, line-delimited <strong>JSONL</strong>, and stdlib <code>tomllib</code> (Python 3.11+).</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>"rt"</code> / <code>"wt"</code></strong> (text mode for <code>gzip</code>/<code>bz2</code>/<code>lzma</code>)</span>
        <span class="term-chip">&middot; <strong>JSONL</strong> (one JSON object per line for streaming)</span>
        <span class="term-chip">&middot; <strong><code>tomllib</code></strong> (Python 3.11+ read-only TOML parser)</span>
      </div>

      <h4>On-the-Fly <code>gzip</code> Streaming Decompression</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day10/day10_06_gzip_streaming_chunks.png" alt="Pipeline showing compressed bytes on disk passing through gzip.open into one fixed decompressed chunk at a time consumed line-by-line via for line in f" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th><code>json</code> Function</th><th>Input</th><th>Purpose</th></tr>
        <tr><td><code>json.loads(s)</code></td><td><code>str</code> / <code>bytes</code></td><td>Parse JSON already in memory</td></tr>
        <tr><td><code>json.load(f)</code></td><td>File object</td><td>Parse JSON directly from open file</td></tr>
        <tr><td><code>json.dumps(d)</code></td><td>Python object</td><td>Serialize to JSON string</td></tr>
        <tr><td><code>json.dump(d, f)</code></td><td>Object + file</td><td>Write JSON straight to open file</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Default <code>gzip.open</code> Binary Mode):</strong> Calling <code>gzip.open(path)</code> without <code>"rt"</code> defaults to <code>"rb"</code>, yielding raw <code>bytes</code> instead of <code>str</code> lines! Always specify <code>"rt"</code> + <code>encoding="utf-8"</code> for text formats.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import gzip, tempfile, os
fd, p = tempfile.mkstemp(suffix=".gz"); os.close(fd)
with gzip.open(p, "wt", encoding="utf-8") as f: f.write("line1\\nline2\\n")
with gzip.open(p, "rt", encoding="utf-8") as f: print([l.rstrip() for l in f])
os.unlink(p)'  # ['line1', 'line2']</code></pre>
    `,
    tip: "Use JSON Lines (JSONL) instead of giant top-level JSON arrays for log pipelines so every record streams cleanly in O(1) memory.",
    selfCheck: [
      { q: "What mode string opens a .gz file for UTF-8 line-by-line text reading?", a: "'rt' with encoding='utf-8' (plain gzip.open defaults to binary 'rb')." },
      { q: "What is the difference between json.loads() and json.load()?", a: "json.loads() parses a string/bytes in memory; json.load() reads directly from a file-like object." },
      { q: "Which stdlib module added in Python 3.11 parses pyproject.toml files?", a: "tomllib (read-only)." }
    ]
  },
  {
    chapter: 11,
    level: "beginner",
    title: "11.1 Three Concurrency Models: Threading, Multiprocessing &amp; Asyncio",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Python offers three concurrency tools because of the GIL: <strong>threading</strong> interleaves blocking I/O on one shared heap, <strong>multiprocessing</strong> runs separate heaps &amp; GILs across CPU cores, and <strong>asyncio</strong> multiplexes tens of thousands of cooperative tasks on one thread!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Concurrency</strong> (interleaved progress)</span>
        <span class="term-chip">&middot; <strong>Parallelism</strong> (simultaneous multi-core compute)</span>
        <span class="term-chip">&middot; <strong>Task RAM</strong> (~2 KiB <code>asyncio</code> vs. ~8 MB OS thread vs. ~20-50 MB process)</span>
      </div>

      <h4>Python's Three Concurrency Architectures</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day11/day11_01_three_concurrency_models.png" alt="Side-by-side diagram comparing threading (shared heap, serialized by GIL), multiprocessing (separate heaps and GILs per core), and asyncio (single thread event loop running cooperative tasks)" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Model</th><th>Bypasses GIL?</th><th>Overhead</th><th>Best For</th></tr>
        <tr><td><code>threading</code></td><td>No (bytecode)</td><td>~8 MB stack</td><td>Blocking I/O &amp; sync APIs</td></tr>
        <tr><td><code>multiprocessing</code></td><td><strong>Yes</strong></td><td>~20-50 MB / proc</td><td>Pure Python CPU loops</td></tr>
        <tr><td><code>asyncio</code></td><td>No (1 thread)</td><td>~2 KiB / task</td><td>1,000s+ concurrent sockets</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Using Threads for Pure Python CPU Loops):</strong> Running 4 threads on CPU-bound Python bytecode often executes <em>slower</em> than 1 thread due to GIL contention and context-switch overhead!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import os, sys; print("CPUs:", os.cpu_count(), "| switch interval:", sys.getswitchinterval())'</code></pre>
    `,
    tip: "Pick ThreadPoolExecutor for simple blocking I/O, asyncio for huge socket concurrency, and ProcessPoolExecutor for pure-Python CPU work.",
    selfCheck: [
      { q: "What is the key difference between concurrency and parallelism?", a: "Concurrency interleaves multiple tasks over time; parallelism executes them simultaneously on separate CPU cores." },
      { q: "Roughly how much memory does one asyncio task take compared to an OS thread?", a: "About 2 KiB per asyncio task versus roughly 8 MB per OS thread stack." },
      { q: "Which concurrency model bypasses the GIL for pure Python CPU loops (with GIL enabled)?", a: "multiprocessing / ProcessPoolExecutor (each worker has its own heap and GIL)." }
    ]
  },
  {
    chapter: 11,
    level: "intermediate",
    title: "11.2 The GIL, <code>ob_refcnt</code> &amp; Automatic Release Points",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> CPython's Global Interpreter Lock (GIL) is one mutex protecting reference-count updates (<code>ob_refcnt</code>) so single-threaded Python stays fast without atomic bus traffic on every pointer change. CPython drops the GIL every <strong>5 ms</strong>, and <strong>automatically during blocking OS I/O and C extensions (NumPy/zlib)!</strong></div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>sys.getswitchinterval()</code></strong> (default <code>0.005</code> s = 5 ms)</span>
        <span class="term-chip">&middot; <strong>Automatic release</strong> (blocking I/O, <code>time.sleep</code>, NumPy/SciPy/<code>gzip</code>)</span>
      </div>

      <h4>When CPython Holds vs. Releases the GIL</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day11/day11_02_gil_refcnt_release.png" alt="Timeline showing Thread 1 holding the GIL during Python bytecode, then automatically releasing it during OS I/O or NumPy C computation so Thread 2 runs concurrently" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Thinking NumPy Always Needs Multiprocessing):</strong> Heavy C extensions like NumPy, SciPy, OpenBLAS, and <code>zlib</code> explicitly release the GIL in C, so threads can run them in true multi-core parallel with zero <code>pickle</code> cost!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import time
from concurrent.futures import ThreadPoolExecutor
t0 = time.perf_counter()
with ThreadPoolExecutor(5) as ex: list(ex.map(time.sleep, [0.1]*10))
print(f"10 x 0.1s sleeps in {time.perf_counter()-t0:.2f}s (GIL released!)")'</code></pre>
    `,
    tip: "Threads shine whenever your code spends most of its wall time waiting on sockets, disks, databases, or GIL-releasing C libraries.",
    selfCheck: [
      { q: "What memory-management problem does the GIL solve in standard CPython?", a: "It protects non-atomic ob_refcnt reference-count updates from multi-threaded race conditions without slowing single-threaded execution." },
      { q: "What are the two major cases where CPython releases the GIL automatically?", a: "Blocking OS I/O calls (files, sockets, sleep) and GIL-releasing C extensions (NumPy, SciPy, zlib, OpenCV)." },
      { q: "What is the default GIL thread switch interval?", a: "5 milliseconds (0.005 seconds)." }
    ]
  },
  {
    chapter: 11,
    level: "intermediate",
    title: "11.3 <code>ThreadPoolExecutor</code>, Race Conditions &amp; <code>threading.Lock</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> The GIL does <strong>NOT</strong> make your Python code thread-safe! A line like <code>self.value += 1</code> compiles to multiple bytecodes (load, add, store); CPython can switch threads right in the middle and drop updates unless guarded by <code>with self._lock:</code>.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>ThreadPoolExecutor</code></strong> (<code>submit</code> + <code>as_completed</code>)</span>
        <span class="term-chip">&middot; <strong><code>threading.Lock</code></strong> (context-managed mutex for shared mutations)</span>
      </div>

      <h4>Lost Update Race Condition vs. <code>threading.Lock</code></h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day11/day11_03_threading_race_vs_lock.png" alt="Diagram showing two threads interleaving value += 1 without a lock causing a lost update versus serializing cleanly with threading.Lock" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Using <code>threading.Lock</code> Inside <code>asyncio</code>):</strong> Holding a blocking <code>threading.Lock</code> inside an <code>async def</code> coroutine stalls the entire event-loop thread! Always use <code>asyncio.Lock</code> inside coroutines.</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import threading
val = 0; lock = threading.Lock()
def inc():
    global val
    for _ in range(10000):
        with lock: val += 1
ts = [threading.Thread(target=inc) for _ in range(4)]
[t.start() for t in ts]; [t.join() for t in ts]
print("locked total:", val)'  # 40000</code></pre>
    `,
    tip: "Always acquire locks with a context manager (with self._lock:) so exceptions never leave a mutex permanently locked.",
    selfCheck: [
      { q: "Why is self.value += 1 still unsafe across threads even with the GIL enabled?", a: "It executes as multiple bytecode steps (load, add, store); the GIL can switch threads between them, causing lost updates." },
      { q: "Why should you use with self._lock: instead of manual acquire()/release()?", a: "The context manager guarantees lock release even if an exception occurs inside the critical section." },
      { q: "Can you safely use threading.Lock to coordinate asyncio coroutines?", a: "No; blocking synchronization primitives stall the single event-loop thread. Use asyncio.Lock instead." }
    ]
  },
  {
    chapter: 11,
    level: "hard",
    title: "11.4 <code>asyncio</code>, <code>TaskGroup</code> (3.11+), <code>Semaphore</code> &amp; <code>to_thread()</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> <code>asyncio</code> runs thousands of I/O tasks on <strong>one thread</strong> via cooperative <code>await</code>. Use <code>async with asyncio.TaskGroup():</code> (Python 3.11+) for structured cleanup, <code>asyncio.Semaphore(N)</code> to rate-limit, and <code>await asyncio.to_thread(fn)</code> whenever you must call blocking code!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>TaskGroup</code></strong> (Python 3.11+: structured concurrency)</span>
        <span class="term-chip">&middot; <strong><code>asyncio.Semaphore(N)</code></strong> (caps concurrent coroutines)</span>
        <span class="term-chip">&middot; <strong><code>asyncio.Queue</code></strong> (backpressured async producer/consumer)</span>
      </div>

      <h4>Non-Blocking <code>TaskGroup</code> vs. Blocking the Event Loop</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day11/day11_04_asyncio_taskgroup_event_loop.png" alt="Event loop timeline showing async tasks interleaving cleanly during await asyncio.sleep versus a blocking time.sleep freezing all other tasks" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Calling <code>time.sleep()</code> or <code>requests.get()</code> in <code>async def</code>):</strong> A single synchronous blocking call freezes the entire single-threaded event loop, stalling every other concurrent connection!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import asyncio, time
async def fetch(i): await asyncio.sleep(0.05); return i
async def main():
    t0 = time.perf_counter()
    sem = asyncio.Semaphore(3)
    async def limited(i):
        async with sem: return await fetch(i)
    res = await asyncio.gather(*(limited(i) for i in range(6)))
    print(res, f"in {time.perf_counter()-t0:.2f}s")
asyncio.run(main())'  # ~0.10s (2 waves of 3!)</code></pre>
    `,
    tip: "On Python 3.11+, prefer async with asyncio.TaskGroup() over bare gather() so one failing task cancels siblings cleanly without orphan tasks.",
    selfCheck: [
      { q: "What happens if a coroutine calls time.sleep(2) instead of await asyncio.sleep(2)?", a: "The entire single-threaded event loop freezes for 2 seconds, blocking every other task." },
      { q: "How do you safely call a blocking synchronous library inside an async def function?", a: "Offload it with await asyncio.to_thread(blocking_fn, *args)." },
      { q: "Which primitive caps an asyncio pool to at most N simultaneous calls?", a: "asyncio.Semaphore(N) used via async with sem:." }
    ]
  },
  {
    chapter: 11,
    level: "hard",
    title: "11.5 <code>ProcessPoolExecutor</code>, <code>spawn</code> Guard &amp; Zero-Copy <code>shared_memory</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Processes do not share heap RAM, so passing a 500 MB array into <code>ProcessPoolExecutor</code> normally copies it via <code>pickle</code>! For huge arrays, map the exact same physical RAM bytes into both processes using <code>multiprocessing.shared_memory</code>.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>if __name__ == "__main__":</code></strong> (mandatory for <code>spawn</code> on macOS/Windows)</span>
        <span class="term-chip">&middot; <strong><code>shared_memory.SharedMemory</code></strong> (zero-copy IPC bytes)</span>
        <span class="term-chip">&middot; <strong><code>shm.unlink()</code></strong> (frees the OS block after <code>close()</code>)</span>
      </div>

      <h4>Zero-Copy Shared Memory Across Worker Processes</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day11/day11_05_shared_memory_zero_copy.png" alt="Diagram showing Process A and Process B mapping the exact same physical OS RAM block into their virtual address spaces with zero pickle copying" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Forgetting <code>shm.unlink()</code> or <code>__main__</code> Guard):</strong> Without <code>if __name__ == "__main__":</code>, macOS/Windows <code>spawn</code> workers re-import the script and recurse forever. Without <code>shm.unlink()</code>, the OS shared memory block leaks after your script exits!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'from multiprocessing import shared_memory; import struct
shm = shared_memory.SharedMemory(create=True, size=16)
struct.pack_into("4i", shm.buf, 0, 10, 20, 30, 40)
print(struct.unpack_from("4i", shm.buf, 0))
shm.close(); shm.unlink()'  # (10, 20, 30, 40)</code></pre>
    `,
    tip: "Instead of pickling huge input lists into ProcessPoolExecutor, pass file paths or shared_memory names and let workers load/slice directly.",
    selfCheck: [
      { q: "Why does multiprocessing normally copy data between parent and worker processes?", a: "Each process has an isolated heap, so arguments and return values are serialized with pickle across IPC pipes." },
      { q: "What does shm.unlink() do that shm.close() alone does not?", a: "close() detaches one process; unlink() actually destroys and frees the underlying OS shared memory block." },
      { q: "Why is if __name__ == '__main__': required on macOS/Windows with multiprocessing?", a: "The spawn start method re-imports the main module in every child process, causing infinite process spawning without the guard." }
    ]
  },
  {
    chapter: 11,
    level: "hard",
    title: "11.6 Python 3.13 Free-Threaded Builds (PEP 703)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Starting in <strong>Python 3.13</strong>, experimental free-threaded builds (<code>python3.13t</code>, PEP 703) let you disable the GIL completely so CPU-bound Python threads finally run in parallel across all cores!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>PYTHON_GIL=0</code> / <code>-X gil=0</code></strong> (disables GIL in <code>python3.13t</code>)</span>
        <span class="term-chip">&middot; <strong><code>sys._is_gil_enabled()</code></strong> (Python 3.13+ runtime check)</span>
      </div>

      <h4>Standard GIL Build vs. PEP 703 Free-Threaded Build</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day11/day11_06_pep703_free_threaded_gil.png" alt="Comparison showing standard CPython serializing CPU threads behind the GIL versus PEP 703 free-threaded mode running threads in parallel using atomic reference counting" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Feature</th><th>Standard GIL On</th><th>PEP 703 Free-Threaded</th></tr>
        <tr><td>CPU-bound threads</td><td>Serialized</td><td>True multi-core parallel</td></tr>
        <tr><td>Refcounting</td><td>Protected by GIL</td><td>Atomic ops (~5-10% single-thread cost)</td></tr>
        <tr><td>C extensions</td><td>Safe by default</td><td>Must opt in as thread-safe</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Assuming Every C Extension Is Safe Under <code>python3.13t</code>):</strong> Importing a C extension that has not declared free-thread safety either automatically re-enables the GIL or risks subtle data races!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import sys
print("GIL enabled:", sys._is_gil_enabled() if hasattr(sys, "_is_gil_enabled") else "True (Python < 3.13)")'</code></pre>
    `,
    tip: "Keep ProcessPoolExecutor for production CPU workloads until your C-extension stack explicitly certifies Python 3.13+/3.14+ free-threaded support.",
    selfCheck: [
      { q: "Which Python 3.13+ helper checks whether the GIL is currently enabled?", a: "sys._is_gil_enabled()." },
      { q: "Why does free-threaded Python pay a ~5-10% single-threaded overhead?", a: "Reference count updates require atomic CPU instructions instead of cheap non-atomic increments protected by the GIL." },
      { q: "What happens with older C extensions on python3.13t?", a: "They must explicitly opt in as free-thread safe; otherwise the runtime re-enables the GIL or warns." }
    ]
  },
  {
    chapter: 12,
    level: "beginner",
    title: "12.1 <code>pytest</code> Foundations, AST Assert Rewriting &amp; <code>pytest.raises</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Unlike Java/JUnit-style <code>unittest.TestCase</code> boilerplate, <code>pytest</code> runs plain <code>test_*</code> functions with ordinary <code>assert a == b</code>! During test discovery, pytest rewrites the AST of <code>assert</code> statements so failures print exact intermediate values and rich diffs automatically.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>AST rewriting</strong> (expands plain <code>assert</code> into rich failure diffs)</span>
        <span class="term-chip">&middot; <strong><code>pytest.raises(Exc, match=...)</code></strong> (verifies exception type &amp; message)</span>
      </div>

      <h4>How <code>pytest</code> Rewrites Plain <code>assert</code> Statements</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day12/day12_01_pytest_ast_rewriting.png" alt="Flowchart showing pytest intercepting test modules at import time and rewriting plain assert expressions in the AST to capture intermediate values for failure diffs" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Using <code>assert (a, b)</code> or Bare <code>pytest.raises(Exception)</code>):</strong> Always assert a specific exception class and optional regex <code>match=</code> so accidental bugs (like <code>NameError</code> or <code>TypeError</code>) cannot masquerade as passing tests!</div>

      <h4>How to Verify It</h4>
      <pre><code># Run unit tests in comprehensive-python:
cd /Users/karthik/dev/comprehensive-python
PYTHONPATH=src python3 -m unittest discover tests -v
# Or with pytest installed:
pytest -v --tb=short</code></pre>
    `,
    tip: "With pytest, drop unittest.TestCase subclasses for new code: plain functions, plain asserts, and fixtures stay dramatically cleaner and easier to compose.",
    selfCheck: [
      { q: "How does pytest show detailed diffs on a plain assert a == b statement?", a: "It intercepts the module AST during collection and rewrites assert statements to record intermediate expression values." },
      { q: "How do you verify both exception type and error message in pytest?", a: "with pytest.raises(ValueError, match='expected text') as exc_info:." },
      { q: "Why should you avoid bare pytest.raises(Exception)?", a: "It swallows unintended bugs like NameError or TypeError and makes tests pass falsely." }
    ]
  },
  {
    chapter: 12,
    level: "intermediate",
    title: "12.2 Fixtures (<code>yield</code> Lifecycle &amp; Scopes), <code>parametrize</code> &amp; <code>monkeypatch</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Pytest fixtures inject reusable setup/teardown cleanly by matching parameter names. Put setup before <code>yield</code> and cleanup after <code>yield</code>; use <code>@pytest.mark.parametrize</code> to test input matrices without copy-pasting functions!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Scopes</strong> (<code>function</code> default, <code>module</code>, <code>session</code>)</span>
        <span class="term-chip">&middot; <strong><code>tmp_path</code></strong> (auto-cleaned temp dir)</span>
        <span class="term-chip">&middot; <strong><code>monkeypatch</code></strong> (auto-reverted env/attr changes)</span>
      </div>

      <h4><code>yield</code> Fixture Setup &amp; Teardown Lifecycle</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day12/day12_02_fixture_yield_lifecycle.png" alt="Three-stage fixture lifecycle: setup runs before yield, test executes with yielded resource, teardown runs after yield even on test failure" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Scope</th><th>Runs</th><th>Best For</th></tr>
        <tr><td><code>function</code> (default)</td><td>Once per test</td><td>Isolated unit data</td></tr>
        <tr><td><code>module</code></td><td>Once per file</td><td>Read-only parsed fixtures</td></tr>
        <tr><td><code>session</code></td><td>Once per suite</td><td>DB container / heavy startup</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Leaking Global State Between Tests):</strong> Mutating <code>os.environ</code> or class attributes directly causes order-dependent flaky tests. Always use <code>monkeypatch.setenv()</code> / <code>monkeypatch.setattr()</code> so pytest reverts cleanly after every test!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'def norm(c):
    c = c.strip().upper()
    if not c.startswith("CHR"): c = "CHR" + c
    return "CHRM" if c == "CHRMT" else c
for raw, exp in [("1","CHR1"),("x","CHRX"),("chrmt","CHRM")]:
    assert norm(raw) == exp
print("parametrized matrix passed")'</code></pre>
    `,
    tip: "Put shared fixtures inside tests/conftest.py so pytest discovers and injects them across every test file with zero imports.",
    selfCheck: [
      { q: "When does code after yield inside a @pytest.fixture execute?", a: "After the test finishes (teardown phase), even if the test raised an AssertionError." },
      { q: "Which fixture scope initializes an expensive test resource exactly once for the entire suite?", a: "scope='session'." },
      { q: "Which built-in fixture safely overrides environment variables and auto-restores them after the test?", a: "monkeypatch." }
    ]
  },
  {
    chapter: 12,
    level: "hard",
    title: "12.3 Mocking Boundaries &amp; the Patch-Where-Looked-Up Rule",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> The #1 mocking mistake in Python is patching where a function is <em>defined</em> instead of where the module under test <em>looks it up</em>! If <code>service.py</code> ran <code>from requests import get</code>, patching <code>"requests.get"</code> leaves <code>service.get</code> pointing to the real network function!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>import requests</code></strong> &rarr; patch <code>"service.requests.get"</code> (or <code>"requests.get"</code>)</span>
        <span class="term-chip">&middot; <strong><code>from requests import get</code></strong> &rarr; patch <code>"service.get"</code>!</span>
      </div>

      <h4>Why Patch Target Must Match the Lookup Namespace</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day12/day12_03_mock_patch_lookup_rule.png" alt="Diagram comparing @patch('requests.get') modifying requests.__dict__ while my_service.get still points to the real function versus @patch('my_service.get') correctly replacing the reference in my_service.__dict__" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Over-Mocking Internal Domain Classes):</strong> Mocking your own pure business logic verifies mock wiring instead of real behavior, letting breaking changes ship green! Mock only external boundaries (HTTP, DBs, clocks, hardware).</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'from unittest.mock import MagicMock
m = MagicMock()
m.fetch.return_value = {"status": "OK"}
assert m.fetch("S1")["status"] == "OK"
m.fetch.assert_called_once_with("S1")
print("mock verified")'</code></pre>
    `,
    tip: "Pass autospec=True to @patch(...) so typos or wrong argument counts on mocked functions fail immediately instead of silently succeeding.",
    selfCheck: [
      { q: "If my_service.py executes 'from requests import get', what string must you pass to @patch()?", a: "'my_service.get' (where the name is looked up, not 'requests.get')." },
      { q: "Why should unit tests avoid mocking pure internal domain classes?", a: "Over-mocking tests the mock setup instead of real code, hiding genuine regressions when internal contracts change." },
      { q: "What useful check does autospec=True add to unittest.mock.patch?", a: "It enforces the real callable signature on the mock, catching bad argument counts or typoed method names." }
    ]
  },
  {
    chapter: 12,
    level: "intermediate",
    title: "12.4 Profiling With <code>cProfile</code>, <code>timeit</code> &amp; <code>tracemalloc</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Measure before optimizing! Use <strong><code>cProfile</code></strong> to find <em>which</em> function eats CPU across a whole workload, <strong><code>timeit</code></strong> to compare two implementations head-to-head, and <strong><code>tracemalloc</code></strong> to pinpoint heap memory leaks by line!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>tottime</code></strong> (time strictly inside this function)</span>
        <span class="term-chip">&middot; <strong><code>cumtime</code></strong> (this function + all sub-calls)</span>
        <span class="term-chip">&middot; <strong><code>timeit</code></strong> (micro-benchmark)</span>
      </div>

      <h4><code>tottime</code> (Self Time) vs. <code>cumtime</code> (Call Tree Total)</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day12/day12_04_cprofile_tottime_vs_cumtime.png" alt="Call tree diagram illustrating cProfile tottime counting only time inside a function itself versus cumtime including time inside every callee below it" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Question</th><th>Tool</th></tr>
        <tr><td>Where is CPU time going overall?</td><td><code>cProfile</code> + <code>pstats</code></td></tr>
        <tr><td>Which of 2 implementations is faster?</td><td><code>timeit.timeit(...)</code></td></tr>
        <tr><td>Which line is leaking Python RAM?</td><td><code>tracemalloc</code></td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Building Strings With <code>+=</code> in a Loop):</strong> Concatenating immutable strings repeatedly allocates copies over and over; collecting parts and calling <code>"".join(parts)</code> is dramatically faster!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import timeit
t1 = timeit.timeit("s=\"\"\nfor i in range(500): s += str(i)", number=2000)
t2 = timeit.timeit("\"\".join(str(i) for i in range(500))", number=2000)
print(f"+= {t1:.3f}s vs join {t2:.3f}s ({t1/t2:.1f}x faster)")'</code></pre>
    `,
    tip: "Sort cProfile output by 'tottime' to find hot inner loops, and by 'cumtime' to see which high-level workflow stage owns the latency.",
    selfCheck: [
      { q: "What is the difference between tottime and cumtime in cProfile?", a: "tottime excludes sub-function calls (self time only); cumtime includes the function plus every sub-function it invoked." },
      { q: "When should you reach for timeit instead of cProfile?", a: "When micro-benchmarking or comparing two specific snippets head-to-head." },
      { q: "Which built-in Python profiler tracks heap memory allocations by source line?", a: "tracemalloc." }
    ]
  },
  {
    chapter: 12,
    level: "hard",
    title: "12.5 Property-Based Testing With <code>hypothesis</code> &amp; Shrinking",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Unit tests only check inputs you remember to type. With <strong><code>hypothesis</code></strong>, you state an invariant (like <code>decode(encode(x)) == x</code>), it fires hundreds of weird random cases at your code, and on failure it <strong>shrinks</strong> the counterexample down to the tiny minimal input!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>@given(st.integers(), ...)</code></strong> (declarative input strategies)</span>
        <span class="term-chip">&middot; <strong>Shrinking</strong> (reduces giant failing input to minimal reproducer)</span>
      </div>

      <h4>How <code>hypothesis</code> Shrinks a Failing Edge Case</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day12/day12_05_hypothesis_shrinking.png" alt="Diagram showing hypothesis discovering a huge failing random input and iteratively shrinking it down to the minimal failing counterexample stored for regression replay" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Using Only Hand-Picked Happy-Path Tests on Parsers):</strong> Parsers, codecs, and numeric algorithms break on empty strings, surrogates, negative zeroes, and giant ints. Property-based round-trip tests catch those automatically!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import random
for _ in range(1000):
    a, b = random.randint(-10**9, 10**9), random.randint(-10**9, 10**9)
    assert a + b == b + a and a + 0 == a
print("1000 randomized property checks passed")'</code></pre>
    `,
    tip: "Pair unit tests (for exact business rules & regression bugs) with hypothesis property tests (for parsers, serializers, and math invariants).",
    selfCheck: [
      { q: "What is shrinking in hypothesis?", a: "Automatically simplifying a large randomly discovered failing input down to the smallest minimal reproducer." },
      { q: "What kind of code benefits most from property-based testing?", a: "Parsers, serializers (round-trip invariants), mathematical algorithms, and data normalizers." },
      { q: "What happens to a failing example discovered by hypothesis on future runs?", a: "It is saved in a local example database and replayed automatically as a regression check." }
    ]
  },
  {
    chapter: 12,
    level: "intermediate",
    title: "12.6 Line vs. Branch Coverage (<code>pytest-cov</code>) &amp; <code>pyproject.toml</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> <strong>100% line coverage can still hide untested branches!</strong> Always pass <code>--cov-branch</code> with <code>--cov-fail-under=90</code> in CI, and keep build metadata, pytest, mypy, and ruff settings together in one <code>pyproject.toml</code> (PEP 621) with a clean <code>src/</code> layout!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Branch coverage</strong> (checks both True &amp; False paths of every <code>if</code>)</span>
        <span class="term-chip">&middot; <strong><code>pyproject.toml</code></strong> (PEP 621 single source of truth)</span>
        <span class="term-chip">&middot; <strong><code>src/</code> layout</strong> (forces tests against the installed package)</span>
      </div>

      <h4>Why Line Coverage Misses Untested Branches</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day12/day12_06_line_vs_branch_coverage.png" alt="Side-by-side showing classify(5) hitting 100% of executable lines while covering only 50% of branches because the False path of if x > 0 was never executed" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Flag / Layout</th><th>What It Enforces</th></tr>
        <tr><td><code>--cov-branch</code></td><td>Both True and False sides of conditionals</td></tr>
        <tr><td><code>--cov-fail-under=90</code></td><td>Fails CI build if coverage drops below 90%</td></tr>
        <tr><td><code>src/my_pkg/</code> layout</td><td>Prevents accidentally importing local root copy instead of installed wheel</td></tr>
        <tr><td><code>pyproject.toml</code></td><td>Replaces legacy <code>setup.py</code> &amp; scattered tool INIs</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Root Package Layout Masking Broken Packaging):</strong> Keeping <code>my_pkg/</code> at the repo root lets <code>pytest</code> import it straight from the cwd even if your package omits files or breaks imports when installed via <code>pip install</code>. The <code>src/</code> layout catches that instantly!</div>

      <h4>How to Verify It</h4>
      <pre><code># CI command for line + branch coverage gate:
pytest --cov=src --cov-branch --cov-report=term-missing --cov-fail-under=90 tests/</code></pre>
    `,
    tip: "Put [tool.pytest.ini_options], [tool.mypy], and [tool.ruff] right inside pyproject.toml so one file configures your entire engineering toolchain.",
    selfCheck: [
      { q: "What does branch coverage catch that line coverage misses?", a: "Conditional statements where only the True path (or only False path) was executed during tests." },
      { q: "What does --cov-fail-under=90 do in CI?", a: "Exits non-zero and fails the pipeline build whenever measured coverage drops below 90%." },
      { q: "Why is src/my_pkg/ preferred over placing my_pkg/ at the repo root?", a: "It ensures tests import the installed package rather than the raw working directory, catching broken packaging early." }
    ]
  },
  {
    chapter: 13,
    level: "beginner",
    title: "13.1 RSS vs. VSZ, Linux OOM Killer (Exit <code>137</code>) &amp; <code>O(1)</code> Streaming",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Schedulers like Kubernetes, Docker cgroups, and SLURM track <strong>RSS</strong> (physical RAM held by your process), not VSZ (virtual address space). Buffering a 50 GB file into RAM crosses the ceiling and triggers an uncatchable <code>SIGKILL</code> (signal 9) = <strong>exit code <code>137</code></strong>!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>RSS</strong> (resident physical RAM) vs. <strong>VSZ</strong> (virtual address space)</span>
        <span class="term-chip">&middot; <strong>Exit <code>137</code></strong> (<code>128 + 9</code> = OOM <code>SIGKILL</code>)</span>
        <span class="term-chip">&middot; <strong>Uncatchable</strong> (skips <code>finally:</code> &amp; buffer flushes)</span>
      </div>

      <h4>Batch Buffering (OOM 137) vs. <code>O(1)</code> Streaming Pipeline</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day13/day13_01_batch_oom_vs_streaming.png" alt="Comparison showing batch in-memory buffering hitting the Linux OOM killer with SIGKILL exit 137 versus a multi-stage yield generator pipeline staying under 25 MB constant RAM" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Exit Code</th><th>Signal</th><th>Meaning</th></tr>
        <tr><td><code>137</code></td><td><code>SIGKILL</code> (9)</td><td>Linux OOM killer or forced kill (uncatchable)</td></tr>
        <tr><td><code>143</code></td><td><code>SIGTERM</code> (15)</td><td>Graceful cluster preemption / stop request</td></tr>
        <tr><td><code>130</code></td><td><code>SIGINT</code> (2)</td><td>Ctrl+C interrupt</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Expecting <code>finally:</code> to Save You From OOM):</strong> <code>SIGKILL</code> terminates the process immediately inside the kernel. No Python exception, <code>try/finally</code> block, or signal handler ever executes!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import signal; print("SIGKILL:", 128 + signal.SIGKILL, "| SIGTERM:", 128 + signal.SIGTERM)'  # 137 | 143</code></pre>
    `,
    tip: "Design every batch/streaming pipeline to hold one record in flight (< 25 MB RSS) regardless of whether input is 50 KB or 500 GB.",
    selfCheck: [
      { q: "Which memory metric do Kubernetes cgroups and SLURM monitor for OOM kills?", a: "Resident Set Size (RSS), the physical RAM pages currently held by the process (not total VSZ)." },
      { q: "What exit code corresponds to the Linux OOM killer sending SIGKILL?", a: "137 (128 + 9)." },
      { q: "Can Python catch SIGKILL inside a signal handler or finally block?", a: "No; SIGKILL is uncatchable and kills the process immediately in the kernel." }
    ]
  },
  {
    chapter: 13,
    level: "hard",
    title: "13.2 <code>pymalloc</code> Arenas (256 KB), Pools (4 KB) &amp; RSS Pinning",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Allocations <code>&le; 512 B</code> go through CPython's <strong><code>pymalloc</code></strong> allocator (256 KB Arenas &rarr; 4 KB Pools &rarr; 8-byte aligned Blocks). An arena can only be freed back to the OS if <strong>every single pool inside it is 100% empty</strong>, so one stray tiny object can pin an entire 256 KB arena in RSS!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>&le; 512 B</code></strong> &rarr; <code>pymalloc</code> (vs. system <code>malloc</code>/<code>mmap</code>)</span>
        <span class="term-chip">&middot; <strong>256 KB Arena</strong> &rarr; <strong>4 KB Pool</strong> &rarr; <strong>8 B Block step</strong></span>
      </div>

      <h4>How One Live Object Pins a 256 KB <code>pymalloc</code> Arena</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day13/day13_02_pymalloc_arena_pool_pinning.png" alt="Diagram of a CPython 256 KB pymalloc arena divided into 4 KB pools and 8-byte blocks showing how one surviving small object keeps the whole arena pinned in RSS" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Assuming <code>del big_list; gc.collect()</code> Always Shrinks RSS):</strong> Even after objects are freed, fragmented arenas with a single surviving small object remain mapped inside process RSS instead of returning to the OS!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import sys
print("small alloc threshold: <= 512 B | int size:", sys.getsizeof(42), "B | empty str:", sys.getsizeof(""), "B")'</code></pre>
    `,
    tip: "Prevent high-water RSS spikes by never materializing millions of temporary objects in the first place: stream in O(1) or process isolated short-lived batches.",
    selfCheck: [
      { q: "What allocation size threshold routes objects to pymalloc instead of system malloc/mmap?", a: "512 bytes or smaller." },
      { q: "What are the sizes of a pymalloc arena, pool, and block alignment step?", a: "256 KB arena, 4 KB pool, 8-byte aligned block step." },
      { q: "Why doesn't del + gc.collect() always drop process RSS immediately?", a: "A 256 KB arena can only return to the OS when every 4 KB pool inside it is completely empty; one surviving object pins the whole arena." }
    ]
  },
  {
    chapter: 13,
    level: "intermediate",
    title: "13.3 Zero-Copy <code>memoryview</code> Slicing &amp; <code>64–128 KiB</code> I/O Buffers",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Slicing ordinary <code>bytes</code> copies every byte into a brand-new heap buffer. Slicing a <strong><code>memoryview</code></strong> returns a tiny <code>~184–200 B</code> metadata view pointing straight into the original memory (<strong>zero bytes copied!</strong>). On NFS/Lustre/NVMe, bump file <code>buffering=64 * 1024</code> or <code>128 * 1024</code>!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>memoryview(buf)[a:b]</code></strong> (C Buffer Protocol zero-copy slice)</span>
        <span class="term-chip">&middot; <strong><code>buffering=64 * 1024</code></strong> (matches filesystem blocks on NFS/Lustre)</span>
      </div>

      <h4>Standard <code>bytes</code> Copy vs. Zero-Copy <code>memoryview</code> View</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day13/day13_03_memoryview_zero_copy_slice.png" alt="Comparison showing bytes slicing allocating and copying a new heap buffer versus memoryview slicing creating only a tiny pointer-and-length view into the original buffer" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Default 8 KiB Buffers on Network Storage):</strong> On high-latency shared storage (NFS, Lustre, GPFS), small 8 KiB reads/writes cause excessive syscalls. Using 64–128 KiB buffers matches block boundaries and boosts throughput!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import sys
buf = bytearray(b"A" * 5_000_000)
copy_s = bytes(buf[0:1_000_000])
view_s = memoryview(buf)[0:1_000_000]
print("copy bytes:", sys.getsizeof(copy_s), "| memoryview wrapper:", sys.getsizeof(view_s))'</code></pre>
    `,
    tip: "Pair memoryview slicing with mmap or bytearray whenever parsing binary telemetry packets or fixed-width genomic blocks.",
    selfCheck: [
      { q: "Why is slicing a memoryview dramatically cheaper than slicing bytes for huge buffers?", a: "memoryview creates a tiny (~184-200 B) pointer+length wrapper pointing into the original buffer with zero bytes copied." },
      { q: "What buffering size is recommended when writing high-throughput outputs to NFS/Lustre/GPFS?", a: "64 KiB to 128 KiB (buffering=64 * 1024 or 128 * 1024) to align with filesystem blocks and reduce syscalls." },
      { q: "Can you slice a memoryview repeatedly without triggering heap duplication?", a: "Yes; every sub-slice returns another lightweight zero-copy memoryview." }
    ]
  },
  {
    chapter: 13,
    level: "intermediate",
    title: "13.4 String Interning (<code>sys.intern()</code>) for Low-Cardinality Fields",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Reading 5 million rows containing <code>"chr1"</code> or <code>"PASS"</code> allocates 5 million separate <code>~53 B</code> string objects (~265 MB!). Wrapping those low-cardinality labels in <strong><code>sys.intern()</code></strong> stores <em>one</em> canonical singleton pointer and unlocks <strong><code>O(1)</code> <code>is</code> comparisons!</strong></div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>sys.intern(s)</code></strong> (canonical singleton string pool)</span>
        <span class="term-chip">&middot; <strong><code>a is b</code></strong> (<code>O(1)</code> pointer comparison when both are interned)</span>
      </div>

      <h4>5 Million Duplicate Strings vs. One Interned Singleton</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day13/day13_04_sys_intern_singleton.png" alt="Diagram showing millions of duplicate chr1 heap strings consuming hundreds of megabytes versus sys.intern pointing every row to a single shared heap singleton" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Interning High-Cardinality Strings):</strong> Never call <code>sys.intern()</code> on unique UUIDs, timestamps, or DNA read sequences! That pins millions of unique strings forever inside the global intern table (memory leak).</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import sys
s = "chr1_gl000191_random"
a, b = "".join(list(s)), "".join(list(s))
print("raw is:", a is b, "| interned is:", sys.intern(a) is sys.intern(b))'  # False | True</code></pre>
    `,
    tip: "Intern only small, bounded categorical vocabularies: chromosomes, HTTP status codes, filter flags (PASS/FAIL), or tenant tiers.",
    selfCheck: [
      { q: "What two benefits does sys.intern() give on low-cardinality fields like 'chr1' or 'PASS'?", a: "Dramatic memory deduplication (one shared singleton) and O(1) pointer comparisons via 'is' when both sides are interned." },
      { q: "Why should you never intern unique UUIDs or arbitrary user payloads?", a: "They never repeat and stay pinned in the intern table, causing unbounded memory growth." },
      { q: "About how big is a 4-character ASCII Python string object like 'chr1'?", a: "About 53 bytes (49-byte compact ASCII header + 4 bytes of character data)." }
    ]
  },
  {
    chapter: 13,
    level: "hard",
    title: "13.5 POSIX <code>SIGTERM</code> Graceful Shutdown &amp; Structured <code>logging</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Before killing a preempted job, SLURM and Kubernetes send <code>SIGTERM</code> (signal 15) giving you 30–120 seconds to clean up. Register a tiny handler that sets a boolean flag, let the current record finish, flush buffers &amp; clean temp files, and exit cleanly with code <strong><code>143</code></strong>!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>SIGTERM</code></strong> (<code>128 + 15 = 143</code>, catchable polite stop)</span>
        <span class="term-chip">&middot; <strong>Structured <code>logging</code></strong> (ISO timestamps, levels, PID; replaces <code>print()</code>)</span>
      </div>

      <h4>Cluster Eviction Graceful Shutdown Flow</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day13/day13_05_sigterm_graceful_eviction.png" alt="Lifecycle diagram showing SLURM/Kubernetes sending SIGTERM, signal handler setting stop flag, active record completing, buffers flushing and temp files cleaning up, then exiting cleanly with code 143" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <div class="callout-watchout"><strong>Common Trap (Doing Heavy I/O Directly Inside the Signal Handler):</strong> Signal handlers can interrupt your process at awkward moments (even mid-I/O or holding locks). Only flip a simple boolean flag inside the handler and shut down cleanly on the main loop!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import signal, logging
logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] [pid:%(process)d] %(message)s")
logging.info("SIGTERM name=%s exit_code=%d", signal.Signals(signal.SIGTERM).name, 128 + signal.SIGTERM)'</code></pre>
    `,
    tip: "Ban bare print() in production services: stdlib logging adds ISO timestamps, severity levels, PIDs, and clean thread/process safety.",
    selfCheck: [
      { q: "What should a SIGTERM signal handler do inside a high-throughput Python pipeline?", a: "Simply set a boolean shutdown flag so the main loop finishes the current record, flushes/cleans temp files, and exits cleanly." },
      { q: "What is the standard Unix exit code for a process stopping due to SIGTERM?", a: "143 (128 + 15)." },
      { q: "Why replace print() with stdlib logging in production?", a: "logging adds ISO timestamps, severity levels, PIDs, dynamic level filtering, and avoids raw stdout interleaving." }
    ]
  },
  {
    chapter: 13,
    level: "hard",
    title: "13.6 Capstone: Hardened High-Throughput Stream Filter &amp; Mock Streams",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Put the entire 13-day track together in one battle-tested pattern: <code>yield</code> streaming + <code>@dataclass(slots=True, frozen=True)</code> + <code>sys.intern()</code> + same-directory temp + <code>fsync</code> + <code>os.replace()</code> + <code>SIGTERM</code> flag + deterministic <code>pytest</code> tests using <code>io.StringIO</code> / <code>io.BytesIO</code>!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>io.StringIO</code> / <code>io.BytesIO</code></strong> (test streaming logic without 50 GB fixtures)</span>
        <span class="term-chip">&middot; <strong>Malformed-row recovery</strong> (log warning + skip, never crash mid-stream)</span>
      </div>

      <h4>End-to-End Hardened Stream Filter Architecture</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day13/day13_06_hardened_stream_filter_arch.png" alt="Architecture diagram of hardened genomic stream filter connecting gzipped input stream -> O(1) parser generator with sys.intern and __slots__ -> quality filter -> atomic temp + os.replace output with SIGTERM graceful drain" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <table class="guide-table">
        <tr><th>Production Pillar</th><th>Implementation</th></tr>
        <tr><td>Constant RAM</td><td><code>yield</code> generator pipeline (no <code>readlines()</code>)</td></tr>
        <tr><td>Compact records</td><td><code>@dataclass(slots=True, frozen=True)</code> (~60% saved)</td></tr>
        <tr><td>Deduped labels</td><td><code>sys.intern()</code> on chrom / filter status</td></tr>
        <tr><td>Crash-safe output</td><td>Temp in target dir + <code>flush/fsync</code> + <code>os.replace()</code></td></tr>
        <tr><td>Fast CI tests</td><td><code>io.StringIO</code> / <code>io.BytesIO</code> + <code>tmp_path</code> gzip fixture</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Crashing on One Corrupted Row at Line 40 Million):</strong> Catch numeric <code>ValueError</code> / short-column rows per record, emit a structured <code>logger.warning</code> with line number, and continue streaming!</div>

      <h4>How to Verify It</h4>
      <pre><code>python3 -c 'import io
stream = io.StringIO("#header\nchr1\t10\tA\tC\t95.0\nchr1\t20\tG\tT\t12.0\n")
passed = [l.strip() for l in stream if not l.startswith("#") and float(l.split("\t")[4]) >= 30.0]
print("passed:", passed)'  # ['chr1\t10\tA\tC\t95.0']</code></pre>
    `,
    tip: "Congratulations on finishing all 13 days! Every concept from Day 01 bytecode through Day 13 hardened pipelines locks together into one systems-level Python toolkit.",
    selfCheck: [
      { q: "How do you unit-test a 50 GB streaming parser fast and deterministically in CI?", a: "Feed small synthetic datasets through io.StringIO / io.BytesIO or tiny tmp_path .gz files." },
      { q: "Why combine yield generators, slots=True, sys.intern(), and os.replace() in one pipeline?", a: "Constant O(1) RAM, minimal per-record overhead, deduplicated categorical strings, and crash-safe atomic outputs." },
      { q: "How should a streaming parser handle one malformed row mid-file?", a: "Log a warning with the line number and skip cleanly instead of crashing hours into a batch job." }
    ]
  },
  {
    chapter: 14,
    level: "beginner",
    title: "14.1 Why Keep Python? The 90/10 Hybrid Architecture",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Engineers rarely rewrite entire applications in Rust. Instead, they keep <strong>Python for the 90% orchestration layer</strong> (APIs, CLI, tests, notebooks) and port only the <strong>10% CPU/parsing hot loop to Rust</strong>, compiled into a normal <code>import</code>able Python wheel!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>pydantic-core</code> / <code>ruff</code> / <code>polars</code> / <code>orjson</code></strong> (real Python + Rust libraries)</span>
        <span class="term-chip">&middot; <strong><code>PyO3</code></strong> (Rust bindings)</span>
        <span class="term-chip">&middot; <strong><code>maturin</code></strong> (builds &amp; installs wheels)</span>
      </div>

      <h4>The 90/10 Python + Rust Hybrid Stack</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 245" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="90/10 hybrid architecture: Python orchestration layer calling a thin PyO3 boundary into Rust hot loops using rayon and serde_json">
          <rect x="8" y="8" width="624" height="229" rx="10" fill="#faf8f4" stroke="#d8d1c2" stroke-width="1.5"/>
          <text x="26" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#2c4980">THE 90 / 10 HYBRID ARCHITECTURE</text>
          <text x="614" y="34" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="10" fill="#6b6457">import clinbridge</text>

          <rect x="26" y="48" width="588" height="62" rx="8" fill="#eef2fb" stroke="#7d97cc" stroke-width="1.4"/>
          <text x="42" y="70" font-family="Noto Sans, sans-serif" font-size="12" font-weight="700" fill="#1e3563">Python Orchestration Layer (90% of code, fast iteration)</text>
          <rect x="42" y="80" width="102" height="22" rx="4" fill="#ffffff" stroke="#a6b9df"/><text x="93" y="95" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#1e3563">CLI / FastAPI</text>
          <rect x="154" y="80" width="110" height="22" rx="4" fill="#ffffff" stroke="#a6b9df"/><text x="209" y="95" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#1e3563">Config / Auth</text>
          <rect x="274" y="80" width="108" height="22" rx="4" fill="#ffffff" stroke="#a6b9df"/><text x="328" y="95" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#1e3563">pytest / mypy</text>
          <rect x="392" y="80" width="206" height="22" rx="4" fill="#ffffff" stroke="#a6b9df"/><text x="495" y="95" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#1e3563">Logging / Workflow Glue</text>

          <line x1="210" y1="110" x2="210" y2="128" stroke="#9a5514" stroke-width="2"/>
          <polygon points="205,124 215,124 210,131" fill="#9a5514"/>
          <line x1="430" y1="131" x2="430" y2="113" stroke="#1f6b33" stroke-width="2"/>
          <polygon points="425,117 435,117 430,110" fill="#1f6b33"/>

          <rect x="118" y="128" width="404" height="24" rx="12" fill="#fbf4e9" stroke="#d99a56" stroke-width="1.3"/>
          <text x="320" y="144" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#85450b">PyO3 0.30 + maturin ABI Boundary (coarse call, ~52 ns scalar)</text>

          <rect x="26" y="160" width="588" height="62" rx="8" fill="#eaf5ed" stroke="#5fa675" stroke-width="1.4"/>
          <text x="42" y="182" font-family="Noto Sans, sans-serif" font-size="12" font-weight="700" fill="#185227">Rust Hot-Loop Core (10% of code, native speed &amp; safety)</text>
          <rect x="42" y="192" width="128" height="22" rx="4" fill="#ffffff" stroke="#8ec49e"/><text x="106" y="207" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#185227">HL7 v2 Parser</text>
          <rect x="180" y="192" width="146" height="22" rx="4" fill="#ffffff" stroke="#8ec49e"/><text x="253" y="207" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#185227">FHIR serde_json</text>
          <rect x="336" y="192" width="128" height="22" rx="4" fill="#ffffff" stroke="#8ec49e"/><text x="400" y="207" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#185227">py.detach()</text>
          <rect x="474" y="192" width="124" height="22" rx="4" fill="#ffffff" stroke="#8ec49e"/><text x="536" y="207" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#185227">rayon (10 cores)</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Library</th><th>What Stays in Python</th><th>What Moved to Rust</th></tr>
        <tr><td><code>pydantic</code> v2</td><td>Model class API &amp; user validators</td><td><code>pydantic-core</code> JSON validation</td></tr>
        <tr><td><code>polars</code></td><td>DataFrame query builder &amp; expr API</td><td>Arrow columnar execution + Rayon</td></tr>
        <tr><td><code>orjson</code></td><td><code>orjson.loads()</code> / <code>dumps()</code></td><td>SIMD-friendly Rust JSON codec</td></tr>
        <tr><td><code>ruff</code></td><td>CLI distribution via pip wheel</td><td>Entire linter &amp; formatter in Rust</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Rewriting I/O-Bound Code in Rust):</strong> If your service spends 95% of wall time waiting on PostgreSQL or HTTPS APIs, moving parsing to Rust barely moves the needle. Profile first with <code>cProfile</code>!</div>

      <h4>How to Verify It</h4>
      <pre><code>cd /Users/karthik/dev/py-rust-lab
.venv/bin/python -c 'import clinbridge; print(dir(clinbridge))'</code></pre>
    `,
    tip: "Keep your Python public API unchanged and swap in a Rust core behind the same function signature so callers get 10-25x speedups with zero code changes.",
    selfCheck: [
      { q: "What is the 90/10 hybrid architecture used by pydantic v2, polars, and orjson?", a: "Python owns orchestration, API ergonomics, and tests (~90%), while Rust implements the tight CPU/parsing hot loop (~10%) via a native wheel." },
      { q: "When does porting a Python function to Rust produce almost zero speedup?", a: "When the bottleneck is network/database I/O wait rather than CPU parsing or computation." },
      { q: "Which two tools form the standard modern Rust-to-Python workflow?", a: "PyO3 (Rust bindings to CPython) and maturin (builds and installs standard Python wheels)." }
    ]
  },
  {
    chapter: 14,
    level: "intermediate",
    title: "14.2 Binding Tech Landscape &amp; Wheel Packaging (<code>abi3</code> vs. Free-Threaded)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Before writing a single line of PyO3, pick the simplest acceleration rung that solves your bottleneck: <strong>drop-in Rust-powered packages</strong> (<code>orjson</code>, <code>polars</code>, <code>DuckDB</code>) beat custom FFI maintenance every time!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>abi3</code></strong> (one wheel across GIL-enabled Python 3.10+)</span>
        <span class="term-chip">&middot; <strong><code>cp313t</code> / <code>cp314t</code></strong> (version-specific free-threaded wheels)</span>
        <span class="term-chip">&middot; <strong>Apache Arrow</strong> (zero-copy columnar handoff)</span>
      </div>

      <h4>Python Acceleration Options: From Drop-In to Native Rust</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 220" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Spectrum of Python acceleration technologies from drop-in Rust libraries to Arrow zero-copy to PyO3 plus maturin to ctypes and subprocess">
          <rect x="8" y="8" width="624" height="204" rx="10" fill="#faf8f4" stroke="#d8d1c2" stroke-width="1.5"/>
          <text x="26" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#2c4980">BINDING &amp; ACCELERATION LANDSCAPE (LOWEST -&gt; HIGHEST CONTROL)</text>

          <rect x="26" y="52" width="112" height="118" rx="7" fill="#eaf5ed" stroke="#5fa675" stroke-width="1.4"/>
          <text x="82" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#185227">DROP-IN</text>
          <text x="82" y="96" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#151412">orjson</text>
          <text x="82" y="113" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#151412">Polars</text>
          <text x="82" y="130" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#151412">DuckDB</text>
          <text x="82" y="154" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#185227">0 Rust code</text>

          <rect x="148" y="52" width="118" height="118" rx="7" fill="#eef2fb" stroke="#6f8cc7" stroke-width="1.6"/>
          <text x="207" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#1e3563">BEST CUSTOM</text>
          <text x="207" y="98" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#151412">PyO3 0.30</text>
          <text x="207" y="116" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#151412">+ maturin</text>
          <text x="207" y="136" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#2c4980">py.detach()</text>
          <text x="207" y="154" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#1e3563">rayon + serde</text>

          <rect x="276" y="52" width="112" height="118" rx="7" fill="#fbf4e9" stroke="#d99a56" stroke-width="1.4"/>
          <text x="332" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#85450b">COLUMNAR</text>
          <text x="332" y="98" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#151412">Apache</text>
          <text x="332" y="116" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#151412">Arrow</text>
          <text x="332" y="136" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#85450b">PyCapsule</text>
          <text x="332" y="154" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#85450b">0-copy buffers</text>

          <rect x="398" y="52" width="108" height="118" rx="7" fill="#f3f1ec" stroke="#b9b09f" stroke-width="1.3"/>
          <text x="452" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#524d44">C ABI</text>
          <text x="452" y="98" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#151412">ctypes /</text>
          <text x="452" y="116" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#151412">cffi / Cython</text>
          <text x="452" y="136" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#524d44">manual unsafe</text>
          <text x="452" y="154" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#524d44">legacy C libs</text>

          <rect x="516" y="52" width="98" height="118" rx="7" fill="#f3f1ec" stroke="#b9b09f" stroke-width="1.3"/>
          <text x="565" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#524d44">ISOLATED</text>
          <text x="565" y="98" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#151412">Standalone</text>
          <text x="565" y="116" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="11" font-weight="700" fill="#151412">Rust CLI</text>
          <text x="565" y="136" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#524d44">stdin/stdout</text>
          <text x="565" y="154" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#524d44">no wheel ABI</text>

          <line x1="26" y1="190" x2="606" y2="190" stroke="#7d7567" stroke-width="1.5"/>
          <polygon points="602,186 614,190 602,194" fill="#7d7567"/>
          <text x="320" y="205" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#5d584f">More custom control &amp; build/wheel complexity ---&gt;</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Wheel Strategy</th><th>Target</th><th>Why It Matters</th></tr>
        <tr><td><code>abi3-py310</code></td><td>Standard GIL CPython 3.10+</td><td>One wheel covers 3.10–3.14+ (cuts CI matrix)</td></tr>
        <tr><td><code>cp313t</code> / <code>cp314t</code></td><td>Free-threaded Python (PEP 703)</td><td>Standard <code>abi3</code> does not cover 3.13t/3.14t; ship explicit wheels</td></tr>
        <tr><td><code>maturin develop --release</code></td><td>Local benchmark dev</td><td>Debug Rust builds can be 10x–30x slower!</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Benchmarking Debug Builds!):</strong> Running plain <code>maturin develop</code> compiles unoptimized Rust with bounds checks and zero inlining. Always pass <code>--release</code> before measuring anything!</div>

      <h4>How to Verify It</h4>
      <pre><code>cd /Users/karthik/dev/py-rust-lab
.venv/bin/maturin develop --release
.venv/bin/python -c 'import orjson, clinbridge; print(orjson.loads(b"{\"ok\":true}"), clinbridge.noop_int(7))'</code></pre>
    `,
    tip: "In free-threaded builds (3.13t/3.14t), protect shared mutable state inside #[pyclass] structs with Mutex or RwLock rather than relying on &mut self.",
    selfCheck: [
      { q: "What is the single most common beginner benchmarking mistake with maturin + PyO3?", a: "Forgetting --release on maturin develop/build and accidentally benchmarking an unoptimized Rust debug build." },
      { q: "Why do free-threaded Python 3.13t / 3.14t releases need explicit wheels alongside abi3?", a: "Standard abi3 targets GIL-enabled CPython assumptions; 3.13t and 3.14t require version-specific free-threaded wheels." },
      { q: "When is Apache Arrow preferred over converting structs across PyO3?", a: "When transferring millions of typed columnar rows between Python/Polars/DuckDB and Rust with zero-copy buffer sharing." }
    ]
  },
  {
    chapter: 14,
    level: "hard",
    title: "14.3 Crossing the FFI Boundary &amp; the <code>Vec&lt;String&gt;</code> Copy Trap",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Our local benchmark uncovered a classic systems surprise! Calling PyO3 <code>batch(lines: Vec&lt;String&gt;)</code> was actually <strong>slower</strong> than calling <code>parse_fhir_one(line: &amp;str)</code> 200,000 times (<code>115.9 ms</code> vs. <code>112.2 ms</code>), because converting 200k Python strings into <code>Vec&lt;String&gt;</code> <strong>copied 69.5 MiB into Rust heap RAM!</strong></div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Scalar FFI delta</strong> (<code>37.5 ns</code> Python vs. <code>49.8 ns</code> PyO3 = <code>+12.3 ns</code>)</span>
        <span class="term-chip">&middot; <strong><code>Vec&lt;String&gt;</code></strong> (clones every string)</span>
        <span class="term-chip">&middot; <strong><code>blob: &amp;str</code></strong> (zero-copy borrow)</span>
      </div>

      <h4>Why <code>Vec&lt;String&gt;</code> Copies 69.5 MiB While <code>&amp;str</code> Borrows Zero Bytes</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 240" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Memory diagram comparing Vec&lt;String&gt; copying 200,000 Python strings into Rust heap versus borrowing a single &amp;str UTF-8 buffer with zero copies">
          <rect x="8" y="8" width="624" height="224" rx="10" fill="#faf8f4" stroke="#d8d1c2" stroke-width="1.5"/>
          <text x="26" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#9a5514">THE FFI BOUNDARY COPY TRAP (MEASURED ON 200k FHIR R4 LINES)</text>

          <rect x="26" y="50" width="588" height="78" rx="8" fill="#fdf2ef" stroke="#d4806e" stroke-width="1.4"/>
          <text x="42" y="72" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#8f2f1e">SLOW: fn summarize(lines: Vec&lt;String&gt;)   --&gt;   115.85 ms (3.8x)</text>
          <rect x="42" y="84" width="150" height="32" rx="5" fill="#ffffff" stroke="#d99a8e"/><text x="117" y="104" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#8f2f1e">200k PyUnicode</text>
          <line x1="194" y1="100" x2="262" y2="100" stroke="#b33f2a" stroke-width="2" stroke-dasharray="4,3"/>
          <polygon points="258,96 266,100 258,104" fill="#b33f2a"/>
          <text x="228" y="94" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#8f2f1e">CLONE 69.5 MiB</text>
          <rect x="268" y="84" width="166" height="32" rx="5" fill="#ffffff" stroke="#d99a8e"/><text x="351" y="104" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#8f2f1e">200k Rust Strings</text>
          <rect x="448" y="84" width="150" height="32" rx="5" fill="#ffffff" stroke="#d99a8e"/><text x="523" y="104" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#8f2f1e">200k malloc/free!</text>

          <rect x="26" y="140" width="588" height="78" rx="8" fill="#eaf5ed" stroke="#5fa675" stroke-width="1.4"/>
          <text x="42" y="162" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#185227">FAST: fn summarize_blob(py, blob: &amp;str)   --&gt;   17.87 ms (24.7x!)</text>
          <rect x="42" y="174" width="194" height="32" rx="5" fill="#ffffff" stroke="#8ec49e"/><text x="139" y="194" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#185227">1 PyUnicode / bytes (69.5M)</text>
          <line x1="238" y1="190" x2="316" y2="190" stroke="#1f6b33" stroke-width="2.2"/>
          <polygon points="312,186 320,190 312,194" fill="#1f6b33"/>
          <text x="277" y="184" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#185227">BORROW &amp;str</text>
          <rect x="322" y="174" width="276" height="32" rx="5" fill="#ffffff" stroke="#8ec49e"/><text x="460" y="194" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#185227">par_split(b'\n') -&gt; 0 bytes copied!</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Parameter Type in PyO3</th><th>Copies Memory?</th><th>Can Detach GIL?</th></tr>
        <tr><td><code>msg: &amp;str</code> (per-call)</td><td><strong>No</strong> (borrows UTF-8)</td><td>Only while holding <code>&amp;str</code> borrow on valid buffer</td></tr>
        <tr><td><code>msgs: Vec&lt;String&gt;</code></td><td><strong>Yes</strong> (clones every item!)</td><td>Yes (owned Rust memory)</td></tr>
        <tr><td><code>blob: &amp;str</code> + <code>par_split(b'\n')</code></td><td><strong>No</strong> (single borrowed slice)</td><td>Yes via <code>py.detach()</code> (immutable read-only)</td></tr>
        <tr><td><code>path: String</code> + <code>BufReader</code></td><td><strong>No Python strings at all</strong></td><td>Yes (reads 128 KiB chunks in Rust)</td></tr>
      </table>

      <div class="callout-watchout"><strong>Safety Invariant (<code>from_utf8_unchecked</code> on <code>b'\n'</code>):</strong> Splitting valid UTF-8 bytes strictly on ASCII newline <code>b'\n'</code> (<code>0x0A</code>) always preserves UTF-8 validity because <code>0x0A</code> never appears inside a multi-byte UTF-8 sequence.</div>

      <h4>How to Verify It</h4>
      <pre><code>cd /Users/karthik/dev/py-rust-lab
.venv/bin/python -c 'import time, clinbridge
t0=time.perf_counter(); [clinbridge.noop_int(i) for i in range(500_000)]
print(f"PyO3 noop: {(time.perf_counter()-t0)*1e9/500_000:.1f} ns/call")'</code></pre>
    `,
    tip: "On modern PyO3, scalar calls cost only ~12 ns over Python (37.5 vs. 49.8 ns). The real FFI tax is allocating and cloning collections like Vec<String> across the boundary.",
    selfCheck: [
      { q: "Why was PyO3 batch(Vec<String>) slower than per-line(&str) on 200k FHIR R4 resources?", a: "Vec<String> copied all 200,000 strings (~69.5 MiB) into 200,000 new Rust heap allocations, whereas &str borrowed Python's UTF-8 buffer directly." },
      { q: "How much extra overhead did a PyO3 scalar noop_int() call add over a plain Python function in our benchmark?", a: "Only +12.3 ns/call (49.8 ns vs. 37.5 ns across 1,000,000 calls)." },
      { q: "Why is splitting valid UTF-8 bytes on b'\\n' safe for from_utf8_unchecked?", a: "ASCII 0x0A never appears as a continuation byte inside any multi-byte UTF-8 code point." }
    ]
  },
  {
    chapter: 14,
    level: "hard",
    title: "14.4 Releasing the GIL: <code>py.detach()</code> (PyO3 0.26+/0.30+) &amp; <code>rayon</code>",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> In PyO3 <strong>0.26+ / 0.30+</strong>, <code>py.allow_threads(...)</code> was refactored to <strong><code>py.detach(|| { ... })</code></strong>! Inside the detached closure, Rust lets other Python threads run AND fans work cleanly across all CPU cores with <code>rayon</code>, while the Rust compiler <strong>forbids touching Python objects</strong> at compile time!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>py.detach(|| ...)</code></strong> (releases GIL / detaches in free-threaded mode)</span>
        <span class="term-chip">&middot; <strong><code>rayon::par_split</code></strong> (work-stealing data parallelism)</span>
        <span class="term-chip">&middot; <strong><code>Send + Sync</code></strong> (compile-time race prevention)</span>
      </div>

      <h4><code>py.detach()</code> + <code>rayon</code> Work-Stealing Timeline</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 218" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Timeline showing Thread 1 calling py.detach() to release the GIL, rayon fanning work across cores 1 to 10 in parallel while Python Thread 2 runs concurrently, then reattaching to return summary tuple">
          <rect x="8" y="8" width="624" height="202" rx="10" fill="#faf8f4" stroke="#d8d1c2" stroke-width="1.5"/>
          <text x="26" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#2c4980">PYO3 0.30: py.detach() + RAYON MULTI-CORE TIMELINE</text>

          <text x="26" y="72" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#151412">Py Thread 1</text>
          <rect x="114" y="56" width="84" height="26" rx="4" fill="#eef2fb" stroke="#7d97cc"/>
          <text x="156" y="73" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#1e3563">GIL held</text>

          <rect x="202" y="56" width="302" height="26" rx="4" fill="#fbf4e9" stroke="#d99a56" stroke-dasharray="4,2"/>
          <text x="353" y="73" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#85450b">detached (no Python objects allowed!)</text>

          <rect x="508" y="56" width="106" height="26" rx="4" fill="#eef2fb" stroke="#7d97cc"/>
          <text x="561" y="73" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#1e3563">return tuple</text>

          <text x="26" y="109" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#151412">Rayon Pool</text>
          <rect x="202" y="92" width="302" height="20" rx="3" fill="#1f6b33"/><text x="353" y="106" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#ffffff">Cores 1-3: par_split HL7 / FHIR chunk</text>
          <rect x="202" y="116" width="302" height="20" rx="3" fill="#2e8546"/><text x="353" y="130" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#ffffff">Cores 4-7: par_split HL7 / FHIR chunk</text>
          <rect x="202" y="140" width="302" height="20" rx="3" fill="#469d5e"/><text x="353" y="154" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#ffffff">Cores 8-10: work-stealing + reduce()</text>

          <text x="26" y="185" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#151412">Py Thread 2</text>
          <rect x="114" y="169" width="84" height="24" rx="4" fill="#ece8df" stroke="#c8c1b2"/>
          <text x="156" y="185" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#6b6457">waiting</text>
          <rect x="202" y="169" width="302" height="24" rx="4" fill="#eef2fb" stroke="#7d97cc"/>
          <text x="353" y="185" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#1e3563">Acquires GIL &amp; runs Python concurrently!</text>
        </svg>
      </div>

      <pre><code>#[pyfunction]
fn summarize_fhir_blob_parallel(py: Python&lt;'_&gt;, blob: &amp;str) -&gt; (usize, usize, f64) {
    let bytes = blob.as_bytes();
    py.detach(|| {
        bytes
            .par_split(|&amp;b| b == b'\n')
            .filter(|s| !s.is_empty())
            .map(|s| parse_fhir_record(unsafe { std::str::from_utf8_unchecked(s) }))
            .reduce(|| (0, 0, 0.0), |a, b| (a.0 + b.0, a.1 + b.1, a.2 + b.2))
    })
}</code></pre>

      <div class="callout-watchout"><strong>Common Trap (Using <code>allow_threads</code> Examples in PyO3 0.30):</strong> Tutorials written before PyO3 0.26 call <code>py.allow_threads(|| ...)</code>. In PyO3 0.26+/0.30+, prefer <code>py.detach(|| ...)</code>, which aligns cleanly with both classic GIL and free-threaded Python GC barriers!</div>

      <h4>How to Verify It</h4>
      <pre><code>cd /Users/karthik/dev/py-rust-lab
grep -n "detach" src/lib.rs</code></pre>
    `,
    tip: "With #[serde(borrow)] inside FhirObservation<'a>, serde_json parses resourceType, status, and interpretation codes as zero-copy &'a str slices with zero String heap allocations per row!",
    selfCheck: [
      { q: "What method replaced py.allow_threads() in PyO3 0.26+ / 0.30+?", a: "py.detach(|| { ... })." },
      { q: "What happens if you try to access a Python object inside a py.detach() closure?", a: "The Rust compiler rejects it at compile time, preventing GIL-violation data races." },
      { q: "Why does #[serde(borrow)] speed up FHIR R4 parsing in Rust?", a: "It deserializes JSON strings like resourceType and code as borrowed &'a str slices directly from the input buffer with zero heap String allocations." }
    ]
  },
  {
    chapter: 14,
    level: "intermediate",
    title: "14.5 Real Local Benchmark Lab: HL7 v2 (<code>16.4x</code>) &amp; FHIR R4 (<code>24.7x</code>)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Measured live on <code>Python 3.12.16</code> (Apple Silicon <code>arm64</code>, 10 CPUs, <code>PyO3 0.30.1</code>, <code>rayon 1.12.0</code>, <code>serde_json 1.0.157</code>) with <strong>exact numerical parity verified across every engine</strong>: HL7 v2 hit <strong>16.49M rec/s (16.4x)</strong> and FHIR R4 hit <strong>11.19M rec/s (24.7x)</strong>!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Measured datasets:</span>
        <span class="term-chip"><strong>HL7 v2</strong> (<code>200,000</code> <code>ORU^R01</code> msgs, 41.9 MiB, <code>400,000</code> OBX, <code>160,000</code> abnormal)</span>
        <span class="term-chip">&middot; <strong>FHIR R4</strong> (<code>200,000</code> <code>Observation</code> NDJSON, 69.5 MiB, <code>190,000</code> final, <code>80,000</code> abnormal)</span>
      </div>

      <h4>Real Terminal Output (Click to Expand)</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/day14/pyo3-benchmark-terminal.jpg" alt="Terminal screenshot showing Python 3.12.16 arm64 benchmark of HL7 v2 (16.4x, 16.49M rec/s) and FHIR R4 NDJSON (24.7x, 11.19M rec/s) with all parity checks passed" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>

      <h4>Chart 1: HL7 v2 <code>ORU^R01</code> (200,000 Messages, Lower Is Faster)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 242" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Bar chart of measured HL7 v2 benchmark times across 200,000 messages: Pure Python 198.8 ms, PyO3 per-message 76.1 ms, PyO3 batch 67.5 ms, Rust file stream 63.6 ms, PyO3 parallel 17.5 ms, PyO3 zero-copy blob + rayon 12.1 ms (16.4x)">
          <rect x="8" y="8" width="624" height="226" rx="10" fill="#faf8f4" stroke="#d8d1c2" stroke-width="1.5"/>
          <text x="26" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#2c4980">HL7 v2 ORU^R01 (200k msgs / 41.9 MiB)  -  WALL TIME (ms)</text>

          <text x="232" y="66" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#151412">Pure Python (split)</text>
          <rect x="242" y="53" width="300" height="19" rx="4" fill="#c9bfb0"/>
          <text x="550" y="66" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#524d44">198.8 ms (1.0x)</text>

          <text x="232" y="96" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#151412">PyO3 per-msg (&amp;str x200k)</text>
          <rect x="242" y="83" width="115" height="19" rx="4" fill="#6f8cc7"/>
          <text x="365" y="96" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#1e3563">76.1 ms (2.6x)</text>

          <text x="232" y="126" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#151412">PyO3 batch (Vec&lt;String&gt;)</text>
          <rect x="242" y="113" width="102" height="19" rx="4" fill="#6f8cc7"/>
          <text x="352" y="126" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#1e3563">67.5 ms (2.9x)</text>

          <text x="232" y="156" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#151412">Rust file (128K BufReader)</text>
          <rect x="242" y="143" width="96" height="19" rx="4" fill="#4f74b8"/>
          <text x="346" y="156" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#1e3563">63.6 ms (3.1x)</text>

          <text x="232" y="186" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#151412">PyO3 Vec + rayon</text>
          <rect x="242" y="173" width="26" height="19" rx="4" fill="#2e8546"/>
          <text x="276" y="186" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#185227">17.5 ms (11.4x)</text>

          <text x="232" y="216" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#185227">PyO3 blob + rayon</text>
          <rect x="242" y="203" width="18" height="19" rx="4" fill="#1f6b33"/>
          <text x="268" y="216" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#185227">12.1 ms (16.4x, 16.5M rec/s)</text>
        </svg>
      </div>

      <h4>Chart 2: FHIR R4 NDJSON (200,000 Resources, Lower Is Faster)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 272" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Bar chart of measured FHIR R4 NDJSON benchmark times across 200,000 resources: stdlib json 441.3 ms, orjson 194.1 ms, PyO3 batch Vec 115.9 ms, PyO3 per-line 112.2 ms, Rust file stream 102.9 ms, PyO3 parallel Vec 26.7 ms, PyO3 zero-copy blob + rayon 17.9 ms (24.7x)">
          <rect x="8" y="8" width="624" height="256" rx="10" fill="#faf8f4" stroke="#d8d1c2" stroke-width="1.5"/>
          <text x="26" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#2c4980">FHIR R4 OBSERVATION NDJSON (200k / 69.5 MiB)  -  WALL TIME (ms)</text>

          <text x="232" y="66" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#151412">Pure Python (json.loads)</text>
          <rect x="242" y="53" width="290" height="19" rx="4" fill="#c9bfb0"/>
          <text x="540" y="66" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#524d44">441.3 ms (1.0x)</text>

          <text x="232" y="96" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#151412">Python + orjson.loads</text>
          <rect x="242" y="83" width="128" height="19" rx="4" fill="#d99a56"/>
          <text x="378" y="96" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#85450b">194.1 ms (2.3x)</text>

          <text x="232" y="126" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#151412">PyO3 batch (Vec&lt;String&gt;)</text>
          <rect x="242" y="113" width="76" height="19" rx="4" fill="#b86b5c"/>
          <text x="326" y="126" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#8f2f1e">115.9 ms (3.8x - copy tax)</text>

          <text x="232" y="156" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#151412">PyO3 per-line (&amp;str x200k)</text>
          <rect x="242" y="143" width="74" height="19" rx="4" fill="#6f8cc7"/>
          <text x="324" y="156" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#1e3563">112.2 ms (3.9x)</text>

          <text x="232" y="186" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#151412">Rust file (128K + serde)</text>
          <rect x="242" y="173" width="68" height="19" rx="4" fill="#4f74b8"/>
          <text x="318" y="186" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#1e3563">102.9 ms (4.3x)</text>

          <text x="232" y="216" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#151412">PyO3 Vec + rayon</text>
          <rect x="242" y="203" width="18" height="19" rx="4" fill="#2e8546"/>
          <text x="268" y="216" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#185227">26.7 ms (16.5x)</text>

          <text x="232" y="246" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#185227">PyO3 blob + rayon</text>
          <rect x="242" y="233" width="12" height="19" rx="4" fill="#1f6b33"/>
          <text x="262" y="246" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#185227">17.9 ms (24.7x, 11.2M rec/s)</text>
        </svg>
      </div>

      <div class="callout-watchout"><strong>Key Engineering Insight (<code>orjson</code> Alone Was 2.3x With Zero Rust Code!):</strong> Simply swapping <code>json.loads</code> for Rust-powered <code>orjson.loads</code> cut FHIR R4 time from <code>441.3 ms</code> to <code>194.1 ms</code> in one line! Custom PyO3 + Rayon earned the next <strong>10.9x</strong> jump down to <code>17.9 ms</code>.</div>

      <h4>How to Verify It</h4>
      <pre><code>cd /Users/karthik/dev/py-rust-lab
.venv/bin/python benchmark.py</code></pre>
    `,
    tip: "Always verify exact output parity across Python and Rust implementations (in our run, HL7 matched (400000, 160000, 27964840.0) and FHIR matched (190000, 80000, 2179760.0) across every single variant).",
    selfCheck: [
      { q: "In our measured FHIR R4 benchmark, how much faster was dropping in orjson.loads alone?", a: "2.3x faster (441.3 ms down to 194.1 ms) with zero custom Rust code." },
      { q: "What peak throughput did PyO3 zero-copy blob + rayon achieve on HL7 v2 and FHIR R4?", a: "16.49M rec/s (16.4x) on HL7 v2 (12.1 ms) and 11.19M rec/s (24.7x) on FHIR R4 (17.9 ms)." },
      { q: "Why is the Rust 128K BufReader file streamer slightly slower than blob + rayon?", a: "It runs single-threaded AND reads from disk, keeping RSS strictly O(1) while avoiding loading the full file into memory." }
    ]
  },
  {
    chapter: 14,
    level: "intermediate",
    title: "14.6 Decision Matrix: When <em>Not</em> to Rewrite in Rust",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Rust is a surgical scalpel, not a default hammer. Every PyO3 crate adds a second compiler, cross-platform wheel CI, and harder stack traces. Walk this 4-step ladder first: <strong>Profile &rarr; Fix Python algorithm/streaming &rarr; Drop-in Rust libs &rarr; Custom PyO3</strong>!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Costs to weigh:</span>
        <span class="term-chip"><strong>Dual toolchain</strong> (<code>cargo</code> + <code>maturin</code>)</span>
        <span class="term-chip">&middot; <strong>Wheel matrix</strong> (Linux/macOS/Win + <code>abi3</code> + <code>3.13t</code>)</span>
        <span class="term-chip">&middot; <strong>Team onboarding</strong> (ownership &amp; lifetimes)</span>
      </div>

      <h4>Decision Flowchart: Should This Hot Path Move to Rust?</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 210" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Decision flowchart starting with cProfile, checking I/O vs CPU bottleneck, checking algorithmic fixes, checking drop-in Rust libraries like orjson/polars/DuckDB, and finally building a custom PyO3 + maturin extension">
          <rect x="8" y="8" width="624" height="194" rx="10" fill="#faf8f4" stroke="#d8d1c2" stroke-width="1.5"/>
          <text x="26" y="34" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#2c4980">DECISION LADDER: DO YOU ACTUALLY NEED CUSTOM PYO3?</text>

          <rect x="26" y="54" width="112" height="48" rx="7" fill="#eef2fb" stroke="#7d97cc" stroke-width="1.4"/>
          <text x="82" y="75" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="10.5" font-weight="700" fill="#1e3563">1. Profile First</text>
          <text x="82" y="90" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#1e3563">cProfile / RSS</text>

          <line x1="138" y1="78" x2="162" y2="78" stroke="#5d584f" stroke-width="1.8"/><polygon points="158,74 166,78 158,82" fill="#5d584f"/>

          <rect x="166" y="54" width="120" height="48" rx="7" fill="#fbf4e9" stroke="#d99a56" stroke-width="1.4"/>
          <text x="226" y="75" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="10.5" font-weight="700" fill="#85450b">2. Fix Python</text>
          <text x="226" y="90" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#85450b">O(1) / slots / set</text>

          <line x1="286" y1="78" x2="310" y2="78" stroke="#5d584f" stroke-width="1.8"/><polygon points="306,74 314,78 306,82" fill="#5d584f"/>

          <rect x="314" y="54" width="136" height="48" rx="7" fill="#fbf4e9" stroke="#d99a56" stroke-width="1.4"/>
          <text x="382" y="75" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="10.5" font-weight="700" fill="#85450b">3. Drop-In Libs</text>
          <text x="382" y="90" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#85450b">orjson / polars</text>

          <line x1="450" y1="78" x2="474" y2="78" stroke="#5d584f" stroke-width="1.8"/><polygon points="470,74 478,78 470,82" fill="#5d584f"/>

          <rect x="478" y="54" width="136" height="48" rx="7" fill="#eaf5ed" stroke="#5fa675" stroke-width="1.6"/>
          <text x="546" y="75" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="10.5" font-weight="700" fill="#185227">4. Custom PyO3</text>
          <text x="546" y="90" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#185227">detach + rayon</text>

          <line x1="82" y1="102" x2="82" y2="128" stroke="#9a5514" stroke-width="1.5"/>
          <rect x="26" y="128" width="112" height="54" rx="6" fill="#f3f1ec" stroke="#c8c1b2"/>
          <text x="82" y="149" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#524d44">I/O-bound?</text>
          <text x="82" y="164" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#524d44">Use asyncio or</text>
          <text x="82" y="175" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#524d44">ThreadPool</text>

          <line x1="226" y1="102" x2="226" y2="128" stroke="#9a5514" stroke-width="1.5"/>
          <rect x="166" y="128" width="120" height="54" rx="6" fill="#f3f1ec" stroke="#c8c1b2"/>
          <text x="226" y="149" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#524d44">Often 5x-50x</text>
          <text x="226" y="164" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#524d44">Zero build</text>
          <text x="226" y="175" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#524d44">complexity!</text>

          <line x1="382" y1="102" x2="382" y2="128" stroke="#9a5514" stroke-width="1.5"/>
          <rect x="314" y="128" width="136" height="54" rx="6" fill="#f3f1ec" stroke="#c8c1b2"/>
          <text x="382" y="149" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#524d44">2x-10x instant</text>
          <text x="382" y="164" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#524d44">DuckDB / Arrow</text>
          <text x="382" y="175" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#524d44">pip install only</text>

          <line x1="546" y1="102" x2="546" y2="128" stroke="#1f6b33" stroke-width="1.5"/>
          <rect x="478" y="128" width="136" height="54" rx="6" fill="#eaf5ed" stroke="#5fa675"/>
          <text x="546" y="149" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#185227">10x-25x+ real</text>
          <text x="546" y="164" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#185227">Custom formats</text>
          <text x="546" y="175" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#185227">(HL7, VCF, BAM)</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Scenario</th><th>Recommended Move</th></tr>
        <tr><td>Slow REST/DB calls</td><td>Stay in Python (<code>asyncio</code> / <code>ThreadPoolExecutor</code>)</td></tr>
        <tr><td>Standard JSON hot path</td><td>Swap <code>json</code> &rarr; <code>orjson</code> (2.3x measured!)</td></tr>
        <tr><td>Tabular joins &amp; aggregations</td><td><code>polars</code> or <code>DuckDB</code> (already Rust/C++!)</td></tr>
        <tr><td>Custom parsers (HL7 v2, VCF, binary logs)</td><td>Custom <code>PyO3</code> + <code>maturin</code> + <code>py.detach()</code> + <code>rayon</code></td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Forgetting Cross-Platform Wheel CI):</strong> If you ship a PyO3 package without prebuilt wheels via <code>maturin</code> / GitHub Actions, users installing via <code>pip</code> must install Rust/Cargo themselves just to compile your dependency.</div>

      <h4>How to Verify It</h4>
      <pre><code># Bootstrap a cross-platform GitHub Actions wheel matrix:
cd /Users/karthik/dev/py-rust-lab
.venv/bin/maturin generate-ci github --help</code></pre>
    `,
    tip: "Next step on CodeShift Lab: head over to the Rust track to master ownership, lifetimes (&'a str zero-copy structs), traits, and Send/Sync behind our clinbridge crate.",
    selfCheck: [
      { q: "What are the 4 rungs of the decision ladder before writing a custom PyO3 extension?", a: "1) Profile first (cProfile/RSS), 2) Fix Python algorithms/streaming/slots, 3) Adopt drop-in Rust-backed libs (orjson/polars/DuckDB), 4) Build custom PyO3." },
      { q: "What happens for end users if a PyO3 package ships without prebuilt wheels?", a: "pip falls back to building from source, requiring every user to have Rust/Cargo installed locally." },
      { q: "Why does custom PyO3 shine on HL7 v2, VCF, or custom binary protocols?", a: "No generic drop-in library covers domain-specific wire formats, so borrowed-slice Rust parsing + rayon delivers 10x-25x gains cleanly." }
    ]
  }
];
