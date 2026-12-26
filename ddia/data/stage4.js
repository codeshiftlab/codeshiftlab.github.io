// DDIA 2nd Edition - Stage 4: Very Hard (Ch. 1–2 · 20 Questions)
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
  }
];
