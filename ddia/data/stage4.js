window.QUIZ_STAGES = window.QUIZ_STAGES || {};
window.QUIZ_STAGES[4] = [
  {
    "id": "ddia_c1_v1",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Very Hard",
    "question": "You design a cloud-native database directly on <strong>Amazon S3</strong>. Why can't you simply write every 200-byte user profile update as its own separate S3 object put?",
    "options": [
      "S3 objects automatically expire after 60 seconds.",
      "S3 runs exclusively inside client web browsers.",
      "Object storage optimizes for large immutable blobs (hundreds of KB to GBs) with higher per-request latency/cost, tiny random updates need an intermediate log/metadata tier that batches records into larger blocks.",
      "S3 forbids storing JSON text."
    ],
    "answerIndex": 2,
    "explanation": "<p>S3 delivers massive durability and throughput for large objects, not microsecond 200-byte overwrites. Cloud-native OLTP engines (Aurora, Hyperscale, Spanner-style) manage small mutations in a log/cache tier and flush larger blocks/files to object storage.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Object storage is a superb <em>bulk durable substrate</em>, NOT a drop-in row-level page file.</p>"
  },
  {
    "id": "ddia_c1_v2",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Very Hard",
    "question": "An executive pushes to adopt <strong>distributed two-phase commit (2PC) transactions</strong> across 12 independent microservices so cross-service updates stay atomic. What key trade-off is being overlooked?",
    "options": [
      "Distributed transactions tightly re-couple services, rely on databases supporting them (many don't), hurt availability/latency across teams, and undermine the autonomy microservices were adopted to achieve.",
      "2PC makes services completely independent and removes network failures.",
      "2PC requires storing data in CSV spreadsheets.",
      "Distributed transactions automatically fix vendor lock-in."
    ],
    "answerIndex": 0,
    "explanation": "<p>When each service owns its own database, cross-service consistency shifts to application-level patterns (events, idempotency, compensation), because distributed transactions defeat service decoupling and broad heterogeneity.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Distributed transactions across microservices re-create a distributed monolith.</p>"
  },
  {
    "id": "ddia_c1_v3",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Very Hard",
    "question": "When deciding whether to <strong>move data to compute</strong> vs. <strong>move compute to data</strong> for a 5 TB nightly aggregation, which trade-off wins when the output is a 5 KB summary report?",
    "options": [
      "Stream all 5 TB over the internet to an analyst's laptop first.",
      "Push the aggregation computation close to where the 5 TB already resides (moving compute to data), shipping only the tiny 5 KB result over the network.",
      "Split the job across 500 cold-starting FaaS functions copying the entire dataset twice.",
      "Always pull raw files into an OLTP checkout database."
    ],
    "answerIndex": 1,
    "explanation": "<p>Even fast datacenter networks dwarf in-node memory/disk bandwidth when shipping terabytes. Filtering and aggregating near storage minimizes network transfer and tail latency.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Network bandwidth between decoupled tiers is a real tax, filter/aggregate early.</p>"
  },
  {
    "id": "ddia_c1_v4",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Very Hard",
    "question": "A cloud-native vendor offers an interactive <strong>serverless SQL warehouse</strong> with zero instances to manage. A major outage hits the vendor's control plane in your region, and your finance dashboard slows to a crawl. Why is debugging harder than on self-hosted Postgres?",
    "options": [
      "Because SQL queries cannot fail in serverless systems.",
      "Because you lack OS-level metrics, internal logs, query-engine internals, and version rollback control, you depend heavily on the vendor's black-box status updates and support.",
      "Because cloud services legally forbid reading error messages.",
      "Because serverless systems run on client GPUs only."
    ],
    "answerIndex": 1,
    "explanation": "<p>Abstraction hides operational pain, until something goes wrong inside the abstraction. Self-hosting gives full kernel/profiler/log visibility; SaaS forces reliance on vendor telemetry and SLAs.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Every layer of managed abstraction trades <em>ops effort</em> for <em>diagnostic control</em>.</p>"
  },
  {
    "id": "ddia_c1_v5",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Very Hard",
    "question": "Your company runs a critical multi-year analytics pipeline on a proprietary cloud SaaS API with <strong>no open standard equivalent</strong>. The vendor doubles pricing and deprecates a core endpoint. Which strategic risk materialized?",
    "options": [
      "Vendor lock-in driven by high switching/migration costs and lack of API portability (often mitigated, not eliminated, by standard formats/APIs).",
      "Data minimization risk.",
      "Supercomputing checkpoint corruption.",
      "Excessive single-node DuckDB throughput."
    ],
    "answerIndex": 0,
    "explanation": "<p>Unlike self-hosted open-source software (where you can keep running an older version), SaaS vendors can force upgrades, price hikes, or shutdowns, making API standardization and open table/file formats strategic insurance.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> With SaaS, 'just stay on the old version' usually isn't an option.</p>"
  },
  {
    "id": "ddia_c1_v6",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Very Hard",
    "question": "A team migrates a latency-sensitive <strong>high-frequency trading</strong> matching engine onto multitenant public cloud serverless functions. Why is that almost certainly a poor architectural fit?",
    "options": [
      "Serverless functions cannot add two integers.",
      "Public cloud providers ban financial mathematics.",
      "High-frequency trading requires storing orders in a data lake first.",
      "Trading engines need deterministic ultra-low latency, direct hardware/network control, and zero cold-start/noisy-neighbor jitter, favored by dedicated bare-metal in-house infrastructure."
    ],
    "answerIndex": 3,
    "explanation": "<p>Extreme latency predictability and full hardware control are classic cases where specialized in-house systems outperform multitenant cloud abstractions.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Multitenancy + FaaS = cost/elasticity wins, NOT sub-microsecond determinism.</p>"
  },
  {
    "id": "ddia_c1_v7",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Very Hard",
    "question": "Your ML team wants to use <strong>sustainability-aware batch scheduling</strong> to cut carbon emissions by shifting non-urgent training jobs to regions and hours with surplus renewable grid power. Which property enables this?",
    "options": [
      "Distributing flexible, delay-tolerant workloads across cloud regions with elastic compute, one of the modern reasons to distribute systems beyond pure scale.",
      "Disabling TLS encryption to save CPU cycles.",
      "Running on a single air-gapped desktop forever.",
      "Putting synchronous checkout APIs on rotating continents every 5 minutes."
    ],
    "answerIndex": 0,
    "explanation": "<p>DDIA 2nd Edition highlights <strong>sustainability</strong> alongside HA, scale, latency, elasticity, specialized hardware, and residency as a legitimate reason to distribute flexible batch workloads.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Delay-tolerant batch compute can chase cheap/green power; live user APIs chase proximity/latency.</p>"
  },
  {
    "id": "ddia_c1_v8",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Very Hard",
    "question": "Why does introducing <strong>OpenAPI or gRPC</strong> become critical when a monolith is broken into independently deployed microservices?",
    "options": [
      "Because HTTP cannot carry numbers without gRPC.",
      "Because gRPC eliminates all network timeouts.",
      "Because OpenAPI replaces database encryption automatically.",
      "Because evolving API fields independently risks late-discovered client/server breaking changes in staging or production without explicit, enforceable interface contracts."
    ],
    "answerIndex": 3,
    "explanation": "<p>Independent deployments mean old clients talk to new servers (and vice versa). Explicit API schemas catch breaking evolutions earlier (explored thoroughly in Ch. 5: Encoding &amp; Evolution).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Schema contracts turn silent runtime field breaks into compile/CI-time checks.</p>"
  },
  {
    "id": "ddia_c1_v9",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Very Hard",
    "question": "An engineering leader claims, 'Moving to the cloud means we only need <em>half</em> the observability tooling because the cloud provider manages the servers.' What is the flaw?",
    "options": [
      "Observability only applies to physical hard drives.",
      "OpenTelemetry works exclusively on bare-metal Linux.",
      "Customer apps remain distributed across multiple services, APIs, and quotas, so you still own end-to-end distributed tracing (OpenTelemetry), dependency failures, security patches of your libraries, and performance regressions.",
      "Cloud providers refuse to emit HTTP status codes."
    ],
    "answerIndex": 2,
    "explanation": "<p>Outsourcing machine management shifts ops upward, you still own service interactions, application library security, load monitoring, quotas, and diagnosing cross-service tail latency.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Managed infra hides server health, NOT bugs in how your services call each other!</p>"
  },
  {
    "id": "ddia_c1_v10",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Very Hard",
    "question": "During a security audit for a payment SaaS startup, an enterprise buyer asks for proof of sustained operational security controls <em>over time</em>, not just a point-in-time checklist. Which standard matches this expectation, alongside payment card rules?",
    "options": [
      "HTAP compliance.",
      "Clos topology certification.",
      "OpenAPI v1.",
      "SOC 2 Type 2 (sustained control audit) alongside PCI compliance for card processing."
    ],
    "answerIndex": 3,
    "explanation": "<p>DDIA 2nd Edition notes two dominant industry audit frameworks alongside GDPR/CCPA: <strong>PCI</strong> for credit-card processing and third-party <strong>SOC 2 Type 2</strong> audits for enterprise SaaS vendor trust.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> GDPR/CCPA = privacy law. PCI = card data. SOC 2 Type 2 = sustained SaaS control audit.</p>"
  },
  {
    "id": "ddia_c2_v1",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Very Hard",
    "question": "In a 10,000-HDD cluster where disks fail at ~2–5%/year, and SSDs hit ~0.5–1%/year yet suffer occasional <strong>uncorrectable bit errors</strong>, plus ~1/1,000 machines have defective CPU cores returning wrong math, what engineering conclusion follows?",
    "options": [
      "At scale, rare hardware faults and even silent data corruption occur routinely, checksums, redundancy, and software-level fault tolerance become part of normal operations.",
      "Buying slightly more expensive consumer SSDs guarantees zero silent errors forever.",
      "ECC RAM prevents 100% of CPU defects and disk corruption.",
      "Single-node servers never encounter cosmic-ray memory flips."
    ],
    "answerIndex": 0,
    "explanation": "<p>At scale, rare hardware faults and even silent data corruption occur routinely, checksums, redundancy, and software-level fault tolerance become part of normal operations.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Scale turns '1-in-a-million' hardware quirks into 'every Tuesday' events!</p>"
  },
  {
    "id": "ddia_c2_v2",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Very Hard",
    "question": "Why does the <strong>irony of automation</strong> warn that aggressive cluster auto-remediation doesn't eliminate the need for deeply skilled SREs?",
    "options": [
      "Manual SSH scripts scale effortlessly to 100,000 servers.",
      "Automating routine fixes leaves only rare, weird, tightly coupled edge cases for humans, and when automation itself misfires, it is harder to diagnose than manual steps.",
      "Automation always breaks SQL syntax.",
      "Automated systems can never send monitoring alerts."
    ],
    "answerIndex": 1,
    "explanation": "<p>Automating routine fixes leaves only rare, weird, tightly coupled edge cases for humans, and when automation itself misfires, it is harder to diagnose than manual steps.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Balance automation with clear observability and clean manual override controls!</p>"
  },
  {
    "id": "ddia_c2_v3",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Very Hard",
    "question": "Your team keeps two copies of critical data on two drives in the <strong>same server rack</strong>. What subtle assumption fails when a top-of-rack switch dies or a firmware bug hits the same SSD batch at 32,768 hours?",
    "options": [
      "The assumption of independent failures, correlated hardware (shared rack/AZ/power) and correlated firmware/software bugs knock out both replicas simultaneously.",
      "The assumption that disks spin at constant RPM.",
      "The assumption that median latency equals throughput.",
      "The assumption that TLS encrypts disk blocks."
    ],
    "answerIndex": 0,
    "explanation": "<p>The assumption of independent failures, correlated hardware (shared rack/AZ/power) and correlated firmware/software bugs knock out both replicas simultaneously.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Redundancy only protects against <em>independent</em> faults, diversity & AZ separation break correlation!</p>"
  },
  {
    "id": "ddia_c2_v4",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Very Hard",
    "question": "Two architects argue over whether a distributed queue abstraction is 'essential' or 'accidental' complexity. Why is the classic Brooks distinction often criticized in modern DDIA discussions?",
    "options": [
      "Because simplicity can always be measured by counting lines of code objectively.",
      "Because databases never have any essential complexity.",
      "Because Domain-Driven Design eliminates all accidental complexity automatically.",
      "Because the boundary between essential and accidental complexity shifts continuously as tooling and abstractions improve over time."
    ],
    "answerIndex": 3,
    "explanation": "<p>Because the boundary between essential and accidental complexity shifts continuously as tooling and abstractions improve over time.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Focus less on debating labels and more on clean, reusable abstractions that lower cognitive load.</p>"
  },
  {
    "id": "ddia_c2_v5",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Very Hard",
    "question": "Why does the <strong>Post Office Horizon</strong> scandal appear in DDIA Chapter 2's discussion of reliability?",
    "options": [
      "It shows polling is always faster than push.",
      "It demonstrates the catastrophic human cost when legal systems presume software is infallible and silent software bugs corrupt accounting records without reliable auditability.",
      "It proves relational databases should never use JOINs.",
      "It recommends removing backups to simplify evolvability."
    ],
    "answerIndex": 1,
    "explanation": "<p>It demonstrates the catastrophic human cost when legal systems presume software is infallible and silent software bugs corrupt accounting records without reliable auditability.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Silent data corruption is far more devastating than brief visible downtime, never treat computers as infallible!</p>"
  },
  {
    "id": "ddia_c2_v6",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Very Hard",
    "question": "A fast-growing startup wants to architect today for <strong>10,000× current traffic</strong> 'so we never rewrite.' Why does DDIA caution against planning more than ~1 order of magnitude (10×) ahead?",
    "options": [
      "Because simple architectures can never be refactored.",
      "Because horizontal scaling stops working above 10×.",
      "Each ~10× jump reveals new bottlenecks and product needs evolve; building for hypothetical 10,000× scale wastes effort and locks you into rigid, hard-to-change complexity.",
      "Because cloud providers refuse to scale past 10 servers."
    ],
    "answerIndex": 2,
    "explanation": "<p>Each ~10× jump reveals new bottlenecks and product needs evolve; building for hypothetical 10,000× scale wastes effort and locks you into rigid, hard-to-change complexity.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Expect to re-architect per order-of-magnitude growth, optimize for flexibility early, not mythical future scale.</p>"
  },
  {
    "id": "ddia_c2_v7",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Very Hard",
    "question": "A client-side circuit breaker opens after 50% timeouts, stopping retries. Why pair it with a <strong>token bucket / retry budget</strong> rather than relying on retries alone during brownouts?",
    "options": [
      "It explicitly caps total retry amplification (e.g., max 10% overhead) across requests, preventing cascading retry storms even when partial errors linger.",
      "It merges histograms automatically across nodes.",
      "It guarantees zero queueing delay at 100% CPU.",
      "It disables TLS certificates during outages."
    ],
    "answerIndex": 0,
    "explanation": "<p>It explicitly caps total retry amplification (e.g., max 10% overhead) across requests, preventing cascading retry storms even when partial errors linger.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Unbounded retries turn a small brownout into a fleet-wide metastable outage!</p>"
  },
  {
    "id": "ddia_c2_v8",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Very Hard",
    "question": "How do <strong>cloud-native disaggregated storage systems</strong> resemble, yet outperform, legacy <strong>shared-disk (NAS/SAN)</strong> databases?",
    "options": [
      "They store all tables inside local volatile RAM only.",
      "They require manual RAID rebuilding after every SQL query.",
      "Multiple compute nodes share storage conceptually, but the storage tier exposes a DB-specialized API instead of generic POSIX/SAN block locking, avoiding classic contention bottlenecks.",
      "They forbid more than one compute node from reading at once."
    ],
    "answerIndex": 2,
    "explanation": "<p>Multiple compute nodes share storage conceptually, but the storage tier exposes a DB-specialized API instead of generic POSIX/SAN block locking, avoiding classic contention bottlenecks.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Tailored storage APIs beat generic block/file emulation when multiple compute nodes share state.</p>"
  },
  {
    "id": "ddia_c2_v9",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Very Hard",
    "question": "A service averages 40% CPU and low p50, yet users occasionally see <strong>4-second spikes</strong> every minute. Server handler logs show 8 ms execution time. What is the strongest first hypothesis?",
    "options": [
      "A missing Foreign Key constraint inside SQL.",
      "External queueing / runtime pauses outside the handler: GC stop-the-world, OS context switch, TCP retransmission, head-of-line blocking, or NIC output buffering.",
      "The user's monitor refresh rate dropped to 1 Hz.",
      "Arithmetic mean is higher than p99."
    ],
    "answerIndex": 1,
    "explanation": "<p>External queueing / runtime pauses outside the handler: GC stop-the-world, OS context switch, TCP retransmission, head-of-line blocking, or NIC output buffering.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Fast handler + slow client = always hunt for queueing, GC, locks, and network jitter outside the handler!</p>"
  },
  {
    "id": "ddia_c2_v10",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Very Hard",
    "question": "Why does replacing a single <strong>'autoscaling fixes everything'</strong> mantra with selective manual scaling sometimes improve <strong>operability</strong>?",
    "options": [
      "Because predictable workloads cannot run on cloud VMs.",
      "Because autoscaling is illegal under SOC 2 Type 2.",
      "Because manual scaling removes the need for monitoring.",
      "When load is predictable, manual/scheduled scaling avoids unexpected oscillation, cold-start churn, thrashing bugs, and hard-to-debug automated edge cases."
    ],
    "answerIndex": 3,
    "explanation": "<p>When load is predictable, manual/scheduled scaling avoids unexpected oscillation, cold-start churn, thrashing bugs, and hard-to-debug automated edge cases.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Pragmatism beats dogma: automate where variability justifies it, keep predictable systems calm and boring.</p>"
  },
  {
    "id": "ddia_c2_v11",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Very Hard",
    "question": "In naive hybrid mode, <code>EXPLAIN ANALYZE</code> showed Postgres estimating 4 rows when <strong>507,653</strong> existed, and a 3-table Merge Join scanned <strong>557,721 rows</strong> (277.8 ms) before applying <code>LIMIT 50</code>. Which change gave a <strong>570x speedup</strong> with zero new indexes?",
    "options": [
      "Removing the ORDER BY clause so Postgres returns arbitrary rows.",
      "Adding a separate composite index on every single column of alerts.",
      "Rewriting the broadcast subquery with <code>CROSS JOIN LATERAL (... ORDER BY a.created_at DESC LIMIT ?)</code> so the top-50 limit executes per joined key.",
      "Replacing Postgres with a Redis pub/sub channel that drops old alerts."
    ],
    "answerIndex": 2,
    "explanation": "<p>Using <code>CROSS JOIN LATERAL</code> let Postgres push <code>ORDER BY a.created_at DESC LIMIT 50</code> directly into the subquery using the existing index, cutting scanned rows from <strong>557,721</strong> to <strong>50</strong> (<code>277.849 ms</code> down to <code>0.487 ms</code>) and jumping mixed k6 throughput from 42.6 to 8,384 req/s.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Read the actual execution plan before throwing more indexes or hardware at a slow query.</p>",
    "svg": "<svg viewBox=\"0 0 540 76\" width=\"540\" height=\"76\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"10\" width=\"248\" height=\"54\" rx=\"5\" fill=\"#fef2f2\" stroke=\"#a61b1b\" stroke-width=\"1.3\"/><text x=\"134\" y=\"30\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#8b1e1e\">Naive 3-Table Merge Join</text><text x=\"134\" y=\"49\" text-anchor=\"middle\" font-size=\"8.2\" fill=\"#8b1e1e\">557,721 rows → 277.8 ms</text><rect x=\"282\" y=\"10\" width=\"248\" height=\"54\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"1.3\"/><text x=\"406\" y=\"30\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#1c5b2a\">Rewritten Query (?)</text><text x=\"406\" y=\"49\" text-anchor=\"middle\" font-size=\"8.2\" fill=\"#1c5b2a\">50 rows → 0.487 ms (570x!)</text></svg>"
  },
  {
    "id": "ddia_c2_v12",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Very Hard",
    "question": "During a co-located benchmark, JFR's <strong><code>jdk.CPULoad</code></strong> event shows low <code>jvmUser</code> (12%) but very high <code>machineTotal</code> (96%). What is the most accurate diagnosis?",
    "options": [
      "The JVM garbage collector is permanently deadlocked.",
      "Another process on the same host (such as Postgres, a sidecar, or a noisy neighbor) is saturating CPU.",
      "Your Java code is spending 96% of CPU in a tight regex loop.",
      "The network card driver is corrupting TLS packets."
    ],
    "answerIndex": 1,
    "explanation": "<p><code>jvmUser</code> measures CPU consumed by your Java process, while <code>machineTotal</code> reflects the entire host. A wide gap means something outside the JVM (like Postgres executing heavy scans/sorts) is saturating the CPU cores.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always compare process-level metrics against host-level metrics so you don't optimize the wrong tier.</p>"
  },
  {
    "id": "ddia_c3_v1",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Very Hard",
    "question": "An event-sourced billing service stores <code>OrderCharged{usdAmount: 100}</code> and calls a live FX API while building a CAD revenue view. Six months later a replay changes Q1 revenue by 4%. What flaw caused this?",
    "options": [
      "The projection used <code>UNION ALL</code> instead of <code>UNION</code> during aggregation.",
      "The consumer offset was committed before writing the updated SQL materialized view.",
      "Replay read live external FX state instead of snapshotting the rate in the event.",
      "The event log failed to enforce a strict foreign-key constraint on currency codes."
    ],
    "answerIndex": 2,
    "explanation": "<p>Event replay must be <strong>deterministic</strong>. If a projection reads mutable external state (like today's FX rate), rebuilding the view later produces different numbers. Embed the exact rate used at decision time inside the immutable event payload.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Snapshot any external fact that influenced a business decision right inside the event itself.</p>"
  },
  {
    "id": "ddia_c3_v2",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Very Hard",
    "question": "Under GDPR right-to-erasure, a user requests deletion of personal data stored inside a shared immutable event log. Which approach fits, and what trade-off does it carry?",
    "options": [
      "Issue in-place SQL DELETEs against older Kafka segments while pausing consumers.",
      "Truncate the shared event log past the user's oldest offset and rebuild from caches.",
      "Store raw PII in every event header so downstream search indexes can drop rows.",
      "Crypto-shredding via per-user keys (adds key management and harder rebuilds)."
    ],
    "answerIndex": 3,
    "explanation": "<p>Deleting rows from immutable backups and replicas is fragile. Encrypting personal data per-user and destroying the key makes old payloads unreadable, though you must rigorously avoid leaking raw PII into headers/logs and plan for harder state recomputation.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Event sourcing makes erasure harder; design PII boundaries and crypto-shredding before day one, not after an audit.</p>"
  },
  {
    "id": "ddia_c3_v3",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Very Hard",
    "question": "After fixing a bug in an event-sourced order projection, an engineer replays 2 million historical events from offset 0. Suddenly, 2 million customers receive duplicate confirmation emails. What rule was violated?",
    "options": [
      "Side effects (emails, webhooks) were coupled to replay instead of isolated.",
      "Events were stored as JSON documents rather than compact binary Protobuf rows.",
      "The projection rebuilt its SQL read table inside a single read-committed tx.",
      "Historical replay bypassed the command validator before updating the email view."
    ],
    "answerIndex": 0,
    "explanation": "<p>Replaying events is supposed to rebuild derived state cleanly. Coupling non-idempotent external side effects directly into replay consumers turns routine bug fixes into production incidents.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Separate pure projection builders (safe to replay) from side-effect dispatchers (guarded by idempotency keys &amp; live-mode gates).</p>"
  },
  {
    "id": "ddia_c3_v4",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Very Hard",
    "question": "Two separate CQRS projections (a live SQL view and an audit search index) consume account events across partitions with no shared ordering guarantee per account. What subtle bug can emerge?",
    "options": [
      "Both views silently drop identical compensating events during consumer restarts.",
      "Projections apply events in different orders and permanently disagree on balances.",
      "The append-only log overwrites older debit records with newer credit payloads.",
      "Read replicas reject SQL joins whenever JSONB payloads contain mixed schemas."
    ],
    "answerIndex": 1,
    "explanation": "<p>Event sourcing requires every materialized view to observe dependent events in the <strong>exact same order</strong>. If two projections see <code>Debit</code> and <code>Credit</code> (or <code>Overdraft</code> and <code>Refund</code>) in opposite orders, their derived states diverge silently.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Partition by entity key (or use a single ordered log) so every projection applies an entity's events identically.</p>"
  },
  {
    "id": "ddia_c3_v5",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Very Hard",
    "question": "Why do relational databases like Google Spanner (interleaved tables) and Oracle (multi-table index clusters) physically colocate parent and child rows?",
    "options": [
      "To switch from schema-on-write validation to schema-on-read JSON flexibility.",
      "To avoid maintaining secondary indexes on foreign-key columns inside child tables.",
      "To gain contiguous disk locality on parent-child reads while keeping SQL schemas.",
      "To allow variable-length recursive graph queries without WITH RECURSIVE CTEs."
    ],
    "answerIndex": 2,
    "explanation": "<p>Data locality is a <em>physical storage</em> optimization, not exclusive to JSON documents. Interleaving child rows right next to their parent row gives single-seek reads without giving up normalized relational constraints.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Separate logical data model (relational vs. doc) from physical storage layout (colocated vs. split).</p>"
  },
  {
    "id": "ddia_c3_v6",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Very Hard",
    "question": "Trace the event-sourced pipeline below. An accountant spots a duplicate charge on Tuesday. Which action preserves both auditability and projection determinism?",
    "options": [
      "Run a targeted DELETE on event E2 inside the primary log and restart projections.",
      "Patch E2's payload in place from 100 to 0 while keeping the original timestamp.",
      "Add a manual row adjustment directly inside the SQL view without logging an event.",
      "Append compensating event <code>E3: Refunded 100</code> so every view computes net 100."
    ],
    "answerIndex": 3,
    "explanation": "<p>History in an event log is immutable. Appending a compensating reversal event corrects current derived balances across every projection while preserving a truthful audit trail of what actually occurred.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Never erase yesterday's mistake from an event log; append today's correction instead.</p>",
    "svg": "<svg viewBox=\"0 0 560 92\" width=\"560\" height=\"92\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"12\" y=\"20\" width=\"110\" height=\"50\" rx=\"4\" fill=\"#dbeafe\" stroke=\"#003366\"/><text x=\"67\" y=\"42\" text-anchor=\"middle\" font-size=\"8.3\" font-weight=\"700\" fill=\"#003366\">E1: Charged 100</text><text x=\"67\" y=\"56\" text-anchor=\"middle\" font-size=\"7.3\" fill=\"#334155\">immutable</text><rect x=\"142\" y=\"20\" width=\"124\" height=\"50\" rx=\"4\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"204\" y=\"42\" text-anchor=\"middle\" font-size=\"8.3\" font-weight=\"700\" fill=\"#a61b1b\">E2: Charged 100</text><text x=\"204\" y=\"56\" text-anchor=\"middle\" font-size=\"7.3\" fill=\"#7f1d1d\">duplicate mistake</text><rect x=\"286\" y=\"20\" width=\"136\" height=\"50\" rx=\"4\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"1.6\"/><text x=\"354\" y=\"42\" text-anchor=\"middle\" font-size=\"8.3\" font-weight=\"700\" fill=\"#1c5b2a\">E3: Refunded 100</text><text x=\"354\" y=\"56\" text-anchor=\"middle\" font-size=\"7.3\" fill=\"#1c5b2a\">compensating event</text><rect x=\"442\" y=\"20\" width=\"106\" height=\"50\" rx=\"4\" fill=\"#003366\"/><text x=\"495\" y=\"42\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"700\" fill=\"#fcba19\">View Net = 100</text><text x=\"495\" y=\"56\" text-anchor=\"middle\" font-size=\"7.3\" fill=\"#fff\">audit intact</text></svg>"
  },
  {
    "id": "ddia_c3_v7",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Very Hard",
    "question": "Why do financial core systems evaluate specialized <strong>double-entry ledger databases</strong> (like TigerBeetle) instead of plain mutable balance columns?",
    "options": [
      "Balanced debit/credit entries enforce value conservation and clear audit history.",
      "Double-entry ledgers compress historical transaction rows better than Parquet files.",
      "Mutable balance columns cannot participate in standard ACID SQL transactions.",
      "Ledger engines replace currency conversion rules with automatic FX snapshots."
    ],
    "answerIndex": 0,
    "explanation": "<p>Updating <code>balance = balance - 50</code> in place loses history and makes anomalies hard to trace. Double-entry ledgers enforce conservation of value (debits always equal credits) as a first-class data model invariant.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Never store money solely as a mutable balance integer; model balanced immutable entries.</p>"
  },
  {
    "id": "ddia_c3_v8",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Very Hard",
    "question": "An ORM works smoothly at launch, but six months later the team adds heavy analytics rollups, recursive hierarchies, and Postgres <code>JSONB</code> queries. Why does the ORM start fighting them?",
    "options": [
      "ORMs cannot open more than one read-only connection pool to a SQL replica.",
      "ORMs target simple OLTP CRUD and leak on analytics, recursion, and DB features.",
      "Hibernate silently strips composite indexes whenever complex CTEs are executed.",
      "SQL query optimizers ignore statistics hints emitted by ORM-generated queries."
    ],
    "answerIndex": 1,
    "explanation": "<p>ORMs shine for routine OLTP saves and fetches, yet struggle with reporting aggregations, window functions, CTEs, and engine-specific features. Most mature teams use ORMs for writes/CRUD and drop down to explicit SQL for complex reads.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Use an ORM where it saves boilerplate; write honest, explicit SQL whenever the query matters.</p>"
  },
  {
    "id": "ddia_c3_v9",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Very Hard",
    "question": "A platform needs (1) strict double-entry payments, (2) a variable-depth org tree with cycle detection, and (3) nightly ML matrices with 40,000 sparse columns. What is the cleanest instinct?",
    "options": [
      "Keep all three inside MongoDB using nested arrays to avoid cross-system joins.",
      "Model all three in an RDF triple store so one SPARQL endpoint serves every team.",
      "Match each model: SQL/ledger, recursive SQL or graph, and DataFrames/sparse arrays.",
      "Store everything as One Big Table in a columnar warehouse serving live OLTP too."
    ],
    "answerIndex": 2,
    "explanation": "<p>One model can technically emulate another, but awkward emulations (like 40,000 sparse SQL columns or nested JSON for deep hierarchies) fight the engine. Start simple in Postgres where it fits, and split out specialist models when the mismatch becomes painful.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Polyglot persistence is justified by genuine data-model mismatches, never by hype.</p>"
  },
  {
    "id": "ddia_c3_v10",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Very Hard",
    "question": "In Postgres, a recursive CTE walks an org tree that accidentally contains a cycle (<code>A &rarr; B &rarr; A</code>). What happens if you use <code>UNION ALL</code> without a cycle guard?",
    "options": [
      "Postgres detects the repeated row automatically and stops after depth 2.",
      "The query planner rewrites <code>UNION ALL</code> into <code>UNION</code> silently.",
      "Postgres returns only the base anchor rows and logs a non-fatal warning.",
      "It loops indefinitely until hitting a timeout, memory cap, or explicit cycle guard."
    ],
    "answerIndex": 3,
    "explanation": "<p><code>UNION</code> deduplicates visited rows so cycles terminate, while <code>UNION ALL</code> keeps revisiting them forever unless you add an explicit <code>CYCLE</code> clause or track a visited-path array. Graph query engines track traversal semantics natively.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Whenever writing recursive SQL against real-world data, assume cycles exist and guard against them explicitly.</p>"
  },
  {
    "id": "ddia_c4_v1",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Very Hard",
    "question": "Under GDPR erasure requirements, why can physically guaranteeing immediate deletion of a row be harder in an LSM-tree than updating a row in place?",
    "options": [
      "Old copies stay in SSTables until tombstones compact down.",
      "LSM-trees prohibit compaction whenever any user row holds personal text fields.",
      "Bloom filters permanently expose the plaintext value of every deleted key.",
      "SSTables cannot store encryption keys, blocking any crypto-shredding approach."
    ],
    "answerIndex": 0,
    "explanation": "<p>Deleting in an LSM-tree appends a tombstone, leaving older values sitting on disk across upper/lower immutable levels until full compaction reaches them. Timely deletion requires specialized compaction policies or encryption keys.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Logical deletion via tombstone is instant; physical removal waits for compaction unless designed for it.</p>"
  },
  {
    "id": "ddia_c4_v2",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Very Hard",
    "question": "How does a <em>copy-on-write</em> B-tree engine like LMDB achieve crash recovery without maintaining a classic WAL?",
    "options": [
      "It buffers all tree modifications exclusively in battery-backed CPU registers.",
      "New pages write elsewhere; the root swaps atomically.",
      "It appends unsorted CSV rows to disk and rebuilds the whole tree on restart.",
      "It disables OS caching completely so partial page writes cannot happen."
    ],
    "answerIndex": 1,
    "explanation": "<p>Because existing pages are never overwritten in place, a crash halfway through leaves the previous tree snapshot untouched and valid. Once all new pages flush, one atomic root update switches readers cleanly (also helping snapshot isolation).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Copy-on-write trades extra page allocation for lock-free snapshots and crash-safe root swaps.</p>"
  },
  {
    "id": "ddia_c4_v3",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Very Hard",
    "question": "An application stores 100 KB blobs keyed by 16-byte IDs inside a standard LSM-tree and suffers brutal write amplification during compaction. What architectural refinement (used by WiscKey) fixes this?",
    "options": [
      "Raise the Bloom filter allocation from 10 bits/key to 1,000 bits/key.",
      "Disable background compaction entirely and rely on unbounded L0 segments.",
      "Separate large values into a log file; compact only small keys and pointers.",
      "Switch compaction from sequential mergesort to random 4 KiB page overwrites."
    ],
    "answerIndex": 2,
    "explanation": "<p>Compacting tiny keys alongside huge 100 KB values rewrites massive blobs repeatedly for no sorting benefit. Key-value separation keeps SSTables tiny and leaves large values in an append-only value log.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> When values dwarf keys, compacting keys separately slashes write amplification dramatically.</p>"
  },
  {
    "id": "ddia_c4_v4",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Very Hard",
    "question": "A RocksDB service exhibits rock-steady 2 ms p95 latency normally, then suddenly spikes to 800 ms stalls during peak traffic despite low CPU. Which LSM failure mode fits best?",
    "options": [
      "Postgres visibility-map corruption forcing Heap Fetches on every read.",
      "A 500-level B-tree depth explosion from overly long interior boundary keys.",
      "Hash collision inside an in-memory map scanning unindexed 500-byte values.",
      "Compaction lagged writes, filling the memtable (backpressure)."
    ],
    "answerIndex": 3,
    "explanation": "<p>When flush/compaction cannot keep pace with incoming writes, LSM engines apply backpressure, stalling incoming writes (and sometimes reads) until segments drain. Monitoring L0 file count catches this early.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Flat average latency can hide LSM compaction stalls; alert on L0 backlog and p99 spikes.</p>"
  },
  {
    "id": "ddia_c4_v5",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Very Hard",
    "question": "Look at the two 4-level storage designs below. Why does abbreviating boundary keys in <em>interior</em> B-tree pages boost read performance?",
    "options": [
      "More keys fit per page, raising fan-out and cutting depth.",
      "Shorter keys let interior pages skip fsync and bypass the WAL completely.",
      "Abbreviating keys converts random B-tree writes into sequential LSM flushes.",
      "Interior pages become Bloom filters able to answer range queries in 1 hop."
    ],
    "answerIndex": 0,
    "explanation": "<p>Interior pages only need enough prefix bytes to distinguish child ranges. Packing more boundaries into a fixed 8 KiB or 16 KiB page raises branching factor, shrinking tree height and reducing page reads.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Higher branching factor = flatter tree = fewer page reads on every lookup.</p>",
    "svg": "<svg viewBox=\"0 0 560 80\" width=\"560\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"12\" y=\"12\" width=\"260\" height=\"56\" rx=\"5\" fill=\"#fef6df\" stroke=\"#b45309\"/><text x=\"142\" y=\"31\" text-anchor=\"middle\" font-size=\"8.1\" font-weight=\"700\" fill=\"#8f5600\">Full Keys (low branching)</text><text x=\"142\" y=\"48\" text-anchor=\"middle\" font-size=\"7.3\" fill=\"#334155\">8 KiB page fits ~80 keys &rarr; deeper tree</text><rect x=\"288\" y=\"12\" width=\"260\" height=\"56\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/><text x=\"418\" y=\"31\" text-anchor=\"middle\" font-size=\"8.1\" font-weight=\"700\" fill=\"#1c5b2a\">Abbreviated Keys (high branching)</text><text x=\"418\" y=\"48\" text-anchor=\"middle\" font-size=\"7.3\" fill=\"#1c5b2a\">8 KiB page fits ~500 keys &rarr; 3-4 levels</text></svg>"
  },
  {
    "id": "ddia_c4_v6",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Very Hard",
    "question": "A cloud analytics pipeline stores 10 TB of Parquet files in S3. Users ask to add row-level updates/deletes, zero-copy snapshots, and a shared governance catalog for Trino and Spark. Which components complete the architecture?",
    "options": [
      "Replace Parquet with InnoDB heap files and mount S3 over NFSv3.",
      "Add a table format (Iceberg/Delta) plus a REST data catalog (Polaris/Unity).",
      "Put a single PostgreSQL B-tree primary key in front of every S3 byte range.",
      "Move all 10 TB into Redis hashes with async RDB disk snapshots nightly."
    ],
    "answerIndex": 1,
    "explanation": "<p>Modern decoupled analytics splits cleanly: query engines (Trino/Spark) read table metadata from a catalog (Polaris/Unity), resolve valid immutable Parquet files via a table format (Iceberg/Delta), and scan compressed columns from object storage.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Know the four decoupled warehouse layers: engine, catalog, table format, storage format.</p>"
  },
  {
    "id": "ddia_c4_v7",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Very Hard",
    "question": "An engineer creates an <code>INCLUDE</code> covering index on a rapidly updated Postgres table and adds 6 large <code>TEXT</code> columns to eliminate heap fetches. What unintended downside is most likely?",
    "options": [
      "B-tree depth shrinks below 1, disabling all range queries on the primary key.",
      "Autovacuum refuses to mark covering index pages inside the visibility map.",
      "Lower branching factor, huge index bloat, and slower HOT/normal updates.",
      "Postgres silently drops the table's heap file and clusters rows on the index."
    ],
    "answerIndex": 2,
    "explanation": "<p>Packing wide columns into B-tree leaves reduces keys per page, inflates disk/RAM footprint, increases WAL traffic, and can disable Postgres HOT (Heap-Only Tuple) updates when indexed columns change.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Keep covering indexes lean; include only small, stable columns needed on the hottest read.</p>"
  },
  {
    "id": "ddia_c4_v8",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Very Hard",
    "question": "Why does deleting a huge batch of historical rows from a 500 GB production Postgres table rarely warrant running <code>VACUUM FULL</code> during business hours?",
    "options": [
      "<code>VACUUM FULL</code> leaves table bloat unchanged unless run three times in a row.",
      "<code>VACUUM FULL</code> disables WAL logging, risking silent corruption on failover.",
      "<code>VACUUM FULL</code> converts B-tree indexes permanently into unsorted heap files.",
      "It takes an <code>ACCESS EXCLUSIVE</code> lock, blocking all live reads and writes."
    ],
    "answerIndex": 3,
    "explanation": "<p><code>VACUUM FULL</code> rebuilds the entire table file under an exclusive lock, causing downtime on busy production tables. Use regular <code>VACUUM</code>/autovacuum for reuse, or online repack tools (e.g., <code>pg_repack</code>) if you must shrink disk.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Reserve <code>VACUUM FULL</code> for maintenance windows or dev labs; never fire it casually in prod.</p>"
  },
  {
    "id": "ddia_c4_v9",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Very Hard",
    "question": "A multi-tenant SaaS serves 10,000 tiny, strictly isolated customers with low concurrency and no cross-tenant joins. Which storage deployment idea from Chapter 4 fits surprisingly well?",
    "options": [
      "An embedded DB instance per tenant (e.g., SQLite) avoiding network hops.",
      "One giant global HNSW vector graph holding all tenants' SQL rows inline.",
      "A single wide-column HBase table sorted by random JSON payload strings.",
      "One shared memory-only Memcached cluster serving as the system of record."
    ],
    "answerIndex": 0,
    "explanation": "<p>Embedded databases like SQLite or DuckDB run inside your app process against local files with zero network overhead. For tiny, strictly isolated tenants, one embedded DB per tenant simplifies isolation, backups, and migration.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Embedded DBs aren't just for phones; they shine for isolated single-tenant workloads too.</p>"
  },
  {
    "id": "ddia_c4_v10",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Very Hard",
    "question": "A team builds a hybrid search engine for customer help docs needing (a) exact error-code matches like <code>ERR_504</code> and (b) conceptual matches like 'close account' finding 'cancel subscription'. Which combination fits cleanly?",
    "options": [
      "Only a B-tree primary key on document ID and a leading-wildcard LIKE query.",
      "Inverted index (Lucene/GIN) for exact terms + vector index (HNSW/IVF) for meaning.",
      "Only an OLAP data cube precomputing word counts grouped by calendar month.",
      "A single 10-bit Bloom filter replacing both keyword and semantic indexes."
    ],
    "answerIndex": 1,
    "explanation": "<p>Exact codes/typos shine with inverted indexes (and trigrams/fuzzy automata), while paraphrased intent shines with dense floating-point vector embeddings searched via HNSW/IVF. Modern RAG pipelines combine both.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Hybrid search pairs lexical precision (inverted index) with semantic recall (vector index).</p>"
  },
  {
    "id": "ddia_c5_v1",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Very Hard",
    "question": "An engineer edits a live Temporal workflow definition by swapping the order of <code>check_fraud</code> and <code>fetch_profile</code> while older workflows are still in flight. What goes wrong?",
    "options": [
      "Replay expects RPC calls in the logged order and breaks.",
      "Temporal drops the durable log and skips fraud checks.",
      "The broker deletes pending Kafka offsets automatically.",
      "JSON parsing switches all numbers to 32-bit integers."
    ],
    "answerIndex": 0,
    "explanation": "<p>Durable execution logs each step in exact sequence. Reordering activity calls in live code breaks replay determinism for in-flight runs; version new workflow code separately.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Never reorder calls inside an active durable workflow; deploy a new workflow version.</p>"
  },
  {
    "id": "ddia_c5_v2",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Very Hard",
    "question": "Why must a durable payment workflow still pass a unique <em>idempotency key</em> to a third-party card gateway despite using Temporal?",
    "options": [
      "Gateways reject Protobuf payloads missing a random UUID field.",
      "A crash right after charging (before logging) retries the call.",
      "Temporal cannot run deterministic timers on Linux containers.",
      "Idempotency keys compress HTTP headers down to 1-byte varints."
    ],
    "answerIndex": 1,
    "explanation": "<p>There is always a tiny window where the remote card charge succeeded but the worker crashed before recording the result in its log. External idempotency closes that gap.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Durable workflows need idempotent external APIs for true end-to-end safety.</p>"
  },
  {
    "id": "ddia_c5_v3",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Very Hard",
    "question": "A microservice consumes Protobuf events from topic <code>orders</code>, adds a routing header, and republishes to <code>orders-enriched</code>. During a v2 rollout, old v1 consumers silently strip a new v2 field before republishing. How do you prevent this?",
    "options": [
      "Switch from Protobuf to CSV files uploaded via FTP batches.",
      "Set JSON Schema additionalProperties to false across all topics.",
      "Preserve unknown wire fields (or forward raw bytes untouched).",
      "Disable Schema Registry checks until all consumers upgrade."
    ],
    "answerIndex": 2,
    "explanation": "<p>Any intermediary that decodes and re-encodes messages acts like the v1 database rewrite trap. Preserving unknown fields keeps downstream v2 consumers intact.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Pass-through services must retain unknown fields or forward raw envelopes.</p>"
  },
  {
    "id": "ddia_c5_v4",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Very Hard",
    "question": "Look at the RPC timeout timeline below. A client sends <code>POST /charge</code>, receives no reply after 5s, and retries blindly. What is the core distributed flaw?",
    "options": [
      "HTTP POST requests cannot encode UTF-8 strings reliably.",
      "TCP checksums always corrupt packets taking longer than 5s.",
      "Local function calls suffer identical silent retry duplicates.",
      "Timeout is ambiguous; blind retry duplicates."
    ],
    "answerIndex": 3,
    "explanation": "<p>On a timeout, the client cannot distinguish a dropped request from a dropped response. Without an idempotency key, retrying can charge twice.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Timeouts mean 'outcome unknown', never 'definitely failed'.</p>",
    "svg": "<svg viewBox=\"0 0 560 76\" width=\"560\" height=\"76\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"12\" y=\"14\" width=\"118\" height=\"48\" rx=\"4\" fill=\"#eef3f8\" stroke=\"#003366\"/><text x=\"71\" y=\"34\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" fill=\"#003366\">Client</text><text x=\"71\" y=\"48\" text-anchor=\"middle\" font-size=\"6.9\" fill=\"#a61b1b\">timeout after 5s</text><line x1=\"130\" y1=\"28\" x2=\"268\" y2=\"28\" stroke=\"#1c5b2a\" stroke-width=\"1.6\"/><text x=\"199\" y=\"23\" text-anchor=\"middle\" font-size=\"6.9\" font-weight=\"700\" fill=\"#1c5b2a\">POST /charge &rarr; OK!</text><line x1=\"268\" y1=\"48\" x2=\"175\" y2=\"48\" stroke=\"#a61b1b\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"/><text x=\"218\" y=\"60\" text-anchor=\"middle\" font-size=\"6.9\" font-weight=\"700\" fill=\"#a61b1b\">reply lost!</text><rect x=\"272\" y=\"14\" width=\"124\" height=\"48\" rx=\"4\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/><text x=\"334\" y=\"34\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" fill=\"#1c5b2a\">Server</text><text x=\"334\" y=\"48\" text-anchor=\"middle\" font-size=\"6.9\" fill=\"#1c5b2a\">card charged $100</text><rect x=\"410\" y=\"14\" width=\"138\" height=\"48\" rx=\"4\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"479\" y=\"34\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"700\" fill=\"#a61b1b\">Blind retry = $200</text><text x=\"479\" y=\"48\" text-anchor=\"middle\" font-size=\"6.8\" fill=\"#7f1d1d\">needs Idempotency-Key</text></svg>"
  },
  {
    "id": "ddia_c5_v5",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Very Hard",
    "question": "A team compares Avro bytes decoded with a <em>slightly older</em> writer schema vs. the <em>exact</em> writer schema (field types swapped). Why does Avro break loudly or silently?",
    "options": [
      "Zero wire tags means positional bytes misparse into garbage.",
      "Avro throws a strict tag-collision exception before reading.",
      "Avro falls back to parsing raw bytes as Base64-encoded JSON.",
      "Avro automatically queries DNS to locate the missing field."
    ],
    "answerIndex": 0,
    "explanation": "<p>Avro bytes carry no field identifiers or type markers. Misidentifying the writer schema reads wrong byte lengths and misinterprets every subsequent field.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> In Avro, pairing data with the exact writer schema is mandatory.</p>"
  },
  {
    "id": "ddia_c5_v6",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Very Hard",
    "question": "Why do systems exchanging data across unrelated external organizations still heavily favor plain JSON + OpenAPI over Protobuf or Avro?",
    "options": [
      "Protobuf cannot encode Unicode strings outside basic ASCII.",
      "Broad agreement &amp; debuggability outweigh small byte savings.",
      "OpenAPI schemas run 10x faster than gRPC on HTTP/2 links.",
      "JSON forbids floating-point rounding bugs above 64-bit IDs."
    ],
    "answerIndex": 1,
    "explanation": "<p>Cross-org consensus is far harder than saving 30 bytes per call. JSON works in every browser, curl command, and language out of the box.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Internal polyglot hot paths &rarr; gRPC/Protobuf/Avro; public org boundaries &rarr; JSON/OpenAPI.</p>"
  },
  {
    "id": "ddia_c5_v7",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Very Hard",
    "question": "How does a message broker like Apache Kafka differ from a traditional destructive queue (like classic RabbitMQ work queues) when supporting event sourcing?",
    "options": [
      "Kafka deletes every message immediately after the first ACK.",
      "Kafka embeds XML schemas inside every message header byte.",
      "Kafka can retain ordered logs so consumers replay history.",
      "Kafka forbids multiple subscriber groups from reading topics."
    ],
    "answerIndex": 2,
    "explanation": "<p>Traditional queues often discard messages once consumed. Log-based brokers retain ordered events so new projections can replay from offset 0.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Match broker retention to whether you need transient work delivery or replayable history.</p>"
  },
  {
    "id": "ddia_c5_v8",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Very Hard",
    "question": "Why do complex JSON Schema features (remote refs, conditional <code>if/then/else</code>) often hurt evolvability compared to simple Protobuf/Avro schemas?",
    "options": [
      "JSON Schema cannot express simple string or integer types.",
      "JSON Schema forces binary Base64 encoding on all numbers.",
      "PostgreSQL rejects every JSONB column using JSON Schema.",
      "Harder to reason about &amp; verify forward/backward compat."
    ],
    "answerIndex": 3,
    "explanation": "<p>Rich conditional/remote validation rules make automated compatibility checking far harder than Protobuf's or Avro's deliberately simple field-and-type models.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Keep wire schemas simple so compatibility checks stay mechanical and reliable in CI.</p>"
  },
  {
    "id": "ddia_c5_v9",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Very Hard",
    "question": "Why do <em>zero-copy</em> formats like FlatBuffers or Cap'n Proto outperform traditional encoders on latency-sensitive reads?",
    "options": [
      "Wire layout matches RAM layout, skipping decode/copy steps.",
      "They compress text strings with gzip inside network cards.",
      "They skip TCP packets and write directly to browser caches.",
      "They automatically convert JSON objects into B-tree pages."
    ],
    "answerIndex": 0,
    "explanation": "<p>Traditional encoding translates pointer graphs into flat bytes and back. Zero-copy formats read directly from the mapped byte buffer without allocating objects.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Zero-copy trades slightly more rigid APIs for blazing decode-free reads.</p>"
  },
  {
    "id": "ddia_c5_v10",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Very Hard",
    "question": "A legacy Java service uses <code>java.io.Serializable</code> for Redis session caching. The team plans to add a Go microservice that reads those sessions and rolls out zero-downtime updates. What is the cleanest fix?",
    "options": [
      "Compile the Go service inside the JVM using native JNI wrappers.",
      "Move sessions to versioned JSON or Protobuf.",
      "Disable Redis persistence so old Java class graphs never collide.",
      "Wrap Java serialized bytes inside Base64 XML envelopes first."
    ],
    "answerIndex": 1,
    "explanation": "<p>Language-specific serialization traps you inside one runtime, risks CWE-502 bugs, and handles versioning poorly. Cross-language JSON or Protobuf unlocks Go cleanly.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Replace native language serialization at the first sign of multi-language or long-term storage needs.</p>"
  },
  {
    "id": "ddia_c6_v1",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Very Hard",
    "question": "Two clients edit the same wiki document 3 hours apart while both laptops are offline on flights. Under distributed-systems theory, are those two writes <em>concurrent</em>?",
    "options": [
      "No, because 3 hours elapsed between wall clocks.",
      "Yes, because neither knew about the other write.",
      "No, unless both edits arrive in the same millisecond.",
      "Only if both laptops share one geographic region."
    ],
    "answerIndex": 1,
    "explanation": "<p>Concurrency is defined causally (happens-before), not by physical clock overlap: neither operation was aware of or built upon the other.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Two writes hours apart offline are concurrent; physical time is irrelevant.</p>"
  },
  {
    "id": "ddia_c6_v2",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Very Hard",
    "question": "Comparing version vectors <code>{west:1, east:0}</code> and <code>{west:0, east:1}</code> in our local lab, what must the database conclude?",
    "options": [
      "East happened after west; overwrite west silently.",
      "West happened after east; discard east cleanly.",
      "Both writes are concurrent; keep both siblings.",
      "Both vectors are invalid; reject both client writes."
    ],
    "answerIndex": 2,
    "explanation": "<p>Neither vector dominates the other (west is higher in the first, east is higher in the second), so the store preserves both siblings for conflict-free merging.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Component-wise comparison cleanly distinguishes overwrite vs. concurrency.</p>"
  },
  {
    "id": "ddia_c6_v3",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Very Hard",
    "question": "What happens in a version-vector database if a client sends a new <code>PUT</code> <em>without</em> echoing the version vector from a prior read?",
    "options": [
      "The server immediately deletes every older sibling.",
      "The server overwrites only entries from replica 1.",
      "The server switches to strict LWW timestamp mode.",
      "The write stays concurrent, piling up new siblings."
    ],
    "answerIndex": 3,
    "explanation": "<p>Without a prior version vector proving which siblings were read and merged, the server must assume concurrency and keep existing values alongside the new write.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always read-merge-write with the returned causal context in Riak-style stores.</p>"
  },
  {
    "id": "ddia_c6_v4",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Very Hard",
    "question": "Why can't a CRDT or automatic merge algorithm alone enforce a hard rule like <em>'a meeting room cannot be double-booked'</em> across offline multi-leader nodes?",
    "options": [
      "Both leaders can book independently before syncing.",
      "CRDTs only support integer counters, never strings.",
      "Booking records exceed the 256-byte CRDT limit.",
      "Offline nodes cannot compute SHA-256 hash keys."
    ],
    "answerIndex": 0,
    "explanation": "<p>Enforcing global uniqueness or non-overlap requires coordination between nodes before accepting writes; async leaders cannot prevent conflicting inserts blindly.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Hard uniqueness invariants push you back toward single-leader or consensus.</p>"
  },
  {
    "id": "ddia_c6_v5",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Very Hard",
    "question": "Why is monitoring replication staleness structurally harder in <em>leaderless</em> stores than in <em>single-leader</em> stores?",
    "options": [
      "Leaderless stores forbid exposing Prometheus metrics.",
      "There is no single write order or LSN gap to measure.",
      "Anti-entropy erases disk timestamps every 60 seconds.",
      "Quorum writes disable all TCP health-check pings."
    ],
    "answerIndex": 1,
    "explanation": "<p>Single-leader systems subtract each follower's replay LSN from the leader's LSN. Leaderless replicas apply writes in arbitrary orders, leaving only noisy proxies like pending hint counts.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Define measurable SLIs before adopting eventual leaderless systems.</p>"
  },
  {
    "id": "ddia_c6_v6",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Very Hard",
    "question": "Why can a leader-based cluster <em>still</em> trigger an outage during failover even when a fencing script checks for two leaders?",
    "options": [
      "Fencing scripts disable read-only follower queries.",
      "Followers refuse to accept promoted leader traffic.",
      "A buggy check can shut down both leaders at once.",
      "Fencing resets Postgres sequence counters to zero."
    ],
    "answerIndex": 2,
    "explanation": "<p>Poorly guarded STONITH/auto-shutdown logic can misfire during a symmetric partition and power off <em>both</em> candidate leaders, turning split-brain risk into total downtime.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Chaos-test failover fencing; asymmetric checks can kill the whole cluster.</p>"
  },
  {
    "id": "ddia_c6_v7",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Very Hard",
    "question": "How do object-storage-backed databases (like SlateDB) implement safe leader election <em>without</em> running ZooKeeper or etcd?",
    "options": [
      "Polling local DNS TTL caches every five seconds.",
      "Using conditional writes (compare-and-set) on S3.",
      "Broadcasting UDP packets across availability zones.",
      "Hashing server MAC addresses into odd/even buckets."
    ],
    "answerIndex": 1,
    "explanation": "<p>Cloud object stores now offer atomic conditional writes (CAS), letting competing nodes safely agree on a single manifest owner or fence stale writers.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Object-store CAS dramatically shrinks distributed ops footprint.</p>"
  },
  {
    "id": "ddia_c6_v8",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Very Hard",
    "question": "A read-mostly global app sets <code>n = 5, w = 5, r = 1</code> to guarantee zero stale reads with ultra-fast 1-node reads. What availability trap did it just create?",
    "options": [
      "Every single node failure halts ALL database writes.",
      "Every single node failure halts ALL database reads.",
      "Read latency multiplies 5x because of quorum wait.",
      "Version vectors grow infinitely on every GET call."
    ],
    "answerIndex": 0,
    "explanation": "<p><code>w = n = 5</code> means writes require every single replica to respond. One crashed or rebooting node blocks 100% of writes across the entire cluster.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Balance <code>w</code> and <code>r</code> (e.g. 3/3 on 5 nodes) so both reads and writes survive outages.</p>"
  },
  {
    "id": "ddia_c6_v9",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Very Hard",
    "question": "You want multi-region resilience in Cassandra/ScyllaDB with low client latency, so you choose <code>LOCAL_QUORUM</code> instead of global <code>QUORUM</code>. What exact trade-off are you accepting?",
    "options": [
      "Writes block until every overseas region confirms.",
      "Single-zone failures halt all local-region reads.",
      "Cross-region reads may return stale remote writes.",
      "Coordinator nodes skip forwarding writes remotely."
    ],
    "answerIndex": 2,
    "explanation": "<p><code>LOCAL_QUORUM</code> satisfies quorum strictly inside the client's local region (avoiding slow ocean RTTs), meaning writes accepted in another region replicate asynchronously and may look stale temporarily.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Local quorums trade cross-region freshness for fast regional latency.</p>"
  },
  {
    "id": "ddia_c6_v10",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Very Hard",
    "question": "During a follower catch-up outage lasting 4 days on a write-heavy Postgres primary, what severe operational dilemma does the leader face?",
    "options": [
      "Postgres switches itself from B-tree to LSM-tree.",
      "Reads on the leader automatically block forever.",
      "All active indexes silently drop until recovery.",
      "Keep WAL (disk-full risk) or drop it (full restore)."
    ],
    "answerIndex": 3,
    "explanation": "<p>If the primary retains 4 days of WAL (e.g. via replication slot), it risks running out of disk and crashing! If it discards old WAL, the returning follower must rebuild from a backup/snapshot.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Alert on inactive Postgres replication slots and set <code>max_slot_wal_keep_size</code>.</p>"
  },
  {
    "id": "ddia_c7_v1",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Very Hard",
    "question": "During a live shard cutover from Node A to Node B, a smart client still holds a cached routing table pointing to Node A and sends a write. Which mechanism is required to keep data safe?",
    "options": [
      "Letting Node A accept the write and email ops later.",
      "Dropping DNS records for Node B until midnight.",
      "Check an ownership epoch; reject stale writes.",
      "Switching the cluster from hash sharding to modulo N."
    ],
    "answerIndex": 2,
    "explanation": "<p>In-flight requests against the old owner are guaranteed during cutover. Node A must reject (or redirect) stale-epoch writes once ownership transfers to Node B so split-brain updates cannot be silently lost.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Routing caches are always eventually consistent; enforce shard ownership epochs on the storage node itself.</p>"
  },
  {
    "id": "ddia_c7_v2",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Very Hard",
    "question": "A clinical alert platform has 5,000 hospitals (tenants). Most are tiny, 5 are huge, and EU hospitals require strict data residency. What sharding design balances cost, compliance, and whale growth?",
    "options": [
      "Put all 5,000 hospitals in one US-East shard with read replicas.",
      "Create 5,000 separate bare-metal clusters across 50 regions.",
      "Hash by alert timestamp so EU and US writes spread equally.",
      "Region-pinned cells grouping small tenants; split whales inside."
    ],
    "answerIndex": 3,
    "explanation": "<p>Pinning cells to legal regions satisfies residency laws, grouping small tenants avoids 5,000x operational overhead, and sub-sharding whale tenants prevents a single huge customer from saturating one machine.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Real-world multitenant sharding is almost always hybrid: grouped cells by region, plus a split path for whale tenants.</p>"
  },
  {
    "id": "ddia_c7_v3",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Very Hard",
    "question": "An engineer salts every key in a table with 2 random digits (<code>00..99</code>) to 'future-proof against hot spots.' Traffic is 95% reads and 5% writes, and no key is currently hot. What is the real-world impact?",
    "options": [
      "Reads blow up to 100x fan-out with zero write benefit.",
      "Writes become slower while reads drop by 100x.",
      "Both reads and writes speed up linearly across shards.",
      "Consistent hashing automatically strips the salt on reads."
    ],
    "answerIndex": 0,
    "explanation": "<p>Salting is strictly for <em>known write-hot keys</em>. Applying it globally forces every single read in a 95%-read workload to scatter-gather 100 keys and merge them, destroying latency and wasting CPU.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Never pay a permanent 100x read tax to prevent a hypothetical write hot spot.</p>"
  },
  {
    "id": "ddia_c7_v4",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Very Hard",
    "question": "You deploy DynamoDB with a <strong>global secondary index (GSI)</strong>. Right after writing a new order, a read-after-write lookup through the GSI returns 'not found.' Why?",
    "options": [
      "DynamoDB drops GSI writes whenever the partition key is UUID.",
      "DynamoDB updates global secondary indexes asynchronously.",
      "Global secondary indexes never support single-term reads.",
      "Read replicas cannot see writes on hash-range tables."
    ],
    "answerIndex": 1,
    "explanation": "<p>Unlike CockroachDB, TiDB, or YugabyteDB (which update global indexes synchronously using distributed transactions), DynamoDB updates GSIs asynchronously, introducing replication-style lag where immediate reads can be stale.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Know whether your database maintains global secondary indexes via sync distributed transactions or async eventual consistency.</p>"
  },
  {
    "id": "ddia_c7_v5",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Very Hard",
    "question": "Your team runs a 32-shard OLTP cluster with local secondary indexes. Adding a 33rd to 64th shard is proposed to speed up a slow admin search (<code>status='PENDING'</code>). What will actually happen?<div class='svg-wrap'><svg viewBox='0 0 640 92' width='640' height='92' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Tail latency amplification from 56 percent slow at 16 shards to 80.6 percent at 32 shards to 96.2 percent at 64 shards'><rect x='20' y='18' width='180' height='54' rx='6' fill='#fef6df' stroke='#b45309' stroke-width='1.2'/><text x='110' y='40' text-anchor='middle' font-size='8' font-weight='700' fill='#8f5600'>16 shards</text><text x='110' y='56' text-anchor='middle' font-size='7.2' fill='#8f5600'>56.0% slow queries</text><rect x='230' y='18' width='180' height='54' rx='6' fill='#fef6df' stroke='#b45309' stroke-width='1.2'/><text x='320' y='40' text-anchor='middle' font-size='8' font-weight='700' fill='#8f5600'>32 shards</text><text x='320' y='56' text-anchor='middle' font-size='7.2' fill='#8f5600'>80.6% slow queries</text><rect x='440' y='18' width='180' height='54' rx='6' fill='#fef2f2' stroke='#a61b1b' stroke-width='1.3'/><text x='530' y='40' text-anchor='middle' font-size='8' font-weight='700' fill='#a61b1b'>64 shards</text><text x='530' y='56' text-anchor='middle' font-size='7.2' fill='#a61b1b'>96.2% slow queries!</text></svg></div>",
    "options": [
      "p95 latency improves by 50% because each shard holds less data.",
      "The query automatically converts into a global index scan.",
      "Tail latency worsens: P(any slow shard) jumps 80.6% to 96.2%.",
      "Throughput doubles for every non-partition-key filter."
    ],
    "answerIndex": 2,
    "explanation": "<p>With per-shard p95 = 5% slow, doubling from 32 to 64 shards increases the probability that at least one shard is slow from <code>1 - 0.95^32 = 80.6%</code> to <code>1 - 0.95^64 = 96.2%</code>. Fix it by adding a global index, dedicated search/OLAP store, or scoping by partition key.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Never throw more shards at a scatter-gather latency bug without checking the math on tail amplification.</p>"
  },
  {
    "id": "ddia_c7_v6",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Very Hard",
    "question": "A team prepares for a known massive ticket drop (similar to World Cup sales) on a cluster with automatic rebalancing enabled. What is the safest operational plan?",
    "options": [
      "Disable monitoring so alerts do not trigger rebalancing.",
      "Switch from Murmur3 to Java hashCode() for faster CPU.",
      "Wait for automatic splits to fire after traffic peaks.",
      "Pre-split and preemptively rebalance before the event."
    ],
    "answerIndex": 3,
    "explanation": "<p>Manual preemptive rebalancing lets you spread data and warm caches while nodes are calm, avoiding expensive shard splits and cascading rebalance storms during the peak surge.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> For predictable traffic spikes, pre-split and rebalance ahead of time while you have spare I/O headroom.</p>"
  },
  {
    "id": "ddia_c7_v7",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Very Hard",
    "question": "You want to store time-series readings per device, allow fast range scans for one device's last 30 days, AND adapt seamlessly from 10 GB to 100 TB without choosing a fixed shard count. Which key and sharding combo fits best?",
    "options": [
      "Hash-range on device_id, sorted by timestamp.",
      "Key-range sharding on raw timestamp with modulo N nodes.",
      "Fixed 10 shards using random MD5 of the sensor reading.",
      "Global secondary index on timestamp with gossip metadata."
    ],
    "answerIndex": 0,
    "explanation": "<p>Hash-range sharding on <code>device_id</code> spreads live writes evenly across nodes and lets the shard count split adaptively from 10 GB to 100 TB; sorting by <code>timestamp</code> inside each shard keeps single-device 30-day range scans sequential and fast.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Combine hash-range sharding on the entity ID with a sorted clustering column for time-series data that scales unpredictably.</p>"
  },
  {
    "id": "ddia_c7_v8",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Very Hard",
    "question": "Why is a <strong>global secondary index</strong> lookup that returns full rows (not just IDs) still not a single-shard operation?",
    "options": [
      "Global indexes cannot store primary-key record IDs.",
      "IDs come from 1 shard; rows span many shards.",
      "ZooKeeper blocks full-row reads across different zones.",
      "Murmur3 hashes are reversed during the fetch phase."
    ],
    "answerIndex": 1,
    "explanation": "<p>Reading the postings list for one term (like <code>color:red</code>) hits only one global index shard, giving you the list of matching IDs. Unless all needed columns are duplicated inside the index, fetching full records still reads from the primary shards owning those IDs.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> A global index turns a scatter-gather search into a targeted lookup plus primary-shard fetches (or a covering projection).</p>"
  },
  {
    "id": "ddia_c7_v9",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Very Hard",
    "question": "You adopt a fixed-shard database (like Citus or Couchbase) on 6 nodes with heterogeneous hardware: 2 large nodes (2x RAM/CPU) and 4 small nodes. How should you choose the initial shard count and assignment?",
    "options": [
      "Pick 6 shards (1 per node) so every node looks identical.",
      "Pick 7 shards (prime) to block even division across racks.",
      "Use a divisible count (960); give 2x to big nodes.",
      "Assign all shards to the 2 large nodes and idle the 4 small ones."
    ],
    "answerIndex": 2,
    "explanation": "<p>Choosing a shard count with many factors allows clean splits across different cluster sizes, and assigning twice as many whole shards to the 2x hardware nodes matches load to capacity smoothly.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Fixed shards make heterogeneous hardware weighting trivial: assign more shards to bigger machines.</p>"
  },
  {
    "id": "ddia_c7_v10",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Very Hard",
    "question": "Why does gradual per-tenant schema rollout in a multitenant sharded database still carry a subtle engineering trade-off?",
    "options": [
      "Per-tenant shards prohibit adding nullable columns.",
      "It forces all customers to share one global WAL file.",
      "GDPR forbids changing schemas in European regions.",
      "App code handles mixed schema versions."
    ],
    "answerIndex": 3,
    "explanation": "<p>Rolling out migrations one tenant at a time shrinks blast radius, but during the rollout window different shards are on different schema versions, making transactional coordination and app compatibility harder (requiring tools like <code>pg_karnak</code> or dual-version code).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Per-tenant schema rollouts reduce outage risk, provided your application code handles forward and backward schema compatibility.</p>"
  },
  {
    "id": "ddia_c8_v1",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Very Hard",
    "question": "Your payment API uses <code>READ COMMITTED</code> and checks balance in Java before inserting a debit. An attacker sends 50 parallel requests. What fails?",
    "options": [
      "Write skew / double-spending.",
      "Dirty read of uncommitted rows.",
      "WAL checksum corruption on SSD.",
      "Coordinator in-doubt lock leak."
    ],
    "answerIndex": 0,
    "explanation": "<p>This is an ACIDRain-style concurrency attack: parallel transactions pass the balance check before any commits, overdrawing the account.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Enforce balance rules with atomic conditional UPDATE, row locks, or SERIALIZABLE.</p>"
  },
  {
    "id": "ddia_c8_v2",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Very Hard",
    "question": "Inspect this 2PC failure timeline. What is the <strong>only</strong> safe automatic action for DB 1 right now?",
    "svg": "<svg viewBox=\"0 0 640 100\" width=\"640\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"2PC failure timeline showing Coordinator wrote COMMIT, sent COMMIT to DB 2, then crashed before sending to DB 1\"><rect x=\"16\" y=\"10\" width=\"608\" height=\"80\" rx=\"7\" fill=\"#fef2f2\" stroke=\"#a61b1b\" stroke-width=\"1.2\"/><text x=\"320\" y=\"30\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"700\" fill=\"#a61b1b\">Coordinator Logged COMMIT &#8594; Sent COMMIT to DB 2 &#8594; CRASHED</text><rect x=\"44\" y=\"42\" width=\"160\" height=\"34\" rx=\"5\" fill=\"#fef6df\" stroke=\"#b45309\" stroke-width=\"1\"/><text x=\"124\" y=\"63\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"700\" fill=\"#8f5600\">DB 1: voted YES (no msg)</text><rect x=\"240\" y=\"42\" width=\"160\" height=\"34\" rx=\"5\" fill=\"#fef2f2\" stroke=\"#a61b1b\" stroke-width=\"1\"/><text x=\"320\" y=\"63\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"700\" fill=\"#a61b1b\">Coordinator: DOWN</text><rect x=\"436\" y=\"42\" width=\"160\" height=\"34\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"1\"/><text x=\"516\" y=\"63\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"700\" fill=\"#1c5b2a\">DB 2: COMMITTED</text></svg>",
    "options": [
      "Abort after a 30-second timeout.",
      "Wait and hold locks for recovery.",
      "Run a heuristic rollback on DB 1.",
      "Drop DB 2's committed log record."
    ],
    "answerIndex": 1,
    "explanation": "<p>Because DB 2 already committed, unilaterally aborting DB 1 breaks atomicity. DB 1 must wait and hold locks until the coordinator recovers.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> 2PC is blocking precisely because in-doubt participants cannot guess the outcome.</p>"
  },
  {
    "id": "ddia_c8_v3",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Very Hard",
    "question": "Why does a <code>SERIALIZABLE</code> PostgreSQL app experience abort storms on a single global sequence counter?",
    "options": [
      "SSI ignores read-only snapshots.",
      "Postgres runs all SQL on 1 core.",
      "Optimistic conflicts retry hot row.",
      "VACUUM locks the counter forever."
    ],
    "answerIndex": 2,
    "explanation": "<p>High contention on one hot row forces many concurrent optimistic SSI transactions to abort and retry, amplifying load.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Move hot counters to commutative atomic ops or shard/batch updates.</p>"
  },
  {
    "id": "ddia_c8_v4",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Very Hard",
    "question": "Why do database-internal distributed transactions (CockroachDB, TiDB, Spanner) outperform XA 2PC?",
    "options": [
      "They skip writing logs to disk.",
      "They ignore cross-shard conflicts.",
      "They disable all row-level locks.",
      "Replicated coord + direct RPC."
    ],
    "answerIndex": 3,
    "explanation": "<p>Replicating the coordinator via consensus removes the SPOF, and direct shard-to-shard RPCs avoid routing through an app-embedded library.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Homogeneous internal 2PC also integrates deadlock detection and SSI.</p>"
  },
  {
    "id": "ddia_c8_v5",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Very Hard",
    "question": "In VoltDB, sharding scales single-shard writes linearly, yet cross-shard writes plateau around ~1,000/sec. Why?",
    "options": [
      "Shards must run in lockstep.",
      "Java GC pauses every 10 ms.",
      "Stored procs cannot use RAM.",
      "Followers disable TCP buffers."
    ],
    "answerIndex": 0,
    "explanation": "<p>A cross-shard deterministic stored procedure must coordinate lockstep execution across every touched shard, adding network overhead that more nodes cannot fix.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Single-threaded serial engines shine only when data shards cleanly.</p>"
  },
  {
    "id": "ddia_c8_v6",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Very Hard",
    "question": "You want to prevent an external email service from sending duplicates when a DB transaction retries. What fixes it?",
    "options": [
      "Switch Postgres to READ COMMITTED.",
      "Outbox + idempotency key pattern.",
      "Raise max_connections to 5,000.",
      "Use SELECT FOR UPDATE on emails."
    ],
    "answerIndex": 1,
    "explanation": "<p>SMTP does not participate in 2PC. Write the intent inside the DB transaction (outbox) and send/deduplicate asynchronously with an idempotency key.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Keep non-transactional external side effects outside the retry loop.</p>"
  },
  {
    "id": "ddia_c8_v7",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Very Hard",
    "question": "Why does PostgreSQL's <code>VACUUM</code> matter for long-term correctness under MVCC, not just disk space?",
    "options": [
      "It rebuilds foreign-key graphs.",
      "It enables XA deadlock checks.",
      "Prevents txid wraparound.",
      "It converts B-trees into LSMs."
    ],
    "answerIndex": 2,
    "explanation": "<p>PostgreSQL transaction IDs are 32-bit (~4B transactions). Without VACUUM freezing old rows, wraparound would break snapshot visibility.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Monitor oldest transaction age and autovacuum lag on busy Postgres clusters.</p>"
  },
  {
    "id": "ddia_c8_v8",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Very Hard",
    "question": "Under 2PL, an overnight integrity check runs <code>SELECT COUNT(*)</code> on a huge orders table. What happens?",
    "options": [
      "MVCC serves it with zero blocks.",
      "It aborts with SQLSTATE 40001.",
      "It auto-creates a global index.",
      "Shared lock blocks all writes."
    ],
    "answerIndex": 3,
    "explanation": "<p>2PL requires a shared lock covering the scanned rows/table, blocking every concurrent write transaction until the scan finishes.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Run analytics and backups on MVCC snapshots, not under 2PL.</p>"
  },
  {
    "id": "ddia_c8_v9",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Very Hard",
    "question": "When using a conditional write <code>UPDATE t SET v = 'new' WHERE id = 1 AND v = 'old'</code> under MVCC, what subtle rule applies?",
    "options": [
      "WHERE sees newer committed writes.",
      "WHERE runs only on replica nodes.",
      "MVCC skips checking WHERE clauses.",
      "It aborts without returning count."
    ],
    "answerIndex": 0,
    "explanation": "<p>Many MVCC implementations make an exception for <code>UPDATE</code>/<code>DELETE</code> <code>WHERE</code> evaluation so they test the latest committed value instead of a stale snapshot.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always check the affected row count and retry if it returned 0.</p>"
  },
  {
    "id": "ddia_c8_v10",
    "topic": "Ch. 8: Transactions",
    "grade": "Ch. 8 • Very Hard",
    "question": "When a system admin runs a <em>heuristic decision</em> to clear an orphaned XA transaction, what risk do they accept?",
    "options": [
      "Slightly slower B-tree lookups.",
      "Probably breaking atomicity.",
      "Doubling Kafka retention days.",
      "Disabling TLS on client sockets."
    ],
    "answerIndex": 1,
    "explanation": "<p>Unilaterally committing or aborting a prepared participant without the coordinator's decision violates 2PC's promises and can leave nodes inconsistent.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Treat heuristic decisions strictly as last-resort outage recovery.</p>"
  },
  {
    "id": "ddia_c9_v1",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Very Hard",
    "question": "An engineer eliminates GC, threads, sockets, and wall clocks in a DST suite, yet runs still diverge occasionally. What hidden source remains?",
    "options": [
      "Nondeterministic hash-table iteration order or OOM limits",
      "NTP slewing adjusting the simulated monotonic clock by 0.05%",
      "TCP congestion control throttling local loopback buffers",
      "Leap seconds triggering inside the mocked epoch integer"
    ],
    "answerIndex": 0,
    "explanation": "Even single-threaded mocked code can leak nondeterminism via randomized hash seeds, iteration order, or hitting resource limits like OOM/stack overflow. <strong>Architect's Takeaway:</strong> Achieving true determinism requires auditing every data structure and limit."
  },
  {
    "id": "ddia_c9_v2",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Very Hard",
    "question": "In a quorum-replicated system modeled as crash-recovery, a restarted node loses its disk due to firmware failure ('amnesia'). What happens?",
    "options": [
      "Quorums auto-adjust by subtracting the wiped node silently",
      "Quorum safety breaks because a voter forgot writes",
      "Only liveness is affected; safety always remains guaranteed",
      "Fencing tokens automatically restore the lost disk pages"
    ],
    "answerIndex": 1,
    "explanation": "Quorum algorithms assume nodes remember every vote/write they acknowledged on stable storage. Silent loss breaks quorum intersection. <strong>Architect's Takeaway:</strong> Rejoin wiped nodes as brand-new learners/replacements, never with their old voter ID."
  },
  {
    "id": "ddia_c9_v3",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Very Hard",
    "question": "Your team uses a leaderless DB with LWW and client-side wall-clock timestamps across two regions. Clock skew hits 150 ms. What silent failure occurs?",
    "options": [
      "Write latency jumps linearly by 150 ms on every shard",
      "The cluster crashes immediately with a clock-skew fatal error",
      "Slow-clock writes vanish for 150 ms until skew is passed",
      "Reads stall until a Raft majority confirms the NTP epoch"
    ],
    "answerIndex": 2,
    "explanation": "A lagging node's timestamps stay behind a fast node's previously written value until the skew elapses, so updates are silently discarded. <strong>Architect's Takeaway:</strong> Without error alerts on skew, LWW hides data loss behind 200 OK responses."
  },
  {
    "id": "ddia_c9_v4",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Very Hard",
    "question": "A JVM service runs periodic rolling restarts after collecting only young-gen objects and drains traffic before full GCs. Why?",
    "options": [
      "To convert wall-clock timestamps into monotonic epochs safely",
      "To eliminate the need for fencing tokens on shared storage",
      "To satisfy MiFID II 100-microsecond UTC clock regulations",
      "To turn long pauses into planned, hidden outages"
    ],
    "answerIndex": 3,
    "explanation": "Draining requests before GC/restart shifts load to healthy peers and caps tail latency (the 'brief planned outage' pattern). <strong>Architect's Takeaway:</strong> If a runtime cannot eliminate a pause, schedule it off the critical request path."
  },
  {
    "id": "ddia_c9_v5",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Very Hard",
    "question": "How do you prove a newly acquired leaseholder has fenced off every possible zombie before serving reads/writes?",
    "options": [
      "Commit one write carrying the new fencing token to storage",
      "Wait twice the previous lease timeout on a monotonic clock",
      "Ping every old peer until each responds with an HTTP 200",
      "Check ZooKeeper's current zxid without touching storage"
    ],
    "answerIndex": 0,
    "explanation": "Until storage has actually seen and persisted the higher token (e.g., 34), a delayed write carrying token 33 can still slip in first! <strong>Architect's Takeaway:</strong> A fencing token takes effect only once the target store records it."
  },
  {
    "id": "ddia_c9_v6",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Very Hard",
    "question": "Why does a multi-datacenter service built on public-cloud VMs struggle to match landline ISDN's bounded latency?",
    "options": [
      "Cloud NICs lack checksum hardware for Ethernet frame parsing",
      "Dynamic multitenant sharing causes switch and CPU queueing",
      "Public clouds forbid NTP daemons on virtualized Linux guests",
      "BGP peering enforces a minimum 50 ms delay on every packet"
    ],
    "answerIndex": 1,
    "explanation": "Cloud economics depend on high utilization via dynamic resource partitioning (shared switches, links, CPUs), trading bounded latency for lower cost. <strong>Architect's Takeaway:</strong> Architecture must absorb tail jitter rather than assuming static circuits."
  },
  {
    "id": "ddia_c9_v7",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Very Hard",
    "question": "A Byzantine fault-tolerant protocol requires > 2/3 honest nodes (4 nodes tolerate 1 traitor). You deploy the same binary on all 4 nodes. What happens on a deterministic bug?",
    "options": [
      "Three nodes outvote the buggy node and preserve full safety",
      "The protocol automatically rolls back to the prior binary",
      "All four nodes hit the same bug together, defeating BFT",
      "NTP outlier detection isolates the buggy code branch safely"
    ],
    "answerIndex": 2,
    "explanation": "BFT protects against independent faults; identical software deploys share every deterministic bug and security exploit simultaneously. <strong>Architect's Takeaway:</strong> Software diversity (not BFT) is required to tolerate implementation bugs."
  },
  {
    "id": "ddia_c9_v8",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Very Hard",
    "question": "Which shared design principle links Event Sourcing, durable workflows, state machine replication, and DST?",
    "options": [
      "Relying on tight GPS/PTP clock sync across every worker",
      "Eliminating all durable storage in favor of RAM quorums",
      "Using asynchronous UDP multicast to remove tail latency",
      "Using determinism so state can be replayed identically"
    ],
    "answerIndex": 3,
    "explanation": "All four patterns tame distributed nondeterminism by replaying a deterministic sequence of inputs/events to reproduce identical state. <strong>Architect's Takeaway:</strong> Whenever you can make logic deterministic, debugging and replication get dramatically simpler."
  },
  {
    "id": "ddia_c9_v9",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Very Hard",
    "question": "In a single-datacenter network partition, A can reach B and B can reach C, yet A cannot reach C. What breaks if leader election assumes transitivity?",
    "options": [
      "Split views can deadlock elections or cause flapping",
      "TCP automatically routes A's traffic through B at layer 4",
      "The cluster safely merges into a single synchronous circuit",
      "Monotonic clocks drift instantaneously between nodes A and C"
    ],
    "answerIndex": 0,
    "explanation": "Non-transitive partial partitions violate naive reachability assumptions, causing competing nodes to repeatedly disrupt leadership. <strong>Architect's Takeaway:</strong> Test partial/asymmetric partitions explicitly in fault injection, not just clean full splits."
  },
  {
    "id": "ddia_c9_v10",
    "topic": "Ch. 9: Trouble with Distributed Systems",
    "grade": "Very Hard",
    "question": "A high-throughput Java service handles 10k req/s comfortably on a single machine today. Should you split it across 5 microservices to 'prepare for scale'?",
    "options": [
      "Yes, because distributed systems always eliminate tail latency",
      "No, keep single-node simplicity unless HA/latency demands it",
      "Yes, because partial failures are easier to debug than crashes",
      "No, because Java cannot use monotonic clocks inside clusters"
    ],
    "answerIndex": 1,
    "explanation": "As DDIA Chapter 9 concludes, keeping a solvable problem on one machine avoids network faults, clock skew, pauses, and consensus overhead. <strong>Architect's Takeaway:</strong> Distribute for fault tolerance, geographic latency, or hard scale limits, not habit."
  },
  {
    "id": "ddia_c10_v1",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Very Hard",
    "question": "You need a distributed lock service across 500 app servers. Should you run Raft directly across all 500 nodes?",
    "options": [
      "No; outsource locks to a 3- or 5-node coordination service",
      "Yes; 500 voting nodes make quorum commits much faster",
      "Yes; Raft throughput scales linearly with voting node count",
      "No; use multi-leader LWW instead of consensus for locks"
    ],
    "answerIndex": 0,
    "explanation": "Adding voters enlarges the quorum and slows every operation. Run consensus on 3–5 dedicated nodes (etcd/ZooKeeper) and have 500 clients coordinate through them. <strong>Architect's Takeaway:</strong> Consensus scales coordination fan-out via small quorums, not huge ones."
  },
  {
    "id": "ddia_c10_v2",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Very Hard",
    "question": "A consensus-backed DB uses Raft for writes, yet a client reads directly from the leader's local memory without a quorum check. What can go wrong?",
    "options": [
      "Nothing; Raft guarantees an old leader always crashes fast",
      "A partitioned ex-leader can serve stale linearizable reads",
      "The follower log immediately truncates committed writes",
      "Term numbers reset backward to zero on the old leader"
    ],
    "answerIndex": 1,
    "explanation": "If a new leader was elected elsewhere while the old leader stayed paused or partitioned, reading locally returns stale data, breaking linearizability. <strong>Architect's Takeaway:</strong> Linearizable reads need a quorum heartbeat/read-index check (or safe lease)."
  },
  {
    "id": "ddia_c10_v3",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Very Hard",
    "question": "Why does Spanner's TrueTime achieve globally linearizable IDs without a single-node TSO bottleneck?",
    "options": [
      "It routes every write through one master node in Iowa",
      "It disables snapshot isolation across different regions",
      "It commit-waits out bounded clock uncertainty intervals",
      "It uses random tiebreakers whenever two regions collide"
    ],
    "answerIndex": 2,
    "explanation": "Waiting out [earliest, latest] ensures non-overlapping intervals across regions with zero cross-region round trips for timestamp assignment. <strong>Architect's Takeaway:</strong> Tight hardware clocks swap coordination RPCs for short local waits."
  },
  {
    "id": "ddia_c10_v4",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Very Hard",
    "question": "If you have a fault-tolerant linearizable ID generator, why can't you safely build a unique username registry without consensus?",
    "options": [
      "Usernames require 128-bit UUIDv4 storage on every shard",
      "Linearizable IDs can repeat values after a server reboot",
      "SQL UNIQUE indexes only work on single-node databases",
      "A node cannot tell if a silent peer holds a lower ID"
    ],
    "answerIndex": 3,
    "explanation": "Without hearing from every node that might have generated a smaller ID, deciding the winner blocks on any crash. <strong>Architect's Takeaway:</strong> Enforcing hard uniqueness needs consensus (or CAS), not just ordered IDs."
  },
  {
    "id": "ddia_c10_v5",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Very Hard",
    "question": "How can you turn a fault-tolerant linearizable CAS register (initially null) into single-value consensus?",
    "options": [
      "Each node runs CAS(null, proposal); stored value wins",
      "Each node increments the register using fetch-and-add",
      "Each node overwrites the register with its wall clock",
      "Each node reads the register twice and keeps the min"
    ],
    "answerIndex": 0,
    "explanation": "Exactly one CAS from null succeeds; every node sees the winning non-null value and decides it permanently. <strong>Architect's Takeaway:</strong> CAS and single-value consensus are directly interchangeable."
  },
  {
    "id": "ddia_c10_v6",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Very Hard",
    "question": "In a cross-region consensus setup with high WAN jitter, why can too-short election timeouts destroy availability?",
    "options": [
      "They shrink the quorum from majority to unanimity",
      "Constant false elections starve useful log appends",
      "They convert Raft automatically into leaderless EPaxos",
      "They permanently corrupt ZooKeeper ephemeral nodes"
    ],
    "answerIndex": 1,
    "explanation": "Excessive jitter triggers spurious elections continuously, leaving the cluster busy electing leaders instead of processing writes. <strong>Architect's Takeaway:</strong> Size election timeouts well above observed WAN tail jitter."
  },
  {
    "id": "ddia_c10_v7",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Very Hard",
    "question": "A Dynamo-style leaderless store enables synchronous read repair on reads AND reads a quorum before every write using logical timestamps. Can it now offer linearizable CAS?",
    "options": [
      "Yes, because synchronous read repair implies consensus",
      "Yes, as long as NTP keeps skew below 5 milliseconds",
      "No; linearizable CAS still requires a consensus protocol",
      "No; only single-shard B-tree stores can support CAS"
    ],
    "answerIndex": 2,
    "explanation": "Quorum read-repair + pre-write read can achieve linearizable Read/Write registers, but atomic read-modify-write CAS still requires consensus. <strong>Architect's Takeaway:</strong> Do not approximate distributed CAS on leaderless quorums."
  },
  {
    "id": "ddia_c10_v8",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Very Hard",
    "question": "Why is using consensus-backed linearizable reads for microservice service discovery often considered overkill?",
    "options": [
      "IP addresses require strong serializable multi-key txns",
      "Service registries cannot run on 3-node etcd clusters",
      "DNS forbids caching TTL values shorter than one hour",
      "Discovery favors speed and availability; stale cache is OK"
    ],
    "answerIndex": 3,
    "explanation": "If a cached IP is dead, the client simply retries and refreshes; making every lookup wait on a quorum hurts availability and latency unnecessarily. <strong>Architect's Takeaway:</strong> Cache discovery aggressively via TTL or observers."
  },
  {
    "id": "ddia_c10_v9",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Very Hard",
    "question": "What happens in a Raft cluster of 5 nodes if a network partition isolates 2 nodes (including the old leader) from the other 3?",
    "options": [
      "The 3-node side elects a new term leader; 2-node halts",
      "Both sides elect leaders and merge logs automatically",
      "All 5 nodes shut down to protect safety invariants",
      "The 2-node side keeps serving writes with the old leader"
    ],
    "answerIndex": 0,
    "explanation": "Only the majority side (3 of 5) can form a quorum; the minority side (2 of 5) cannot append new entries or confirm leadership. <strong>Architect's Takeaway:</strong> Minority isolation halts progress while preserving safety."
  },
  {
    "id": "ddia_c10_v10",
    "topic": "Ch. 10: Consistency & Consensus",
    "grade": "Very Hard",
    "question": "A sharded strongly consistent DB uses one Raft log per shard rather than one global log. What is the main trade-off?",
    "options": [
      "Single-shard reads lose linearizability completely",
      "Throughput scales, but cross-shard txns need extra sync",
      "Each shard can no longer elect leaders automatically",
      "Fencing tokens stop increasing within individual shards"
    ],
    "answerIndex": 1,
    "explanation": "Per-shard consensus logs scale independently for single-shard operations, while cross-shard snapshots/serializable txns require extra coordination (e.g., 2PC/TrueTime). <strong>Architect's Takeaway:</strong> Keep hot transactions single-shard whenever possible."
  },
  {
    "id": "ddia_c11_v1",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Very Hard",
    "question": "An e-commerce batch job fails 95% through a 3-hour run because one reducer task hit a preempted spot VM. What happens in Spark vs. naive custom scripts?",
    "options": [
      "Spark reruns lost partitions; script restarts",
      "Spark wipes all HDFS input shards and aborts cleanly",
      "Spark promotes an S3 observer to replace the reducer",
      "Naive script automatically saves lineage checkpoints"
    ],
    "answerIndex": 0,
    "explanation": "Spark tracks DAG lineage to recompute only the affected partition/task, avoiding wasting 3 hours of completed parallel work. <strong>Architect's Takeaway:</strong> Fine-grained retry is what makes spot instances viable."
  },
  {
    "id": "ddia_c11_v2",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Very Hard",
    "question": "In a petabyte sort-merge join keyed by user_id, 99 reducers finish in 2 minutes while 1 reducer runs for 2 hours. What is the likeliest cause?",
    "options": [
      "NameNode ran out of 4 KB ext4 inodes on the worker",
      "Key skew routed huge traffic (e.g., null) to 1 task",
      "Secondary sort reversed the user profile record order",
      "MapReduce skipped the implicit sort stage on that key"
    ],
    "answerIndex": 1,
    "explanation": "Hash partitioning sends every record with the same key (like null or a viral celebrity) to one reducer, creating severe stragglers. <strong>Architect's Takeaway:</strong> Fix skew via salting, broadcast joins, or splitting hot keys."
  },
  {
    "id": "ddia_c11_v3",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Very Hard",
    "question": "Why does calling an internal search/recommendation store via a 'hybrid' model (like LinkedIn Venice) beat pure bulk-swap alone?",
    "options": [
      "It eliminates the need for any Kafka or batch storage",
      "It disables all-or-nothing atomicity for faster loads",
      "It blends atomic batch swaps with incremental updates",
      "It runs PageRank inside the browser using WebAssembly"
    ],
    "answerIndex": 2,
    "explanation": "Pure bulk-swap refreshes datasets atomically but lags between runs; hybrid stores accept both full batch bootstraps and streaming updates. <strong>Architect's Takeaway:</strong> Use hybrid ingestion when you need both rebuilds and freshness."
  },
  {
    "id": "ddia_c11_v4",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Very Hard",
    "question": "Your team writes 100 MB of batch output to S3 and calls list on s3://bucket/out/2025/04/01 after deleting all child objects. What happens?",
    "options": [
      "S3 returns an empty directory inode with 0 bytes",
      "S3 throws a POSIX ENOTEMPTY filesystem exception",
      "S3 automatically recreates a backup snapshot folder",
      "Prefix vanishes without a zero-byte marker"
    ],
    "answerIndex": 3,
    "explanation": "Object stores have no empty directories; deleting all keys under a prefix removes it from listings unless a placeholder object exists. <strong>Architect's Takeaway:</strong> Never depend on empty folder existence in S3-based DAG triggers."
  },
  {
    "id": "ddia_c11_v5",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Very Hard",
    "question": "How does a framework like Daft accelerate mixed laptop-to-cluster DataFrame workflows without heavy serialization copies?",
    "options": [
      "Shares Apache Arrow across client and server",
      "Serializes every DataFrame row to JSON over HTTP/1.1",
      "Runs a local HDFS NameNode inside every Jupyter cell",
      "Forces all computation onto a single Pandas thread"
    ],
    "answerIndex": 0,
    "explanation": "Apache Arrow gives a unified columnar memory layout shared seamlessly between local and distributed execution. <strong>Architect's Takeaway:</strong> Zero-copy columnar standards shrink the dev-to-cluster gap."
  },
  {
    "id": "ddia_c11_v6",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Very Hard",
    "question": "Why is optimal cluster scheduling for hundreds of multi-resource batch jobs solved with heuristics (FIFO/DRF/bin-packing) instead of exact optimization?",
    "options": [
      "Schedulers lack access to etcd cluster CPU metadata",
      "Exact optimal allocation is NP-hard and too slow",
      "Kubernetes forbids running more than one scheduler",
      "Linux cgroups cannot limit both memory and CPU"
    ],
    "answerIndex": 1,
    "explanation": "Multi-dimensional resource packing across arriving jobs is NP-hard, so schedulers use fast heuristics balancing fairness and utilization. <strong>Architect's Takeaway:</strong> Good-enough fast scheduling beats theoretically optimal delays."
  },
  {
    "id": "ddia_c11_v7",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Very Hard",
    "question": "Which data governance shift lets product teams own their own batch ETL pipelines safely rather than bottlenecking one central data team?",
    "options": [
      "Allowing direct ad hoc writes to production OLTP DBs",
      "Disabling schema checks inside Parquet lakehouse files",
      "Data mesh and data contracts with shared SQL engines",
      "Replacing Airflow DAGs with manual SSH cron scripts"
    ],
    "answerIndex": 2,
    "explanation": "Data mesh, data contracts, and unified SQL engines (SparkSQL, Trino, DuckDB) standardize safe publishing across teams. <strong>Architect's Takeaway:</strong> Clear contracts scale organizational data pipelines safely."
  },
  {
    "id": "ddia_c11_v8",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Very Hard",
    "question": "Why does a 1-byte correction in an input file often hurt efficiency in pure batch pipelines?",
    "options": [
      "Object stores refuse to overwrite files under 1 KB",
      "Sorting algorithms fail on single-byte differences",
      "MapReduce corrupts Parquet dictionary headers",
      "Jobs typically reprocess the entire bounded input"
    ],
    "answerIndex": 3,
    "explanation": "Classic batch treats the whole dataset as one immutable input and recomputes from scratch; stream processing (Ch. 12) handles incremental deltas. <strong>Architect's Takeaway:</strong> Partition by date or move to streaming when delta cost dominates."
  },
  {
    "id": "ddia_c11_v9",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Very Hard",
    "question": "In a large batch pipeline, how does the 'BSP / Pregel' model execute iterative graph algorithms like PageRank?",
    "options": [
      "Rounds propagate state along edges until convergence",
      "Loads the whole graph into one single-threaded dict",
      "Converts edges into REST calls inside an Airflow DAG",
      "Deletes visited vertices from HDFS after every hop"
    ],
    "answerIndex": 0,
    "explanation": "Bulk synchronous parallel (BSP / Pregel) iteratively passes messages between adjacent vertices in supersteps (Giraph, GraphX, Gelly). <strong>Architect's Takeaway:</strong> Use graph-native batch models instead of deeply nested SQL self-joins."
  },
  {
    "id": "ddia_c11_v10",
    "topic": "Ch. 11: Batch Processing",
    "grade": "Very Hard",
    "question": "Why do specialized AI batch frameworks like Ray, Flyte, and Kubeflow complement traditional SQL/Spark engines for LLM training?",
    "options": [
      "SQL engines cannot read Parquet files stored on S3",
      "They handle GPUs, multimodal prep, and PyTorch flows",
      "They eliminate the need for object storage durability",
      "They replace Ethernet with ISDN circuit switching"
    ],
    "answerIndex": 1,
    "explanation": "LLM prep/training mixes HTML cleaning, dedup, tokenization, embeddings, GPU scheduling, and PyTorch/XGBoost integrations. <strong>Architect's Takeaway:</strong> Match your orchestrator to compute shape (SQL vs. GPU/AI)."
  },
  {
    "id": "ddia_c12_v1",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Very Hard",
    "question": "Your stream consumer writes to Postgres idempotently by storing the Kafka offset alongside each row. What extra safeguard do you need on failover?",
    "options": [
      "Fencing token blocking paused old consumers",
      "Disabling PostgreSQL WAL fsync during consumer lag",
      "Switching Kafka partitions from append-only to UDP",
      "Dropping consumer group offsets every five minutes"
    ],
    "answerIndex": 0,
    "explanation": "A zombie consumer waking from GC could overwrite newer offset state unless fenced out on failover. <strong>Architect's Takeaway:</strong> Idempotent offset checks still require deterministic order and fencing."
  },
  {
    "id": "ddia_c12_v2",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Very Hard",
    "question": "A high-churn table receives 1M updates/day on 10,000 rows and is regulated by GDPR right-to-erasure. What makes naive forever-immutable logs painful?",
    "options": [
      "Immutable logs prevent adding secondary SQL indexes",
      "Logs bloat; erasure needs excision or keys",
      "Kafka cannot store rows smaller than 1 MB payloads",
      "Compaction disables consumer offset tracking forever"
    ],
    "answerIndex": 1,
    "explanation": "High update churn inflates storage/GC overhead, and legal erasure requires rewriting history (excision) or crypto-shredding keys. <strong>Architect's Takeaway:</strong> Audit retention & deletion requirements before committing to forever logs."
  },
  {
    "id": "ddia_c12_v3",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Very Hard",
    "question": "In a stream–stream join tracking search-to-click CTR, a click arrives 20 seconds BEFORE its search event due to network jitter. What must the join operator do?",
    "options": [
      "Drop the click because searches always arrive first",
      "Force a synchronous sort-merge across the whole log",
      "Buffer both streams and query the other index",
      "Embed the search result inside the browser cookie"
    ],
    "answerIndex": 2,
    "explanation": "Indexing both event streams by session_id within the join window handles out-of-order arrivals and still emits unclicked searches on expiry. <strong>Architect's Takeaway:</strong> Symmetric stateful buffering absorbs stream jitter."
  },
  {
    "id": "ddia_c12_v4",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Very Hard",
    "question": "You want to rebuild a brand-new Elasticsearch index while live traffic runs, without adding load to Postgres or risking downtime. Which architecture fits best?",
    "options": [
      "Dual-write directly to both old and new indexes",
      "Run pg_dump nightly and lock writes during import",
      "Poll Postgres every 10 ms from 50 worker threads",
      "Replay a log-compacted CDC topic from offset 0"
    ],
    "answerIndex": 3,
    "explanation": "A compacted CDC topic lets a new consumer build the new view side-by-side at its own pace without touching Postgres or disrupting readers. <strong>Architect's Takeaway:</strong> Side-by-side derivation beats risky in-place migrations."
  },
  {
    "id": "ddia_c12_v5",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Very Hard",
    "question": "A 20 TB hard drive sustains 250 MB/s sequential writes in a Kafka broker. Roughly how long can it buffer messages at full write saturation before evicting old segments?",
    "options": [
      "About 22 hours at full write saturation",
      "About 22 minutes before disk space runs out",
      "About 6 months regardless of write throughput",
      "About 90 seconds unless tiered storage is off"
    ],
    "answerIndex": 0,
    "explanation": "20 TB / 250 MB/s ≈ 80,000 seconds ≈ 22 hours at max speed; real-world write rates give days or weeks of recovery runway. <strong>Architect's Takeaway:</strong> Disk-backed ring buffers buy huge operational breathing room."
  },
  {
    "id": "ddia_c12_v6",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Very Hard",
    "question": "Why does an engineer say 'using HyperLogLog in Flink proves stream processing is approximate'? What is wrong with that claim?",
    "options": [
      "HyperLogLog only works in batch MapReduce jobs",
      "Approximation is optional; exact streams work fine",
      "Flink forbids exact counting inside tumbling windows",
      "Stream brokers drop 1% of packets by design always"
    ],
    "answerIndex": 1,
    "explanation": "Probabilistic algorithms (HyperLogLog, Bloom filters) are just memory-saving optimizations; stream engines compute exact results whenever you pay for state. <strong>Architect's Takeaway:</strong> Do not confuse an optimization with a property of streams."
  },
  {
    "id": "ddia_c12_v7",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Very Hard",
    "question": "A product team runs an event-sourced CQRS system. Users update their profile, refresh immediately, and complain the change didn't save. What caused it?",
    "options": [
      "Log compaction erased the newly appended event",
      "The single-shard consumer ran out of fencing tokens",
      "Async read-view lag hid the newly written event",
      "Outbox tables cannot share a local transaction"
    ],
    "answerIndex": 2,
    "explanation": "CQRS read views consume the event log asynchronously, causing read-your-own-writes lag unless mitigated (e.g., wait for offset or read own-write route). <strong>Architect's Takeaway:</strong> Async derivation always brings eventual-read UX trade-offs."
  },
  {
    "id": "ddia_c12_v8",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Very Hard",
    "question": "How does Debezium take an initial consistent snapshot of a live 10 TB database without holding long locks or missing updates?",
    "options": [
      "Stops all OLTP traffic until the copy finishes",
      "Reads random rows without recording any log offset",
      "Uses UDP multicast to duplicate table pages live",
      "Ties snapshot to a log position via watermarking"
    ],
    "answerIndex": 3,
    "explanation": "Matching the snapshot to a known WAL/binlog offset (DBLog watermarking) lets CDC seamlessly replay changes committed during the snapshot. <strong>Architect's Takeaway:</strong> Offset-anchored snapshots keep zero-downtime bootstrapping safe."
  },
  {
    "id": "ddia_c12_v9",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Very Hard",
    "question": "Why does Spark Streaming's microbatching implicitly impose a window constraint that Flink's barrier checkpointing avoids?",
    "options": [
      "Microbatches create ~1 s processing-time buckets",
      "Flink discards state after every single message",
      "Spark cannot aggregate across multiple partitions",
      "Flink only supports tumbling windows over 1 hour"
    ],
    "answerIndex": 0,
    "explanation": "Microbatching slices streams into fixed-duration mini-batches, tying visibility delay and default windowing to batch size unless state carries over. <strong>Architect's Takeaway:</strong> Barrier snapshots decouple fault tolerance from window size."
  },
  {
    "id": "ddia_c12_v10",
    "topic": "Ch. 12: Stream Processing",
    "grade": "Very Hard",
    "question": "An architectural review proposes replacing an entire Kafka stream pipeline with Akka actors to 'simplify streaming'. What key risk stands out?",
    "options": [
      "Actors cannot run on multi-core JVM machines",
      "Actors are ephemeral 1-to-1 with no durable log",
      "Kafka forbids acyclic multi-stage data pipelines",
      "Akka requires PostgreSQL triggers for messaging"
    ],
    "answerIndex": 1,
    "explanation": "Actor frameworks manage concurrency with often ephemeral, cyclic 1-to-1 messages and may drop messages on crash without extra persistence/retry layers. <strong>Architect's Takeaway:</strong> Actors excel at concurrent compute; logs excel at durable dataflow."
  },
  {
    "id": "ddia_c13_v1",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Very Hard",
    "question": "You design a global multi-region app needing sub-100ms local writes and zero lost money, while accepting occasional overdraft fees. Which architecture hits that sweet spot?",
    "options": [
      "Single-leader synchronous 2PC across all three continents",
      "Federated SQL queries joining live OLTP tables on demand",
      "Fire-and-forget UDP events with no deduplication keys",
      "Regional logs + strict idempotent integrity checks"
    ],
    "answerIndex": 3,
    "explanation": "Because overdraft fees act as compensating transactions for a loose balance constraint, async regional event logs with idempotent dedup preserve integrity without cross-ocean locks. <strong>Architect's Takeaway:</strong> Reserve global coordination strictly for irreversible invariants."
  },
  {
    "id": "ddia_c13_v2",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Very Hard",
    "question": "An architect claims: 'We switched to serializable transactions on Postgres, so duplicate charges and data corruption are now impossible.' What is the flaw?",
    "options": [
      "End-to-end bugs, retries, and app errors sit outside ACID",
      "PostgreSQL serializable isolation disables UNIQUE indexes",
      "Serializable mode only protects read-only analytical views",
      "Write-ahead logs cannot replay transactions across restarts"
    ],
    "answerIndex": 0,
    "explanation": "By the end-to-end argument, ACID cannot stop a client from retrying a timed-out POST as a new transaction, nor stop buggy app logic from writing wrong values or corrupting state. <strong>Architect's Takeaway:</strong> Database guarantees never excuse skipping end-to-end safeguards."
  },
  {
    "id": "ddia_c13_v3",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Very Hard",
    "question": "In a stream-based payment architecture, how is synchronous user confirmation decoupled from internal payment correctness?",
    "options": [
      "Skip balance checks and debit accounts purely asynchronously",
      "Reserve atomically on payer shard; client watches outcome",
      "Run a second parallel DB solely for synchronous balance reads",
      "Hold a distributed XA lock until the browser finishes rendering"
    ],
    "answerIndex": 1,
    "explanation": "Integrity is decided inside the payer shard's sequential log processing; waiting for the Approved/Declined output event only informs the user without holding cross-shard locks. <strong>Architect's Takeaway:</strong> Decouple waiting for an answer from guaranteeing correctness."
  },
  {
    "id": "ddia_c13_v4",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Very Hard",
    "question": "A startup with 12k active users runs 1 Postgres instance comfortably at p99 8ms, yet proposes Kafka + Debezium + Flink + Elasticsearch + Trino now for 'future scale.' What is the strongest engineering critique?",
    "options": [
      "Kafka cannot integrate with PostgreSQL logical replication",
      "Trino only queries flat CSV files stored on local laptops",
      "Unbundling adds ops overhead without a proven workload gap",
      "Postgres lacks B-tree indexes for primary key lookups"
    ],
    "answerIndex": 2,
    "explanation": "Unbundling is justified only when no single tool meets your workload. Deploying five distributed systems prematurely creates steep ops cost and failure surface for zero current gain. <strong>Architect's Takeaway:</strong> Earn complexity; premature unbundling is premature optimization."
  },
  {
    "id": "ddia_c13_v5",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Very Hard",
    "question": "When reprocessing historical purchase events joined against an exchange-rate stream, which subtle bug silently corrupts past revenue totals?",
    "options": [
      "Replaying events in strict partition offset order",
      "Using immutable append-only output files in S3",
      "Deduplicating repeated purchase IDs inside the sink",
      "Joining old events with today's rate table"
    ],
    "answerIndex": 3,
    "explanation": "Stream-table joins are time-dependent: joining a 2024 purchase against today's mutable rate table yields wrong numbers unless you join against the historical rate valid at purchase time. <strong>Architect's Takeaway:</strong> Time-dependent joins require versioned history to replay accurately."
  },
  {
    "id": "ddia_c13_v6",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Very Hard",
    "question": "A multishard fraud detector must combine reputation scores from sharded IP, email, billing, and shipping datasets for every order. How does stream processing execute this without a monolithic DB?",
    "options": [
      "Route the query event through sequential copartitioned joins",
      "Copy every reputation table into each browser's local RAM",
      "Scan all four sharded tables completely on every checkout",
      "Lock all four clusters under one cross-vendor XA transaction"
    ],
    "answerIndex": 0,
    "explanation": "Treating the query as an event lets stream operators repartition and join it across differently sharded reputation tables using existing routing infrastructure (a multishard dataflow join). <strong>Architect's Takeaway:</strong> Treating queries as events generalizes distributed RPC joins."
  },
  {
    "id": "ddia_c13_v7",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Very Hard",
    "question": "Your team says 'We use end-to-end TLS and S3 server-side checksums, so our derived ledger cannot silently corrupt.' What risk remains unaddressed?",
    "options": [
      "Network routers still reorder TLS packets mid-connection",
      "App bugs or DB defects writing valid-checksum bad values",
      "Merkle trees automatically revoke valid TLS certificates",
      "S3 objects lose durability whenever read twice per day"
    ],
    "answerIndex": 1,
    "explanation": "Transport and storage checksums faithfully preserve whatever bytes your software wrote, including bad values caused by logic bugs or rare database engine defects. <strong>Architect's Takeaway:</strong> Only continuous end-to-end semantic auditing catches logic-level corruption."
  },
  {
    "id": "ddia_c13_v8",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Very Hard",
    "question": "Why does an organization running continuous end-to-end integrity audits actually ship features faster over time?",
    "options": [
      "Fast corruption detection cuts fear of safe migrations",
      "Audits replace the need for all automated unit tests",
      "Integrity checks remove database replication lag fully",
      "Auditing lets teams drop primary key UNIQUE constraints"
    ],
    "answerIndex": 0,
    "explanation": "Just like strong automated tests, continuous end-to-end integrity checks catch silent bugs quickly before wide damage spreads, giving engineers confidence to evolve schemas and tools safely. <strong>Architect's Takeaway:</strong> Confidence through verification accelerates safe change."
  },
  {
    "id": "ddia_c13_v9",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Very Hard",
    "question": "An engineering lead proposes: 'Every single table mutation in our app must pass through one global Raft log to guarantee total order across 40 microservices.' What practical wall hits first?",
    "options": [
      "Raft cannot elect a new leader after a single crash",
      "Global consensus caps scale and adds WAN delay",
      "Microservices cannot read JSON messages over HTTP/2",
      "Append-only logs forbid storing immutable audit records"
    ],
    "answerIndex": 1,
    "explanation": "Total order broadcast is equivalent to consensus: forcing unrelated events through one global leader creates a throughput ceiling and cross-datacenter latency bottleneck. <strong>Architect's Takeaway:</strong> Only order events that genuinely share a causal dependency or conflict."
  },
  {
    "id": "ddia_c13_v10",
    "topic": "Ch. 13: Philosophy of Streaming Systems",
    "grade": "Very Hard",
    "question": "In the 'apology trade-off' framing, why is reducing inconsistency apologies all the way to zero usually the wrong goal?",
    "options": [
      "Eventual consistency permanently deletes audit log rows",
      "Users always prefer duplicate charges over slow pages",
      "Rigid locks cut uptime and spike outage apologies",
      "Synchronous coordination lowers cross-region bandwidth"
    ],
    "answerIndex": 2,
    "explanation": "Strict global coordination cuts inconsistency apologies but reduces performance and availability during partitions, increasing outage apologies. The goal is balancing both to the best business sweet spot. <strong>Architect's Takeaway:</strong> Total apologies never hit zero; optimize the combined cost."
  },
  {
    "id": "ddia_c14_v1",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Very Hard",
    "question": "A healthcare AI team wants to pool anonymized patient data to improve rare-disease diagnostics, yet patients fear insurance denial if re-identified. Which engineering posture balances both goals?",
    "options": [
      "Hide data sharing inside dense signup terms of service",
      "Dump raw unencrypted records into a public research bucket",
      "Ban all medical research data analysis permanently",
      "Purpose-bound access, strong governance, and user choice"
    ],
    "answerIndex": 3,
    "explanation": "Medical analytics offers real life-saving potential, yet requires explicit patient choice, strict purpose binding, minimal retention, and enforceable protections against insurance/employer misuse. <strong>Architect's Takeaway:</strong> Good governance unlocks social value without stealing autonomy."
  },
  {
    "id": "ddia_c14_v2",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Very Hard",
    "question": "Your organization wants to ship an automated tenant-screening score replacing human reviewers. What minimum architectural safeguards make this defensible?",
    "options": [
      "Subgroup audits, reason codes, human appeals",
      "Drop the race column and optimize purely for profit",
      "Encrypt the model weights so nobody can inspect them",
      "Auto-reject borderline applicants to minimize risk"
    ],
    "answerIndex": 0,
    "explanation": "Dropping one column fails against proxies, and hiding behind black boxes kills accountability. Defensible high-stakes scoring requires subgroup audits, clear explanations, error correction, and human appeal paths. <strong>Architect's Takeaway:</strong> Build recourse and auditing as first-class architecture."
  },
  {
    "id": "ddia_c14_v3",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Very Hard",
    "question": "An engineering director claims: 'As long as our data stays in an encrypted S3 bucket, collecting extra behavioral fields carries zero downside.' What critique is strongest?",
    "options": [
      "S3 disables server-side encryption on JSON objects",
      "Encryption misses insider misuse, leaks, and compulsion",
      "Encrypted buckets break GDPR legitimate-interest checks",
      "Columnar Parquet files cannot store encrypted strings"
    ],
    "answerIndex": 1,
    "explanation": "Encryption protects bytes at rest, not against compromised credentials, insider abuse, mission creep, bankruptcy sales, or legal compulsion; only minimization eliminates risk entirely. <strong>Architect's Takeaway:</strong> Encryption lowers risk; deletion removes it."
  },
  {
    "id": "ddia_c14_v4",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Very Hard",
    "question": "An app team uses dark patterns ('Accept All' bright button; 'Manage Preferences' hidden 4 menus deep) to maximize ad tracking. Why does this fail both ethically and legally under GDPR?",
    "options": [
      "Cookie banners cannot store state inside localStorage",
      "Dark patterns violate SQL serializable isolation rules",
      "Consent is neither freely given nor easy to withdraw",
      "Ad networks require HTTP/3 for valid tracking consent"
    ],
    "answerIndex": 2,
    "explanation": "GDPR requires consent to be freely given, unambiguous, plain-language, and withdrawable without detriment. Manipulative UI design undermines genuine agency. <strong>Architect's Takeaway:</strong> UX friction reveals whether consent is respected or coerced."
  },
  {
    "id": "ddia_c14_v5",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Very Hard",
    "question": "How does 'moral imagination' complement historical data when designing automated decision systems?",
    "options": [
      "It removes the need for any database access controls",
      "It replaces unit tests with subjective launch guesses",
      "It lets models ignore real ground-truth accuracy checks",
      "Humans decide fair goals beyond extrapolating past bias"
    ],
    "answerIndex": 3,
    "explanation": "Historical data only encodes what already happened, including past inequities. Deciding how the future ought to be fairer requires human moral judgment, not blind extrapolation. <strong>Architect's Takeaway:</strong> Keep data as a tool, never as a moral compass."
  },
  {
    "id": "ddia_c14_v6",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Very Hard",
    "question": "A privacy-focused platform builds an immutable event-sourced ledger for billing and user activity. How do they reconcile immutability with the right to be forgotten?",
    "options": [
      "Separate PII behind per-user keys and crypto-shred",
      "Refuse every deletion request citing append-only design",
      "Rewrite and republish every historic backup manually",
      "Store raw user emails unencrypted inside topic keys"
    ],
    "answerIndex": 0,
    "explanation": "Keeping PII encrypted with a per-user key lets teams preserve append-only financial/audit integrity while destroying the user's key to render personal data unrecoverable. <strong>Architect's Takeaway:</strong> Design key separation early so immutability and erasure coexist."
  },
  {
    "id": "ddia_c14_v7",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Very Hard",
    "question": "Why does Bruce Schneier's 'digital pollution' analogy reframe individual privacy from a personal preference into a collective concern?",
    "options": [
      "Pollution laws only govern physical server room cooling",
      "Hoarding degrades trust across society jointly",
      "Individual users can easily opt out of global ad tech",
      "Data breaches affect solely the company storing logs"
    ],
    "answerIndex": 1,
    "explanation": "Like clean air in a shared park, privacy faces a tragedy of the commons: unchecked corporate data hoarding imposes systemic risks on everyone, requiring shared norms and regulation. <strong>Architect's Takeaway:</strong> Protect privacy collectively, not as a luxury opt-out."
  },
  {
    "id": "ddia_c14_v8",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Very Hard",
    "question": "A team notices that their fraud detector blocks legitimate first-time buyers in rural areas far more often than urban buyers. Why might this persist even without explicit malice?",
    "options": [
      "Sparse rural data pushes cautious scores no",
      "Rural routers drop TLS sequence headers more often",
      "Urban buyers always bypass database UNIQUE indexes",
      "Cloud providers replicate rural shards asynchronously"
    ],
    "answerIndex": 0,
    "explanation": "When models lack rich history for underrepresented groups, uncertainty pushes risk scores higher, and asymmetric 'when in doubt, deny' policies systematically exclude those groups. <strong>Architect's Takeaway:</strong> Bias often enters through uneven data coverage, not malice."
  },
  {
    "id": "ddia_c14_v9",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Very Hard",
    "question": "An ad-funded service argues it keeps user trust by promising 'we never sell your raw data to third parties.' What major privacy transfer still occurs?",
    "options": [
      "Selling derived ad buckets is banned on HTTPS links",
      "Internal profiling still controls disclosure",
      "Raw logs automatically purge after every browser close",
      "Promise-based policies enforce hardware TPM isolation"
    ],
    "answerIndex": 1,
    "explanation": "Even without selling raw rows, the company retains the right to profile users internally and expose intimate traits indirectly via targeted ad audiences, keeping the privacy decision right. <strong>Architect's Takeaway:</strong> 'Not sold' does not mean 'not surveilled or exploited.'"
  },
  {
    "id": "ddia_c14_v10",
    "topic": "Ch. 14: Doing the Right Thing",
    "grade": "Very Hard",
    "question": "Stepping back across all 14 chapters of DDIA 2nd Edition, what unifies technical architecture mastery with ethical engineering?",
    "options": [
      "Collecting maximum telemetry to tune p99 query speed",
      "Eliminating every human judgment via automated pipelines",
      "Making explicit trade-offs that serve people reliably",
      "Choosing consensus protocols for every user microservice"
    ],
    "answerIndex": 2,
    "explanation": "Every chapter weighed trade-offs rather than chasing one silver bullet. Ethical engineering applies that same honesty to human consequences, dignity, and long-term societal impact. <strong>Architect's Takeaway:</strong> Great systems serve humans reliably, safely, and with respect."
  }
];
