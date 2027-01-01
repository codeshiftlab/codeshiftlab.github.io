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
    "explanation": "<p>In Java 21, generational ZGC was opt-in via <code>-XX:+ZGenerational</code>. It became the default in Java 23 (JEP 474), and non-generational mode was removed in Java 24 (JEP 490), making generational mode the sole ZGC implementation.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Track JVM flags across LTS upgrades; opt-in flags often become default or obsolete.</p>"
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
  },
  {
    "id": "jvm_m3_v1",
    "topic": "Ch. 3: HikariCP Sizing & Thread Parking",
    "grade": "Mod. 3 • Very Hard",
    "question": "In <code>PoolLab.java</code>, <code>oversized (pool=80)</code> logged <strong>0</strong> <code>tryAcquire</code> park events yet ran <strong>3x slower</strong> (p50 jumped 5 ms to 150 ms). Why did Hikari wait metrics look healthy?",
    "options": [
      "Threads never waited in Java; they collided inside the DB.",
      "JFR silently drops <code>ThreadPark</code> events above 50 threads.",
      "<code>pool=80</code> bypassed TLS verification on local sockets.",
      "Larger pools disable <code>Semaphore</code> fairness checks in Java."
    ],
    "answerIndex": 0,
    "explanation": "<p>With 80 connections for 80 workers, pool acquisition finished instantly (0 ms wait), shifting the entire queue onto database CPU/locks where contention stretched every query.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Zero acquire wait time is a blind spot unless paired with database active-session metrics.</p>"
  },
  {
    "id": "jvm_m3_v2",
    "topic": "Ch. 3: HikariCP Sizing & Thread Parking",
    "grade": "Mod. 3 • Very Hard",
    "question": "Your Kubernetes service scales from 6 pods to 48 pods during a morning spike, each configured with <code>maximumPoolSize=15</code>. Postgres has <code>max_connections=200</code>. What is the best architectural fix?",
    "options": [
      "Raise <code>connectionTimeout</code> to 2 minutes on every pod.",
      "Set <code>minimumIdle=15</code> so sockets stay permanently warm.",
      "Deploy PgBouncer (transaction pooling) or lower per-pod cap.",
      "Switch Postgres storage format from heap tables to GIN."
    ],
    "answerIndex": 2,
    "explanation": "<p>48 × 15 = 720 connections, blowing past Postgres's 200 cap. Multiplexing pods through PgBouncer (in transaction pooling mode) keeps Postgres backends small and fast.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Put PgBouncer between autoscaled fleets and Postgres instead of inflating <code>max_connections</code>.</p>"
  },
  {
    "id": "jvm_m3_v3",
    "topic": "Ch. 3: HikariCP Sizing & Thread Parking",
    "grade": "Mod. 3 • Very Hard",
    "question": "During a p99 incident, CPU is 15%, <code>jdk.JavaMonitorEnter</code> is 0, and <code>jdk.ThreadPark</code> spikes inside <code>ConcurrentBag.borrow</code>. Which follow-up JFR event shows <em>what</em> the active holders are stuck waiting on?",
    "options": [
      "<code>jdk.ClassLoad</code> (newly loaded framework classes)",
      "<code>jdk.Compilation</code> (JIT compiler queue duration)",
      "<code>jdk.ObjectAllocationSample</code> (heap allocation rate)",
      "<code>jdk.SocketRead</code> (slow SQL query or remote HTTP)"
    ],
    "answerIndex": 3,
    "explanation": "<p><code>ConcurrentBag.borrow</code> proves threads are starved for connections; inspecting <code>jdk.SocketRead</code> reveals whether the few lucky holders are blocked on Postgres or an external HTTP read.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Chain <code>ThreadPark</code> (who is waiting?) with <code>SocketRead</code> (what are holders waiting on?).</p>"
  },
  {
    "id": "jvm_m3_v4",
    "topic": "Ch. 3: HikariCP Sizing & Thread Parking",
    "grade": "Mod. 3 • Very Hard",
    "question": "In <code>PoolLab.java</code>, switching from <code>right (pool=8)</code> to <code>leak (pool=8 + 36 ms HTTP)</code> caused 190 of 400 requests to time out at 250 ms. Which metric jumped roughly <strong>4.6x</strong> in JFR?",
    "options": [
      "Young GC pause duration inside <code>jdk.GCPhasePause</code>",
      "Total <code>tryAcquire</code> wait time across <code>jdk.ThreadPark</code>",
      "Cumulative <code>byte[]</code> churn inside <code>ObjectAllocationSample</code>",
      "Safepoint cleanup duration inside <code>jdk.SafepointBegin</code>"
    ],
    "answerIndex": 1,
    "explanation": "<p>Total <code>tryAcquire</code> park wait soared from <strong>15.8 s</strong> (<code>146</code> parks) to <strong>73.3 s</strong> (<code>344</code> parks, ~4.6x higher), starving half the incoming burst past the 250 ms timeout.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Watch cumulative wait duration as well as timeout counts to spot brewing starvation before errors fire.</p>"
  },
  {
    "id": "jvm_m4_v1",
    "topic": "Ch. 4: Virtual vs. Platform Threads",
    "grade": "Mod. 4 • Very Hard",
    "question": "In <code>VirtualLab.java</code> (600 tasks, 25 ms I/O, 10 cores), why did <code>pinned</code> mode (<strong>1,711 ms</strong>) lose badly even to the old 100-thread <code>platform</code> pool (<strong>187 ms</strong>)?",
    "options": [
      "Platform threads disabled JFR sampling during execution.",
      "<code>synchronized</code> added a 1,500 ms startup warmup pause.",
      "Virtual threads force single-threaded GC pauses on macOS.",
      "Pinning capped concurrency to ~10 carriers vs. 100 threads."
    ],
    "answerIndex": 3,
    "explanation": "<p>100 platform threads finished 600 tasks in 6 waves (~187 ms). Pinning shrunk concurrency down to the ~10 OS carriers (~60 waves of 25 ms = ~1,711 ms).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> A pinned virtual-thread service on Java 21 can perform far worse than a bounded platform pool.</p>"
  },
  {
    "id": "jvm_m4_v2",
    "topic": "Ch. 4: Virtual vs. Platform Threads",
    "grade": "Mod. 4 • Very Hard",
    "question": "Which JFR evidence cleanly separates healthy virtual-thread scale from carrier pinning in Java 21?",
    "options": [
      "High <code>ObjectAllocationSample</code> with zero GC pauses",
      "Low <code>ThreadStart</code> count with zero <code>VirtualThreadPinned</code>",
      "Zero <code>jdk.SocketRead</code> events across a busy REST gateway",
      "High <code>jdk.JavaMonitorEnter</code> on every <code>synchronized</code> call"
    ],
    "answerIndex": 1,
    "explanation": "<p>In <code>VirtualLab.java</code>, healthy runs started only <code>15</code> OS threads total (vs. <code>104</code> for platform) and logged <code>0</code> <code>jdk.VirtualThreadPinned</code> events (vs. <code>600</code> when pinned).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Assert low <code>ThreadStart</code> and near-zero <code>VirtualThreadPinned</code> in staging load tests.</p>"
  },
  {
    "id": "jvm_m4_v3",
    "topic": "Ch. 4: Virtual vs. Platform Threads",
    "grade": "Mod. 4 • Very Hard",
    "question": "A legacy JDBC driver uses <code>synchronized</code> internally while reading sockets on Java 21 LTS. You cannot upgrade to Java 24 yet. What is the safest immediate step?",
    "options": [
      "Increase <code>maximumPoolSize</code> to 500 to hide the wait.",
      "Disable JFR recording so pinning events disappear.",
      "Upgrade the JDBC driver (most fixed it) or keep platform.",
      "Replace all Postgres queries with <code>Thread.yield()</code> loops."
    ],
    "answerIndex": 2,
    "explanation": "<p>Modern PostgreSQL/MySQL/Oracle JDBC drivers replaced internal <code>synchronized</code> blocks around I/O with <code>ReentrantLock</code> specifically for Java 21 virtual threads. Upgrade first, or stay on platform threads until verified pin-free.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Audit third-party libraries (JDBC, HTTP, logging) for Java 21 pinning before production rollout.</p>"
  },
  {
    "id": "jvm_m4_v4",
    "topic": "Ch. 4: Virtual vs. Platform Threads",
    "grade": "Mod. 4 • Very Hard",
    "question": "A service receives 5,000 concurrent requests that each run 50 ms of heavy CPU parsing followed by 5 ms of DB write. Why might switching to virtual threads give zero throughput gain?",
    "options": [
      "CPU cores stay saturated regardless of thread model.",
      "Virtual threads cannot execute database write statements.",
      "CPU-heavy loops emit <code>VirtualThreadPinned</code> on every line.",
      "<code>ForkJoinPool</code> refuses tasks slower than 10 ms each."
    ],
    "answerIndex": 0,
    "explanation": "<p>With 50 ms CPU vs. 5 ms I/O, the service is ~91% CPU-bound. Virtual threads only overlap I/O waits; adding more tasks cannot invent more physical CPU cores.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Measure CPU% vs. wait time before promising a virtual-thread speedup.</p>"
  },
  {
    "id": "jvm_m5_v1",
    "topic": "Ch. 5: JIT Warmup & Container CPU Limits",
    "grade": "Mod. 5 • Very Hard",
    "question": "A fresh autoscaled Spring Boot pod spikes p99 latency to 800 ms for its first 20 seconds, then settles flat at 18 ms with identical traffic. What is the cleanest fix?",
    "options": [
      "Disable C2 globally using <code>-XX:TieredStopAtLevel=1</code>.",
      "Send synthetic warmup calls before readiness turns true.",
      "Double HikariCP <code>maximumPoolSize</code> on newly booted pods.",
      "Force full GC pauses during startup using <code>jcmd GC.run</code>."
    ],
    "answerIndex": 1,
    "explanation": "<p>Hitting key read paths before the Kubernetes readiness probe passes warms classloading and promotes hot loops through Tier 3 to Tier 4 before real users arrive.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Warmup probes eliminate autoscaling cold-start spikes without sacrificing peak C2 speed.</p>"
  },
  {
    "id": "jvm_m5_v2",
    "topic": "Ch. 5: JIT Warmup & Container CPU Limits",
    "grade": "Mod. 5 • Very Hard",
    "question": "During a p99 incident, JFR shows low GC pauses, low allocation churn, 0 <code>ThreadPark</code> waits, and 0 <code>VirtualThreadPinned</code> events. Where should you look next?",
    "options": [
      "Re-run <code>ChurnLab</code> to shrink <code>StringBuilder</code> capacity.",
      "Lower <code>ReservedCodeCacheSize</code> down to 16 MB total.",
      "Replace all <code>ReentrantLock</code> calls with <code>synchronized</code>.",
      "Check pod <code>cgroup cpu.stat</code> for CFS throttling."
    ],
    "answerIndex": 3,
    "explanation": "<p>When all four in-JVM signals look spotless, periodic 80 to 100 ms stalls strongly point to external OS scheduling pauses such as Kubernetes CFS CPU throttling.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Check the container layer whenever JFR shows silent gaps with zero JVM stalls.</p>"
  },
  {
    "id": "jvm_m5_v3",
    "topic": "Ch. 5: JIT Warmup & Container CPU Limits",
    "grade": "Mod. 5 • Very Hard",
    "question": "In <code>WarmupLab.java</code>, switching from <code>c1only</code> (472 M ops/s) to default <code>tiered</code> (1,014 M ops/s) gave a 2.15x jump. Why is removing <code>limits.cpu</code> (keeping <code>requests.cpu</code>) often preferred for latency-sensitive pods?",
    "options": [
      "Spare node CPU absorbs brief JIT/GC bursts smoothly.",
      "Removing CPU limits doubles RAM heap size automatically.",
      "Kubernetes disables C2 whenever CPU limits are unset.",
      "It turns off CFS completely across every Linux kernel."
    ],
    "answerIndex": 0,
    "explanation": "<p><code>requests.cpu</code> still guarantees fair CPU share under node contention, while removing a tight <code>limits.cpu</code> prevents artificial 90 ms freezes during brief GC, JIT, or traffic bursts.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Test removing tight CPU limits carefully against node noisy-neighbor policies.</p>"
  },
  {
    "id": "jvm_m5_v4",
    "topic": "Ch. 5: JIT Warmup & Container CPU Limits",
    "grade": "Mod. 5 • Very Hard",
    "question": "A service ran smoothly for days, then suddenly spiked CPU after loading a new plugin class that changed a previously monomorphic call site into megamorphic. What JIT mechanism likely triggered?",
    "options": [
      "A <code>CodeCache</code> upgrade from C1 directly to C2.",
      "A permanent lock pin on <code>ForkJoinPool</code> carriers.",
      "C2 deoptimization invalidating its inlining assumption.",
      "A G1GC downgrade back to the legacy Serial collector."
    ],
    "answerIndex": 2,
    "explanation": "<p>C2 speculatively inlines the single common implementation at a call site. When a new subclass appears, the guard fails and triggers deoptimization back to Tier 0 for re-profiling.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Rare deopts settle quickly; investigate only repeated deoptimization loops.</p>"
  }
];
