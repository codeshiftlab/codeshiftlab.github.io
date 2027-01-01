// JVM Performance & Profiling - Study Guide
// Note: chapter = 1 corresponds to Module 01 (m01-jfr-jmc-g1gc-zgc.html)
window.QUIZ_STUDY_GUIDE = [
  {
    chapter: 1,
    level: "beginner",
    title: "1.1 The Latency Ladder & How JFR Works",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Fix architecture and slow SQL queries first; only tune the JVM and garbage collector after JFR proves your Java process is actually where the time is going.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>JVM</strong> (Java Virtual Machine: executes bytecode &amp; manages heap memory)</span>
        <span class="term-chip">&middot; <strong>JFR</strong> (Java Flight Recorder: built-in ~1% CPU profiler inside OpenJDK)</span>
        <span class="term-chip">&middot; <strong>JMC</strong> (JDK Mission Control: desktop GUI to open &amp; analyze <code>.jfr</code> files)</span>
        <span class="term-chip">&middot; <strong>STW</strong> (Stop-The-World pause: brief freeze while GC moves references)</span>
      </div>

      <h4>The Latency Ladder (Always Fix Top-Down)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 164" width="640" height="164" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five-rung latency ladder ordering fixes from architecture and database down to JVM and OS">
          <defs>
            <marker id="jvmLadArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#003366"/>
            </marker>
          </defs>
          <rect x="20" y="10" width="416" height="24" rx="4" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.3"/>
          <text x="34" y="26" font-size="8.6" font-weight="700" fill="#1c5b2a">1. Architecture &amp; Data Model</text>
          <text x="424" y="26" text-anchor="end" font-size="7.6" fill="#334155">Pull vs push, caching, N+1 removal (10x-100x)</text>

          <rect x="20" y="40" width="416" height="24" rx="4" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.2"/>
          <text x="34" y="56" font-size="8.6" font-weight="700" fill="#1c5b2a">2. Database &amp; SQL</text>
          <text x="424" y="56" text-anchor="end" font-size="7.6" fill="#334155">Missing indexes, locks, HikariCP pool size</text>

          <rect x="20" y="70" width="416" height="24" rx="4" fill="#eef3f8" stroke="#003366" stroke-width="1.2"/>
          <text x="34" y="86" font-size="8.6" font-weight="700" fill="#003366">3. App Code &amp; Concurrency</text>
          <text x="424" y="86" text-anchor="end" font-size="7.6" fill="#334155">Hot loops, synchronized locks, huge temp arrays</text>

          <rect x="20" y="100" width="416" height="24" rx="4" fill="#fef6df" stroke="#b45309" stroke-width="1.3"/>
          <text x="34" y="116" font-size="8.6" font-weight="700" fill="#8f5600">4. JVM &amp; Garbage Collection</text>
          <text x="424" y="116" text-anchor="end" font-size="7.6" fill="#334155">G1GC vs ZGC, STW pauses hitting p99 / max</text>

          <rect x="20" y="130" width="416" height="24" rx="4" fill="#f1f5f9" stroke="#475569" stroke-width="1.2"/>
          <text x="34" y="146" font-size="8.6" font-weight="700" fill="#334155">5. OS, Network &amp; Containers</text>
          <text x="424" y="146" text-anchor="end" font-size="7.6" fill="#475569">Docker CPU throttling, swap, disk IOPS</text>

          <rect x="454" y="16" width="168" height="132" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="538" y="37" text-anchor="middle" font-size="8.8" font-weight="700" fill="#003366">Why JFR Is Safe</text>
          <text x="466" y="57" font-size="7.6" fill="#334155">Built directly into OpenJDK</text>
          <text x="466" y="71" font-size="7.6" fill="#334155">with a tiny ring buffer:</text>
          <text x="466" y="90" font-size="7.8" font-weight="700" fill="#1c5b2a">settings=default (~1% CPU)</text>
          <text x="466" y="106" font-size="7.8" font-weight="700" fill="#8f5600">settings=profile (short debug)</text>
          <text x="466" y="128" font-size="7.2" fill="#475569">Records CPU, I/O, GC, locks,</text>
          <text x="466" y="140" font-size="7.2" fill="#475569">and allocations in one .jfr file.</text>
        </svg>
      </div>

      <ul>
        <li><strong>Low-overhead flight recorder:</strong> Like an airplane black box, JFR runs inside the JVM itself and writes compact binary events into an in-memory buffer before flushing to a <code>.jfr</code> file.</li>
        <li><strong>Two built-in presets:</strong> Use <code>settings=default</code> for safe always-on production captures (~1% CPU), and <code>settings=profile</code> during local load tests or short incidents for richer allocation and lock traces.</li>
      </ul>

      <table class="guide-table">
        <tr><th>JFR Setting</th><th>Overhead</th><th>Best For</th></tr>
        <tr><td><code>settings=default</code></td><td>~1% CPU</td><td>Always-on or production captures</td></tr>
        <tr><td><code>settings=profile</code></td><td>Slightly higher</td><td>Local load tests and short incident captures</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Tuning GC Before Measuring):</strong> If JFR shows threads stuck in <code>jdk.SocketRead</code> on port <code>5432</code> while <code>jdk.GCPhasePause</code> is 2 ms, switching from G1GC to ZGC will fix zero milliseconds of user latency.</div>

      <h4>How to Verify It</h4>
      <pre><code>jps -l
jcmd &lt;PID&gt; JFR.start name=test duration=20s settings=profile filename=run.jfr</code></pre>
    `,
    tip: "Record a .jfr file first, then decide which rung of the latency ladder actually needs work.",
    selfCheck: [
      { q: "Why should architecture and SQL indexes usually be checked before JVM GC flags?", a: "Fixing an N+1 query or missing index routinely yields 10x to 100x gains, whereas GC tuning usually only shaves tail pauses once the DB and app code are healthy." },
      { q: "Which JFR preset is safest for always-on production recording?", a: "settings=default (~1% CPU overhead). Reserve settings=profile for local load tests or brief incident captures." },
      { q: "Where does a .jfr file come from on Java 21?", a: "Directly from the built-in Java Flight Recorder inside OpenJDK (no external agent JAR required)." }
    ]
  },
  {
    chapter: 1,
    level: "beginner",
    title: "1.2 JFR Event Decoder & the 4-Step Triage Recipe",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> You do not need to memorize all 100+ JFR event types; reading just 8 core events in order (Summary &rarr; I/O waits &rarr; GC pauses &rarr; CPU &amp; locks) pinpoints almost every real-world Java slowdown.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>HikariCP</strong> (popular JDBC database connection pool in Spring Boot)</span>
        <span class="term-chip">&middot; <strong>JIT</strong> (Just-In-Time compiler turning hot bytecode into native machine code)</span>
        <span class="term-chip">&middot; <strong>ISO-8601 duration</strong> (<code>PT0.004S</code> = 4 ms; <code>PT1.2S</code> = 1,200 ms)</span>
      </div>

      <h4>The 4-Step Triage Workflow</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 94" width="640" height="94" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four-step JFR triage flow from summary to socket waits, GC pauses, and CPU or locks">
          <defs>
            <marker id="jvmTriArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#003366"/>
            </marker>
          </defs>
          <rect x="10" y="18" width="136" height="58" rx="5" fill="#eef3f8" stroke="#003366" stroke-width="1.3"/>
          <text x="78" y="38" text-anchor="middle" font-size="8.2" font-weight="700" fill="#003366">1. jfr summary</text>
          <text x="78" y="53" text-anchor="middle" font-size="7" fill="#334155">Top 3 event types</text>
          <text x="78" y="65" text-anchor="middle" font-size="6.8" fill="#475569">by count &amp; size</text>

          <line class="anim-flow" x1="146" y1="47" x2="170" y2="47" stroke="#003366" stroke-width="1.5" marker-end="url(#jvmTriArr)"/>

          <rect x="174" y="18" width="136" height="58" rx="5" fill="#dbeafe" stroke="#003366" stroke-width="1.3"/>
          <text x="242" y="38" text-anchor="middle" font-size="8.2" font-weight="700" fill="#003366">2. Socket / I/O</text>
          <text x="242" y="53" text-anchor="middle" font-size="7" fill="#334155">jdk.SocketRead</text>
          <text x="242" y="65" text-anchor="middle" font-size="6.8" fill="#475569">port 5432 = Postgres</text>

          <line class="anim-flow" x1="310" y1="47" x2="334" y2="47" stroke="#003366" stroke-width="1.5" marker-end="url(#jvmTriArr)"/>

          <rect x="338" y="18" width="136" height="58" rx="5" fill="#fef6df" stroke="#b45309" stroke-width="1.3"/>
          <text x="406" y="38" text-anchor="middle" font-size="8.2" font-weight="700" fill="#8f5600">3. GC Pauses</text>
          <text x="406" y="53" text-anchor="middle" font-size="7" fill="#334155">jdk.GCPhasePause</text>
          <text x="406" y="65" text-anchor="middle" font-size="6.8" fill="#475569">&gt;50 ms hurts p99</text>

          <line class="anim-flow" x1="474" y1="47" x2="498" y2="47" stroke="#003366" stroke-width="1.5" marker-end="url(#jvmTriArr)"/>

          <rect x="502" y="18" width="128" height="58" rx="5" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.3"/>
          <text x="566" y="38" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1c5b2a">4. CPU &amp; Locks</text>
          <text x="566" y="53" text-anchor="middle" font-size="7" fill="#334155">ExecutionSample</text>
          <text x="566" y="65" text-anchor="middle" font-size="6.8" fill="#475569">MonitorEnter / Park</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Category</th><th>Event Name</th><th>Plain-English Question</th><th>Red Flag</th></tr>
        <tr><td><strong>DB / API I/O</strong></td><td><code>jdk.SocketRead</code></td><td>Waiting on Postgres or HTTP?</td><td>Long waits on port <code>5432</code> or <code>443</code></td></tr>
        <tr><td><strong>GC Pauses</strong></td><td><code>jdk.GCPhasePause</code></td><td>Is GC freezing Java threads?</td><td>Frequent pauses &gt; <code>50 ms</code></td></tr>
        <tr><td><strong>CPU Hotspots</strong></td><td><code>jdk.ExecutionSample</code></td><td>Is Java code burning CPU?</td><td>Same method repeating at top of stack</td></tr>
        <tr><td><strong>Allocations</strong></td><td><code>jdk.ObjectAllocationSample</code></td><td>What creates tons of garbage?</td><td>High MB/s churn forcing frequent GC</td></tr>
        <tr><td><strong>Sync Locks</strong></td><td><code>jdk.JavaMonitorEnter</code></td><td>Fighting over <code>synchronized</code>?</td><td>Threads queuing single-file</td></tr>
        <tr><td><strong>Pools / Queues</strong></td><td><code>jdk.ThreadPark</code></td><td>Waiting on HikariCP or pool?</td><td>Starved DB connection pool</td></tr>
        <tr><td><strong>Exceptions</strong></td><td><code>jdk.JavaExceptionThrow</code></td><td>Throwing in hot loops?</td><td>Thousands/sec building stack traces</td></tr>
        <tr><td><strong>System CPU</strong></td><td><code>jdk.CPULoad</code></td><td>JVM busy, or another process?</td><td>High <code>machineTotal</code>, low <code>jvmUser</code></td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Mac Homebrew <code>jfr</code> Not on PATH):</strong> On macOS, <code>jfr</code> often lives at <code>/opt/homebrew/opt/openjdk@21/bin/jfr</code> (or <code>/opt/homebrew/opt/openjdk/bin/jfr</code>) even when <code>jps</code> and <code>jcmd</code> work directly.</div>

      <h4>How to Verify It</h4>
      <pre><code>jfr summary run.jfr
jfr print --events jdk.GCPhasePause run.jfr | head -n 40</code></pre>
    `,
    tip: "When reading jdk.CPULoad, compare jvmUser vs. machineTotal: high machineTotal with low jvmUser usually means Postgres (or another container) is eating the CPU, not Java.",
    selfCheck: [
      { q: "Which JFR event usually reveals HikariCP connection-pool exhaustion?", a: "jdk.ThreadPark, which fires when threads park waiting for a resource like a DB connection or queue slot." },
      { q: "What does duration = PT0.004S mean in jfr print output?", a: "4 milliseconds (ISO-8601 seconds notation: 0.004 seconds)." },
      { q: "Why is jdk.JavaExceptionThrow worth checking even when errors are caught silently?", a: "Constructing exception stack traces is expensive; throwing thousands per second burns hidden CPU." }
    ]
  },
  {
    chapter: 1,
    level: "intermediate",
    title: "1.3 G1GC vs. Generational ZGC (Java 21+)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> G1GC is Java's balanced default delivering higher raw throughput with occasional multi-millisecond freezes, while Generational ZGC does nearly all work concurrently so pauses stay sub-millisecond in exchange for extra CPU and heap headroom.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>G1GC</strong> (Garbage-First GC: default collector since Java 9)</span>
        <span class="term-chip">&middot; <strong>Generational ZGC</strong> (low-pause concurrent GC; opt-in <code>-XX:+ZGenerational</code> in Java 21, default in Java 23 via JEP 474, only mode in Java 24 via JEP 490)</span>
        <span class="term-chip">&middot; <strong>Colored pointers / load barriers</strong> (ZGC metadata letting objects move while threads keep running)</span>
        <span class="term-chip">&middot; <strong>Allocation stall</strong> (thread briefly paused when GC cannot free memory fast enough)</span>
      </div>

      <h4>How Their Pauses Feel on a Timeline</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 138" width="640" height="138" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparing G1GC longer occasional stop-the-world pauses against Generational ZGC sub-millisecond concurrent pauses">
          <!-- G1GC lane -->
          <rect x="12" y="12" width="616" height="52" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.2"/>
          <text x="24" y="29" font-size="8.6" font-weight="700" fill="#8f5600">G1GC (default): Higher throughput, occasional STW pauses</text>
          <line x1="28" y1="47" x2="612" y2="47" stroke="#1c5b2a" stroke-width="5"/>
          <rect x="150" y="37" width="18" height="20" fill="#a61b1b"/><text x="159" y="34" text-anchor="middle" font-size="6.4" font-weight="700" fill="#a61b1b">3 ms</text>
          <rect x="330" y="37" width="24" height="20" fill="#a61b1b"/><text x="342" y="34" text-anchor="middle" font-size="6.4" font-weight="700" fill="#a61b1b">4.7 ms</text>
          <rect x="510" y="37" width="16" height="20" fill="#a61b1b"/><text x="518" y="34" text-anchor="middle" font-size="6.4" font-weight="700" fill="#a61b1b">2 ms</text>

          <!-- ZGC lane -->
          <rect x="12" y="74" width="616" height="52" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.2"/>
          <text x="24" y="91" font-size="8.6" font-weight="700" fill="#1c5b2a">Generational ZGC: Concurrent work, sub-ms pauses (needs more CPU &amp; heap headroom)</text>
          <line x1="28" y1="109" x2="612" y2="109" stroke="#1c5b2a" stroke-width="5"/>
          <rect x="110" y="101" width="4" height="16" fill="#003366"/>
          <rect x="180" y="101" width="4" height="16" fill="#003366"/>
          <rect x="260" y="101" width="4" height="16" fill="#003366"/>
          <rect x="340" y="101" width="4" height="16" fill="#003366"/>
          <rect x="420" y="101" width="4" height="16" fill="#003366"/>
          <rect x="500" y="101" width="4" height="16" fill="#003366"/>
          <text x="340" y="99" text-anchor="middle" font-size="6.6" font-weight="700" fill="#003366">&lt; 1 ms (max 0.709 ms at 2 GB heap!)</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Dimension</th><th>G1GC (<code>-XX:+UseG1GC</code>)</th><th>Generational ZGC (<code>-XX:+UseZGC -XX:+ZGenerational</code>)</th></tr>
        <tr><td><strong>Throughput</strong></td><td>Higher (less barrier CPU overhead)</td><td>Slightly lower (concurrent GC threads + load barriers)</td></tr>
        <tr><td><strong>Max pause time</strong></td><td>Milliseconds (scales with live set to copy)</td><td>Sub-millisecond (nearly independent of heap size)</td></tr>
        <tr><td><strong>Heap headroom</strong></td><td>Works comfortably in smaller heaps</td><td>Prefers extra headroom to avoid allocation stalls</td></tr>
        <tr><td><strong>Best fit</strong></td><td>Most web APIs, batch jobs, tighter containers</td><td>Large heaps, strict p99 / p99.9 latency SLOs</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Tiny Heap With ZGC):</strong> In our local Mac mini run, Generational ZGC hit a <code>4.036 ms</code> spike on a tight <code>1 GB</code> heap under heavy churn, yet dropped to <strong><code>0.709 ms</code></strong> once given <code>2 GB</code> headroom. Always size heap carefully before switching!</div>

      <h4>How to Verify It</h4>
      <pre><code>java -Xms2g -Xmx2g -XX:+UseG1GC -Xlog:gc* -version | head -n 5
java -Xms2g -Xmx2g -XX:+UseZGC -XX:+ZGenerational -Xlog:gc* -version | head -n 5

