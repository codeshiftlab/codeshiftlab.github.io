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
  }
];
