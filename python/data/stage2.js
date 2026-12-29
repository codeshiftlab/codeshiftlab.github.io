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
  }
];