# Spot ZGC allocation stalls on a tight 1 GB heap
java -Xms1g -Xmx1g -XX:+UseZGC -XX:+ZGenerational -Xlog:gc* jvm/lab/GcLab.java | grep -i stall</code></pre>
    `,
    tip: "Start with G1GC; switch to Generational ZGC only when JFR proves GC pauses are hurting your real p99/max SLO and you have CPU and heap headroom to trade.",
    selfCheck: [
      { q: "Why does Generational ZGC keep max pause times tiny even on huge heaps?", a: "It relocates objects concurrently while app threads run, using colored pointers and load barriers instead of freezing all threads during compaction." },
      { q: "Why can G1GC outperform ZGC on raw requests per second?", a: "G1GC spends less steady-state CPU on concurrent barriers and background GC threads, leaving more cycles for application code." },
      { q: "What happens if ZGC runs on a heap that is too small for the allocation rate?", a: "Application threads hit allocation stalls waiting for concurrent GC to free memory, spiking max latency just like a stop-the-world pause." }
    ]
  },
  {
    chapter: 1,
    level: "intermediate",
    title: "1.4 Hands-On Local Lab: Run GcLab.java (G1GC vs. ZGC)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Run one zero-dependency Java 21 file twice (once with G1GC, once with Generational ZGC) to generate two real <code>.jfr</code> recordings you can inspect side by side in JDK Mission Control.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>-Xms2g -Xmx2g</code></strong> (fixes starting &amp; max heap at 2 GB for fair comparison)</span>
        <span class="term-chip">&middot; <strong><code>dumponexit=true</code></strong> (auto-saves the <code>.jfr</code> file when the program finishes)</span>
      </div>

      <h4>Real Measured Results (Apple Silicon Mac Mini, OpenJDK 21 LTS, 2 GB Heap)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 134" width="640" height="134" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Measured GcLab.java Java 21 benchmark comparing G1GC versus Generational ZGC on throughput and max pause latency">
          <!-- Throughput -->
          <rect x="12" y="12" width="300" height="110" rx="6" fill="#fff" stroke="#cbd5e1"/>
          <text x="162" y="30" text-anchor="middle" font-size="8.6" font-weight="700" fill="#003366">Throughput (150K reqs, 2 GB heap)</text>
          <text x="26" y="56" font-size="8" font-weight="700" fill="#1c5b2a">G1GC</text>
          <rect x="78" y="44" width="218" height="20" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="187" y="58" text-anchor="middle" font-size="7.6" font-weight="700" fill="#1c5b2a">238,854 req/s (628 ms)</text>
          <text x="26" y="92" font-size="8" font-weight="700" fill="#003366">Gen ZGC</text>
          <rect x="78" y="80" width="134" height="20" rx="3" fill="#eef3f8" stroke="#003366"/>
          <text x="145" y="94" text-anchor="middle" font-size="7.6" font-weight="700" fill="#003366">147,783 req/s (1,015 ms)</text>
          <text x="162" y="114" text-anchor="middle" font-size="7.1" fill="#475569">G1GC delivered 1.62x higher raw throughput</text>

          <!-- Max Latency Spike -->
          <rect x="328" y="12" width="300" height="110" rx="6" fill="#fff" stroke="#cbd5e1"/>
          <text x="478" y="30" text-anchor="middle" font-size="8.6" font-weight="700" fill="#003366">Worst-Case Latency Spike (max ms)</text>
          <text x="342" y="56" font-size="8" font-weight="700" fill="#a61b1b">G1GC</text>
          <rect x="394" y="44" width="216" height="20" rx="3" fill="#fef2f2" stroke="#dc2626"/>
          <text x="502" y="58" text-anchor="middle" font-size="7.6" font-weight="700" fill="#991b1b">4.713 ms (55 GC pauses)</text>
          <text x="342" y="92" font-size="8" font-weight="700" fill="#1c5b2a">Gen ZGC</text>
          <rect x="394" y="80" width="32" height="20" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="434" y="94" font-size="7.6" font-weight="700" fill="#1c5b2a">0.709 ms (sub-ms!)</text>
          <text x="478" y="114" text-anchor="middle" font-size="7.1" fill="#1c5b2a">Gen ZGC cut max spike by 6.6x!</text>
        </svg>
      </div>

      <h4>Copy-Paste Commands to Run Locally</h4>
      <pre><code># 1. Run GcLab with G1GC and record g1gc.jfr
java -Xms2g -Xmx2g -XX:+UseG1GC \\
  -XX:StartFlightRecording=filename=g1gc.jfr,settings=profile,dumponexit=true \\
  jvm/lab/GcLab.java

# 2. Run GcLab with Generational ZGC (Java 21) and record zgc.jfr
#    (Default in Java 23 via JEP 474; omit -XX:+ZGenerational on Java 23+,
#     as non-generational mode was removed in Java 24 via JEP 490.)
java -Xms2g -Xmx2g -XX:+UseZGC -XX:+ZGenerational \\
  -XX:StartFlightRecording=filename=zgc.jfr,settings=profile,dumponexit=true \\
  jvm/lab/GcLab.java

# 3. Quick CLI comparison
jfr summary g1gc.jfr | grep -E "GCPhasePause|GarbageCollection"
jfr summary zgc.jfr  | grep -E "GCPhasePause|GarbageCollection"</code></pre>

      <table class="guide-table">
        <tr><th>Heap / Collector</th><th>Throughput</th><th>p50</th><th>p95</th><th>p99</th><th>max</th></tr>
        <tr><td><strong>2 GB · G1GC</strong></td><td><code>238,854 req/s</code></td><td><code>0.003 ms</code></td><td><code>0.006 ms</code></td><td><code>0.017 ms</code></td><td><code>4.713 ms</code></td></tr>
        <tr><td><strong>2 GB · Gen ZGC</strong></td><td><code>147,783 req/s</code></td><td><code>0.005 ms</code></td><td><code>0.012 ms</code></td><td><code>0.026 ms</code></td><td><strong><code>0.709 ms</code></strong></td></tr>
        <tr><td><strong>1 GB · Gen ZGC</strong> (tight!)</td><td><code>133,929 req/s</code></td><td><code>0.006 ms</code></td><td><code>0.016 ms</code></td><td><code>0.029 ms</code></td><td><code>4.036 ms</code> (stall)</td></tr>
      </table>

      <p style="font-size:0.86rem;color:var(--muted);margin-top:8px;"><strong>Benchmark scope note:</strong> <code>GcLab.java</code> is intentionally single-threaded and zero-dependency so you can see GC pause behavior in ~1 second without setup. Treat these ratios as directional intuition rather than a multi-threaded JMH throughput benchmark.</p>

      <h4>Do This &amp; Observe (2 Quick Experiments)</h4>
      <ul>
        <li><strong>Tight heap vs. headroom:</strong> Run Gen ZGC with <code>-Xms1g -Xmx1g</code> vs. <code>-Xms2g -Xmx2g</code> and add <code>-Xlog:gc*</code>. Watch for <code>Allocation Stall</code> lines appearing when heap headroom shrinks.</li>
        <li><strong>G1GC humongous cliff:</strong> In a local copy of <code>GcLab.java</code>, change <code>CHURN_KB_PER_REQ</code> from <code>256</code> to <code>600</code> (above 50% of a default 1 MB G1 region on a 2 GB heap) and re-run with <code>-XX:+UseG1GC -Xlog:gc*</code> to watch humongous allocations reshape pause frequency.</li>
      </ul>

      <div class="callout-watchout"><strong>Common Trap (Do Not Commit <code>.jfr</code> Files):</strong> JFR recordings are big binary files (tens of MB). Add <code>*.jfr</code> to <code>.gitignore</code> and only commit lightweight PNG screenshots if you want visuals in Git.</div>

      <h4>How to Verify It</h4>
      <pre><code># Install JDK Mission Control on macOS if not installed yet:
brew install --cask jdk-mission-control
open -a "JDK Mission Control" g1gc.jfr zgc.jfr</code></pre>
    `,
    tip: "Always fix -Xms and -Xmx to the same value when comparing two collectors so heap-resizing noise does not distort pause timings.",
    selfCheck: [
      { q: "Why did Generational ZGC jump from 0.709 ms max at 2 GB heap to 4.036 ms at 1 GB heap?", a: "Under heavy 256 KB/req churn, 1 GB left too little free headroom for concurrent GC, causing an allocation stall." },
      { q: "What flag do you drop when running Generational ZGC on Java 23 or newer?", a: "-XX:+ZGenerational: generational mode became ZGC's default in Java 23 (JEP 474), and non-generational mode was removed in Java 24 (JEP 490)." },
      { q: "Why does GcLab.java keep a 250 MB LIVE_CACHE reachable during the benchmark?", a: "Without long-lived objects in old generation, GC would barely have to mark anything and the test would hide real-world collector behavior." }
    ]
  },
  {
    chapter: 1,
    level: "beginner",
    title: "1.5 JDK Mission Control (JMC) Walkthrough & Screenshot Guide",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> When you open <code>g1gc.jfr</code> and <code>zgc.jfr</code> in JDK Mission Control, just check 4 tabs (Automated Analysis, Garbage Collections, Memory, and Method Profiling) to visually spot what your numbers showed.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>TLAB</strong> (Thread-Local Allocation Buffer: small fast per-thread RAM chunk)</span>
        <span class="term-chip">&middot; <strong>Automated Analysis</strong> (JMC's score-ranked summary flagging red/yellow issues)</span>
      </div>

      <h4>4 JMC Tabs to Check (and Exact Screenshots to Capture)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 120" width="640" height="120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four JDK Mission Control tabs highlighting what to inspect and which screenshots to save">
          <rect x="10" y="14" width="146" height="92" rx="6" fill="#eef3f8" stroke="#003366" stroke-width="1.2"/>
          <text x="83" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#003366">Tab 1: Auto Analysis</text>
          <text x="83" y="54" text-anchor="middle" font-size="7" fill="#334155">Start here! Red/amber</text>
          <text x="83" y="67" text-anchor="middle" font-size="7" fill="#334155">cards rank GC, CPU,</text>
          <text x="83" y="80" text-anchor="middle" font-size="7" fill="#334155">and lock findings.</text>
          <text x="83" y="96" text-anchor="middle" font-size="6.5" font-weight="700" fill="#1c5b2a">Shot 1: jmc-overview.png</text>

          <rect x="168" y="14" width="146" height="92" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.2"/>
          <text x="241" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#8f5600">Tab 2: GC &amp; Pauses</text>
          <text x="241" y="54" text-anchor="middle" font-size="7" fill="#334155">Compare longest pause</text>
          <text x="241" y="67" text-anchor="middle" font-size="7" fill="#334155">&amp; pause count in g1gc</text>
          <text x="241" y="80" text-anchor="middle" font-size="7" fill="#334155">vs. zgc side by side.</text>
          <text x="241" y="96" text-anchor="middle" font-size="6.5" font-weight="700" fill="#8f5600">Shot 2: jmc-gc-compare.png</text>

          <rect x="326" y="14" width="146" height="92" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.2"/>
          <text x="399" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#1c5b2a">Tab 3: Memory / TLAB</text>
          <text x="399" y="54" text-anchor="middle" font-size="7" fill="#334155">Shows byte[] churn in</text>
          <text x="399" y="67" text-anchor="middle" font-size="7" fill="#334155">simulateRequest() driving</text>
          <text x="399" y="80" text-anchor="middle" font-size="7" fill="#334155">all GC cycles.</text>
          <text x="399" y="96" text-anchor="middle" font-size="6.5" font-weight="700" fill="#1c5b2a">Shot 3: jmc-alloc.png</text>

          <rect x="484" y="14" width="146" height="92" rx="6" fill="#f1f5f9" stroke="#475569" stroke-width="1.2"/>
          <text x="557" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#334155">Tab 4: Method / Locks</text>
          <text x="557" y="54" text-anchor="middle" font-size="7" fill="#334155">In real Spring Boot apps,</text>
          <text x="557" y="67" text-anchor="middle" font-size="7" fill="#334155">spots hot loops, SocketRead,</text>
          <text x="557" y="80" text-anchor="middle" font-size="7" fill="#334155">and lock contention.</text>
          <text x="557" y="96" text-anchor="middle" font-size="6.5" font-weight="700" fill="#475569">(Optional bonus shot)</text>
        </svg>
      </div>

      <h4>Real Side-by-Side JMC Capture: <code>zgc.jfr</code> vs. <code>g1gc.jfr</code></h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/jmc-gc-compare.jpg" alt="JDK Mission Control side-by-side Garbage Collections view comparing zgc.jfr microseconds pauses against g1gc.jfr milliseconds pauses" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>
      <p class="fig-caption">Look closely at the <strong>Longest Pause</strong> units! Left (<code>zgc.jfr</code>): <strong>2.3 to 16.4 &micro;s</strong> (microseconds, axis cap <code>25 &micro;s</code>). Right (<code>g1gc.jfr</code>): <strong>1.44 to 20.93 ms</strong> (milliseconds, axis cap <code>20 ms</code>): roughly <strong>1,000x shorter</strong> GC phase pauses under Generational ZGC! <em>(Note: these JFR screenshots show raw <code>jdk.GCPhasePause</code> durations from a separate capture, whereas the table in §1.4 reports end-to-end <code>simulateRequest()</code> latency measured by <code>System.nanoTime()</code> inside <code>GcLab.java</code>.)</em></p>

      <h4>Real JMC Memory View: <code>g1gc.jfr</code> vs. <code>zgc.jfr</code> Side by Side</h4>
      <div class="svg-wrap" style="padding:8px;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;">
        <div>
          <div style="font-family:var(--mono);font-size:0.7rem;font-weight:600;color:#8f5600;margin-bottom:4px;text-align:center;">G1GC (g1gc.jfr) &middot; Thick STW bars</div>
          <img src="img/jmc-alloc.jpg" alt="JDK Mission Control Memory tab for g1gc.jfr showing 32.3 GiB byte[] churn and thick orange GC bars" style="display:block;width:100%;height:auto;border-radius:6px;" />
        </div>
        <div>
          <div style="font-family:var(--mono);font-size:0.7rem;font-weight:600;color:#1c5b2a;margin-bottom:4px;text-align:center;">Gen ZGC (zgc.jfr) &middot; Faint hairline pauses</div>
          <img src="img/jmc-alloc-zgc.jpg" alt="JDK Mission Control Memory tab for zgc.jfr showing thin concurrent GC hairlines and higher free heap headroom" style="display:block;width:100%;height:auto;border-radius:6px;" />
        </div>
      </div>
      <p class="fig-caption">Both collectors deal with the exact same <code>byte[]</code> churn (<code>32.3 GiB</code> total in <code>g1gc.jfr</code>), yet notice the difference: G1GC draws thick orange stop-the-world walls, while Generational ZGC shows faint concurrent hairlines and keeps extra heap headroom (~512 MiB to 1.5 GiB) to stay ahead of allocation.</p>

      <table class="guide-table">
        <tr><th>Screenshot File</th><th>Open Which Recording?</th><th>Status</th></tr>
        <tr><td><code>jvm/img/jmc-gc-compare.jpg</code></td><td><code>zgc.jfr</code> vs <code>g1gc.jfr</code></td><td><strong>Embedded above!</strong> Garbage Collections (&micro;s vs ms)</td></tr>
        <tr><td><code>jvm/img/jmc-alloc.jpg</code></td><td><code>g1gc.jfr</code></td><td><strong>Embedded above!</strong> Memory tab (<code>32.3 GiB byte[]</code> churn)</td></tr>
        <tr><td><code>jvm/img/jmc-alloc-zgc.jpg</code></td><td><code>zgc.jfr</code></td><td><strong>Embedded above!</strong> Memory tab (concurrent hairlines)</td></tr>
        <tr><td><code>jvm/img/jmc-overview.png</code></td><td><code>g1gc.jfr</code></td><td><em>Optional:</em> Automated Analysis Results (score cards)</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Confusing Total GC Count With Pause Pain):</strong> In our 2 GB run, ZGC emitted <strong>163</strong> <code>jdk.GCPhasePause</code> events vs. G1GC's <strong>55</strong>, yet ZGC's worst spike was <strong>6.6x smaller</strong>! Always read pause <em>duration</em> (p99/max), not raw event count.</div>

      <h4>How to Verify It</h4>
      <pre><code># Drop captured PNGs into devquiz/jvm/img/ and we will embed them cleanly right here!
ls -la jvm/img/</code></pre>
    `,
    tip: "On any JMC investigation, read duration distributions (max, p99) before event counts: many tiny 0.2 ms pauses feel invisible compared to one 50 ms freeze.",
    selfCheck: [
      { q: "Which JMC view should you open first when handed an unfamiliar .jfr file?", a: "Automated Analysis Results, which ranks likely bottlenecks (GC, CPU, locks, I/O) from red/amber down to green." },
      { q: "Why did ZGC record more jdk.GCPhasePause events (163) than G1GC (55) yet feel far smoother?", a: "Each ZGC pause phase lasts only fractions of a millisecond (max 0.709 ms vs. G1GC's 4.713 ms), so total count alone is misleading." },
      { q: "What does the Memory tab in JMC reveal for GcLab.java?", a: "That short-lived byte[] allocations inside simulateRequest() are the dominant source of allocation pressure driving GC cycles." }
    ]
  },
  {
    chapter: 2,
    level: "beginner",
    title: "2.1 Why Allocation Rate Matters (Even With Fast GC)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Even when every single object dies instantly in young generation, allocating gigabytes per second burns CPU cycles, evicts hot data from CPU L1/L2 caches, and forces GC to run constantly.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Allocation rate</strong> (MB/s or GB/s of new objects created by Java threads)</span>
        <span class="term-chip">&middot; <strong>TLAB</strong> (Thread-Local Allocation Buffer: private bump-pointer chunk per thread)</span>
        <span class="term-chip">&middot; <strong>Eden / Young Gen</strong> (heap area where nearly all short-lived objects are born and die)</span>
      </div>

      <h4>How Fast Allocation Still Costs Real Performance</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 120" width="640" height="120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="TLAB bump-pointer allocation flowing into Young Gen fill, cache eviction, and GC cycle cost">
          <defs>
            <marker id="jvmM2a" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#003366"/>
            </marker>
          </defs>
          <rect x="10" y="20" width="136" height="62" rx="5" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.3"/>
          <text x="78" y="42" text-anchor="middle" font-size="8" font-weight="700" fill="#1c5b2a">1. TLAB Alloc</text>
          <text x="78" y="57" text-anchor="middle" font-size="6.9" fill="#334155">Just ptr += size</text>
          <text x="78" y="70" text-anchor="middle" font-size="6.8" fill="#1c5b2a">(tiny, lock-free!)</text>

          <line class="anim-flow" x1="146" y1="51" x2="172" y2="51" stroke="#003366" stroke-width="1.5" marker-end="url(#jvmM2a)"/>

          <rect x="176" y="20" width="136" height="62" rx="5" fill="#fef6df" stroke="#b45309" stroke-width="1.3"/>
          <text x="244" y="42" text-anchor="middle" font-size="8" font-weight="700" fill="#8f5600">2. Zeroing + Cache</text>
          <text x="244" y="57" text-anchor="middle" font-size="6.9" fill="#334155">OS/JVM zeroes bytes</text>
          <text x="244" y="70" text-anchor="middle" font-size="6.8" fill="#8f5600">evicts hot L1/L2 lines</text>

          <line class="anim-flow" x1="312" y1="51" x2="338" y2="51" stroke="#003366" stroke-width="1.5" marker-end="url(#jvmM2a)"/>

          <rect x="342" y="20" width="136" height="62" rx="5" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
          <text x="410" y="42" text-anchor="middle" font-size="8" font-weight="700" fill="#a61b1b">3. Eden Fills Faster</text>
          <text x="410" y="57" text-anchor="middle" font-size="6.9" fill="#7f1d1d">GC fires every 50 ms</text>
          <text x="410" y="70" text-anchor="middle" font-size="6.8" fill="#7f1d1d">instead of every 5 s</text>

          <line class="anim-flow" x1="478" y1="51" x2="504" y2="51" stroke="#003366" stroke-width="1.5" marker-end="url(#jvmM2a)"/>

          <rect x="508" y="20" width="122" height="62" rx="5" fill="#003366"/>
          <text x="569" y="42" text-anchor="middle" font-size="8" font-weight="700" fill="#fcba19">4. Real Pain</text>
          <text x="569" y="57" text-anchor="middle" font-size="6.9" fill="#fff">Higher CPU %, worse</text>
          <text x="569" y="70" text-anchor="middle" font-size="6.8" fill="#cbd5e1">p99 &amp; cloud bills</text>

          <text x="320" y="106" text-anchor="middle" font-size="7.4" fill="#475569">Even ZGC with sub-ms pauses still pays CPU &amp; memory-bandwidth taxes for high GB/s garbage churn.</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Symptom in JFR / JMC</th><th>Likely Cause</th><th>Fix Direction</th></tr>
        <tr><td><code>byte[]</code> / <code>char[]</code> dominates Alloc Total</td><td>Temp buffers, JSON/log formatting, <code>split()</code></td><td>Reuse buffer or stream directly</td></tr>
        <tr><td><code>java.lang.Integer</code> / <code>Long</code> spikes</td><td>Autoboxing inside tight loops</td><td>Switch to primitive <code>int</code> / <code>long</code></td></tr>
        <tr><td>Frequent young GC every few ms</td><td>High GB/s Eden fill rate</td><td>Cut hot-path allocations first</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap ("ZGC Fixes High Churn"):</strong> ZGC shrinks pause <em>duration</em>, not the bytes your app allocates. High allocation rate still burns CPU, floods RAM bandwidth, and risks allocation stalls on tight heaps.</div>

      <h4>How to Verify It</h4>
      <pre><code>/opt/homebrew/opt/openjdk@21/bin/jfr summary run.jfr | grep ObjectAllocationSample</code></pre>
    `,
    tip: "Lower allocation rate helps EVERY garbage collector (G1GC, ZGC, Parallel) simultaneously: less garbage collected means less CPU burned and more headroom.",
    selfCheck: [
      { q: "Why is allocating an object in a TLAB initially cheap, yet high GB/s churn still hurts performance?", a: "TLAB bump-pointer allocation is fast, but zeroing memory, polluting CPU caches, and triggering frequent GC cycles consume real CPU and bandwidth." },
      { q: "Why doesn't switching from G1GC to ZGC eliminate the cost of allocating 30 GB/s of garbage?", a: "ZGC makes pauses shorter by working concurrently, yet it still has to collect all 30 GB/s using background CPU threads and load barriers." },
      { q: "What heap area catches nearly all short-lived objects in generational collectors?", a: "The young generation (Eden space), where most temporary request objects are born and die." }
    ]
  },
  {
    chapter: 2,
    level: "intermediate",
    title: "2.2 Hidden Allocation Culprits in Everyday Java Code",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Most surprise garbage in Java comes from innocent-looking one-liners: <code>String.format</code>, <code>String.split</code>, autoboxed <code>Integer</code> loops, un-sized collections, and Stream pipelines on hot paths.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Autoboxing</strong> (compiler silently wraps primitive <code>int</code> into heap <code>Integer</code>)</span>
        <span class="term-chip">&middot; <strong>Humongous / outside-TLAB</strong> (large array skipping TLAB straight into heap/Old Gen)</span>
        <span class="term-chip">&middot; <strong><code>ThreadLocal</code></strong> (one reusable scratch object per thread, avoiding contention)</span>
      </div>

      <h4>Before vs. After: Four Everyday Churn Culprits</h4>
      <table class="guide-table">
        <tr><th>Hidden Culprit</th><th>What It Silently Allocates</th><th>Leaner Replacement</th></tr>
        <tr><td><code>String.format("id=%d", i)</code></td><td><code>Formatter</code>, regex parser, <code>StringBuilder</code>, boxed args</td><td><code>StringBuilder.append(...)</code> (reused or sized)</td></tr>
        <tr><td><code>line.split(",")</code></td><td>Array + substring objects (+ regex work)</td><td><code>indexOf(',')</code> + <code>append(line, start, end)</code></td></tr>
        <tr><td><code>Integer sum = 0; sum += i;</code></td><td>Unboxes, adds, allocates a brand-new <code>Integer</code> per iteration!</td><td><code>int sum = 0;</code> (pure register arithmetic)</td></tr>
        <tr><td><code>new byte[4096]</code> per call</td><td><code>2 GB</code> of garbage per 500K calls</td><td><code>ThreadLocal&lt;byte[]&gt;</code> scratch buffer (or pool)</td></tr>
      </table>

      <div class="svg-wrap">
        <svg viewBox="0 0 640 104" width="640" height="104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparing boxing loop allocating Integer objects on heap versus primitive int staying in CPU registers">
          <rect x="12" y="14" width="300" height="76" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
          <text x="26" y="34" font-size="8.2" font-weight="700" fill="#a61b1b">BEFORE: Integer sum = 0; sum += i;</text>
          <text x="26" y="52" font-size="7.2" fill="#7f1d1d">Each loop step: unbox &rarr; add &rarr; new Integer()</text>
          <text x="26" y="68" font-size="7.2" font-weight="700" fill="#a61b1b">Outside -128..127 cache = heap object!</text>

          <rect x="328" y="14" width="300" height="76" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.2"/>
          <text x="342" y="34" font-size="8.2" font-weight="700" fill="#1c5b2a">AFTER: int sum = 0; sum += i;</text>
          <text x="342" y="52" font-size="7.2" fill="#334155">Single CPU register ADD instruction</text>
          <text x="342" y="68" font-size="7.2" font-weight="700" fill="#1c5b2a">Zero heap allocations · instant</text>
        </svg>
      </div>

      <div class="callout-watchout"><strong>Common Trap (Leaking Huge <code>ThreadLocal</code> Buffers):</strong> Never store unbounded or growing objects inside <code>ThreadLocal</code> on shared thread pools (e.g., Tomcat) without resetting length or calling <code>remove()</code>. Also avoid <code>ThreadLocal</code> pools with millions of Java 21 virtual threads!</div>

      <h4>How to Verify It</h4>
      <pre><code># In JMC Memory tab, sort by "Alloc Total" (NOT just "Max Live Size"!)
# High Alloc Total + tiny Max Live Size = pure temporary object churn!</code></pre>
    `,
    tip: "Optimize ONLY the hot loops JFR actually flags; keep cold startup/config code simple, readable, and idiomatic.",
    selfCheck: [
      { q: "Why does Integer sum = 0; sum += i; allocate heap objects when i passes 127?", a: "Java caches boxed Integers only for -128 to 127 by default; every larger value triggers a fresh heap Integer allocation on each assignment." },
      { q: "Why should you sort JMC's Memory tab by Alloc Total instead of Max Live Size when hunting churn?", a: "Temporary garbage dies immediately so Max Live Size looks tiny, while Alloc Total exposes the huge cumulative GiB allocated." },
      { q: "Why is ThreadLocal buffer pooling risky with millions of Java 21 virtual threads?", a: "Each virtual thread would hold its own private buffer copy, multiplying RAM usage instead of sharing a small fixed pool." }
    ]
  },
  {
    chapter: 2,
    level: "intermediate",
    title: "2.3 Escape Analysis & Scalar Replacement (JIT Magic)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> If the Java C2 JIT compiler proves a tiny object never leaves the method that created it, it skips heap allocation completely and puts the object's fields straight into CPU registers ("scalar replacement").</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Escape Analysis (EA)</strong> (JIT proof tracking whether an object reference escapes its method/thread)</span>
        <span class="term-chip">&middot; <strong>Scalar Replacement</strong> (breaking an object into plain local primitive fields in registers)</span>
        <span class="term-chip">&middot; <strong>C2</strong> (OpenJDK's optimizing JIT compiler that kicks in on hot methods)</span>
      </div>

      <h4>Does Your Object Escape?</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 124" width="640" height="124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparing non-escaping object scalar-replaced in CPU registers versus escaping object allocated on the heap">
          <!-- NoEscape -->
          <rect x="12" y="12" width="300" height="100" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.3"/>
          <text x="162" y="31" text-anchor="middle" font-size="8.4" font-weight="700" fill="#1c5b2a">NoEscape (Stays Inside Method)</text>
          <rect x="26" y="42" width="132" height="44" rx="4" fill="#fff" stroke="#1c5b2a"/>
          <text x="92" y="59" text-anchor="middle" font-size="7" font-weight="700" fill="#1c5b2a">new Pair(i, i + 7)</text>
          <text x="92" y="73" text-anchor="middle" font-size="6.7" fill="#334155">return p.a ^ p.b;</text>
          <text x="172" y="68" font-size="11" font-weight="700" fill="#1c5b2a">&rarr;</text>
          <rect x="188" y="42" width="110" height="44" rx="4" fill="#dcfce7" stroke="#1c5b2a"/>
          <text x="243" y="59" text-anchor="middle" font-size="7" font-weight="700" fill="#1c5b2a">CPU Registers</text>
          <text x="243" y="73" text-anchor="middle" font-size="6.6" fill="#1c5b2a">r1=i, r2=i+7 (0 B heap!)</text>
          <text x="162" y="102" text-anchor="middle" font-size="7.1" font-weight="700" fill="#1c5b2a">50M iters: 30 ms (1 Young GC)</text>

          <!-- GlobalEscape -->
          <rect x="328" y="12" width="300" height="100" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
          <text x="478" y="31" text-anchor="middle" font-size="8.4" font-weight="700" fill="#a61b1b">Escapes (Returned / Stored / Logged)</text>
          <rect x="342" y="42" width="132" height="44" rx="4" fill="#fff" stroke="#dc2626"/>
          <text x="408" y="59" text-anchor="middle" font-size="7" font-weight="700" fill="#a61b1b">cache.add(p);</text>
          <text x="408" y="73" text-anchor="middle" font-size="6.7" fill="#7f1d1d">or return p; (escaped!)</text>
          <text x="488" y="68" font-size="11" font-weight="700" fill="#a61b1b">&rarr;</text>
          <rect x="504" y="42" width="110" height="44" rx="4" fill="#fee2e2" stroke="#dc2626"/>
          <text x="559" y="59" text-anchor="middle" font-size="7" font-weight="700" fill="#991b1b">Heap Allocation</text>
          <text x="559" y="73" text-anchor="middle" font-size="6.6" fill="#7f1d1d">header + fields + GC</text>
          <text x="478" y="102" text-anchor="middle" font-size="7.1" font-weight="700" fill="#a61b1b">EA OFF: 160 ms (5.3x slower!)</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>EA State</th><th>What Happened to Object</th><th>Can C2 Scalar-Replace?</th></tr>
        <tr><td><strong><code>NoEscape</code></strong></td><td>Stays inside one method (after inlining)</td><td><strong>Yes</strong> (fields live in registers!)</td></tr>
        <tr><td><strong><code>ArgEscape</code></strong></td><td>Passed to another method but doesn't escape globally</td><td>Only if callee gets inlined</td></tr>
        <tr><td><strong><code>GlobalEscape</code></strong></td><td>Returned, stored in static/field, or sent to another thread</td><td><strong>No</strong> (must allocate on heap)</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Giant Methods Block Inlining &amp; EA):</strong> Escape Analysis relies heavily on C2 method inlining. If a helper method is huge or polymorphic (too many implementations), C2 cannot inline it and the object suddenly escapes to the heap!</div>

      <h4>How to Verify It</h4>
      <pre><code>java -Xms1g -Xmx1g -XX:+DoEscapeAnalysis jvm/lab/ChurnLab.java escape
java -Xms1g -Xmx1g -XX:-DoEscapeAnalysis jvm/lab/ChurnLab.java escape</code></pre>
    `,
    tip: "Do not hand-ruin clean code just to avoid every tiny helper object: C2 Escape Analysis eliminates non-escaping records/pairs automatically once methods inline cleanly.",
    selfCheck: [
      { q: "What is scalar replacement in OpenJDK's C2 compiler?", a: "Splitting a non-escaping object into plain primitive local variables stored directly in CPU registers, completely eliminating the heap allocation." },
      { q: "Why does returning a newly created Pair object force a heap allocation?", a: "Returning it lets callers outside the method hold its reference (GlobalEscape), so C2 cannot erase the object's lifetime." },
      { q: "How does method inlining enable Escape Analysis?", a: "If a callee is small enough to inline, C2 sees the entire object lifecycle inside one compiled frame and can prove it never escapes." }
    ]
  },
  {
    chapter: 2,
    level: "intermediate",
    title: "2.4 Hands-On Lab: ChurnLab.java (12.3x Speedup & 5.3x EA Proof)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Running <code>ChurnLab.java</code> locally on Apple Silicon OpenJDK 21 turned theory into crisp JFR proof: eliminating hot-loop waste cut runtime 12.3x (382 ms &rarr; 31 ms), and turning Escape Analysis off slowed <code>new Pair()</code> 5.3x (30 ms &rarr; 160 ms).</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>sink</code></strong> (running sum printed at exit so JIT cannot delete the loop as dead code)</span>
        <span class="term-chip">&middot; <strong><code>-XX:-DoEscapeAnalysis</code></strong> (flag turning EA off strictly for learning/comparison)</span>
      </div>

      <h4>Measured OpenJDK 21 Results (Apple Silicon Mac Mini, 1 GB Heap)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 144" width="640" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Measured ChurnLab.java results showing 12.3x speedup removing object churn and 5.3x speedup from JIT Escape Analysis">
          <!-- Churn panel -->
          <rect x="12" y="12" width="300" height="120" rx="6" fill="#fff" stroke="#cbd5e1"/>
          <text x="162" y="30" text-anchor="middle" font-size="8.4" font-weight="700" fill="#003366">500K Requests: Churn Before vs. After</text>
          <text x="26" y="56" font-size="7.6" font-weight="700" fill="#a61b1b">before</text>
          <rect x="74" y="44" width="222" height="20" rx="3" fill="#fef2f2" stroke="#dc2626"/>
          <text x="185" y="58" text-anchor="middle" font-size="7.3" font-weight="700" fill="#991b1b">382 ms · 240 alloc · 7 Young GC</text>
          <text x="26" y="92" font-size="7.6" font-weight="700" fill="#1c5b2a">after</text>
          <rect x="74" y="80" width="20" height="20" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="102" y="94" font-size="7.3" font-weight="700" fill="#1c5b2a">31 ms · 71 alloc · 1 Young GC</text>
          <text x="162" y="118" text-anchor="middle" font-size="7.3" font-weight="700" fill="#1c5b2a">12.3x faster (identical sink=18084308!)</text>

          <!-- EA panel -->
          <rect x="328" y="12" width="300" height="120" rx="6" fill="#fff" stroke="#cbd5e1"/>
          <text x="478" y="30" text-anchor="middle" font-size="8.4" font-weight="700" fill="#003366">50M new Pair(): Escape Analysis</text>
          <text x="342" y="56" font-size="7.6" font-weight="700" fill="#a61b1b">EA OFF</text>
          <rect x="392" y="44" width="220" height="20" rx="3" fill="#fef2f2" stroke="#dc2626"/>
          <text x="502" y="58" text-anchor="middle" font-size="7.3" font-weight="700" fill="#991b1b">160 ms · 180 alloc · 4 Young GC</text>
          <text x="342" y="92" font-size="7.6" font-weight="700" fill="#1c5b2a">EA ON</text>
          <rect x="392" y="80" width="42" height="20" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="442" y="94" font-size="7.3" font-weight="700" fill="#1c5b2a">30 ms · 72 alloc · 1 Young GC</text>
          <text x="478" y="118" text-anchor="middle" font-size="7.3" font-weight="700" fill="#1c5b2a">5.3x faster with EA ON (default!)</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Run (<code>ChurnLab.java</code>)</th><th>Time</th><th>Throughput</th><th><code>ObjectAllocationSample</code></th><th>Young GCs</th></tr>
        <tr><td><strong><code>before</code></strong></td><td><code>382 ms</code></td><td><code>1.31M req/s</code></td><td><code>240</code></td><td><code>7</code></td></tr>
        <tr><td><strong><code>after</code></strong></td><td><strong><code>31 ms</code></strong></td><td><strong><code>16.13M req/s</code></strong></td><td><strong><code>71</code></strong></td><td><strong><code>1</code></strong></td></tr>
        <tr><td><strong><code>escape</code> (EA OFF)</strong></td><td><code>160 ms</code></td><td>50M iters</td><td><code>180</code></td><td><code>4</code></td></tr>
        <tr><td><strong><code>escape</code> (EA ON)</strong></td><td><strong><code>30 ms</code></strong></td><td>50M iters</td><td><strong><code>72</code></strong></td><td><strong><code>1</code></strong></td></tr>
      </table>

      <h4>Real Side-by-Side JMC Capture: <code>churn-before.jfr</code> vs. <code>churn-after.jfr</code></h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/jmc-churn-compare.jpg" alt="JDK Mission Control side-by-side Memory view comparing churn-before.jfr peaking at 896 MiB allocation and 576 MiB sawtooth heap against churn-after.jfr peaking at 20 MiB startup allocation and flat 44 MiB heap" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>
      <p class="fig-caption">Click to expand and compare the Y-axes. Left (<code>churn-before.jfr</code>): <code>Allocation</code> hits <strong>896 MiB</strong> and <code>Memory Usage</code> climbs repeatedly to <strong>576 MiB</strong> with repeated thick orange GC bands. Right (<code>churn-after.jfr</code>): <code>Allocation</code> drops to a <strong>20 MiB</strong> startup spike (~<strong>45x lower peak</strong>) with tiny <code>2 to 8 MiB</code> bars after, and <code>Memory Usage</code> stays flat near <strong>44 MiB</strong> (just 1 startup/javac GC band; <code>byte[]</code> totals <code>31 MiB</code> vs. <code>String</code> <code>2 MiB</code>). Notice how the bottom Stack Trace panel (from <code>churn-after.jfr</code>, 71 total samples) mostly shows JDK <code>jimage</code> / startup work rather than hot-loop waste.</p>

      <div class="callout-watchout"><strong>Common Trap (Microbenchmark Dead-Code Elimination):</strong> Without accumulating and printing <code>sink</code>, the JIT compiler proves the loop result is unused and deletes the entire calculation (fake 0 ms result!). For production-grade Java benchmarks, graduate to <strong>JMH</strong>.</div>

      <h4>How to Verify It</h4>
      <pre><code>java -Xms1g -Xmx1g -XX:+UseG1GC -XX:StartFlightRecording=filename=churn-before.jfr,settings=profile,dumponexit=true jvm/lab/ChurnLab.java before
java -Xms1g -Xmx1g -XX:+UseG1GC -XX:StartFlightRecording=filename=churn-after.jfr,settings=profile,dumponexit=true jvm/lab/ChurnLab.java after
open -a "JDK Mission Control" churn-before.jfr churn-after.jfr</code></pre>
    `,
    tip: "Always assert an identical output checksum (sink) before celebrating a performance speedup: it proves the faster code did the exact same work.",
    selfCheck: [
      { q: "Why does ChurnLab print sink=18084308 for both before and after?", a: "It verifies correctness (both paths computed the exact same result) and stops the JIT compiler from deleting the loop as dead code." },
      { q: "Why did even after mode still show 71 ObjectAllocationSample events in JFR?", a: "Single-file java execution runs javac compilation and JVM startup inside the same process before measuring the hot loop." },
      { q: "What Java tool should you reach for when writing formal production microbenchmarks?", a: "JMH (Java Microbenchmark Harness), which handles warmup, forking, Blackhole consumption, and statistical confidence automatically." }
    ]
  },
  {
    chapter: 2,
    level: "beginner",
    title: "2.5 Decision Checklist: When to Optimize Churn (and When Not To)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Optimize allocations only when JFR points directly at a hot path burning real CPU or causing GC pressure; readable, immutable objects everywhere else are a feature, not a bug.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>JMH</strong> (Java Microbenchmark Harness: OpenJDK's standard benchmark tool)</span>
        <span class="term-chip">&middot; <strong>Allocation Flame Graph</strong> (visual stack view sizing bars by bytes allocated)</span>
      </div>

      <h4>Safe Order of Operations</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 94" width="640" height="94" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four-step safe allocation optimization workflow: profile with JFR, check top allocator, apply simplest fix, re-measure with identical checksum">
          <defs>
            <marker id="jvmM2c" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#003366"/>
            </marker>
          </defs>
          <rect x="10" y="18" width="136" height="58" rx="5" fill="#eef3f8" stroke="#003366"/>
          <text x="78" y="40" text-anchor="middle" font-size="8" font-weight="700" fill="#003366">1. Profile First</text>
          <text x="78" y="56" text-anchor="middle" font-size="6.9" fill="#334155">JFR Memory / Flame</text>
          <line class="anim-flow" x1="146" y1="47" x2="170" y2="47" stroke="#003366" stroke-width="1.4" marker-end="url(#jvmM2c)"/>
          <rect x="174" y="18" width="136" height="58" rx="5" fill="#fef6df" stroke="#b45309"/>
          <text x="242" y="40" text-anchor="middle" font-size="8" font-weight="700" fill="#8f5600">2. Rank Top 1%</text>
          <text x="242" y="56" text-anchor="middle" font-size="6.9" fill="#334155">Alloc Total (GiB)</text>
          <line class="anim-flow" x1="310" y1="47" x2="334" y2="47" stroke="#003366" stroke-width="1.4" marker-end="url(#jvmM2c)"/>
          <rect x="338" y="18" width="136" height="58" rx="5" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="406" y="40" text-anchor="middle" font-size="8" font-weight="700" fill="#1c5b2a">3. Clean Fix</text>
          <text x="406" y="56" text-anchor="middle" font-size="6.9" fill="#334155">primitives / presize</text>
          <line class="anim-flow" x1="474" y1="47" x2="498" y2="47" stroke="#003366" stroke-width="1.4" marker-end="url(#jvmM2c)"/>
          <rect x="502" y="18" width="128" height="58" rx="5" fill="#003366"/>
          <text x="566" y="40" text-anchor="middle" font-size="8" font-weight="700" fill="#fcba19">4. Re-Measure</text>
          <text x="566" y="56" text-anchor="middle" font-size="6.9" fill="#fff">same inputs + sink</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Situation</th><th>Optimize?</th><th>Why</th></tr>
        <tr><td>Cold startup code / admin endpoint (1 req/min)</td><td>No</td><td>Zero measurable impact; clarity wins</td></tr>
        <tr><td>Hot loop allocating GB/s inside <code>byte[]</code> / boxing</td><td><strong>Yes</strong></td><td>Big win on CPU, caches, and GC pauses</td></tr>
        <tr><td>Tiny helper object inside a small inlineable method</td><td>Usually No</td><td>C2 Escape Analysis erases it automatically</td></tr>
        <tr><td>Pre-sizing <code>new ArrayList&lt;&gt;(expected)</code></td><td>Yes (free win)</td><td>Avoids repeated internal array copies cleanly</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Premature Object Pooling):</strong> Hand-rolling custom pools for small DTOs often makes GC <em>worse</em>! Long-lived pooled objects survive into Old Gen, create cross-gen references, and add thread-synchronization bugs. Reserve reuse for genuinely heavy buffers inside tight hot paths.</div>

      <h4>How to Verify It</h4>
      <pre><code># Print top allocating classes straight from the CLI (zero GUI needed):
/opt/homebrew/opt/openjdk@21/bin/jfr print --events jdk.ObjectAllocationSample churn-before.jfr | head -n 45</code></pre>
    `,
    tip: "Fix the single hottest allocator in JFR (often 80%+ of all garbage), verify with a fresh recording, and stop before code gets ugly.",
    selfCheck: [
      { q: "Why can hand-rolling an object pool for small Java DTOs actually make GC worse?", a: "Pooled objects stay alive in Old Gen creating cross-generation references and synchronization overhead, whereas short-lived DTOs die cheaply in Eden (or disappear via Escape Analysis)." },
      { q: "What is one zero-complexity habit that cuts ArrayList/HashMap churn safely?", a: "Pre-sizing collections with expected capacity when known, avoiding repeated resize-and-copy array allocations." },
      { q: "Why do allocation flame graphs help faster than reading raw code?", a: "They visually show exact stack traces weighted by bytes allocated, guiding you straight to the real top offender." }
    ]
  },
  {
    chapter: 3,
    level: "beginner",
    title: "3.1 Why Bigger Connection Pools Often Make Apps Slower",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> A database can execute only a handful of queries truly in parallel on its CPU cores and disk; cranking HikariCP to 100 connections just moves the waiting line from Java into Postgres, where context switching makes every query slower.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>HikariCP</strong> (Spring Boot's default fast JDBC connection pool)</span>
        <span class="term-chip">&middot; <strong><code>maximumPoolSize</code></strong> (cap on open DB connections per JVM instance)</span>
        <span class="term-chip">&middot; <strong><code>max_connections</code></strong> (Postgres server-wide cap across all pods and jobs)</span>
        <span class="term-chip">&middot; <strong>Context switching</strong> (OS CPU cost swapping between competing threads/backends)</span>
      </div>

      <h4>Small Right-Sized Pool vs. Oversized Pool Thrash</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 156" width="640" height="156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Right-sized pool of 8 keeps a 4-core Postgres database smooth and fast, while an oversized pool of 80 causes CPU context switching and lock thrashing">
          <defs>
            <marker id="jvmM3a" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#1c5b2a"/>
            </marker>
            <marker id="jvmM3b" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#a61b1b"/>
            </marker>
          </defs>

          <!-- Healthy row -->
          <rect x="10" y="10" width="620" height="62" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.2"/>
          <text x="24" y="29" font-size="8.2" font-weight="700" fill="#1c5b2a">RIGHT-SIZED (pool = 8)</text>
          <rect x="24" y="36" width="118" height="26" rx="4" fill="#fff" stroke="#1c5b2a"/>
          <text x="83" y="53" text-anchor="middle" font-size="7.3" fill="#151412">80 HTTP threads</text>
          <line class="anim-flow" x1="142" y1="49" x2="178" y2="49" stroke="#1c5b2a" stroke-width="1.5" marker-end="url(#jvmM3a)"/>
          <rect x="182" y="36" width="136" height="26" rx="4" fill="#fff" stroke="#1c5b2a"/>
          <text x="250" y="53" text-anchor="middle" font-size="7.3" fill="#1c5b2a"><tspan font-weight="700">8 active</tspan> DB slots</text>
          <line class="anim-flow" x1="318" y1="49" x2="354" y2="49" stroke="#1c5b2a" stroke-width="1.5" marker-end="url(#jvmM3a)"/>
          <rect x="358" y="36" width="142" height="26" rx="4" fill="#fff" stroke="#1c5b2a"/>
          <text x="429" y="53" text-anchor="middle" font-size="7.3" fill="#151412">4-core DB: hot cache</text>
          <text x="562" y="47" text-anchor="middle" font-size="8" font-weight="700" fill="#1c5b2a">1,606 req/s</text>
          <text x="562" y="59" text-anchor="middle" font-size="6.8" fill="#1c5b2a">p50: 5 ms</text>

          <!-- Oversized row -->
          <rect x="10" y="84" width="620" height="62" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
          <text x="24" y="103" font-size="8.2" font-weight="700" fill="#a61b1b">OVERSIZED (pool = 80)</text>
          <rect x="24" y="110" width="118" height="26" rx="4" fill="#fff" stroke="#dc2626"/>
          <text x="83" y="127" text-anchor="middle" font-size="7.3" fill="#151412">80 HTTP threads</text>
          <line class="anim-flow-fast" x1="142" y1="123" x2="178" y2="123" stroke="#a61b1b" stroke-width="1.5" marker-end="url(#jvmM3b)"/>
          <rect x="182" y="110" width="136" height="26" rx="4" fill="#fff" stroke="#dc2626"/>
          <text x="250" y="127" text-anchor="middle" font-size="7.3" fill="#a61b1b"><tspan font-weight="700">80 active</tspan> backends</text>
          <line class="anim-flow-fast" x1="318" y1="123" x2="354" y2="123" stroke="#a61b1b" stroke-width="1.5" marker-end="url(#jvmM3b)"/>
          <rect x="358" y="110" width="142" height="26" rx="4" fill="#fff" stroke="#dc2626"/>
          <text x="429" y="127" text-anchor="middle" font-size="7.3" fill="#991b1b">Locks + CPU thrash</text>
          <text x="562" y="121" text-anchor="middle" font-size="8" font-weight="700" fill="#a61b1b">535 req/s</text>
          <text x="562" y="133" text-anchor="middle" font-size="6.8" fill="#a61b1b">p50: 150 ms (30x)</text>
        </svg>
      </div>

      <ul>
        <li><strong>Starting formula:</strong> HikariCP's classic baseline is roughly <code>(core_count * 2) + effective_spindle_count</code> for the database host (so <strong>~9 to 20 total active connections</strong> on a 4-core SSD Postgres box), not per Java thread!</li>
        <li><strong>Multi-pod division:</strong> In Kubernetes with 10 app pods sharing one database, setting <code>maximumPoolSize=20</code> per pod opens <strong>200 connections</strong> total. Always budget <code>(pods * poolSize) + admin/batch &lt; max_connections</code>.</li>
        <li><strong>Memory overhead per Postgres backend:</strong> Every idle Postgres connection runs its own OS process (~5 to 10 MB RAM plus snapshot/lock tracking overhead).</li>
      </ul>

      <table class="guide-table">
        <tr><th>Setting</th><th>What Happens on Postgres</th><th>When Appropriate</th></tr>
        <tr><td><strong>Small (<code>pool = 8–16</code> total)</strong></td><td>High cache locality, low lock wait, fast query times</td><td>Fast OLTP queries (1 to 10 ms DB reads/writes)</td></tr>
        <tr><td><strong>Huge (<code>pool = 100+</code> active)</strong></td><td>CPU thrashing, lock queues, slower p50 &amp; p99</td><td>Rarely; add a pooler (PgBouncer) instead if many pods</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Autoscaling Pods Without Capping Connections):</strong> When traffic spikes and Kubernetes scales from 5 pods to 40 pods, each with <code>pool=15</code>, Postgres suddenly faces <strong>600 connections</strong> and refuses new checkouts with <code>too many clients already</code> right during the peak!</div>

      <h4>How to Verify It</h4>
      <pre><code>SHOW max_connections;
SELECT state, count(*) FROM pg_stat_activity GROUP BY state ORDER BY count(*) DESC;</code></pre>
    `,
    tip: "Size your total DB pool for the database's CPU cores, not your web server's thread count; divide that budget across all replicas (or put PgBouncer in front).",
    selfCheck: [
      { q: "Why can raising HikariCP maximumPoolSize from 10 to 80 actually hurt database throughput?", a: "The database has limited CPU cores and locks; dozens of simultaneous queries thrash CPU caches, spin on locks, and context-switch instead of finishing quickly one after another." },
      { q: "If Postgres has max_connections=150 (with 20 reserved for ops) and you run 13 Spring Boot pods, what is the safe max pool size per pod?", a: "(150 - 20) / 13 = 10 connections per pod maximum, leaving room for rolling deploys and zero-downtime bursts." },
      { q: "What external tool helps when 100+ microservices or pods must connect to one Postgres instance?", a: "A transaction-level connection pooler such as PgBouncer, multiplexing hundreds of app sockets onto a small fixed pool of Postgres backends." }
    ]
  },
  {
    chapter: 3,
    level: "intermediate",
    title: "3.2 Anatomy of a HikariCP Checkout &amp; Pool Starvation",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Every SQL call borrows a connection from a small rack of reusable sockets, waits up to <code>connectionTimeout</code> if the rack is empty, executes the database read/write, and must return it cleanly in a <code>finally</code> / try-with-resources block.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>connectionTimeout</code></strong> (max ms a thread waits for a free connection before failing)</span>
        <span class="term-chip">&middot; <strong><code>leakDetectionThreshold</code></strong> (ms before Hikari logs a warning stack trace for an unreturned connection)</span>
        <span class="term-chip">&middot; <strong><code>maxLifetime</code></strong> (max age before Hikari retires a socket cleanly)</span>
        <span class="term-chip">&middot; <strong>Pool starvation</strong> (all connections busy; incoming threads pile up waiting)</span>
      </div>

      <h4>Lifecycle of One Borrowed Connection</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 120" width="640" height="120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="HikariCP checkout timeline showing acquire wait, active SQL execution, and close return to pool">
          <defs>
            <marker id="jvmM3c" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#003366"/>
            </marker>
          </defs>
          <rect x="10" y="22" width="112" height="58" rx="5" fill="#eef3f8" stroke="#003366" stroke-width="1.2"/>
          <text x="66" y="45" text-anchor="middle" font-size="7.8" font-weight="700" fill="#003366">1. HTTP Thread</text>
          <text x="66" y="61" text-anchor="middle" font-size="6.9" fill="#334155">getConnection()</text>

          <line class="anim-flow" x1="122" y1="51" x2="146" y2="51" stroke="#003366" stroke-width="1.4" marker-end="url(#jvmM3c)"/>

          <rect x="150" y="22" width="144" height="58" rx="5" fill="#fef6df" stroke="#b45309" stroke-width="1.3"/>
          <text x="222" y="42" text-anchor="middle" font-size="7.8" font-weight="700" fill="#8f5600">2. Acquire Wait</text>
          <text x="222" y="57" text-anchor="middle" font-size="6.8" fill="#8f5600">Thread PARKED if empty</text>
          <text x="222" y="70" text-anchor="middle" font-size="6.5" fill="#8f5600">cap: connectionTimeout</text>

          <line class="anim-flow" x1="294" y1="51" x2="318" y2="51" stroke="#003366" stroke-width="1.4" marker-end="url(#jvmM3c)"/>

          <rect x="322" y="22" width="144" height="58" rx="5" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.3"/>
          <text x="394" y="42" text-anchor="middle" font-size="7.8" font-weight="700" fill="#1c5b2a">3. SQL Hold Time</text>
          <text x="394" y="57" text-anchor="middle" font-size="6.8" fill="#1c5b2a">DB read / write only</text>
          <text x="394" y="70" text-anchor="middle" font-size="6.5" fill="#1c5b2a">watch: leakDetection</text>

          <line class="anim-flow" x1="466" y1="51" x2="490" y2="51" stroke="#003366" stroke-width="1.4" marker-end="url(#jvmM3c)"/>

          <rect x="494" y="22" width="136" height="58" rx="5" fill="#eef3f8" stroke="#003366" stroke-width="1.2"/>
          <text x="562" y="45" text-anchor="middle" font-size="7.8" font-weight="700" fill="#003366">4. close()</text>
          <text x="562" y="61" text-anchor="middle" font-size="6.9" fill="#334155">returns to pool instantly</text>

          <text x="320" y="102" text-anchor="middle" font-size="7.2" fill="#475569">Failure signal: <tspan font-weight="700" fill="#a61b1b">SQLTransientConnectionException: Connection is not available, request timed out</tspan></text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>HikariCP Property</th><th>Default</th><th>Healthy Prod Tip &amp; Failure If Wrong</th></tr>
        <tr><td><code>maximumPoolSize</code></td><td><code>10</code></td><td>Match DB core budget divided across pods</td></tr>
        <tr><td><code>connectionTimeout</code></td><td><code>30,000 ms</code></td><td>Fail fast (e.g. <code>2,000–5,000 ms</code>) so HTTP threads do not pile up for 30 s</td></tr>
        <tr><td><code>leakDetectionThreshold</code></td><td><code>0</code> (off)</td><td>Set <code>2,000–5,000 ms</code> to print exact stack trace of slow holders</td></tr>
        <tr><td><code>maxLifetime</code></td><td><code>1,800,000 ms</code> (30m)</td><td>Set 30–60 s <em>shorter</em> than DB/NAT/proxy idle kill timer</td></tr>
        <tr><td><code>idleTimeout</code></td><td><code>600,000 ms</code> (10m)</td><td>Only applies when <code>minimumIdle &lt; maximumPoolSize</code></td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (30-Second Cascading Outage):</strong> Leaving <code>connectionTimeout=30000</code> means during a brief DB hiccup, every incoming Tomcat request thread blocks for 30 full seconds waiting for a socket. Your entire service hits max threads and stops serving even cached health checks!</div>

      <h4>How to Verify It</h4>
      <pre><code># Micrometer / Spring Boot Actuator gauges to alert on:
# hikaricp.connections.pending   (must stay near 0; rising = starvation!)
# hikaricp.connections.active    (pinned at max = bottleneck or slow query)
# hikaricp.connections.acquire   (p99 wait time to borrow a connection)
curl -s http://localhost:8080/actuator/metrics/hikaricp.connections.pending | jq .</code></pre>
    `,
    tip: "Lower connectionTimeout to 2 to 5 seconds and turn on leakDetectionThreshold=2000 in staging: fast failures protect Tomcat threads and point directly at the culprit stack trace.",
    selfCheck: [
      { q: "What exception does HikariCP throw when a thread waits past connectionTimeout?", a: "SQLTransientConnectionException reporting that a connection is not available and the request timed out after N ms." },
      { q: "Why should maxLifetime be slightly shorter than your cloud load balancer or firewall TCP timeout?", a: "So HikariCP proactively retires and replaces aging sockets before the firewall silently drops them, preventing stale-connection errors." },
      { q: "Which Actuator metric immediately tells you threads are queuing for a database connection?", a: "hikaricp.connections.pending (non-zero sustained values mean request threads are parked waiting for free sockets)." }
    ]
  },
  {
    chapter: 3,
    level: "intermediate",
    title: "3.3 The Silent Killer: Holding Connections Across External Calls",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> If a 4 ms database query runs inside a method that also makes a 36 ms HTTP call before committing, the database socket sits <strong>90% idle while still locked</strong>, slashing throughput nearly 10x with zero slow SQL queries to blame.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>@Transactional</code></strong> (Spring annotation holding one DB connection until the method returns)</span>
        <span class="term-chip">&middot; <strong>OSIV</strong> (Open Session in View: keeps a JPA connection open during JSON rendering)</span>
        <span class="term-chip">&middot; <strong>Hold time</strong> (total ms from <code>getConnection()</code> to <code>close()</code>)</span>
        <span class="term-chip">&middot; <strong>Little's Law</strong> (<code>throughput = poolSize / avgHoldTimeSeconds</code>)</span>
      </div>

      <h4>BEFORE vs. AFTER: External HTTP Call Inside <code>@Transactional</code></h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 156" width="640" height="156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Before diagram shows 4ms DB work plus 36ms HTTP call locking the connection for 40ms, while After commits the DB in 4ms and makes the HTTP call with zero DB connection held">
          <!-- BEFORE -->
          <rect x="10" y="10" width="620" height="62" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
          <text x="24" y="29" font-size="8" font-weight="700" fill="#a61b1b">BEFORE: @Transactional wraps DB + HTTP (40 ms hold = 200 req/s max on pool=8)</text>
          <rect x="24" y="38" width="52" height="24" rx="3" fill="#1c5b2a"/>
          <text x="50" y="53" text-anchor="middle" font-size="6.8" font-weight="700" fill="#fff">DB 4 ms</text>
          <rect x="78" y="38" width="440" height="24" rx="3" fill="#dc2626"/>
          <text x="298" y="53" text-anchor="middle" font-size="7.3" font-weight="700" fill="#fff">HTTP network read: 36 ms (DB socket sits IDLE &amp; BLOCKED!)</text>
          <text x="572" y="53" text-anchor="middle" font-size="7.5" font-weight="700" fill="#a61b1b">90% wasted</text>

          <!-- AFTER -->
          <rect x="10" y="84" width="620" height="62" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.2"/>
          <text x="24" y="103" font-size="8" font-weight="700" fill="#1c5b2a">AFTER: Commit first, release socket, then call HTTP (4 ms hold = 2,000 req/s max on pool=8)</text>
          <rect x="24" y="112" width="52" height="24" rx="3" fill="#1c5b2a"/>
          <text x="50" y="127" text-anchor="middle" font-size="6.8" font-weight="700" fill="#fff">DB 4 ms</text>
          <rect x="78" y="112" width="38" height="24" rx="3" fill="#003366"/>
          <text x="97" y="127" text-anchor="middle" font-size="6.3" font-weight="700" fill="#fcba19">free!</text>
          <rect x="122" y="112" width="396" height="24" rx="3" fill="#eef3f8" stroke="#003366" stroke-dasharray="4 2"/>
          <text x="320" y="127" text-anchor="middle" font-size="7.3" fill="#003366">HTTP network read: 36 ms (<tspan font-weight="700">0 DB connections held</tspan>)</text>
          <text x="572" y="127" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1c5b2a">10x capacity</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Hold Pattern (<code>pool = 8</code>)</th><th>DB Work</th><th>External HTTP</th><th>Theoretical Max (<code>pool / hold</code>)</th></tr>
        <tr><td><strong>Inside <code>@Transactional</code></strong></td><td><code>4 ms</code></td><td><code>36 ms</code> held</td><td><code>8 / 0.040 s = 200 req/s</code></td></tr>
        <tr><td><strong>Outside <code>@Transactional</code></strong></td><td><code>4 ms</code></td><td><code>36 ms</code> free</td><td><code>8 / 0.004 s = 2,000 req/s</code></td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Spring Boot Open Session in View):</strong> Spring Boot defaults to <code>spring.jpa.open-in-view=true</code>, keeping the Hibernate session and JDBC connection tied to the HTTP thread all the way through controller serialization and lazy-loaded JSON fields. Disable it (<code>false</code>) so database connections return as soon as the service transaction commits!</div>

      <h4>How to Verify It</h4>
      <pre><code># 1. Disable OSIV in application.properties:
