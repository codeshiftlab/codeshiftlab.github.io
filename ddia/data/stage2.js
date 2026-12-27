// DDIA 2nd Edition - Stage 2: Medium (Ch. 1–2 · 20 Questions)
window.QUIZ_STAGES[2] = [
  {
    "id": "ddia_c1_m1",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Medium",
    "question": "Why do large companies stop letting BI analysts run heavy queries straight against production <strong>OLTP</strong> databases even when SQL handles both query types?",
    "options": [
      "SQL cannot compute SUM or COUNT in OLTP engines.",
      "Analytical scans hurt end-user latency, data spans siloed OLTP databases, schemas differ from BI needs, and networks restrict PII access.",
      "BI tools cannot connect over TCP/IP.",
      "OLTP databases refuse to store more than 10 GB of rows."
    ],
    "answerIndex": 1,
    "explanation": "<p>The split is driven by performance isolation, combining siloed services into one queryable place, storage/schema optimization, and security boundaries.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Four reasons to separate OLTP &amp; OLAP: <em>silos, schemas, performance, security.</em></p>"
  },
  {
    "id": "ddia_c1_m2",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Medium",
    "question": "Why is a <strong>cloud-hosted database</strong> often <em>more cost-effective</em> for interactive analytics than for a steady 24/7 OLTP workload?",
    "options": [
      "Cloud providers charge nothing for analytical storage.",
      "OLTP workloads cannot run inside virtual machines.",
      "Self-hosted servers cannot run SQL aggregations.",
      "Interactive OLAP is bursty, massive parallel compute runs briefly then sits idle, so elasticity avoids paying for peak idle capacity."
    ],
    "answerIndex": 3,
    "explanation": "<p>Steady, predictable loads let you run owned/reserved hardware near high utilization cheaply; variable/spiky loads reward elastic cloud scaling.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Predictable flat load → self-host can win on price. Spiky bursty load → cloud elasticity shines.</p>"
  },
  {
    "id": "ddia_c1_m3",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Medium",
    "question": "Which statement accurately captures a <strong>major operational downside</strong> of adopting a managed proprietary cloud service over self-hosting?",
    "options": [
      "Managed services always require manual RAID disk replacement by the customer.",
      "Cloud providers prevent horizontal scaling.",
      "You cannot use HTTPS encryption with cloud APIs.",
      "You lose low-level OS/internal visibility during outages or perf bugs and face vendor lock-in when APIs are non-standard."
    ],
    "answerIndex": 3,
    "explanation": "<p>Outsourcing ops trades control for convenience: black-box debugging, forced deprecations, outages outside your control, and switching costs when APIs diverge.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Open/standard APIs (e.g., S3-compatible, Postgres-compatible) reduce, but never eliminate, vendor lock-in.</p>"
  },
  {
    "id": "ddia_c1_m4",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Medium",
    "question": "Why do cloud-native databases typically treat <strong>local VM SSDs</strong> as ephemeral caches rather than primary durable storage?",
    "options": [
      "Local SSDs cannot store binary data.",
      "Operating systems automatically wipe local SSDs every hour.",
      "Because if a VM crashes or is resized onto different physical hardware, its attached local disk becomes inaccessible.",
      "Local SSDs are slower than network object storage."
    ],
    "answerIndex": 2,
    "explanation": "<p>In the cloud, compute instances come and go. Durability lives in a separate storage layer (such as S3 or a dedicated log store), decoupling compute scaling from data survival.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Disaggregated cloud-native design assumes any compute VM can vanish at any moment.</p>"
  },
  {
    "id": "ddia_c1_m5",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Medium",
    "question": "Which risk is introduced when a cloud-native database is <strong>multitenant</strong> (multiple customers sharing hardware)?",
    "options": [
      "Object storage stops supporting Parquet files.",
      "One tenant's workload burst or vulnerability can impact another tenant's performance (noisy neighbor) or data isolation if poorly engineered.",
      "Customers can no longer use SQL queries.",
      "Backups are automatically disabled."
    ],
    "answerIndex": 1,
    "explanation": "<p>Multitenancy boosts hardware efficiency and lowers cost, but requires careful quotas, fair scheduling, encryption, and tenant isolation boundaries.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always evaluate noisy-neighbor protection and security isolation in multitenant SaaS DBs.</p>"
  },
  {
    "id": "ddia_c1_m6",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Medium",
    "question": "How does the <strong>real-time / product analytics</strong> category (ClickHouse, Pinot, Druid) differ from traditional batch OLAP warehouses?",
    "options": [
      "It ingests events in real time and serves low-latency analytical queries directly to end-user-facing product features.",
      "It stores only single-user mobile preferences.",
      "It cannot run in the cloud.",
      "It forbids aggregations like COUNT or AVG."
    ],
    "answerIndex": 0,
    "explanation": "<p>Traditional warehouses prioritize batch throughput for internal BI; product-analytics engines optimize ingestion freshness and sub-second interactive latency for external users.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Customer-facing live analytics charts → Pinot / Druid / ClickHouse.</p>"
  },
  {
    "id": "ddia_c1_m7",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Medium",
    "question": "Which legal/business reason forces an otherwise small global app to run a <strong>geographically distributed</strong> architecture?",
    "options": [
      "HTTP/2 only works inside Europe.",
      "Data residency laws mandating that personal, medical, or financial records stay stored and processed inside specific jurisdictions.",
      "Passkeys require at least 10 continents.",
      "Single-node CPUs cannot parse UTF-8."
    ],
    "answerIndex": 1,
    "explanation": "<p>Even when traffic easily fits on one server, data residency regulations require pinning user data geographically to compliant regions.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Not all distribution is about scale, latency, HA, residency, and even carbon-aware scheduling count!</p>"
  },
  {
    "id": "ddia_c1_m8",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Medium",
    "question": "How does <strong>capacity planning</strong> change when a team shifts from self-hosted servers to metered cloud services?",
    "options": [
      "It disappears completely because cloud resources are infinite and free.",
      "Engineers never need to monitor CPU or query latency again.",
      "It shifts into financial planning / cost optimization and tracking service quotas and concurrency limits.",
      "You only need to buy physical RAM once a year."
    ],
    "answerIndex": 2,
    "explanation": "<p>Metered billing replaces buying disks ahead of time with continuous FinOps cost discipline, and hidden cloud quotas can still outage your system if ignored.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Cloud removes disk-rack chores, NOT operations or quota planning!</p>"
  },
  {
    "id": "ddia_c1_m9",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Medium",
    "question": "What is the primary limitation of calling a <strong>serverless (FaaS)</strong> function for long-running, latency-sensitive data workloads?",
    "options": [
      "Execution time limits, restricted runtime environments, and cold-start latency on first invocation.",
      "Functions are permanently locked to one single physical CPU forever.",
      "Serverless platforms prohibit metered billing.",
      "Functions cannot make outbound HTTPS calls."
    ],
    "answerIndex": 0,
    "explanation": "<p>FaaS trades direct server control for autoscaling and pay-per-execution billing, introducing cold starts, max runtime caps, and ephemeral execution hosts.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Great for bursty event glue; watch out for cold starts and timeout caps.</p>"
  },
  {
    "id": "ddia_c1_m10",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Medium",
    "question": "Which statement best describes the relationship between <strong>a database tool</strong> and <strong>system-of-record vs. derived-data</strong> roles?",
    "options": [
      "Kafka can never store authoritative events.",
      "Derived data systems are never redundant.",
      "The classification depends on how your application uses the store, not on the database product itself.",
      "PostgreSQL can only ever be a system of record; it can never hold derived data."
    ],
    "answerIndex": 2,
    "explanation": "<p>A single technology (e.g., Postgres, Redis, or a log) can act as source of truth in one design and as a rebuildable derived view in another. Clarity comes from documenting data flow ownership.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Document which arrow flows from where, ambiguity about source of truth breeds bugs.</p>"
  },
  {
    "id": "ddia_c2_m1",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Medium",
    "question": "Why should response times generally be measured on the <strong>client side</strong> rather than only inside the server request handler?",
    "options": [
      "Server timers miss network delay, OS socket backlog, queueing before thread pickup, and outbound NIC buffering, all of which the client feels.",
      "Server logs always delete p99 outliers.",
      "Servers cannot read system clocks accurately.",
      "Client browsers ignore DNS lookup times."
    ],
    "answerIndex": 0,
    "explanation": "<p>Server timers miss network delay, OS socket backlog, queueing before thread pickup, and outbound NIC buffering, all of which the client feels.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Service time ≠ client-observed response time! Queueing hides outside the handler.</p>"
  },
  {
    "id": "ddia_c2_m2",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Medium",
    "question": "What is the exact difference between <strong>service time</strong> and <strong>queueing delay</strong>?",
    "options": [
      "Service time includes network round-trip across the Atlantic.",
      "They always remain constant as load approaches 100%.",
      "Service time is when the server is actively processing the request; queueing delay is time waiting for resources before/after active work.",
      "Queueing delay only occurs in message brokers like Kafka."
    ],
    "answerIndex": 2,
    "explanation": "<p>Service time is when the server is actively processing the request; queueing delay is time waiting for resources before/after active work.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Near capacity, queueing delay dominates total response time, service time barely changes.</p>"
  },
  {
    "id": "ddia_c2_m3",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Medium",
    "question": "In the social network case study, how do you solve <strong>write-time fan-out</strong> bottlenecks caused by celebrities with 100M followers?",
    "options": [
      "Delete the materialized view entirely.",
      "Use a hybrid approach: push regular users' posts to follower timeline caches on write, but keep celebrity posts separately and merge them on read.",
      "Drop every post from celebrity accounts randomly.",
      "Force every user to poll JOIN queries every 1 second."
    ],
    "answerIndex": 1,
    "explanation": "<p>Use a hybrid approach: push regular users' posts to follower timeline caches on write, but keep celebrity posts separately and merge them on read.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Power-law skew calls for hybrid push + pull!</p>"
  },
  {
    "id": "ddia_c2_m4",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Medium",
    "question": "For a user who <strong>follows 50,000 accounts</strong> (not a celebrity poster), why is dropping some writes to their materialized timeline often acceptable?",
    "options": [
      "Because materialized views cannot store timestamps.",
      "Because a single human won't realistically read all posts from 50,000 accounts, showing a sampled feed avoids wasting massive write capacity.",
      "Because SQL forbids more than 200 rows per user.",
      "Because HTTP drops every tenth JSON object automatically."
    ],
    "answerIndex": 1,
    "explanation": "<p>Because a single human won't realistically read all posts from 50,000 accounts, showing a sampled feed avoids wasting massive write capacity.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Optimize nonfunctional trade-offs around actual human behavior!</p>"
  },
  {
    "id": "ddia_c2_m5",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Medium",
    "question": "Why does <strong>head-of-line blocking</strong> cause huge variability in response times?",
    "options": [
      "It forces every TCP packet to shrink to 1 byte.",
      "DNS servers alphabetize IP addresses before replying.",
      "It permanently disables RAID controllers.",
      "A few slow requests tie up limited parallel workers/cores, stalling fast requests queued behind them so fast work looks slow to clients."
    ],
    "answerIndex": 3,
    "explanation": "<p>A few slow requests tie up limited parallel workers/cores, stalling fast requests queued behind them so fast work looks slow to clients.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Even a 5 ms request waits 500 ms if stuck behind a 495 ms request in the same queue.</p>"
  },
  {
    "id": "ddia_c2_m6",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Medium",
    "question": "Why are <strong>software faults</strong> typically more dangerous than individual <strong>hardware faults</strong> in large distributed clusters?",
    "options": [
      "Software bugs can always be fixed by adding dual power supplies.",
      "Hardware faults always corrupt every machine in every region at once.",
      "Hard drives never fail in modern datacenters.",
      "Software bugs are strongly correlated, every node runs identical code and can fail simultaneously when triggered (e.g., leap-second or firmware bugs)."
    ],
    "answerIndex": 3,
    "explanation": "<p>Software bugs are strongly correlated, every node runs identical code and can fail simultaneously when triggered (e.g., leap-second or firmware bugs).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Independence lets redundancy work; correlation defeats identical replicas!</p>"
  },
  {
    "id": "ddia_c2_m7",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Medium",
    "question": "What is the main motivation behind <strong>fault injection / chaos engineering</strong>?",
    "options": [
      "Avoid fixing known hardware defects.",
      "Replace unit tests with random database wipes.",
      "Increase annual cloud hosting bills intentionally.",
      "Continuously exercise and verify error-handling and failover paths in reality so rare faults don't surprise you during real outages."
    ],
    "answerIndex": 3,
    "explanation": "<p>Continuously exercise and verify error-handling and failover paths in reality so rare faults don't surprise you during real outages.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Untested failover is just a wish, most critical bugs hide in poorly exercised error handling.</p>"
  },
  {
    "id": "ddia_c2_m8",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Medium",
    "question": "Why do classic <strong>shared-disk (NAS/SAN)</strong> architectures struggle to scale horizontally like <strong>shared-nothing</strong> systems?",
    "options": [
      "Contention and distributed locking overhead across multiple nodes sharing the same filesystem/block array limit scalability.",
      "Shared-nothing systems never use networks.",
      "NAS devices cannot connect to Ethernet.",
      "Shared-disk systems cannot store more than 1 GB."
    ],
    "answerIndex": 0,
    "explanation": "<p>Contention and distributed locking overhead across multiple nodes sharing the same filesystem/block array limit scalability.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Cloud-native disaggregated storage avoids NAS/SAN bottlenecks by exposing DB-specialized APIs.</p>"
  },
  {
    "id": "ddia_c2_m9",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Medium",
    "question": "Why is <strong>vertical scaling (shared-memory)</strong> usually <em>superlinear</em> in cost?",
    "options": [
      "Vertical scaling requires rewriting SQL into COBOL.",
      "Cloud providers ban renting instances with more than 2 cores.",
      "A machine with 2× CPU/RAM typically costs far more than 2× as much, and internal bus/lock contention yields less than 2× throughput.",
      "Threads in one process cannot share RAM."
    ],
    "answerIndex": 2,
    "explanation": "<p>A machine with 2× CPU/RAM typically costs far more than 2× as much, and internal bus/lock contention yields less than 2× throughput.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Still, vertical scaling is simplest first, don't shard until one big box genuinely runs out!</p>"
  },
  {
    "id": "ddia_c2_m10",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Medium",
    "question": "Why can <strong>two systems with identical 100 MB/s throughput</strong> require completely different architectures?",
    "options": [
      "Bytes per second cannot be measured over Ethernet.",
      "Large requests never encounter latency.",
      "100,000 req/s × 1 KB is bound by concurrency, headers, and per-request overhead; 3 req/min × 2 GB is bound by streaming buffers and disk/network pipes.",
      "Only 1 KB requests can be cached."
    ],
    "answerIndex": 2,
    "explanation": "<p>100,000 req/s × 1 KB is bound by concurrency, headers, and per-request overhead; 3 req/min × 2 GB is bound by streaming buffers and disk/network pipes.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always describe load with concrete shape parameters, not just a single MB/s headline.</p>"
  },
  {
    "id": "ddia_c2_m11",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Medium",
    "question": "In our hospital alert feed lab, why did <strong>push mode</strong> (fan-out on write) collapse from 12,969 req/s to <strong>619 req/s</strong> during the broadcast storm?",
    "options": [
      "Every single broadcast alert inserted 500 rows into clinician_feed inside one transaction, causing heavy write amplification and index churn.",
      "Postgres automatically drops all indexes when a table passes 1 million rows.",
      "k6 disabled HTTP keep-alive connections specifically for push mode.",
      "Fan-out on write always skips writing to the primary alerts table."
    ],
    "answerIndex": 0,
    "explanation": "<p>In the broadcast storm (1 patient followed by all 500 clinicians), just 9,289 push alerts generated roughly <strong>4.64 million rows</strong> in <code>clinician_feed</code> and updated <code>idx_feed_clinician_created</code> 500 times per request.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Precomputing feeds accelerates reads, but celebrity/broadcast write amplification destroys write throughput.</p>"
  },
  {
    "id": "ddia_c2_m12",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Medium",
    "question": "When pgAdmin shows <code>2026-12-24 14:11:08.889707-07</code> for a Postgres <strong><code>TIMESTAMPTZ</code></strong> column, what is actually stored on disk?",
    "options": [
      "A plain text string including the '-07' timezone suffix.",
      "Unsigned seconds since the 1970-01-01 Unix epoch.",
      "Two separate columns: local wall time and the IANA region name.",
      "A signed 8-byte integer of microseconds since 2000-01-01 00:00:00 UTC."
    ],
    "answerIndex": 3,
    "explanation": "<p>Postgres stores <code>TIMESTAMPTZ</code> (internal OID <code>1184</code>) as a signed 64-bit integer counting microseconds from <code>2000-01-01 00:00:00 UTC</code> (negative before 2000, up to 294,276 AD). The <code>-07</code> offset is applied only at display time from your session's <code>TimeZone</code> setting.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Postgres does not save the original timezone label inside <code>TIMESTAMPTZ</code>; store it separately if you ever need it.</p>"
  },
  {
    "id": "ddia_c2_m13",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Medium",
    "question": "According to DDIA Figure 2-4, why must you measure <strong>response time on the client side</strong> instead of trusting a timer inside your backend controller?",
    "options": [
      "Backend servers cannot access the system clock accurately enough for milliseconds.",
      "A server-side timer misses network latency and queueing delay before the request reaches your code (head-of-line blocking).",
      "Clients automatically ignore garbage collection pauses when timing requests.",
      "Postgres refuses to execute SQL queries when a Java timer is active."
    ],
    "answerIndex": 1,
    "explanation": "<p>Queueing delay is <strong>not</strong> part of service time. If a request sits in an OS or Tomcat queue behind a slow request, a timer inside your controller only measures the fast service time and completely misses the real wait the user experienced.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Like a coffee shop line, only the customer's watch captures both waiting in line and making the latte.</p>"
  }
];
