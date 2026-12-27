// DDIA 2nd Edition - Stage 3: Hard (Ch. 1–2 · 20 Questions)
window.QUIZ_STAGES[3] = [
  {
    "id": "ddia_c1_h1",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Hard",
    "question": "A 6-person startup building a B2B SaaS app wants to split its clean Java monolith into 18 microservices, each with its own database and Kubernetes pipeline. What is the <strong>strongest DDIA-aligned pushback</strong>?",
    "options": [
      "PostgreSQL cannot run behind more than one microservice.",
      "HTTP cannot carry JSON between services.",
      "Microservices are forbidden on cloud infrastructure.",
      "Microservices primarily solve organizational scaling across independent teams; for 6 engineers they add local-testing, deployment, API-evolution, and consistency overhead with minimal benefit."
    ],
    "answerIndex": 3,
    "explanation": "<p>Microservices are a technical solution to a <em>people coordination problem</em>. A small team pays huge complexity costs (network failures, distributed tracing, contract versioning, no shared transactions) without needing team isolation yet.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Match service boundaries to real team boundaries, don't cosplay Netflix at 6 engineers.</p>"
  },
  {
    "id": "ddia_c1_h2",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Hard",
    "question": "Your checkout service calls a payment microservice over HTTP and hits a <strong>5-second timeout</strong>. What can your service safely conclude?",
    "options": [
      "TCP guarantees you always know whether the remote code committed.",
      "The payment definitely succeeded and you should mark the order Paid.",
      "The payment definitely failed and was never charged.",
      "The outcome is ambiguous, the request may have dropped before arriving, failed mid-way, or succeeded while the response dropped, so blind retries risk double-charging."
    ],
    "answerIndex": 3,
    "explanation": "<p>Network timeouts reveal <em>no</em> truth about whether the remote side executed the mutation. Safe retries require idempotency keys or explicit reconciliation (explored deeply in Chapters 8–9).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Timeout = 'unknown state', NOT 'failed'! Never blindly retry non-idempotent writes.</p>",
    "svg": "<svg viewBox=\"0 0 540 82\" width=\"540\" height=\"82\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"20\" width=\"110\" height=\"40\" rx=\"5\" fill=\"#003366\"/><text x=\"65\" y=\"44\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#fff\">Checkout</text><line x1=\"120\" y1=\"34\" x2=\"365\" y2=\"34\" stroke=\"#003366\" stroke-width=\"2\"/><text x=\"242\" y=\"26\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#003366\">POST /charge ($50)</text><line x1=\"365\" y1=\"48\" x2=\"175\" y2=\"48\" stroke=\"#d8292f\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/><text x=\"155\" y=\"52\" font-size=\"12\" font-weight=\"700\" fill=\"#d8292f\">✕</text><text x=\"270\" y=\"66\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"700\" fill=\"#9e1c20\">5s timeout reached: no response received</text><rect x=\"370\" y=\"20\" width=\"156\" height=\"40\" rx=\"5\" fill=\"#fef6df\" stroke=\"#b45309\" stroke-width=\"1.5\"/><text x=\"448\" y=\"38\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#8f5600\">Payment Service</text><text x=\"448\" y=\"52\" text-anchor=\"middle\" font-size=\"8.2\" fill=\"#8f5600\">State: ???</text></svg>"
  },
  {
    "id": "ddia_c1_h3",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Hard",
    "question": "Team A builds a Reporting service that reads <strong>directly from Team B's private PostgreSQL tables</strong> instead of calling Team B's API or consuming events. Six months later Team B renames a column and breaks production. Which core principle was violated?",
    "options": [
      "Database-per-service encapsulation, sharing a DB turns its internal schema into a brittle, implicit public API and couples performance.",
      "Data minimization (Datensparsamkeit).",
      "Separation of storage and compute.",
      "High-performance computing checkpointing."
    ],
    "answerIndex": 0,
    "explanation": "<p>When two teams share a database directly, schema refactoring becomes a cross-team outage risk and Reporting's heavy queries can starve Team B's OLTP traffic.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Integrate across services via explicit versioned APIs (OpenAPI/gRPC) or event streams, not shared tables.</p>"
  },
  {
    "id": "ddia_c1_h4",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Hard",
    "question": "A legacy database migrated to a cloud VM using <strong>network-attached virtual block storage (e.g., EBS)</strong> experiences sharp p99 tail-latency spikes during minor datacenter network blips. Why?",
    "options": [
      "Because object storage deletes EBS blocks every 24 hours.",
      "Because virtual disks cannot read files larger than 1 MB.",
      "Because every 4 KiB block I/O call is secretly a remote network request exposed to network jitter and emulation overhead.",
      "Because local RAM disables TCP congestion control."
    ],
    "answerIndex": 2,
    "explanation": "<p>Traditional engines assume local disks respond without network hops. Emulating a block device over the network amplifies tail latency, one major reason cloud-native databases write batched logs/blocks directly to specialized storage layers.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Lift-and-shift onto virtual block disks inherits network failure modes on every page I/O.</p>"
  },
  {
    "id": "ddia_c1_h5",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Hard",
    "question": "A team processes a 200 GB analytical dataset using a <strong>128-core distributed cluster</strong> over the network, yet a colleague's single-threaded DuckDB script on one laptop finishes 3× faster. What architectural lesson does this demonstrate?",
    "options": [
      "DuckDB secretly uses GPUs on every laptop.",
      "Coordination, serialization, and network-transfer overhead can easily outweigh extra CPU cores, benchmark a single-node engine first (COST).",
      "Distributed systems are always buggy and cannot sort numbers.",
      "Single-threaded programs never experience bugs."
    ],
    "answerIndex": 1,
    "explanation": "<p>Modern single-node hardware + vectorized engines (DuckDB, SQLite, KùzuDB) have enormous throughput. Distributing prematurely adds shuffling and coordination costs that can lose to one fast box.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always ask: <em>Does this actually exceed one big modern machine?</em></p>"
  },
  {
    "id": "ddia_c1_h6",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Hard",
    "question": "Your fraud-detection team claims an <strong>HTAP database</strong> means you can finally delete your company's enterprise data warehouse. Is that true?",
    "options": [
      "No, while HTAP helps single-app workloads needing live writes + scans, large orgs still have dozens of separate OLTP DBs and external SaaS APIs that must be joined in one warehouse.",
      "Yes, because HTAP uses RDMA inside AWS S3.",
      "No, HTAP cannot execute any SELECT queries.",
      "Yes, HTAP merges every SaaS API and microservice automatically."
    ],
    "answerIndex": 0,
    "explanation": "<p>HTAP excels when a single operational app (like real-time fraud scoring) needs hybrid access, but it doesn't solve cross-service/cross-SaaS data silos across an enterprise.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> HTAP complements warehouses; it rarely replaces them across multi-service organizations.</p>"
  },
  {
    "id": "ddia_c1_h7",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Hard",
    "question": "A European user submits a valid <strong>GDPR right-to-be-forgotten</strong> deletion request. Deleting their row from PostgreSQL took 2 ms, yet why is the engineering team still NOT done?",
    "options": [
      "Because HTTP DELETE automatically expires after 1 second.",
      "Because GDPR bans using PostgreSQL.",
      "Because TLS certificates embed every user's profile.",
      "Because the user's data may also live inside immutable append-only event logs, backups, data lakes, warehouses, search indexes, and trained ML models."
    ],
    "answerIndex": 3,
    "explanation": "<p>Deletion ripples through every derived store and immutable log. Systems built on append-only durability (and ML models trained on raw history) face hard legal/technical tension with erasure requests.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Map your full derived-data graph <em>before</em> GDPR erasure requests arrive!</p>"
  },
  {
    "id": "ddia_c1_h8",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Hard",
    "question": "Why does a <strong>cloud datacenter</strong> use IP/Ethernet Clos networks with VMs/TLS, whereas a <strong>scientific HPC supercomputer</strong> relies on RDMA/shared memory with torus topologies?",
    "options": [
      "Supercomputers never need electricity or cooling.",
      "Cloud serves mutually untrusting multitenant online services needing isolation and continuous availability, while HPC assumes high trust and co-located tightly coupled batch simulations.",
      "Cloud networks cannot transmit more than 1 Mbps.",
      "HPC forbids checkpointing computation to disk."
    ],
    "answerIndex": 1,
    "explanation": "<p>Different failure and trust assumptions dictate completely different architectures: HPC optimizes tightly coupled low-latency math with checkpoint/restart; cloud optimizes multi-tenant security and nonstop availability.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> HPC optimizes <em>time-to-job-completion</em>; cloud optimizes <em>always-on isolation</em>.</p>"
  },
  {
    "id": "ddia_c1_h9",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Hard",
    "question": "Your team wants to analyze raw customer support transcripts with Python NLP models and run computer vision on uploaded photos, while BI analysts want SQL revenue tables. Which architecture fits best?",
    "options": [
      "Store everything only inside a single normalized OLTP checkout table.",
      "Run ClickHouse exclusively for JPEG image storage.",
      "Land raw unstructured/structured data in an object-storage data lake (for Python/Spark/ML) and curate structured SQL models into a data warehouse (for BI).",
      "Disable ETL and let Python scripts query production checkout rows during peak traffic."
    ],
    "answerIndex": 2,
    "explanation": "<p>Data lakes excel at raw multimodal files and custom Python/Spark feature engineering; warehouses excel at curated SQL analytics, often fed downstream from the lake.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Raw multimodal lake upstream + curated SQL warehouse downstream covers both audiences cleanly.</p>"
  },
  {
    "id": "ddia_c1_h10",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Hard",
    "question": "A company logs every user's <strong>exact GPS coordinates and IP history indefinitely</strong> 'just in case product analytics needs it someday.' Which risk assessment reflects DDIA 2nd Edition Chapter 1?",
    "options": [
      "Logging GPS avoids the need for SOC 2 Type 2 audits.",
      "IP addresses never reveal approximate geographic location.",
      "Beyond disk bills, indefinite sensitive storage carries breach liability, GDPR purpose-limitation violations, and real user-safety risks from compelled government disclosure.",
      "Extra storage is practically free on S3, so retaining raw location history indefinitely has zero downside."
    ],
    "answerIndex": 2,
    "explanation": "<p>Storage cost isn't just $/GB, it includes legal/regulatory exposure, breach fallout, and compelling-process risks where location/IP logs can expose sensitive user activities.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Price data retention with <em>risk + liability</em>, not just S3 $/GB-month.</p>"
  },
  {
    "id": "ddia_c2_h1",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Hard",
    "question": "Your API suffered a brief spike 10 minutes ago. External user traffic is now back to normal, yet CPU stays pegged at 100% and errors remain near 100% until you restart the fleet. What phenomenon is this?",
    "options": [
      "Linear scalability kicking in automatically.",
      "Blameless postmortem recovery.",
      "Normal median (p50) percentile smoothing.",
      "A metastable failure sustained by an internal feedback loop such as a retry storm."
    ],
    "answerIndex": 3,
    "explanation": "<p>A metastable failure sustained by an internal feedback loop such as a retry storm.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Metastable failures persist <em>after</em> the trigger vanishes, break the loop with backoff+jitter, circuit breakers, and load shedding!</p>"
  },
  {
    "id": "ddia_c2_h2",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Hard",
    "question": "To render one product page, your gateway issues <strong>50 parallel RPC calls</strong> to backend microservices. Each microservice boasts a 99% latency SLO (1% slow). Roughly what % of user page loads hit at least one slow call?",
    "options": [
      "~39.5% (1 − 0.99⁵⁰) due to tail latency amplification.",
      "Exactly 1.0% because the calls run in parallel.",
      "100% always.",
      "0.02% because parallel calls divide latency."
    ],
    "answerIndex": 0,
    "explanation": "<p>~39.5% (1 − 0.99⁵⁰) due to tail latency amplification.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Parallel fan-out waits for the <em>slowest</em> call, amplifying tail latency dramatically!</p>",
    "svg": "<svg viewBox=\"0 0 540 82\" width=\"540\" height=\"82\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"12\" width=\"94\" height=\"58\" rx=\"5\" fill=\"#003366\"/><text x=\"57\" y=\"44\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#fff\">Gateway</text><line x1=\"104\" y1=\"24\" x2=\"178\" y2=\"24\" stroke=\"#1c5b2a\" stroke-width=\"1.6\"/><rect x=\"182\" y=\"17\" width=\"120\" height=\"14\" rx=\"2\" fill=\"#1c5b2a\"/><text x=\"310\" y=\"28\" font-size=\"8\" fill=\"#1c5b2a\">49 calls fast (~15 ms)</text><line x1=\"104\" y1=\"54\" x2=\"178\" y2=\"54\" stroke=\"#a61b1b\" stroke-width=\"1.6\"/><rect x=\"182\" y=\"47\" width=\"286\" height=\"14\" rx=\"2\" fill=\"#a61b1b\"/><text x=\"476\" y=\"58\" font-size=\"8\" font-weight=\"700\" fill=\"#8b1e1e\">1 tail call!</text></svg>"
  },
  {
    "id": "ddia_c2_h3",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Hard",
    "question": "A dashboard reports global API p99 by taking the <strong>arithmetic mean of each pod's p99</strong> across 20 Kubernetes pods. What is wrong with this metric?",
    "options": [
      "p99 is only valid when averaged across 24-hour buckets.",
      "Kubernetes pods cannot emit histogram metrics.",
      "Averaging percentiles is mathematically meaningless, it ignores skewed request counts and distributions. Merge the underlying histograms (e.g., HdrHistogram/DDSketch/t-digest) instead.",
      "Arithmetic mean always overestimates the exact true p99."
    ],
    "answerIndex": 2,
    "explanation": "<p>Averaging percentiles is mathematically meaningless, it ignores skewed request counts and distributions. Merge the underlying histograms (e.g., HdrHistogram/DDSketch/t-digest) instead.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Never average percentiles! Aggregate/sum histogram buckets first, then compute the quantile.</p>"
  },
  {
    "id": "ddia_c2_h4",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Hard",
    "question": "When implementing client retries against an overloaded service, why add <strong>random jitter</strong> on top of <strong>exponential backoff</strong>?",
    "options": [
      "To guarantee strictly ordered FIFO processing.",
      "To bypass TLS handshake validation.",
      "To eliminate the need for server-side load shedding.",
      "To desynchronize retrying clients so they don't wake up in lockstep waves (thundering herd) and keep re-triggering overload."
    ],
    "answerIndex": 3,
    "explanation": "<p>To desynchronize retrying clients so they don't wake up in lockstep waves (thundering herd) and keep re-triggering overload.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Backoff + jitter spreads retry pressure smoothly over time.</p>"
  },
  {
    "id": "ddia_c2_h5",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Hard",
    "question": "Your team runs <strong>multi-node rolling upgrades</strong> for OS security patches instead of shutting down a single big server. Which reliability property makes rolling upgrades possible?",
    "options": [
      "Software-level fault tolerance across redundant nodes/AZs, tolerating one node going down at a time with zero user-facing outage.",
      "Hardware RAID 0 striping inside a single server.",
      "Running purely synchronous polling every second.",
      "Disabling monitoring during deployments."
    ],
    "answerIndex": 0,
    "explanation": "<p>Software-level fault tolerance across redundant nodes/AZs, tolerating one node going down at a time with zero user-facing outage.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Fault tolerance isn't only for crashes, it buys zero-downtime planned maintenance too!</p>"
  },
  {
    "id": "ddia_c2_h6",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Hard",
    "question": "An engineer pushes a bad config that causes a 40-minute outage. Management says: 'Next time, add a rule telling engineers to double-check configs.' Why does DDIA call this approach weak?",
    "options": [
      "Because engineers should never be allowed to write code reviews.",
      "Because config mistakes are symptoms of sociotechnical design, better ROI comes from validation tests, gradual rollouts, instant rollbacks, safe defaults, and blameless reviews.",
      "Because hardware failures always account for 99% of outages.",
      "Because configuration changes almost never cause production outages."
    ],
    "answerIndex": 1,
    "explanation": "<p>Because config mistakes are symptoms of sociotechnical design, better ROI comes from validation tests, gradual rollouts, instant rollbacks, safe defaults, and blameless reviews.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Studies show operator config changes are a leading outage cause, fix the guardrails, don't just preach 'be careful.'</p>"
  },
  {
    "id": "ddia_c2_h7",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Hard",
    "question": "A study claims 'fast websites hurt conversion' because pages loading in under 50 ms had fewer sales than 200 ms pages. What methodological flaw explains this paradox?",
    "options": [
      "Confounding variable: ultra-fast pages were often empty/404 error pages with no useful content, the study failed to control for page content.",
      "HTTP/3 slows down checkout forms selectively.",
      "Users physically dislike pages that load too quickly.",
      "Arithmetic mean flipped the sign of the correlation."
    ],
    "answerIndex": 0,
    "explanation": "<p>Confounding variable: ultra-fast pages were often empty/404 error pages with no useful content, the study failed to control for page content.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always scrutinize latency-vs-revenue studies for hidden confounders (like 404/error pages)!</p>"
  },
  {
    "id": "ddia_c2_h8",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Hard",
    "question": "During a flash sale, your checkout service crosses its queueing knee. Adding <strong>server-side load shedding</strong> alongside <strong>backpressure</strong> helps, how do they differ?",
    "options": [
      "Both increase queue depth indefinitely until RAM fills.",
      "Load shedding proactively rejects excess requests to keep remaining work fast; backpressure sends explicit signals asking callers to slow down.",
      "Load shedding deletes user accounts; backpressure doubles retry rates.",
      "Backpressure works only on magnetic hard drives."
    ],
    "answerIndex": 1,
    "explanation": "<p>Load shedding proactively rejects excess requests to keep remaining work fast; backpressure sends explicit signals asking callers to slow down.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Controlled partial rejection beats letting queues explode into 100% timeouts!</p>"
  },
  {
    "id": "ddia_c2_h9",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Hard",
    "question": "Why does Amazon famously optimize internal services for <strong>p99.9</strong> rather than <strong>p99.99</strong>?",
    "options": [
      "Because SLA contracts forbid mentioning p99.99.",
      "Because only 1 in 10 users cares about p99.99.",
      "Because p99.99 is mathematically impossible to measure.",
      "Slow p99.9 requests often belong to high-value customers with large histories, whereas chasing p99.99 runs into uncontrollable random delays and diminishing ROI."
    ],
    "answerIndex": 3,
    "explanation": "<p>Slow p99.9 requests often belong to high-value customers with large histories, whereas chasing p99.99 runs into uncontrollable random delays and diminishing ROI.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Tail optimization has steep diminishing returns, invest where business value justifies the cost.</p>"
  },
  {
    "id": "ddia_c2_h10",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Hard",
    "question": "A database migration tool executes a <strong>one-way destructive schema rewrite</strong> with no rollback path to the old database. Which maintainability pillar is most severely hurt?",
    "options": [
      "Fan-out ratio.",
      "Network jitter.",
      "Evolvability, high irreversibility drastically raises change stakes and slows future adaptation.",
      "Hardware RAID redundancy."
    ],
    "answerIndex": 2,
    "explanation": "<p>Evolvability, high irreversibility drastically raises change stakes and slows future adaptation.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Designing reversible migrations is one of the highest-leverage architecture habits.</p>"
  },
  {
    "id": "ddia_c2_h11",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Hard",
    "question": "A mixed <strong>95% read / 5% write</strong> k6 test reports healthy writes (4.36 ms), yet total throughput collapsed to <strong>42.6 req/s</strong>. What testing practice catches this immediately?",
    "options": [
      "Lower the number of virtual users until the average looks green.",
      "Tag metrics separately by operation (for example, <code>op:read</code> and <code>op:write</code>) with independent latency thresholds.",
      "Replace k6 with a single curl command against the health endpoint.",
      "Compute a single global mean across all HTTP status codes and endpoints."
    ],
    "answerIndex": 1,
    "explanation": "<p>Blended averages mask broken hot paths. In our naive hybrid run, tagging <code>op:read</code> vs <code>op:write</code> exposed that reads had exploded to <strong>245.84 ms</strong> while writes were only 4.36 ms.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Never average reads and writes together in load tests; separate SLIs by operation type.</p>"
  },
  {
    "id": "ddia_c2_h12",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Hard",
    "question": "You record a 20-second <strong>Java Flight Recorder (JFR)</strong> capture during a slow endpoint test and see thousands of long <strong><code>jdk.SocketRead</code></strong> events on port <code>5432</code> with tiny GC pauses. What should you investigate first?",
    "options": [
      "Database queries, execution plans, indexes, and fan-out work inside Postgres.",
      "Switching immediately from G1GC to ZGC and doubling the JVM heap.",
      "Disabling JIT compilation to make startup faster.",
      "Converting all Java records into plain classes."
    ],
    "answerIndex": 0,
    "explanation": "<p>Long <code>jdk.SocketRead</code> waits on port <code>5432</code> mean JVM threads are sitting idle waiting for Postgres to respond. Tiny GC pauses prove memory freezes are not the bottleneck.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Profile before tuning: fix the dominant wait time (SQL/I/O) instead of guessing at JVM flags.</p>"
  },
  {
    "id": "ddia_c2_h13",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Hard",
    "question": "During a <code>k6</code> test against Spring Boot, the client sees <strong>120 ms</strong> response times, yet your JFR profile shows only <strong>12 ms</strong> total across <code>jdk.ExecutionSample</code> and <code>jdk.SocketRead</code> with zero GC pauses. What is the most likely culprit?",
    "options": [
      "Your JVM needs ZGC enabled immediately.",
      "Java string concatenation is allocating too many objects.",
      "Queueing delay or network latency outside your controller (such as OS/Tomcat accept-queue waits before threads start work), or threads parked in HikariCP (check <code>jdk.ThreadPark</code>).",
      "The client's k6 stopwatch is running 10x too fast."
    ],
    "answerIndex": 2,
    "explanation": "<p>A large gap between <strong>client-side</strong> time (<code>120 ms</code>) and <strong>in-JVM service time</strong> (<code>12 ms</code>) is the classic signature of <strong>queueing delay</strong> outside the active work path: OS/Tomcat accept queues, network congestion, or DB connection pool starvation (visible as <code>jdk.ThreadPark</code>).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Compare client latency against server/JFR time to expose invisible queueing delays.</p>"
  }
];
