window.QUIZ_STAGES = window.QUIZ_STAGES || {};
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
  },
  {
    "id": "ddia_c3_m1",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Medium",
    "question": "A high-traffic social feed caches only <code>{post_id, author_id}</code> in each follower's timeline rather than copying the author's display name, avatar URL, and like count. Why?",
    "options": [
      "Mutable fields change fast; hydrating IDs in parallel avoids massive rewrites.",
      "Redis lists cannot store nested JSON strings containing URLs or Unicode names.",
      "Application-side joins eliminate all network round trips on cache reads.",
      "Fan-out writers always run faster when duplicating full profile blobs inline."
    ],
    "answerIndex": 0,
    "explanation": "<p>Copying mutable profile fields into millions of timeline caches creates massive write amplification and stale UI. Storing only IDs and hydrating them via parallel batch fetches (<code>MGET</code>) keeps data fresh and scales cleanly.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Cache stable IDs in fan-out structures; hydrate fast-changing fields in parallel at read time.</p>"
  },
  {
    "id": "ddia_c3_m2",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Medium",
    "question": "You want PostgreSQL to handle both strict billing columns and flexible per-tenant custom attributes. Which modern pattern fits best?",
    "options": [
      "Store every billing and tenant field together inside one untyped JSONB column.",
      "Keep typed SQL columns for billing plus an indexed <code>JSONB</code> attribute column.",
      "Run a separate MongoDB cluster solely to hold optional string attributes.",
      "Create one dedicated database schema table per tenant whenever a key is added."
    ],
    "answerIndex": 1,
    "explanation": "<p>Relational and document databases have converged: Postgres <code>JSONB</code> with GIN indexes gives you document flexibility for variable attributes without giving up ACID transactions or strong relational joins for billing.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Hybrid relational + <code>JSONB</code> often beats running two separate databases early on.</p>"
  },
  {
    "id": "ddia_c3_m3",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Medium",
    "question": "In a data warehouse, why do analytics teams commonly keep a dedicated <code>dim_date</code> dimension table instead of calling <code>EXTRACT(MONTH FROM ts)</code> everywhere?",
    "options": [
      "Columnar engines cannot filter or group directly on UTC timestamp columns.",
      "Star schemas require every fact column to use integer surrogate keys only.",
      "It centralizes fiscal quarters, weekends, and holidays so reports stay consistent.",
      "It allows fact tables to skip storing event timestamps to save disk space."
    ],
    "answerIndex": 2,
    "explanation": "<p>A calendar dimension pre-computes business-specific date attributes (fiscal year start, statutory holidays, promo windows). Joining on <code>date_key</code> guarantees consistent numbers across dozens of dashboards.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Put tricky business calendar rules in <code>dim_date</code> once instead of copy-pasting CASE logic across SQL queries.</p>"
  },
  {
    "id": "ddia_c3_m4",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Medium",
    "question": "A 400M-row table needs a new column <code>first_name</code> computed from existing <code>full_name</code> strings. Which rollout avoids a risky full-table rewrite during peak traffic?",
    "options": [
      "Run one transactional <code>UPDATE</code> across all 400M rows inside the migration.",
      "Change <code>full_name</code>'s column type to an array in place using <code>ALTER TABLE</code>.",
      "Store <code>first_name</code> in a separate table and lock both tables on every write.",
      "Add nullable <code>first_name</code>, derive on read if NULL, and backfill in small batches."
    ],
    "answerIndex": 3,
    "explanation": "<p>Adding a nullable column (or a constant default in modern engines) is fast metadata work, whereas a computed table-wide <code>UPDATE</code> rewrites every row, floods WAL, and risks lock contention. Derive missing values at read time and backfill gently.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Treat schema changes like online deployments: expand first, handle defaults in code, backfill gently in batches.</p>"
  },
  {
    "id": "ddia_c3_m5",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Medium",
    "question": "When does contiguous JSON document data locality become a performance <em>disadvantage</em>?",
    "options": [
      "When services read one tiny field from large docs or make frequent small edits.",
      "When an API endpoint fetches and renders an entire 2 KB user profile at once.",
      "When a read-heavy archive stores immutable event snapshots for sequential scans.",
      "When child records are strictly one-to-few and never queried independently."
    ],
    "answerIndex": 0,
    "explanation": "<p>Data locality shines when reading the whole document together. It backfires when you pull a 100 KB blob just to inspect a boolean flag or rewrite the whole blob to flip one counter.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Contiguous locality helps whole-record reads, but hurts narrow-field reads and tiny in-place updates.</p>"
  },
  {
    "id": "ddia_c3_m6",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Medium",
    "question": "A Kanban board stores cards in user-chosen order. Moving card #99 to position #2 currently shifts 97 integer ranks. What cleaner approach avoids renumbering every row?",
    "options": [
      "Store each column's ordering inside a separate full-text search index.",
      "Use fractional indexing (midpoint keys like 1.5) or linked-list pointers.",
      "Use an auto-increment primary key and swap row IDs on every drag action.",
      "Keep a materialized view sorted by <code>updated_at DESC</code> instead of rank."
    ],
    "answerIndex": 1,
    "explanation": "<p>With fractional indexing (or lexicographic midpoint strings), dragging one card only updates that single row instead of shifting every sibling rank. Rare rebalancing only runs if keys get unusually long.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> For frequently reordered lists, assign gap/midpoint keys so drags remain O(1) writes.</p>"
  },
  {
    "id": "ddia_c3_m7",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Medium",
    "question": "Compare the three warehouse layouts below. Which trade-off correctly describes moving from <strong>Star</strong> to <strong>One Big Table (OBT)</strong>?",
    "options": [
      "OBT reduces disk footprint by splitting dimensions into normalized sub-tables.",
      "OBT forces BI analysts to write recursive CTE joins for basic rollups.",
      "OBT cuts query-time JOINs for fast scans but costs more storage and backfill work.",
      "OBT requires switching from SQL warehouses to a property graph database."
    ],
    "answerIndex": 2,
    "explanation": "<p>One Big Table folds dimension attributes directly into the fact rows. Columnar engines compress repeated strings well and scan fast without joins, at the cost of updating many historical rows if a dimension attribute is corrected.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Star balances readability and maintenance; Snowflake normalizes dims; OBT optimizes raw columnar scan speed.</p>",
    "svg": "<svg viewBox=\"0 0 560 96\" width=\"560\" height=\"96\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"12\" width=\"168\" height=\"72\" rx=\"5\" fill=\"#eef3f8\" stroke=\"#003366\"/><text x=\"94\" y=\"34\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#003366\">Star Schema</text><text x=\"94\" y=\"52\" text-anchor=\"middle\" font-size=\"7.8\" fill=\"#334155\">FACT + flat dim tables</text><text x=\"94\" y=\"67\" text-anchor=\"middle\" font-size=\"7.5\" fill=\"#1c5b2a\">1-hop joins · clean BI</text><rect x=\"196\" y=\"12\" width=\"168\" height=\"72\" rx=\"5\" fill=\"#fef6df\" stroke=\"#b45309\"/><text x=\"280\" y=\"34\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#8f5600\">Snowflake Schema</text><text x=\"280\" y=\"52\" text-anchor=\"middle\" font-size=\"7.8\" fill=\"#334155\">FACT + nested sub-dims</text><text x=\"280\" y=\"67\" text-anchor=\"middle\" font-size=\"7.5\" fill=\"#8f5600\">more joins · normalized</text><rect x=\"382\" y=\"12\" width=\"168\" height=\"72\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/><text x=\"466\" y=\"34\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#1c5b2a\">One Big Table</text><text x=\"466\" y=\"52\" text-anchor=\"middle\" font-size=\"7.8\" fill=\"#334155\">dims baked into rows</text><text x=\"466\" y=\"67\" text-anchor=\"middle\" font-size=\"7.5\" fill=\"#1c5b2a\">0 joins · harder backfill</text></svg>"
  },
  {
    "id": "ddia_c3_m8",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Medium",
    "question": "You emulate a property graph in PostgreSQL with <code>vertices(id, label, properties)</code> and <code>edges(id, tail_id, head_id, label, properties)</code>. Which indexes keep BOTH forward and backward traversals fast?",
    "options": [
      "A single composite index on <code>(label, properties)</code> across vertices.",
      "A GIN index on <code>edges.properties</code> paired with a PK on vertices.",
      "A single B-tree index on <code>edges(tail_id)</code> for all edge directions.",
      "Separate indexes on both <code>edges(tail_id)</code> and <code>edges(head_id)</code>."
    ],
    "answerIndex": 3,
    "explanation": "<p>Finding outgoing edges filters on <code>tail_id</code>; walking backward (for example finding every clinic inside Canada) filters on <code>head_id</code>. Without both indexes, recursive steps degenerate into repeated full-table scans.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> In a SQL edge table, always index both ends of the arrow.</p>"
  },
  {
    "id": "ddia_c3_m9",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Medium",
    "question": "How do you cleanly model a 3-way relationship (<em>Dr. Patel prescribed Drug X for Condition Y</em>) in a binary property graph like Neo4j?",
    "options": [
      "Promote it into a <code>:Prescription</code> vertex linked to all three entities.",
      "Create one hyperedge directly attaching three vertices on a single binary arrow.",
      "Pack Condition Y inside Drug X's node label so only two vertices remain.",
      "Duplicate Drug X once per patient-condition pair to keep edges 1-to-1."
    ],
    "answerIndex": 0,
    "explanation": "<p>Binary edges connect exactly two vertices. Promoting an n-ary event or association into its own node (<code>:Prescription</code>) lets it carry properties like dosage/date and connect cleanly to any number of related vertices.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Whenever a relationship involves 3+ entities or needs its own edges, turn it into a vertex.</p>"
  },
  {
    "id": "ddia_c3_m10",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Medium",
    "question": "Which statement accurately describes <strong>GraphQL</strong> in relation to graph databases?",
    "options": [
      "GraphQL replaces Cypher and GQL for deep recursive shortest-path queries in Neo4j.",
      "GraphQL stores data natively as RDF triples with URI namespaces on disk.",
      "GraphQL rejects duplicated fields in responses to keep payloads strictly normalized.",
      "GraphQL is a restricted OLTP API layer over any DB that blocks arbitrary recursion."
    ],
    "answerIndex": 3,
    "explanation": "<p>Despite the name, GraphQL is a client-driven API layer, not a graph DB engine. Its intentional restrictions protect backend OLTP services from expensive client-supplied queries, and duplicating nested fields in a JSON response is fine for UI convenience.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> GraphQL shapes API payloads safely; use Cypher, GQL, or recursive SQL for graph traversals.</p>"
  },
  {
    "id": "ddia_c4_m1",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Medium",
    "question": "In an LSM-tree, how does <em>leveled compaction</em> differ from <em>size-tiered compaction</em>?",
    "options": [
      "Leveled keeps fixed-size key-range SSTables per level, aiding reads and space.",
      "Leveled skips background merges entirely and keeps one growing WAL file forever.",
      "Size-tiered partitions keys alphabetically at L1 to eliminate duplicate lookups.",
      "Size-tiered always uses less temporary disk headroom during large compactions."
    ],
    "answerIndex": 0,
    "explanation": "<p>Size-tiered compaction merges small segments into huge ones (great for write bursts, bigger temp disk cost). Leveled compaction partitions each level (L1, L2...) into non-overlapping key ranges for tighter space and faster reads.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Write-heavy &rarr; size-tiered; read-heavy or tight disk &rarr; leveled compaction.</p>"
  },
  {
    "id": "ddia_c4_m2",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Medium",
    "question": "Why does a B-tree write every modification to a Write-Ahead Log (WAL) and call <code>fsync</code> before modifying tree pages in place?",
    "options": [
      "To convert B-tree random reads into sequential disk scans during analytics.",
      "To recover from crashes, partial splits, or torn pages.",
      "To let Bloom filters skip unused leaf pages during ordered range scans.",
      "To shrink the B-tree page size from 16 KiB down to 4 KiB dynamically."
    ],
    "answerIndex": 1,
    "explanation": "<p>Splitting a B-tree page updates multiple pages on disk. Recording intent in an append-only WAL flushed via <code>fsync</code> lets the database replay and restore consistency after any crash.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> WAL is the insurance policy that makes in-place page overwrites crash-safe.</p>"
  },
  {
    "id": "ddia_c4_m3",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Medium",
    "question": "Why does our local Postgres 18.4 lab report <code>Heap Fetches: 0</code> on a covering index <em>only after</em> running <code>VACUUM</code>?",
    "options": [
      "Covering indexes stay completely empty until VACUUM sorts their leaf pages.",
      "Postgres forbids Index Only Scans unless the table uses MySQL InnoDB clustering.",
      "Indexes lack MVCC visibility bits; VACUUM updates the visibility map for pages.",
      "VACUUM copies every table column into RAM, bypassing the B-tree entirely."
    ],
    "answerIndex": 2,
    "explanation": "<p>In Postgres, transaction visibility lives on heap pages, not inside indexes. <code>VACUUM</code> marks unchanged pages all-visible in the visibility map so Index-Only Scans know they can skip heap checks.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Fast Index-Only Scans depend on healthy autovacuum keeping the visibility map fresh.</p>"
  },
  {
    "id": "ddia_c4_m4",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Medium",
    "question": "In the Postgres bloat lab below, 75% of 200K rows were deleted and plain <code>VACUUM</code> ran. Why did the table stay <code>38 MB</code> until <code>VACUUM FULL</code>?",
    "options": [
      "Plain VACUUM never touches deleted rows until autovacuum runs ten times.",
      "Postgres stores deleted rows permanently as immutable LSM tombstones on disk.",
      "Deleting 75% of rows doubles B-tree branching factor, locking OS file size.",
      "Plain VACUUM marks gaps reusable internally without shrinking the OS file."
    ],
    "answerIndex": 3,
    "explanation": "<p>Free space left inside the middle of a heap file cannot easily be returned to the OS. Plain <code>VACUUM</code> frees slots for future inserts; <code>VACUUM FULL</code> rewrites the whole file (holding an exclusive lock) to shrink it back to <code>9.5 MB</code>.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Routine <code>VACUUM</code> prevents runaway growth; <code>VACUUM FULL</code> reclaims disk at the cost of an exclusive lock.</p>",
    "svg": "<svg viewBox=\"0 0 560 76\" width=\"560\" height=\"76\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"12\" y=\"14\" width=\"164\" height=\"48\" rx=\"5\" fill=\"#eef3f8\" stroke=\"#003366\"/><text x=\"94\" y=\"34\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"700\" fill=\"#003366\">Before Delete (200K)</text><text x=\"94\" y=\"49\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#003366\">38 MB</text><rect x=\"198\" y=\"14\" width=\"164\" height=\"48\" rx=\"5\" fill=\"#fef6df\" stroke=\"#b45309\"/><text x=\"280\" y=\"34\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"700\" fill=\"#8f5600\">Plain VACUUM (50K)</text><text x=\"280\" y=\"49\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#8f5600\">Still 38 MB</text><rect x=\"384\" y=\"14\" width=\"164\" height=\"48\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/><text x=\"466\" y=\"34\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"700\" fill=\"#1c5b2a\">VACUUM FULL (50K)</text><text x=\"466\" y=\"49\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#1c5b2a\">9.5 MB (-75%)</text></svg>"
  },
  {
    "id": "ddia_c4_m5",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Medium",
    "question": "Why do <em>wide-column</em> databases like Google Bigtable and Apache HBase differ from <em>column-oriented</em> warehouses like Parquet or Snowflake?",
    "options": [
      "Wide-column keeps rows together; columnar separates columns.",
      "Wide-column stores forbid secondary indexes; columnar requires B-tree heaps.",
      "Wide-column stores run only in RAM; columnar stores run only on tape/HDD.",
      "Wide-column and columnar are exact synonyms using identical byte layouts."
    ],
    "answerIndex": 0,
    "explanation": "<p><em>Wide-column</em> describes a flexible data model (many optional columns per row) stored row-by-row inside SSTables/column families. <em>Column-oriented</em> describes physical storage separating each column for analytical scans and compression.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Never confuse 'wide-column' (row layout) with 'columnar' (column layout).</p>"
  },
  {
    "id": "ddia_c4_m6",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Medium",
    "question": "What is the <em>main</em> counterintuitive reason in-memory databases (like VoltDB or SingleStore) outperform disk-based engines on hot working sets?",
    "options": [
      "They skip CPU instruction caches and read RAM straight over the PCIe bus.",
      "They avoid encoding in-memory structures into disk-oriented byte formats.",
      "Disk-based engines cannot cache frequently read pages inside OS memory.",
      "In-memory engines eliminate all network serialization between clients and DB."
    ],
    "answerIndex": 1,
    "explanation": "<p>With enough RAM, disk-based engines already serve hot reads from OS page cache. In-memory DBs win primarily by stripping out disk-format marshaling, page-buffer locks, and on-disk index bookkeeping.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> The in-memory speed edge comes from simpler memory layouts, not just skipping SSD reads.</p>"
  },
  {
    "id": "ddia_c4_m7",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Medium",
    "question": "In a modern decoupled cloud data lakehouse, what role does a <em>table format</em> (Apache Iceberg or Delta Lake) perform on top of Parquet files?",
    "options": [
      "It compiles SQL queries into SIMD machine code inside browser clients.",
      "It converts columnar files back into MySQL InnoDB clustered B-tree pages.",
      "It tracks table files, schemas, ACID, and time travel.",
      "It replaces cloud object storage with a local embedded SQLite instance."
    ],
    "answerIndex": 2,
    "explanation": "<p>Parquet defines bytes inside a single immutable file. Table formats sit one layer higher, tracking table snapshots, inserts/deletes, schema evolution, GC, and concurrent transactions across thousands of files.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Storage format (Parquet) = bytes per file; table format (Iceberg/Delta) = table metadata &amp; ACID.</p>"
  },
  {
    "id": "ddia_c4_m8",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Medium",
    "question": "Why must a columnar database sort <em>entire rows together</em> (by e.g. <code>date_key, product_sk</code>) rather than sorting each column independently?",
    "options": [
      "Independent sorting prevents RLE compression from finding repeated values.",
      "Object stores reject Parquet files whose columns share differing lengths.",
      "Vectorized SIMD operators require every column to hold identical numbers.",
      "It breaks row alignment so entry k drifts across columns."
    ],
    "answerIndex": 3,
    "explanation": "<p>Column stores reconstruct a row by picking position <code>k</code> from every column. Sorting columns independently destroys that mapping. Whole-row sorting keeps alignment intact while unlocking huge RLE compression on the leading sort key.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always sort rows as a tuple across all columns, leading with your hottest range filter.</p>"
  },
  {
    "id": "ddia_c4_m9",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Medium",
    "question": "Why does a standard concatenated B-tree index on <code>(latitude, longitude)</code> perform poorly for rectangular map viewport queries?",
    "options": [
      "It can narrow latitude OR longitude, not prune both dimensions simultaneously.",
      "B-trees cannot index negative floating-point numbers like west longitudes.",
      "PostgreSQL disallows two-column indexes on geographic coordinate columns.",
      "Rectangular map queries require full-text trigram tokenization on floats."
    ],
    "answerIndex": 0,
    "explanation": "<p>A concatenated B-tree sorts by latitude first, so any latitude slice still holds longitudes spanning the whole globe. Spatial indexes like R-trees / PostGIS GiST or Bkd-trees partition 2D space together.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Multi-column B-trees filter left-to-right; simultaneous 2D/3D boxes need spatial indexes.</p>"
  },
  {
    "id": "ddia_c4_m10",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Medium",
    "question": "How does a <em>clustered index</em> (MySQL InnoDB PK) differ from PostgreSQL's <em>heap file</em> layout?",
    "options": [
      "Clustered indexes store rows in random order; heaps keep rows globally sorted.",
      "Clustered indexes put full rows inside index leaves; heaps store rows separately.",
      "Heap files require one global lock on reads; clustered indexes forbid updates.",
      "Heap files forbid secondary indexes; clustered indexes forbid foreign keys."
    ],
    "answerIndex": 1,
    "explanation": "<p>Clustered indexes embed row data right inside the B-tree leaves (zero extra hop for PK reads, though secondary indexes store the PK and do a second lookup). Heap files keep rows separately and indexes point to row slots.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Clustered PKs shine for PK range reads; heaps avoid duplicating wide PKs inside every secondary index.</p>"
  },
  {
    "id": "ddia_c5_m1",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Medium",
    "question": "An older mobile app calls a newer backend API server. Which compatibility pair keeps the call working smoothly?",
    "options": [
      "Backward on request; forward on response.",
      "Forward on request; backward on response.",
      "Forward on both request and response payloads.",
      "Backward on both request and response payloads."
    ],
    "answerIndex": 0,
    "explanation": "<p>The newer server decodes an older client request (backward compatible), while the older client decodes a newer server response (forward compatible).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Check who wrote the bytes vs. who is reading them, never guess blindly.</p>"
  },
  {
    "id": "ddia_c5_m2",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Medium",
    "question": "In the measured lab chart below, why did MessagePack only drop payload size from <code>77 B</code> to <code>62 B</code> while Protobuf dropped to <code>34 B</code>?",
    "options": [
      "MessagePack always wraps every record in a Base64 header.",
      "Protobuf uses gzip automatically while MessagePack cannot.",
      "MessagePack keeps field name strings inside every record.",
      "Protobuf drops repeated array items unless indexed first."
    ],
    "answerIndex": 2,
    "explanation": "<p>Without a schema, binary JSON variants like MessagePack still repeat every field name (<code>clinicianName</code>, <code>alertCode</code>, <code>tags</code>) inside every record.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Binary JSON saves syntax noise; schema-driven binary removes field names.</p>",
    "svg": "<svg viewBox=\"0 0 560 76\" width=\"560\" height=\"76\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"12\" y=\"12\" width=\"124\" height=\"52\" rx=\"4\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"74\" y=\"33\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" fill=\"#a61b1b\">JSON</text><text x=\"74\" y=\"49\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#991b1b\">77 B</text><rect x=\"150\" y=\"12\" width=\"124\" height=\"52\" rx=\"4\" fill=\"#fef6df\" stroke=\"#b45309\"/><text x=\"212\" y=\"33\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" fill=\"#8f5600\">MsgPack</text><text x=\"212\" y=\"49\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#8f5600\">62 B (-19%)</text><rect x=\"288\" y=\"12\" width=\"124\" height=\"52\" rx=\"4\" fill=\"#eef3f8\" stroke=\"#003366\"/><text x=\"350\" y=\"33\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" fill=\"#003366\">Protobuf</text><text x=\"350\" y=\"49\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#003366\">34 B (-56%)</text><rect x=\"426\" y=\"12\" width=\"122\" height=\"52\" rx=\"4\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/><text x=\"487\" y=\"33\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" fill=\"#1c5b2a\">Avro</text><text x=\"487\" y=\"49\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#1c5b2a\">32 B (-58%)</text></svg>"
  },
  {
    "id": "ddia_c5_m3",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Medium",
    "question": "Which Protobuf schema edit breaks <em>both</em> historical data and rolling compatibility silently?",
    "options": [
      "Renaming a field while keeping its existing tag number.",
      "Adding an optional field with a brand-new tag number.",
      "Deleting a field and marking its tag with <code>reserved</code>.",
      "Reusing a deleted field's old tag number."
    ],
    "answerIndex": 3,
    "explanation": "<p>Old bytes still carry the retired tag number. Reusing it causes new code to misread historical data as an unrelated field.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always mark retired Protobuf tags <code>reserved</code> so nobody reuses them later.</p>"
  },
  {
    "id": "ddia_c5_m4",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Medium",
    "question": "In JSON Schema, what does setting <code>additionalProperties: false</code> enforce?",
    "options": [
      "Closed model: only listed fields allowed.",
      "An open content model permitting arbitrary nested extra keys.",
      "Automatic conversion of integer strings into 64-bit numbers.",
      "Mandatory Base64 validation across every string property."
    ],
    "answerIndex": 0,
    "explanation": "<p>By default JSON Schema uses an open model (<code>additionalProperties: true</code>). Setting it to <code>false</code> locks down unexpected fields.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Think twice before setting closed schemas on evolving APIs; unknown additions break old readers.</p>"
  },
  {
    "id": "ddia_c5_m5",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Medium",
    "question": "In Avro, which rule governs adding or removing fields safely in both directions?",
    "options": [
      "Only add or remove fields that carry a numeric tag ID.",
      "Only add or remove fields that declare a default value.",
      "Only rename fields inside a closed union branch first.",
      "Always append fields strictly at the start of the schema."
    ],
    "answerIndex": 1,
    "explanation": "<p>Without a default value, new readers fail on old records missing a newly added field, and old readers fail when a removed field vanishes.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> In Avro, default values are your backward + forward compatibility safety net.</p>"
  },
  {
    "id": "ddia_c5_m6",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Medium",
    "question": "Why does Apache Avro place <code>\"null\"</code> first in a union like <code>[\"null\", \"long\"]</code> when defaulting to null?",
    "options": [
      "Avro lacks a separate integer datatype outside union arrays.",
      "Union defaults always override all non-null writer values.",
      "Defaults must match the first union branch.",
      "Null must be serialized as a 1-byte string prefix in UTF-8."
    ],
    "answerIndex": 2,
    "explanation": "<p>Avro is strictly non-nullable by default; to allow <code>default: null</code>, the first union branch must be <code>\"null\"</code>.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Avro forces explicit nullability, preventing surprise null-pointer bugs.</p>"
  },
  {
    "id": "ddia_c5_m7",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Medium",
    "question": "When storing millions of individual Avro events in Apache Kafka, where is the writer's schema typically kept?",
    "options": [
      "Repeated as raw JSON text inside every Kafka event payload.",
      "Hardcoded inside each consumer's local /etc/hosts file.",
      "Appended only to the final offset at the end of each partition.",
      "Stored in a Schema Registry referenced by a tiny version ID."
    ],
    "answerIndex": 3,
    "explanation": "<p>Prefixing each record with a small schema ID keeps payloads tiny while letting consumers fetch the exact writer schema from the registry.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Batch files put the schema in the header; streams/DBs use a Schema Registry ID.</p>"
  },
  {
    "id": "ddia_c5_m8",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Medium",
    "question": "Why does the chapter say <em>'data outlives code'</em> for databases?",
    "options": [
      "Old records stay in old encodings years after code deploys.",
      "Databases never allow running schema migrations in production.",
      "Application code executes slower than B-tree page lookups.",
      "Services cannot read rows written before the last restart."
    ],
    "answerIndex": 0,
    "explanation": "<p>Rolling deploys swap app code in minutes, yet rows written five years ago still sit on disk in their original encoding until rewritten.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Assume every database holds a museum of past schema versions.</p>"
  },
  {
    "id": "ddia_c5_m9",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Medium",
    "question": "In our local encoding lab, why did gzipping a single <code>77 B</code> JSON record produce <strong>95 bytes</strong>?",
    "options": [
      "Gzip converts UTF-8 characters into Base64 automatically.",
      "Framing headers and checksums outweigh tiny-payload savings.",
      "Node zlib disables compression on strings under 100 KB.",
      "JSON keys cannot be compressed without an Avro schema ID."
    ],
    "answerIndex": 1,
    "explanation": "<p>Gzip shines on batches or large documents. On one tiny 77-byte record, fixed header/trailer bytes make the output bigger.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Measure compression at real batch sizes, never on single tiny payloads.</p>"
  },
  {
    "id": "ddia_c5_m10",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Medium",
    "question": "How does contract-first <code>gRPC</code> differ from typical code-first <code>FastAPI</code> or Spring OpenAPI setups?",
    "options": [
      "gRPC uses YAML exclusively while FastAPI uses binary tags.",
      "gRPC forbids generating typed client SDKs across languages.",
      "gRPC starts from a .proto IDL and generates code stubs.",
      "FastAPI cannot expose JSON schemas for HTTP REST routes."
    ],
    "answerIndex": 2,
    "explanation": "<p>gRPC defines services and messages in <code>.proto</code> first and generates server/client stubs; FastAPI writes Python code first and derives OpenAPI.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Both work great when CI checks schema diffs for breaking changes.</p>"
  },
  {
    "id": "ddia_c6_m1",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Medium",
    "question": "Why does <em>physical WAL shipping</em> make zero-downtime major-version database upgrades difficult?",
    "options": [
      "WAL logs SQL text that newer parsers always reject.",
      "WAL refuses to stream over encrypted TLS connections.",
      "WAL ties replication to exact storage-block bytes.",
      "WAL requires shutting down every follower overnight."
    ],
    "answerIndex": 2,
    "explanation": "<p>Physical WAL describes byte-level edits inside disk pages, coupling leader and followers to the exact same internal binary storage format.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Use logical row-based replication for rolling major-version upgrades.</p>"
  },
  {
    "id": "ddia_c6_m2",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Medium",
    "question": "Why does raw <em>statement-based</em> replication break on <code>UPDATE alerts SET ts = NOW()</code>?",
    "options": [
      "Followers refuse to parse any uppercase SQL words.",
      "Statement logs drop all WHERE clauses on transmit.",
      "Primary keys cannot be updated by SQL statements.",
      "Each replica calls NOW() at a slightly different time."
    ],
    "answerIndex": 3,
    "explanation": "<p>Nondeterministic functions like <code>NOW()</code> and <code>RAND()</code> evaluate to different results on each replica unless replaced with fixed values at log time.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Prefer row-based logical logs when nondeterminism or triggers exist.</p>"
  },
  {
    "id": "ddia_c6_m3",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Medium",
    "question": "How do you normally prevent <em>monotonic-read</em> anomalies (seeing time go backward) across async followers?",
    "options": [
      "Pin each user ID to always read the same replica.",
      "Route every read to a random follower per click.",
      "Flush all follower caches once every five seconds.",
      "Disable async replication on read-heavy tables."
    ],
    "answerIndex": 0,
    "explanation": "<p>If a user consistently queries one replica (chosen by hashing their user ID), subsequent reads cannot jump backward onto an even more lagging node.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> If that replica fails, reroute cleanly to a healthy node.</p>"
  },
  {
    "id": "ddia_c6_m4",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Medium",
    "question": "What happens in a <em>consistent-prefix</em> violation across independently lagging shards?",
    "options": [
      "Every single replica loses its latest WAL segment.",
      "An observer reads an answer before its question.",
      "Two clients overwrite the same row silently.",
      "A follower deletes old snapshots prematurely."
    ],
    "answerIndex": 1,
    "explanation": "<p>When causally ordered writes land on different shards with different replication delays, readers can observe the reply before the prompt that caused it.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Co-locate causally related writes on one shard or track causal dependencies.</p>"
  },
  {
    "id": "ddia_c6_m5",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Medium",
    "question": "How do circular and star multi-leader topologies prevent infinite replication loops?",
    "options": [
      "They drop every write older than ten milliseconds.",
      "They permit only INSERT queries and ban UPDATEs.",
      "Each write carries node IDs it already visited.",
      "They force clients to send each write twice daily."
    ],
    "answerIndex": 2,
    "explanation": "<p>Tagging every change with the unique identifiers of traversed nodes lets any node discard messages that already passed through it.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Star and circular rings still risk halting if a single hub node fails.</p>"
  },
  {
    "id": "ddia_c6_m6",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Medium",
    "question": "Why is <em>local-first</em> software a stronger guarantee than ordinary <em>offline-first</em> software?",
    "options": [
      "Local-first skips storing any data on user devices.",
      "Offline-first forbids syncing edits across laptops.",
      "Local-first uses synchronous all-region quorum locks.",
      "Local-first uses open sync so vendor loss won't lock data."
    ],
    "answerIndex": 3,
    "explanation": "<p>Both work offline with local replicas, but local-first relies on open protocols (like Git) so users keep working even if the original vendor shuts down.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Sync engines give 16 ms UI responsiveness with zero per-click RPC errors.</p>"
  },
  {
    "id": "ddia_c6_m7",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Medium",
    "question": "In leaderless systems, why is background <em>anti-entropy</em> needed in addition to <em>read repair</em>?",
    "options": [
      "Cold keys rarely get read, so read repair skips them.",
      "Read repair only fixes DELETE statements, not INSERTs.",
      "Anti-entropy enforces strict total-order write locking.",
      "Read repair runs exclusively during node upgrades."
    ],
    "answerIndex": 0,
    "explanation": "<p>Read repair catches staleness only when clients actively query a key. Background anti-entropy compares replicas to heal untouched, rarely read data.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Pair read repair (hot keys) with hinted handoff and anti-entropy (cold keys).</p>"
  },
  {
    "id": "ddia_c6_m8",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Medium",
    "question": "What is the subtle trap of merging two concurrent shopping carts using naive <em>set union</em>?",
    "options": [
      "Prices double automatically on every single read.",
      "Items deleted in one sibling come back to life.",
      "New items added offline disappear permanently.",
      "Cart IDs switch from UUIDs back to integers."
    ],
    "answerIndex": 1,
    "explanation": "<p>Because the older sibling still holds the deleted item, naive set union resurrects it. Proper CRDTs track explicit deletion markers (tombstones).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always represent removals explicitly when merging concurrent collections.</p>"
  },
  {
    "id": "ddia_c6_m9",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Medium",
    "question": "How does a <em>CRDT</em> merge concurrent text edits differently from <em>Operational Transformation</em> (OT)?",
    "options": [
      "CRDTs lock the whole document until one user logs off.",
      "OT discards the slower typist's characters automatically.",
      "CRDTs use immutable IDs; OT shifts character indexes.",
      "OT requires manual Git-style conflict resolution popups."
    ],
    "answerIndex": 2,
    "explanation": "<p>OT transforms insertion index positions relative to concurrent edits; CRDTs attach unique immutable IDs to characters so replicas converge without transforming indexes.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Google Docs popularized OT; Automerge, Yjs, and Riak favor CRDTs.</p>"
  },
  {
    "id": "ddia_c6_m10",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Medium",
    "question": "What does <em>request hedging</em> do in a leaderless read path experiencing a slow, degraded node?",
    "options": [
      "Blocks the client until the slowest node responds.",
      "Triggers an immediate manual failover election.",
      "Drops the read request and returns an HTTP 503.",
      "Reads replicas in parallel and uses fastest replies."
    ],
    "answerIndex": 3,
    "explanation": "<p>Because reads query multiple replicas concurrently and accept the first valid responses, one gray-failed slow node barely dents tail latency.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Leaderless systems blur normal vs. failure paths to smooth out gray failures.</p>"
  },
  {
    "id": "ddia_c7_m1",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Medium",
    "question": "A Java microservice routes keys using <code>Math.abs(key.hashCode()) % numShards</code>. Why is this a production bug waiting to happen?",
    "options": [
      "Java's hashCode() only accepts numeric primary keys.",
      "Object.hashCode() varies across JVMs and runs.",
      "Modulo arithmetic fails for prime shard counts.",
      "Math.abs() turns strings into sorted key ranges."
    ],
    "answerIndex": 1,
    "explanation": "<p>Built-in language hashes such as Java's <code>Object.hashCode()</code> and Ruby's <code>Object#hash</code> are designed for in-memory hash tables and are not guaranteed to return identical values across different processes or versions, causing nodes to disagree on shard ownership.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always use a deterministic, cross-process hash function (such as Murmur3, xxHash, or MD5) for sharding.</p>"
  },
  {
    "id": "ddia_c7_m2",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Medium",
    "question": "In our Chapter 7 lab (10,000 keys), scaling from 10 nodes to 11 nodes moved <strong>91.0%</strong> of keys with <code>hash(k) % N</code> versus <strong>8.9%</strong> with 1,000 fixed shards. Why?",
    "options": [
      "Fixed shards ignore the hash function completely.",
      "Modulo 11 only works on 16-bit cryptographic hashes.",
      "Fixed shards only move whole shards to the new node.",
      "Adding a node doubles the replication factor on mod N."
    ],
    "answerIndex": 2,
    "explanation": "<p>Under <code>hash(k) % N</code>, changing the divisor remaps nearly every key. With fixed shards (<code>hash(k) % 1000</code>), key-to-shard assignment never changes; only ~90 whole shards move from existing nodes to node 11.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Decouple logical shards from physical nodes so scaling transfers whole shards instead of rehashing the entire dataset.</p>"
  },
  {
    "id": "ddia_c7_m3",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Medium",
    "question": "An IoT platform shards measurements by <code>timestamp</code> using key-range sharding across 10 nodes. What happens during live ingestion?",
    "options": [
      "All live writes hit the single shard for 'now', idling 9 nodes.",
      "Writes spread evenly because timestamps increase smoothly.",
      "Reads fail unless every query hashes the sensor ID first.",
      "The database automatically switches to global secondary indexes."
    ],
    "answerIndex": 0,
    "explanation": "<p>Consecutive timestamps fall into the same contiguous key range (the newest shard). All 10,000 writes in our lab piled onto shard 9 while shards 0 to 8 received zero writes.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Never use a monotonically increasing timestamp as the leading key in key-range sharding without a high-cardinality prefix.</p>"
  },
  {
    "id": "ddia_c7_m4",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Medium",
    "question": "To fix the timestamp hot shard, you change the key to <code>(sensor_id, timestamp)</code>. What new cost do you accept?",
    "options": [
      "You can no longer read a single sensor's time range.",
      "Writes for the same sensor scatter across all shards.",
      "Cross-sensor queries need one range scan each.",
      "Sensors can no longer share the same B-tree file format."
    ],
    "answerIndex": 2,
    "explanation": "<p>Prefixing with <code>sensor_id</code> spreads active writers across shards and keeps single-sensor time scans fast, but fetching all sensors for one hour requires issuing separate range queries per sensor.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Compound keys trade cross-entity range scans for write scalability and single-entity range locality.</p>"
  },
  {
    "id": "ddia_c7_m5",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Medium",
    "question": "How does a <em>cell-based architecture</em> improve on plain storage-level multitenant sharding?",
    "options": [
      "It shares one global application tier across all customers.",
      "It eliminates the need for backups inside each region.",
      "It removes tenant IDs from HTTP authentication tokens.",
      "It bundles app services and DB shards per tenant group."
    ],
    "answerIndex": 3,
    "explanation": "<p>A cell groups both application services and storage for a subset of tenants into an independent unit, containing both traffic spikes and application faults inside that single cell.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Cell-based architectures turn platform-wide outages into small, predictable blast-radius events.</p>"
  },
  {
    "id": "ddia_c7_m6",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Medium",
    "question": "What is the main operational disadvantage of choosing a <em>fixed</em> number of shards (e.g., 1,000) when your dataset grows 100x larger than expected?",
    "options": [
      "Hard cap of 1,000 nodes without resharding.",
      "Range scans stop working on compound sort keys.",
      "The hash function automatically stops being deterministic.",
      "Client routing tiers lose access to DNS records."
    ],
    "answerIndex": 0,
    "explanation": "<p>With a fixed shard count, each shard grows proportionally to total data size and you can never have more nodes than shards. Resizing the shard count requires a costly full resharding rewrite.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Fixed shards shine when dataset size is bounded; use hash-range splitting when total growth spans orders of magnitude.</p>"
  },
  {
    "id": "ddia_c7_m7",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Medium",
    "question": "Why do Cassandra (default 16) and ScyllaDB (default 256) assign multiple random hash ranges (<em>vnodes</em>) to each physical node?",
    "options": [
      "To force clients to send every write to all 256 ranges.",
      "To average out uneven gaps from random ring boundaries.",
      "To enable synchronous global secondary indexes.",
      "To avoid running any hash function on partition keys."
    ],
    "answerIndex": 1,
    "explanation": "<p>Randomly chosen range boundaries create unequal chunks. Giving each machine many smaller ranges averages out those imbalances (in our 4-node lab, skew fell from 4,009.5x at 1 vnode to 1.67x at 256 vnodes).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Virtual nodes use the law of large numbers to keep consistent-hash rings balanced without manual boundary tuning.</p>"
  },
  {
    "id": "ddia_c7_m8",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Medium",
    "question": "Which routing pattern minimizes network hops for OLTP point lookups by eliminating any forwarding or proxy layer?",
    "options": [
      "Round-robin load balancer forwarding to random nodes.",
      "A centralized mongos-style routing proxy tier.",
      "A shard-aware client talking to the owner.",
      "Broadcasting every primary-key lookup to all nodes."
    ],
    "answerIndex": 2,
    "explanation": "<p>A shard-aware (smart) client subscribes to shard-assignment updates (via ZooKeeper, etcd, or Raft) and opens connections directly to the owning node with zero extra intermediary hops.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Smart clients give lowest latency when you can ship a rich driver; routing tiers simplify polyglot client ecosystems.</p>"
  },
  {
    "id": "ddia_c7_m9",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Medium",
    "question": "In BigQuery, Snowflake, and Delta Lake, what is the role of <em>cluster columns / cluster keys</em> compared to the partition key?",
    "options": [
      "They encrypt rows before writing to cloud object storage.",
      "They assign records to physical availability zones.",
      "They replace primary keys for OLTP foreign-key joins.",
      "They sort rows inside each partition for faster scans."
    ],
    "answerIndex": 3,
    "explanation": "<p>The partition key determines which partition owns a record, while cluster keys sort records <em>within</em> that partition, improving range filtering and columnar compression.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Partition for coarse pruning and cluster for fine-grained sorted scans and tighter compression.</p>"
  },
  {
    "id": "ddia_c7_m10",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Medium",
    "question": "Look at the diagram below showing a shard split during peak write load. Why does splitting a key-range shard sometimes cause an outage?<div class='svg-wrap'><svg viewBox='0 0 640 94' width='640' height='94' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Hot shard at 95 percent CPU triggering a disk-heavy split into two smaller shards'><rect x='20' y='18' width='180' height='58' rx='6' fill='#fef2f2' stroke='#a61b1b' stroke-width='1.3'/><text x='110' y='41' text-anchor='middle' font-size='8' font-weight='700' fill='#a61b1b'>Hot Shard (95% CPU/IO)</text><text x='110' y='56' text-anchor='middle' font-size='6.8' fill='#a61b1b'>10 GB threshold hit!</text><line x1='200' y1='47' x2='274' y2='47' stroke='#b45309' stroke-width='1.6'/><text x='237' y='39' text-anchor='middle' font-size='6.5' font-weight='700' fill='#8f5600'>Rewrite all</text><text x='237' y='60' text-anchor='middle' font-size='6.5' fill='#8f5600'>files now!</text><rect x='278' y='12' width='164' height='32' rx='5' fill='#fef6df' stroke='#b45309' stroke-width='1.1'/><text x='360' y='31' text-anchor='middle' font-size='7' fill='#8f5600'>New Shard A (copying)</text><rect x='278' y='50' width='164' height='32' rx='5' fill='#fef6df' stroke='#b45309' stroke-width='1.1'/><text x='360' y='69' text-anchor='middle' font-size='7' fill='#8f5600'>New Shard B (copying)</text><rect x='462' y='24' width='158' height='46' rx='6' fill='#fef2f2' stroke='#a61b1b' stroke-width='1.2'/><text x='541' y='44' text-anchor='middle' font-size='7.2' font-weight='700' fill='#a61b1b'>Combined Load &gt; 100%</text><text x='541' y='58' text-anchor='middle' font-size='6.4' fill='#a61b1b'>Requests stall or timeout</text></svg></div>",
    "options": [
      "Splitting drops all secondary indexes until a restart.",
      "Splitting adds I/O on the already busy shard.",
      "Merging shards deletes incoming writes silently.",
      "HBase blocks writes globally across unrelated shards."
    ],
    "answerIndex": 1,
    "explanation": "<p>Splitting a shard behaves like log-structured compaction: it rewrites the shard's data into new files. Because hot shards are usually the ones hitting size or write thresholds, split I/O stacks right on top of peak traffic.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Pre-split ranges when you know traffic patterns ahead of time so peak load never triggers surprise split storms.</p>"
  },
  {
    "id": "ddia_c8_m1",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Medium",
    "question": "Why does <em>Read Committed</em> usually avoid read locks for preventing dirty reads?",
    "options": [
      "Read locks disable write-ahead logging.",
      "Long writes would stall all readers.",
      "Readers never run inside transactions.",
      "Row locks only work on SSD storage."
    ],
    "answerIndex": 1,
    "explanation": "<p>If readers had to acquire locks, a single long-running write transaction would force read-only queries to wait, hurting latency and operability.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Storing old committed + new uncommitted values keeps readers fast.</p>"
  },
  {
    "id": "ddia_c8_m2",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Medium",
    "question": "Why is <code>REPEATABLE READ</code> misleading across PostgreSQL, MySQL, and IBM Db2?",
    "options": [
      "MySQL uses it for read uncommitted.",
      "Postgres maps it to 2PL locking.",
      "Same name, varied guarantees.",
      "Db2 forbids it on indexed tables."
    ],
    "answerIndex": 2,
    "explanation": "<p>The SQL standard predates snapshot isolation: Postgres gives SI, MySQL/InnoDB gives weaker MVCC without lost-update detection, and Db2 gives serializability.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always check your specific database engine's isolation guarantees.</p>"
  },
  {
    "id": "ddia_c8_m3",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Medium",
    "question": "Which real-world task breaks most severely under <em>Read Skew</em> in Read Committed?",
    "options": [
      "Single-row primary-key point lookups.",
      "Atomic single-key counter increments.",
      "Consistent backups & analytics.",
      "Appending immutable log lines daily."
    ],
    "answerIndex": 2,
    "explanation": "<p>Long backups and analytical scans observe rows from different moments in time, baking disappearing money or broken totals into reports/backups.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always take backups and integrity checks on a consistent snapshot.</p>"
  },
  {
    "id": "ddia_c8_m4",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Medium",
    "question": "How do CouchDB, Datomic, and LMDB implement snapshots differently from Postgres MVCC?",
    "options": [
      "Immutable copy-on-write B-tree roots.",
      "Global exclusive table locks on read.",
      "Appending txid tags to CSV log files.",
      "Dropping all indexes during queries."
    ],
    "answerIndex": 0,
    "explanation": "<p>Copy-on-write B-trees create new parent pages up to a new root per write transaction; each root is already a frozen snapshot needing no <code>txid</code> filtering.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Immutable trees still require background compaction and garbage collection.</p>"
  },
  {
    "id": "ddia_c8_m5",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Medium",
    "question": "Which database setting does <em>not</em> automatically detect lost updates?",
    "options": [
      "PostgreSQL REPEATABLE READ.",
      "Oracle SERIALIZABLE mode.",
      "SQL Server SNAPSHOT mode.",
      "MySQL REPEATABLE READ."
    ],
    "answerIndex": 3,
    "explanation": "<p>Postgres RR, Oracle serializable, and SQL Server snapshot detect lost updates automatically, whereas MySQL/InnoDB RR does not.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> On MySQL RR, use atomic updates or <code>SELECT ... FOR UPDATE</code> for RMW cycles.</p>"
  },
  {
    "id": "ddia_c8_m6",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Medium",
    "question": "Why must single-threaded serial execution replace interactive transactions with stored procedures?",
    "options": [
      "SQL cannot express loops or math.",
      "Network waits would stall the loop.",
      "ORMs forbid BEGIN/COMMIT calls.",
      "RAM cannot cache prepared queries."
    ],
    "answerIndex": 1,
    "explanation": "<p>If one thread processed interactive multi-round-trip queries, it would sit idle waiting on the client network, collapsing throughput.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Shipping the whole transaction as a stored procedure keeps the core busy.</p>"
  },
  {
    "id": "ddia_c8_m7",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Medium",
    "question": "Which scenario produces a <em>Write Skew</em> anomaly rather than a lost update?",
    "options": [
      "Two clients increment one counter row.",
      "Two clients overwrite one wiki page.",
      "Two doctors go off-call on own rows.",
      "One client reads an uncommitted row."
    ],
    "answerIndex": 2,
    "explanation": "<p>Write skew occurs when concurrent transactions read the same precondition and modify <em>different</em> rows, jointly breaking an invariant.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Snapshot isolation catches same-row lost updates (in some DBs), not write skew.</p>"
  },
  {
    "id": "ddia_c8_m8",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Medium",
    "question": "Why does <em>2PC</em> require a participant to write transaction data to disk before replying <code>YES</code>?",
    "options": [
      "It surrenders the right to abort.",
      "Disk writes bypass the coordinator.",
      "Network cards drop RAM variables.",
      "Prepared rows skip WAL checksums."
    ],
    "answerIndex": 0,
    "explanation": "<p>Voting YES promises the coordinator you can commit later even after a power loss or out-of-disk error.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> 2PC has two points of no return: the YES vote and the coordinator log decision.</p>"
  },
  {
    "id": "ddia_c8_m9",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Medium",
    "question": "What happens in <em>2PL</em> during the <em>shrinking phase</em>?",
    "options": [
      "New shared locks may be acquired.",
      "Row versions move to object storage.",
      "Schema constraints are turned off.",
      "All held locks are released at end."
    ],
    "answerIndex": 3,
    "explanation": "<p>In Strong Strict 2PL, transactions acquire locks during execution (growing) and release them all together at commit or abort (shrinking).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> The growing and shrinking phases never overlap.</p>"
  },
  {
    "id": "ddia_c8_m10",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Medium",
    "question": "Why isn't <code>fsync</code> on a single node enough for absolute durability?",
    "options": [
      "SSDs have firmware/wear/power bugs.",
      "fsync deletes older WAL segments.",
      "fsync disables database checksums.",
      "Linux ignores fsync on NVMe drives."
    ],
    "answerIndex": 0,
    "explanation": "<p>Power faults, SSD firmware bugs, silent corruption, and even historical OS/DB bugs (like Postgres's fsync bug) mean you need disk + replication + backups.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Treat durability as layered risk reduction, never an absolute promise.</p>"
  },
  {
    "id": "ddia_c9_m1",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Medium",
    "question": "Why is VoIP typically built over UDP rather than TCP?",
    "options": [
      "UDP provides stronger built-in packet checksums and ordering",
      "Late retransmitted audio is useless and stalls live playback",
      "UDP reserves dedicated bandwidth slots across public routers",
      "TCP cannot send packets smaller than one kilobyte per frame"
    ],
    "answerIndex": 1,
    "explanation": "In live voice calls, waiting for TCP retransmission delays subsequent audio past its playback deadline. UDP skips retransmission and lets humans ask to repeat. <strong>Architect's Takeaway:</strong> Pick UDP when freshness beats completeness."
  },
  {
    "id": "ddia_c9_m2",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Medium",
    "question": "Why is setting a very short failure-detection timeout risky during a traffic spike?",
    "options": [
      "It disables kernel TCP checksums across all active sockets",
      "It forces every server to drop its monotonic clock precision",
      "Overloaded nodes get evicted, shifting load to survivors",
      "It converts crash-recovery nodes into Byzantine fault nodes"
    ],
    "answerIndex": 2,
    "explanation": "Prematurely declaring a slow-but-alive node dead dumps its work onto remaining nodes, pushing them past saturation too. <strong>Architect's Takeaway:</strong> Pair realistic, jitter-aware timeouts (like Phi Accrual) with load shedding."
  },
  {
    "id": "ddia_c9_m3",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Medium",
    "question": "A service stores System.nanoTime() values in Kafka and compares them on downstream consumers. What breaks?",
    "options": [
      "Monotonic values only apply on the originating host",
      "Kafka strips nanosecond precision during broker compression",
      "Consumers reject monotonic timestamps during leap seconds",
      "nanoTime() jumps backward whenever NTP resets UTC wall time"
    ],
    "answerIndex": 0,
    "explanation": "Each host's monotonic epoch is arbitrary (often boot time), so subtracting values from two machines yields nonsense. <strong>Architect's Takeaway:</strong> Compute durations locally on one host before emitting metrics over the wire."
  },
  {
    "id": "ddia_c9_m4",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Medium",
    "question": "With Google's 200 ppm quartz drift assumption, roughly how far can an unsynced clock drift in 24 hours?",
    "options": [
      "About 6 milliseconds across the entire 24-hour window",
      "About 17 seconds across the entire 24-hour window",
      "About 3 hours across the entire 24-hour window",
      "About 0.2 microseconds across the entire 24-hour window"
    ],
    "answerIndex": 1,
    "explanation": "200 parts per million times 86,400 seconds/day equals ~17.3 seconds (or 6 ms every 30 seconds). <strong>Architect's Takeaway:</strong> Monitor NTP daemon health and inter-node clock offsets continuously."
  },
  {
    "id": "ddia_c9_m5",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Medium",
    "question": "Look at the multi-leader LWW timeline. Why is x = 2 silently lost even though it happened causally after x = 1?",
    "options": [
      "Node 2 skipped TCP checksum verification on the second write",
      "Client B issued a read-only snapshot transaction without locks",
      "Node 3 ran 3 ms behind, giving x = 2 a smaller wall timestamp",
      "LWW always retains the earliest received write for every key"
    ],
    "answerIndex": 2,
    "svg": "<svg viewBox=\"0 0 600 135\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"LWW timeline with clock skew dropping causally later write\">\n  <rect x=\"0\" y=\"0\" width=\"600\" height=\"135\" rx=\"6\" fill=\"#faf8f4\" stroke=\"#e2ddd2\"/>\n  <rect x=\"20\" y=\"20\" width=\"165\" height=\"44\" rx=\"5\" fill=\"#eef3f8\" stroke=\"#003366\"/>\n  <text x=\"102\" y=\"38\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" font-weight=\"700\" fill=\"#003366\">1. Node 1: x = 1</text>\n  <text x=\"102\" y=\"54\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#5d584f\">ts = 42.004 s</text>\n  <line x1=\"185\" y1=\"42\" x2=\"215\" y2=\"42\" stroke=\"#003366\" stroke-width=\"1.8\"/>\n  <text x=\"200\" y=\"34\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"8.5\" fill=\"#003366\">&#8594;</text>\n  <rect x=\"218\" y=\"20\" width=\"175\" height=\"44\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/>\n  <text x=\"305\" y=\"38\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" font-weight=\"700\" fill=\"#1c5b2a\">2. Node 3: x = 2</text>\n  <text x=\"305\" y=\"54\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#5d584f\">ts = 42.003 s (skew)</text>\n  <line x1=\"393\" y1=\"42\" x2=\"423\" y2=\"42\" stroke=\"#a61b1b\" stroke-width=\"1.8\"/>\n  <rect x=\"426\" y=\"20\" width=\"154\" height=\"44\" rx=\"5\" fill=\"#fef2f2\" stroke=\"#a61b1b\"/>\n  <text x=\"503\" y=\"38\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"9.5\" font-weight=\"700\" fill=\"#a61b1b\">Node 2 (LWW)</text>\n  <text x=\"503\" y=\"54\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#a61b1b\">max(42.004,42.003)</text>\n  <text x=\"300\" y=\"102\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#a61b1b\">Result: Node 2 stores x = 1 and discards causally newer x = 2</text>\n</svg>",
    "explanation": "When Node 3's wall clock lags Node 1's by even a millisecond, the causally newer increment gets a smaller timestamp (42.003 &lt; 42.004), so LWW drops it. <strong>Architect's Takeaway:</strong> Wall-clock LWW cannot distinguish causality from skew."
  },
  {
    "id": "ddia_c9_m6",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Medium",
    "question": "How does replacing System.currentTimeMillis() with System.nanoTime() affect a leader's lease-check loop?",
    "options": [
      "It eliminates split brain completely across all cluster nodes",
      "It prevents JVM stop-the-world GC pauses during lease checks",
      "It lets two servers compare lease expiration numbers directly",
      "It fixes NTP jumps, yet pauses still break safety"
    ],
    "answerIndex": 3,
    "explanation": "A monotonic clock stops NTP jump bugs, but a 15-second GC or VM pause between <code>isValid()</code> and <code>process()</code> still lets an expired leader write. <strong>Architect's Takeaway:</strong> Always back leases with server-side fencing tokens."
  },
  {
    "id": "ddia_c9_m7",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Medium",
    "question": "Why does a 'limping node' (gray failure) hurt more than a node that cleanly crashes?",
    "options": [
      "It passes pings while stalling work and slowing callers",
      "It automatically triggers Byzantine consensus across all shards",
      "It permanently deletes ZooKeeper metadata during every reboot",
      "It forces every TCP connection to downgrade immediately to UDP"
    ],
    "answerIndex": 0,
    "explanation": "A fail-slow host (e.g., degraded NIC, worn SSD, GC thrash) keeps staying in rotation while inflating tail latency across requests. <strong>Architect's Takeaway:</strong> Monitor latency/error SLIs per node, not just binary liveness pings."
  },
  {
    "id": "ddia_c9_m8",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Medium",
    "question": "Which combination describes the standard practical system model for real-world server software?",
    "options": [
      "Synchronous timing paired with crash-stop node failures",
      "Partially synchronous with crash-recovery faults",
      "Asynchronous timing paired with full Byzantine node failures",
      "Synchronous timing paired with zero disk or packet corruption"
    ],
    "answerIndex": 1,
    "explanation": "Real clusters behave normally most of the time, suffer occasional unbounded delays/pauses, and restart after crashes using durable storage. <strong>Architect's Takeaway:</strong> Design for partial synchrony and crash-recovery, not idealized bounds."
  },
  {
    "id": "ddia_c9_m9",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Medium",
    "question": "What is the primary limitation of model checking an algorithm in TLA+ or FizzBee?",
    "options": [
      "It cannot detect protocol bugs caused by message reordering",
      "It requires running live Jepsen chaos scripts in production",
      "It checks a bounded spec that can drift from the real code",
      "It works only for single-threaded embedded C applications"
    ],
    "answerIndex": 2,
    "explanation": "Model checkers explore a finite abstraction of the protocol, not your production binary, so specs can omit details or drift from code. <strong>Architect's Takeaway:</strong> Pair formal specs with fault injection or deterministic simulation on real code."
  },
  {
    "id": "ddia_c9_m10",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Medium",
    "question": "What is 'NTP smearing' designed to prevent?",
    "options": [
      "Quartz crystals drifting faster inside warm datacenter racks",
      "Mobile users manually changing their phone clock backward",
      "Rogue NTP servers broadcasting time skewed by several hours",
      "Sudden 1-second jumps or repeats on leap seconds"
    ],
    "answerIndex": 3,
    "explanation": "Smearing spreads a leap-second adjustment gently across a day so clocks never step backward or emit <code>23:59:60</code>. <strong>Architect's Takeaway:</strong> Leap seconds retire in 2035, but smearing still protects legacy setups until then."
  },
  {
    "id": "ddia_c10_m1",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Medium",
    "question": "Why does linearizability by itself NOT prevent write skew in a hospital on-call scheduling app?",
    "options": [
      "Linearizability covers single objects, not multi-row txns",
      "Linearizability allows lagging followers to return old reads",
      "Linearizability requires multi-leader async replication always",
      "Linearizability disables unique constraints on primary keys"
    ],
    "answerIndex": 0,
    "explanation": "Write skew reads two rows and updates one; you need multi-object serializable isolation to prevent it. <strong>Architect's Takeaway:</strong> Linearizability is single-object recency; serializability is multi-object isolation."
  },
  {
    "id": "ddia_c10_m2",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Medium",
    "question": "A web server saves an uploaded video to storage and immediately posts a transcode job to a message queue. Why can the transcoder fail?",
    "options": [
      "Message queues strip checksums from large binary payloads",
      "The queue may outpace async replication in file storage",
      "TCP closes the storage socket before flushing the queue",
      "Transcoders require Byzantine consensus on every frame"
    ],
    "answerIndex": 1,
    "explanation": "Two communication channels (storage + queue) race each other; non-linearizable storage lets the fast queue trigger a stale/missing read. <strong>Architect's Takeaway:</strong> Guard cross-channel dependencies with linearizability or version tokens."
  },
  {
    "id": "ddia_c10_m3",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Medium",
    "question": "Look at the Dynamo quorum diagram (n=3, w=3, r=2). Why does Client B read stale 0 after Client A already returned 1?",
    "options": [
      "Quorum condition w+r > n fails when n equals three",
      "Client A bypassed read repair and updated only R3",
      "A returned 1 without repairing R2, so B hit {R2, R3}",
      "Dynamo automatically prefers older values during writes"
    ],
    "answerIndex": 2,
    "svg": "<svg viewBox=\"0 0 600 125\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Dynamo quorum n=3 w=3 r=2 race where B reads stale 0\">\n  <rect x=\"0\" y=\"0\" width=\"600\" height=\"125\" rx=\"6\" fill=\"#faf8f4\" stroke=\"#e2ddd2\"/>\n  <rect x=\"20\" y=\"16\" width=\"180\" height=\"24\" rx=\"3\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/>\n  <text x=\"110\" y=\"32\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" fill=\"#1c5b2a\">R1: x = 1 (updated)</text>\n  <rect x=\"20\" y=\"48\" width=\"180\" height=\"24\" rx=\"3\" fill=\"#fef6df\" stroke=\"#b45309\"/>\n  <text x=\"110\" y=\"64\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" fill=\"#b45309\">R2: x = 0 (stale)</text>\n  <rect x=\"20\" y=\"80\" width=\"180\" height=\"24\" rx=\"3\" fill=\"#fef6df\" stroke=\"#b45309\"/>\n  <text x=\"110\" y=\"96\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" fill=\"#b45309\">R3: x = 0 (stale)</text>\n  <rect x=\"240\" y=\"16\" width=\"335\" height=\"40\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/>\n  <text x=\"407\" y=\"40\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" fill=\"#1c5b2a\">1. Client A reads {R1, R2} &#8658; returns 1</text>\n  <rect x=\"240\" y=\"66\" width=\"335\" height=\"40\" rx=\"5\" fill=\"#fef2f2\" stroke=\"#a61b1b\"/>\n  <text x=\"407\" y=\"90\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" fill=\"#a61b1b\">2. Client B (after A) reads {R2, R3} &#8658; 0</text>\n</svg>",
    "explanation": "Without synchronous read repair before returning to A, overlapping quorums can still serve a stale value to a subsequent reader. <strong>Architect's Takeaway:</strong> Even with sync repair, LWW wall clocks break linearizability."
  },
  {
    "id": "ddia_c10_m4",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Medium",
    "question": "Why does modern multi-core CPU RAM sacrifice linearizability by default?",
    "options": [
      "Single-machine motherboards suffer frequent netsplits",
      "L1/L2 caches cannot store 64-bit integer registers",
      "RAM chips rely on NTP daemons for write ordering",
      "Per-core caches boost speed unless fences are emitted"
    ],
    "answerIndex": 3,
    "explanation": "Cores read from caches and buffer writes asynchronously for performance, requiring memory barriers for strict cross-core order. <strong>Architect's Takeaway:</strong> Dropping linearizability is often a performance choice, not a fault choice."
  },
  {
    "id": "ddia_c10_m5",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Medium",
    "question": "How does a Hybrid Logical Clock (HLC) improve on a basic Lamport clock?",
    "options": [
      "It tracks approx. wall time while staying monotonic/causal",
      "It guarantees full linearizability across uncoupled shards",
      "It detects concurrent writes using one counter per node",
      "It eliminates the need for NTP on every server forever"
    ],
    "answerIndex": 0,
    "explanation": "HLCs blend physical wall time with Lamport max-and-increment counters so range queries by date still work safely. <strong>Architect's Takeaway:</strong> CockroachDB uses HLCs for causal MVCC timestamps without atomic clocks."
  },
  {
    "id": "ddia_c10_m6",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Medium",
    "question": "What distinguishes a vector clock from a Lamport or hybrid logical clock?",
    "options": [
      "Vector clocks fit inside a single 32-bit integer always",
      "Vector clocks detect concurrent vs. causal writes",
      "Vector clocks enforce linearizable CAS without consensus",
      "Vector clocks never require sending metadata on messages"
    ],
    "answerIndex": 1,
    "explanation": "Keeping one counter per node lets you tell if two writes were concurrent (neither dominates), at the cost of O(N) metadata. <strong>Architect's Takeaway:</strong> Lamport/HLC order everything totally but lose concurrency detection."
  },
  {
    "id": "ddia_c10_m7",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Medium",
    "question": "Why does the default ZooKeeper read API differ from etcd v3's default read API?",
    "options": [
      "ZooKeeper runs Paxos while etcd runs multi-leader LWW",
      "etcd serves stale follower reads unless sync is called",
      "ZooKeeper reads can be stale; etcd reads are fresh",
      "ZooKeeper stores data on disk only without RAM caching"
    ],
    "answerIndex": 2,
    "explanation": "ZooKeeper guarantees linearizable writes, while reads can come from a lagging follower unless explicitly synced; etcd v3 does linearizable reads by default. <strong>Architect's Takeaway:</strong> Always verify read semantics, not just write consensus."
  },
  {
    "id": "ddia_c10_m8",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Medium",
    "question": "What practical problem did the FLP impossibility theorem highlight, and how do Raft/Paxos get around it?",
    "options": [
      "Two nodes can never exchange packets over Ethernet",
      "Safety must be dropped whenever a single disk fails",
      "Byzantine traitors break every hash-based checksum",
      "Async consensus can stall; timeouts help"
    ],
    "answerIndex": 3,
    "explanation": "FLP forbids guaranteed termination in a deterministic pure-async model with no clocks; real protocols use timeouts to suspect dead leaders. <strong>Architect's Takeaway:</strong> FLP explains why timeouts are built into consensus, not why it fails."
  },
  {
    "id": "ddia_c10_m9",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Medium",
    "question": "Why are random UUIDv4 primary keys suboptimal when you need to sort chat messages by creation order?",
    "options": [
      "Random order reveals nothing about creation time",
      "They require a central leader RPC before every insert",
      "They wrap around after exactly four billion messages",
      "They cannot be generated inside mobile offline clients"
    ],
    "answerIndex": 0,
    "explanation": "UUIDv4 needs zero coordination and avoids collisions, but its random bits give zero causal or chronological order. <strong>Architect's Takeaway:</strong> Pick UUIDv7/HLC/TSO when chronological ordering matters."
  },
  {
    "id": "ddia_c10_m10",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Medium",
    "question": "How do systems like TiDB/TiKV scale a single-node Timestamp Oracle (TSO) without fsyncing on every ID request?",
    "options": [
      "They shard the counter across regions with odd/even rules",
      "They persist/replicate a batch of IDs, then serve from RAM",
      "They disable durability and restart counters at 0 on crash",
      "They derive IDs locally from each client's wall clock"
    ],
    "answerIndex": 1,
    "explanation": "Allocating and replicating ID batches lets the TSO serve thousands of linearizable IDs per second from RAM; skipping unused IDs on crash is harmless. <strong>Architect's Takeaway:</strong> Gaps are fine; duplicates or inversions are not."
  },
  {
    "id": "ddia_c11_m1",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Medium",
    "question": "When analyzing a 50 GB access log with more distinct URLs than RAM, why does GNU sort beat a Python defaultdict?",
    "options": [
      "GNU sort spills segments to disk and merges them",
      "Python cannot read files larger than two gigabytes",
      "GNU sort skips reading lines containing query strings",
      "defaultdict fails whenever URLs contain slash chars"
    ],
    "answerIndex": 0,
    "explanation": "External mergesort uses sequential disk I/O and bounded memory, while an oversized hash table runs out of RAM. <strong>Architect's Takeaway:</strong> Know your working-set size before choosing in-memory maps."
  },
  {
    "id": "ddia_c11_m2",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Medium",
    "question": "What is the key architectural difference between HDFS and cloud object storage (S3) regarding compute placement?",
    "options": [
      "S3 always runs tasks inside the storage hard drive",
      "HDFS colocates tasks with blocks; S3 decouples them",
      "HDFS forbids replicating blocks across multiple racks",
      "S3 requires custom Fibre Channel switches for reads"
    ],
    "answerIndex": 1,
    "explanation": "HDFS saves bandwidth by scheduling compute near data; S3 separates compute and storage for independent scaling over fast networks. <strong>Architect's Takeaway:</strong> Decoupling simplifies elastic cloud fleets."
  },
  {
    "id": "ddia_c11_m3",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Medium",
    "question": "How do Kubernetes and YARN prevent a runaway batch task from starving neighboring tasks on the same machine?",
    "options": [
      "They run only one single-threaded task per cluster",
      "They disable TCP flow control on the host loopback",
      "They isolate CPU and RAM with Linux cgroups",
      "They move every task into an external SQL database"
    ],
    "answerIndex": 2,
    "explanation": "Executor daemons (kubelet, NodeManager) pair with OS cgroups for resource and security isolation across co-located tasks. <strong>Architect's Takeaway:</strong> Task isolation protects multi-tenant batch throughput."
  },
  {
    "id": "ddia_c11_m4",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Medium",
    "question": "What risk arises when a scheduler uses strict gang scheduling for jobs requesting 100 cores each on a 160-core cluster?",
    "options": [
      "Jobs finish twice as fast using hyperthreaded cores",
      "HDFS blocks silently shrink from 128 MB to 4 KB",
      "Task executors lose their connection to etcd forever",
      "Cores sit idle, risking starvation or deadlock"
    ],
    "answerIndex": 3,
    "explanation": "Holding reservations until all 100 cores free up wastes capacity and can deadlock or starve large jobs behind smaller ones. <strong>Architect's Takeaway:</strong> Practical schedulers rely on heuristics like DRF and quotas."
  },
  {
    "id": "ddia_c11_m5",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Medium",
    "question": "How does Spark differ from Hadoop MapReduce when passing intermediate data between processing stages?",
    "options": [
      "Spark uses RAM and DAG lineage on failure",
      "Spark writes every stage to replicated HDFS blocks",
      "Spark starts a brand-new JVM for every single task",
      "Spark forces sorting between every map and filter"
    ],
    "answerIndex": 0,
    "explanation": "Keeping intermediate state in memory (spilling to local disk if needed) and recomputing lost partitions via lineage cuts DFS I/O massively. <strong>Architect's Takeaway:</strong> Dataflow engines remove MapReduce's DFS barrier tax."
  },
  {
    "id": "ddia_c11_m6",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Medium",
    "question": "Look at the secondary sort stream. Why does it keep reducer memory tiny during a huge user-to-activity join?",
    "options": [
      "It caches the entire users table in every mapper's RAM",
      "Profile arrives first, so 1 var enriches all views",
      "It deletes duplicate page views before sorting begins",
      "It sends an RPC lookup to Postgres for each page view"
    ],
    "answerIndex": 1,
    "svg": "<svg viewBox=\"0 0 600 110\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Secondary sort placing user profile before timestamped activity events\">\n  <rect x=\"0\" y=\"0\" width=\"600\" height=\"110\" rx=\"6\" fill=\"#faf8f4\" stroke=\"#e2ddd2\"/>\n  <text x=\"300\" y=\"24\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#151412\">Stream Entering Reducer r2 for user_id = 42</text>\n  <rect x=\"30\" y=\"42\" width=\"160\" height=\"44\" rx=\"5\" fill=\"#eef3f8\" stroke=\"#003366\" stroke-width=\"1.5\"/>\n  <text x=\"110\" y=\"61\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" font-weight=\"700\" fill=\"#003366\">1st: User (dob=1992)</text>\n  <text x=\"110\" y=\"76\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"8\" fill=\"#5d584f\">saved in 1 local var</text>\n  <rect x=\"210\" y=\"42\" width=\"175\" height=\"44\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/>\n  <text x=\"297\" y=\"61\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" fill=\"#1c5b2a\">2nd: View /home (t1)</text>\n  <text x=\"297\" y=\"76\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"8\" fill=\"#5d584f\">emit (/home, 1992)</text>\n  <rect x=\"405\" y=\"42\" width=\"165\" height=\"44\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/>\n  <text x=\"487\" y=\"61\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" fill=\"#1c5b2a\">3rd: View /faq (t2)</text>\n  <text x=\"487\" y=\"76\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"8\" fill=\"#5d584f\">emit (/faq, 1992)</text>\n</svg>",
    "explanation": "Secondary sort guarantees the dimension record (dob) comes ahead of all activity events for that user ID. <strong>Architect's Takeaway:</strong> Streaming sort-merge joins need O(1) memory per key."
  },
  {
    "id": "ddia_c11_m7",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Medium",
    "question": "What happens when engineers port a Pandas DataFrame pipeline directly to Spark DataFrames without refactoring?",
    "options": [
      "Spark executes every line eagerly on the driver node",
      "Spark automatically converts all Python dicts to Arrow",
      "Row-order and index assumptions can silently break",
      "Spark refuses to read columnar Parquet input files"
    ],
    "answerIndex": 2,
    "explanation": "Pandas is eager and ordered/indexed; Spark is lazy (optimized query plan) and generally unordered across partitions. <strong>Architect's Takeaway:</strong> Sort explicitly when output order matters in distributed DataFrames."
  },
  {
    "id": "ddia_c11_m8",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Medium",
    "question": "Why did cloud data warehouses and batch engines converge over the past decade?",
    "options": [
      "SQL was replaced completely by handwritten MapReduce",
      "Warehouses dropped shuffles in favor of single disks",
      "Parquet files were deprecated in favor of raw CSV",
      "Batch added SQL/Parquet; warehouses added DFs"
    ],
    "answerIndex": 3,
    "explanation": "Spark/Flink added SQL + CBO over Parquet, while BigQuery/Snowflake added DataFrames (Snowpark) and distributed shuffles. <strong>Architect's Takeaway:</strong> Pick between them on cost, convenience, and workload shape."
  },
  {
    "id": "ddia_c11_m9",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Medium",
    "question": "What is 'operator fusion' in a dataflow engine like Spark or Flink?",
    "options": [
      "Merging adjacent non-shuffling steps into one task",
      "Combining two separate HDFS clusters into one bucket",
      "Joining fact and dimension tables without any sort",
      "Running Python UDFs inside the Linux kernel space"
    ],
    "answerIndex": 0,
    "explanation": "Chaining consecutive map/filter operators that preserve sharding avoids redundant serialization and network copies. <strong>Architect's Takeaway:</strong> Fewer stage boundaries mean dramatically faster jobs."
  },
  {
    "id": "ddia_c11_m10",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Medium",
    "question": "How does Flink recover intermediate state on task failure compared to Spark?",
    "options": [
      "It restarts the entire workflow from raw input files",
      "It restores from periodic task state checkpoints",
      "It relies on synchronous HDFS writes per record",
      "It drops failed partitions silently and continues"
    ],
    "answerIndex": 1,
    "explanation": "Spark replays DAG lineage for lost partitions; Flink periodically snapshots operator state into durable checkpoints. <strong>Architect's Takeaway:</strong> Both avoid MapReduce's heavy per-stage DFS write cost."
  },
  {
    "id": "ddia_c12_m1",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Medium",
    "question": "Look at the RabbitMQ redelivery diagram. Why did Consumer 1 process m4 before m3?",
    "options": [
      "C2 crashed holding m3, so m3 redelivered after m4",
      "Producer sent m4 before m3 over UDP multicast",
      "RabbitMQ always sorts messages alphabetically first",
      "Load balancing disables acknowledgments by default"
    ],
    "answerIndex": 0,
    "svg": "<svg viewBox=\"0 0 600 110\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Redelivery reordering m4 before m3 after consumer 2 crashes\">\n  <rect x=\"0\" y=\"0\" width=\"600\" height=\"110\" rx=\"6\" fill=\"#faf8f4\" stroke=\"#e2ddd2\"/>\n  <rect x=\"20\" y=\"32\" width=\"120\" height=\"44\" rx=\"4\" fill=\"#eef3f8\" stroke=\"#003366\"/>\n  <text x=\"80\" y=\"51\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" fill=\"#003366\">Broker Queue</text>\n  <text x=\"80\" y=\"66\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#5d584f\">m3, m4, m5</text>\n  <rect x=\"195\" y=\"16\" width=\"180\" height=\"34\" rx=\"4\" fill=\"#fef2f2\" stroke=\"#a61b1b\"/>\n  <text x=\"285\" y=\"37\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#a61b1b\">C2 gets m3 &#8594; CRASH!</text>\n  <rect x=\"195\" y=\"60\" width=\"180\" height=\"34\" rx=\"4\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/>\n  <text x=\"285\" y=\"81\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#1c5b2a\">C1 gets m4, then m3, m5</text>\n  <rect x=\"420\" y=\"32\" width=\"160\" height=\"44\" rx=\"4\" fill=\"#fef6df\" stroke=\"#b45309\"/>\n  <text x=\"500\" y=\"51\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"9.5\" font-weight=\"700\" fill=\"#b45309\">Observed Order</text>\n  <text x=\"500\" y=\"67\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" fill=\"#a61b1b\">m4, m3, m5</text>\n</svg>",
    "explanation": "Unacknowledged messages from crashed consumers get redelivered later, inevitably reordering messages under load balancing. <strong>Architect's Takeaway:</strong> Use per-partition ordering if causal order matters."
  },
  {
    "id": "ddia_c12_m2",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Medium",
    "question": "Why is choosing 'backpressure' different from buffering or dropping when producers outpace consumers?",
    "options": [
      "Backpressure deletes the oldest segments on disk",
      "Backpressure slows or blocks fast producers",
      "Backpressure splits one topic into multiple shards",
      "Backpressure disables consumer offset checkpoints"
    ],
    "answerIndex": 1,
    "explanation": "Unix pipes and TCP apply flow control/backpressure once small fixed buffers fill, preventing unbounded memory growth. <strong>Architect's Takeaway:</strong> Check how every broker behaves under a slow consumer."
  },
  {
    "id": "ddia_c12_m3",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Medium",
    "question": "How do concurrent app dual writes corrupt consistency between a DB and a search index without throwing errors?",
    "options": [
      "Search indexes drop UTF-8 keys during compaction",
      "TCP retransmissions convert updates into deletes",
      "Writes interleave oppositely on each store",
      "Search indexes ignore HTTP PUT status codes"
    ],
    "answerIndex": 2,
    "explanation": "DB applies A then B (keeps B) while search index applies B then A (keeps A), diverging permanently with no error. <strong>Architect's Takeaway:</strong> Derive the search index from the DB's CDC log."
  },
  {
    "id": "ddia_c12_m4",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Medium",
    "question": "How does the transactional outbox pattern solve the CDC schema-encapsulation problem?",
    "options": [
      "By running 2PC XA transactions across DB and Kafka",
      "By disabling foreign keys on all internal tables",
      "By sending webhooks directly from SQL triggers",
      "By writing internal + outbox tables in 1 DB txn"
    ],
    "answerIndex": 3,
    "explanation": "Updating private domain tables and a versioned outbox table inside one ACID transaction keeps schemas decoupled and atomic. <strong>Architect's Takeaway:</strong> Debezium tails only the public outbox contract."
  },
  {
    "id": "ddia_c12_m5",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Medium",
    "question": "Look at the window diagram. Why do events at 10:03:39 and 10:08:12 share a 5-minute sliding window but NOT a tumbling window?",
    "options": [
      "Sliding groups by inter-event gap, not fixed grid",
      "Tumbling drops any event arriving after 10:05:00",
      "Sliding ignores timestamps and uses arrival order",
      "Tumbling uses 10-second buckets on leap seconds"
    ],
    "answerIndex": 0,
    "svg": "<svg viewBox=\"0 0 600 108\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Tumbling vs sliding window containing events 10:03:39 and 10:08:12\">\n  <rect x=\"0\" y=\"0\" width=\"600\" height=\"108\" rx=\"6\" fill=\"#faf8f4\" stroke=\"#e2ddd2\"/>\n  <text x=\"300\" y=\"22\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"9.5\" font-weight=\"700\" fill=\"#151412\">Events at 10:03:39 and 10:08:12 (4m 33s apart)</text>\n  <rect x=\"20\" y=\"36\" width=\"260\" height=\"24\" rx=\"4\" fill=\"#eef3f8\" stroke=\"#003366\"/>\n  <text x=\"150\" y=\"52\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#003366\">Tumbling: [10:00–10:05] &#183; [10:05–10:10]</text>\n  <rect x=\"320\" y=\"36\" width=\"260\" height=\"24\" rx=\"4\" fill=\"#fef6df\" stroke=\"#b45309\"/>\n  <text x=\"450\" y=\"52\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#b45309\">Sliding 5m: gap = 4m 33s &lt; 5m</text>\n  <text x=\"150\" y=\"84\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"9\" fill=\"#a61b1b\">Different windows</text>\n  <text x=\"450\" y=\"84\" text-anchor=\"middle\" font-family=\"Noto Sans, sans-serif\" font-size=\"9\" fill=\"#1c5b2a\">SAME sliding window!</text>\n</svg>",
    "explanation": "Fixed 5-minute grid boundaries (10:05:00) split the two events, while a sliding window checks if they are within 5 minutes of each other. <strong>Architect's Takeaway:</strong> Sliding windows cost more state because they buffer raw events."
  },
  {
    "id": "ddia_c12_m6",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Medium",
    "question": "What is the main advantage of Incremental View Maintenance (IVM) engines like Materialize/RisingWave over Postgres REFRESH MATERIALIZED VIEW?",
    "options": [
      "IVM stores views in raw CSV files without indexes",
      "IVM updates only changed rows in real time",
      "IVM forbids SQL joins across more than two tables",
      "IVM eliminates the need for durable source logs"
    ],
    "answerIndex": 1,
    "explanation": "REFRESH recomputes the entire dataset periodically; IVM incrementally propagates only changed rows in near real time. <strong>Architect's Takeaway:</strong> IVM delivers fresh OLAP views without full rebuilds."
  },
  {
    "id": "ddia_c12_m7",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Medium",
    "question": "When is a traditional AMQP/JMS broker (like RabbitMQ) still preferable to Kafka?",
    "options": [
      "When you need to replay a week of logs for analytics",
      "When strict ordering across millions of events rules",
      "Slow per-msg work needing message-level load balance",
      "When building an event-sourced ledger kept forever"
    ],
    "answerIndex": 2,
    "explanation": "Log brokers limit parallelism per partition and suffer head-of-line blocking on slow messages; queues dispatch individual messages freely. <strong>Architect's Takeaway:</strong> Match broker style to task-queue vs. event-log needs."
  },
  {
    "id": "ddia_c12_m8",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Medium",
    "question": "What makes a 'table–table join' in a stream processor work like a materialized SQL join view?",
    "options": [
      "Both inputs are UDP metrics dropped after one second",
      "It queries a remote Postgres database on every event",
      "It drops all previous rows whenever a new row arrives",
      "Both inputs are CDC logs joined incrementally"
    ],
    "answerIndex": 3,
    "explanation": "Every change in posts joins with current followers, and every change in follows joins with current posts to keep timelines fresh. <strong>Architect's Takeaway:</strong> Both sides need local indexed state."
  },
  {
    "id": "ddia_c12_m9",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Medium",
    "question": "Why does windowing by 'processing time' produce a misleading graph spike after a stream consumer restarts?",
    "options": [
      "Draining the backlog lumps old events into one bucket",
      "Restarting resets the host's monotonic clock to zero",
      "Kafka rewrites event timestamps during consumer restart",
      "TCP doubles packet sizes while reconnecting to brokers"
    ],
    "answerIndex": 0,
    "explanation": "Processing time reflects when the consumer ran, not when the user acted, inflating rates while catching up. <strong>Architect's Takeaway:</strong> Always prefer event-time windowing for accurate analytics."
  },
  {
    "id": "ddia_c12_m10",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Medium",
    "question": "What is 'crypto-shredding' used for in immutable event logs?",
    "options": [
      "Sharding Kafka topics across encrypted S3 buckets",
      "Deleting data by discarding its cipher key",
      "Compacting duplicate CDC keys with SHA-256 hashes",
      "Signing webhook payloads to block spoofing attacks"
    ],
    "answerIndex": 1,
    "explanation": "Destroying the encryption key renders immutable backed-up records unreadable for GDPR-style deletion requests. <strong>Architect's Takeaway:</strong> Key granularity decides what you can selectively shred."
  },
  {
    "id": "ddia_c13_m1",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Medium",
    "question": "Examine the diagram below. What root cause explains why the database and search index diverged permanently with zero crashes?",
    "svg": "<svg viewBox=\"0 0 600 130\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Concurrent writes arriving in opposite orders at database and search index\">\n  <rect x=\"4\" y=\"4\" width=\"592\" height=\"122\" rx=\"8\" fill=\"#f9f7f2\" stroke=\"#d9d2c4\"/>\n  <text x=\"18\" y=\"24\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" font-weight=\"700\" fill=\"#003366\">Two Clients Writing Directly Without a Shared Log</text>\n  <rect x=\"18\" y=\"38\" width=\"142\" height=\"32\" rx=\"5\" fill=\"#eef3f8\" stroke=\"#003366\"/>\n  <text x=\"89\" y=\"58\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" font-weight=\"700\" fill=\"#003366\">DB sees: W1 &#8594; W2</text>\n  <rect x=\"18\" y=\"80\" width=\"142\" height=\"32\" rx=\"5\" fill=\"#fef6df\" stroke=\"#b45309\"/>\n  <text x=\"89\" y=\"100\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" font-weight=\"700\" fill=\"#8f5600\">Search: W2 &#8594; W1</text>\n  <rect x=\"200\" y=\"52\" width=\"180\" height=\"44\" rx=\"5\" fill=\"#fef2f2\" stroke=\"#a61b1b\"/>\n  <text x=\"290\" y=\"71\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" font-weight=\"700\" fill=\"#7f1d1d\">Final DB = W2, Search = W1</text>\n  <text x=\"290\" y=\"86\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#991b1b\">No crash occurred!</text>\n  <rect x=\"412\" y=\"52\" width=\"170\" height=\"44\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/>\n  <text x=\"497\" y=\"71\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9.5\" font-weight=\"700\" fill=\"#1c5b2a\">Fix: Single Order Log</text>\n  <text x=\"497\" y=\"86\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#14532d\">CDC / Event Sourcing</text>\n  <line x1=\"160\" y1=\"54\" x2=\"200\" y2=\"68\" stroke=\"#a61b1b\" stroke-width=\"1.5\"/>\n  <line x1=\"160\" y1=\"96\" x2=\"200\" y2=\"82\" stroke=\"#a61b1b\" stroke-width=\"1.5\"/>\n  <line x1=\"380\" y1=\"74\" x2=\"412\" y2=\"74\" stroke=\"#1c5b2a\" stroke-width=\"1.5\"/>\n</svg>",
    "options": [
      "The search index lacked TLS encryption on client links",
      "Neither store decided one shared write order for both",
      "Two-phase commit aborted one shard after network jitter",
      "Full-text tokenization stripped numeric field keys"
    ],
    "answerIndex": 1,
    "explanation": "With direct dual writes, neither store is in charge of ordering concurrent updates, so opposite arrival orders cause permanent divergence without any crash. <strong>Architect's Takeaway:</strong> Route all writes through one ordered source log."
  },
  {
    "id": "ddia_c13_m2",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Medium",
    "question": "How does asynchronous log-based integration compare with XA/2PC distributed transactions during a downstream outage?",
    "options": [
      "XA/2PC buffers updates until the failed store recovers",
      "Log-based producers abort writes until every sink commits",
      "Log consumers stall locally; producers keep running",
      "XA/2PC upgrades weak isolation to serializable globally"
    ],
    "answerIndex": 2,
    "explanation": "An ordered log absorbs traffic while a single consumer is down, containing the fault locally; synchronous 2PC aborts and spreads the failure upstream. <strong>Architect's Takeaway:</strong> Asynchrony contains faults instead of amplifying them."
  },
  {
    "id": "ddia_c13_m3",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Medium",
    "question": "Why does unbundling databases emphasize 'breadth, not depth'?",
    "options": [
      "Unbundled stacks beat specialized DBs on every micro-benchmark",
      "Every team should deploy five tools even for simple CRUD apps",
      "Sharded logs eliminate the need for local consumer databases",
      "Composing tools handles diverse workloads one DB cannot fit"
    ],
    "answerIndex": 3,
    "explanation": "An integrated database often wins on its single native workload; unbundling shines when you must combine OLTP, search, analytics, and ML together reliably. <strong>Architect's Takeaway:</strong> Use one DB until workloads force you to compose."
  },
  {
    "id": "ddia_c13_m4",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Medium",
    "question": "A checkout service calls an exchange-rate REST API on every order. How does a dataflow design improve both speed and availability?",
    "options": [
      "Subscribe to rate updates; read a local replica",
      "Batch checkouts into a nightly MapReduce job once per day",
      "Wrap both services in a synchronous XA transaction commit",
      "Store historical exchange rates inside browser cookies"
    ],
    "answerIndex": 0,
    "explanation": "Subscribing to rate changes ahead of time turns a fragile cross-service RPC hop into a fast local read that keeps working even if the rate service goes down. <strong>Architect's Takeaway:</strong> The most reliable network call is no network call."
  },
  {
    "id": "ddia_c13_m5",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Medium",
    "question": "Look at the write-path vs. read-path diagram below. Which architectural role does Plan X perform?",
    "svg": "<svg viewBox=\"0 0 600 120\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Comparing write-path versus read-path work across three query designs\">\n  <rect x=\"4\" y=\"4\" width=\"592\" height=\"112\" rx=\"8\" fill=\"#f9f7f2\" stroke=\"#d9d2c4\"/>\n  <text x=\"18\" y=\"24\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" font-weight=\"700\" fill=\"#003366\">Query Design Trade-Off: Write Path (W) vs. Read Path (R)</text>\n  <text x=\"18\" y=\"50\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" font-weight=\"700\" fill=\"#5d584f\">Plan X</text>\n  <rect x=\"82\" y=\"36\" width=\"380\" height=\"20\" rx=\"4\" fill=\"#fef3c7\" stroke=\"#b45309\"/>\n  <text x=\"272\" y=\"50\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" font-weight=\"700\" fill=\"#8f5600\">W: precompute top 500 views on ingest</text>\n  <rect x=\"466\" y=\"36\" width=\"116\" height=\"20\" rx=\"4\" fill=\"#dbeafe\" stroke=\"#003366\"/>\n  <text x=\"524\" y=\"50\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" font-weight=\"700\" fill=\"#003366\">R: O(1) lookup</text>\n  <text x=\"18\" y=\"84\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" font-weight=\"700\" fill=\"#5d584f\">Plan Y</text>\n  <rect x=\"82\" y=\"70\" width=\"90\" height=\"20\" rx=\"4\" fill=\"#fef3c7\" stroke=\"#b45309\"/>\n  <text x=\"127\" y=\"84\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" font-weight=\"700\" fill=\"#8f5600\">W: append</text>\n  <rect x=\"176\" y=\"70\" width=\"406\" height=\"20\" rx=\"4\" fill=\"#dbeafe\" stroke=\"#003366\"/>\n  <text x=\"379\" y=\"84\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" font-weight=\"700\" fill=\"#003366\">R: scan all documents on every query</text>\n  <text x=\"300\" y=\"106\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#5d584f\">Which architectural role does Plan X perform?</text>\n</svg>",
    "options": [
      "Disabling indexes to minimize ingest latency",
      "Precomputing a materialized view for top queries",
      "Replacing durable storage with ephemeral UDP packets",
      "Enforcing strict serializability across remote regions"
    ],
    "answerIndex": 1,
    "explanation": "Plan X pushes heavy computation onto the write path eagerly so common reads become fast O(1) lookups, acting as a cache or materialized view. <strong>Architect's Takeaway:</strong> Materialized views shift work from read time to write time."
  },
  {
    "id": "ddia_c13_m6",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Medium",
    "question": "Why does TCP sequence-number deduplication fail to prevent a user from accidentally charging their card twice on flaky cellular data?",
    "options": [
      "TCP drops sequence headers on HTTPS TLS connections",
      "Relational databases ignore TCP checksum verification",
      "User retry opens a brand-new TCP connection",
      "Mobile carriers rewrite primary key UUIDs in transit"
    ],
    "answerIndex": 2,
    "explanation": "TCP deduplicates packets only within a single open connection. A timed-out POST retried by the user arrives as a new connection and new database transaction. <strong>Architect's Takeaway:</strong> Deduplication must span end to end via client request IDs."
  },
  {
    "id": "ddia_c13_m7",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Medium",
    "question": "How do you safely enforce a strict unique username constraint using a sharded log and stream processors?",
    "options": [
      "Broadcast every signup asynchronously to every shard",
      "Let each regional leader accept claims and merge later",
      "Process signups in parallel threads sharing a global map",
      "Hash the username so conflicting claims hit one shard"
    ],
    "answerIndex": 3,
    "explanation": "Routing all claims for the same username to one shard lets a single-threaded consumer decide sequentially and deterministically which request wins. <strong>Architect's Takeaway:</strong> Co-locate conflicting decisions on the same ordered partition."
  },
  {
    "id": "ddia_c13_m8",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Medium",
    "question": "Why is an application-level SELECT-then-INSERT check unsafe for request_id deduplication under weak isolation levels?",
    "options": [
      "Concurrent retries can both miss (write skew)",
      "SELECT statements cannot read indexed UUID string columns",
      "INSERT automatically bypasses database transaction logs",
      "Weak isolation disables primary key hash partitioning"
    ],
    "answerIndex": 0,
    "explanation": "Without a database UNIQUE constraint, concurrent transactions under nonserializable isolation can both observe no existing row and commit duplicate effects. <strong>Architect's Takeaway:</strong> Let the DB's UNIQUE constraint be the atomic gatekeeper."
  },
  {
    "id": "ddia_c13_m9",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Medium",
    "question": "Why does 'trust, but verify' apply even when your stack uses enterprise RAID disks, ECC RAM, and TCP checksums?",
    "options": [
      "Checksum algorithms expire after ninety days of uptime",
      "App bugs and silent disk errors slip through",
      "TLS encryption disables all lower-layer packet checks",
      "ECC memory only protects read-only analytical queries"
    ],
    "answerIndex": 1,
    "explanation": "Lower-layer hardware checks miss application bugs, rare database engine bugs, and certain silent corruptions; end-to-end auditing catches what slips past. <strong>Architect's Takeaway:</strong> Hardware checks lower fault odds, never to zero."
  },
  {
    "id": "ddia_c13_m10",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Medium",
    "question": "In the event-sourcing model for auditability, what makes reproducing a past bug much easier than inspecting mutable SQL tables?",
    "options": [
      "Deterministic handlers replay immutable input events",
      "Mutable tables never record timestamps on row updates",
      "Event logs automatically encrypt sensitive user fields",
      "Stream processors drop malformed events before storage"
    ],
    "answerIndex": 0,
    "explanation": "Because every state change derives deterministically from an immutable input event log, you can replay exact history to inspect how an unexpected state occurred. <strong>Architect's Takeaway:</strong> Immutable input logs enable time-travel debugging."
  },
  {
    "id": "ddia_c14_m1",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Medium",
    "question": "Examine the hiring pipeline diagram below. Which systemic risk does it illustrate?",
    "svg": "<svg viewBox=\"0 0 600 122\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Credit score hiring rejection feedback loop diagram\">\n  <rect x=\"4\" y=\"4\" width=\"592\" height=\"114\" rx=\"8\" fill=\"#f9f7f2\" stroke=\"#d9d2c4\"/>\n  <text x=\"18\" y=\"24\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" font-weight=\"700\" fill=\"#003366\">Employer Credit-Check Pipeline</text>\n  <rect x=\"18\" y=\"38\" width=\"150\" height=\"38\" rx=\"5\" fill=\"#fef6df\" stroke=\"#b45309\"/>\n  <text x=\"93\" y=\"61\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" font-weight=\"700\" fill=\"#8f5600\">Medical Debt &#8594; Score&#8595;</text>\n  <rect x=\"220\" y=\"38\" width=\"155\" height=\"38\" rx=\"5\" fill=\"#fef2f2\" stroke=\"#a61b1b\"/>\n  <text x=\"297\" y=\"61\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" font-weight=\"700\" fill=\"#7f1d1d\">Hiring Filter: Reject</text>\n  <rect x=\"427\" y=\"38\" width=\"155\" height=\"38\" rx=\"5\" fill=\"#fef2f2\" stroke=\"#a61b1b\"/>\n  <text x=\"504\" y=\"61\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" font-weight=\"700\" fill=\"#7f1d1d\">No Income &#8594; Score&#8595;&#8595;</text>\n  <line x1=\"168\" y1=\"57\" x2=\"220\" y2=\"57\" stroke=\"#a61b1b\" stroke-width=\"1.5\"/>\n  <line x1=\"375\" y1=\"57\" x2=\"427\" y2=\"57\" stroke=\"#a61b1b\" stroke-width=\"1.5\"/>\n  <path d=\"M 504 76 L 504 96 L 93 96 L 93 78\" fill=\"none\" stroke=\"#a61b1b\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n  <text x=\"300\" y=\"110\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#5d584f\">Which systemic risk does this diagram illustrate?</text>\n</svg>",
    "options": [
      "Linearizable read lag across regional replicas",
      "A self-reinforcing negative feedback loop",
      "Byzantine consensus split-brain failure",
      "Cross-partition Kafka consumer rebalancing"
    ],
    "answerIndex": 1,
    "explanation": "Screening job applicants with credit scores traps people experiencing temporary hardship: lost jobs deepen debt and lower the score further, appearing to validate the rejection. <strong>Architect's Takeaway:</strong> Never let one domain's penalty block recovery in another."
  },
  {
    "id": "ddia_c14_m2",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Medium",
    "question": "Look at the loan-risk feature diagram below. Why did denial rates stay skewed even after deleting the protected column?",
    "svg": "<svg viewBox=\"0 0 600 116\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"ML feature pipeline removing protected column while keeping ZIP code proxy\">\n  <rect x=\"4\" y=\"4\" width=\"592\" height=\"108\" rx=\"8\" fill=\"#f9f7f2\" stroke=\"#d9d2c4\"/>\n  <text x=\"18\" y=\"24\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" font-weight=\"700\" fill=\"#003366\">Loan Risk Feature Set After \"Bias Scrubbing\"</text>\n  <rect x=\"18\" y=\"38\" width=\"166\" height=\"42\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/>\n  <text x=\"101\" y=\"56\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" font-weight=\"700\" fill=\"#1c5b2a\">race = [DROPPED]</text>\n  <text x=\"101\" y=\"71\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8\" fill=\"#14532d\">\"Protected trait removed\"</text>\n  <rect x=\"214\" y=\"38\" width=\"176\" height=\"42\" rx=\"5\" fill=\"#fef6df\" stroke=\"#b45309\"/>\n  <text x=\"302\" y=\"56\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" font-weight=\"700\" fill=\"#8f5600\">postal_code = [KEPT]</text>\n  <text x=\"302\" y=\"71\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8\" fill=\"#78350f\">Correlated with demographics</text>\n  <rect x=\"420\" y=\"38\" width=\"162\" height=\"42\" rx=\"5\" fill=\"#fef2f2\" stroke=\"#a61b1b\"/>\n  <text x=\"501\" y=\"56\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" font-weight=\"700\" fill=\"#7f1d1d\">Model Output</text>\n  <text x=\"501\" y=\"71\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8\" fill=\"#991b1b\">Same skewed denial rate</text>\n  <line x1=\"184\" y1=\"59\" x2=\"214\" y2=\"59\" stroke=\"#64748b\" stroke-width=\"1.4\" stroke-dasharray=\"3 3\"/>\n  <line x1=\"390\" y1=\"59\" x2=\"420\" y2=\"59\" stroke=\"#a61b1b\" stroke-width=\"1.6\"/>\n  <text x=\"300\" y=\"99\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#5d584f\">Why did denials stay skewed after dropping the protected column?</text>\n</svg>",
    "options": [
      "B-tree indexes cached deleted column values",
      "HTTPS strips protected labels before inference",
      "Kept features (postal code) acted as proxies",
      "Training labels only work on integer keys"
    ],
    "answerIndex": 2,
    "explanation": "In segregated regions or uneven economies, postal codes, IPs, and similar variables strongly correlate with protected traits and preserve historical bias. <strong>Architect's Takeaway:</strong> Audit outcome disparities, not just column names."
  },
  {
    "id": "ddia_c14_m3",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Medium",
    "question": "Compare App A and App B below. What fundamental shift occurs between them?",
    "svg": "<svg viewBox=\"0 0 600 116\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Comparing explicit user data versus passive cross-app tracking\">\n  <rect x=\"4\" y=\"4\" width=\"592\" height=\"108\" rx=\"8\" fill=\"#f9f7f2\" stroke=\"#d9d2c4\"/>\n  <text x=\"18\" y=\"24\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" font-weight=\"700\" fill=\"#003366\">Data Flow Comparison Across Two Products</text>\n  <rect x=\"18\" y=\"36\" width=\"268\" height=\"48\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/>\n  <text x=\"152\" y=\"56\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" font-weight=\"700\" fill=\"#1c5b2a\">App A: Notes App (Paid)</text>\n  <text x=\"152\" y=\"72\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.4\" fill=\"#14532d\">Stores only notes the user typed</text>\n  <rect x=\"314\" y=\"36\" width=\"268\" height=\"48\" rx=\"5\" fill=\"#fef6df\" stroke=\"#b45309\"/>\n  <text x=\"448\" y=\"56\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" font-weight=\"700\" fill=\"#8f5600\">App B: Free Social App</text>\n  <text x=\"448\" y=\"72\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.4\" fill=\"#78350f\">Logs location + contacts for ad sales</text>\n  <text x=\"300\" y=\"102\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#5d584f\">What fundamental shift occurs between App A and App B?</text>\n</svg>",
    "options": [
      "App B swaps SQL storage for graph traversal queries",
      "App A violates GDPR data minimization standards",
      "App B drops encryption in favor of plain HTTP",
      "Advertisers become the customer; users are tracked"
    ],
    "answerIndex": 3,
    "explanation": "Direct-pay tools align with user interests and store explicit input; ad-funded platforms optimize for advertisers, incentivizing deep profiling and long retention. <strong>Architect's Takeaway:</strong> Revenue models drive data-collection behavior."
  },
  {
    "id": "ddia_c14_m4",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Medium",
    "question": "Why does Design 2 below significantly reduce real-world harm compared with Design 1?",
    "svg": "<svg viewBox=\"0 0 600 116\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Comparing GDPR data minimization against infinite raw log retention\">\n  <rect x=\"4\" y=\"4\" width=\"592\" height=\"108\" rx=\"8\" fill=\"#f9f7f2\" stroke=\"#d9d2c4\"/>\n  <text x=\"18\" y=\"24\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" font-weight=\"700\" fill=\"#003366\">Retention Design Comparison (Breach Blast Radius)</text>\n  <rect x=\"18\" y=\"36\" width=\"268\" height=\"48\" rx=\"5\" fill=\"#fef2f2\" stroke=\"#a61b1b\"/>\n  <text x=\"152\" y=\"56\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" font-weight=\"700\" fill=\"#7f1d1d\">Design 1: Keep Everything Forever</text>\n  <text x=\"152\" y=\"72\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.4\" fill=\"#991b1b\">7 years of raw IDs + GPS in S3</text>\n  <rect x=\"314\" y=\"36\" width=\"268\" height=\"48\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/>\n  <text x=\"448\" y=\"56\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"9\" font-weight=\"700\" fill=\"#1c5b2a\">Design 2: Minimize + 30-Day TTL</text>\n  <text x=\"448\" y=\"72\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.4\" fill=\"#14532d\">Aggregate metrics; purge raw PII</text>\n  <text x=\"300\" y=\"102\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"8.5\" fill=\"#5d584f\">Which principle best explains why Design 2 lowers harm?</text>\n</svg>",
    "options": [
      "Deleting old PII shrinks breach and misuse risk",
      "Shorter TTLs automatically fix biased ML labels",
      "Object stores refuse files older than 30 days",
      "Aggregate counts eliminate all SQL query latency"
    ],
    "answerIndex": 0,
    "explanation": "Personal data behaves like hazardous material: data you never store or promptly purge cannot be breached, leaked, resold, or compelled in the future. <strong>Architect's Takeaway:</strong> Retention TTLs are a primary security control."
  },
  {
    "id": "ddia_c14_m5",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Medium",
    "question": "Why is a population-wide statistical average unsafe as the sole basis for an automated decision about one individual?",
    "options": [
      "SQL GROUP BY returns random rows on tie values",
      "Individual outliers can be badly misclassified",
      "Floating-point math rounds probabilities to zero",
      "Statistical models only run on nightly batches"
    ],
    "answerIndex": 1,
    "explanation": "Even a well-calibrated probability distribution can be wrong on specific individuals; high-stakes decisions need transparency and human appeal. <strong>Architect's Takeaway:</strong> Never confuse group averages with individual truth."
  },
  {
    "id": "ddia_c14_m6",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Medium",
    "question": "How does a similarity-based ML credit model differ in accountability from a direct personal payment history?",
    "options": [
      "ML models guarantee zero false-positive denials",
      "Direct histories cannot ever be read by humans",
      "ML judges you via opaque group similarities",
      "Direct histories forbid disputing wrong entries"
    ],
    "answerIndex": 2,
    "explanation": "Direct histories summarize your own inspectable actions and can be corrected; opaque ML scores stereotype using broader proxies that are hard to explain or dispute. <strong>Architect's Takeaway:</strong> Explainability and recourse shrink as opacity grows."
  },
  {
    "id": "ddia_c14_m7",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Medium",
    "question": "Under GDPR, why is fraud prevention commonly handled under 'legitimate interest' rather than user consent?",
    "options": [
      "Fraud checks never touch any network packets",
      "Consent only applies to offline mobile apps",
      "GDPR bans using databases for payment checks",
      "Bad actors would refuse screening consent"
    ],
    "answerIndex": 3,
    "explanation": "Consent is not the only lawful basis; legitimate interest permits targeted protections like fraud detection where asking consent would defeat the purpose. <strong>Architect's Takeaway:</strong> Match each data use to an honest, narrow lawful basis."
  },
  {
    "id": "ddia_c14_m8",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Medium",
    "question": "Why does 'just don't use the service' fail to prove users freely consented to invasive tracking?",
    "options": [
      "Network effects make opting out costly",
      "Web browsers block uninstalling mobile apps",
      "Privacy laws forbid deleting online accounts",
      "ISPs charge extra fees for opting out of ads"
    ],
    "answerIndex": 0,
    "explanation": "When a platform becomes essential for jobs, family, or civic life, declining it carries real social and career cost: free choice becomes a privilege. <strong>Architect's Takeaway:</strong> Dominance removes genuine take-it-or-leave-it freedom."
  },
  {
    "id": "ddia_c14_m9",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Medium",
    "question": "Why is calling behavioral tracking data 'exhaust' misleading?",
    "options": [
      "Exhaust logs take zero disk space to store",
      "User activity creates core value sold for ads",
      "Only industrial sensors generate exhaust data",
      "Event streams drop unused telemetry silently"
    ],
    "answerIndex": 1,
    "explanation": "In ad-funded ecosystems, behavioral profiles are valuable assets bought, aggregated, and resold; calling them worthless waste hides their economic power. <strong>Architect's Takeaway:</strong> Valuable data draws both revenue and abuse."
  },
  {
    "id": "ddia_c14_m10",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Medium",
    "question": "Why do peer-facing privacy toggles ('Friends Only') fail to protect users from platform-level profiling?",
    "options": [
      "The service itself still retains full access",
      "Friends-only posts disable TLS on mobile apps",
      "Search engines index private browser cookies",
      "Database replicas ignore access control lists"
    ],
    "answerIndex": 0,
    "explanation": "Visibility settings restrict what other users see, yet the operating company can still process, infer, and monetize that data internally under broad terms. <strong>Architect's Takeaway:</strong> Separate peer visibility from internal data governance."
  }
];
