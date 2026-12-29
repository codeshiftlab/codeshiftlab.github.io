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
  }
];
