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
  },
  {
    "id": "jvm_m3_h1",
    "topic": "Ch. 3: HikariCP Sizing & Thread Parking",
    "grade": "Mod. 3 • Hard",
    "question": "Your service executes a 4 ms Postgres query followed by a 36 ms external REST call inside one <code>@Transactional</code> method. What is the clean fix?",
    "options": [
      "Double <code>maximumPoolSize</code> so HTTP waits stay unblocked.",
      "Increase <code>connectionTimeout</code> from 3 seconds to 60 seconds.",
      "Switch from G1GC to Generational ZGC to speed up JDBC.",
      "Commit the DB step first, then call HTTP outside the tx."
    ],
    "answerIndex": 3,
    "explanation": "<p>Moving the 36 ms HTTP call outside <code>@Transactional</code> drops DB socket hold time from 40 ms to 4 ms (10x more effective pool capacity!).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Keep database transactions strictly local to SQL work; never wait on remote HTTP inside them.</p>"
  },
  {
    "id": "jvm_m3_h2",
    "topic": "Ch. 3: HikariCP Sizing & Thread Parking",
    "grade": "Mod. 3 • Hard",
    "question": "In <code>pg_stat_activity</code>, dozens of sessions show <code>state = 'idle in transaction'</code> for 2 to 5 seconds each. What is the most likely culprit in Java?",
    "options": [
      "App code holding <code>@Transactional</code> open during non-DB work.",
      "Postgres running <code>VACUUM FREEZE</code> across small lookup tables.",
      "HikariCP closing unused sockets ahead of <code>idleTimeout</code>.",
      "JFR sampling allocation events at <code>settings=profile</code>."
    ],
    "answerIndex": 0,
    "explanation": "<p><code>idle in transaction</code> means Postgres finished the previous statement and is waiting on the Java client to issue the next query or <code>COMMIT</code>.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Pair <code>pg_stat_activity</code> with <code>leakDetectionThreshold</code> to pinpoint the exact Java method.</p>"
  },
  {
    "id": "jvm_m3_h3",
    "topic": "Ch. 3: HikariCP Sizing & Thread Parking",
    "grade": "Mod. 3 • Hard",
    "question": "Why does leaving <code>connectionTimeout</code> at its 30-second default turn a brief database hiccup into a full app outage?",
    "options": [
      "Postgres cancels transactions whenever timeout exceeds 10 s.",
      "Incoming HTTP threads pile up for 30 s, exhausting Tomcat.",
      "HikariCP drops all healthy idle connections after 30 seconds.",
      "JVM forces full stop-the-world GC while sockets sit waiting."
    ],
    "answerIndex": 1,
    "explanation": "<p>When every request thread blocks for 30 seconds waiting on a socket, Tomcat quickly hits max threads and cannot even serve cached reads or health checks.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Fail fast (e.g. 2 to 5 s <code>connectionTimeout</code>) so upstream timeouts and circuit breakers stay responsive.</p>"
  },
  {
    "id": "jvm_m3_h4",
    "topic": "Ch. 3: HikariCP Sizing & Thread Parking",
    "grade": "Mod. 3 • Hard",
    "question": "<code>jfr summary</code> reports 634 <code>jdk.ThreadPark</code> events. Why should you <em>not</em> immediately conclude the connection pool is starved 634 times?",
    "options": [
      "<code>jdk.ThreadPark</code> counts only G1GC concurrent marking work.",
      "Each event represents one megabyte of allocated heap RAM.",
      "Idle daemon and worker threads also emit <code>jdk.ThreadPark</code>.",
      "HikariCP disables <code>jdk.ThreadPark</code> on Java 21 LTS builds."
    ],
    "answerIndex": 2,
    "explanation": "<p>Background threads like <code>Common-Cleaner</code> and sleeping executor workers also call <code>LockSupport.park</code>. Filter by stack frame (<code>ConcurrentBag.borrow</code> / <code>tryAcquire</code>) first.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always group <code>jdk.ThreadPark</code> by stack trace before blaming the DB pool.</p>"
  },
  {
    "id": "jvm_m4_h1",
    "topic": "Ch. 4: Virtual vs. Platform Threads",
    "grade": "Mod. 4 • Hard",
    "question": "After flipping <code>spring.threads.virtual.enabled=true</code>, Postgres suddenly hits <code>connectionTimeout</code> errors during bursts that used to survive. What likely changed?",
    "options": [
      "Tomcat's 200-thread cap stopped throttling DB traffic.",
      "Virtual threads automatically tripled <code>maximumPoolSize</code>.",
      "HikariCP stopped closing JDBC sockets inside <code>finally</code>.",
      "Postgres rejects TCP packets sent from daemon threads."
    ],
    "answerIndex": 0,
    "explanation": "<p>A fixed 200-thread Tomcat pool previously acted as an accidental bulkhead. Virtual threads accept thousands of requests concurrently, flooding the same small DB pool at once.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Pair virtual threads with explicit rate limiters, timeouts, and right-sized HikariCP pools.</p>"
  },
  {
    "id": "jvm_m4_h2",
    "topic": "Ch. 4: Virtual vs. Platform Threads",
    "grade": "Mod. 4 • Hard",
    "question": "In <code>VirtualLab.java</code>, why did <code>pinned</code> mode run <strong>39.8x slower</strong> than <code>unpinned</code> even though every task created its <em>own private</em> lock object?",
    "options": [
      "Private objects trigger global stop-the-world GC cycles.",
      "<code>Object</code> allocates 1 MB of off-heap memory per task.",
      "Each <code>synchronized</code> sleep pinned a carrier OS thread.",
      "Java 21 limits virtual threads to 10 tasks per process."
    ],
    "answerIndex": 2,
    "explanation": "<p>There was zero shared-lock contention. The slowdown came purely from pinning each of the 10 OS carrier threads for 25 ms inside <code>synchronized</code>, forcing 60 slow waves.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Uncontended <code>synchronized</code> blocks still pin carrier threads during I/O on Java 21.</p>"
  },
  {
    "id": "jvm_m4_h3",
    "topic": "Ch. 4: Virtual vs. Platform Threads",
    "grade": "Mod. 4 • Hard",
    "question": "What subtle hazard appears when migrating code that caches a <code>ThreadLocal&lt;SimpleDateFormat&gt;</code> or <code>byte[4096]</code> scratch buffer to virtual threads?",
    "options": [
      "<code>ThreadLocal.get()</code> throws <code>UnsupportedOperationException</code>.",
      "Memory multiplies per virtual thread in RAM.",
      "Every <code>ThreadLocal</code> pins its carrier thread permanently.",
      "JVM compresses all buffers straight into ZGC colored refs."
    ],
    "answerIndex": 1,
    "explanation": "<p>Classic <code>ThreadLocal</code> caching relies on a small reused pool (e.g. 200 threads). With tens of thousands of virtual threads, every thread allocates its own copy, inflating RAM rapidly.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Use immutable thread-safe objects (like <code>DateTimeFormatter</code>) instead of caching mutable ones in <code>ThreadLocal</code>.</p>"
  },
  {
    "id": "jvm_m4_h4",
    "topic": "Ch. 4: Virtual vs. Platform Threads",
    "grade": "Mod. 4 • Hard",
    "question": "Which second cause (besides <code>synchronized</code>) can pin a virtual thread to its OS carrier even on Java 24+?",
    "options": [
      "Calling <code>Thread.sleep()</code> with a duration above 10 ms",
      "Using <code>try-with-resources</code> on a JDBC <code>ResultSet</code>",
      "Waiting on a <code>java.util.concurrent.Semaphore</code> permit",
      "Blocking inside a native C / JNI frame"
    ],
    "answerIndex": 3,
    "explanation": "<p>The JVM cannot safely copy and relocate native C stack frames onto the Java heap, so blocking inside a JNI/native call still pins the carrier thread.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Check JFR pinning stack traces for native frames and offload hot native waits to a bounded platform pool.</p>"
  },
  {
    "id": "jvm_m5_h1",
    "topic": "Ch. 5: JIT Warmup & Container CPU Limits",
    "grade": "Mod. 5 • Hard",
    "question": "A Kubernetes Java pod sits at 30% average CPU, yet suffers repeated ~90 ms latency stalls with <code>limits.cpu: 500m</code>. What is happening?",
    "options": [
      "G1GC automatically switches to serial mode at 30% CPU.",
      "DNS queries retry every 90 ms inside every HTTP call.",
      "Bursts burn 50 ms CFS quota fast, then freeze ~90 ms.",
      "The JVM drops half of its CodeCache on every 100 ms tick."
    ],
    "answerIndex": 2,
    "explanation": "<p>A <code>500m</code> limit gives 50 ms total CPU per 100 ms window across ALL threads. Five threads running briefly exhaust it in ~10 ms, so Linux freezes the pod until the next period.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Raise or remove tight CPU limits (keeping <code>requests.cpu</code>) when <code>nr_throttled</code> climbs.</p>"
  },
  {
    "id": "jvm_m5_h2",
    "topic": "Ch. 5: JIT Warmup & Container CPU Limits",
    "grade": "Mod. 5 • Hard",
    "question": "Why did <code>jfr summary</code> report <strong>0</strong> <code>jdk.Compilation</code> events on <code>WarmupLab.java</code> even though C1 and C2 compiled dozens of methods?",
    "options": [
      "<code>jdk.Compilation</code> disables itself on Apple Silicon.",
      "Default/profile threshold is 100 ms; fast compiles hide.",
      "JFR records JIT events only when <code>-Xint</code> is set.",
      "Single-file <code>java</code> strips all JIT compilation metadata."
    ],
    "answerIndex": 1,
    "explanation": "<p>Built-in JFR presets only emit <code>jdk.Compilation</code> for compilations taking 100 ms or longer. Fast 1 to 5 ms compiles stay invisible unless you lower the threshold or run <code>-XX:+PrintCompilation</code>.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Zero <code>jdk.Compilation</code> events usually means compiles were fast, not absent.</p>"
  },
  {
    "id": "jvm_m5_h3",
    "topic": "Ch. 5: JIT Warmup & Container CPU Limits",
    "grade": "Mod. 5 • Hard",
    "question": "What happens to a live Java service several hours after startup if <code>jdk.CodeCacheFull</code> triggers repeatedly?",
    "options": [
      "It automatically doubles container CPU quota limits.",
      "It falls back to ZGC concurrent mode automatically.",
      "It deletes unused classes from Postgres tables cleanly.",
      "JIT stops compiling, leaving new hot code interpreted."
    ],
    "answerIndex": 3,
    "explanation": "<p>Once <code>CodeCache</code> fills completely, HotSpot disables further JIT compilation, causing newly warmed endpoints or classes to crawl in the Interpreter.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Monitor CodeCache usage and increase <code>-XX:ReservedCodeCacheSize</code> if ever exhausted.</p>"
  },
  {
    "id": "jvm_m5_h4",
    "topic": "Ch. 5: JIT Warmup & Container CPU Limits",
    "grade": "Mod. 5 • Hard",
    "question": "Which JVM ergonomics automatically shrank when <code>WarmupLab.java</code> ran with <code>-XX:ActiveProcessorCount=2</code>?",
    "options": [
      "<code>CICompilerCount</code>, <code>ParallelGCThreads</code>, <code>ConcGCThreads</code>",
      "<code>maximumPoolSize</code>, <code>connectionTimeout</code>, <code>maxLifetime</code>",
      "<code>ObjectAllocationSample</code> rate and heap limit only",
      "HTTP/2 max streams and Postgres <code>max_connections</code>"
    ],
    "answerIndex": 0,
    "explanation": "<p>Modern Java sizes GC and JIT thread pools from container-visible CPUs (e.g. <code>CICompilerCount=2</code>, <code>ParallelGCThreads=2</code>, <code>ConcGCThreads=1</code>) so tiny pods do not thrash themselves.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Verify container-detected CPUs with <code>-XX:+PrintFlagsFinal</code> when diagnosing odd pod sizing.</p>"
  }
];
