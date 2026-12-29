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
  }
];