spring.jpa.open-in-view=false

# 2. Catch long holders in dev/staging logs automatically:
spring.datasource.hikari.leak-detection-threshold=2000

# 3. Search Postgres for transactions sitting idle waiting on app HTTP calls:
SELECT pid, now() - xact_start AS age, query FROM pg_stat_activity WHERE state = 'idle in transaction';</code></pre>
    `,
    tip: "Never perform HTTP calls, Kafka waits, S3 uploads, or sleeps inside @Transactional; do pure DB work, commit, and release the socket immediately.",
    selfCheck: [
      { q: "Using Little's Law, what is the maximum theoretical throughput of a 10-connection pool if every checkout holds for 50 ms?", a: "10 / 0.050 s = 200 requests per second maximum, regardless of how many web server threads you add." },
      { q: "What Postgres pg_stat_activity state signals an app holding a transaction open during an external call or bug?", a: "'idle in transaction': the database finished the last query and is sitting around waiting for the Java app to commit or rollback." },
      { q: "Why do most high-traffic Spring Boot services set spring.jpa.open-in-view=false?", a: "To prevent Hibernate from keeping a JDBC connection tied to the HTTP thread during JSON rendering or slow response streaming." }
    ]
  },
  {
    chapter: 3,
    level: "hard",
    title: "3.4 Reading <code>jdk.ThreadPark</code> in JFR &amp; JDK Mission Control",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> When HikariCP runs out of free connections, waiting threads do <em>not</em> show up under Java <code>synchronized</code> lock contention; they quietly sleep via <code>LockSupport.parkNanos()</code> and appear in JFR as <strong><code>jdk.ThreadPark</code></strong> events!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>jdk.ThreadPark</code></strong> (JFR event emitted by <code>LockSupport.park / parkNanos</code>)</span>
        <span class="term-chip">&middot; <strong><code>parkedClass</code></strong> (synchronizer object class the thread is waiting on, e.g. <code>SynchronousQueue</code>)</span>
        <span class="term-chip">&middot; <strong><code>jdk.JavaMonitorEnter</code></strong> (contention on <code>synchronized</code> blocks, distinct from parking)</span>
        <span class="term-chip">&middot; <strong><code>jdk.SocketRead</code></strong> (thread waiting for bytes from Postgres or an HTTP server)</span>
      </div>

      <h4>Three Different "Waiting" Signals in JFR (Do Not Mix Them Up)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 124" width="640" height="124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparison of three JFR wait events: JavaMonitorEnter for synchronized blocks, ThreadPark for HikariCP and queues, and SocketRead for slow DB queries or HTTP calls">
          <rect x="10" y="14" width="196" height="96" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
          <text x="108" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#a61b1b">jdk.JavaMonitorEnter</text>
          <text x="108" y="54" text-anchor="middle" font-size="7.1" fill="#7f1d1d">Cause: synchronized</text>
          <text x="108" y="69" text-anchor="middle" font-size="6.9" fill="#334155">Thread state: BLOCKED</text>
          <text x="108" y="85" text-anchor="middle" font-size="6.8" fill="#7f1d1d">HikariCP wait? Usually NO</text>
          <text x="108" y="99" text-anchor="middle" font-size="6.5" fill="#991b1b">Look in: Lock Instances</text>

          <rect x="222" y="14" width="196" height="96" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.4"/>
          <text x="320" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#8f5600">jdk.ThreadPark</text>
          <text x="320" y="54" text-anchor="middle" font-size="7.1" fill="#8f5600">Cause: LockSupport.park</text>
          <text x="320" y="69" text-anchor="middle" font-size="6.9" fill="#334155">Thread state: WAITING</text>
          <text x="320" y="85" text-anchor="middle" font-size="6.8" font-weight="700" fill="#8f5600">HikariCP wait? YES!</text>
          <text x="320" y="99" text-anchor="middle" font-size="6.5" fill="#8f5600">Stack: ConcurrentBag.borrow</text>

          <rect x="434" y="14" width="196" height="96" rx="6" fill="#eef3f8" stroke="#003366" stroke-width="1.3"/>
          <text x="532" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#003366">jdk.SocketRead</text>
          <text x="532" y="54" text-anchor="middle" font-size="7.1" fill="#003366">Cause: TCP network read</text>
          <text x="532" y="69" text-anchor="middle" font-size="6.9" fill="#334155">Thread state: RUNNABLE/IO</text>
          <text x="532" y="85" text-anchor="middle" font-size="6.8" fill="#003366">Slow SQL or HTTP? YES!</text>
          <text x="532" y="99" text-anchor="middle" font-size="6.5" fill="#003366">Look in: Socket I/O tab</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Stack Frame Clue in <code>jdk.ThreadPark</code></th><th>What Actually Parked the Thread?</th></tr>
        <tr><td><code>ConcurrentBag.borrow</code> / <code>SynchronousQueue.poll</code></td><td><strong>HikariCP pool exhaustion</strong> (waiting for free DB socket)</td></tr>
        <tr><td><code>Semaphore.tryAcquire</code> / <code>ReentrantLock.lock</code></td><td>Rate limiter, bulkhead, or explicit Java lock contention</td></tr>
        <tr><td><code>ReferenceQueue.await</code> / <code>Common-Cleaner</code></td><td><strong>Benign background idle thread</strong> (ignore!)</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Noise From Idle Threads):</strong> A raw count of <code>jdk.ThreadPark</code> always includes idle daemon threads (like <code>Common-Cleaner</code> or sleeping executor workers). Always filter by <strong>stack trace</strong> (e.g. <code>ConcurrentBag.borrow</code> or <code>tryAcquire</code>) before blaming your connection pool!</div>

      <h4>How to Verify It</h4>
      <pre><code># Quick terminal check for real pool-borrow parks inside any .jfr recording:
/opt/homebrew/opt/openjdk@21/bin/jfr print --events jdk.ThreadPark pool-leak.jfr | grep -B2 -A12 "tryAcquire\|ConcurrentBag"</code></pre>
    `,
    tip: "When diagnosing p99 stalls with zero CPU usage and zero JavaMonitorEnter events, open JMC's Threads / Stack Trace view filtered to jdk.ThreadPark immediately.",
    selfCheck: [
      { q: "Why won't HikariCP connection-pool starvation appear in jdk.JavaMonitorEnter?", a: "HikariCP's ConcurrentBag uses java.util.concurrent primitives backed by LockSupport.parkNanos rather than synchronized blocks, so JFR records it as jdk.ThreadPark." },
      { q: "Which JFR event helps confirm whether a connection holder is slow because of a Postgres query vs. an upstream REST API?", a: "jdk.SocketRead (shows the stack trace and exact network wait duration on the JDBC driver or HTTP client socket)." },
      { q: "Why should you inspect stack traces instead of just reading the raw jdk.ThreadPark count in jfr summary?", a: "Idle JVM background threads (such as Common-Cleaner or idle thread-pool workers) also emit jdk.ThreadPark events and inflate the raw total." }
    ]
  },
  {
    chapter: 3,
    level: "hard",
    title: "3.5 Hands-On Lab: <code>PoolLab.java</code> (Measured OpenJDK 21 Results)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Running <code>PoolLab.java</code> locally with 80 worker threads and 400 requests proves all three lessons on real JFR recordings: leaking HTTP inside checkout collapses throughput <strong>9.0x</strong>, and oversizing the pool to 80 slows throughput <strong>3.0x</strong> while showing <strong>zero</strong> pool wait time!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>Semaphore</code></strong> (zero-dependency AQS pool stand-in emitting real <code>jdk.ThreadPark</code> events)</span>
        <span class="term-chip">&middot; <strong><code>p50 / p95 / p99</code></strong> (median, 95th, and 99th percentile request latency)</span>
        <span class="term-chip">&middot; <strong><code>poolAcquireParks</code></strong> (<code>jdk.ThreadPark</code> events specifically inside <code>tryAcquire</code>)</span>
      </div>

      <h4>Measured OpenJDK 21 Results (80 Workers, 400 Requests, 250 ms Timeout)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 162" width="640" height="162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Measured PoolLab.java wall time and throughput: right-sized pool 8 finishes in 249 ms at 1606 req/s, oversized pool 80 takes 748 ms at 535 req/s with 0 acquire parks, and leaked HTTP hold takes 1174 ms at 179 req/s with 190 timeouts">
          <rect x="12" y="10" width="616" height="142" rx="6" fill="#fff" stroke="#cbd5e1"/>
          <text x="320" y="30" text-anchor="middle" font-size="8.6" font-weight="700" fill="#003366">Wall-Clock Time to Complete 400 Requests (lower is better)</text>

          <!-- right -->
          <text x="26" y="61" font-size="7.8" font-weight="700" fill="#1c5b2a">right (pool=8)</text>
          <rect x="128" y="48" width="90" height="22" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="226" y="63" font-size="7.4" font-weight="700" fill="#1c5b2a">249 ms · 1,606 req/s · 0 timeouts · p50 5 ms</text>

          <!-- oversized -->
          <text x="26" y="96" font-size="7.8" font-weight="700" fill="#8f5600">oversized (80)</text>
          <rect x="128" y="83" width="270" height="22" rx="3" fill="#fef6df" stroke="#b45309"/>
          <text x="406" y="98" font-size="7.4" font-weight="700" fill="#8f5600">748 ms · 535 req/s · p50 150 ms!</text>

          <!-- leak -->
          <text x="26" y="131" font-size="7.8" font-weight="700" fill="#a61b1b">leak (pool=8)</text>
          <rect x="128" y="118" width="424" height="22" rx="3" fill="#fef2f2" stroke="#dc2626"/>
          <text x="340" y="133" text-anchor="middle" font-size="7.4" font-weight="700" fill="#991b1b">1,174 ms · 179 req/s · 190 TIMEOUTS (47.5% failed!)</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Mode</th><th>Pool</th><th>OK / Timeout</th><th>Throughput</th><th>p50 / p99</th><th>Acquire Wait (JFR)</th></tr>
        <tr><td><strong><code>right</code></strong></td><td><code>8</code></td><td><code>400 / 0</code></td><td><strong><code>1,606 req/s</code></strong></td><td><code>5 / 189 ms</code></td><td><code>146</code> parks (<code>15.8 s</code> sum)</td></tr>
        <tr><td><strong><code>oversized</code></strong></td><td><code>80</code></td><td><code>400 / 0</code></td><td><code>535 req/s</code></td><td><strong><code>150 / 153 ms</code></strong></td><td><strong><code>0</code> parks (<code>0 s</code>!)</strong></td></tr>
        <tr><td><strong><code>leak</code></strong></td><td><code>8</code></td><td><code>210 / 190</code></td><td><code>179 req/s</code></td><td><code>250 / 291 ms</code></td><td><strong><code>344</code> parks (<code>73.3 s</code> sum)</strong></td></tr>
      </table>

      <h4>Real Side-by-Side JMC Capture: <code>pool-leak.jfr</code> vs. <code>pool-right.jfr</code> (Threads Tab)</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/jmc-pool-threads.jpg" alt="JDK Mission Control side-by-side Threads view comparing pool-leak.jfr solid gray parked worker threads across ~1.2 seconds against pool-right.jfr completing in ~250 milliseconds with steady green active slices" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>
      <p class="fig-caption">Click to expand and compare the bottom timestamps! Left (<code>pool-leak.jfr</code>, <code>17.377</code> to <code>18.824</code>): the <code>pool-1-thread-*</code> burst stretches ~<strong>1.2 s</strong> as a solid wall of gray (parked/waiting) with tiny green slivers as threads briefly grab a socket or time out at 250 ms. Right (<code>pool-right.jfr</code>, <code>16.573</code> to <code>17.120</code>): the exact same 400-request burst finishes in ~<strong>250 ms</strong> (<code>16.850</code> to <code>17.100</code>) with steady green active slices marching cleanly across the worker pool.</p>

      <h4>Second JMC Capture: <code>pool-oversized.jfr</code> (pool=80) vs. <code>pool-right.jfr</code> (pool=8)</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/jmc-pool-oversized.jpg" alt="JDK Mission Control side-by-side Threads view comparing pool-oversized.jfr showing 5 slow ~150 ms synchronized waves across ~750 ms against pool-right.jfr finishing cleanly in ~250 ms" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>
      <p class="fig-caption">Spot the 5 evenly spaced notches on the left (<code>pool-oversized.jfr</code>, <code>19.41</code> to <code>20.16</code> = <strong>~750 ms</strong>): every one of the 80 workers grabbed a connection instantly (<strong>0</strong> <code>tryAcquire</code> waits!), then stalled in 5 identical <strong>~150 ms</strong> waves inside the contended database. Compare with <code>pool-right.jfr</code> (right): <strong>~250 ms</strong> total, <strong>3x faster</strong>.</p>

      <div class="callout-watchout"><strong>Common Trap (The <code>avgWait = 0 ms</code> Blind Spot):</strong> Look at <code>oversized (pool=80)</code>: HikariCP acquire wait looks <em>perfect</em> (<code>0</code> <code>tryAcquire</code> parks!), yet median latency exploded <strong>30x</strong> (<code>5 ms &rarr; 150 ms</code>) because the database is choking! Never monitor pool wait time without also monitoring database CPU, locks, and query latency.</div>

      <h4>How to Verify It</h4>
      <pre><code>java -Xms512m -Xmx512m -XX:StartFlightRecording=filename=pool-right.jfr,settings=profile,dumponexit=true jvm/lab/PoolLab.java right
java -Xms512m -Xmx512m -XX:StartFlightRecording=filename=pool-leak.jfr,settings=profile,dumponexit=true jvm/lab/PoolLab.java leak
java -Xms512m -Xmx512m -XX:StartFlightRecording=filename=pool-oversized.jfr,settings=profile,dumponexit=true jvm/lab/PoolLab.java oversized
open -a "JDK Mission Control" pool-right.jfr pool-leak.jfr</code></pre>
    `,
    tip: "Zero pool wait time does not mean your system is healthy: it may just mean you pushed the queue from HikariCP straight into Postgres CPU and locks.",
    selfCheck: [
      { q: "Why did oversized (pool=80) show 0 tryAcquire parks in JFR yet finish 3x slower than right (pool=8)?", a: "Every thread immediately grabbed a connection without queuing in Java, then piled onto the simulated database where contention stretched each query and pushed p50 from 5 ms to 150 ms." },
      { q: "Why did leak mode drop from 1,606 req/s to 179 req/s and time out 190 of 400 requests?", a: "Holding each connection across a 36 ms external HTTP call multiplied hold time 10x (4 ms to 40 ms), keeping all 8 slots saturated and driving max park wait past the 250 ms timeout." },
      { q: "Which two dashboards must you place side by side when tuning HikariCP in production?", a: "Application pool wait/active metrics (Micrometer + jdk.ThreadPark) paired with database active sessions, CPU, and query latency (pg_stat_activity / DB metrics)." }
    ]
  },
  {
    chapter: 4,
    level: "beginner",
    title: "4.1 Platform Threads vs. Virtual Threads (How Mounting Works)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> A classic Java platform thread reserves a heavy OS thread (~1 MB stack) even while sitting idle waiting on HTTP or SQL; a virtual thread is a tiny JVM-managed task that politely steps off its CPU carrier the instant it blocks on I/O.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Platform thread</strong> (1:1 wrapper around a heavy OS kernel thread)</span>
        <span class="term-chip">&middot; <strong>Virtual thread</strong> (lightweight JVM-scheduled thread with a resizable heap stack)</span>
        <span class="term-chip">&middot; <strong>Carrier thread</strong> (small <code>ForkJoinPool</code> OS worker running mounted virtual threads)</span>
        <span class="term-chip">&middot; <strong>Unmount</strong> (saving a blocked virtual thread's stack chunk to heap so another runs)</span>
      </div>

      <h4>1:1 OS Threads vs. M:N Virtual Thread Scheduling</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 156" width="640" height="156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Platform threads map 1-to-1 to OS threads that sit idle during I/O, while many virtual threads unmount cleanly onto heap stacks when blocking so a few carrier OS threads stay busy">
          <defs>
            <marker id="jvmM4a" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#003366"/>
            </marker>
            <marker id="jvmM4b" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#1c5b2a"/>
            </marker>
          </defs>

          <!-- Platform row -->
          <rect x="10" y="10" width="620" height="62" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.2"/>
          <text x="24" y="29" font-size="8.1" font-weight="700" fill="#8f5600">PLATFORM THREADS (1:1 OS mapping)</text>
          <rect x="24" y="36" width="132" height="26" rx="4" fill="#fff" stroke="#b45309"/>
          <text x="90" y="53" text-anchor="middle" font-size="7.1" fill="#8f5600">HTTP req waits 25 ms</text>
          <line class="anim-flow" x1="156" y1="49" x2="188" y2="49" stroke="#003366" stroke-width="1.4" marker-end="url(#jvmM4a)"/>
          <rect x="192" y="36" width="144" height="26" rx="4" fill="#fff" stroke="#b45309"/>
          <text x="264" y="53" text-anchor="middle" font-size="7.1" fill="#151412">OS thread parked &amp; tied up</text>
          <text x="482" y="47" text-anchor="middle" font-size="7.8" font-weight="700" fill="#8f5600">~1 MB reserved stack each</text>
          <text x="482" y="59" text-anchor="middle" font-size="6.8" fill="#8f5600">Bounded pool (e.g. 100–200 threads)</text>

          <!-- Virtual row -->
          <rect x="10" y="84" width="620" height="62" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.2"/>
          <text x="24" y="103" font-size="8.1" font-weight="700" fill="#1c5b2a">VIRTUAL THREADS (M:N onto carrier ForkJoinPool)</text>
          <rect x="24" y="110" width="132" height="26" rx="4" fill="#fff" stroke="#1c5b2a"/>
          <text x="90" y="127" text-anchor="middle" font-size="7.1" fill="#1c5b2a">VT-1 blocks on HTTP/SQL</text>
          <line class="anim-flow" x1="156" y1="123" x2="188" y2="123" stroke="#1c5b2a" stroke-width="1.4" marker-end="url(#jvmM4b)"/>
          <rect x="192" y="110" width="144" height="26" rx="4" fill="#fff" stroke="#1c5b2a"/>
          <text x="264" y="127" text-anchor="middle" font-size="7.1" fill="#1c5b2a"><tspan font-weight="700">Unmounts</tspan> stack to heap</text>
          <line class="anim-flow" x1="336" y1="123" x2="368" y2="123" stroke="#1c5b2a" stroke-width="1.4" marker-end="url(#jvmM4b)"/>
          <rect x="372" y="110" width="244" height="26" rx="4" fill="#fff" stroke="#1c5b2a"/>
          <text x="494" y="127" text-anchor="middle" font-size="7.1" fill="#151412">Carrier instantly runs VT-2, VT-3, ... (15 OS threads!)</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Property</th><th>Platform Thread</th><th>Virtual Thread (Java 21)</th></tr>
        <tr><td><strong>OS mapping</strong></td><td>1:1 kernel thread</td><td>M:N on small carrier pool (~CPU cores)</td></tr>
        <tr><td><strong>Stack memory</strong></td><td>Fixed ~1 MB default reserved</td><td>Resizable heap chunk (a few KB when small)</td></tr>
        <tr><td><strong>Creation cost</strong></td><td>Heavy (~tens of &micro;s + OS syscall)</td><td>Cheap (pure JVM object on heap)</td></tr>
        <tr><td><strong>Scale per JVM</strong></td><td>Hundreds to a few thousand</td><td>Tens of thousands to millions of waiting tasks</td></tr>
        <tr><td><strong>Daemon?</strong></td><td>Optional</td><td>Always daemon (JVM exits without waiting)</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Expecting Faster CPU Math):</strong> Virtual threads increase <em>concurrency</em> for I/O-bound waits, not raw CPU speed. A tight loop crunching crypto hashes or sorting arrays still uses exactly one physical CPU core at a time.</div>

      <h4>How to Verify It</h4>
      <pre><code># Compare OS threads created (jdk.ThreadStart) in platform vs. virtual runs:
/opt/homebrew/opt/openjdk@21/bin/jfr summary /tmp/vt-platform.jfr | grep ThreadStart
/opt/homebrew/opt/openjdk@21/bin/jfr summary /tmp/vt-virtual.jfr  | grep ThreadStart</code></pre>
    `,
    tip: "Think of carrier threads as restaurant chefs and virtual threads as tickets: when one dish sits in the oven (blocking I/O), the chef moves straight to the next ticket.",
    selfCheck: [
      { q: "Why can one JVM easily park 50,000 idle virtual threads where 50,000 platform threads would run out of RAM?", a: "Each virtual thread stores only its active call frames as a resizable chunk on the Java heap (a few KB) instead of reserving a fixed ~1 MB OS kernel stack." },
      { q: "How many OS carrier threads does Java's default virtual-thread ForkJoinPool use?", a: "Roughly equal to the number of available CPU cores (e.g. 10 carriers on a 10-core machine)." },
      { q: "Do virtual threads speed up a purely CPU-bound Fibonacci or video-encoding loop?", a: "No. They shine when threads spend most of their lifetime blocked waiting on I/O (HTTP calls, JDBC reads, sleeps)." }
    ]
  },
  {
    chapter: 4,
    level: "beginner",
    title: "4.2 When Virtual Threads Shine (and When They Do Not)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Turn on virtual threads for I/O-heavy web services (calling databases, Redis, and upstream REST APIs) so simple synchronous code scales like reactive WebFlux, without assuming they magically enlarge your Postgres pool!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>I/O-bound</strong> (most time spent waiting on network/DB sockets or disk)</span>
        <span class="term-chip">&middot; <strong>CPU-bound</strong> (most time spent executing instructions on CPU cores)</span>
        <span class="term-chip">&middot; <strong><code>spring.threads.virtual.enabled=true</code></strong> (Spring Boot 3.2+ switch for Tomcat &amp; tasks)</span>
      </div>

      <h4>Workload Decision Map</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 120" width="640" height="120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decision map showing green wins for I/O-bound REST and JDBC fan-out, amber caution for downstream database limits, and red poor fit for CPU-bound crunching">
          <rect x="10" y="14" width="198" height="92" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.3"/>
          <text x="109" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#1c5b2a">BIG WIN (I/O-bound)</text>
          <text x="109" y="53" text-anchor="middle" font-size="7" fill="#151412">HTTP fan-out / gateways</text>
          <text x="109" y="67" text-anchor="middle" font-size="7" fill="#151412">Simple blocking REST + DB</text>
          <text x="109" y="81" text-anchor="middle" font-size="7" fill="#151412">High-concurrency polling</text>
          <text x="109" y="96" text-anchor="middle" font-size="6.5" font-weight="700" fill="#1c5b2a">Readable code + high scale</text>

          <rect x="221" y="14" width="198" height="92" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.3"/>
          <text x="320" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#8f5600">USE WITH CARE</text>
          <text x="320" y="53" text-anchor="middle" font-size="7" fill="#151412">Heavy ThreadLocal buffers</text>
          <text x="320" y="67" text-anchor="middle" font-size="7" fill="#151412">Legacy synchronized + I/O</text>
          <text x="320" y="81" text-anchor="middle" font-size="7" fill="#151412">Unbounded API bursts</text>
          <text x="320" y="96" text-anchor="middle" font-size="6.5" font-weight="700" fill="#8f5600">Audit locks + add Semaphores</text>

          <rect x="432" y="14" width="198" height="92" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
          <text x="531" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#a61b1b">NO SPEEDUP (CPU-bound)</text>
          <text x="531" y="53" text-anchor="middle" font-size="7" fill="#7f1d1d">Image / video compression</text>
          <text x="531" y="67" text-anchor="middle" font-size="7" fill="#7f1d1d">Crypto hashing / parsing</text>
          <text x="531" y="81" text-anchor="middle" font-size="7" fill="#7f1d1d">In-memory matrix math</text>
          <text x="531" y="96" text-anchor="middle" font-size="6.5" font-weight="700" fill="#991b1b">Core count is still the cap</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Scenario</th><th>Helps?</th><th>Why</th></tr>
        <tr><td>Calling 3 downstream REST APIs sequentially per request</td><td><strong>Yes</strong></td><td>Thousands of concurrent waits on a tiny carrier pool</td></tr>
        <tr><td>Replacing a 200-thread Tomcat bottleneck with slow HTTP clients</td><td><strong>Yes</strong></td><td>New requests stop queuing at thread 201</td></tr>
        <tr><td>10,000 requests hitting a 10-connection HikariCP pool</td><td>No (alone)</td><td>Pool size (Module 03), not Tomcat threads, is the bottleneck!</td></tr>
        <tr><td>Tight CPU JSON serialization loop</td><td>No</td><td>Still bounded by physical CPU cores</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Flooding Downstream Dependencies):</strong> Previously, Tomcat's 200-thread cap accidentally acted as a crude rate limiter protecting your database or payment API. Enabling virtual threads removes that cap immediately: 5,000 requests can surge straight into HikariCP or an upstream service at once!</div>

      <h4>How to Verify It</h4>
      <pre><code># Spring Boot 3.2+ property (Java 21+):
