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
  },
  {
    "id": "jvm_m3_e1",
    "topic": "Ch. 3: HikariCP Sizing & Thread Parking",
    "grade": "Mod. 3 • Easy",
    "question": "Which HikariCP setting caps how many open database connections one JVM pod can hold at the same time?",
    "options": [
      "<code>connectionTimeout</code> (wait time in ms)",
      "<code>maximumPoolSize</code> (open socket cap)",
      "<code>leakDetectionThreshold</code> (stack logger)",
      "<code>idleTimeout</code> (unused socket timer)"
    ],
    "answerIndex": 1,
    "explanation": "<p><code>maximumPoolSize</code> strictly bounds the number of live JDBC connections one HikariCP pool keeps open against the database.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Budget <code>maximumPoolSize * podCount</code> below Postgres <code>max_connections</code>.</p>"
  },
  {
    "id": "jvm_m3_e2",
    "topic": "Ch. 3: HikariCP Sizing & Thread Parking",
    "grade": "Mod. 3 • Easy",
    "question": "Which JFR event fires when threads sleep waiting inside <code>LockSupport.parkNanos()</code> for a free HikariCP connection?",
    "options": [
      "<code>jdk.ThreadPark</code>",
      "<code>jdk.JavaMonitorEnter</code>",
      "<code>jdk.ObjectAllocationSample</code>",
      "<code>jdk.GCPhasePause</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p>HikariCP borrows sockets using <code>java.util.concurrent</code> primitives backed by <code>LockSupport.parkNanos</code>, which emits <code>jdk.ThreadPark</code> rather than <code>JavaMonitorEnter</code>.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Look at <code>jdk.ThreadPark</code> first whenever request threads stall with low CPU.</p>"
  },
  {
    "id": "jvm_m3_e3",
    "topic": "Ch. 3: HikariCP Sizing & Thread Parking",
    "grade": "Mod. 3 • Easy",
    "question": "What does HikariCP's default <code>spring.datasource.hikari.leak-detection-threshold</code> (<code>0</code>) do?",
    "options": [
      "Logs every SQL query slower than 500 ms automatically.",
      "Closes idle connections after 30 seconds by default.",
      "Disables connection leak warning stack traces entirely.",
      "Rejects external HTTP calls inside <code>@Transactional</code>."
    ],
    "answerIndex": 2,
    "explanation": "<p>A threshold of <code>0</code> turns leak detection off. Setting <code>2000</code>–<code>5000</code> ms in staging logs exact stack traces whenever code holds a socket too long.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Enable <code>leakDetectionThreshold</code> in staging to expose forgotten or slow holders early.</p>"
  },
  {
    "id": "jvm_m3_e4",
    "topic": "Ch. 3: HikariCP Sizing & Thread Parking",
    "grade": "Mod. 3 • Easy",
    "question": "Which Spring Boot Actuator metric climbs above zero the moment threads start queuing for a free database connection?",
    "options": [
      "<code>hikaricp.connections.min</code> (minimum idle count)",
      "<code>hikaricp.connections.max</code> (configured pool cap)",
      "<code>hikaricp.connections.idle</code> (unused open sockets)",
      "<code>hikaricp.connections.pending</code> (waiting threads)"
    ],
    "answerIndex": 3,
    "explanation": "<p><code>hikaricp.connections.pending</code> counts threads actively waiting for a free connection from the pool right now.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Alert on sustained <code>pending &gt; 0</code> alongside p99 <code>acquire</code> wait time.</p>"
  },
  {
    "id": "jvm_m4_e1",
    "topic": "Ch. 4: Virtual vs. Platform Threads",
    "grade": "Mod. 4 • Easy",
    "question": "Which workload benefits the <em>most</em> from Java 21 virtual threads?",
    "options": [
      "Tight matrix math loops filling every CPU core",
      "Video transcoding inside native C codecs",
      "High-concurrency blocking HTTP and DB calls",
      "Sorting one giant in-memory array on 1 thread"
    ],
    "answerIndex": 2,
    "explanation": "<p>Virtual threads shine when tasks spend most of their time waiting on blocking I/O, letting a few OS carrier threads juggle thousands of parked tasks.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Virtual threads multiply I/O concurrency, not raw CPU core speed.</p>"
  },
  {
    "id": "jvm_m4_e2",
    "topic": "Ch. 4: Virtual vs. Platform Threads",
    "grade": "Mod. 4 • Easy",
    "question": "Which JFR event fires in Java 21 when a virtual thread gets stuck on its carrier OS thread for 20 ms or longer?",
    "options": [
      "<code>jdk.VirtualThreadPinned</code>",
      "<code>jdk.ThreadPark</code>",
      "<code>jdk.JavaMonitorEnter</code>",
      "<code>jdk.SafepointBegin</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p><code>jdk.VirtualThreadPinned</code> records the exact stack trace whenever a virtual thread fails to unmount from its carrier during blocking work.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Check <code>VirtualThreadPinned</code> right after enabling virtual threads in staging.</p>"
  },
  {
    "id": "jvm_m4_e3",
    "topic": "Ch. 4: Virtual vs. Platform Threads",
    "grade": "Mod. 4 • Easy",
    "question": "Which Spring Boot 3.2+ property enables virtual threads for Tomcat request handling on Java 21?",
    "options": [
      "<code>java.virtual.threads.enable=true</code>",
      "<code>tomcat.executor.mode=loom</code>",
      "<code>spring.datasource.hikari.virtual=true</code>",
      "<code>spring.threads.virtual.enabled=true</code>"
    ],
    "answerIndex": 3,
    "explanation": "<p>Setting <code>spring.threads.virtual.enabled=true</code> configures Spring Boot's embedded web server and task executor to run on virtual threads.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always load-test downstream DB and HTTP limits immediately after flipping that switch.</p>"
  },
  {
    "id": "jvm_m4_e4",
    "topic": "Ch. 4: Virtual vs. Platform Threads",
    "grade": "Mod. 4 • Easy",
    "question": "Are Java virtual threads always daemon threads?",
    "options": [
      "No, every virtual thread blocks JVM exit by default.",
      "Yes, they never keep the JVM alive by themselves.",
      "Only when started via <code>Executors.newFixedThreadPool</code>.",
      "Only when running inside Spring Boot containers."
    ],
    "answerIndex": 1,
    "explanation": "<p>Every virtual thread is a daemon thread; if no non-daemon platform thread remains (or you forget to wait/join), the JVM exits immediately.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Use try-with-resources on <code>ExecutorService</code> or <code>join()</code> to await virtual tasks cleanly.</p>"
  },
  {
    "id": "jvm_m5_e1",
    "topic": "Ch. 5: JIT Warmup & Container CPU Limits",
    "grade": "Mod. 5 • Easy",
    "question": "In HotSpot Tiered Compilation, which tier delivers peak steady-state speed (inlining, loop unrolling, Escape Analysis)?",
    "options": [
      "Tier 0 (bytecode interpreter)",
      "Tier 4 (C2 optimizing compiler)",
      "Tier 1 (minimal C1 without profiling)",
      "Tier 2 (limited C1 profiling queue)"
    ],
    "answerIndex": 1,
    "explanation": "<p>Tier 4 (C2) consumes the branch and type profiles gathered by C1 (Tier 3) to generate heavily optimized native machine code.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Peak throughput arrives only after hot methods promote to Tier 4.</p>"
  },
  {
    "id": "jvm_m5_e2",
    "topic": "Ch. 5: JIT Warmup & Container CPU Limits",
    "grade": "Mod. 5 • Easy",
    "question": "Which JVM flag disables JIT completely so every bytecode instruction runs inside the interpreter?",
    "options": [
      "<code>-XX:TieredStopAtLevel=1</code>",
      "<code>-XX:-DoEscapeAnalysis</code>",
      "<code>-XX:+PrintCompilation</code>",
      "<code>-Xint</code>"
    ],
    "answerIndex": 3,
    "explanation": "<p><code>-Xint</code> forces interpreted-only execution (about 35x slower than C2 in <code>WarmupLab.java</code>). <code>-XX:TieredStopAtLevel=1</code> keeps C1 enabled.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Pre-compile with <code>javac</code> before testing <code>-Xint</code> so compilation stays fast.</p>"
  },
  {
    "id": "jvm_m5_e3",
    "topic": "Ch. 5: JIT Warmup & Container CPU Limits",
    "grade": "Mod. 5 • Easy",
    "question": "Which Linux cgroup v2 file reveals whether Kubernetes CPU limits are throttling a Java container?",
    "options": [
      "<code>/sys/fs/cgroup/cpu.stat</code>",
      "<code>/proc/meminfo/heap.stat</code>",
      "<code>/etc/jvm/throttle.conf</code>",
      "<code>/var/log/jit/warmup.log</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p><code>/sys/fs/cgroup/cpu.stat</code> tracks <code>nr_throttled</code> and <code>throttled_usec</code>, showing exact pauses enforced by Linux CFS CPU quotas.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Check <code>nr_throttled</code> early whenever a Kubernetes pod suffers random 80 to 100 ms stalls.</p>"
  },
  {
    "id": "jvm_m5_e4",
    "topic": "Ch. 5: JIT Warmup & Container CPU Limits",
    "grade": "Mod. 5 • Easy",
    "question": "Where does HotSpot store compiled native machine code emitted by C1 and C2?",
    "options": [
      "Inside Eden (Young Generation heap)",
      "Inside Old Generation survivor pools",
      "Inside the native <code>CodeCache</code>",
      "Inside <code>pg_stat_activity</code> buffers"
    ],
    "answerIndex": 2,
    "explanation": "<p>The <code>CodeCache</code> is a dedicated native memory region holding JIT-compiled methods. If it fills up, JIT stops compiling new methods.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Watch <code>jdk.CodeCacheFull</code> and <code>CodeCacheStatistics</code> in long-running services.</p>"
  }
];
