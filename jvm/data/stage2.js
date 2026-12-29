window.QUIZ_STAGES[2] = [
  {
    "id": "jvm_m1_m1",
    "topic": "Ch. 1: JFR, JMC & G1GC vs. ZGC",
    "grade": "Mod. 1 • Medium",
    "question": "A Spring Boot API stalls under load. JFR shows heavy <code>jdk.ThreadPark</code> counts near HikariCP while <code>jdk.GCPhasePause</code> maxes at 2 ms. What is the likeliest culprit?",
    "options": [
      "DB pool exhaustion (waiting on free slot)",
      "Excessive G1GC stop-the-world pauses freezing request threads",
      "Too many TLS cipher handshakes exhausting native C++ memory",
      "JIT C2 compilation stalling CPU instruction cache lines"
    ],
    "answerIndex": 0,
    "explanation": "<p><code>jdk.ThreadPark</code> fires when threads wait on queues, semaphores, or connection pools like HikariCP. Tiny 2 ms GC pauses rule out GC as the culprit.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Check where threads are <em>waiting</em> (<code>SocketRead</code>, <code>ThreadPark</code>) before touching GC.</p>"
  },
  {
    "id": "jvm_m1_m2",
    "topic": "Ch. 1: JFR, JMC & G1GC vs. ZGC",
    "grade": "Mod. 1 • Medium",
    "question": "In <code>jdk.CPULoad</code>, <code>machineTotal</code> hits 98% while <code>jvmUser</code> sits at only 18%. What does that tell you?",
    "options": [
      "Java GC threads are stalling exclusively inside kernel ring-0",
      "Another process on the host (like Postgres) is eating CPU",
      "The JFR buffer silently dropped 80% of Java CPU samples",
      "Virtual threads hid CPU usage from OpenJDK accounting"
    ],
    "answerIndex": 1,
    "explanation": "<p>Comparing <code>jvmUser</code> against <code>machineTotal</code> separates Java work from noisy neighbors or a local database competing for CPU cores.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always compare JVM CPU to whole-machine CPU before optimizing Java loops.</p>"
  },
  {
    "id": "jvm_m1_m3",
    "topic": "Ch. 1: JFR, JMC & G1GC vs. ZGC",
    "grade": "Mod. 1 • Medium",
    "question": "Why should you inspect <code>jdk.ObjectAllocationSample</code> even when GC pauses look short right now?",
    "options": [
      "Allocations automatically leak into permanent off-heap memory",
      "It measures SQL row counts fetched across JDBC port 5432",
      "High garbage churn forces frequent GC and hurts CPU/cache",
      "It disables G1GC region compaction during peak API bursts"
    ],
    "answerIndex": 2,
    "explanation": "<p>Massive temporary object creation burns CPU cycles copying/collecting garbage and can push tail latencies up as traffic grows.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Cut unnecessary allocations in hot loops before chasing clever GC flags.</p>"
  },
  {
    "id": "jvm_m1_m4",
    "topic": "Ch. 1: JFR, JMC & G1GC vs. ZGC",
    "grade": "Mod. 1 • Medium",
    "question": "When opening <code>run.jfr</code> for the first time, which JMC view ranks likely bottlenecks automatically?",
    "options": [
      "The raw Bytecode Disassembler inside the Threads panel",
      "The Environment Variables viewer under System Properties",
      "The Socket Write histogram sorted strictly by IP address",
      "Automated Analysis Results cards"
    ],
    "answerIndex": 3,
    "explanation": "<p>JMC's Automated Analysis Results runs built-in heuristics over your recording and flags the biggest GC, CPU, lock, and I/O issues immediately.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Start on Automated Analysis, then zoom into the flagged tab to verify the stack trace.</p>"
  },
  {
    "id": "jvm_m2_m1",
    "topic": "Ch. 2: Allocation Rate & Escape Analysis",
    "grade": "Mod. 2 • Medium",
    "question": "What does OpenJDK's C2 compiler do via <em>scalar replacement</em> when an object is proven <code>NoEscape</code>?",
    "options": [
      "Puts fields in CPU registers (no heap).",
      "Compresses the object into an off-heap memory-mapped file.",
      "Promotes the object immediately into Old Gen at startup.",
      "Serializes fields as compact Protobuf bytes inside TLAB."
    ],
    "answerIndex": 0,
    "explanation": "<p>When an object never escapes the compiled method, C2 eliminates the heap allocation entirely and keeps its fields in registers/stack slots.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Clean small non-escaping helper objects are often completely free after JIT warmup.</p>"
  },
  {
    "id": "jvm_m2_m2",
    "topic": "Ch. 2: Allocation Rate & Escape Analysis",
    "grade": "Mod. 2 • Medium",
    "question": "Which everyday Java call is famous for creating hidden regex/formatter garbage inside hot loops?",
    "options": [
      "<code>str.indexOf(',')</code> on a constant String.",
      "<code>String.format(\"id=%d\", i)</code> per request.",
      "<code>sb.setLength(0)</code> on an existing StringBuilder.",
      "<code>arr[0] = (byte) i;</code> inside a fixed buffer."
    ],
    "answerIndex": 1,
    "explanation": "<p><code>String.format</code> parses format specifiers, builds a <code>Formatter</code>, boxes primitive args, and allocates intermediate buffers on every call.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Prefer <code>StringBuilder.append</code> on measured hot paths.</p>"
  },
  {
    "id": "jvm_m2_m3",
    "topic": "Ch. 2: Allocation Rate & Escape Analysis",
    "grade": "Mod. 2 • Medium",
    "question": "Why does <code>ChurnLab.java</code> accumulate and print a <code>sink</code> value at exit?",
    "options": [
      "To force G1GC to run an extra full compaction before exit.",
      "To flush JFR buffers synchronously every 1,000 requests.",
      "To verify output parity and prevent dead-code elimination.",
      "To disable Escape Analysis on the warmup loop iterations."
    ],
    "answerIndex": 2,
    "explanation": "<p>Without observing the computed result, JIT proves the loop has no side effect and deletes it completely (giving fake 0 ms timings).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Check output parity in every benchmark; use JMH for formal microbenchmarks.</p>"
  },
  {
    "id": "jvm_m2_m4",
    "topic": "Ch. 2: Allocation Rate & Escape Analysis",
    "grade": "Mod. 2 • Medium",
    "question": "Does switching from G1GC to Generational ZGC remove the CPU cost of allocating 30 GB/s of garbage?",
    "options": [
      "Yes, ZGC deletes Eden objects before allocating them.",
      "Yes, ZGC skips zeroing TLAB pages on Apple Silicon CPUs.",
      "Yes, colored pointers turn heap arrays into free stack ints.",
      "No, ZGC still spends CPU on churn."
    ],
    "answerIndex": 3,
    "explanation": "<p>ZGC dramatically lowers pause <em>durations</em>, not total bytes allocated. Cutting churn still slashes CPU usage and stall risk.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Fix excessive allocation rate before blaming the collector.</p>"
  },
  {
    "id": "jvm_m3_m1",
    "topic": "Ch. 3: HikariCP Sizing & Thread Parking",
    "grade": "Mod. 3 • Medium",
    "question": "Postgres allows <code>max_connections = 150</code> (20 reserved for ops/migrations). You deploy 13 Spring Boot pods. What is the highest safe <code>maximumPoolSize</code> per pod?",
    "options": [
      "20 per pod (260 total connections across pods)",
      "15 per pod (195 total connections across pods)",
      "10 per pod (130 total connections across pods)",
      "50 per pod (650 total connections across pods)"
    ],
    "answerIndex": 2,
    "explanation": "<p>Usable budget is <code>150 - 20 = 130</code>. Dividing across 13 pods yields <code>10</code> connections per pod so rolling updates never exhaust Postgres.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always divide the database connection budget by peak replica count, not current count.</p>"
  },
  {
    "id": "jvm_m3_m2",
    "topic": "Ch. 3: HikariCP Sizing & Thread Parking",
    "grade": "Mod. 3 • Medium",
    "question": "By Little's Law, what is the theoretical maximum throughput of a 10-connection pool if every checkout holds its socket for 50 ms?",
    "options": [
      "2,000 req/s (ignoring hold time)",
      "500 req/s (assuming 20 ms hold)",
      "50 req/s (one request per socket)",
      "200 req/s (10 / 0.050 s)"
    ],
    "answerIndex": 3,
    "explanation": "<p>Little's Law gives <code>poolSize / avgHoldSeconds = 10 / 0.050 = 200 req/s</code>. Adding more HTTP worker threads only makes the wait queue longer.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Cut connection hold time first; it multiplies throughput without stressing Postgres.</p>"
  },
  {
    "id": "jvm_m3_m3",
    "topic": "Ch. 3: HikariCP Sizing & Thread Parking",
    "grade": "Mod. 3 • Medium",
    "question": "Why should HikariCP's <code>maxLifetime</code> be set 30 to 60 seconds <em>shorter</em> than your cloud firewall or NAT idle TCP timeout?",
    "options": [
      "So Hikari retires aging sockets before the firewall drops them.",
      "So Postgres keeps temporary tables alive across restarts.",
      "So Tomcat thread pools skip TLS handshakes on every query.",
      "So GC compacts idle JDBC buffers during major pauses."
    ],
    "answerIndex": 0,
    "explanation": "<p>If a NAT gateway silently kills a TCP socket first, the next request hits a broken-pipe error. Retiring sockets early inside Hikari avoids stale connections cleanly.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Beat infrastructure idle timeouts inside the pool's <code>maxLifetime</code>.</p>"
  },
  {
    "id": "jvm_m3_m4",
    "topic": "Ch. 3: HikariCP Sizing & Thread Parking",
    "grade": "Mod. 3 • Medium",
    "question": "In Spring Boot, what risk does leaving the default <code>spring.jpa.open-in-view=true</code> introduce under heavy traffic?",
    "options": [
      "It disables prepared statement caching inside Postgres.",
      "It holds a DB connection open through JSON rendering.",
      "It forces HikariCP to double <code>maximumPoolSize</code> at startup.",
      "It turns every read query into a serializable table lock."
    ],
    "answerIndex": 1,
    "explanation": "<p>Open Session in View keeps the Hibernate session and JDBC socket tied to the HTTP thread while serializing responses or firing sneaky lazy-load queries.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Set <code>spring.jpa.open-in-view=false</code> so connections return immediately after service transactions.</p>"
  },
  {
    "id": "jvm_m4_m1",
    "topic": "Ch. 4: Virtual vs. Platform Threads",
    "grade": "Mod. 4 • Medium",
    "question": "What happens to a virtual thread's call stack when it unmounts cleanly during a blocking socket read?",
    "options": [
      "It stays pinned inside a 1 MB OS kernel thread buffer.",
      "It is saved as a small chunk on the Java heap.",
      "It gets flushed synchronously to a temp file on SSD.",
      "It is discarded and re-executed from <code>main()</code> later."
    ],
    "answerIndex": 1,
    "explanation": "<p>Unmounting copies the virtual thread's active frames onto a lightweight heap chunk, freeing the carrier OS thread to run other virtual threads immediately.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Small heap stacks explain why one JVM handles tens of thousands of idle waits.</p>"
  },
  {
    "id": "jvm_m4_m2",
    "topic": "Ch. 4: Virtual vs. Platform Threads",
    "grade": "Mod. 4 • Medium",
    "question": "What is the recommended replacement for <code>synchronized</code> around blocking I/O in Java 21 LTS?",
    "options": [
      "<code>volatile Object lock</code> around the socket call",
      "<code>Thread.yield()</code> inside an infinite loop",
      "<code>Executors.newFixedThreadPool(1)</code> wrapper",
      "<code>ReentrantLock</code> with <code>try / finally unlock()</code>"
    ],
    "answerIndex": 3,
    "explanation": "<p><code>ReentrantLock</code> lets Java 21 virtual threads unmount cleanly when blocking, whereas <code>synchronized</code> pins the OS carrier thread (until Java 24 / JEP 491).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Swap <code>synchronized</code> to <code>ReentrantLock</code> only where I/O or waits occur inside the lock.</p>"
  },
  {
    "id": "jvm_m4_m3",
    "topic": "Ch. 4: Virtual vs. Platform Threads",
    "grade": "Mod. 4 • Medium",
    "question": "You want to cap simultaneous calls to a fragile partner API at 10 when using virtual threads. What is the clean idiom?",
    "options": [
      "Spawn 1 VT per task guarded by <code>Semaphore(10)</code>.",
      "Pool exactly 10 virtual threads for the whole app.",
      "Wrap the partner call inside a static <code>synchronized</code>.",
      "Set <code>Thread.sleep(100)</code> before every outbound call."
    ],
    "answerIndex": 0,
    "explanation": "<p>Never pool virtual threads. Create one per task freely and guard scarce downstream capacity with a <code>Semaphore</code> bulkhead so waiting tasks unmount cleanly.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Pool scarce external resources (connections, permits), never virtual threads.</p>"
  },
  {
    "id": "jvm_m4_m4",
    "topic": "Ch. 4: Virtual vs. Platform Threads",
    "grade": "Mod. 4 • Medium",
    "question": "Why does <code>synchronized</code> around a 2-line in-memory counter update usually <em>not</em> cause a virtual-thread outage?",
    "options": [
      "Counters automatically migrate onto <code>ReentrantLock</code>.",
      "Java 21 skips monitors for primitive <code>int</code> fields.",
      "It runs in nanoseconds with no blocking inside.",
      "JFR hides pinning events shorter than 10 full seconds."
    ],
    "answerIndex": 2,
    "explanation": "<p>Pinning only hurts throughput when a virtual thread blocks (HTTP, SQL, sleep) while holding the monitor. Tiny non-blocking RAM updates release the carrier instantly.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Let <code>jdk.VirtualThreadPinned</code> guide lock rewrites; avoid needless churn.</p>"
  },
  {
    "id": "jvm_m5_m1",
    "topic": "Ch. 5: JIT Warmup & Container CPU Limits",
    "grade": "Mod. 5 • Medium",
    "question": "What does the <code>%</code> symbol next to a method in <code>-XX:+PrintCompilation</code> output indicate?",
    "options": [
      "On-Stack Replacement (loop switched mid-run)",
      "Percentage of CodeCache consumed by the class",
      "Method failed verification and ran interpreted",
      "Method was inlined by the PostgreSQL driver"
    ],
    "answerIndex": 0,
    "explanation": "<p>OSR compiles a hot loop while it is already executing and transfers control straight into the native machine code without waiting for the method to return.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Expect <code>%</code> OSR entries on long-running <code>main()</code> or batch processing loops.</p>"
  },
  {
    "id": "jvm_m5_m2",
    "topic": "Ch. 5: JIT Warmup & Container CPU Limits",
    "grade": "Mod. 5 • Medium",
    "question": "What does <code>made not entrant</code> next to a Tier 3 line in <code>PrintCompilation</code> mean?",
    "options": [
      "The method threw an uncaught runtime exception.",
      "The JVM unloaded the entire JAR from memory.",
      "New calls skip it for the newer Tier 4 version.",
      "The method was banned from running on GC threads."
    ],
    "answerIndex": 2,
    "explanation": "<p>Once C2 finishes compiling a faster Tier 4 version of <code>hotMix</code>, HotSpot marks the old Tier 3 entry <code>made not entrant</code> so future calls jump straight to C2.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Seeing <code>made not entrant</code> right after Tier 4 means healthy promotion, not an error.</p>"
  },
  {
    "id": "jvm_m5_m3",
    "topic": "Ch. 5: JIT Warmup & Container CPU Limits",
    "grade": "Mod. 5 • Medium",
    "question": "When is <code>-XX:TieredStopAtLevel=1</code> (C1-only, no C2) actually a reasonable choice?",
    "options": [
      "High-throughput API pods running for weeks straight",
      "ML or genomics batch jobs running for 6 hours",
      "Postgres servers executing heavy analytic joins",
      "Short CLI tools needing fast startup over peak ops"
    ],
    "answerIndex": 3,
    "explanation": "<p>C1-only skips C2 compile overhead for brisk startup, but in <code>WarmupLab.java</code> it permanently capped peak speed at ~472 vs. ~1,014 M ops/s.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Never leave C2 disabled on long-running backend services.</p>"
  },
  {
    "id": "jvm_m5_m4",
    "topic": "Ch. 5: JIT Warmup & Container CPU Limits",
    "grade": "Mod. 5 • Medium",
    "question": "Why did <code>WarmupLab.java</code> dip from 786 M ops/s (batch 1) down to 620 M ops/s (batch 2) before soaring to 1,014 M ops/s (batch 3)?",
    "options": [
      "G1GC triggered 12 full stop-the-world compactions.",
      "JIT compile threads briefly competed for CPU cores.",
      "The CPU dropped from 64-bit mode to 32-bit mode.",
      "JFR deleted the CodeCache between batch 1 and 2."
    ],
    "answerIndex": 1,
    "explanation": "<p>Background C1/C2 compilation and OSR transitions briefly steal CPU cycles during warmup before the fast Tier 4 native loop pays off in batch 3+.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always discard warmup batches before reporting throughput numbers.</p>"
  }
];
