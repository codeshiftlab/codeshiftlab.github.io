window.QUIZ_STAGES[4] = [
  {
    "id": "jvm_m1_v1",
    "topic": "Ch. 1: JFR, JMC & G1GC vs. ZGC",
    "grade": "Mod. 1 • Very Hard",
    "question": "In our local run, Generational ZGC spiked to <strong>4.036 ms</strong> on a <code>1 GB</code> heap but stayed at <strong>0.709 ms</strong> on a <code>2 GB</code> heap. What explains that jump?",
    "options": [
      "Allocation stall on a tight heap",
      "ZGC disables generational young-gen collection above 512 MB heaps",
      "Java 21 enables full STW Mark-Sweep-Compact automatically at 1 GB",
      "macOS compressed the 1 GB heap into disk swap inside the JVM process"
    ],
    "answerIndex": 0,
    "explanation": "<p>Concurrent collectors need free headroom to reclaim memory <em>while</em> threads keep allocating. If churn outpaces collection on a cramped heap, threads stall waiting for free pages.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> ZGC needs breathing room; if your container is memory-starved, G1GC can be safer.</p>"
  },
  {
    "id": "jvm_m1_v2",
    "topic": "Ch. 1: JFR, JMC & G1GC vs. ZGC",
    "grade": "Mod. 1 • Very Hard",
    "question": "What happens to the <code>-XX:+ZGenerational</code> flag when upgrading a service from Java 21 LTS to Java 24 or newer?",
    "options": [
      "It turns on legacy non-generational ZGC for smaller heaps only",
      "Unneeded: generational is default",
      "It switches ZGC transparently back to G1GC on ARM64 servers",
      "It disables concurrent reference processing during major cycles"
    ],
    "answerIndex": 1,
    "explanation": "<p>In Java 21, generational ZGC was opt-in via <code>-XX:+ZGenerational</code>. In Java 24+, generational mode became the sole/default ZGC implementation.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Track JVM flags across LTS upgrades; opt-in flags often become default or deprecated.</p>"
  },
  {
    "id": "jvm_m1_v3",
    "topic": "Ch. 1: JFR, JMC & G1GC vs. ZGC",
    "grade": "Mod. 1 • Very Hard",
    "question": "Why does <code>GcLab.java</code> keep a 250 MB <code>LIVE_CACHE</code> reachable across the entire benchmark instead of only allocating short-lived arrays?",
    "options": [
      "To force JFR to write uncompressed allocation traces to disk",
      "To bypass Java 21's JIT compiler escape analysis optimization",
      "Creates realistic old-gen live set",
      "To double CPU clock speed by locking all heap pages in L3 cache"
    ],
    "answerIndex": 2,
    "explanation": "<p>An all-garbage workload barely exercises old-gen marking or remembered sets. Retaining live objects (and churning 10% of slots) mirrors real caches and produces honest G1GC vs. ZGC pause behavior.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> A realistic GC benchmark needs both a retained live set and short-lived allocation churn.</p>"
  },
  {
    "id": "jvm_m1_v4",
    "topic": "Ch. 1: JFR, JMC & G1GC vs. ZGC",
    "grade": "Mod. 1 • Very Hard",
    "question": "You receive a p99 spike report on a Java 21 microservice. JFR shows <code>jdk.SocketRead</code> on port <code>5432</code> averaging 140 ms, zero lock contention, and 3 ms max GC pauses. What should you do next?",
    "options": [
      "Switch from G1GC to Generational ZGC with a 4x larger max heap",
      "Add <code>-XX:+AlwaysPreTouch</code> to eliminate startup page faults",
      "Replace every <code>ArrayList</code> with primitive arrays in controllers",
      "Inspect slow Postgres queries first"
    ],
    "answerIndex": 3,
    "explanation": "<p>JFR clearly points to downstream Postgres latency (port <code>5432</code>), not the JVM. Use <code>EXPLAIN (ANALYZE, BUFFERS)</code> on the slow queries instead of chasing GC flags.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> The best JVM tuning session often ends with zero JVM flag changes and one great SQL index.</p>"
  },
  {
    "id": "jvm_m2_v1",
    "topic": "Ch. 2: Allocation Rate & Escape Analysis",
    "grade": "Mod. 2 • Very Hard",
    "question": "In <code>ChurnLab.java</code>, turning off Escape Analysis (<code>-XX:-DoEscapeAnalysis</code>) jumped 50M <code>new Pair()</code> iterations from <strong>30 ms</strong> to <strong>160 ms</strong>. What caused the extra 130 ms?",
    "options": [
      "Real heap allocations + 4 Young GCs replacing register ops.",
      "Disabling EA turned off C2 loop bounds checks completely.",
      "JFR stopped sampling CPU stacks while EA was disabled.",
      "JVM switched G1GC dynamically to serial collector mode."
    ],
    "answerIndex": 0,
    "explanation": "<p>Without EA, all 50M tiny <code>Pair</code> objects hit the heap, jumping JFR allocation samples from <code>72</code> to <code>180</code> and Young GCs from <code>1</code> to <code>4</code>.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Scalar replacement saves both allocation work and downstream GC pauses.</p>"
  },
  {
    "id": "jvm_m2_v2",
    "topic": "Ch. 2: Allocation Rate & Escape Analysis",
    "grade": "Mod. 2 • Very Hard",
    "question": "Which Escape Analysis state lets C2 scalar-replace an object cleanly with zero heap allocation?",
    "options": [
      "<code>GlobalEscape</code> (stored inside a static cache map).",
      "<code>NoEscape</code> (never leaves the compiled method).",
      "<code>ThreadEscape</code> (passed via a queue to another worker).",
      "<code>HeapEscape</code> (returned to external callers as a DTO)."
    ],
    "answerIndex": 1,
    "explanation": "<p>Only <code>NoEscape</code> guarantees the object's lifetime ends strictly inside the compiled frame, unlocking scalar replacement into CPU registers.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Keep tiny intermediate wrappers local if you want C2 to erase them.</p>"
  },
  {
    "id": "jvm_m2_v3",
    "topic": "Ch. 2: Allocation Rate & Escape Analysis",
    "grade": "Mod. 2 • Very Hard",
    "question": "You see high <code>Alloc Total</code> inside a Spring endpoint running 1 req/minute alongside another endpoint running 8,000 req/sec with modest churn. Where should you spend engineering time?",
    "options": [
      "Rewrite both with unsafe off-heap direct byte buffers.",
      "Fix the 1 req/min endpoint first to keep code clean.",
      "Fix the 8,000 req/sec hot path; total GB/s matters.",
      "Disable G1GC young generation entirely across prod."
    ],
    "answerIndex": 2,
    "explanation": "<p>Total pressure equals <em>bytes per request × requests per second</em>. Optimizing a cold endpoint wastes time and risks hurting maintainability.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always weight profiling findings by real request frequency.</p>"
  },
  {
    "id": "jvm_m2_v4",
    "topic": "Ch. 2: Allocation Rate & Escape Analysis",
    "grade": "Mod. 2 • Very Hard",
    "question": "Which benchmark tool should replace ad-hoc <code>System.nanoTime()</code> loops when publishing formal Java microbenchmark numbers?",
    "options": [
      "<code>jps -l</code> looped inside a bash <code>while true</code> script.",
      "<code>jcmd GC.run</code> called before every single iteration.",
      "<code>EXPLAIN ANALYZE</code> piped through a JDBC test runner.",
      "JMH (handles forks, warmup, and Blackhole consumption)."
    ],
    "answerIndex": 3,
    "explanation": "<p>OpenJDK's JMH isolates JVM forks, stabilizes JIT warmup, and uses <code>Blackhole</code> to prevent dead-code elimination rigorously.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Use quick single-file scripts for learning; use JMH for rigorous microbenchmarks.</p>"
  }
];