spring.threads.virtual.enabled=true

# Always check downstream limits right after enabling:
# 1) HikariCP pending/acquire metrics (Module 03)
# 2) Upstream HTTP 429/503 rates &amp; timeouts</code></pre>
    `,
    tip: "Virtual threads let you write clean blocking code that scales past Tomcat's 200-thread wall, while Semaphores and HikariCP still guard every downstream dependency.",
    selfCheck: [
      { q: "Why didn't enabling virtual threads speed up a Spring endpoint that spends 99% of its time waiting on a 10-connection Postgres pool?", a: "Virtual threads free up Tomcat workers while waiting, so more requests queue cleanly, but throughput stays capped by HikariCP poolSize / avgHoldTime." },
      { q: "What hidden protective side effect disappears when you replace Tomcat's 200 platform threads with unbounded virtual threads?", a: "Tomcat's max-threads limit was implicitly throttling concurrent requests to downstream services; you now need explicit Semaphores or rate limiters." },
      { q: "Which Spring Boot 3.2+ property turns on virtual threads for request handling?", a: "spring.threads.virtual.enabled=true." }
    ]
  },
  {
    chapter: 4,
    level: "hard",
    title: "4.3 The Java 21 Pinning Trap: <code>synchronized</code> &amp; Native Frames",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> In Java 21 LTS, if a virtual thread performs blocking I/O (or sleeps) while inside a <strong><code>synchronized</code> block or native C/JNI frame</strong>, it gets <em>pinned</em> to its OS carrier thread, turning a 10,000-concurrency engine back into a 10-thread crawl!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Pinning</strong> (virtual thread cannot unmount from its carrier OS thread while blocked)</span>
        <span class="term-chip">&middot; <strong><code>jdk.VirtualThreadPinned</code></strong> (JFR event firing when a VT stays pinned &ge; 20 ms)</span>
        <span class="term-chip">&middot; <strong><code>ReentrantLock</code></strong> (<code>java.util.concurrent</code> lock that unmounts cleanly on Java 21)</span>
        <span class="term-chip">&middot; <strong>JEP 491</strong> (Java 24 enhancement eliminating <code>synchronized</code> pinning)</span>
      </div>

      <h4>PINNED (<code>synchronized</code>) vs. UNPINNED (<code>ReentrantLock</code>) on Java 21</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 156" width="640" height="156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pinned virtual thread holds carrier OS thread hostage inside synchronized during 25 ms I/O, while ReentrantLock lets the virtual thread unmount cleanly so other tasks keep running">
          <!-- PINNED -->
          <rect x="10" y="10" width="620" height="62" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
          <text x="24" y="29" font-size="8" font-weight="700" fill="#a61b1b">PINNED (Java 21: synchronized + blocking I/O)</text>
          <rect x="24" y="37" width="330" height="25" rx="4" fill="#dc2626"/>
          <text x="189" y="53" text-anchor="middle" font-size="7.1" font-weight="700" fill="#fff">Carrier #1 STUCK waiting 25 ms inside synchronized</text>
          <rect x="364" y="37" width="132" height="25" rx="4" fill="#fff" stroke="#dc2626" stroke-dasharray="4 2"/>
          <text x="430" y="53" text-anchor="middle" font-size="6.9" fill="#991b1b">VT-2, VT-3 starved!</text>
          <text x="562" y="48" text-anchor="middle" font-size="7.6" font-weight="700" fill="#a61b1b">1,711 ms</text>
          <text x="562" y="59" text-anchor="middle" font-size="6.6" fill="#a61b1b">600 pin events</text>

          <!-- UNPINNED -->
          <rect x="10" y="84" width="620" height="62" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.2"/>
          <text x="24" y="103" font-size="8" font-weight="700" fill="#1c5b2a">UNPINNED (ReentrantLock + blocking I/O)</text>
          <rect x="24" y="111" width="76" height="25" rx="4" fill="#1c5b2a"/>
          <text x="62" y="127" text-anchor="middle" font-size="6.7" font-weight="700" fill="#fff">VT-1 starts</text>
          <rect x="104" y="111" width="76" height="25" rx="4" fill="#003366"/>
          <text x="142" y="127" text-anchor="middle" font-size="6.7" font-weight="700" fill="#fcba19">VT-2 runs</text>
          <rect x="184" y="111" width="76" height="25" rx="4" fill="#1c5b2a"/>
          <text x="222" y="127" text-anchor="middle" font-size="6.7" font-weight="700" fill="#fff">VT-3 runs</text>
          <rect x="264" y="111" width="232" height="25" rx="4" fill="#fff" stroke="#1c5b2a"/>
          <text x="380" y="127" text-anchor="middle" font-size="7" fill="#1c5b2a">All 600 tasks unmount cleanly during I/O</text>
          <text x="562" y="122" text-anchor="middle" font-size="7.6" font-weight="700" fill="#1c5b2a">43 ms</text>
          <text x="562" y="133" text-anchor="middle" font-size="6.6" fill="#1c5b2a">0 pin events (39.8x!)</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Construct Around Blocking I/O</th><th>Pins on Java 21?</th><th>Fix</th></tr>
        <tr><td><code>synchronized (lock) { io(); }</code></td><td><strong>Yes</strong></td><td>Switch to <code>ReentrantLock</code> (or upgrade to Java 24+ / JEP 491)</td></tr>
        <tr><td><code>synchronized</code> around 2 lines of fast RAM math</td><td>No issue (tiny)</td><td>Leave it alone; pinning hurts only when blocking inside it</td></tr>
        <tr><td><code>ReentrantLock.lock()</code> + <code>try/finally unlock()</code></td><td><strong>No</strong></td><td>Safe on Java 21 LTS; unmounts cleanly</td></tr>
        <tr><td>Native C / JNI library blocking call</td><td><strong>Yes</strong></td><td>Offload to a bounded platform thread pool if hot</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Blaming Mutual Exclusion Instead of Pinning):</strong> Even when every task locks its <em>own private object</em> (zero logical contention!), Java 21 still pins the carrier thread for the entire blocking duration, collapsing throughput worse than a classic 100-thread platform pool!</div>

      <h4>How to Verify It</h4>
      <pre><code># JFR catches pinning natively at ~1% overhead (default threshold 20 ms):
/opt/homebrew/opt/openjdk@21/bin/jfr print --events jdk.VirtualThreadPinned /tmp/vt-pinned.jfr | head -n 30

# Quick flag for local dev tests (prints stack traces to stdout):
java -Djdk.tracePinnedThreads=short jvm/lab/VirtualLab.java pinned</code></pre>
    `,
    tip: "Don't blindly rewrite every synchronized method in your repo: only replace synchronized blocks that wrap blocking I/O or waits, guided by jdk.VirtualThreadPinned in JFR.",
    selfCheck: [
      { q: "Why does synchronized around a 20-nanosecond counter update NOT hurt virtual threads, while synchronized around an HTTP call crushes throughput?", a: "Pinning only starves carrier threads when a virtual thread blocks (waits) while holding the monitor; fast in-memory updates finish instantly." },
      { q: "What Java 21 drop-in lock replaces synchronized to allow virtual threads to unmount cleanly during blocking I/O?", a: "java.util.concurrent.locks.ReentrantLock (acquired with lock() and released inside a finally block)." },
      { q: "Which JFR event flags carrier-thread pinning in OpenJDK 21?", a: "jdk.VirtualThreadPinned (default threshold 20 ms, firing with the virtual thread stack trace)." }
    ]
  },
  {
    chapter: 4,
    level: "intermediate",
    title: "4.4 Never Pool Virtual Threads (Plus <code>ThreadLocal</code> &amp; Rate Limits)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Never put virtual threads into a fixed pool like <code>newFixedThreadPool(10)</code>; spawn one virtual thread per task freely and use a <strong><code>Semaphore</code></strong> whenever you actually want to limit concurrency to a downstream API or database.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>Semaphore</code></strong> (concurrency permit counter acting as a clean bulkhead)</span>
        <span class="term-chip">&middot; <strong>Bulkhead</strong> (cap protecting a fragile service without tying up threads)</span>
        <span class="term-chip">&middot; <strong><code>ThreadLocal</code></strong> (per-thread variable map; risky when scaled to 100K VTs)</span>
      </div>

      <h4>Anti-Pattern (Pooling VTs) vs. Idiomatic Bulkhead (<code>Semaphore</code>)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 116" width="640" height="116" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparing wrong approach pooling 10 virtual threads versus right approach creating one virtual thread per task guarded by a Semaphore of 10 permits">
          <rect x="10" y="14" width="300" height="88" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
          <text x="160" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#a61b1b">WRONG: Pooling Virtual Threads</text>
          <text x="160" y="55" text-anchor="middle" font-size="7.1" fill="#7f1d1d">ExecutorService pool of 10 virtual threads</text>
          <text x="160" y="72" text-anchor="middle" font-size="6.9" fill="#334155">Wastes VT benefit &amp; misleads readers</text>
          <text x="160" y="88" text-anchor="middle" font-size="6.7" font-weight="700" fill="#991b1b">Reuse is for expensive OS threads only!</text>

          <rect x="330" y="14" width="300" height="88" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.2"/>
          <text x="480" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#1c5b2a">RIGHT: 1 VT per Task + Semaphore(10)</text>
          <text x="480" y="55" text-anchor="middle" font-size="7.1" fill="#151412">newVirtualThreadPerTaskExecutor()</text>
          <text x="480" y="72" text-anchor="middle" font-size="6.9" fill="#1c5b2a">Semaphore(10).acquire() guards fragile API</text>
          <text x="480" y="88" text-anchor="middle" font-size="6.7" font-weight="700" fill="#1c5b2a">Clean unmounting + exact concurrency cap</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Old Platform-Thread Habit</th><th>Modern Java 21 Virtual-Thread Habit</th></tr>
        <tr><td><code>Executors.newFixedThreadPool(50)</code></td><td><code>Executors.newVirtualThreadPerTaskExecutor()</code></td></tr>
        <tr><td>Size thread pool to cap calls to a partner API</td><td>Use <code>Semaphore(N)</code> around the partner API call</td></tr>
        <tr><td>Cache <code>byte[4096]</code> or formatters inside <code>ThreadLocal</code></td><td>Keep small objects local or use a bounded pool (avoid 100K copies!)</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (400 MB+ <code>ThreadLocal</code> Surprise):</strong> Remember <code>ChurnLab.java</code>'s <code>ThreadLocal&lt;byte[4096]&gt;</code> from Module 02? On 200 Tomcat threads that costs only 800 KB. On 100,000 virtual threads it silently allocates <strong>~400 MB+</strong> of pinned buffers!</div>

      <h4>How to Verify It</h4>
      <pre><code>// Bounded bulkhead around a fragile external service:
Semaphore limit = new Semaphore(10);
try (var exec = Executors.newVirtualThreadPerTaskExecutor()) {
    exec.submit(() -> {
        limit.acquire();
        try { return callPartnerApi(); }
        finally { limit.release(); }
    });
}</code></pre>
    `,
    tip: "Threads are now cheap enough to create per task and throw away; pool only scarce external resources (DB connections, HTTP clients, heavy native buffers).",
    selfCheck: [
      { q: "Why should you never pool virtual threads the way you pool platform threads?", a: "Virtual threads are cheap heap objects meant to be created per task and discarded; pooling them artificially re-introduces scarce-resource management for zero benefit." },
      { q: "How should you cap simultaneous calls to a fragile external API when using virtual threads?", a: "Wrap the external API call with a java.util.concurrent.Semaphore(N) (or bulkhead library) so excess virtual threads unmount safely while waiting for a permit." },
      { q: "Why can heavy ThreadLocal caches hurt memory badly after migrating a service to virtual threads?", a: "Instead of one copy per ~200 Tomcat threads, each of thousands or hundreds of thousands of virtual threads allocates its own copy." }
    ]
  },
  {
    chapter: 4,
    level: "hard",
    title: "4.5 Hands-On Lab: <code>VirtualLab.java</code> (Measured OpenJDK 21 Results)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Running 600 concurrent 25 ms I/O tasks on a 10-core Apple Silicon Mac with OpenJDK 21 exposes pinning ruthlessly: clean virtual threads finish in <strong>44 ms</strong>, per-task <code>synchronized</code> collapses to <strong>1,711 ms</strong> (<strong>600 pin events!</strong>), and switching just the lock to <code>ReentrantLock</code> snaps right back to <strong>43 ms</strong> (<strong>39.8x faster!</strong>).</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Per-task lock</strong> (fresh lock object per task so zero logical lock contention exists)</span>
        <span class="term-chip">&middot; <strong><code>jdk.ThreadStart</code></strong> (count of real OS threads started during the run)</span>
        <span class="term-chip">&middot; <strong><code>jdk.VirtualThreadPinned</code></strong> (JFR event proving carrier pinning)</span>
      </div>

      <h4>Measured OpenJDK 21 Results (600 Tasks, 25 ms I/O, 10 Cores)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 184" width="640" height="184" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Measured VirtualLab.java wall time: unpinned 43 ms and virtual 44 ms, platform 187 ms, and pinned 1711 ms with 600 VirtualThreadPinned events">
          <rect x="12" y="10" width="616" height="164" rx="6" fill="#fff" stroke="#cbd5e1"/>
          <text x="320" y="30" text-anchor="middle" font-size="8.6" font-weight="700" fill="#003366">Wall-Clock Time for 600 Concurrent 25 ms I/O Tasks (lower is better)</text>

          <text x="26" y="61" font-size="7.7" font-weight="700" fill="#1c5b2a">unpinned</text>
          <rect x="108" y="48" width="14" height="22" rx="3" fill="#1c5b2a"/>
          <text x="130" y="63" font-size="7.4" font-weight="700" fill="#1c5b2a">43 ms · 13,954 req/s · 15 OS threads · 0 pins</text>

          <text x="26" y="94" font-size="7.7" font-weight="700" fill="#1c5b2a">virtual</text>
          <rect x="108" y="81" width="15" height="22" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="131" y="96" font-size="7.4" font-weight="700" fill="#1c5b2a">44 ms · 13,636 req/s · 15 OS threads · 0 pins</text>

          <text x="26" y="127" font-size="7.7" font-weight="700" fill="#8f5600">platform (100)</text>
          <rect x="108" y="114" width="54" height="22" rx="3" fill="#fef6df" stroke="#b45309"/>
          <text x="170" y="129" font-size="7.4" font-weight="700" fill="#8f5600">187 ms · 3,209 req/s · 104 OS threads</text>

          <text x="26" y="160" font-size="7.7" font-weight="700" fill="#a61b1b">pinned</text>
          <rect x="108" y="147" width="498" height="22" rx="3" fill="#fef2f2" stroke="#dc2626"/>
          <text x="357" y="162" text-anchor="middle" font-size="7.4" font-weight="700" fill="#991b1b">1,711 ms · 351 req/s · 600 VirtualThreadPinned events (39.8x slower!)</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Mode</th><th>Wall Time</th><th>Throughput</th><th><code>jdk.ThreadStart</code></th><th><code>VirtualThreadPinned</code></th></tr>
        <tr><td><strong><code>unpinned</code> (<code>ReentrantLock</code>)</strong></td><td><strong><code>43 ms</code></strong></td><td><strong><code>13,954 req/s</code></strong></td><td><code>15</code></td><td><strong><code>0</code></strong></td></tr>
        <tr><td><strong><code>virtual</code> (clean)</strong></td><td><strong><code>44 ms</code></strong></td><td><strong><code>13,636 req/s</code></strong></td><td><code>15</code></td><td><strong><code>0</code></strong></td></tr>
        <tr><td><strong><code>platform</code> (100 threads)</strong></td><td><code>187 ms</code></td><td><code>3,209 req/s</code></td><td><code>104</code></td><td><code>0</code></td></tr>
        <tr><td><strong><code>pinned</code> (<code>synchronized</code>)</strong></td><td><strong><code>1,711 ms</code></strong></td><td><code>351 req/s</code></td><td><code>18</code></td><td><strong><code>600</code></strong></td></tr>
      </table>

      <h4>Real Side-by-Side JMC Capture: <code>vt-unpinned.jfr</code> vs. <code>vt-pinned.jfr</code> (Event Browser + Flame Graph)</h4>
      <div class="svg-wrap" style="padding:8px;">
        <img src="img/jmc-vt-pinned.jpg?v=2" alt="JDK Mission Control side-by-side Event Browser comparing vt-unpinned.jfr showing Virtual Thread Pinned 0 against vt-pinned.jfr showing Virtual Thread Pinned 600 events of 25-30 ms each and Flame Graph ending in VirtualThread.parkOnCarrierThread" style="display:block;width:100%;height:auto;border-radius:6px;" />
      </div>
      <p class="fig-caption">Click to expand! Left (<code>vt-unpinned.jfr</code>, <code>ReentrantLock</code>): <code>Virtual Thread Pinned</code> is completely <strong>empty (0 events)</strong>. Right (<code>vt-pinned.jfr</code>, per-task <code>synchronized</code>): <strong><code>600</code></strong> <code>jdk.VirtualThreadPinned</code> events lasting <strong><code>25.2 to 30.0 ms</code></strong> each, with <code>Java Monitor Blocked = 0</code> (proving zero shared-lock contention!). Bottom Flame Graph traces all 600 pins straight through <code>VirtualLab.sleepIo</code> &rarr; <code>VirtualThread.parkOnCarrierThread</code>.</p>

      <div class="callout-watchout"><strong>Common Trap (Worse Than Doing Nothing):</strong> Notice <code>pinned (1,711 ms)</code> was <strong>9.1x slower</strong> than the old 100-thread platform pool (<code>187 ms</code>)! Always profile with JFR under staging load when migrating a Java 21 service to virtual threads before flipping production traffic.</div>

      <h4>How to Verify It</h4>
      <pre><code>java -Xms512m -Xmx512m -XX:StartFlightRecording=filename=/tmp/vt-pinned.jfr,settings=profile,dumponexit=true jvm/lab/VirtualLab.java pinned
java -Xms512m -Xmx512m -XX:StartFlightRecording=filename=/tmp/vt-unpinned.jfr,settings=profile,dumponexit=true jvm/lab/VirtualLab.java unpinned
open -a "JDK Mission Control" /tmp/vt-pinned.jfr /tmp/vt-unpinned.jfr</code></pre>
    `,
    tip: "One JFR check for jdk.VirtualThreadPinned after enabling virtual threads catches the single worst Java 21 performance regression in seconds.",
    selfCheck: [
      { q: "Why did VirtualLab use a brand-new Object perTaskLock = new Object() inside pinned mode?", a: "To prove there was zero shared-lock contention: the 39.8x slowdown came strictly from Java 21 pinning carrier threads inside synchronized during I/O." },
      { q: "Why did pinned mode run ~9.1x slower than the classic 100-thread platform pool?", a: "With 10 CPU cores, pinning caps concurrency at ~10 carriers (~60 waves of 25 ms = ~1.7 s), far below 100 concurrent platform threads (6 waves = ~187 ms)." },
      { q: "In JFR summary, what single line immediately confirmed the root cause difference between pinned and unpinned?", a: "jdk.VirtualThreadPinned: 600 events in pinned mode vs. 0 events in unpinned mode." }
    ]
  },
  {
    chapter: 5,
    level: "beginner",
    title: "5.1 How Tiered Compilation Works (Interpreter &rarr; C1 &rarr; C2)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Java starts running bytecode right away in the slow Interpreter for fast startup, promotes warm methods to the quick C1 compiler to collect profiles, and finally compiles the hottest loops into blazing machine code with C2.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>JIT</strong> (Just-In-Time compiler: translates hot bytecode to native CPU code at runtime)</span>
        <span class="term-chip">&middot; <strong>C1</strong> (client compiler: fast compile, moderate optimization, gathers branch stats)</span>
        <span class="term-chip">&middot; <strong>C2</strong> (server compiler: slower compile, peak optimizations like inlining &amp; loop unrolling)</span>
        <span class="term-chip">&middot; <strong>OSR</strong> (On-Stack Replacement: swapping a long-running loop into native code mid-execution)</span>
      </div>

      <h4>HotSpot Tiered Compilation Pipeline (Measured in <code>WarmupLab.java</code>)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 118" width="640" height="118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tiered compilation flow from Tier 0 Interpreter at 28 M ops/s to Tier 3 C1 at 472 M ops/s to Tier 4 C2 at 1014 M ops/s">
          <defs>
            <marker id="jvmM5a" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#003366"/>
            </marker>
          </defs>
          <rect x="10" y="18" width="180" height="72" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
          <text x="100" y="39" text-anchor="middle" font-size="8" font-weight="700" fill="#a61b1b">Tier 0: Interpreter</text>
          <text x="100" y="55" text-anchor="middle" font-size="7" fill="#7f1d1d">Zero compile delay</text>
          <text x="100" y="72" text-anchor="middle" font-size="7.5" font-weight="700" fill="#a61b1b">28.4 M ops/s</text>

          <line class="anim-flow" x1="190" y1="54" x2="226" y2="54" stroke="#003366" stroke-width="1.5" marker-end="url(#jvmM5a)"/>

          <rect x="230" y="18" width="180" height="72" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.3"/>
          <text x="320" y="39" text-anchor="middle" font-size="8" font-weight="700" fill="#8f5600">Tier 3: C1 + Profiling</text>
          <text x="320" y="55" text-anchor="middle" font-size="7" fill="#8f5600">Fast compile + branch data</text>
          <text x="320" y="72" text-anchor="middle" font-size="7.5" font-weight="700" fill="#8f5600">452–472 M ops/s (~16x)</text>

          <line class="anim-flow" x1="410" y1="54" x2="446" y2="54" stroke="#003366" stroke-width="1.5" marker-end="url(#jvmM5a)"/>

          <rect x="450" y="18" width="180" height="72" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.3"/>
          <text x="540" y="39" text-anchor="middle" font-size="8" font-weight="700" fill="#1c5b2a">Tier 4: C2 Peak JIT</text>
          <text x="540" y="55" text-anchor="middle" font-size="7" fill="#1c5b2a">Inlining, unrolling, EA</text>
          <text x="540" y="72" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1c5b2a">1,014 M ops/s (~35.7x!)</text>

          <text x="320" y="106" text-anchor="middle" font-size="6.9" fill="#475569">When Tier 4 finishes, HotSpot marks the old Tier 3 method <tspan font-weight="700">made not entrant</tspan> and switches new calls to native C2 code.</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Tier</th><th>Compiler</th><th>Best Strength</th></tr>
        <tr><td><strong><code>0</code></strong></td><td>Interpreter</td><td>Instant startup, collects initial call counts</td></tr>
        <tr><td><strong><code>1</code></strong></td><td>C1 (no profiling)</td><td>Trivial getters/setters that do not need C2</td></tr>
        <tr><td><strong><code>3</code></strong></td><td>C1 (full profiling)</td><td>Quick speedup while gathering branch/type profiles</td></tr>
        <tr><td><strong><code>4</code></strong></td><td>C2 (optimizing)</td><td>Maximum steady-state speed + Escape Analysis</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Measuring Cold Code):</strong> Benchmarking the first 100 ms of a Java process measures the Interpreter and background C1/C2 compilation, <em>not</em> your steady-state app! Always discard warmup iterations (or use JMH).</div>

      <h4>How to Verify It</h4>
      <pre><code>java -cp /tmp/warmuplab -XX:+PrintCompilation WarmupLab tiered | grep "hotMix"
