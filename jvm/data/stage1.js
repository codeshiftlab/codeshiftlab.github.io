window.QUIZ_STAGES[1] = [
  {
    "id": "jvm_m1_e1",
    "topic": "Ch. 1: JFR, JMC & G1GC vs. ZGC",
    "grade": "Mod. 1 • Easy",
    "question": "Which JFR preset is safest to leave running continuously in production?",
    "options": [
      "settings=profile (maximum detail, higher CPU overhead)",
      "settings=default (~1% CPU overhead, built into OpenJDK)",
      "settings=trace (records every bytecode instruction run)",
      "settings=heapdump (dumps full heap memory every second)"
    ],
    "answerIndex": 1,
    "explanation": "<p><code>settings=default</code> is engineered for low ~1% CPU overhead in production. Use <code>settings=profile</code> only for short incident captures or local load tests.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always-on profiling uses <code>default</code>; deep local debugging uses <code>profile</code>.</p>"
  },
  {
    "id": "jvm_m1_e2",
    "topic": "Ch. 1: JFR, JMC & G1GC vs. ZGC",
    "grade": "Mod. 1 • Easy",
    "question": "What does a duration of <code>PT0.004S</code> mean in <code>jfr print</code> output?",
    "options": [
      "4 ms (0.004 s in ISO-8601)",
      "40 milliseconds (4% of one full CPU second)",
      "4 seconds (400 milliseconds rounded up)",
      "0.04 milliseconds (40 microseconds total)"
    ],
    "answerIndex": 0,
    "explanation": "<p><code>jfr print</code> uses ISO-8601 durations: <code>PT</code> marks time, and <code>0.004S</code> is 0.004 seconds, or <strong>4 ms</strong>.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Multiply <code>S</code> values by 1,000 in your head to read milliseconds quickly.</p>"
  },
  {
    "id": "jvm_m1_e3",
    "topic": "Ch. 1: JFR, JMC & G1GC vs. ZGC",
    "grade": "Mod. 1 • Easy",
    "question": "Which command captures a 20-second profile recording from a running Java PID?",
    "options": [
      "jps -l --start-jfr duration=20s --out=run.jfr",
      "jfr record --pid &lt;PID&gt; --duration=20s --out=run.jfr",
      "jcmd &lt;PID&gt; JFR.start duration=20s settings=profile filename=run.jfr",
      "java -jar jmc.jar --attach=&lt;PID&gt; --record=20s --file=run.jfr"
    ],
    "answerIndex": 2,
    "explanation": "<p><code>jcmd &lt;PID&gt; JFR.start</code> controls flight recordings on live JVMs without restarting the process.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Find the PID with <code>jps -l</code>, then trigger JFR live with <code>jcmd</code>.</p>"
  },
  {
    "id": "jvm_m1_e4",
    "topic": "Ch. 1: JFR, JMC & G1GC vs. ZGC",
    "grade": "Mod. 1 • Easy",
    "question": "In the Latency Ladder, which layer should usually be investigated <em>first</em> before tuning GC flags?",
    "options": [
      "OS TCP keepalive settings and container swap limits",
      "Switching G1GC flags to experimental ZGC options",
      "Replacing JIT C2 compiler tiers with C1-only mode",
      "Architecture &amp; slow DB queries"
    ],
    "answerIndex": 3,
    "explanation": "<p>Fixing an N+1 query or missing SQL index typically yields 10x to 100x gains, far eclipsing minor GC flag tweaks.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Climb top-down: architecture &amp; DB first, JVM/GC only when proven guilty.</p>"
  },
  {
    "id": "jvm_m2_e1",
    "topic": "Ch. 2: Allocation Rate & Escape Analysis",
    "grade": "Mod. 2 • Easy",
    "question": "Even if every object dies instantly in Eden, why does allocating 30 GB/s still hurt Java performance?",
    "options": [
      "Zeroing RAM, cache eviction, and frequent GC burn CPU.",
      "Eden refuses to accept arrays larger than 64 bytes total.",
      "Every young object writes synchronously to disk WAL logs.",
      "TLABs take a global mutex lock on every single allocation."
    ],
    "answerIndex": 0,
    "explanation": "<p>Fast bump-pointer allocation does not make churn free: memory zeroing, CPU cache pollution, and constant GC cycles still consume real CPU and bandwidth.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Lower allocation rate speeds up every collector at once.</p>"
  },
  {
    "id": "jvm_m2_e2",
    "topic": "Ch. 2: Allocation Rate & Escape Analysis",
    "grade": "Mod. 2 • Easy",
    "question": "Which JMC Memory column should you sort by first to spot temporary garbage churn?",
    "options": [
      "Max Live Count sorted strictly descending.",
      "Alloc Total (cumulative GiB allocated).",
      "Class Loader package name sorted alphabetically.",
      "Total JVM committed Metaspace bytes at exit."
    ],
    "answerIndex": 1,
    "explanation": "<p>Temporary garbage dies immediately, so <em>Max Live Size</em> looks tiny while <em>Alloc Total</em> exposes the huge cumulative GiB allocated.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Live Size finds leaks; Alloc Total finds churn.</p>"
  },
  {
    "id": "jvm_m2_e3",
    "topic": "Ch. 2: Allocation Rate & Escape Analysis",
    "grade": "Mod. 2 • Easy",
    "question": "What does <code>ThreadLocal</code> allow inside <code>ChurnLab.java</code>'s optimized path?",
    "options": [
      "Automatic compression of JSON payloads inside HTTP pipes.",
      "Compiling Java bytecode directly without C2 warmup.",
      "One reusable scratch buffer per thread with no lock.",
      "Sharing one global byte[] across all threads lock-free."
    ],
    "answerIndex": 2,
    "explanation": "<p>Each thread reuses its own private <code>byte[]</code> and <code>StringBuilder</code> without fighting other threads for a lock or allocating per call.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Avoid <code>ThreadLocal</code> pooling on millions of virtual threads; keep it to bounded pools.</p>"
  },
  {
    "id": "jvm_m2_e4",
    "topic": "Ch. 2: Allocation Rate & Escape Analysis",
    "grade": "Mod. 2 • Easy",
    "question": "Which Java code pattern silently allocates boxed heap objects inside a hot loop?",
    "options": [
      "<code>int sum = 0; sum += i;</code>",
      "<code>long acc = 0L; acc ^= i;</code>",
      "<code>StringBuilder sb = new StringBuilder(64);</code>",
      "<code>Integer sum = 0; sum += i;</code> (above 127)"
    ],
    "answerIndex": 3,
    "explanation": "<p>Autoboxing wraps primitive ints above the <code>-128..127</code> cache into fresh heap <code>Integer</code> objects on every single iteration.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Use primitive <code>int</code>/<code>long</code> inside tight arithmetic loops.</p>"
  }
];
