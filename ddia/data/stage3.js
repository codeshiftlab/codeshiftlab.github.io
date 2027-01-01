window.QUIZ_STAGES = window.QUIZ_STAGES || {};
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
  },
  {
    "id": "ddia_c3_h1",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Hard",
    "question": "An RDF knowledge graph merges clinical trial records from three hospitals. Hospital A uses <code>ex:status</code> for enrollment status; Hospital B uses <code>med:status</code> for drug approval status. Why do RDF triple stores prevent collision?",
    "options": [
      "RDF triple stores rewrite duplicate predicates with auto-increment suffixes on load.",
      "Predicates are full URI namespaces, keeping independent vocabularies unambiguous.",
      "Each hospital must store its records in a separate isolated relational database.",
      "SPARQL matches triples solely by object datatype, ignoring predicate names."
    ],
    "answerIndex": 1,
    "explanation": "<p>Using globally scoped URIs as predicates (and IRIs for entities) allows independent teams and datasets (like Wikidata, Schema.org, and biomedical ontologies) to merge cleanly without name clashes.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> RDF shines when integrating heterogeneous schemas published by independent organizations.</p>"
  },
  {
    "id": "ddia_c3_h2",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Hard",
    "question": "A backend team proposes exposing a Cypher endpoint directly to web browsers so the frontend never needs new REST endpoints. What is the biggest architectural risk?",
    "options": [
      "Cypher requires declaring fixed join tables before traversing variable paths.",
      "Graph databases cannot serialize nested JSON arrays over standard HTTP APIs.",
      "Untrusted clients can craft expensive recursive traversals causing DoS load.",
      "Cypher lacks a WHERE-style filter mechanism for basic property equality checks."
    ],
    "answerIndex": 2,
    "explanation": "<p>Full graph query languages (Cypher, GQL, SPARQL) are built for expressive internal queries, including recursive traversals and unbounded scans. Exposing them directly to external clients invites accidental or malicious resource exhaustion.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Put a constrained API contract (REST, gRPC, or GraphQL with depth/cost limits) in front of every database.</p>"
  },
  {
    "id": "ddia_c3_h3",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Hard",
    "question": "A team evaluates moving a 12-table Postgres OLTP billing system to a dedicated property graph database. Nearly all queries are fixed 1- or 2-hop lookups by <code>invoice_id</code>. What makes the most sense?",
    "options": [
      "Migrate to Neo4j since every foreign key relationship is technically a graph edge.",
      "Switch to an RDF triple store to unify invoice line items and customer addresses.",
      "Flatten all 12 tables into One Big Table inside the OLTP billing database.",
      "Stay on Postgres; indexed JOINs excel at fixed shallow hops with less ops overhead."
    ],
    "answerIndex": 3,
    "explanation": "<p>Every relational schema has foreign-key edges, but that does not justify running a separate graph engine. Dedicated graph DBs earn their operational cost when variable-depth multi-hop traversals and path queries dominate.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Fixed 1-2 hop queries belong in SQL; reach for graph DBs when hop count is variable or deep.</p>"
  },
  {
    "id": "ddia_c3_h4",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Hard",
    "question": "Look at the Cypher snippet below. Which exact matches does <code>[:WITHIN*0..]</code> include?",
    "options": [
      "The Canada node itself (0 hops) plus nodes 1, 2, or more WITHIN hops away.",
      "Only child locations connected directly to Canada by exactly 1 WITHIN edge.",
      "Only leaf locations that have zero outgoing WITHIN edges in the entire graph.",
      "Any node reachable from Canada through any edge label regardless of direction."
    ],
    "answerIndex": 0,
    "explanation": "<p><code>*0..</code> means zero or more repetitions of the <code>WITHIN</code> edge. Including 0 hops prevents missing records that are attached directly to the target node rather than a child city/province.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always check whether a recursive path query needs <code>*0..</code> (self-inclusive) or <code>*1..</code> (strict ancestor).</p>",
    "svg": "<svg viewBox=\"0 0 560 88\" width=\"560\" height=\"88\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"12\" width=\"540\" height=\"28\" rx=\"4\" fill=\"#eef3f8\" stroke=\"#003366\"/><text x=\"22\" y=\"30\" font-size=\"9\" font-weight=\"700\" fill=\"#003366\">MATCH (c)-[:WORKS_AT]-&gt;()-[:WITHIN*0..]-&gt;(:Location {name:'Canada'})</text><rect x=\"10\" y=\"48\" width=\"170\" height=\"28\" rx=\"4\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/><text x=\"95\" y=\"66\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" fill=\"#1c5b2a\">0 hops: Clinic in Canada</text><rect x=\"195\" y=\"48\" width=\"170\" height=\"28\" rx=\"4\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/><text x=\"280\" y=\"66\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" fill=\"#1c5b2a\">1 hop: BC &rarr; Canada</text><rect x=\"380\" y=\"48\" width=\"170\" height=\"28\" rx=\"4\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/><text x=\"465\" y=\"66\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" fill=\"#1c5b2a\">2+ hops: Victoria &rarr; BC &rarr; CA</text></svg>"
  },
  {
    "id": "ddia_c3_h5",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Hard",
    "question": "How does a <strong>Datalog</strong> query differ conceptually from SQL or Cypher when solving recursive reachability problems?",
    "options": [
      "Datalog forbids self-referential definitions to prevent accidental infinite loops.",
      "Datalog builds small recursive rules (<code>head :- body</code>) deriving virtual tables.",
      "Datalog requires imperative cursor loops to walk graph edges one hop at a time.",
      "Datalog stores data strictly as nested JSON trees instead of relational facts."
    ],
    "answerIndex": 1,
    "explanation": "<p>Instead of writing one giant nested query, Datalog builds reusable logical rules (for example <code>within_rec(LocID, Name)</code>) that derive facts recursively. Engines like Datomic, CozoDB, and LogicBlox adopt this model.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Datalog trades SQL familiarity for extraordinarily clean, composable recursive rules.</p>"
  },
  {
    "id": "ddia_c3_h6",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Hard",
    "question": "An e-commerce app uses event sourcing and must add a <em>second</em> read model for Elasticsearch full-text search six months after launch. What makes this feasible without modifying the write path?",
    "options": [
      "Taking a live point-in-time snapshot of the primary SQL cache and renaming columns.",
      "Enabling dual writes from checkout handlers directly into Elasticsearch synchronously.",
      "Replaying the immutable event log from offset 0 into a new CQRS projection.",
      "Asking the database optimizer to automatically mirror B-tree indexes to Lucene."
    ],
    "answerIndex": 2,
    "explanation": "<p>Because the append-only event log captures every past domain fact in order, you can attach a brand-new consumer projection to build a specialized search, cache, or analytics view from scratch.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Replaying an event log lets new read views catch up retroactively, decoupling write capture from future query needs.</p>"
  },
  {
    "id": "ddia_c3_h7",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Hard",
    "question": "A warehouse stores petabytes of historical clicks in a Star schema, while an order service uses an event-sourced Kafka topic. What best distinguishes a <strong>fact table</strong> from an <strong>event-sourced log</strong>?",
    "options": [
      "Fact tables enforce strict total ordering while event logs allow out-of-order updates.",
      "Fact tables mix heterogeneous command schemas while event logs use fixed columns.",
      "Event logs support in-place row deletes while fact tables forbid compensating entries.",
      "Event logs mix event types where strict order matters; fact tables are uniform rows."
    ],
    "answerIndex": 3,
    "explanation": "<p>Both record past events, but an event-sourced log mixes different event types (<code>Created</code>, <code>Paid</code>, <code>Refunded</code>) whose exact sequence determines current state, whereas fact tables generally hold uniform rows aggregated over time buckets.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> In event sourcing, order is correctness; swapping <code>Paid</code> and <code>Refunded</code> changes the balance.</p>"
  },
  {
    "id": "ddia_c3_h8",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Hard",
    "question": "When preparing movie data for linear-algebra ML training, <code>genre</code> takes values <code>{comedy, drama, horror, sci-fi}</code>. Why use <strong>one-hot encoding</strong> instead of mapping them to <code>{1, 2, 3, 4}</code>?",
    "options": [
      "Sparse matrices require every input column to be strictly floating-point values.",
      "Integer IDs take more memory in NumPy arrays than four separate binary columns.",
      "Integers imply fake ordering; 0/1 columns avoid that and allow multiple genres.",
      "One-hot encoding automatically normalizes continuous timestamp ranges to [0, 1]."
    ],
    "answerIndex": 2,
    "explanation": "<p>Assigning arbitrary integers tricks linear algebra models into treating categories as ordered quantities. One-hot encoding gives each genre its own 0/1 column, eliminating fake ordering and naturally allowing a movie to belong to multiple genres.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Never encode unordered categories as 1, 2, 3, 4 for linear models; use one-hot columns.</p>"
  },
  {
    "id": "ddia_c3_h9",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Hard",
    "question": "A genomics lab searches millions of long DNA strings for near-matches, while a satellite team stores 3D elevation rasters. Which pair of specialized engines fits best?",
    "options": [
      "Document DB for DNA alignment and a relational Star schema for 3D rasters.",
      "Sequence-similarity DB (e.g., GenBank) for DNA and array DB (TileDB) for rasters.",
      "Triple store (SPARQL) for DNA strings and a double-entry ledger for elevation grids.",
      "Property graph (Cypher) for DNA sequences and a key-value cache for rasters."
    ],
    "answerIndex": 1,
    "explanation": "<p>General-purpose OLTP databases do not natively optimize biological sequence alignment or dense/sparse N-dimensional scientific grids. Specialized engines like GenBank and TileDB match the physical layout to the math.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Know when a workload leaves general-purpose DB territory (genomes, rasters, ledgers, vector search).</p>"
  },
  {
    "id": "ddia_c3_h10",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Hard",
    "question": "When aggregating 10M orders by month inside MongoDB's aggregation pipeline, which stages mirror SQL's <code>WHERE</code> and <code>GROUP BY</code>?",
    "options": [
      "<code>$match</code> mirrors <code>WHERE</code> and <code>$group</code> mirrors <code>GROUP BY</code>.",
      "<code>$filter</code> mirrors <code>WHERE</code> and <code>$reduce</code> mirrors <code>GROUP BY</code>.",
      "<code>$lookup</code> mirrors <code>WHERE</code> and <code>$unwind</code> mirrors <code>GROUP BY</code>.",
      "<code>$project</code> mirrors <code>WHERE</code> and <code>$bucket</code> mirrors <code>GROUP BY</code>."
    ],
    "answerIndex": 0,
    "explanation": "<p>MongoDB's aggregation pipeline transforms documents stage by stage: <code>$match</code> filters rows early (like <code>WHERE</code>), and <code>$group</code> aggregates buckets (like <code>GROUP BY</code>). Both engines converge toward the same declarative relational concepts.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Put <code>$match</code> before <code>$group</code> in pipelines so indexes shrink the working set early.</p>"
  },
  {
    "id": "ddia_c4_h1",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Hard",
    "question": "NVMe SSDs have no moving read/write heads. Why do sequential writes (LSM-trees) still achieve higher throughput and longer drive life than random writes (B-trees)?",
    "options": [
      "Flash writes 4 KiB pages; erasing 512 KiB blocks forces GC.",
      "NVMe controllers spin flash platters faster whenever sequential offsets arrive.",
      "B-trees disable SSD write caches automatically unless mounted with tmpfs.",
      "Random writes bypass PCIe lanes and fall back to slower legacy SATA links."
    ],
    "answerIndex": 0,
    "explanation": "<p>SSD garbage collection must copy surviving valid 4 KiB pages before erasing a 512 KiB block. Random writes mix live and dead pages in every block, multiplying background GC writes and flash wear.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Flash erase-block physics still reward big sequential writes over scattered 4 KiB updates.</p>"
  },
  {
    "id": "ddia_c4_h2",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Hard",
    "question": "A team benchmarks an empty RocksDB instance for 60 seconds and concludes LSM-trees deliver 5x higher write throughput than Postgres. What benchmarking flaw could skew this result?",
    "options": [
      "Empty LSM-trees force synchronous fsync on every single Bloom filter bit.",
      "An empty LSM-tree has zero compaction fighting live writes.",
      "RocksDB disables its WAL automatically until the database exceeds 100 GB.",
      "Postgres runs VACUUM FULL continuously during the first 60 seconds of inserts."
    ],
    "answerIndex": 1,
    "explanation": "<p>During initial load, no SSTables exist to compact yet, so 100% of disk bandwidth serves new writes. Once the DB fills, compaction competes for I/O and write amplification shows its real steady-state cost.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Never trust a short, empty-database storage benchmark; measure steady-state compaction.</p>"
  },
  {
    "id": "ddia_c4_h3",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Hard",
    "question": "Why do Bloom filters provide <em>zero</em> speedup for LSM-tree range queries like <code>SELECT * FROM logs WHERE ts BETWEEN '10:00' AND '10:05'</code>?",
    "options": [
      "Bloom filters only index integer keys and ignore all timestamp columns.",
      "SSTables discard Bloom filters immediately after the first level L1 merge.",
      "Filters check exact hashed keys, not values in a range.",
      "Range scans bypass RAM memtables and read strictly from cold archive tape."
    ],
    "answerIndex": 2,
    "explanation": "<p>You cannot hash every possible timestamp/key in a continuous interval. Therefore, LSM range queries must inspect overlapping SSTables and merge their sorted streams in parallel.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Bloom filters rescue missing point lookups; B-trees still shine for predictable range scans.</p>"
  },
  {
    "id": "ddia_c4_h4",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Hard",
    "question": "Look at the two compressed bitmaps below for a columnar warehouse. How does the engine evaluate <code>WHERE product_sk = 30 AND store_sk = 3</code>?",
    "options": [
      "Decompress both full rows into JSON and compare field strings sequentially.",
      "Sort each bitmap independently before intersecting matching row counts.",
      "Run a B-tree nested loop join probing every distinct product key on disk.",
      "Compute a fast vectorized bitwise AND directly across the aligned bitmaps."
    ],
    "answerIndex": 3,
    "explanation": "<p>Because row <code>k</code> occupies position <code>k</code> in every column, bitmap indexes answer multi-column filters with ultra-fast CPU bitwise <code>AND</code>/<code>OR</code> instructions directly on compact (often RLE/Roaring) bitmaps.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Aligned bitmaps + SIMD turn multi-filter warehouse predicates into blazing bitwise math.</p>",
    "svg": "<svg viewBox=\"0 0 560 88\" width=\"560\" height=\"88\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"16\" y=\"25\" font-size=\"8.2\" font-weight=\"700\" fill=\"#003366\">product_sk = 30:</text><text x=\"132\" y=\"25\" font-size=\"9\" font-family=\"monospace\" fill=\"#003366\">0 1 0 1 1 0 0 1</text><text x=\"16\" y=\"48\" font-size=\"8.2\" font-weight=\"700\" fill=\"#8f5600\">store_sk = 3:</text><text x=\"132\" y=\"48\" font-size=\"9\" font-family=\"monospace\" fill=\"#8f5600\">1 1 0 0 1 0 1 0</text><line x1=\"16\" y1=\"56\" x2=\"290\" y2=\"56\" stroke=\"#003366\" stroke-width=\"1.2\"/><text x=\"16\" y=\"73\" font-size=\"8.2\" font-weight=\"700\" fill=\"#1c5b2a\">Bitwise AND:</text><text x=\"132\" y=\"73\" font-size=\"9\" font-family=\"monospace\" font-weight=\"700\" fill=\"#1c5b2a\">0 1 0 0 1 0 0 0</text><rect x=\"308\" y=\"20\" width=\"238\" height=\"52\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/><text x=\"427\" y=\"42\" text-anchor=\"middle\" font-size=\"8.1\" font-weight=\"700\" fill=\"#1c5b2a\">Matches rows 1 &amp; 4 in 1 CPU op!</text><text x=\"427\" y=\"57\" text-anchor=\"middle\" font-size=\"7.3\" fill=\"#334155\">Works because row order aligns</text></svg>"
  },
  {
    "id": "ddia_c4_h5",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Hard",
    "question": "How does an <em>HNSW</em> vector index achieve far faster semantic similarity searches than a <em>Flat</em> index on 10M 1,000-dimensional embeddings?",
    "options": [
      "It searches sparse upper graph layers first, zooming down to dense local layers.",
      "It rounds every float to 0 or 1 so embeddings fit inside a 10-bit Bloom filter.",
      "It splits embeddings across R-tree bounding boxes using latitude and longitude.",
      "It compares every single vector sequentially using slightly larger SIMD batches."
    ],
    "answerIndex": 0,
    "explanation": "<p>Hierarchical Navigable Small World (HNSW) indexes organize vectors into stacked proximity graphs. Jumping across sparse top links lands quickly near the target before exploring dense bottom links, trading tiny recall loss for huge speedups.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Flat = exact/slow; IVF/HNSW = approximate nearest-neighbor graphs for fast RAG search.</p>"
  },
  {
    "id": "ddia_c4_h6",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Hard",
    "question": "When tuning an <em>IVF (Inverted File)</em> vector index in <code>pgvector</code> or Faiss, what happens if you increase the query-time <code>probes</code> parameter?",
    "options": [
      "Queries run faster with less RAM because fewer cluster centroids are checked.",
      "Recall improves because more clusters are checked, at higher query latency.",
      "The index rebuilds its embedding model to output higher-dimensional vectors.",
      "IVF converts into an exact R-tree guaranteeing zero approximate misses."
    ],
    "answerIndex": 1,
    "explanation": "<p>IVF partitions vector space around cluster centroids. Raising <code>probes</code> inspects more nearby centroids, reducing missed neighbors across partition boundaries at the cost of extra distance computations.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Tune <code>probes</code> to balance recall accuracy against your p95 latency budget.</p>"
  },
  {
    "id": "ddia_c4_h7",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Hard",
    "question": "Why does an OLAP <em>data cube</em> answer precomputed dashboard queries instantaneously yet fail an ad-hoc query filtering <code>unit_price &gt; $100</code>?",
    "options": [
      "Data cubes store aggregates as immutable XML strings that forbid numeric filters.",
      "Bitmap indexes cannot encode dollar amounts greater than 255 in RLE blocks.",
      "Cubes only precompute grouped axes; omitted attributes need raw fact rows.",
      "SQL engines drop support for WHERE clauses whenever reading materialized views."
    ],
    "answerIndex": 2,
    "explanation": "<p>If <code>price</code> was not included as a dimension of the cube, the precomputed sums discard individual item prices. Warehouses keep raw fact rows alongside cubes for flexible ad-hoc slicing.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Use data cubes to accelerate known dashboards, never as a replacement for raw facts.</p>"
  },
  {
    "id": "ddia_c4_h8",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Hard",
    "question": "How do <em>trigram</em> indexes and <em>Levenshtein automata</em> complement standard word-based inverted indexes in full-text search?",
    "options": [
      "They replace inverted indexes with B-trees to cut index disk size in half.",
      "They convert documents into dense 1,000-dim LLM vectors for synonym search.",
      "They disable stemming so queries only match exact case-sensitive prefixes.",
      "Trigrams enable arbitrary substrings/regex; automata match typos by edit distance."
    ],
    "answerIndex": 3,
    "explanation": "<p>Word-based inverted indexes miss mid-word substrings and misspellings. Indexing 3-character n-grams enables substring/regex queries (at higher disk cost), while Levenshtein automata catch words within edit distance 1-2.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Pair exact tokens with trigrams or fuzzy automata when users mistype or search substrings.</p>"
  },
  {
    "id": "ddia_c4_h9",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Hard",
    "question": "Compare <em>query compilation (JIT/LLVM)</em> and <em>vectorized processing</em> inside analytical SQL engines. What do both optimize to avoid interpreter overhead?",
    "options": [
      "Tight CPU loops, sequential RAM, SIMD, and compressed ops.",
      "Random SSD seeks across scattered 8 KiB heap pages during point lookups.",
      "Aggressive network compression between REST clients and Spring Boot pods.",
      "Writing full-page WAL logs to guarantee durability during SELECT queries."
    ],
    "answerIndex": 0,
    "explanation": "<p>Row-by-row interpreters burn CPU on branch mispredictions and function calls. Both compiled codegen and SIMD batch-vectorization keep tight loops inside CPU caches and avoid decompressing whole columns needlessly.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> In OLAP, once column I/O shrinks, CPU cache efficiency and SIMD become the next bottleneck.</p>"
  },
  {
    "id": "ddia_c4_h10",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Hard",
    "question": "In our Postgres 18.4 full-text lab, <code>LIKE '%cardiac%'</code> took <code>15.4 ms</code> (<code>6,061</code> buffers) while <code>GIN</code> took <code>0.114 ms</code> (<code>107</code> buffers). Why couldn't a regular B-tree fix <code>LIKE '%cardiac%'</code>?",
    "options": [
      "B-trees sort strictly by numeric hashes and reject alphabetical TEXT columns.",
      "A leading wildcard breaks prefix sort order, forcing a full sequential scan.",
      "Postgres B-trees only work on tables with fewer than 50,000 inserted rows.",
      "B-trees cannot return more than 100 matching rows per single query plan."
    ],
    "answerIndex": 1,
    "explanation": "<p>A B-tree can accelerate prefix matches (<code>'cardiac%'</code>), because strings starting with the same prefix sit contiguously. A leading <code>%</code> means the word can appear anywhere, requiring a full scan or an inverted/trigram index.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Leading-wildcard <code>LIKE</code> defeats B-trees; reach for GIN full-text or <code>pg_trgm</code>.</p>"
  },
  {
    "id": "ddia_c5_h1",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Hard",
    "question": "Why is changing a Protobuf field from <code>int32</code> to <code>int64</code> <em>backward</em> compatible but <em>not</em> forward compatible?",
    "options": [
      "New readers truncate small ints; old readers widen them.",
      "Protobuf varints cannot encode numbers larger than 32 bits.",
      "Old 32-bit readers truncate large 64-bit values.",
      "Tag numbers shift upward automatically when changing bit width."
    ],
    "answerIndex": 2,
    "explanation": "<p>New 64-bit code safely zero-extends old 32-bit values, but old 32-bit code silently truncates values exceeding 32 bits.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always trace both directions (old&rarr;new and new&rarr;old) when widening types.</p>"
  },
  {
    "id": "ddia_c5_h2",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Hard",
    "question": "A data engineering team exports dynamic SQL tables whose columns change weekly into compact binary files. Why does <strong>Avro</strong> fit more cleanly than Protobuf here?",
    "options": [
      "Protobuf forbids storing files larger than 100 MB on disk.",
      "Avro compresses strings faster without needing UTF-8 length.",
      "Protobuf requires hand-editing SQL schemas into YAML first.",
      "Avro matches fields by name with no manual tag IDs to track."
    ],
    "answerIndex": 3,
    "explanation": "<p>With Protobuf, dynamically regenerating schemas risks reassigning retired tag numbers. Avro generates straight from column names safely.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Dynamic database exports strongly favor tag-free Avro.</p>"
  },
  {
    "id": "ddia_c5_h3",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Hard",
    "question": "Study the Avro resolution diagram below. Why does reordering <code>tags</code> and <code>clinicianName</code> between writer and reader succeed without error?",
    "options": [
      "Avro matches fields by name using both writer &amp; reader schemas.",
      "Avro encodes hidden numeric field tags right before every string.",
      "Avro sorts all record bytes alphabetically before flushing to disk.",
      "Avro discards mismatched fields and queries the source database."
    ],
    "answerIndex": 0,
    "explanation": "<p>Because Avro compares the exact writer schema against the reader schema, field order differences are resolved seamlessly by field name.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Never guess the writer schema in Avro: always pair bytes with the exact schema version used to write them.</p>",
    "svg": "<svg viewBox=\"0 0 560 74\" width=\"560\" height=\"74\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"12\" y=\"10\" width=\"172\" height=\"54\" rx=\"4\" fill=\"#eef3f8\" stroke=\"#003366\"/><text x=\"98\" y=\"27\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"700\" fill=\"#003366\">Writer Order</text><text x=\"98\" y=\"42\" text-anchor=\"middle\" font-size=\"7\" fill=\"#334155\">1. name   2. tags</text><text x=\"98\" y=\"54\" text-anchor=\"middle\" font-size=\"6.7\" fill=\"#475569\">exact version saved</text><rect x=\"214\" y=\"18\" width=\"132\" height=\"38\" rx=\"4\" fill=\"#fef6df\" stroke=\"#b45309\"/><text x=\"280\" y=\"35\" text-anchor=\"middle\" font-size=\"7.5\" font-weight=\"700\" fill=\"#8f5600\">Match by Name</text><text x=\"280\" y=\"48\" text-anchor=\"middle\" font-size=\"6.7\" fill=\"#334155\">translate positions</text><rect x=\"376\" y=\"10\" width=\"172\" height=\"54\" rx=\"4\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/><text x=\"462\" y=\"27\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"700\" fill=\"#1c5b2a\">Reader Order</text><text x=\"462\" y=\"42\" text-anchor=\"middle\" font-size=\"7\" fill=\"#1c5b2a\">1. tags   2. name</text><text x=\"462\" y=\"54\" text-anchor=\"middle\" font-size=\"6.7\" fill=\"#1c5b2a\">decoded cleanly!</text></svg>"
  },
  {
    "id": "ddia_c5_h4",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Hard",
    "question": "Why is renaming a field using Avro reader <code>aliases</code> backward compatible but <em>not</em> forward compatible?",
    "options": [
      "Old writers drop default values whenever aliases are present.",
      "New readers know aliases; old miss new name.",
      "Aliases disable binary encoding and fall back to slow JSON.",
      "Kafka registries delete old schemas immediately after renaming."
    ],
    "answerIndex": 1,
    "explanation": "<p>The new reader maps old writer names via its alias list, whereas older deployed readers have no idea what the brand-new field name means.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Adding a union branch behaves the same way: backward compatible, not forward.</p>"
  },
  {
    "id": "ddia_c5_h5",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Hard",
    "question": "When archiving a live database snapshot for analytics, why is rewriting every row into the <em>latest</em> Avro or Parquet schema worthwhile?",
    "options": [
      "Mixed historical encodings make OLTP point writes slower later.",
      "Archive files are forbidden from storing version numbers in headers.",
      "You copy every row anyway, so normalizing once aids analytics.",
      "Parquet refuses to compress rows containing nullable fields."
    ],
    "answerIndex": 2,
    "explanation": "<p>Since dumping an immutable archive already touches every record, standardizing on one current schema + columnar format simplifies downstream analytics.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> OLTP mixes schema eras lazily; immutable archives normalize cleanly on export.</p>"
  },
  {
    "id": "ddia_c5_h6",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Hard",
    "question": "Why can relying purely on DNS for microservice discovery cause errors when Kubernetes pods scale up and down every few seconds?",
    "options": [
      "DNS only supports IPv6 addresses inside containerized clouds.",
      "DNS cannot round-robin requests across more than 4 servers.",
      "DNS strips HTTP headers required by REST API versioning.",
      "Aggressive DNS caching leaves clients hitting stale pod IPs."
    ],
    "answerIndex": 3,
    "explanation": "<p>DNS was built for slow-changing internet records with TTL caches; dynamic registries (etcd, ZooKeeper) track rapid churn with heartbeats.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Fast-churning fleets need heartbeat-backed discovery, not long-TTL DNS.</p>"
  },
  {
    "id": "ddia_c5_h7",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Hard",
    "question": "What primary operational advantage does a <em>service mesh</em> (Istio, Linkerd) add over a standalone NGINX load balancer?",
    "options": [
      "Sidecars automate mTLS encryption, discovery, and live tracing.",
      "Sidecars replace Protobuf schemas with zero-copy RAM pointers.",
      "Sidecars eliminate network latency spikes across availability zones.",
      "Sidecars store persistent Kafka event logs locally on every pod."
    ],
    "answerIndex": 0,
    "explanation": "<p>Co-located sidecar proxies offload TLS certificates, service discovery, retries, and inter-service observability from app code, at extra ops complexity.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Simple fleets stay happy with NGINX/HAProxy; complex K8s fleets adopt meshes when needed.</p>"
  },
  {
    "id": "ddia_c5_h8",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Hard",
    "question": "Why does <em>location transparency</em> work better in distributed actor frameworks (Akka, Orleans, Erlang/OTP) than in classic RPC?",
    "options": [
      "Actors execute synchronously inside shared-memory CPU threads.",
      "Actors already expect async messages that can drop or delay.",
      "Actor frameworks disable network timeouts across cluster nodes.",
      "Actors forbid rolling upgrades during active production traffic."
    ],
    "answerIndex": 1,
    "explanation": "<p>Classic RPC pretends remote calls behave like local calls. Actors already assume async, potentially lost messages even inside one process.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> When the local abstraction is already async &amp; fallible, remote messaging leaks less.</p>"
  },
  {
    "id": "ddia_c5_h9",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Hard",
    "question": "Why do organizations often need <em>both</em> URL/header API versioning and long deprecation windows for external REST APIs?",
    "options": [
      "HTTP/2 caches reject responses missing explicit version paths.",
      "JSON Schema forbids adding optional response fields safely.",
      "Providers cannot force external clients to upgrade promptly.",
      "REST servers lose backward compatibility after every restart."
    ],
    "answerIndex": 2,
    "explanation": "<p>Unlike internal microservices, external partners and mobile users upgrade on their own schedule, so breaking changes must coexist side by side.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Avoid breaking changes aggressively; version cleanly when unavoidable.</p>"
  },
  {
    "id": "ddia_c5_h10",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Hard",
    "question": "What does a durable execution engine (like Temporal) log so that a crashed payment workflow resumes without double-charging a card?",
    "options": [
      "Only the initial HTTP request headers sent by the browser.",
      "Full heap memory snapshots dumped every 10 milliseconds.",
      "Only SQL error codes returned by the primary database.",
      "Completed activity/RPC outputs in an append-only durable log."
    ],
    "answerIndex": 3,
    "explanation": "<p>On replay after failure, completed steps return their durably logged outputs instead of invoking the remote payment gateway a second time.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Durable execution turns crash recovery into deterministic log replay.</p>"
  },
  {
    "id": "ddia_c6_h1",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Hard",
    "question": "In our classic failover lab (mirroring GitHub's MySQL/Redis outage), why did promoting a lagging async follower expose private user data?",
    "options": [
      "The promoted follower encrypted Redis keys with zeros.",
      "Network proxies dropped HTTPS TLS certificates.",
      "Auto-increment IDs rolled back, colliding in Redis.",
      "Old leaders sent duplicate DELETEs to the cache."
    ],
    "answerIndex": 2,
    "explanation": "<p>The old leader wrote <code>id=101</code> to Redis and crashed before replicating it. The lagging new leader reused <code>id=101</code> for a different user, reading the wrong cached entry.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Avoid discarding async writes when external stores share DB-generated sequence IDs.</p>"
  },
  {
    "id": "ddia_c6_h2",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Hard",
    "question": "Why does <em>cross-device</em> read-after-write break when a web app tracks <code>lastWriteTimestamp</code> only inside browser <code>localStorage</code>?",
    "options": [
      "Mobile devices cannot read the laptop's metadata.",
      "Browsers reject timestamps older than ten seconds.",
      "HTTP/2 compresses headers to break read routing.",
      "Leaders only keep WAL logs for single devices."
    ],
    "answerIndex": 0,
    "explanation": "<p>The user's phone has no access to desktop <code>localStorage</code> and may even route via cellular to another region. Metadata must be centralized per user.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Cross-device guarantees require server-side tracking or pinning a user's home region.</p>"
  },
  {
    "id": "ddia_c6_h3",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Hard",
    "question": "What happens if you try to make <em>multi-leader</em> replication synchronous across two cloud regions?",
    "options": [
      "Write latency drops below 1 ms across continents.",
      "Link failures halt writes, losing its main benefit.",
      "Conflicts disappear without any ordering overhead.",
      "Postgres automatically upgrades to leaderless mode."
    ],
    "answerIndex": 1,
    "explanation": "<p>Synchronous multi-leader blocks writes whenever the inter-region link hiccups, giving you single-leader availability limits with extra complexity.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> If writes can wait for the other region synchronously, just run one leader.</p>"
  },
  {
    "id": "ddia_c6_h4",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Hard",
    "question": "In an <em>all-to-all</em> multi-leader topology, Leader 1 sends <code>INSERT row</code> and Leader 3 sends <code>UPDATE row</code>. How can Leader 2 fail to apply them cleanly?",
    "options": [
      "Leader 2 refuses all writes originating from odd IDs.",
      "Node ID tags strip the primary key during transit.",
      "Faster links deliver UPDATE before the INSERT arrives.",
      "All-to-all forbids updating rows across two leaders."
    ],
    "answerIndex": 2,
    "explanation": "<p>Varying link speeds let causally later updates overtake earlier inserts. Leader 2 receives an update for a row that does not yet exist locally.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> All-to-all needs causal ordering (like version vectors), not just raw timestamps.</p>"
  },
  {
    "id": "ddia_c6_h5",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Hard",
    "question": "In our <code>n = 5</code> leaderless lab (<code>20,000</code> random trials), roughly how often did <code>w = 3, r = 2</code> return a stale read?",
    "options": [
      "0.00% (always guaranteed to hit latest value)",
      "0.50% (rare clock-skew drift only)",
      "50.0% (half of all read requests stale)",
      "~10% (w+r=5 is not strictly > n)"
    ],
    "answerIndex": 3,
    "explanation": "<p>Because <code>w + r = 5</code> equals <code>n</code> instead of exceeding it, <code>2,014 / 20,000 (10.07%)</code> reads missed all 3 updated nodes (exact math: <code>C(2,2)/C(5,2) = 1/10</code>).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> The inequality is strictly greater-than: <code>w + r &gt; n</code>.</p>"
  },
  {
    "id": "ddia_c6_h6",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Hard",
    "question": "Why does using a <em>sloppy quorum</em> (Cassandra <code>ANY</code>) sacrifice read-your-writes consistency?",
    "options": [
      "Writes land on non-home nodes missed by normal reads.",
      "Non-home nodes delete writes immediately after ACK.",
      "Sloppy quorums switch databases to read-only mode.",
      "Hinted handoff drops timestamps below Unix epoch zero."
    ],
    "answerIndex": 0,
    "explanation": "<p>During a partition, writes temporarily land on reachable stand-in nodes outside the key's usual <code>n</code> replicas. Once healed, normal <code>r</code> reads won't check those stand-ins until hints arrive.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Sloppy quorums boost write availability, not read freshness.</p>"
  },
  {
    "id": "ddia_c6_h7",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Hard",
    "question": "What happens in a leaderless store when a client writes with <code>w = 2</code>, succeeds on 1 node, hits a disk-full error on 2 nodes, and receives an error?",
    "options": [
      "The coordinator rolls back the 1 node synchronously.",
      "The 1 write stays, so later reads might still see it.",
      "All 3 replicas shut down automatically for fencing.",
      "The database drops the key permanently from all nodes."
    ],
    "answerIndex": 1,
    "explanation": "<p>Leaderless stores do not roll back partial writes that fell short of <code>w</code>. Even though the client saw a failure, later reads may still return that partially written value.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Quorum failure responses do not guarantee atomic rollback.</p>"
  },
  {
    "id": "ddia_c6_h8",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Hard",
    "question": "Why does <em>Last Write Wins</em> (LWW) silently lose data even when two clients edit a record minutes apart under a network glitch?",
    "options": [
      "LWW rejects any write sent across availability zones.",
      "LWW converts JSON strings into immutable UUID blobs.",
      "A slightly ahead node clock drops a newer write.",
      "LWW skips storing values shorter than 16 bytes."
    ],
    "answerIndex": 2,
    "explanation": "<p>In our lab, a 5 ms clock gap let an older write beat a concurrent write. Worse, with skewed wall clocks, a causally later write from a slow-clock node can be silently dropped.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Wall-clock LWW buys easy convergence at the price of silent data loss.</p>"
  },
  {
    "id": "ddia_c6_h9",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Hard",
    "question": "Why can't a <em>sync engine</em> (like PouchDB or Automerge) easily replace standard server APIs for browsing a 50-million-item retail catalog?",
    "options": [
      "Sync engines forbid HTTPS encryption on mobile apps.",
      "CRDTs cannot represent product titles or prices.",
      "Browsers reject local databases over 4 kilobytes.",
      "Sync engines work best when user data fits locally."
    ],
    "answerIndex": 3,
    "explanation": "<p>Sync engines shine for a user's own workspace (notes, issues, docs) downloaded up front. Pre-downloading a huge global catalog isn't practical on phones.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Match sync engines to bounded working sets, not massive shared catalogs.</p>"
  },
  {
    "id": "ddia_c6_h10",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Hard",
    "question": "Which replication log format is best suited to feed <em>Change Data Capture</em> (CDC) into Kafka and a cloud warehouse?",
    "options": [
      "Logical (row-based) replication log.",
      "Physical B-tree disk-block WAL stream.",
      "Raw TCP packet dumps from load balancers.",
      "Periodic CSV table scans every midnight."
    ],
    "answerIndex": 0,
    "explanation": "<p>Logical row-based events carry structured insert/update/delete payloads decoupled from internal disk page formats, making them easy for CDC tools (like Debezium) to parse.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Physical WAL is for exact replicas; logical logs are for upgrades and CDC.</p>"
  },
  {
    "id": "ddia_c7_h1",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Hard",
    "question": "One broadcast key (<code>unit:ICU_BROADCAST</code>) receives 30% of all writes in an 8-shard cluster. Applying 2-digit salting (<code>#00..#99</code>) drops the hottest shard from 38.8% to 13.1% of writes. What happens to reads of that broadcast key?",
    "options": [
      "Reads must fan out to all 100 salts and merge.",
      "Reads automatically drop by 100x on every shard.",
      "Reads hit only shard 0 because salts sort identically.",
      "Reads become strongly linearizable without quorums."
    ],
    "answerIndex": 0,
    "explanation": "<p>Salting splits write load across 100 logical keys, so any reader wanting the full history must read all 100 keys across all shards and merge the results. It helps write-hot keys, not total read volume.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Only salt known write-hot keys, and track their metadata so normal keys never pay the fan-out read tax.</p>"
  },
  {
    "id": "ddia_c7_h2",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Hard",
    "question": "A sharded search service uses <strong>local secondary indexes</strong> across 16 shards. Each shard has a 5% chance of hitting its p95 slow latency (say 80 ms). What percentage of scatter-gather queries are slow?",
    "options": [
      "5.0% (the parallel queries hide tail latency).",
      "56.0% (1 - 0.95^16 across 16 shards).",
      "20.0% (linearly averaged across four racks).",
      "0.3% (16 shards divide the p95 probability)."
    ],
    "answerIndex": 1,
    "explanation": "<p>Because a scatter-gather query cannot finish until the <em>slowest</em> shard replies, the chance at least one of 16 shards is slow is <code>1 - (0.95)^16 = 56.0%</code>. At 64 shards it climbs to 96.2%!</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Tail latency amplification is the hidden cost of local secondary indexes at high shard counts.</p>"
  },
  {
    "id": "ddia_c7_h3",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Hard",
    "question": "How do <strong>automatic failure detection</strong> and <strong>automatic rebalancing</strong> combine to create a cascading cluster outage?",
    "options": [
      "DNS TTL drops to zero and deletes the ZooKeeper quorum.",
      "Hash ranges invert so reads write to follower replicas.",
      "Slow node looks dead and triggers shard copies.",
      "Client drivers disable TLS when more than two nodes lag."
    ],
    "answerIndex": 2,
    "explanation": "<p>If an overloaded node responds slowly, peers may falsely mark it dead and automatically copy its shards onto surviving nodes. That extra CPU and network load pushes neighbors over the edge too, cascading across the cluster.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Keep a human approval step for major rebalances unless you have strict rate limiting and brownout protection.</p>"
  },
  {
    "id": "ddia_c7_h4",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Hard",
    "question": "An e-commerce app runs a multi-term query (<code>color = 'red' AND make = 'Honda'</code>) on a <strong>global (term-partitioned) secondary index</strong>. Why can this query still be slow?",
    "options": [
      "Global indexes cannot store strings shorter than 8 bytes.",
      "Global indexes force writes to lock the entire table.",
      "Term shards refuse to accept parallel HTTP connections.",
      "Long postings lists must cross the network."
    ],
    "answerIndex": 3,
    "explanation": "<p><code>color:red</code> and <code>make:Honda</code> usually live on different index shards. Intersecting two very long postings lists requires transferring large ID lists across the network before even fetching full records.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Global indexes shine for single-term lookups with short postings lists and read-heavy workloads.</p>"
  },
  {
    "id": "ddia_c7_h5",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Hard",
    "question": "Why does Riak tolerate using a <strong>gossip protocol</strong> for shard assignment metadata, while HBase, Kafka, and ScyllaDB use ZooKeeper or Raft?",
    "options": [
      "Leaderless DBs tolerate brief split-brain disagreements.",
      "Gossip guarantees linearizable cluster membership views.",
      "ZooKeeper cannot track more than 10 shard IDs.",
      "Raft automatically compresses postings lists on disk."
    ],
    "answerIndex": 0,
    "explanation": "<p>Gossip disseminates topology changes with weaker consistency and allows temporary split brain where nodes disagree on shard ownership. Leaderless databases already expose weak guarantees and handle this, whereas leader-based systems need consensus to prevent dual leaders.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Match metadata coordination strength to the consistency contract of the storage engine itself.</p>"
  },
  {
    "id": "ddia_c7_h6",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Hard",
    "question": "Compare <strong>local</strong> vs. <strong>global</strong> secondary indexes when an application writes a single record containing 5 indexed fields:<div class='svg-wrap'><svg viewBox='0 0 640 94' width='640' height='94' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Write fan-out diagram comparing 1 shard write on local index versus 5 shard writes on global index'><rect x='20' y='16' width='280' height='62' rx='6' fill='#eaf4ec' stroke='#1c5b2a' stroke-width='1.2'/><text x='160' y='38' text-anchor='middle' font-size='8' font-weight='700' fill='#1c5b2a'>Local Index: 1 Write</text><text x='160' y='55' text-anchor='middle' font-size='6.8' fill='#1c5b2a'>Record + all 5 index entries on SAME shard</text><rect x='340' y='16' width='280' height='62' rx='6' fill='#fef6df' stroke='#b45309' stroke-width='1.2'/><text x='480' y='38' text-anchor='middle' font-size='8' font-weight='700' fill='#8f5600'>Global Index: Up to 6 Shards</text><text x='480' y='55' text-anchor='middle' font-size='6.8' fill='#8f5600'>1 primary shard + up to 5 term index shards</text></svg></div>",
    "options": [
      "Local writes need distributed tx; global writes stay local.",
      "Local writes hit 1 shard; global hit multiple.",
      "Both write only 1 shard because indexes share primary keys.",
      "Global indexes never update when a record is deleted."
    ],
    "answerIndex": 1,
    "explanation": "<p>With a local index, the owning shard updates the record and all its local index entries together. With a global index, each indexed term can hash to a different shard, requiring either distributed transactions (sync) or asynchronous updates (stale reads).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> High write throughput favors local indexes; high single-term read throughput favors global indexes.</p>"
  },
  {
    "id": "ddia_c7_h7",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Hard",
    "question": "A team uses a pure key-value store with no secondary indexes and writes application code to insert both <code>user:{id}</code> and <code>email:{addr}</code> sequentially. What goes wrong in production?",
    "options": [
      "Hash rings automatically merge both keys into one slot.",
      "Consistent hashing rejects string prefixes containing colons.",
      "Races or failures can desync the manual index.",
      "DNS caches return stale values for the email key prefix."
    ],
    "answerIndex": 2,
    "explanation": "<p>Without multi-object transactions, a crash, timeout, or concurrent update between writing the primary key and updating the manual index leaves dangling or missing index pointers.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Never hand-roll secondary indexes in app code on a KV store unless you have transactional atomicity or idempotent reconciliation.</p>"
  },
  {
    "id": "ddia_c7_h8",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Hard",
    "question": "How do <strong>rendezvous hashing</strong> and <strong>jump consistent hashing</strong> differ from Cassandra's vnode range splitting when a new node is added?",
    "options": [
      "They reassign individual keys scattered across all nodes.",
      "They require copying 100% of every existing node's disk.",
      "They force keys to be sorted alphabetically by timestamp.",
      "They store every key on two leaders simultaneously."
    ],
    "answerIndex": 0,
    "explanation": "<p>Instead of splitting contiguous subranges from a few existing nodes, rendezvous and jump hashing deterministically pick individual keys scattered across all existing nodes to migrate to the new node.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Know whether your consistent hash moves contiguous ranges (easier sequential copy) or scattered keys (finer balance).</p>"
  },
  {
    "id": "ddia_c7_h9",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Hard",
    "question": "Why does adding more shards to a database with <strong>local secondary indexes</strong> fail to increase query throughput for searches lacking the partition key?",
    "options": [
      "Local indexes disable CPU multithreading inside each node.",
      "Every shard must still process every scatter-gather query.",
      "Shard leaders drop read queries while followers compact.",
      "More shards reduce the total RAM available to the OS page cache."
    ],
    "answerIndex": 1,
    "explanation": "<p>When you query by a non-partition column (like <code>color = 'red'</code>) and need all matches, every shard must run the query. Doubling the shard count adds storage capacity but does not reduce per-shard query rate.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Adding shards scales capacity and partition-key lookups, not full-cluster scatter-gather query QPS.</p>"
  },
  {
    "id": "ddia_c7_h10",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Hard",
    "question": "A SaaS platform puts one customer per shard to get GDPR deletion and fault isolation. Two years later, its largest enterprise customer outgrows a single machine. What is the right architectural response?",
    "options": [
      "Move the enterprise customer to a global gossip ring.",
      "Disable secondary indexes for that single customer only.",
      "Merge every small tenant into that enterprise customer's shard.",
      "Keep others intact; shard inside that tenant."
    ],
    "answerIndex": 3,
    "explanation": "<p>Multitenancy sharding works cleanly until one tenant exceeds a single node's capacity; then you apply scalability sharding <em>within</em> that tenant (as Slack did with Vitess), preserving isolation for everyone else.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Design tenant routing so an oversized tenant can transparently graduate into a multi-shard cell.</p>"
  },
  {
    "id": "ddia_c8_h1",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Hard",
    "question": "Why can't <code>SELECT ... FOR UPDATE</code> stop meeting room double-booking under Snapshot Isolation?",
    "options": [
      "No rows exist to attach a lock.",
      "FOR UPDATE fails on integer IDs.",
      "INSERT bypasses table constraints.",
      "Postgres ignores it on read/write."
    ],
    "answerIndex": 0,
    "explanation": "<p>Double-booking checks for the <em>absence</em> of overlapping rows. When zero rows are returned, <code>FOR UPDATE</code> has nothing to lock (a phantom).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Use exclusion constraints, materialized slot locks, or true SERIALIZABLE.</p>"
  },
  {
    "id": "ddia_c8_h2",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Hard",
    "question": "Why is <code>index-range locking</code> (next-key locking) preferred over exact <em>predicate locks</em> in 2PL?",
    "options": [
      "Predicate locks cannot catch inserts.",
      "Exact predicate checks are too slow.",
      "Index locks ignore transaction rollbacks.",
      "Predicate locks require three phases."
    ],
    "answerIndex": 1,
    "explanation": "<p>Checking every active predicate lock on every write is expensive; attaching coarser locks to index entries gives fast phantom protection.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Safe approximations may lock slightly more rows than needed to stay fast.</p>"
  },
  {
    "id": "ddia_c8_h3",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Hard",
    "question": "In <em>Serializable Snapshot Isolation (SSI)</em>, why wait until <code>COMMIT</code> to abort a stale MVCC read?",
    "options": [
      "Read-only txs cannot cause skew.",
      "MVCC hides aborted writes at end.",
      "Wait reduces index-range lock RAM.",
      "Commit checks bypass WAL fsync."
    ],
    "answerIndex": 0,
    "explanation": "<p>A reader might be read-only (safe from write skew), and the conflicting writer might still abort. Deferring the check avoids needless aborts.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> SSI preserves non-blocking long-running read snapshots.</p>"
  },
  {
    "id": "ddia_c8_h4",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Hard",
    "question": "Review this anomaly matrix for an isolation level. Which level matches the row shown?",
    "svg": "<svg viewBox=\"0 0 640 90\" width=\"640\" height=\"90\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Isolation anomaly row showing dirty reads prevented, read skew prevented, phantom reads prevented, lost updates depends, and write skew possible\"><rect x=\"16\" y=\"10\" width=\"608\" height=\"70\" rx=\"7\" fill=\"#eef3f8\" stroke=\"#003366\" stroke-width=\"1.2\"/><text x=\"80\" y=\"34\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"700\" fill=\"#003366\">Dirty Read</text><text x=\"200\" y=\"34\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"700\" fill=\"#003366\">Read Skew</text><text x=\"320\" y=\"34\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"700\" fill=\"#003366\">Phantoms (RO)</text><text x=\"440\" y=\"34\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"700\" fill=\"#003366\">Lost Update</text><text x=\"560\" y=\"34\" text-anchor=\"middle\" font-size=\"7.8\" font-weight=\"700\" fill=\"#003366\">Write Skew</text><text x=\"80\" y=\"60\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"700\" fill=\"#1c5b2a\">Prevented</text><text x=\"200\" y=\"60\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"700\" fill=\"#1c5b2a\">Prevented</text><text x=\"320\" y=\"60\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"700\" fill=\"#1c5b2a\">Prevented</text><text x=\"440\" y=\"60\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"700\" fill=\"#8f5600\">? Depends</text><text x=\"560\" y=\"60\" text-anchor=\"middle\" font-size=\"8.0\" font-weight=\"700\" fill=\"#a61b1b\">Possible</text></svg>",
    "options": [
      "Read uncommitted.",
      "Read committed.",
      "Snapshot isolation.",
      "True serializability."
    ],
    "answerIndex": 2,
    "explanation": "<p>Snapshot isolation prevents dirty reads, read skew, and read-only phantoms, depends on engine for lost updates, and still permits write skew.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Only true serializability prevents every anomaly in Table 8-1.</p>"
  },
  {
    "id": "ddia_c8_h5",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Hard",
    "question": "Why does an <em>orphaned in-doubt</em> 2PC transaction stay stuck even after restarting the database?",
    "options": [
      "Lock files sit in read-only RAM.",
      "DNS caches keep the coordinator IP.",
      "TCP retries ignore local restarts.",
      "It must keep locks until decided."
    ],
    "answerIndex": 3,
    "explanation": "<p>A correct 2PC participant preserves prepared state and row locks across restarts; dropping them could commit on one node and abort on another.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Locks stay held until the coordinator recovers or an admin intervenes.</p>"
  },
  {
    "id": "ddia_c8_h6",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Hard",
    "question": "Why doesn't <em>Three-Phase Commit (3PC)</em> solve 2PC blocking in real networks?",
    "options": [
      "It assumes bounded network delay.",
      "It cannot log decisions to disk.",
      "It drops all prepared row locks.",
      "It requires one central SQL shard."
    ],
    "answerIndex": 0,
    "explanation": "<p>In real networks with unbounded delays and process pauses (Ch. 9), 3PC cannot guarantee atomicity. Consensus protocols (Ch. 10) are preferred.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Replicate the coordinator with Raft/Paxos instead of using 3PC.</p>"
  },
  {
    "id": "ddia_c8_h7",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Hard",
    "question": "Why can't <em>XA transactions</em> detect cross-system deadlocks or use SSI?",
    "options": [
      "XA forces JSON over raw UDP.",
      "Lowest-common-denominator C API.",
      "XA disables unique constraints.",
      "Only Oracle implements XA reads."
    ],
    "answerIndex": 1,
    "explanation": "<p>XA has no standard protocol for exchanging lock-wait graphs or SSI conflict metadata across heterogeneous databases and brokers.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Database-internal distributed txs avoid XA's lowest-common-denominator trap.</p>"
  },
  {
    "id": "ddia_c8_h8",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Hard",
    "question": "How do you safely handle a <em>retry</em> when a database transaction fails with a transient error vs. a timeout?",
    "options": [
      "Retry forever with zero delay.",
      "Ignore the error and return 200.",
      "Cap backoff + idempotency key.",
      "Disable constraints on retry."
    ],
    "answerIndex": 2,
    "explanation": "<p>Exponential backoff with capped retries prevents overload storms, while idempotency keys deduplicate commits whose acknowledgment was lost.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Never retry permanent errors like unique/foreign-key constraint violations.</p>"
  },
  {
    "id": "ddia_c8_h9",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Hard",
    "question": "Why do multi-leader or leaderless databases break traditional locks and CAS writes?",
    "options": [
      "No single up-to-date data copy.",
      "JSON documents lack primary keys.",
      "Quorums ban integer comparisons.",
      "TLS blocks lock heartbeat frames."
    ],
    "answerIndex": 0,
    "explanation": "<p>Because writes can land concurrently on multiple nodes asynchronously, there is no single authoritative copy to serialize locks or CAS checks.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Use commutative CRDTs or conflict resolution when consensus is absent.</p>"
  },
  {
    "id": "ddia_c8_h10",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Hard",
    "question": "In the idempotent consumer pattern, when should you acknowledge the message to the broker?",
    "options": [
      "Before starting the DB transaction.",
      "After deleting the message ID row.",
      "Before inserting into processed_ids.",
      "After the DB transaction commits."
    ],
    "answerIndex": 3,
    "explanation": "<p>Acking only after commit guarantees crashes before commit trigger redelivery, while crashes after commit are deduplicated by the UNIQUE message ID.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Exactly-once processing needs only one DB transaction, not XA/2PC.</p>"
  },
  {
    "id": "ddia_c9_h1",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Hard",
    "question": "In the fencing diagram, why is Client 1's write with token 33 rejected safely by the storage server?",
    "options": [
      "Storage already saw token 34 and rejects any lower token",
      "The lock service sent a SIGKILL signal to Client 1 on expiry",
      "TCP automatically cancels packets emitted before a GC pause",
      "Token 33 fails a cryptographic signature check at the switch"
    ],
    "answerIndex": 0,
    "svg": "<svg viewBox=\"0 0 600 130\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Storage accepting fencing token 34 and rejecting late write with token 33\">\n  <rect x=\"0\" y=\"0\" width=\"600\" height=\"130\" rx=\"6\" fill=\"#faf8f4\" stroke=\"#e2ddd2\"/>\n  <rect x=\"18\" y=\"20\" width=\"160\" height=\"40\" rx=\"5\" fill=\"#fef6df\" stroke=\"#b45309\"/>\n  <text x=\"98\" y=\"38\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" fill=\"#b45309\">Client 1 (paused)</text>\n  <text x=\"98\" y=\"52\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#5d584f\">token = 33</text>\n  <rect x=\"18\" y=\"72\" width=\"160\" height=\"40\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/>\n  <text x=\"98\" y=\"90\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" fill=\"#1c5b2a\">Client 2 (active)</text>\n  <text x=\"98\" y=\"104\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#5d584f\">token = 34</text>\n  <line x1=\"178\" y1=\"92\" x2=\"365\" y2=\"52\" stroke=\"#1c5b2a\" stroke-width=\"1.8\"/>\n  <line x1=\"178\" y1=\"40\" x2=\"365\" y2=\"88\" stroke=\"#a61b1b\" stroke-width=\"1.8\" stroke-dasharray=\"4 2\"/>\n  <rect x=\"370\" y=\"18\" width=\"210\" height=\"94\" rx=\"5\" fill=\"#ffffff\" stroke=\"#272522\" stroke-width=\"1.4\"/>\n  <text x=\"475\" y=\"38\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#151412\">Storage Server</text>\n  <text x=\"475\" y=\"59\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" fill=\"#1c5b2a\">1. arrives: tok=34 &#8594; ACCEPT</text>\n  <text x=\"475\" y=\"80\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" fill=\"#a61b1b\">2. arrives: tok=33 &#8594; REJECT</text>\n  <text x=\"475\" y=\"100\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#5d584f\">lastAccepted = 34</text>\n</svg>",
    "explanation": "Because fencing tokens increase monotonically, the storage layer simply records the highest token processed (34) and rejects older tokens (33). <strong>Architect's Takeaway:</strong> Mutual exclusion lives in the storage check, not in the client's memory."
  },
  {
    "id": "ddia_c9_h2",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Hard",
    "question": "You want to fence zombies across a leaderless replicated KV store that resolves conflicts using LWW. What works?",
    "options": [
      "Set a shorter client timeout and run NTP every 10 seconds",
      "Put the fencing token in the timestamp's top bits",
      "Use STONITH to reboot any node missing two heartbeat pings",
      "Switch client connections from TCP to UDP with larger buffers"
    ],
    "answerIndex": 1,
    "explanation": "Encoding token <code>34...</code> above <code>33...</code> ensures every new-leaseholder write outranks every zombie write on quorum reads and read repair. <strong>Architect's Takeaway:</strong> Logical epoch bits beat raw wall-clock comparisons across replicas."
  },
  {
    "id": "ddia_c9_h3",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Hard",
    "question": "Look at the TrueTime intervals diagram. How does Google Spanner guarantee global snapshot causality without a central counter?",
    "options": [
      "It drops any transaction whose read exceeds seven milliseconds",
      "It pins all clients to one global leader in a single datacenter",
      "It waits out the uncertainty window so intervals never overlap",
      "It uses random tiebreakers whenever two timestamps collide"
    ],
    "answerIndex": 2,
    "svg": "<svg viewBox=\"0 0 600 120\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Non-overlapping vs overlapping TrueTime confidence intervals\">\n  <rect x=\"0\" y=\"0\" width=\"600\" height=\"120\" rx=\"6\" fill=\"#faf8f4\" stroke=\"#e2ddd2\"/>\n  <text x=\"150\" y=\"24\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#1c5b2a\">Strictly Ordered (No Overlap)</text>\n  <line x1=\"25\" y1=\"62\" x2=\"275\" y2=\"62\" stroke=\"#c8c1b2\" stroke-width=\"1.5\"/>\n  <rect x=\"42\" y=\"48\" width=\"84\" height=\"28\" rx=\"4\" fill=\"#eef3f8\" stroke=\"#003366\"/>\n  <text x=\"84\" y=\"66\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" fill=\"#003366\">A [10, 17]</text>\n  <rect x=\"168\" y=\"48\" width=\"84\" height=\"28\" rx=\"4\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/>\n  <text x=\"210\" y=\"66\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" fill=\"#1c5b2a\">B [20, 27]</text>\n  <text x=\"150\" y=\"99\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"9\" fill=\"#1c5b2a\">A.latest &lt; B.earliest &#8594; A before B</text>\n  <line x1=\"300\" y1=\"14\" x2=\"300\" y2=\"108\" stroke=\"#e2ddd2\" stroke-width=\"1.5\"/>\n  <text x=\"450\" y=\"24\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#b45309\">Ambiguous (Overlap)</text>\n  <line x1=\"325\" y1=\"62\" x2=\"575\" y2=\"62\" stroke=\"#c8c1b2\" stroke-width=\"1.5\"/>\n  <rect x=\"355\" y=\"42\" width=\"105\" height=\"24\" rx=\"4\" fill=\"#eef3f8\" stroke=\"#003366\"/>\n  <text x=\"407\" y=\"58\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" fill=\"#003366\">C [10, 22]</text>\n  <rect x=\"425\" y=\"66\" width=\"105\" height=\"24\" rx=\"4\" fill=\"#fef6df\" stroke=\"#b45309\"/>\n  <text x=\"477\" y=\"82\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" fill=\"#b45309\">D [18, 30]</text>\n  <text x=\"450\" y=\"106\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"9\" fill=\"#b45309\">Order unknown without waiting</text>\n</svg>",
    "explanation": "By commit-waiting until <code>earliest..latest</code> has definitely passed, dependent transactions always get strictly later non-overlapping intervals. <strong>Architect's Takeaway:</strong> Bounded clock uncertainty lets you trade a few ms of wait for global MVCC order."
  },
  {
    "id": "ddia_c9_h4",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Hard",
    "question": "Why does STONITH ('shoot the other node in the head') fail as a complete defense against split-brain corruption?",
    "options": [
      "It violates TCP flow control inside top-of-rack Ethernet switches",
      "It disables quorum voting across the remaining healthy nodes",
      "It requires every replica to run Byzantine consensus algorithms",
      "In-flight delayed packets can arrive after failover succeeds"
    ],
    "answerIndex": 3,
    "explanation": "Powering down an ex-leader cannot recall a write already queued in the network, and nodes can even shut each other down during netsplits. <strong>Architect's Takeaway:</strong> Always prefer storage-enforced fencing tokens over power-off scripts."
  },
  {
    "id": "ddia_c9_h5",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Hard",
    "question": "What key advantage does Deterministic Simulation Testing (DST) offer over classic Jepsen-style fault injection?",
    "options": [
      "Exact seed replayability and faster simulated time",
      "Zero need to mock clocks, network sockets, or disk I/O calls",
      "Automatic formal proof across an infinite state space",
      "Guaranteed detection of hardware radiation bit flips in RAM"
    ],
    "answerIndex": 0,
    "explanation": "Mocking nondeterminism lets DST jump over simulated timeouts instantly and reproduce any failing schedule bit-for-bit using its seed. <strong>Architect's Takeaway:</strong> Determinism turns rare distributed Heisenbugs into ordinary unit tests."
  },
  {
    "id": "ddia_c9_h6",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Hard",
    "question": "Which DST approach intercepts nondeterminism for unmodified containers running an entire distributed system?",
    "options": [
      "Application-level event loops such as FoundationDB Flow",
      "Machine-level custom hypervisors such as Antithesis",
      "Runtime-level async swaps such as Rust MadSim or FrostDB",
      "Specification-level model checkers such as TLA+ or Gallina"
    ],
    "answerIndex": 1,
    "explanation": "Machine-level DST (Antithesis) uses a custom deterministic hypervisor covering clocks, network, and storage for unmodified binaries. <strong>Architect's Takeaway:</strong> Choose app, runtime, or hypervisor DST based on how much code you control."
  },
  {
    "id": "ddia_c9_h7",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Hard",
    "question": "How does a 'safety' violation fundamentally differ from a 'liveness' violation during an outage?",
    "options": [
      "Safety violations auto-heal once the network partition clears",
      "Liveness violations can never be fixed after they are logged",
      "Safety breaks forever; liveness may recover later",
      "Liveness must hold even when every single node has crashed"
    ],
    "answerIndex": 2,
    "explanation": "Once a duplicate fencing token is returned (safety violation), the damage is irreversible; failing to reply yet (liveness) can still succeed later. <strong>Architect's Takeaway:</strong> Halt progress rather than violate safety during severe faults."
  },
  {
    "id": "ddia_c9_h8",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Hard",
    "question": "Why does a database storing its WAL on Amazon EBS still experience surprising process pauses even with zero GC?",
    "options": [
      "EBS disables Linux page caches and forces random disk seeks",
      "EBS only exposes synchronous circuit-switched network paths",
      "EBS runs periodic Byzantine consensus checks on every 4 KB page",
      "EBS is a network block device subject to network tail delays"
    ],
    "answerIndex": 3,
    "explanation": "Synchronous I/O to a network-attached volume inherits all variable latency and noisy-neighbor queueing of shared datacenter networks. <strong>Architect's Takeaway:</strong> Any thread blocking on disk I/O can stall past cluster timeouts."
  },
  {
    "id": "ddia_c9_h9",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Hard",
    "question": "You write to a single Amazon S3 bucket from competing batch workers to prevent duplicate file overwrites. What is the simplest safe design?",
    "options": [
      "Use S3 conditional writes (ETag/precondition) directly",
      "Run a separate ZooKeeper cluster without any S3 checks",
      "Rely on wall-clock timestamps inside each S3 object name",
      "Pause workers with SIGSTOP during competing batch uploads"
    ],
    "answerIndex": 0,
    "explanation": "For a single storage service supporting atomic conditional writes (S3, GCS, Azure), a separate lock service is redundant and lacks fencing without storage checks anyway. <strong>Architect's Takeaway:</strong> Enforce mutual exclusion right where the bytes land."
  },
  {
    "id": "ddia_c9_h10",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Hard",
    "question": "Which statement correctly describes 'weak forms of lying' defenses inside a trusted datacenter?",
    "options": [
      "Replace all internal RPC calls with proof-of-work blockchains",
      "Use app checksums, TLS, parser bounds, and multi-server NTP",
      "Assume TCP checksums catch 100% of corrupted memory bits",
      "Run four independent languages for every microservice endpoint"
    ],
    "answerIndex": 1,
    "explanation": "TCP/UDP checksums occasionally miss corrupted packets, and rogue NTP servers happen, so pragmatic checks catch accidental corruption cheaply. <strong>Architect's Takeaway:</strong> Defend against bugs and hardware glitches without paying full BFT cost."
  },
  {
    "id": "ddia_c10_h1",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Hard",
    "question": "Look at the private-photo leak diagram. Why can a stranger see the photo while the account appears public under HLC timestamps?",
    "options": [
      "Photos DB never saw Accounts DB's higher counter value",
      "MVCC snapshot isolation allows dirty uncommitted writes",
      "HLC always rounds timestamps down to the nearest minute",
      "UUIDv7 collisions caused both records to share one key"
    ],
    "answerIndex": 0,
    "svg": "<svg viewBox=\"0 0 600 120\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Accounts DB private at 105, Photos DB upload at 102, stranger reads 103\">\n  <rect x=\"0\" y=\"0\" width=\"600\" height=\"120\" rx=\"6\" fill=\"#faf8f4\" stroke=\"#e2ddd2\"/>\n  <rect x=\"20\" y=\"20\" width=\"170\" height=\"44\" rx=\"5\" fill=\"#eef3f8\" stroke=\"#003366\"/>\n  <text x=\"105\" y=\"38\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" fill=\"#003366\">1. Set Private</text>\n  <text x=\"105\" y=\"54\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#5d584f\">Accounts ts = 105</text>\n  <rect x=\"215\" y=\"20\" width=\"170\" height=\"44\" rx=\"5\" fill=\"#fef6df\" stroke=\"#b45309\"/>\n  <text x=\"300\" y=\"38\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" fill=\"#b45309\">2. Upload Photo</text>\n  <text x=\"300\" y=\"54\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#5d584f\">Photos ts = 102</text>\n  <rect x=\"410\" y=\"20\" width=\"170\" height=\"44\" rx=\"5\" fill=\"#fef2f2\" stroke=\"#a61b1b\"/>\n  <text x=\"495\" y=\"38\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" fill=\"#a61b1b\">3. Stranger Reads</text>\n  <text x=\"495\" y=\"54\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#5d584f\">Snapshot ts = 103</text>\n  <text x=\"300\" y=\"96\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#a61b1b\">Sees photo (102 &lt; 103) while account appears public (105 &gt; 103)</text>\n</svg>",
    "explanation": "Because the two shards did not communicate, Photos DB assigned a lower counter (102) than Accounts DB (105), violating real-time linearizable order. <strong>Architect's Takeaway:</strong> Logical clocks cannot order events across uncoupled channels."
  },
  {
    "id": "ddia_c10_h2",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Hard",
    "question": "Why does atomic fetch-and-add have a consensus number of only 2, while CAS and shared logs have infinity?",
    "options": [
      "Fetch-and-add overflows 64-bit integers after two nodes",
      "With 3+ nodes, losers cannot tell who won if 0 crashes",
      "CAS uses weaker safety guarantees than fetch-and-add",
      "Shared logs require atomic clocks in every datacenter"
    ],
    "answerIndex": 1,
    "explanation": "If the node reading 0 crashes before broadcasting its ID, the remaining 2+ nodes know they lost but cannot agree on which peer won. <strong>Architect's Takeaway:</strong> Only CAS or shared logs solve general N-node consensus."
  },
  {
    "id": "ddia_c10_h3",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Hard",
    "question": "Look at the Raft overlapping quorum diagram. What does node N3's overlap between Round 1 and Round 2 guarantee?",
    "options": [
      "N3 automatically forwards all client writes to N1 faster",
      "N3 encrypts log entries before writing them to disk",
      "Round 2 detects if a newer term leader was elected",
      "The cluster stays writable even if N1, N2, and N4 die"
    ],
    "answerIndex": 2,
    "svg": "<svg viewBox=\"0 0 600 120\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Five-node cluster with overlapping leader election quorum and append quorum\">\n  <rect x=\"0\" y=\"0\" width=\"600\" height=\"120\" rx=\"6\" fill=\"#faf8f4\" stroke=\"#e2ddd2\"/>\n  <rect x=\"20\" y=\"20\" width=\"255\" height=\"80\" rx=\"6\" fill=\"#eef3f8\" stroke=\"#003366\"/>\n  <text x=\"147\" y=\"42\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#003366\">Election Quorum (Term 5)</text>\n  <text x=\"147\" y=\"70\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" fill=\"#003366\">{ N1,  N2,  N3 }</text>\n  <rect x=\"325\" y=\"20\" width=\"255\" height=\"80\" rx=\"6\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/>\n  <text x=\"452\" y=\"42\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#1c5b2a\">Append Quorum</text>\n  <text x=\"452\" y=\"70\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" fill=\"#1c5b2a\">{ N3,  N4,  N5 }</text>\n  <rect x=\"262\" y=\"46\" width=\"76\" height=\"28\" rx=\"14\" fill=\"#1c5b2a\"/>\n  <text x=\"300\" y=\"64\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" font-weight=\"700\" fill=\"#fff\">N3</text>\n</svg>",
    "explanation": "Because any two majority quorums share at least one voter (N3), an old leader cannot append entries without discovering a newer epoch. <strong>Architect's Takeaway:</strong> Quorum intersection is the backbone of split-brain prevention."
  },
  {
    "id": "ddia_c10_h4",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Hard",
    "question": "How does Raft differ from Paxos when electing a new leader after the old leader crashes?",
    "options": [
      "Raft requires all nodes to vote yes, like classic 2PC",
      "Paxos forbids leaders from ever resigning on timeout",
      "Raft skips quorum replication once a leader is elected",
      "Raft checks log freshness; Paxos catches up after"
    ],
    "answerIndex": 3,
    "explanation": "Raft only elects candidates whose log is at least as fresh as a majority; Paxos allows any node to win, then syncs committed entries before appending. <strong>Architect's Takeaway:</strong> Both protect committed log entries across failovers."
  },
  {
    "id": "ddia_c10_h5",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Hard",
    "question": "How do consensus voting rounds differ from classic two-phase commit (2PC)?",
    "options": [
      "Consensus needs a quorum; 2PC needs every yes vote",
      "Consensus aborts if one node dies; 2PC always commits",
      "2PC elects new coordinators automatically on timeout",
      "Consensus forbids any node from starting a new election"
    ],
    "answerIndex": 0,
    "explanation": "In consensus, any node may start an election and a majority quorum suffices; in 2PC, only the coordinator polls and one crash blocks commit. <strong>Architect's Takeaway:</strong> Consensus is fault-tolerant; classic 2PC is not."
  },
  {
    "id": "ddia_c10_h6",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Hard",
    "question": "Why does enabling Kafka's 'unclean leader election' put your cluster outside consensus guarantees?",
    "options": [
      "It forces producers to switch from TCP to raw UDP",
      "A lagging replica can overwrite committed logs",
      "It disables TLS certificates on broker connections",
      "It turns single-partition topics into multi-leader"
    ],
    "answerIndex": 1,
    "explanation": "Promoting an out-of-date replica trades safety for availability, risking silent truncation of previously acknowledged entries. <strong>Architect's Takeaway:</strong> Never enable unclean leader election if losing committed writes is unacceptable."
  },
  {
    "id": "ddia_c10_h7",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Hard",
    "question": "What does the Attiya-Welch theorem prove about the speed of linearizable reads and writes?",
    "options": [
      "Linearizable reads can always complete in one local hop",
      "Adding more replicas lowers linearizable write latency",
      "Latency is bounded below by network delay uncertainty",
      "Clock skew can always be fixed by doubling TCP buffers"
    ],
    "answerIndex": 2,
    "explanation": "Even when zero partitions exist, linearizability inevitably pays latency proportional to the network's delay uncertainty. <strong>Architect's Takeaway:</strong> No clever algorithm can outrun jitter for linearizability."
  },
  {
    "id": "ddia_c10_h8",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Hard",
    "question": "How does Raft's 'pre-vote' extension help in clusters with one flaky network link?",
    "options": [
      "It replaces majority quorums with a single dictator node",
      "It compresses log entries using columnar encoding",
      "It removes the need for persistent term numbers on disk",
      "It stops isolated nodes from bumping terms and flapping"
    ],
    "answerIndex": 3,
    "explanation": "Before incrementing its term and forcing the healthy leader to step down, a candidate checks if a majority would even grant a vote. <strong>Architect's Takeaway:</strong> Pre-vote prevents partial-partition election storms."
  },
  {
    "id": "ddia_c10_h9",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Hard",
    "question": "How do you convert a working single-value consensus algorithm into a shared log (total order broadcast)?",
    "options": [
      "Run one consensus instance per numbered log slot",
      "Use random UUIDv4 keys and sort entries alphabetically",
      "Send every write over UDP multicast without retries",
      "Store all entries in one un-replicated RAM queue"
    ],
    "answerIndex": 0,
    "explanation": "Each log slot runs consensus to pick one entry; once all prior slots are decided, entries are delivered in strict identical order everywhere. <strong>Architect's Takeaway:</strong> Multi-Paxos applies this exact slot-by-slot idea."
  },
  {
    "id": "ddia_c10_h10",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Hard",
    "question": "Why does atomic commitment differ slightly from standard single-value consensus in its validity property?",
    "options": [
      "Atomic commit lets any node pick null on timeout",
      "Commit requires all yes votes; one abort forces abort",
      "Atomic commit ignores participant crashes completely",
      "Standard consensus requires every single node to agree"
    ],
    "answerIndex": 1,
    "explanation": "Standard consensus may decide any proposed value; atomic commit must abort if even one participant voted to abort (and adds nontriviality). <strong>Architect's Takeaway:</strong> Despite that twist, both problems are equivalent."
  },
  {
    "id": "ddia_c11_h1",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Hard",
    "question": "Why is writing directly from 1,000 parallel batch tasks into a live production database via its client SDK a bad pattern?",
    "options": [
      "Overloads live DB and breaks all-or-nothing atomicity",
      "Batch engines cannot open outbound TCP connections",
      "Client SDKs refuse to serialize JSON strings over TLS",
      "Live databases reject writes from Parquet input jobs"
    ],
    "answerIndex": 0,
    "explanation": "Per-record RPCs are slow, high parallelism spikes live latency, and external side effects leak partial/duplicate data on task retry. <strong>Architect's Takeaway:</strong> Use a streaming buffer or bulk SST import instead."
  },
  {
    "id": "ddia_c11_h2",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Hard",
    "question": "Look at the Kafka serving diagram. What problem does Kafka NOT solve by itself without a completion marker?",
    "options": [
      "Buffering bursty batch write throughput safely",
      "Preventing partial job outputs from being visible",
      "Fanning one batch dataset to multiple consumers",
      "Providing a DMZ security boundary before prod DBs"
    ],
    "answerIndex": 1,
    "svg": "<svg viewBox=\"0 0 600 115\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Batch output flowing through Kafka buffer with job-done marker into live store\">\n  <rect x=\"0\" y=\"0\" width=\"600\" height=\"115\" rx=\"6\" fill=\"#faf8f4\" stroke=\"#e2ddd2\"/>\n  <rect x=\"18\" y=\"34\" width=\"120\" height=\"46\" rx=\"5\" fill=\"#eef3f8\" stroke=\"#003366\"/>\n  <text x=\"78\" y=\"54\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" fill=\"#003366\">Batch Job</text>\n  <text x=\"78\" y=\"69\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"8\" fill=\"#5d584f\">1,000 workers</text>\n  <line x1=\"138\" y1=\"57\" x2=\"188\" y2=\"57\" stroke=\"#003366\" stroke-width=\"1.8\"/>\n  <rect x=\"190\" y=\"34\" width=\"160\" height=\"46\" rx=\"5\" fill=\"#fef6df\" stroke=\"#b45309\"/>\n  <text x=\"270\" y=\"54\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" font-weight=\"700\" fill=\"#b45309\">Kafka Topic (DMZ)</text>\n  <text x=\"270\" y=\"69\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"8\" fill=\"#5d584f\">sequential buffer + DONE</text>\n  <line x1=\"350\" y1=\"57\" x2=\"400\" y2=\"57\" stroke=\"#1c5b2a\" stroke-width=\"1.8\"/>\n  <rect x=\"402\" y=\"34\" width=\"180\" height=\"46\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/>\n  <text x=\"492\" y=\"54\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" fill=\"#1c5b2a\">Search / OLAP Store</text>\n  <text x=\"492\" y=\"69\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"8\" fill=\"#5d584f\">hidden until DONE arrives</text>\n</svg>",
    "explanation": "Kafka buffers writes, fans out, and isolates networks, but consumers must still hide incoming rows until a DONE notification arrives. <strong>Architect's Takeaway:</strong> Treat batch-to-stream loads like uncommitted transactions until commit."
  },
  {
    "id": "ddia_c11_h3",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Hard",
    "question": "Why is renaming a 'directory' of 50,000 Parquet files inside S3 via a FUSE mount dangerous for batch pipelines?",
    "options": [
      "FUSE compresses every Parquet file down to raw CSV",
      "S3 only allows one rename operation per AWS account",
      "Copy+delete rename is non-atomic and tears views",
      "FUSE automatically moves data into glacier cold tier"
    ],
    "answerIndex": 2,
    "explanation": "Object stores lack atomic folder renames; failing mid-rename leaves readers seeing a torn mix of old and new files. <strong>Architect's Takeaway:</strong> Commit new batch versions via atomic manifest/catalog swaps (Iceberg)."
  },
  {
    "id": "ddia_c11_h4",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Hard",
    "question": "In a sort-merge join, why must mapper and reducer functions be free of hidden external mutable state?",
    "options": [
      "Stateful callbacks break Parquet dictionary encoding",
      "JVM garbage collectors crash on mutable hash maps",
      "S3 forbids running stateful code on spot instances",
      "Task retries must yield the exact same output"
    ],
    "answerIndex": 3,
    "explanation": "Pure functions depend solely on explicit inputs, allowing safe parallel execution and idempotent task retries on preemption. <strong>Architect's Takeaway:</strong> Functional purity underpins distributed fault tolerance."
  },
  {
    "id": "ddia_c11_h5",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Hard",
    "question": "What trade-off comes with building an entire RocksDB SST dataset offline inside a batch job and bulk-importing it?",
    "options": [
      "Fast atomic swap, but incremental updates are harder",
      "Tiny memory use, but live reads stall for hours",
      "Zero storage cost, but data loses durability on boot",
      "Easy row updates, but breaks all-or-nothing swaps"
    ],
    "answerIndex": 0,
    "explanation": "Bulk-loading prebuilt SST files avoids live write spikes and swaps atomically, though ongoing mutations need a hybrid store (like Venice). <strong>Architect's Takeaway:</strong> Combine bulk bootstrap with stream updates when freshness matters."
  },
  {
    "id": "ddia_c11_h6",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Hard",
    "question": "Why does a MapReduce job need two chained jobs to first count URL hits and then rank the top URLs by hit count?",
    "options": [
      "Reducers cannot output integer counters directly",
      "Each job sorts once; ranking needs a new key",
      "Mappers are limited to emitting one record per file",
      "HDFS blocks expire after one single shuffle pass"
    ],
    "answerIndex": 1,
    "explanation": "Job 1 sorts by URL to count occurrences; Job 2 sorts by count (descending) to rank them, mirroring the two Unix sort commands. <strong>Architect's Takeaway:</strong> Dataflow engines remove multi-job HDFS barriers between stages."
  },
  {
    "id": "ddia_c11_h7",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Hard",
    "question": "When is choosing a cloud data warehouse over Spark/Flink usually a worse fit?",
    "options": [
      "Running interactive SQL rollups over Parquet tables",
      "Joining two star-schema tables with cost optimization",
      "Heavy row-by-row logic or multimodal AI/graph jobs",
      "Exporting pre-aggregated cubes to Looker or Tableau"
    ],
    "answerIndex": 2,
    "explanation": "Columnar cloud warehouses struggle with row-by-row UDFs, iterative graphs, and multimodal AI data, and cost more on huge batch runs. <strong>Architect's Takeaway:</strong> Use Spark/Flink/Ray when SQL or columnar layout fights the problem."
  },
  {
    "id": "ddia_c11_h8",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Hard",
    "question": "How does a dataflow scheduler optimize producer-consumer tasks connected by an explicit DAG?",
    "options": [
      "It disables backpressure so producers never slow down",
      "It writes every intermediate row to ZooKeeper RAM",
      "It forces every task onto a distinct availability zone",
      "It co-locates them to exchange data via shared memory"
    ],
    "answerIndex": 3,
    "explanation": "Knowing the full DAG lets the scheduler place consumers next to producers and pipeline output as soon as chunks are ready. <strong>Architect's Takeaway:</strong> Explicit dataflow graphs unlock locality and pipelining."
  },
  {
    "id": "ddia_c11_h9",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Hard",
    "question": "How does erasure coding (e.g., Reed-Solomon) differ from 3x replication in a distributed filesystem?",
    "options": [
      "Recovers faults via parity with less storage overhead",
      "Uses zero CPU when reconstructing a failed disk block",
      "Requires specialized Fibre Channel NAS appliances",
      "Prevents network partitions inside datacenter racks"
    ],
    "answerIndex": 0,
    "explanation": "Erasure coding stores parity chunks across nodes so lost data can be rebuilt at lower raw disk cost than keeping 3 full replicas. <strong>Architect's Takeaway:</strong> Trade modest CPU/network rebuild cost for large storage savings."
  },
  {
    "id": "ddia_c11_h10",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Hard",
    "question": "Why are 'batch workflows' (Airflow) fundamentally different from 'durable execution workflows' (Temporal)?",
    "options": [
      "Airflow runs only single-node shell scripts locally",
      "Airflow moves files; Temporal chains RPC steps",
      "Temporal replaces HDFS with S3 prefix listings",
      "Airflow prohibits retrying any failed pipeline task"
    ],
    "answerIndex": 1,
    "explanation": "Batch DAGs move bulk datasets between jobs without external RPC side effects; durable execution orchestrates stateful RPC sequences. <strong>Architect's Takeaway:</strong> Pick Airflow/Dagster for data pipelines and Temporal for service sagas."
  },
  {
    "id": "ddia_c12_h1",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Hard",
    "question": "How does CDC differ from Event Sourcing regarding log compaction?",
    "options": [
      "CDC stores full row state so compaction works safely",
      "Event sourcing always compacts away older user events",
      "Neither CDC nor event sourcing can retain deletions",
      "CDC deletes logs instantly once ACK'd by one reader"
    ],
    "answerIndex": 0,
    "explanation": "CDC updates carry the latest full record per PK (older versions can be compacted away); event-sourced intent events need full history. <strong>Architect's Takeaway:</strong> Snapshots speed up event sourcing without replacing raw logs."
  },
  {
    "id": "ddia_c12_h2",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Hard",
    "question": "Why is joining historical sales to a tax-rate CDC stream nondeterministic unless you version tax rates (SCD)?",
    "options": [
      "Kafka compresses floating-point tax percentages",
      "Replay order shifts which tax rate joins",
      "Flink discards CDC updates older than one hour",
      "Stream-table joins cannot read compacted topics"
    ],
    "answerIndex": 1,
    "explanation": "Without an immutable version ID linking each sale to the tax rate active at sale time, replaying later may join the newest rate instead. <strong>Architect's Takeaway:</strong> Versioned reference keys guarantee deterministic replays."
  },
  {
    "id": "ddia_c12_h3",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Hard",
    "question": "Why do Spark microbatching and Flink checkpointing NOT prevent duplicate emails when a worker crashes right after sending?",
    "options": [
      "Microbatches disable TCP retries on SMTP sockets",
      "Flink barriers cannot pause in-memory hash tables",
      "External side effects can't roll back on retry",
      "Spark forgets the consumer offset after one second"
    ],
    "answerIndex": 2,
    "explanation": "Internal state rolls back cleanly to the checkpoint, but an already-sent email or webhook leaves the framework permanently. <strong>Architect's Takeaway:</strong> Guard external sinks with idempotency keys or dedup tables."
  },
  {
    "id": "ddia_c12_h4",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Hard",
    "question": "How does a mobile analytics SDK fix untrusted client clocks when events sit offline for hours before upload?",
    "options": [
      "Rejects any event older than five minutes at ingest",
      "Replaces every timestamp with server receipt time",
      "Requires GPS atomic clocks inside every smartphone",
      "Logs send & recv times to compute clock offset"
    ],
    "answerIndex": 3,
    "explanation": "Comparing device-sent (t2) vs. server-received (t3) estimates the clock offset, which is applied to event-occurred (t1). <strong>Architect's Takeaway:</strong> Three timestamps recover realistic offline event times."
  },
  {
    "id": "ddia_c12_h5",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Hard",
    "question": "How does Kafka's internal transactional commit avoid the severe pain of classic heterogeneous XA 2PC?",
    "options": [
      "Keeps state, output, and offset inside one ecosystem",
      "Drops durability and stores offsets only in RAM",
      "Replaces consensus quorums with a single dict node",
      "Forces all consumers to run synchronously in 1 thread"
    ],
    "answerIndex": 0,
    "explanation": "Amortizing transactions across batches inside Kafka/Dataflow/VoltDB avoids coordinating arbitrary third-party DBs and brokers. <strong>Architect's Takeaway:</strong> Homogeneous transactions scale far better than XA."
  },
  {
    "id": "ddia_c12_h6",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Hard",
    "question": "Why is exposing CDC in a leaderless quorum DB like Cassandra harder than in PostgreSQL or MySQL?",
    "options": [
      "Cassandra stores values only in volatile memory",
      "No single leader log exists; nodes emit raw segments",
      "Cassandra prohibits deleting rows with tombstones",
      "PostgreSQL replication logs never include PK columns"
    ],
    "answerIndex": 1,
    "explanation": "Without a single leader determining total order, consumers must read per-node CDC segments and reconcile them like quorum reads. <strong>Architect's Takeaway:</strong> Single-leader logs make CDC order trivial."
  },
  {
    "id": "ddia_c12_h7",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Hard",
    "question": "Why does an event-sourced shard eliminate much of the need for multi-object ACID write locks?",
    "options": [
      "Event logs disable durability for faster appends",
      "Every event updates all shards using 2PC broadcast",
      "1 action = 1 atomic append read serially",
      "CQRS views forbid returning errors to HTTP clients"
    ],
    "answerIndex": 2,
    "explanation": "Self-contained events appended serially to a sharded log let a single-threaded shard consumer update state deterministically without locks. <strong>Architect's Takeaway:</strong> Atomic log append replaces tangled multi-row locks."
  },
  {
    "id": "ddia_c12_h8",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Hard",
    "question": "How does Elasticsearch's 'percolator' invert normal full-text search for streaming news alerts?",
    "options": [
      "It skips indexing documents longer than 4 KB text",
      "It batches news articles once per day for bulk load",
      "It hashes headlines into a HyperLogLog cardinality",
      "It indexes saved queries and checks each new doc"
    ],
    "answerIndex": 3,
    "explanation": "Instead of indexing documents and running transient queries, stream search stores/indexes standing queries and tests each arriving event. <strong>Architect's Takeaway:</strong> Same inverted pattern powers CEP engines."
  },
  {
    "id": "ddia_c12_h9",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Hard",
    "question": "What happens in Kafka if you embed a slow external API call inside a single-partition consumer thread?",
    "options": [
      "Head-of-line blocking stalls later msgs",
      "Kafka automatically splits the partition into ten",
      "Other consumers jump ahead and skip the slow offset",
      "Brokers switch the consumer to AMQP load balancing"
    ],
    "answerIndex": 0,
    "explanation": "Because one thread processes a partition sequentially to preserve order and offset tracking, one slow record delays every subsequent record. <strong>Architect's Takeaway:</strong> Keep log consumers fast or add partitions / share groups."
  },
  {
    "id": "ddia_c12_h10",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Hard",
    "question": "Why are modern log brokers (Kafka, Redpanda, WarpStream) adopting tiered object storage (S3 / Iceberg)?",
    "options": [
      "S3 offers lower single-message latency than RAM",
      "Cheap long retention plus direct batch/SQL querying",
      "Object stores enforce atomic POSIX folder renames",
      "Tiered storage removes the need for consumer offsets"
    ],
    "answerIndex": 1,
    "explanation": "Offloading older log segments to S3 as Iceberg tables slashes disk cost and eliminates copying streams into a separate lakehouse. <strong>Architect's Takeaway:</strong> Blurs the boundary between streaming and batch storage."
  },
  {
    "id": "ddia_c13_h1",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Hard",
    "question": "A user revokes an ex-coworker's project access in Auth Service, then posts a sensitive note in Notes Service. The notifier reads two separate Kafka topics and still alerts the ex-coworker. Why?",
    "options": [
      "Kafka compaction deleted the note event before delivery",
      "CRDT conflict resolution dropped the access revocation flag",
      "Kafka orders within one partition, not across topics",
      "Notes Service used read-committed isolation on PostgreSQL"
    ],
    "answerIndex": 2,
    "explanation": "Because Auth and Notes live on separate topics/services, their causal order is lost. Passing a causal event ID or logical clock lets the notifier wait for the prerequisite revocation event. <strong>Architect's Takeaway:</strong> Cross-topic ordering is undefined unless you carry causality explicitly."
  },
  {
    "id": "ddia_c13_h2",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Hard",
    "question": "A team considers using CRDTs to fix the revoked-member alert bug above. Why will CRDTs alone not solve it?",
    "options": [
      "CRDTs require synchronous two-phase commit across regions",
      "CRDTs only operate inside single-leader relational engines",
      "CRDTs cannot represent set removal operations efficiently",
      "CRDTs converge stored state, not irreversible sent alerts"
    ],
    "answerIndex": 3,
    "explanation": "Automatic conflict resolution heals divergent internal state cleanly, but it cannot unsend a push notification, email, or webhook that already fired out of order. <strong>Architect's Takeaway:</strong> Side effects require causal ordering before emission."
  },
  {
    "id": "ddia_c13_h3",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Hard",
    "question": "You want to track exactly what shipping quote and stock count caused each customer to click Buy. How does treating 'reads as events' help?",
    "options": [
      "It records causal provenance of what users saw",
      "It removes the need for any durable primary database",
      "It eliminates all storage and I/O overhead on reads",
      "It guarantees linearizable reads across global regions"
    ],
    "answerIndex": 0,
    "explanation": "Recording read queries and their emitted answers as events captures what users observed before acting, preserving causal provenance at extra I/O and storage cost. <strong>Architect's Takeaway:</strong> Read-event logs capture provenance, though not for free."
  },
  {
    "id": "ddia_c13_h4",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Hard",
    "question": "Inspect the crash scenario below during a 3-shard transfer. What guarantees both payee and fee shards end up credited exactly once?",
    "svg": "<svg viewBox=\"0 0 600 132\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Three-shard payment processor crashing after writing outgoing event\">\n  <rect x=\"4\" y=\"4\" width=\"592\" height=\"124\" rx=\"8\" fill=\"#f9f7f2\" stroke=\"#d9d2c4\"/>\n  <text x=\"18\" y=\"24\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" font-weight=\"700\" fill=\"#003366\">Crash During Step 2 (At-Least-Once Processing, req_id=R9)</text>\n  <rect x=\"18\" y=\"40\" width=\"160\" height=\"48\" rx=\"5\" fill=\"#fef6df\" stroke=\"#b45309\"/>\n  <text x=\"98\" y=\"60\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.2\" font-weight=\"700\" fill=\"#8f5600\">Payer Shard</text>\n  <text x=\"98\" y=\"75\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.4\" fill=\"#78350f\">Emits &#8594; crashes!</text>\n  <rect x=\"220\" y=\"34\" width=\"168\" height=\"28\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/>\n  <text x=\"304\" y=\"52\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.8\" font-weight=\"700\" fill=\"#1c5b2a\">Payee: got R9 once</text>\n  <rect x=\"220\" y=\"70\" width=\"168\" height=\"28\" rx=\"5\" fill=\"#fef2f2\" stroke=\"#a61b1b\"/>\n  <text x=\"304\" y=\"88\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.8\" font-weight=\"700\" fill=\"#7f1d1d\">Fee: missed R9!</text>\n  <rect x=\"424\" y=\"40\" width=\"158\" height=\"48\" rx=\"5\" fill=\"#eef3f8\" stroke=\"#003366\"/>\n  <text x=\"503\" y=\"60\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" font-weight=\"700\" fill=\"#003366\">After Restart</text>\n  <text x=\"503\" y=\"75\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.4\" fill=\"#334155\">Re-emits same R9</text>\n  <line x1=\"178\" y1=\"54\" x2=\"220\" y2=\"48\" stroke=\"#1c5b2a\" stroke-width=\"1.5\"/>\n  <line x1=\"178\" y1=\"74\" x2=\"220\" y2=\"84\" stroke=\"#a61b1b\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n  <line x1=\"388\" y1=\"64\" x2=\"424\" y2=\"64\" stroke=\"#003366\" stroke-width=\"1.5\"/>\n  <text x=\"300\" y=\"114\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#5d584f\">Both downstream shards deduplicate on req_id=R9.</text>\n</svg>",
    "options": [
      "A cross-shard XA coordinator rolls back the payee shard",
      "Step 2 replays deterministically and sinks dedup on R9",
      "The client opens a second transfer with a brand-new UUID",
      "TCP automatically retransmits the missed fee shard write"
    ],
    "answerIndex": 1,
    "explanation": "The atomic append to the payer shard ensures step 2 replays deterministically after recovery, emitting identical R9 events; the payee deduplicates and the fee credits once. <strong>Architect's Takeaway:</strong> Determinism + idempotent sinks replace cross-shard 2PC."
  },
  {
    "id": "ddia_c13_h5",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Hard",
    "question": "An engineer adds System.currentTimeMillis() and Math.random() inside the payer-shard step-2 processor. What breaks on crash recovery?",
    "options": [
      "Kafka rejects partitions containing floating-point fields",
      "Consumer offsets move backward past the initial log entry",
      "Replay emits new values that bypass deduplication",
      "Downstream databases disable UNIQUE index verification"
    ],
    "answerIndex": 2,
    "explanation": "Step-2 recovery relies on determinism: given the same input event, replaying must emit the exact same downstream events and request IDs, or duplicates will slip through. <strong>Architect's Takeaway:</strong> Keep stream handlers pure and deterministic across retries."
  },
  {
    "id": "ddia_c13_h6",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Hard",
    "question": "Classify the two statement-service incidents shown below.",
    "svg": "<svg viewBox=\"0 0 600 124\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Comparing replication lag versus silent storage corruption\">\n  <rect x=\"4\" y=\"4\" width=\"592\" height=\"116\" rx=\"8\" fill=\"#f9f7f2\" stroke=\"#d9d2c4\"/>\n  <text x=\"18\" y=\"24\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" font-weight=\"700\" fill=\"#003366\">Two Incidents Observed on a Payment Statement Service</text>\n  <rect x=\"18\" y=\"38\" width=\"268\" height=\"54\" rx=\"5\" fill=\"#fef6df\" stroke=\"#b45309\"/>\n  <text x=\"152\" y=\"59\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" font-weight=\"700\" fill=\"#8f5600\">Incident 1: Card swipe delayed</text>\n  <text x=\"152\" y=\"76\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#78350f\">Shows up accurately 4 minutes later</text>\n  <rect x=\"314\" y=\"38\" width=\"268\" height=\"54\" rx=\"5\" fill=\"#fef2f2\" stroke=\"#a61b1b\"/>\n  <text x=\"448\" y=\"59\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" font-weight=\"700\" fill=\"#7f1d1d\">Incident 2: Balance != sum(txns)</text>\n  <text x=\"448\" y=\"76\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#991b1b\">Still wrong after 72 hours of waiting</text>\n  <text x=\"300\" y=\"108\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#5d584f\">Classify Incident 1 vs. Incident 2 using timeliness and integrity.</text>\n</svg>",
    "options": [
      "Both incidents are temporary timeliness violations",
      "Both incidents self-heal once replica caches expire",
      "Incident 1 is integrity loss; Incident 2 is timeliness lag",
      "Incident 1 is timeliness lag; Incident 2 is integrity loss"
    ],
    "answerIndex": 3,
    "explanation": "A delayed swipe that soon appears correctly is temporary timeliness lag. A balance that disagrees with its summed transactions permanently violates integrity. <strong>Architect's Takeaway:</strong> Always separate temporary staleness from permanent corruption."
  },
  {
    "id": "ddia_c13_h7",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Hard",
    "question": "A mobile app must work offline in subways and reflect server updates within 1 second once reconnected. Which pattern fits best?",
    "options": [
      "Local state fed by SSE/WS deltas and offsets",
      "Stateless HTML pages polled over HTTP every 60 seconds",
      "Synchronous cross-region 2PC commits on every UI tap",
      "Disabling local persistence so stale reads never appear"
    ],
    "answerIndex": 0,
    "explanation": "Treating the device as a tiny log subscriber with persistent local state and a tracked offset lets it stay responsive offline and catch up missed deltas seamlessly. <strong>Architect's Takeaway:</strong> Extend consumer offsets and the write path to the client."
  },
  {
    "id": "ddia_c13_h8",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Hard",
    "question": "A team already logs immutable orders to Kafka, yet still builds a nightly job to migrate schemas by running ALTER TABLE in place. What advantage are they leaving unused?",
    "options": [
      "Kafka logs automatically enforce foreign-key constraints",
      "Parallel v2 views allow zero-downtime rollback",
      "ALTER TABLE never acquires metadata locks in Postgres",
      "Reprocessing eliminates the need to store any backups"
    ],
    "answerIndex": 1,
    "explanation": "Replaying immutable events into a separate v2 derived view lets you validate performance and accuracy side by side with v1 and revert instantly if bugs appear. <strong>Architect's Takeaway:</strong> Immutable history turns destructive migrations into safe parallel builds."
  },
  {
    "id": "ddia_c13_h9",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Hard",
    "question": "A retail warehouse refuses to sell items unless a synchronous global lock confirms inventory across 3 continents, causing frequent checkout outages. What alternative fits most retail businesses?",
    "options": [
      "Accept writes optimistically with backorder apologies",
      "Drop all inventory records to keep checkout latency low",
      "Move the entire warehouse database into a single thread",
      "Switch from HTTPS to unencrypted UDP checkout requests"
    ],
    "answerIndex": 0,
    "explanation": "Because physical shrinkage (damaged stock) already forces retailers to support backorder/refund workflows, loose constraints with compensating apologies avoid global outage locks. <strong>Architect's Takeaway:</strong> Match constraint strictness to real apology costs."
  },
  {
    "id": "ddia_c13_h10",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Hard",
    "question": "Why does Certificate Transparency use append-only logs and Merkle trees instead of a full Byzantine consensus blockchain?",
    "options": [
      "TLS certificates cannot be hashed with SHA-256 functions",
      "Merkle trees allow cheap cryptographic inclusion proofs",
      "BFT blockchains forbid reading historical log entries",
      "Append-only logs eliminate every single server hardware fault"
    ],
    "answerIndex": 1,
    "explanation": "Certificate Transparency uses a single leader per log plus Merkle hash trees to prove records weren't tampered with, gaining auditable integrity without heavy BFT consensus overhead. <strong>Architect's Takeaway:</strong> Borrow cryptographic auditing without paying full blockchain tax."
  },
  {
    "id": "ddia_c14_h1",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Hard",
    "question": "A smartwatch app logs high-frequency accelerometer telemetry for 'step quality.' What hidden privacy risk emerges even without microphone access?",
    "options": [
      "Step counts expose full-disk encryption keys directly",
      "Accelerometers broadcast raw WiFi passwords over RF",
      "Wrist motion can infer typed passwords or habits",
      "Wearables automatically upload local SQLite schemas"
    ],
    "answerIndex": 2,
    "explanation": "High-resolution motion sensors paired with ML can reconstruct surprising private details such as typed PINs or passwords, beyond what users expect. <strong>Architect's Takeaway:</strong> Treat raw sensor streams as sensitive, not harmless."
  },
  {
    "id": "ddia_c14_h2",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Hard",
    "question": "A social platform trains its recommender solely on maximizing watch time. Over a year, polarization and extreme content spike. What root design flaw caused this?",
    "options": [
      "Sharding user timelines by creation timestamp",
      "Using eventual consistency on comment replicas",
      "Compressing video thumbnails with lossy codecs",
      "Feedback loop favoring clicks over harm"
    ],
    "answerIndex": 3,
    "explanation": "Optimizing engagement alone feeds users confirming content, creating self-reinforcing echo chambers that amplify stereotypes and polarization. <strong>Architect's Takeaway:</strong> Metric choices encode values whether intended or not."
  },
  {
    "id": "ddia_c14_h3",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Hard",
    "question": "A startup plans to store 10 years of unmasked customer location history because 'we might monetize it later.' Beyond current breach risk, what long-term danger is overlooked?",
    "options": [
      "Resales, bankruptcies, or future regime demands",
      "GPS coordinates expire inside UTF-8 string columns",
      "Object storage deletes untouched files every quarter",
      "Location timestamps drift faster than NTP clocks"
    ],
    "answerIndex": 0,
    "explanation": "Collected data can outlive today's company leadership and laws: bankruptcy sales, acquisitions, or hostile future regimes can repurpose retained records against users. <strong>Architect's Takeaway:</strong> Evaluate retention against tomorrow's worst-case custodian."
  },
  {
    "id": "ddia_c14_h4",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Hard",
    "question": "A contact-sync feature asks Alice to upload her entire address book to 'find friends.' Which consent flaw occurs immediately?",
    "options": [
      "Address books cannot be encoded in JSON payloads",
      "Non-users in Alice's list never agreed to terms",
      "TLS strips phone numbers during mobile uploads",
      "Relational databases forbid storing contact graphs"
    ],
    "answerIndex": 1,
    "explanation": "Data provided by one user routinely reveals relationships and details about third parties who never joined the service or consented to profiling. <strong>Architect's Takeaway:</strong> One user's consent cannot speak for non-users."
  },
  {
    "id": "ddia_c14_h5",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Hard",
    "question": "Two rival retail firms deploy autonomous dynamic-pricing algorithms reading each other's public prices. Consumer prices steadily climb together. What happened?",
    "options": [
      "HTTP caches served stale prices to both engines",
      "Clock skew synchronized their batch ETL schedules",
      "Models learned tacit collusion via feedback loops",
      "Load balancers dropped competitive discount calls"
    ],
    "answerIndex": 2,
    "explanation": "Economists observed algorithmic pricing systems in real retail markets learning to coordinate higher prices without explicit human agreement (a systems-level feedback loop). <strong>Architect's Takeaway:</strong> Unintended emergent behavior appears in multi-agent markets."
  },
  {
    "id": "ddia_c14_h6",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Hard",
    "question": "An automated insurance claim denial cites 'proprietary ML score.' A regulator asks how the decision was reached. Why is this an accountability failure?",
    "options": [
      "Proprietary models lose accuracy after appeals",
      "Regulators only accept decisions written in SQL",
      "ML models cannot execute inside cloud containers",
      "Opacity blocks explanation, audit, appeal"
    ],
    "answerIndex": 3,
    "explanation": "Organizations cannot dodge accountability by blaming an opaque algorithm; high-stakes decisions must be explainable, auditable, and contestable. <strong>Architect's Takeaway:</strong> If you cannot explain a denial, do not automate it."
  },
  {
    "id": "ddia_c14_h7",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Hard",
    "question": "Why does GDPR's principle of collecting data only for 'specified, explicit purposes' directly clash with classic big-data exploration?",
    "options": [
      "Exploration reuses data for new questions",
      "Big-data tools cannot parse JSON consent flags",
      "GDPR forbids running any batch analytics on servers",
      "Exploration requires disabling all disk encryption"
    ],
    "answerIndex": 0,
    "explanation": "Exploratory big data thrives on hoarding and combining datasets for unknown future queries, opposing purpose limitation and strict minimization. <strong>Architect's Takeaway:</strong> Purpose limits force deliberate trade-offs instead of blind hoarding."
  },
  {
    "id": "ddia_c14_h8",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Hard",
    "question": "An engineer reminds colleagues: 'Our app only stores facts that are 100% accurate, like past family events.' Why can resurfacing them still cause harm?",
    "options": [
      "Historical facts violate database ACID durability",
      "Truthful reminders can still be painful or intrusive",
      "Immutable logs corrupt accurate timestamps over time",
      "SQL views drop accurate rows during index builds"
    ],
    "answerIndex": 1,
    "explanation": "Factually correct data can still be deeply unwelcome, inappropriate, or painful in context; algorithms lack human empathy unless designed with opt-outs and care. <strong>Architect's Takeaway:</strong> Correctness in the DB does not guarantee kindness in the UI."
  },
  {
    "id": "ddia_c14_h9",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Hard",
    "question": "A company argues that 'privacy is dead because users share personal photos publicly online.' What is the flaw in that argument?",
    "options": [
      "Sharing still requires choosing disclosure",
      "Public photos automatically encrypt metadata tags",
      "Most users never upload images from mobile phones",
      "Privacy laws only apply to text-based messages"
    ],
    "answerIndex": 0,
    "explanation": "Sharing selectively with chosen audiences is exercising privacy as a decision right, not abandoning autonomy over all personal data to background trackers. <strong>Architect's Takeaway:</strong> Choosing to share is the opposite of being surveilled."
  },
  {
    "id": "ddia_c14_h10",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Hard",
    "question": "When a connected car silently forwards driving-style telemetry that raises an owner's insurance rate, which two ethical problems intersect?",
    "options": [
      "Shard rebalancing and NTP monotonic clock skew",
      "Surveillance plus high-stakes risk scoring",
      "Dual-write race conditions and lost SQL updates",
      "Byzantine faults and cross-region WAN partitions"
    ],
    "answerIndex": 1,
    "explanation": "Passive, non-consensual telemetry feeding directly into automated insurance pricing combines surveillance extraction with consequential decision-making lacking recourse. <strong>Architect's Takeaway:</strong> Tracking becomes sharpest when tied to financial penalties."
  }
];
