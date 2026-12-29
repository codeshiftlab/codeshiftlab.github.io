window.QUIZ_STAGES[3] = [
  {
    "id": "jvm_m1_h1",
    "topic": "Ch. 1: JFR, JMC & G1GC vs. ZGC",
    "grade": "Mod. 1 • Hard",
    "question": "In our 2 GB <code>GcLab.java</code> run, ZGC emitted <strong>163</strong> <code>jdk.GCPhasePause</code> events while G1GC emitted only <strong>55</strong>. Why was ZGC's max latency still <strong>6.6x lower</strong>?",
    "options": [
      "Each ZGC pause is sub-ms; check duration",
      "ZGC skips logging long pauses inside JFR when running on macOS",
      "G1GC pauses count only failed allocations, omitting young GC runs",
      "ZGC runs all 163 pauses sequentially after the JVM starts exiting"
    ],
    "answerIndex": 0,
    "explanation": "<p>ZGC breaks safepoint work into tiny concurrent micro-pauses (max <code>0.709 ms</code> at 2 GB heap vs. G1GC's <code>4.713 ms</code>). Raw pause count alone is deeply misleading.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Judge GC impact by p99/max pause <em>duration</em>, never raw event count.</p>"
  },
  {
    "id": "jvm_m1_h2",
    "topic": "Ch. 1: JFR, JMC & G1GC vs. ZGC",
    "grade": "Mod. 1 • Hard",
    "question": "Why did G1GC achieve <strong>1.62x higher throughput</strong> (<code>238,854 req/s</code>) than Generational ZGC (<code>147,783 req/s</code>) on the 2 GB <code>GcLab.java</code> benchmark?",
    "options": [
      "G1GC disables heap allocation tracking during warmup requests",
      "G1GC pays less barrier &amp; concurrent CPU",
      "ZGC forces every Java byte[] array onto slow SSD swap pages",
      "G1GC skips marking live objects stored inside static collections"
    ],
    "answerIndex": 1,
    "explanation": "<p>ZGC trades a modest amount of steady-state CPU (load barriers + concurrent relocation threads) for dramatically lower tail pause times.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> G1GC favors max throughput; Generational ZGC favors predictable low tail latency.</p>"
  },
  {
    "id": "jvm_m1_h3",
    "topic": "Ch. 1: JFR, JMC & G1GC vs. ZGC",
    "grade": "Mod. 1 • Hard",
    "question": "Which JFR event flags threads queuing single-file behind a <code>synchronized</code> block in Java code?",
    "options": [
      "jdk.G1HeapSummary",
      "jdk.SocketWrite",
      "jdk.JavaMonitorEnter",
      "jdk.Compilation"
    ],
    "answerIndex": 2,
    "explanation": "<p><code>jdk.JavaMonitorEnter</code> records contention on Java intrinsic monitor locks (<code>synchronized</code>), showing the blocking class, method, and wait duration.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Contended <code>synchronized</code> locks show up in <code>JavaMonitorEnter</code>; pool/queue waits show up in <code>ThreadPark</code>.</p>"
  },
  {
    "id": "jvm_m1_h4",
    "topic": "Ch. 1: JFR, JMC & G1GC vs. ZGC",
    "grade": "Mod. 1 • Hard",
    "question": "Why should you set <code>-Xms</code> equal to <code>-Xmx</code> when benchmarking G1GC against Generational ZGC?",
    "options": [
      "OpenJDK throws a startup error unless both flags match exactly",
      "ZGC ignores -Xmx completely when running on Apple Silicon CPUs",
      "Matching flags disables JFR disk flushing during active bursts",
      "Avoids heap-resizing noise in tests"
    ],
    "answerIndex": 3,
    "explanation": "<p>Allowing the heap to grow dynamically during a short run triggers extra GC cycles purely for resizing, muddying an apples-to-apples collector comparison.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Fix <code>-Xms=-Xmx</code> in benchmarks so both collectors play on the exact same field.</p>"
  }
];
