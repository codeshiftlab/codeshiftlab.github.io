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
      <pre><code>/opt/homebrew/opt/openjdk@21/bin/jfr summary run.jfr
/opt/homebrew/opt/openjdk@21/bin/jfr print --events jdk.GCPhasePause run.jfr | head -n 40</code></pre>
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
        <span class="term-chip">&middot; <strong>Generational ZGC</strong> (low-pause concurrent GC; flag <code>-XX:+ZGenerational</code> in Java 21, default ZGC mode in Java 24+)</span>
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
java -Xms2g -Xmx2g -XX:+UseZGC -XX:+ZGenerational -Xlog:gc* -version | head -n 5</code></pre>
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
#    (On Java 24+, omit -XX:+ZGenerational because it is the default.)
java -Xms2g -Xmx2g -XX:+UseZGC -XX:+ZGenerational \\
  -XX:StartFlightRecording=filename=zgc.jfr,settings=profile,dumponexit=true \\
  jvm/lab/GcLab.java

# 3. Quick CLI comparison
/opt/homebrew/opt/openjdk@21/bin/jfr summary g1gc.jfr | grep -E "GCPhasePause|GarbageCollection"
/opt/homebrew/opt/openjdk@21/bin/jfr summary zgc.jfr  | grep -E "GCPhasePause|GarbageCollection"</code></pre>

      <table class="guide-table">
        <tr><th>Heap / Collector</th><th>Throughput</th><th>p50</th><th>p95</th><th>p99</th><th>max</th></tr>
        <tr><td><strong>2 GB · G1GC</strong></td><td><code>238,854 req/s</code></td><td><code>0.003 ms</code></td><td><code>0.006 ms</code></td><td><code>0.017 ms</code></td><td><code>4.713 ms</code></td></tr>
        <tr><td><strong>2 GB · Gen ZGC</strong></td><td><code>147,783 req/s</code></td><td><code>0.005 ms</code></td><td><code>0.012 ms</code></td><td><code>0.026 ms</code></td><td><strong><code>0.709 ms</code></strong></td></tr>
        <tr><td><strong>1 GB · Gen ZGC</strong> (tight!)</td><td><code>133,929 req/s</code></td><td><code>0.006 ms</code></td><td><code>0.016 ms</code></td><td><code>0.029 ms</code></td><td><code>4.036 ms</code> (stall)</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Do Not Commit <code>.jfr</code> Files):</strong> JFR recordings are big binary files (tens of MB). Add <code>*.jfr</code> to <code>.gitignore</code> and only commit lightweight PNG screenshots if you want visuals in Git.</div>

      <h4>How to Verify It</h4>
      <pre><code># Install JDK Mission Control on macOS if not installed yet:
brew install --cask jdk-mission-control
open -a "JDK Mission Control" g1gc.jfr zgc.jfr</code></pre>
    `,
    tip: "Always fix -Xms and -Xmx to the same value when comparing two collectors so heap-resizing noise does not distort pause timings.",
    selfCheck: [
      { q: "Why did Generational ZGC jump from 0.709 ms max at 2 GB heap to 4.036 ms at 1 GB heap?", a: "Under heavy 256 KB/req churn, 1 GB left too little free headroom for concurrent GC, causing an allocation stall." },
      { q: "What flag do you drop when running Generational ZGC on Java 24 or newer?", a: "-XX:+ZGenerational, because generational mode became ZGC's default." },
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
      <p class="fig-caption">Look closely at the <strong>Longest Pause</strong> units! Left (<code>zgc.jfr</code>): <strong>2.3 to 16.4 &micro;s</strong> (microseconds, axis cap <code>25 &micro;s</code>). Right (<code>g1gc.jfr</code>): <strong>1.44 to 20.93 ms</strong> (milliseconds, axis cap <code>20 ms</code>): roughly <strong>1,000x shorter</strong> GC pauses under Generational ZGC!</p>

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
  }
];