# 61  171  3  WarmupLab::hotMix (42 bytes)
# 61  172  4  WarmupLab::hotMix (42 bytes)
# 61  171  3  WarmupLab::hotMix (42 bytes)   made not entrant</code></pre>
    `,
    tip: "Tier 3 (C1) is the scout that runs fast and maps out which branches actually fire; Tier 4 (C2) uses that map to emit peak native code.",
    selfCheck: [
      { q: "Why does OpenJDK run both C1 and C2 instead of jumping straight from Interpreter to C2?", a: "C1 compiles fast for quick startup speedup while gathering branch and type profiling statistics that help C2 make much smarter speculative optimizations." },
      { q: "What does the % symbol mean beside a method in -XX:+PrintCompilation output?", a: "On-Stack Replacement (OSR): HotSpot compiled a hot loop and jumped directly into the native version mid-iteration without waiting for the method to return." },
      { q: "What does 'made not entrant' mean next to a Tier 3 line after Tier 4 finishes?", a: "That future calls should skip the older C1 version and enter the freshly compiled Tier 4 (C2) native code instead." }
    ]
  },
  {
    chapter: 5,
    level: "intermediate",
    title: "5.2 Why Load Tests Start Slow (Warmup, <code>CodeCache</code> &amp; Deopt)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> When a fresh Java pod receives traffic, the first few seconds feel slower because C2 compiler threads temporarily share CPU with your requests; once <code>hotMix</code> settles in the <code>CodeCache</code>, throughput plateaus cleanly.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>CodeCache</code></strong> (reserved native memory area storing JIT-compiled machine code)</span>
        <span class="term-chip">&middot; <strong>Deoptimization</strong> (falling back to Interpreter when a C2 assumption breaks)</span>
        <span class="term-chip">&middot; <strong><code>TieredStopAtLevel=1</code></strong> (flag turning off C2 for faster startup in short CLI tools)</span>
      </div>

      <h4>The Classic Warmup Curve (Real <code>WarmupLab.java</code> Batches)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 132" width="640" height="132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="WarmupLab throughput across 8 batches showing 786 M ops/s in batch 1, a dip to 620 M ops/s in batch 2 during C2 compilation, then steady 950-1014 M ops/s in batches 3 through 8">
          <rect x="12" y="10" width="616" height="112" rx="6" fill="#fff" stroke="#cbd5e1"/>
          <text x="320" y="28" text-anchor="middle" font-size="8.2" font-weight="700" fill="#003366">WarmupLab tiered: Measured Throughput Across 8 Batches (M ops/s)</text>
          <!-- bars max 1014 -> height 64 -->
          <rect x="48"  y="56" width="50" height="46" rx="3" fill="#fef6df" stroke="#b45309"/>
          <text x="73"  y="51" text-anchor="middle" font-size="6.8" font-weight="700" fill="#8f5600">786</text>
          <text x="73"  y="113" text-anchor="middle" font-size="6.7" fill="#334155">B1</text>

          <rect x="118" y="66" width="50" height="36" rx="3" fill="#fef2f2" stroke="#dc2626"/>
          <text x="143" y="61" text-anchor="middle" font-size="6.8" font-weight="700" fill="#a61b1b">620 (dip!)</text>
          <text x="143" y="113" text-anchor="middle" font-size="6.7" fill="#334155">B2</text>

          <rect x="188" y="42" width="50" height="60" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="213" y="38" text-anchor="middle" font-size="6.8" font-weight="700" fill="#1c5b2a">1014</text>
          <text x="213" y="113" text-anchor="middle" font-size="6.7" fill="#334155">B3</text>

          <rect x="258" y="45" width="50" height="57" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="283" y="41" text-anchor="middle" font-size="6.8" font-weight="700" fill="#1c5b2a">971</text>
          <text x="283" y="113" text-anchor="middle" font-size="6.7" fill="#334155">B4</text>

          <rect x="328" y="43" width="50" height="59" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="353" y="39" text-anchor="middle" font-size="6.8" font-weight="700" fill="#1c5b2a">996</text>
          <text x="353" y="113" text-anchor="middle" font-size="6.7" fill="#334155">B5</text>

          <rect x="398" y="42" width="50" height="60" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="423" y="38" text-anchor="middle" font-size="6.8" font-weight="700" fill="#1c5b2a">1013</text>
          <text x="423" y="113" text-anchor="middle" font-size="6.7" fill="#334155">B6</text>

          <rect x="468" y="45" width="50" height="57" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="493" y="41" text-anchor="middle" font-size="6.8" font-weight="700" fill="#1c5b2a">968</text>
          <text x="493" y="113" text-anchor="middle" font-size="6.7" fill="#334155">B7</text>

          <rect x="538" y="46" width="50" height="56" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="563" y="42" text-anchor="middle" font-size="6.8" font-weight="700" fill="#1c5b2a">948</text>
          <text x="563" y="113" text-anchor="middle" font-size="6.7" fill="#334155">B8</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Event</th><th>What You See in Prod</th><th>Practical Fix</th></tr>
        <tr><td><strong>Cold warmup</strong></td><td>High latency for first 10–60 s after pod boot</td><td>Run readiness warmup requests before joining Load Balancer</td></tr>
        <tr><td><strong>Deoptimization</strong></td><td>Rare new code path briefly drops C2 back to Tier 0</td><td>Usually harmless; watch only repeated deopt storms</td></tr>
        <tr><td><strong><code>CodeCacheFull</code></strong></td><td>Sudden permanent cliff (JIT stops compiling!)</td><td>Raise <code>-XX:ReservedCodeCacheSize</code> if JFR flags it</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Leaving <code>-XX:TieredStopAtLevel=1</code> on Web Services):</strong> Disabling C2 speeds up short CLI tools or tiny Lambda cold starts, but in <code>WarmupLab.java</code> it permanently capped peak throughput at <strong>472 M ops/s</strong> vs. <strong>1,014 M ops/s</strong> (losing over half your CPU efficiency!).</div>

      <h4>How to Verify It</h4>
      <pre><code># Confirm CodeCache never filled up during a recording:
/opt/homebrew/opt/openjdk@21/bin/jfr summary /tmp/jit-tiered.jfr | grep CodeCache</code></pre>
    `,
    tip: "Hit your Spring Boot pod's top read endpoint once inside a startup warmup probe before sending real user traffic: new replicas land warm instead of dropping p99.",
    selfCheck: [
      { q: "Why did batch 2 briefly dip slower than batch 1 (620 vs 786 M ops/s) before jumping past 1,000 M ops/s in batch 3?", a: "Background JIT compilation threads briefly competed for CPU and triggered OSR transitions before the compiled C2 code took over." },
      { q: "What happens to a running Java service if jdk.CodeCacheFull fires and stays full?", a: "HotSpot stops JIT-compiling new hot methods, leaving newly loaded paths stuck running slowly in the Interpreter." },
      { q: "When is -XX:TieredStopAtLevel=1 actually a sensible trade-off?", a: "Short-lived CLI tools, build scripts, or brief serverless invocations where fast startup matters more than long-running peak throughput." }
    ]
  },
  {
    chapter: 5,
    level: "hard",
    title: "5.3 Kubernetes CPU Limits &amp; CFS Throttling p99 Spikes",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> If a container has <code>limits.cpu: 500m</code>, Linux gives it only <strong>50 ms of CPU per 100 ms clock window</strong>; a tiny burst of GC + HTTP threads burns all 50 ms in 10 ms and gets <em>frozen solid</em> for the remaining 90 ms!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>CFS quota</strong> (Linux scheduler budget per 100 ms period enforcing <code>limits.cpu</code>)</span>
        <span class="term-chip">&middot; <strong><code>nr_throttled</code></strong> (count of 100 ms periods where Linux paused your container)</span>
        <span class="term-chip">&middot; <strong><code>requests.cpu</code></strong> (guaranteed Kubernetes share used for pod scheduling)</span>
        <span class="term-chip">&middot; <strong><code>ActiveProcessorCount</code></strong> (number of CPUs Java ergonomics sees inside the pod)</span>
      </div>

      <h4>How <code>limits.cpu: 500m</code> Turns 30% Avg CPU Into 90 ms Pauses</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 128" width="640" height="128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="One 100 ms Linux CFS period with 500m CPU limit showing 5 threads burning the 50 ms quota in the first 10 ms and being frozen for the next 90 ms">
          <rect x="12" y="12" width="616" height="104" rx="6" fill="#fff" stroke="#cbd5e1"/>
          <text x="320" y="30" text-anchor="middle" font-size="8.2" font-weight="700" fill="#003366">One 100 ms CFS Period (limits.cpu: 500m = 50 ms total across ALL threads)</text>

          <rect x="28" y="46" width="68" height="34" rx="3" fill="#1c5b2a"/>
          <text x="62" y="61" text-anchor="middle" font-size="6.8" font-weight="700" fill="#fff">0–10 ms</text>
          <text x="62" y="73" text-anchor="middle" font-size="6.2" fill="#eaf4ec">5 threads = 50 ms</text>

          <rect x="98" y="46" width="514" height="34" rx="3" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
          <text x="355" y="66" text-anchor="middle" font-size="8" font-weight="700" fill="#a61b1b">FROZEN BY LINUX CFS: 10–100 ms (90 ms tail latency spike!)</text>

          <text x="320" y="102" text-anchor="middle" font-size="7" fill="#475569">Even though the app looks calm over 1 minute, every brief GC/JIT/HTTP burst hits the 100 ms wall.</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Kubernetes CPU Config</th><th>Behavior on Multi-Threaded Java</th><th>Risk</th></tr>
        <tr><td><strong>Tight limit (<code>500m</code>)</strong></td><td>5 threads burn quota in 10 ms, freeze 90 ms</td><td>Severe p99 spikes even at low avg CPU</td></tr>
        <tr><td><strong>Generous limit (<code>2000m+</code>)</strong></td><td>Room for GC/JIT bursts + normal traffic</td><td>Balanced isolation &amp; low throttling</td></tr>
        <tr><td><strong>No CPU limit (<code>requests</code> only)</strong></td><td>Bursts smoothly on spare node CPU</td><td>Fair-share via <code>requests.cpu</code> when node is full</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (JVM Ergonomics Misreading Fractional CPUs):</strong> Remember in <code>WarmupLab.java</code> when we passed <code>-XX:ActiveProcessorCount=2</code>? Java automatically scaled <code>CICompilerCount=2</code>, <code>ParallelGCThreads=2</code>, and <code>ConcGCThreads=1</code>! Older JVMs (before 8u191/11) ignored container limits completely and spun up dozens of GC/JIT threads that instantly hit CFS throttling.</div>

      <h4>How to Verify It</h4>
      <pre><code># Inside a Linux / Kubernetes pod (cgroup v2):
cat /sys/fs/cgroup/cpu.stat
# Watch nr_throttled and throttled_usec! Rising fast = CFS throttling p99 spikes.

# Check what CPU count and GC/JIT thread counts Java actually picked:
java -XX:ActiveProcessorCount=2 -XX:+PrintFlagsFinal -version 2>&amp;1 \
  | grep -E "ActiveProcessorCount|CICompilerCount|ParallelGCThreads|ConcGCThreads"</code></pre>
    `,
    tip: "Always check cgroup cpu.stat nr_throttled before tuning GC flags in Kubernetes: a 90 ms stop-the-world pause with zero GC activity is often Linux CFS throttling.",
    selfCheck: [
      { q: "How can a Java pod running at only 30% average CPU still suffer repeated 90 ms latency freezes?", a: "Multi-threaded bursts (GC, JIT, HTTP) burn the entire 100 ms CFS CPU quota within a few milliseconds, so Linux pauses the whole pod until the next 100 ms period starts." },
      { q: "Which file in Linux cgroup v2 containers directly reports whether CPU limits are throttling your JVM?", a: "/sys/fs/cgroup/cpu.stat (check nr_throttled and throttled_usec)." },
      { q: "What ergonomic settings did Java 21 automatically shrink when WarmupLab ran with -XX:ActiveProcessorCount=2?", a: "CICompilerCount (2), ParallelGCThreads (2), and ConcGCThreads (1), preventing excessive thread contention inside small pods." }
    ]
  },
  {
    chapter: 5,
    level: "hard",
    title: "5.4 Reading JIT &amp; Container Signals in JFR (Plus the 100 ms Trap)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> When checking why a Java service runs slower after deploy or inside Docker, match the symptom clock first (first 10 s vs. random 90 ms stalls vs. hours later) so you inspect the exact right tool immediately.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>jdk.Compilation</code></strong> (JFR event recording slow JIT compiles; <strong>100 ms threshold</strong> in default/profile)</span>
        <span class="term-chip">&middot; <strong><code>jdk.CodeCacheFull</code></strong> (JFR alert when native code storage fills up)</span>
        <span class="term-chip">&middot; <strong><code>PrintCompilation</code></strong> (stdout log showing every C1/C2 compile, even 1 ms ones)</span>
      </div>

      <h4>Three-Symptom Triage Flowchart (Final JVM Lab Map)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 120" width="640" height="120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three symptom lanes: slow first 10 seconds points to JIT warmup and PrintCompilation, random 80 to 100 ms stalls at low CPU points to cgroup cpu.stat throttling, and sudden cliff hours later points to CodeCacheFull">
          <rect x="10" y="14" width="198" height="92" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.3"/>
          <text x="109" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#8f5600">Slow First 10–60 s</text>
          <text x="109" y="54" text-anchor="middle" font-size="7" fill="#151412">Check: PrintCompilation</text>
          <text x="109" y="69" text-anchor="middle" font-size="6.9" fill="#334155">Tier 3 &rarr; Tier 4 warmup</text>
          <text x="109" y="88" text-anchor="middle" font-size="6.6" font-weight="700" fill="#8f5600">Fix: startup warmup probe</text>

          <rect x="221" y="14" width="198" height="92" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
          <text x="320" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#a61b1b">Random 80–100 ms Stalls</text>
          <text x="320" y="54" text-anchor="middle" font-size="7" fill="#7f1d1d">Check: cgroup cpu.stat</text>
          <text x="320" y="69" text-anchor="middle" font-size="6.9" fill="#334155">nr_throttled climbing</text>
          <text x="320" y="88" text-anchor="middle" font-size="6.6" font-weight="700" fill="#a61b1b">Fix: raise/remove CPU limit</text>

          <rect x="432" y="14" width="198" height="92" rx="6" fill="#eef3f8" stroke="#003366" stroke-width="1.3"/>
          <text x="531" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#003366">Sudden Cliff Hours Later</text>
          <text x="531" y="54" text-anchor="middle" font-size="7" fill="#151412">Check: jdk.CodeCacheFull</text>
          <text x="531" y="69" text-anchor="middle" font-size="6.9" fill="#334155">JIT halted compiling</text>
          <text x="531" y="88" text-anchor="middle" font-size="6.6" font-weight="700" fill="#003366">Fix: ReservedCodeCacheSize</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>JFR Event</th><th>Default / Profile Threshold</th><th>Why It Can Surprise You</th></tr>
        <tr><td><code>jdk.Compilation</code></td><td><strong><code>100 ms</code></strong></td><td>Shows <code>0</code> in <code>WarmupLab</code> because compiles finished in ~1–5 ms!</td></tr>
        <tr><td><code>jdk.CodeCacheStatistics</code></td><td>Periodic (<code>6</code> events in tiered)</td><td>Always emitted; tracks used vs. reserved code cache</td></tr>
        <tr><td><code>jdk.CodeCacheFull</code></td><td>Every occurrence</td><td>Zero normally; any non-zero count is a red alert</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Assuming <code>jdk.Compilation = 0</code> Means Nothing Compiled):</strong> On our real <code>WarmupLab</code> run, <code>jfr summary</code> reported <strong><code>0</code></strong> <code>jdk.Compilation</code> events even though C1 and C2 compiled dozens of methods! Use <code>-XX:+PrintCompilation</code> (or lower the JFR threshold in a custom <code>.jfc</code>) when verifying fast compilations.</div>

      <h4>How to Verify It</h4>
      <pre><code># Full 5-module JVM triage sequence in one glance:
# 1) GC pauses?       -> jfr summary (GCPhasePause)
# 2) Object churn?    -> jfr summary (ObjectAllocationSample)
# 3) DB pool wait?    -> jfr print --events jdk.ThreadPark
# 4) VT pinning?      -> jfr summary (VirtualThreadPinned)
# 5) Container limit? -> cat /sys/fs/cgroup/cpu.stat (nr_throttled)</code></pre>
    `,
    tip: "Every JVM p99 mystery falls to one of those 5 checks: GC, churn, pool/thread parking, virtual-thread pinning, or JIT/CPU throttling.",
    selfCheck: [
      { q: "Why did jfr summary report 0 jdk.Compilation events during WarmupLab even though C2 visibly doubled throughput?", a: "The default/profile JFR configuration records jdk.Compilation only for compiles taking >= 100 ms; fast compiles finish in a few milliseconds and fall below that threshold." },
      { q: "If a production pod shows zero GC pauses, zero ThreadPark waits, zero VirtualThreadPinned events, and periodic ~90 ms stalls, what Linux file should you check next?", a: "/sys/fs/cgroup/cpu.stat to check if Kubernetes CPU limits are causing CFS throttling." },
      { q: "Which JFR event proves whether JIT native code storage ran out of space?", a: "jdk.CodeCacheFull (paired with jdk.CodeCacheStatistics for usage trends)." }
    ]
  },
  {
    chapter: 5,
    level: "intermediate",
    title: "5.5 Hands-On Lab: <code>WarmupLab.java</code> (Measured OpenJDK 21 Results)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Running the exact same hashing loop in <code>WarmupLab.java</code> proves all three execution tiers side by side: Interpreter crawls at <strong>28.4 M ops/s</strong>, C1-only jumps to <strong>472 M ops/s</strong>, and full Tiered C2 hits <strong>1,014 M ops/s</strong> (<strong>35.7x faster!</strong>).</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong><code>-Xint</code></strong> (forces pure Tier 0 Interpreter; zero JIT compilation)</span>
        <span class="term-chip">&middot; <strong><code>-XX:TieredStopAtLevel=1</code></strong> (stops at C1; disables C2)</span>
        <span class="term-chip">&middot; <strong><code>sink</code></strong> (checksum verifying identical work and blocking dead-code elimination)</span>
      </div>

      <h4>Measured OpenJDK 21 Peak Throughput (M ops/s, Higher Is Better)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 156" width="640" height="156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Measured WarmupLab peak throughput: interpreted 28.4 M ops/s, c1only 472.1 M ops/s, and tiered C2 1014.3 M ops/s">
          <rect x="12" y="10" width="616" height="136" rx="6" fill="#fff" stroke="#cbd5e1"/>
          <text x="320" y="30" text-anchor="middle" font-size="8.6" font-weight="700" fill="#003366">Peak Throughput on Identical hotMix() Loop (M ops/s)</text>

          <text x="26" y="62" font-size="7.7" font-weight="700" fill="#a61b1b">interpreted</text>
          <rect x="116" y="49" width="14" height="22" rx="3" fill="#fef2f2" stroke="#dc2626"/>
          <text x="138" y="64" font-size="7.4" font-weight="700" fill="#a61b1b">28.4 M ops/s (1x baseline)</text>

          <text x="26" y="95" font-size="7.7" font-weight="700" fill="#8f5600">c1only</text>
          <rect x="116" y="82" width="218" height="22" rx="3" fill="#fef6df" stroke="#b45309"/>
          <text x="342" y="97" font-size="7.4" font-weight="700" fill="#8f5600">472.1 M ops/s (16.6x faster)</text>

          <text x="26" y="128" font-size="7.7" font-weight="700" fill="#1c5b2a">tiered (C2)</text>
          <rect x="116" y="115" width="468" height="22" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="350" y="130" text-anchor="middle" font-size="7.4" font-weight="700" fill="#1c5b2a">1,014.3 M ops/s (35.7x vs. -Xint · 2.15x vs. C1!)</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Mode</th><th>Peak Throughput</th><th>Best Batch Time</th><th>Notes</th></tr>
        <tr><td><strong><code>interpreted</code> (<code>-Xint</code>)</strong></td><td><code>28.4 M ops/s</code></td><td><code>17.58 ms</code> (500K ops)</td><td>16x fewer ops per batch to finish cleanly</td></tr>
        <tr><td><strong><code>c1only</code> (<code>TieredStopAtLevel=1</code>)</strong></td><td><code>472.1 M ops/s</code></td><td><code>16.95 ms</code> (8M ops)</td><td>Zero C2 dip, permanently caps peak speed</td></tr>
        <tr><td><strong><code>tiered</code> (default C1 &rarr; C2)</strong></td><td><strong><code>1,014.3 M ops/s</code></strong></td><td><strong><code>7.89 ms</code> (8M ops)</strong></td><td>Brief <code>batch=2</code> dip (<code>12.91 ms</code>), then plateau</td></tr>
        <tr><td><strong><code>limited2cpu</code> (<code>ActiveProcessorCount=2</code>)</strong></td><td><code>1,023.9 M ops/s</code></td><td><code>7.81 ms</code> (8M ops)</td><td><code>CICompilerCount=2, ParallelGC=2, ConcGC=1</code></td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Single-File <code>java</code> With <code>-Xint</code>):</strong> Always pre-compile with <code>javac</code> before passing <code>-Xint</code>! Running single-file source directly forces <code>javac</code> itself to run interpreted, turning a 0.2 s test into several sluggish seconds.</div>

      <h4>How to Verify It</h4>
      <pre><code>javac -d /tmp/warmuplab jvm/lab/WarmupLab.java
java -cp /tmp/warmuplab WarmupLab tiered
java -cp /tmp/warmuplab -XX:TieredStopAtLevel=1 WarmupLab c1only
java -cp /tmp/warmuplab -Xint WarmupLab interpreted</code></pre>
    `,
    tip: "Measure your JVM track skills end to end: build/run all 5 labs (GcLab, ChurnLab, PoolLab, VirtualLab, WarmupLab) and you will recognize almost any real Java latency profile in seconds.",
    selfCheck: [
      { q: "Why did WarmupLab run 500K ops/batch in interpreted mode instead of 8M ops/batch?", a: "Because interpreted bytecode is ~35x slower than C2 native code; running 500K keeps each batch near ~17 ms so the full run still finishes quickly." },
      { q: "Did tiered mode and c1only compute the exact same result checksum?", a: "Yes: both printed sink=-7834532122416179001 across all 8 batches (64M ops total)." },
      { q: "Why should you pre-compile with javac before running a benchmark with -Xint?", a: "So javac compilation overhead does not itself execute inside the slow bytecode interpreter." }
    ]
  }
];
