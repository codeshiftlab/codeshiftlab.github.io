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
  }
];
