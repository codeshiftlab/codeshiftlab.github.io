window.QUIZ_STAGES[2] = [
  {
    "id": "py_d1_m1",
    "topic": "Day 1: Execution Model & Memory",
    "grade": "Day 1 • Medium",
    "question": "What does this print in CPython?<pre><code>m = [[0] * 3] * 3\nm[0][0] = 99\nprint(m)</code></pre>",
    "options": [
      "<code>[[99, 0, 0], [0, 0, 0], [0, 0, 0]]</code>",
      "<code>[[99, 99, 99], [0, 0, 0], [0, 0, 0]]</code>",
      "<code>[[99, 0, 0], [99, 0, 0], [99, 0, 0]]</code>",
      "<code>TypeError: list multiplication unsupported</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p>Outer list multiplication duplicates <em>three references</em> to the exact same inner list object. Mutating <code>m[0][0]</code> mutates all three rows! Fix: <code>[[0] * 3 for _ in range(3)]</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Multiplying a list of mutable objects creates aliases, not clones.</p>"
  },
  {
    "id": "py_d1_m2",
    "topic": "Day 1: Execution Model & Memory",
    "grade": "Day 1 • Medium",
    "question": "What does this print?<pre><code>def add_item(x, buf=[]):\n    buf.append(x)\n    return buf\nprint(add_item('a'), add_item('b'))</code></pre>",
    "options": [
      "<code>['a', 'a'] ['b', 'b']</code>",
      "<code>['a', 'b'] ['a', 'b']</code>",
      "<code>['a', 'b'] ['b', 'a']</code>",
      "<code>['a'] ['a', 'b']</code>"
    ],
    "answerIndex": 1,
    "explanation": "<p>Both arguments are evaluated <em>before</em> <code>print()</code> runs. <code>add_item('a')</code> returns the shared <code>__defaults__</code> list, then <code>add_item('b')</code> mutates that exact same list to <code>['a', 'b']</code>! So <code>print</code> outputs <code>['a', 'b'] ['a', 'b']</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Mutable default arguments leak state across calls AND can even surprise you inside the same expression.</p>"
  },
  {
    "id": "py_d1_m3",
    "topic": "Day 1: Execution Model & Memory",
    "grade": "Day 1 • Medium",
    "question": "What does this print in CPython?<pre><code>a = int('250')\nb = int('250')\nx = int('1000')\ny = int('1000')\nprint(a is b, x is y, x == y)</code></pre>",
    "options": [
      "<code>True False True</code>",
      "<code>True True True</code>",
      "<code>False False True</code>",
      "<code>True False False</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p>CPython pre-allocates singleton integer objects from <code>-5</code> to <code>256</code>. <code>250</code> hits the cache (<code>True</code>), while <code>1000</code> creates two distinct heap objects (<code>False</code> for <code>is</code>, <code>True</code> for <code>==</code>).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Never compare numbers with <code>is</code>; small-int caching hides bugs until values pass 256.</p>"
  },
  {
    "id": "py_d1_m4",
    "topic": "Day 1: Execution Model & Memory",
    "grade": "Day 1 • Medium",
    "question": "When you run <code>x = [1, 2]; print(sys.getrefcount(x))</code> in CPython, why does it normally print <strong>2</strong> instead of <strong>1</strong>?",
    "options": [
      "Lists reserve an extra sentinel slot for slicing.",
      "CPython doubles every refcount on 64-bit CPUs.",
      "The cyclic GC always holds a permanent ref to lists.",
      "Passing <code>x</code> as an argument adds a temp ref."
    ],
    "answerIndex": 3,
    "explanation": "<p>One reference comes from variable <code>x</code>, and the second temporary reference is created when passing <code>x</code> into <code>sys.getrefcount()</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Subtract 1 mentally whenever inspecting live objects via <code>sys.getrefcount()</code>.</p>"
  },
  {
    "id": "py_d2_m1",
    "topic": "Day 2: Types, Mutability & Memory",
    "grade": "Day 2 • Medium",
    "question": "What does this print?<pre><code>a = [1, 2]; x = a; a += [3]\nb = [1, 2]; y = b; b = b + [3]\nprint(x, y)</code></pre>",
    "options": [
      "<code>[1, 2, 3] [1, 2]</code>",
      "<code>[1, 2, 3] [1, 2, 3]</code>",
      "<code>[1, 2] [1, 2, 3]</code>",
      "<code>[1, 2] [1, 2]</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p><code>a += [3]</code> calls <code>__iadd__</code>, mutating the list in place so alias <code>x</code> sees <code>[1, 2, 3]</code>. <code>b = b + [3]</code> calls <code>__add__</code>, allocating a brand-new list so alias <code>y</code> stays <code>[1, 2]</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> On mutable lists, <code>+=</code> and <code>= +</code> are NOT interchangeable when aliases exist.</p>"
  },
  {
    "id": "py_d2_m2",
    "topic": "Day 2: Types, Mutability & Memory",
    "grade": "Day 2 • Medium",
    "question": "What does this print?<pre><code>import copy\na = [[1], [2]]\ns = copy.copy(a)\ns.append([3])\ns[0].append(9)\nprint(len(a), a[0])</code></pre>",
    "options": [
      "<code>3 [1, 9]</code>",
      "<code>2 [1]</code>",
      "<code>2 [1, 9]</code>",
      "<code>3 [1]</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p>Shallow copy creates a new outer list (so <code>s.append([3])</code> leaves <code>len(a) == 2</code>), while keeping shared pointers to inner lists (so <code>s[0].append(9)</code> mutates <code>a[0]</code>).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use <code>copy.deepcopy()</code> whenever nested mutable objects must stay isolated.</p>"
  },
  {
    "id": "py_d2_m3",
    "topic": "Day 2: Types, Mutability & Memory",
    "grade": "Day 2 • Medium",
    "question": "In what exact order does Python check dunder methods to decide whether an object is truthy or falsy?",
    "options": [
      "<code>__eq__</code> first, then <code>__str__</code>.",
      "<code>__hash__</code> first, then <code>__repr__</code>.",
      "<code>__len__</code> first, then <code>__bool__</code>.",
      "<code>__bool__</code> first, then <code>__len__</code>."
    ],
    "answerIndex": 3,
    "explanation": "<p>Python consults <code>__bool__</code> first; if absent, it falls back to <code>__len__</code> (where <code>0</code> means falsy). If neither exists, instances default to truthy.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Define <code>__bool__</code> explicitly when emptiness is not the right truthiness rule.</p>"
  },
  {
    "id": "py_d2_m4",
    "topic": "Day 2: Types, Mutability & Memory",
    "grade": "Day 2 • Medium",
    "question": "How do you avoid <code>O(N^2)</code> memory reallocations when concatenating 100,000 strings in a loop?",
    "options": [
      "Use <code>res += chunk</code> with a global string variable.",
      "Collect chunks, then call <code>''.join(chunks)</code>.",
      "Convert every chunk to <code>tuple</code> before adding.",
      "Encode chunks to <code>bytes</code> and run <code>b += chunk</code>."
    ],
    "answerIndex": 1,
    "explanation": "<p>Because <code>str</code> is immutable, looping <code>+=</code> repeatedly allocates and copies growing buffers. <code>''.join(chunks)</code> computes total length once and copies in <code>O(N)</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Treat <code>''.join(list)</code> as Python's built-in <code>StringBuilder</code>.</p>"
  },
  {
    "id": "py_d3_m1",
    "topic": "Day 3: Collections & Data Structures",
    "grade": "Day 3 • Medium",
    "question": "What does this print?<pre><code>g = (x * x for x in range(4))\nprint(sum(g), list(g))</code></pre>",
    "options": [
      "<code>14 [0, 1, 4, 9]</code>",
      "<code>14 []</code>",
      "<code>0 [0, 1, 4, 9]</code>",
      "<code>StopIteration</code>"
    ],
    "answerIndex": 1,
    "explanation": "<p><code>sum(g)</code> consumes every item from the lazy generator (<code>0+1+4+9 = 14</code>). Calling <code>list(g)</code> afterward yields <code>[]</code> because generators are single-pass!</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Convert to a <code>list</code> only when you need multiple passes or random indexing.</p>"
  },
  {
    "id": "py_d3_m2",
    "topic": "Day 3: Collections & Data Structures",
    "grade": "Day 3 • Medium",
    "question": "What happens when you delete a key inside <code>for k, v in data.items(): del data[k]</code>?",
    "options": [
      "Silently skips the next key in insertion order.",
      "Converts <code>data</code> into a read-only <code>tuple</code>.",
      "Queues the deletion until the loop completes.",
      "Raises <code>RuntimeError</code> (dict changed size)."
    ],
    "answerIndex": 3,
    "explanation": "<p>Mutating dict size during iteration raises <code>RuntimeError: dictionary changed size during iteration</code>. Iterate over <code>list(data.keys())</code> or build a new dict comprehension instead.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Snapshot keys with <code>list(d)</code> before mutating a dict in a loop.</p>"
  },
  {
    "id": "py_d3_m3",
    "topic": "Day 3: Collections & Data Structures",
    "grade": "Day 3 • Medium",
    "question": "In Python 3.6+ compact dictionaries (PEP 468), what are the two internal arrays inside a <code>dict</code>?",
    "options": [
      "Sparse integer <code>indices</code> + dense <code>entries</code>.",
      "Linked-list buckets + sorted key array.",
      "Two parallel hash-sorted binary heaps.",
      "Global intern table + stack offset map."
    ],
    "answerIndex": 0,
    "explanation": "<p>A tiny sparse <code>indices</code> array maps hash slots to positions inside a densely packed, insertion-ordered <code>entries</code> array, cutting RAM by 30–40%.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Insertion order is a free side effect of PEP 468's dense array layout.</p>"
  },
  {
    "id": "py_d3_m4",
    "topic": "Day 3: Collections & Data Structures",
    "grade": "Day 3 • Medium",
    "question": "In <code>heapq</code>'s list-backed binary min-heap, where are the left and right children of index <code>i</code>?",
    "options": [
      "<code>i + 1</code> and <code>i + 2</code>",
      "<code>i // 2</code> and <code>i * 2</code>",
      "<code>2*i + 1</code> and <code>2*i + 2</code>",
      "<code>i - 1</code> and <code>i + 1</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p>Because <code>heapq</code> uses 0-based indexing, children live at <code>2*i + 1</code> and <code>2*i + 2</code>, and the parent lives at <code>(i - 1) // 2</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> <code>heap[0]</code> is always the smallest item in <code>O(1)</code>.</p>"
  },
  {
    "id": "py_d4_m1",
    "topic": "Day 4: Control Flow & Scopes",
    "grade": "Day 4 • Medium",
    "question": "What does this print?<pre><code>cbs = [lambda: i for i in range(3)]\nprint([f() for f in cbs])</code></pre>",
    "options": [
      "<code>[0, 1, 2]</code>",
      "<code>[0, 0, 0]</code>",
      "<code>[2, 2, 2]</code>",
      "<code>NameError</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p>Closures are <em>late-bound</em>: all three lambdas share the same cell for <code>i</code>, which holds <code>2</code> after the loop finishes. Fix with <code>lambda val=i: val</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Freeze loop variables in callbacks using default args or <code>functools.partial</code>.</p>"
  },
  {
    "id": "py_d4_m2",
    "topic": "Day 4: Control Flow & Scopes",
    "grade": "Day 4 • Medium",
    "question": "What does this print?<pre><code>for i in range(5):\n    if i == 2:\n        i = 99\n    print(i, end=' ')</code></pre>",
    "options": [
      "<code>0 1 99 3 4</code>",
      "<code>0 1 99</code>",
      "<code>0 1 99 100 101</code>",
      "<code>0 1 2 3 4</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p>Reassigning <code>i</code> inside a Python <code>for</code> loop never alters the iterator: the next step simply fetches <code>3</code> from <code>range(5)</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use a <code>while</code> loop whenever you truly need manual index jumps.</p>"
  },
  {
    "id": "py_d4_m3",
    "topic": "Day 4: Control Flow & Scopes",
    "grade": "Day 4 • Medium",
    "question": "Why does <code>counter = 0; def f(): counter += 1; f()</code> raise <code>UnboundLocalError</code>?",
    "options": [
      "Integers cannot be incremented inside functions.",
      "Assignment marks <code>counter</code> local at compile time.",
      "Module globals are strictly read-only in Python.",
      "<code>+=</code> requires importing <code>operator.iadd</code> first."
    ],
    "answerIndex": 1,
    "explanation": "<p>CPython scans the entire function body at compile time; seeing an assignment to <code>counter</code> marks it local everywhere inside <code>f</code>, so reading it first hits <code>NULL</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Declare <code>global</code> or <code>nonlocal</code> only when rebinding an outer name.</p>"
  },
  {
    "id": "py_d4_m4",
    "topic": "Day 4: Control Flow & Scopes",
    "grade": "Day 4 • Medium",
    "question": "What does <code>[y for x in [10, 20, 30] if (y := x * 2) &gt; 30]</code> return?",
    "options": [
      "<code>[20, 30]</code>",
      "<code>[20, 40, 60]</code>",
      "<code>[True, True]</code>",
      "<code>[40, 60]</code>"
    ],
    "answerIndex": 3,
    "explanation": "<p>The walrus operator (<code>:=</code>) computes <code>x * 2</code> once, binds it to <code>y</code>, checks <code>y &gt; 30</code>, and emits <code>y</code> (yielding <code>[40, 60]</code>).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Use <code>:=</code> to avoid duplicate expensive calls inside filters and loops.</p>"
  },
  {
    "id": "py_d5_m1",
    "topic": "Day 5: Functions, Closures & Decorators",
    "grade": "Day 5 • Medium",
    "question": "What does this print?<pre><code>def d(tag):\n    def dec(fn):\n        def w(): print(tag, end=' '); fn()\n        return w\n    return dec\n@d('1')\n@d('2')\ndef hi(): print('hi')\nhi()</code></pre>",
    "options": [
      "<code>2 1 hi</code>",
      "<code>1 2 hi</code>",
      "<code>hi 2 1</code>",
      "<code>hi 1 2</code>"
    ],
    "answerIndex": 1,
    "explanation": "<p>Decorators wrap <strong>bottom-up</strong>: <code>hi = d('1')(d('2')(hi))</code>. Calling <code>hi()</code> executes the outer wrapper (<code>1</code>) first, then <code>2</code>, then <code>hi</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Wrap bottom-up at definition; execute top-down at call time.</p>"
  },
  {
    "id": "py_d5_m2",
    "topic": "Day 5: Functions, Closures & Decorators",
    "grade": "Day 5 • Medium",
    "question": "How does <code>def mk(k): return lambda x: x * k</code> keep <code>k</code> alive after <code>mk(3)</code> returns?",
    "options": [
      "Copies <code>k</code> into module-level <code>globals()</code>.",
      "Leaves <code>mk</code>'s stack frame pinned forever.",
      "Freezes <code>k</code> inside the lambda's <code>__doc__</code>.",
      "Wraps <code>k</code> in a heap <code>PyCellObject</code>."
    ],
    "answerIndex": 3,
    "explanation": "<p>CPython detects that the inner lambda references <code>k</code> and stores <code>k</code> inside a heap-allocated <code>PyCellObject</code> referenced by <code>__closure__</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Inspect live captured values anytime with <code>fn.__closure__[0].cell_contents</code>.</p>"
  },
  {
    "id": "py_d5_m3",
    "topic": "Day 5: Functions, Closures & Decorators",
    "grade": "Day 5 • Medium",
    "question": "What happens when you call an <code>@functools.lru_cache</code> function passing a Python <code>list</code> argument?",
    "options": [
      "Converts the list to a tuple automatically.",
      "Skips caching silently and runs uncached.",
      "Raises <code>TypeError: unhashable type</code>.",
      "Copies the list into <code>instance.__dict__</code>."
    ],
    "answerIndex": 2,
    "explanation": "<p><code>lru_cache</code> stores results in a dictionary keyed by arguments, so every argument must be hashable. Pass a <code>tuple</code> instead of a <code>list</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Convert list/dict args to immutable tuples or frozensets before caching.</p>"
  },
  {
    "id": "py_d5_m4",
    "topic": "Day 5: Functions, Closures & Decorators",
    "grade": "Day 5 • Medium",
    "question": "How does <code>functools.partial</code> improve upon <code>lambda</code> when pre-filling function arguments?",
    "options": [
      "Preserves identity &amp; exposes <code>.func/.args</code>.",
      "Compiles arguments directly into C structs.",
      "Allows caching mutable lists inside <code>lru_cache</code>.",
      "Skips creating a heap object on Python 3.11+."
    ],
    "answerIndex": 0,
    "explanation": "<p><code>partial</code> keeps rich introspection (<code>.func</code>, <code>.args</code>, <code>.keywords</code>) and avoids cryptic <code>&lt;lambda&gt;</code> names in logs and tracebacks.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Prefer <code>partial</code> for callbacks, dispatch tables, and reusable factories.</p>"
  },
  {
    "id": "py_d6_m1",
    "topic": "Day 6: Iterators & Generators",
    "grade": "Day 6 • Medium",
    "question": "What does <code>list(itertools.takewhile(lambda x: x &lt; 90, [12, 18, 95, 11]))</code> return?",
    "options": [
      "<code>[12, 18]</code>",
      "<code>[12, 18, 11]</code>",
      "<code>[95, 11]</code>",
      "<code>[12]</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p><code>takewhile</code> stops permanently at the <em>first</em> failing element (<code>95</code>), returning <code>[12, 18]</code>. <code>filter()</code> would scan the rest and include <code>11</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Pair <code>takewhile</code> / <code>dropwhile</code> for prefix/suffix stream slicing.</p>"
  },
  {
    "id": "py_d6_m2",
    "topic": "Day 6: Iterators & Generators",
    "grade": "Day 6 • Medium",
    "question": "What happens if you call <code>gen.send(10)</code> on a brand-new generator <em>before</em> priming it with <code>next(gen)</code>?",
    "options": [
      "Passes <code>10</code> silently into the first line.",
      "Returns <code>None</code> and exits the generator.",
      "Raises <code>TypeError</code> (must prime first).",
      "Buffers <code>10</code> until the second <code>yield</code>."
    ],
    "answerIndex": 2,
    "explanation": "<p>A fresh generator has not paused at any <code>yield</code> yet, so sending a non-<code>None</code> value raises <code>TypeError</code>. Call <code>next(gen)</code> or <code>gen.send(None)</code> first.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Always prime coroutine-style generators once before calling <code>send()</code>.</p>"
  },
  {
    "id": "py_d6_m3",
    "topic": "Day 6: Iterators & Generators",
    "grade": "Day 6 • Medium",
    "question": "What does <code>list(itertools.compress(['A', 'B', 'C', 'D'], [True, False, True, False]))</code> return?",
    "options": [
      "<code>['B', 'D']</code>",
      "<code>['A', 'C']</code>",
      "<code>[True, False, True, False]</code>",
      "<code>[('A', True), ('C', True)]</code>"
    ],
    "answerIndex": 1,
    "explanation": "<p><code>itertools.compress</code> lazily filters items using a parallel boolean selector mask, returning <code>['A', 'C']</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Clean C-speed mask filtering without pulling in NumPy.</p>"
  },
  {
    "id": "py_d6_m4",
    "topic": "Day 6: Iterators & Generators",
    "grade": "Day 6 • Medium",
    "question": "What does <code>list(itertools.accumulate([1, 3, 5, 7]))</code> return?",
    "options": [
      "<code>[16]</code>",
      "<code>[1, 3, 5, 7]</code>",
      "<code>[0, 1, 4, 9]</code>",
      "<code>[1, 4, 9, 16]</code>"
    ],
    "answerIndex": 3,
    "explanation": "<p><code>accumulate</code> yields running prefix totals lazily (or any binary function like <code>max</code> passed as its second argument).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Handy for cumulative metrics, running maxima, and prefix sums.</p>"
  },
  {
    "id": "py_d7_m1",
    "topic": "Day 7: OOP, Dunders & Protocols",
    "grade": "Day 7 • Medium",
    "question": "What happens when a class overrides <code>__eq__</code> without defining <code>__hash__</code>?",
    "options": [
      "Inherits <code>object.__hash__</code>.",
      "Sets <code>__hash__ = None</code>.",
      "Hashes <code>self.__dict__</code> keys.",
      "Raises <code>SyntaxError</code> on load."
    ],
    "answerIndex": 1,
    "explanation": "<p>CPython automatically marks the class unhashable (<code>__hash__ = None</code>) so objects with custom equality cannot violate the hash contract inside sets or dicts.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Define <code>__hash__</code> alongside <code>__eq__</code> only for immutable value objects.</p>"
  },
  {
    "id": "py_d7_m2",
    "topic": "Day 7: OOP, Dunders & Protocols",
    "grade": "Day 7 • Medium",
    "question": "What key name does Python mangle <code>self.__secret</code> to inside <code>class Vault</code>?",
    "options": [
      "<code>__Vault_secret</code>",
      "<code>_secret_Vault</code>",
      "<code>__vault__secret</code>",
      "<code>_Vault__secret</code>"
    ],
    "answerIndex": 3,
    "explanation": "<p>Double leading underscores trigger name mangling: <code>_ClassName__attr</code>, stored physically as <code>_Vault__secret</code> inside <code>__dict__</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Name mangling avoids subclass collisions; it is not compiler-enforced security.</p>"
  },
  {
    "id": "py_d7_m3",
    "topic": "Day 7: OOP, Dunders & Protocols",
    "grade": "Day 7 • Medium",
    "question": "When a comparison dunder like <code>__lt__</code> receives an unsupported type, what should it return?",
    "options": [
      "<code>NotImplemented</code> sentinel.",
      "<code>False</code> immediately.",
      "Raise <code>TypeError</code> directly.",
      "Raise <code>ValueError</code> directly."
    ],
    "answerIndex": 0,
    "explanation": "<p>Returning <code>NotImplemented</code> lets Python try the reflected operator on the right operand before raising <code>TypeError</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Never raise <code>TypeError</code> inside rich comparison dunders yourself.</p>"
  },
  {
    "id": "py_d7_m4",
    "topic": "Day 7: OOP, Dunders & Protocols",
    "grade": "Day 7 • Medium",
    "question": "Which class attribute replaces per-instance <code>__dict__</code> with a fixed compact layout?",
    "options": [
      "<code>__fields__</code>",
      "<code>__layout__</code>",
      "<code>__slots__</code>",
      "<code>__struct__</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p>Declaring <code>__slots__</code> eliminates the per-instance hash table, cutting memory per object dramatically and blocking undeclared attribute typos.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Combine with <code>@dataclass(slots=True)</code> on Python 3.10+ for large object collections.</p>"
  },
  {
    "id": "py_d8_m1",
    "topic": "Day 8: Dataclasses & Protocols",
    "grade": "Day 8 • Medium",
    "question": "How do you safely give every dataclass instance its own fresh empty <code>list</code>?",
    "options": [
      "<code>field(default=[], copy=True)</code>",
      "<code>field(mutable_default=list)</code>",
      "<code>field(default_factory=list)</code>",
      "<code>field(init=False, value=[])</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p><code>default_factory=list</code> invokes <code>list()</code> freshly on every instance construction, guaranteeing complete isolation between instances.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Works with any zero-arg callable (<code>dict</code>, <code>set</code>, or custom helper).</p>"
  },
  {
    "id": "py_d8_m2",
    "topic": "Day 8: Dataclasses & Protocols",
    "grade": "Day 8 • Medium",
    "question": "Which <code>field()</code> flag hides a sensitive token from <code>repr(obj)</code> while keeping it on the instance?",
    "options": [
      "<code>repr=False</code>",
      "<code>compare=False</code>",
      "<code>init=False</code>",
      "<code>hash=False</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p><code>field(repr=False)</code> omits the field from the generated <code>__repr__</code> string so secrets never accidentally leak into logs or tracebacks.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Pair with <code>compare=False</code> for noisy timestamps or cache metadata.</p>"
  },
  {
    "id": "py_d8_m3",
    "topic": "Day 8: Dataclasses & Protocols",
    "grade": "Day 8 • Medium",
    "question": "Which option on <code>@dataclass</code> (Python 3.10+) replaces per-instance <code>__dict__</code> with fixed pointer slots?",
    "options": [
      "<code>compact=True</code>",
      "<code>frozen=True</code>",
      "<code>kw_only=True</code>",
      "<code>slots=True</code>"
    ],
    "answerIndex": 3,
    "explanation": "<p><code>@dataclass(slots=True)</code> generates a slotted class layout, slashing memory overhead by ~65–68% and rejecting undeclared attribute typos.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Always turn on <code>slots=True</code> for high-volume data records on 3.10+.</p>"
  },
  {
    "id": "py_d8_m4",
    "topic": "Day 8: Dataclasses & Protocols",
    "grade": "Day 8 • Medium",
    "question": "Which hook lets a dataclass validate inputs or compute derived fields right after <code>__init__</code> runs?",
    "options": [
      "<code>__after_init__</code>",
      "<code>__post_init__</code>",
      "<code>__validate__</code>",
      "<code>__finalize__</code>"
    ],
    "answerIndex": 1,
    "explanation": "<p>The generated <code>__init__</code> automatically calls <code>self.__post_init__()</code> at the end, ideal for invariant checks and <code>field(init=False)</code> fields.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Validation inside <code>__post_init__</code> also runs on <code>dataclasses.replace()</code>.</p>"
  },
  {
    "id": "py_d9_m1",
    "topic": "Day 9: Type Hints & Exceptions",
    "grade": "Day 9 • Medium",
    "question": "How does <code>object</code> differ from <code>Any</code> in static type checkers like Mypy?",
    "options": [
      "<code>object</code> skips all checks.",
      "<code>object</code> requires narrowing.",
      "<code>Any</code> blocks method calls.",
      "<code>Any</code> enforces runtime types."
    ],
    "answerIndex": 1,
    "explanation": "<p><code>Any</code> disables type checking completely (letting invalid calls slip through), while <code>object</code> forces you to narrow with <code>isinstance()</code> first.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Prefer <code>object</code> whenever accepting unknown inputs.</p>"
  },
  {
    "id": "py_d9_m2",
    "topic": "Day 9: Type Hints & Exceptions",
    "grade": "Day 9 • Medium",
    "question": "Which <code>typing</code> construct adds static schema checking to plain JSON-style dicts without creating a class?",
    "options": [
      "<code>Literal</code>",
      "<code>NewType</code>",
      "<code>TypeVar</code>",
      "<code>TypedDict</code>"
    ],
    "answerIndex": 3,
    "explanation": "<p><code>TypedDict</code> validates key names and value types statically in Mypy while keeping the object a plain Python dictionary at runtime.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Great for describing parsed API JSON before transforming into dataclasses.</p>"
  },
  {
    "id": "py_d9_m3",
    "topic": "Day 9: Type Hints & Exceptions",
    "grade": "Day 9 • Medium",
    "question": "When wrapping a low-level error with <code>raise IngestionError('bad') from err</code>, which attribute preserves <code>err</code>?",
    "options": [
      "<code>__cause__</code>",
      "<code>__origin__</code>",
      "<code>__parent__</code>",
      "<code>__source__</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p>PEP 3134 explicit chaining attaches <code>err</code> directly to <code>__cause__</code>, keeping the full root-cause traceback visible in logs.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Always preserve root causes when translating across layers.</p>"
  },
  {
    "id": "py_d9_m4",
    "topic": "Day 9: Type Hints & Exceptions",
    "grade": "Day 9 • Medium",
    "question": "Which hint restricts a parameter strictly to the exact strings <code>'DEBUG'</code>, <code>'RELEASE'</code>, or <code>'PROFILE'</code>?",
    "options": [
      "<code>Enum['DEBUG', 'RELEASE']</code>",
      "<code>Final['DEBUG', 'RELEASE']</code>",
      "<code>Literal['DEBUG', 'RELEASE']</code>",
      "<code>NewType('Mode', 'DEBUG')</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p><code>Literal[...]</code> constrains a parameter to exact constant values, catching typos like <code>'RELASE'</code> during static checks.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Lightweight alternative to <code>Enum</code> for simple string flags.</p>"
  },
  {
    "id": "py_d10_m1",
    "topic": "Day 10: File I/O & Parsing",
    "grade": "Day 10 • Medium",
    "question": "What happens if a context manager's <code>__exit__()</code> returns <code>True</code> after an exception?",
    "options": [
      "Re-raises original error.",
      "Turns into <code>RuntimeError</code>.",
      "Suppresses that exception.",
      "Skips cleanup on exit."
    ],
    "answerIndex": 2,
    "explanation": "<p>A truthy return from <code>__exit__</code> tells Python the exception was handled and should not propagate outside the <code>with</code> block.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Return <code>False</code> or <code>None</code> unless suppression is explicit.</p>"
  },
  {
    "id": "py_d10_m2",
    "topic": "Day 10: File I/O & Parsing",
    "grade": "Day 10 • Medium",
    "question": "Which <code>contextlib</code> helper safely opens and closes a dynamic, runtime-determined list of files?",
    "options": [
      "<code>ExitStack</code>",
      "<code>FilePool</code>",
      "<code>ClosingSet</code>",
      "<code>MultiWith</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p><code>ExitStack</code> registers context managers dynamically via <code>stack.enter_context()</code> and unwinds them cleanly in reverse order on exit or error.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Essential when fan-out file counts are only known at runtime.</p>"
  },
  {
    "id": "py_d10_m3",
    "topic": "Day 10: File I/O & Parsing",
    "grade": "Day 10 • Medium",
    "question": "What does <code>Path('/data/runs/sample.vcf').stem</code> evaluate to?",
    "options": [
      "<code>'/data/runs'</code>",
      "<code>'sample.vcf'</code>",
      "<code>'.vcf'</code>",
      "<code>'sample'</code>"
    ],
    "answerIndex": 3,
    "explanation": "<p><code>.stem</code> strips the final suffix, while <code>.name</code> keeps <code>'sample.vcf'</code>, <code>.suffix</code> returns <code>'.vcf'</code>, and <code>.parent</code> returns <code>Path('/data/runs')</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Note double extensions like <code>.vcf.gz</code> only strip <code>.gz</code> on <code>.stem</code>.</p>"
  },
  {
    "id": "py_d10_m4",
    "topic": "Day 10: File I/O & Parsing",
    "grade": "Day 10 • Medium",
    "question": "Why is <code>for line in f:</code> preferred over <code>f.readlines()</code> on a 50 GB log file?",
    "options": [
      "Disables UTF-8 decoding.",
      "Streams in <code>O(1)</code> memory.",
      "Runs on multiple CPUs.",
      "Sorts lines automatically."
    ],
    "answerIndex": 1,
    "explanation": "<p><code>f.readlines()</code> materializes every line into one giant Python list (OOM kill), whereas iterating the file object directly uses a fixed 8 KiB buffer.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Never call <code>readlines()</code> on files of unbounded size.</p>"
  },
  {
    "id": "py_d11_m1",
    "topic": "Day 11: Concurrency, GIL & Asyncio",
    "grade": "Day 11 • Medium",
    "question": "Which two operations cause CPython to release the GIL automatically so other threads can run?",
    "options": [
      "List sorts &amp; dict reads",
      "Loops &amp; math recursion",
      "Class loads &amp; imports",
      "Blocking I/O &amp; C libs"
    ],
    "answerIndex": 3,
    "explanation": "<p>Blocking OS I/O (sockets, files, sleep) and C extensions like NumPy, SciPy, and <code>zlib</code> drop the GIL explicitly while working outside Python bytecode.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Heavy NumPy threads can run genuinely multi-core with zero pickling.</p>"
  },
  {
    "id": "py_d11_m2",
    "topic": "Day 11: Concurrency, GIL & Asyncio",
    "grade": "Day 11 • Medium",
    "question": "Why does <code>threading</code> still need a <code>threading.Lock</code> around <code>self.value += 1</code> even with the GIL enabled?",
    "options": [
      "Locks disable the GIL.",
      "GIL switches mid-update.",
      "Ints are mutable in C.",
      "Locks skip refcounting."
    ],
    "answerIndex": 1,
    "explanation": "<p><code>self.value += 1</code> runs as multiple bytecodes (load, add, store). A thread switch between them causes a lost update unless protected by a lock.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Never confuse the GIL with application-level thread safety.</p>"
  },
  {
    "id": "py_d11_m3",
    "topic": "Day 11: Concurrency, GIL & Asyncio",
    "grade": "Day 11 • Medium",
    "question": "Which <code>asyncio</code> primitive limits a coroutine pool to at most <code>3</code> simultaneous requests?",
    "options": [
      "<code>asyncio.Semaphore(3)</code>",
      "<code>asyncio.Lock(3)</code>",
      "<code>asyncio.Event(3)</code>",
      "<code>asyncio.Barrier(3)</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p><code>asyncio.Semaphore(3)</code> lets up to three coroutines enter <code>async with sem:</code> simultaneously, cleanly rate-limiting outbound API calls.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Combine with <code>asyncio.Queue</code> for bounded producer-consumer pipelines.</p>"
  },
  {
    "id": "py_d11_m4",
    "topic": "Day 11: Concurrency, GIL & Asyncio",
    "grade": "Day 11 • Medium",
    "question": "How does <code>multiprocessing</code> transfer arguments and return values between isolated worker processes by default?",
    "options": [
      "Shared heap pointers",
      "Memory-mapped dicts",
      "<code>pickle</code> over pipes",
      "JSON over HTTP port"
    ],
    "answerIndex": 2,
    "explanation": "<p>Processes do not share heaps, so Python serializes inputs and outputs using <code>pickle</code> across IPC pipes, which is expensive for huge datasets.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Pass file paths or <code>shared_memory</code> names for gigabyte arrays.</p>"
  },
  {
    "id": "py_d12_m1",
    "topic": "Day 12: Testing, Profiling & Packaging",
    "grade": "Day 12 • Medium",
    "question": "In a <code>yield</code>-based <code>@pytest.fixture</code>, when does code placed <strong>after</strong> the <code>yield</code> run?",
    "options": [
      "Before the test starts",
      "Only when tests pass",
      "After the test finishes",
      "Never (comment only)"
    ],
    "answerIndex": 2,
    "explanation": "<p>Everything before <code>yield</code> is setup; everything after runs during teardown once the test completes (even if the test failed).</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Wrap setup/teardown cleanly to prevent leaked temp files or sockets.</p>"
  },
  {
    "id": "py_d12_m2",
    "topic": "Day 12: Testing, Profiling & Packaging",
    "grade": "Day 12 • Medium",
    "question": "Which <code>pytest</code> decorator executes one test function across an input/output matrix as independent cases?",
    "options": [
      "<code>@pytest.mark.parametrize</code>",
      "<code>@pytest.mark.repeat_all</code>",
      "<code>@pytest.fixture_matrix</code>",
      "<code>@pytest.mark.test_cases</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p><code>@pytest.mark.parametrize('x,exp', [...])</code> runs each tuple as its own test item so one failing edge case never hides the rest.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Ideal for boundary conditions and format normalizers.</p>"
  },
  {
    "id": "py_d12_m3",
    "topic": "Day 12: Testing, Profiling & Packaging",
    "grade": "Day 12 • Medium",
    "question": "Which <code>cProfile</code> column measures time spent strictly inside the function itself (excluding sub-calls)?",
    "options": [
      "<code>ncalls</code>",
      "<code>cumtime</code>",
      "<code>selfpct</code>",
      "<code>tottime</code>"
    ],
    "answerIndex": 3,
    "explanation": "<p><code>tottime</code> excludes time spent in callees (pinpointing hot loops), while <code>cumtime</code> sums the function plus all sub-functions it called.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Inspect both columns when diagnosing slow pipelines.</p>"
  },
  {
    "id": "py_d12_m4",
    "topic": "Day 12: Testing, Profiling & Packaging",
    "grade": "Day 12 • Medium",
    "question": "Which built-in <code>pytest</code> fixture overrides env vars or attributes and automatically restores them after each test?",
    "options": [
      "<code>tmp_path_factory</code>",
      "<code>monkeypatch</code>",
      "<code>capsysbinary</code>",
      "<code>doctest_namespace</code>"
    ],
    "answerIndex": 1,
    "explanation": "<p><code>monkeypatch.setenv()</code> and <code>monkeypatch.setattr()</code> isolate global state mutations and revert them automatically on teardown.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Eliminates flaky order-dependent test failures.</p>"
  },
  {
    "id": "py_d13_m1",
    "topic": "Day 13: Production Pipelines",
    "grade": "Day 13 • Medium",
    "question": "Why does <code>memoryview(buf)[0:10_000_000]</code> avoid copying 10 MB of heap data?",
    "options": [
      "Compresses slice with zlib",
      "Moves bytes to disk cache",
      "Reuses small-int pool ptr",
      "Creates zero-copy view ptr"
    ],
    "answerIndex": 3,
    "explanation": "<p>Using CPython's Buffer Protocol, slicing a <code>memoryview</code> returns a tiny metadata struct pointing directly into the existing buffer with zero bytes copied.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Huge win for binary packet and alignment-block parsers.</p>"
  },
  {
    "id": "py_d13_m2",
    "topic": "Day 13: Production Pipelines",
    "grade": "Day 13 • Medium",
    "question": "Below what allocation size does CPython use its <code>pymalloc</code> small-object allocator instead of system <code>malloc</code>?",
    "options": [
      "<code>64</code> bytes",
      "<code>512</code> bytes",
      "<code>4</code> KiB",
      "<code>256</code> KiB"
    ],
    "answerIndex": 1,
    "explanation": "<p>Allocations <code>&le; 512</code> bytes go to <code>pymalloc</code> (arenas/pools/blocks); larger allocations go straight to system <code>malloc</code> / <code>mmap</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Understanding this explains why Python RSS often stays high after bursts.</p>"
  },
  {
    "id": "py_d13_m3",
    "topic": "Day 13: Production Pipelines",
    "grade": "Day 13 • Medium",
    "question": "What <code>buffering=...</code> size is recommended on high-throughput network storage (NFS/Lustre/GPFS) to cut syscalls?",
    "options": [
      "<code>64–128 KiB</code>",
      "<code>64–128 bytes</code>",
      "<code>1–2 bytes</code>",
      "<code>100–200 MiB</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p>Matching underlying filesystem block sizes (64 KiB or 128 KiB) sharply reduces user/kernel syscall frequency compared to the 8 KiB default.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Pass <code>buffering=64 * 1024</code> on heavy sequential writes.</p>"
  },
  {
    "id": "py_d13_m4",
    "topic": "Day 13: Production Pipelines",
    "grade": "Day 13 • Medium",
    "question": "Which in-memory stream classes let <code>pytest</code> test streaming parsers without creating 50 GB fixtures?",
    "options": [
      "<code>os.Pipe</code> / <code>mmap.Buffer</code>",
      "<code>sys.argv</code> / <code>gc.Stream</code>",
      "<code>io.StringIO</code> / <code>io.BytesIO</code>",
      "<code>pathlib.MemPath</code> / <code>csv.IO</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p><code>io.StringIO</code> (text) and <code>io.BytesIO</code> (binary) implement full file-like interfaces in RAM for fast, deterministic unit tests.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Pair with small <code>tmp_path</code> <code>.gz</code> files to cover decompression paths.</p>"
  },
  {
    "id": "py_d14_m1",
    "topic": "Day 14: Python to Rust (PyO3)",
    "grade": "Day 14 • Medium",
    "question": "In PyO3 0.26+ / 0.30+, which method replaces <code>py.allow_threads()</code> to release the GIL safely?",
    "options": [
      "<code>py.unlock_gil()</code>",
      "<code>py.no_gil()</code>",
      "<code>py.detach()</code>",
      "<code>py.spawn_free()</code>"
    ],
    "answerIndex": 2,
    "explanation": "<p>PyO3 0.26+ refactored <code>allow_threads</code> to <code>py.detach(|| ...)</code>, working uniformly across standard GIL builds and free-threaded Python GC barriers.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Always check your PyO3 version when reading older tutorials.</p>"
  },
  {
    "id": "py_d14_m2",
    "topic": "Day 14: Python to Rust (PyO3)",
    "grade": "Day 14 • Medium",
    "question": "What happens if you run <code>maturin develop</code> <em>without</em> <code>--release</code> before benchmarking?",
    "options": [
      "Benchmarks debug Rust build.",
      "Fails to import in Python.",
      "Skips compiling Rust code.",
      "Disables Python typing."
    ],
    "answerIndex": 0,
    "explanation": "<p>Without <code>--release</code>, Cargo compiles an unoptimized debug binary (often 10x–30x slower) with full overflow checks and no inlining.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Never publish performance numbers from debug builds.</p>"
  },
  {
    "id": "py_d14_m3",
    "topic": "Day 14: Python to Rust (PyO3)",
    "grade": "Day 14 • Medium",
    "question": "In our Apple Silicon micro-benchmark (1M calls), how much extra overhead did calling PyO3 <code>noop_int(i)</code> add over Python?",
    "options": [
      "~<code>+12,300 ns</code>/call",
      "~<code>+1,230 ns</code>/call",
      "~<code>+123 ns</code>/call",
      "~<code>+12.3 ns</code>/call"
    ],
    "answerIndex": 3,
    "explanation": "<p>Measured directly: Python took <code>37.5 ns/call</code> vs. PyO3 <code>49.8 ns/call</code> (<code>+12.3 ns</code> delta). Collection copying, not scalar calls, causes real FFI overhead.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Profile boundary data conversion first.</p>"
  },
  {
    "id": "py_d14_m4",
    "topic": "Day 14: Python to Rust (PyO3)",
    "grade": "Day 14 • Medium",
    "question": "In HL7 v2 <code>ORU^R01</code> messages, which character separates standard segments like <code>MSH</code>, <code>PID</code>, and <code>OBX</code>?",
    "options": [
      "Tab character (<code>\\t</code>)",
      "Carriage return (<code>\\r</code>)",
      "Pipe delimiter (<code>|</code>)",
      "Semicolon break (<code>;</code>)"
    ],
    "answerIndex": 1,
    "explanation": "<p>Standard HL7 v2 terminates segments with <code>\\r</code> (0x0D) and separates fields inside each segment with <code>|</code>.</p><p class='exp-tip'><strong>Systems Takeaway:</strong> Split segments on <code>['\\r', '\\n']</code> to handle normalized test files too.</p>"
  }
];
