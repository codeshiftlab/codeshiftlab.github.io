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
  },
  {
    "id": "jvm_m2_h1",
    "topic": "Ch. 2: Allocation Rate & Escape Analysis",
    "grade": "Mod. 2 • Hard",
    "question": "Why can making a helper method huge or heavily polymorphic accidentally break Escape Analysis for a tiny local object?",
    "options": [
      "C2 may fail to inline it, letting the reference escape.",
      "Java forbids Escape Analysis on any class over 100 lines.",
      "Polymorphic calls force objects straight into Metaspace.",
      "Larger methods automatically disable all TLAB allocation."
    ],
    "answerIndex": 0,
    "explanation": "<p>Escape Analysis depends on C2 inlining callees so it sees the full object lifetime in one compiled unit. Missed inlining turns objects into escapes.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Small, focused hot methods help both readability and JIT optimizations.</p>"
  },
  {
    "id": "jvm_m2_h2",
    "topic": "Ch. 2: Allocation Rate & Escape Analysis",
    "grade": "Mod. 2 • Hard",
    "question": "In our local <code>ChurnLab.java</code> run, why did <code>after</code> mode still emit <code>71</code> <code>ObjectAllocationSample</code> events in JFR?",
    "options": [
      "<code>indexOf(',')</code> allocates a hidden byte array per call.",
      "Single-file <code>java</code> runs javac and startup inside the PID.",
      "<code>ThreadLocal.get()</code> allocates a fresh buffer on every call.",
      "G1GC emits synthetic alloc samples even with zero traffic."
    ],
    "answerIndex": 1,
    "explanation": "<p>Running <code>java ChurnLab.java</code> compiles source code inside the same JVM process before calling <code>main()</code>, contributing baseline startup/javac samples.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always separate startup/compilation noise from steady-state measurements.</p>"
  },
  {
    "id": "jvm_m2_h3",
    "topic": "Ch. 2: Allocation Rate & Escape Analysis",
    "grade": "Mod. 2 • Hard",
    "question": "Why is hand-rolling an object pool for tiny short-lived Java DTOs often <em>worse</em> than letting the JVM allocate them?",
    "options": [
      "Pooled DTOs cannot be read from Spring Boot controllers.",
      "Java forbids putting user-defined classes inside pools.",
      "Old Gen retention + locks beat Eden.",
      "Pooled objects automatically trigger ZGC major stalls."
    ],
    "answerIndex": 2,
    "explanation": "<p>Long-lived pooled DTOs promote to Old Gen (adding cross-gen references and locking bugs), whereas normal short-lived DTOs die effortlessly in Eden or vanish via EA.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Only reuse truly heavy buffers when JFR proves they dominate allocations.</p>"
  },
  {
    "id": "jvm_m2_h4",
    "topic": "Ch. 2: Allocation Rate & Escape Analysis",
    "grade": "Mod. 2 • Hard",
    "question": "What risk appears if a Java 21 service switches from 200 Tomcat platform threads to 100,000 virtual threads while keeping a <code>ThreadLocal&lt;byte[4096]&gt;</code> buffer?",
    "options": [
      "Virtual threads reject <code>ThreadLocal</code> calls with an exception.",
      "Buffers auto-shrink down to 16 bytes inside virtual stacks.",
      "JVM moves all buffers synchronously onto local SSD swap.",
      "Memory explodes (~400 MB+) from one buffer per virtual thread."
    ],
    "answerIndex": 3,
    "explanation": "<p><code>ThreadLocal</code> assumes a small bounded thread pool. Creating one 4 KB buffer for each of 100K virtual threads balloons RAM usage rapidly.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Avoid heavy <code>ThreadLocal</code> caches with virtual threads; use bounded pools or fresh small objects.</p>"
  }
];
