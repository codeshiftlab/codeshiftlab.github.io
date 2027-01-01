// DDIA 2nd Edition - Stage 1: Easy (Ch. 1–2 · 20 Questions)
window.QUIZ_STAGES[1] = [
  {
    "id": "ddia_c1_e1",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Easy",
    "question": "What distinguishes a <strong>data-intensive</strong> application from a <strong>compute-intensive</strong> application?",
    "options": [
      "It runs only on supercomputers with RDMA interconnects.",
      "The primary bottleneck is storing, moving, mutating, and keeping data consistent under load and failure rather than raw CPU math.",
      "It never exposes an HTTP API to external clients.",
      "It avoids using databases, caches, or indexes altogether."
    ],
    "answerIndex": 1,
    "explanation": "<p>Data-intensive apps focus on volume, complexity, change rate, concurrency, and reliability of data across databases, caches, indexes, streams, and batch pipelines.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Most web/SaaS backends are data-intensive; weather simulations and fluid dynamics are compute-intensive.</p>"
  },
  {
    "id": "ddia_c1_e2",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Easy",
    "question": "Which read pattern most clearly characterizes an <strong>OLTP (operational)</strong> database workload?",
    "options": [
      "Full-table scans computing monthly sums across billions of rows.",
      "Nightly batch training of deep neural networks on raw images.",
      "Ad-hoc exploratory SQL written interactively by business executives.",
      "Many small, low-latency point lookups fetching individual records by key."
    ],
    "answerIndex": 3,
    "explanation": "<p>OLTP systems serve interactive applications with high volumes of small, key-based reads and single-record mutations, representing the latest current state.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Point queries + current state = OLTP. Huge scans + historical aggregates = OLAP.</p>"
  },
  {
    "id": "ddia_c1_e3",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Easy",
    "question": "In DDIA 2nd Edition terminology, what defines a <strong>system of record</strong> (source of truth)?",
    "options": [
      "Any database that supports columnar compression.",
      "The authoritative store where new data is written first, winning by definition in any discrepancy.",
      "Any Redis instance deployed in front of PostgreSQL.",
      "A read-only BI dashboard updated once every morning."
    ],
    "answerIndex": 1,
    "explanation": "<p>A system of record holds the canonical version of each fact (typically normalized). All other copies, caches, search indexes, warehouses, are derived data systems.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Ask: <em>If this store disappears, can I rebuild it?</em> No = system of record.</p>"
  },
  {
    "id": "ddia_c1_e4",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Easy",
    "question": "Which of the following is an example of <strong>derived data</strong>?",
    "options": [
      "The primary orders table receiving customer checkouts.",
      "The authoritative user-credentials table written at signup.",
      "An immutable legal audit table with no upstream copy.",
      "An Elasticsearch index populated from PostgreSQL to accelerate keyword search."
    ],
    "answerIndex": 3,
    "explanation": "<p>Derived data is computed or transformed from a system of record to optimize specific read patterns. If the search index is wiped, you can rebuild it from PostgreSQL.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Caches, secondary indexes, materialized views, warehouses, and ML models are all derived data.</p>"
  },
  {
    "id": "ddia_c1_e5",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Easy",
    "question": "What is the key difference between <strong>ETL</strong> and <strong>ELT</strong>?",
    "options": [
      "ETL transforms data before loading into the warehouse; ELT loads raw data first and transforms it inside the analytical platform.",
      "ETL is for OLTP databases; ELT is only for mobile caches.",
      "ETL works only with SaaS APIs; ELT works only with spreadsheets.",
      "ELT disables all SQL queries permanently."
    ],
    "answerIndex": 0,
    "explanation": "<p>Swapping Transform and Load preserves raw source records inside the warehouse/lake so downstream consumers can re-transform them as requirements evolve.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> ELT pairs naturally with the sushi principle: keep raw data intact.</p>"
  },
  {
    "id": "ddia_c1_e6",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Easy",
    "question": "How does a <strong>data lake</strong> primarily differ from a traditional <strong>data warehouse</strong>?",
    "options": [
      "A data lake supports only single-row key-value lookups.",
      "A data lake prevents any machine learning workloads.",
      "A data lake stores raw files (Parquet, Avro, images, text, logs) without enforcing one relational schema upfront.",
      "A data lake must run on an organization's own physical servers."
    ],
    "answerIndex": 2,
    "explanation": "<p>Data warehouses enforce structured relational schemas ideal for SQL/BI. Data lakes hold diverse raw files cheaply on object storage, great for Python/Spark, NLP, vision, and feature engineering.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Warehouse = structured SQL/BI. Lake = flexible raw files &amp; ML/data science.</p>"
  },
  {
    "id": "ddia_c1_e7",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Easy",
    "question": "What does <strong>reverse ETL</strong> refer to?",
    "options": [
      "Feeding analytical outputs (such as ML scores or recommendations) back into operational systems.",
      "Deleting old backups from Amazon S3.",
      "Turning off distributed tracing in production.",
      "Converting an OLTP service into a spreadsheet."
    ],
    "answerIndex": 0,
    "explanation": "<p>Analytical systems aren't always dead ends, reverse ETL delivers computed insights, risk scores, or trained ML model predictions back to live user-facing backends.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> ETL: OLTP → Analytics. Reverse ETL: Analytics → OLTP.</p>"
  },
  {
    "id": "ddia_c1_e8",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Easy",
    "question": "Which pair correctly matches a <strong>cloud-native OLTP</strong> and a <strong>cloud-native OLAP</strong> database?",
    "options": [
      "Amazon Aurora (or Spanner) and Snowflake (or BigQuery)",
      "Excel and CSV files",
      "MySQL on a bare-metal rack and Teradata",
      "SQLite and DuckDB"
    ],
    "answerIndex": 0,
    "explanation": "<p>Aurora, Azure SQL Hyperscale, and Spanner re-architect OLTP for cloud-native storage/fault tolerance; Snowflake and BigQuery re-architect OLAP on disaggregated object storage.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Cloud-native means designed <em>from the ground up</em> for cloud services, not merely running a legacy binary inside a VM.</p>"
  },
  {
    "id": "ddia_c1_e9",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Easy",
    "question": "What does <strong>data minimization</strong> (<em>Datensparsamkeit</em>) advise engineers to do?",
    "options": [
      "Compress JSON payloads using Base64 before saving them to disk.",
      "Store every event log forever in case an analyst someday asks a question.",
      "Collect and retain personal data only for a specific explicit purpose, deleting it once no longer needed.",
      "Replicate user PII to every microservice database for faster joins."
    ],
    "answerIndex": 2,
    "explanation": "<p>Speculative hoarding creates breach liability, fines, and user-safety risks. Data minimization aligns engineering choices with GDPR and lower long-term risk.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Uncollected data can never be leaked, subpoenaed, or breached.</p>"
  },
  {
    "id": "ddia_c1_e10",
    "topic": "Ch. 1: Architecture Trade-Offs",
    "grade": "Ch. 1 • Easy",
    "question": "Which role specializes primarily in <strong>building the infrastructure and pipelines</strong> connecting operational and analytical systems?",
    "options": [
      "Manual QA tester",
      "Data engineer",
      "Hardware silicon fabricator",
      "Frontend UI designer"
    ],
    "answerIndex": 1,
    "explanation": "<p>Data engineers maintain data infrastructure and pipelines integrating OLTP and OLAP; analytics engineers focus on modeling and transforming datasets for BI/ML consumers.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Data engineer = plumbing/infra. Analytics engineer = clean business models &amp; metrics.</p>"
  },
  {
    "id": "ddia_c2_e1",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Easy",
    "question": "In a backend system, what is the difference between <strong>throughput</strong> and <strong>response time</strong>?",
    "options": [
      "Throughput is measured in milliseconds; response time is measured in requests per second.",
      "Throughput is requests/data processed per second; response time is the elapsed wait observed by the client for one request.",
      "Response time applies only to batch jobs; throughput applies only to mobile apps.",
      "They are strict synonyms for CPU clock speed."
    ],
    "answerIndex": 1,
    "explanation": "<p>Throughput is requests/data processed per second; response time is the elapsed wait observed by the client for one request.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Throughput governs hardware cost; response time governs user experience.</p>"
  },
  {
    "id": "ddia_c2_e2",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Easy",
    "question": "Which metric best captures a <strong>typical</strong> user's response time when outliers exist?",
    "options": [
      "Total daily server uptime.",
      "Minimum response time recorded all day.",
      "Arithmetic mean (average) response time.",
      "Median (p50) response time."
    ],
    "answerIndex": 3,
    "explanation": "<p>Median (p50) response time.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> 50% of requests finish faster than p50 and 50% slower, unlike mean, outliers don't skew it.</p>"
  },
  {
    "id": "ddia_c2_e3",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Easy",
    "question": "What does a <strong>p95 response time of 1.5 seconds</strong> mean?",
    "options": [
      "95% of requests fail after 1.5 seconds.",
      "The average request takes exactly 1.5 seconds.",
      "95 out of 100 requests finish in under 1.5 s, while the slowest 5 take 1.5 s or longer.",
      "All requests take strictly less than 1.5 seconds."
    ],
    "answerIndex": 2,
    "explanation": "<p>95 out of 100 requests finish in under 1.5 s, while the slowest 5 take 1.5 s or longer.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Percentiles quantify how many real requests experience a given delay.</p>"
  },
  {
    "id": "ddia_c2_e4",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Easy",
    "question": "In DDIA terminology, what distinguishes a <strong>fault</strong> from a <strong>failure</strong>?",
    "options": [
      "A fault is a software bug; a failure is always a broken hard drive.",
      "A fault is one component deviating from spec; a failure is the whole system failing to deliver its required service (breaking its SLO).",
      "Failures can be tolerated automatically; faults always destroy datacenters.",
      "There is no difference; they are identical at every layer."
    ],
    "answerIndex": 1,
    "explanation": "<p>A fault is one component deviating from spec; a failure is the whole system failing to deliver its required service (breaking its SLO).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Goal of fault tolerance: keep faults from escalating into system-wide failures.</p>"
  },
  {
    "id": "ddia_c2_e5",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Easy",
    "question": "What is a <strong>Single Point of Failure (SPOF)</strong>?",
    "options": [
      "A distributed consensus algorithm using five nodes.",
      "Any component whose fault automatically causes the entire system to fail.",
      "A backup generator that has never been tested.",
      "A load balancer running across three availability zones."
    ],
    "answerIndex": 1,
    "explanation": "<p>Any component whose fault automatically causes the entire system to fail.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Eliminating SPOFs is the starting point for high availability.</p>"
  },
  {
    "id": "ddia_c2_e6",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Easy",
    "question": "What does <strong>fan-out</strong> mean in a social network timeline architecture?",
    "options": [
      "The number of downstream writes or requests triggered by a single incoming request (e.g., 1 post → 200 follower timeline writes).",
      "Compressing JSON payloads with gzip.",
      "Turning off server cooling fans during low traffic.",
      "Splitting one SQL table across two columns."
    ],
    "answerIndex": 0,
    "explanation": "<p>The number of downstream writes or requests triggered by a single incoming request (e.g., 1 post → 200 follower timeline writes).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Fan-out measures request amplification inside your backend.</p>"
  },
  {
    "id": "ddia_c2_e7",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Easy",
    "question": "How does an <strong>SLO</strong> differ from an <strong>SLA</strong>?",
    "options": [
      "An SLA never references percentiles or availability.",
      "An SLO is only for hardware; an SLA is only for open-source code.",
      "An SLO is a measurable service target (e.g., p99 < 1s); an SLA is a contract specifying consequences/credits if the SLO is missed.",
      "They are both synonyms for database backups."
    ],
    "answerIndex": 2,
    "explanation": "<p>An SLO is a measurable service target (e.g., p99 < 1s); an SLA is a contract specifying consequences/credits if the SLO is missed.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> SLO = target; SLA = contract attached to missing that target.</p>"
  },
  {
    "id": "ddia_c2_e8",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Easy",
    "question": "What is <strong>linear scalability</strong>?",
    "options": [
      "Adding more CPUs slows throughput down proportionally.",
      "Putting every user inside a single sorted linked list.",
      "Only ever scaling vertically inside one motherboard.",
      "Doubling computing resources lets the system handle twice the load while holding performance steady."
    ],
    "answerIndex": 3,
    "explanation": "<p>Doubling computing resources lets the system handle twice the load while holding performance steady.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Real systems often grow cost faster than linearly once contention kicks in.</p>"
  },
  {
    "id": "ddia_c2_e9",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Easy",
    "question": "Which three pillars define <strong>maintainability</strong> in DDIA Chapter 2?",
    "options": [
      "Encryption, compression, and sharding.",
      "Throughput, jitter, and RAID.",
      "Operability, simplicity, and evolvability.",
      "Polling, fan-out, and caching."
    ],
    "answerIndex": 2,
    "explanation": "<p>Operability, simplicity, and evolvability.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Most software lifetime cost happens after launch, design for ops, clarity, and change.</p>"
  },
  {
    "id": "ddia_c2_e10",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Easy",
    "question": "What is the purpose of a <strong>blameless postmortem</strong> after a production outage?",
    "options": [
      "Encourage honest sharing of details so the team uncovers and fixes systemic tooling, process, and priority issues instead of punishing individuals.",
      "Identify which single developer to terminate immediately.",
      "Hide outage logs from engineering leadership.",
      "Ban all future configuration changes forever."
    ],
    "answerIndex": 0,
    "explanation": "<p>Encourage honest sharing of details so the team uncovers and fixes systemic tooling, process, and priority issues instead of punishing individuals.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> 'Human error' is usually a symptom of a sociotechnical system design flaw.</p>"
  },
  {
    "id": "ddia_c2_e11",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Easy",
    "question": "Why is <strong><code>DATE</code></strong> safer than <strong><code>TIMESTAMPTZ</code></strong> for storing a patient's date of birth in Postgres?",
    "options": [
      "A midnight UTC timestamp can shift backward in western timezones and display as the previous day.",
      "TIMESTAMPTZ cannot store any dates before the year 2000.",
      "DATE supports microsecond precision across multiple continents.",
      "Postgres refuses to index TIMESTAMPTZ columns."
    ],
    "answerIndex": 0,
    "explanation": "<p><code>TIMESTAMPTZ</code> stores a universal UTC instant and shifts it to the session timezone on read. Storing <code>1990-05-10 00:00:00+00</code> and reading it in UTC-07 turns the birthday into <code>1990-05-09 17:00:00-07</code>.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Instants (alerts, logins, payments) get <code>TIMESTAMPTZ</code>; calendar dates (DOBs, due dates) get <code>DATE</code>.</p>"
  },
  {
    "id": "ddia_c2_e12",
    "topic": "Ch. 2: Nonfunctional Requirements",
    "grade": "Ch. 2 • Easy",
    "question": "On a 5M-row <code>clinician_feed</code> table with index <code>(clinician_id, created_at DESC)</code>, which query can use that index order directly?",
    "options": [
      "SELECT * FROM clinician_feed ORDER BY created_at DESC LIMIT 2;",
      "SELECT * FROM clinician_feed WHERE alert_type = 'CODE_BLUE';",
      "SELECT * FROM clinician_feed OFFSET 10000 LIMIT 2;",
      "SELECT * FROM clinician_feed WHERE clinician_id = 1 ORDER BY created_at DESC LIMIT 2;"
    ],
    "answerIndex": 3,
    "explanation": "<p>Composite indexes follow the <strong>leftmost prefix rule</strong>. Think of a phone book sorted by <em>(Last Name, First Name)</em>: filtering on <code>clinician_id</code> (column A) lets Postgres jump straight to that slice and read rows already sorted by <code>created_at DESC</code>.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> An index on <code>(A, B)</code> helps queries filtering on <code>A</code> or <code>(A, B)</code>, not <code>B</code> alone.</p>",
    "svg": "<svg viewBox=\"0 0 540 72\" width=\"540\" height=\"72\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"10\" width=\"166\" height=\"50\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#1c5b2a\" stroke-width=\"1.5\"/><text x=\"93\" y=\"28\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#1c5b2a\">clinician_id = 1</text><text x=\"93\" y=\"45\" text-anchor=\"middle\" font-size=\"8.2\" fill=\"#1c5b2a\">t=99 · t=95 · t=81</text><rect x=\"187\" y=\"10\" width=\"166\" height=\"50\" rx=\"5\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/><text x=\"270\" y=\"28\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#334155\">clinician_id = 2</text><text x=\"270\" y=\"45\" text-anchor=\"middle\" font-size=\"8.2\" fill=\"#475569\">t=98 · t=90 · t=77</text><rect x=\"364\" y=\"10\" width=\"166\" height=\"50\" rx=\"5\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/><text x=\"447\" y=\"28\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#334155\">clinician_id = 500</text><text x=\"447\" y=\"45\" text-anchor=\"middle\" font-size=\"8.2\" fill=\"#475569\">t=97 · t=88 · t=70</text></svg>"
  },
  {
    "id": "ddia_c3_e1",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Easy",
    "question": "Why do declarative query languages like SQL or Cypher generally age better than imperative data-access loops?",
    "options": [
      "They guarantee predictable single-threaded execution order across every engine upgrade.",
      "They remove the need to design indexes or monitor query plans on large tables.",
      "They describe what result is wanted, letting the optimizer pick plans and parallelism.",
      "They compile directly into stored procedures that lock in one fast access path."
    ],
    "answerIndex": 2,
    "explanation": "<p>Declarative languages separate <em>what</em> data you want from <em>how</em> to retrieve it. When you add a better index or upgrade the engine, the optimizer can pick a faster plan automatically without rewriting application loops.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Tell the database the shape of the answer, not the nested loop to find it.</p>"
  },
  {
    "id": "ddia_c3_e2",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Easy",
    "question": "You are modeling a physician's profile with 1 name, 3 degrees, and 2 licenses, almost always loaded and edited as one screen. Which model fits most naturally?",
    "options": [
      "A sparse multidimensional array stored inside an array database.",
      "An RDF triple store with a separate named graph per credential.",
      "An event-sourced ledger separating each field into its own topic.",
      "A self-contained JSON document tree for simple single-read locality."
    ],
    "answerIndex": 3,
    "explanation": "<p>One-to-few trees fetched as a whole unit map cleanly to a document (or a Postgres <code>JSONB</code> column). Everything arrives in one read without extra joins.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Nest small, bounded one-to-few children; normalize shared or unbounded entities.</p>"
  },
  {
    "id": "ddia_c3_e3",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Easy",
    "question": "What does 'object-relational impedance mismatch' refer to?",
    "options": [
      "The throughput difference between SSD sequential writes and RAM random reads.",
      "Friction converting nested in-memory objects into flat SQL rows and foreign keys.",
      "Lock contention when two ORM transactions update the same primary key row.",
      "Incompatibility between REST JSON payloads and SQL prepared statements."
    ],
    "answerIndex": 1,
    "explanation": "<p>Application code naturally holds trees and graphs of objects, while relational schemas store flat tuples across normalized tables. Mapping layers (like ORMs) reduce boilerplate but never eliminate this translation gap completely.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Expect translation friction between objects and tables; inspect the SQL your ORM actually emits.</p>"
  },
  {
    "id": "ddia_c3_e4",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Easy",
    "question": "Why is storing a human-meaningless ID (like <code>region_id = 42</code>) generally better than copying <code>'Greater Vancouver'</code> into 50,000 profile rows?",
    "options": [
      "Renames touch one row, duplicate names stay distinct, and localization is easy.",
      "Text strings take up too much space to be indexed inside B-tree pages.",
      "Foreign-key IDs let document databases skip all secondary indexes on reads.",
      "Numeric keys eliminate the need to join tables when displaying region names."
    ],
    "answerIndex": 0,
    "explanation": "<p>Normalized IDs provide a single source of truth: renaming a region, fixing a typo, or translating labels into another language requires updating one row instead of 50,000 copies.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Give real-world labels a stable ID so renames never trigger massive data backfills.</p>"
  },
  {
    "id": "ddia_c3_e5",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Easy",
    "question": "A team picks a document database saying 'we are schemaless so we never have to think about data shape again.' What is the catch?",
    "options": [
      "Every document in a collection must still share identical top-level field names.",
      "Optional fields cannot be indexed unless declared in advance with SQL DDL.",
      "App code still assumes field names and types when reading (schema-on-read).",
      "Document engines automatically reject older records whenever new fields appear."
    ],
    "answerIndex": 2,
    "explanation": "<p><em>Schemaless</em> only means the database skips enforcing the schema on write. The reading application still implicitly expects certain keys and types, just like dynamic typing.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Schema-on-read moves validation from the database into your code, it does not erase the schema.</p>"
  },
  {
    "id": "ddia_c3_e6",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Easy",
    "question": "In a hospital app, one clinician follows many patients and one patient has many clinicians. What is the standard relational way to model this many-to-many link?",
    "options": [
      "Store a JSON array of patient IDs inside a column on the clinicians table only.",
      "Add numbered nullable columns (<code>patient_1</code>, <code>patient_2</code>, ...) to clinicians.",
      "Embed full patient rows inside each clinician row to avoid read-time joins.",
      "Use a join table with indexed <code>clinician_id</code> and <code>patient_id</code> keys."
    ],
    "answerIndex": 3,
    "explanation": "<p>An associative table such as <code>care_assignments(clinician_id, patient_id)</code> cleanly expresses many-to-many relationships without duplicating rows or capping list length. Indexing both keys makes lookups fast in either direction.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> In SQL, many-to-many always gets a join table with indexes on both foreign keys.</p>"
  },
  {
    "id": "ddia_c3_e7",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Easy",
    "question": "Why is embedding ALL comments on a celebrity's public post inside a single JSON post document risky?",
    "options": [
      "Unbounded arrays force large rewrites and can exceed document size limits.",
      "JSON arrays cannot store nested author IDs or ISO timestamp strings safely.",
      "Secondary indexes cannot look up fields inside objects unless flattened first.",
      "Embedding comments prevents caching the post text in a CDN or Redis layer."
    ],
    "answerIndex": 0,
    "explanation": "<p>One-to-few nesting works great, but one-to-millions creates a runaway document that must be rewritten and replicated on every new comment. Store comments as their own collection/table keyed by <code>post_id</code>.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> If a child list has no practical upper bound, move it out of the parent document.</p>"
  },
  {
    "id": "ddia_c3_e8",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Easy",
    "question": "Your endpoint fetches 20 recent alerts and then loops in Java, lazily calling <code>alert.getPatient().getName()</code>. What performance bug appears below?",
    "options": [
      "A cascading foreign-key deadlock caused by concurrent inserts on alerts.",
      "An N+1 query storm: 1 list query plus 20 lazy patient lookups instead of 1 JOIN.",
      "Leftmost-prefix index miss forcing 20 sequential table scans on patients.",
      "Write amplification caused by denormalized patient names in every alert row."
    ],
    "answerIndex": 1,
    "explanation": "<p>One initial query returns 20 parent rows, and lazy property access fires 20 extra queries inside the loop. Using eager fetch or an explicit SQL <code>JOIN</code> collapses 21 round trips into 1.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always profile SQL count per HTTP request; one screen should not trigger N+1 trips.</p>",
    "svg": "<svg viewBox=\"0 0 560 92\" width=\"560\" height=\"92\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"10\" width=\"540\" height=\"34\" rx=\"4\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"22\" y=\"31\" font-size=\"9\" font-weight=\"700\" fill=\"#a61b1b\">BAD: 1 SELECT alerts + 20 SELECT patient WHERE id=?</text><text x=\"538\" y=\"31\" text-anchor=\"end\" font-size=\"9\" font-weight=\"700\" fill=\"#a61b1b\">21 RTTs</text><rect x=\"10\" y=\"50\" width=\"540\" height=\"34\" rx=\"4\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\"/><text x=\"22\" y=\"71\" font-size=\"9\" font-weight=\"700\" fill=\"#1c5b2a\">GOOD: 1 SELECT alerts JOIN patients ON ...</text><text x=\"538\" y=\"71\" text-anchor=\"end\" font-size=\"9\" font-weight=\"700\" fill=\"#1c5b2a\">1 RTT</text></svg>"
  },
  {
    "id": "ddia_c3_e9",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Easy",
    "question": "In an event-sourced architecture, how does a <em>Command</em> differ from an <em>Event</em>?",
    "options": [
      "Commands live permanently in the log; events are transient read-side notifications.",
      "Downstream projections may reject events whenever updated business rules disagree.",
      "A command is a request that can fail; an event is an immutable past-tense fact.",
      "Commands mutate read models directly, while events bypass all validation checks."
    ],
    "answerIndex": 2,
    "explanation": "<p>A command (e.g., <code>ReserveSeat</code>) expresses intent and may fail validation. Once accepted, it emits a past-tense event (<code>SeatReserved</code>) that consumers cannot reject or rewrite.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Validate commands before appending; treat committed events as permanent history.</p>"
  },
  {
    "id": "ddia_c3_e10",
    "topic": "Ch. 3: Data Models & Query Languages",
    "grade": "Ch. 3 • Easy",
    "question": "Why do data scientists often transform a relational table into a sparse numeric matrix using a DataFrame (e.g., Pandas) before training an ML model?",
    "options": [
      "DataFrames provide stronger multi-row ACID isolation than relational databases.",
      "SQL tables cannot represent floating-point ratings or missing null entries.",
      "Spark DataFrames automatically replace all linear algebra with SQL JOINs.",
      "ML models expect numeric matrices, and sparse layouts fit thousands of columns."
    ],
    "answerIndex": 3,
    "explanation": "<p>Recommendation and ML models multiply numeric vectors and matrices (scaling dates to floats, one-hot encoding categories). A sparse user-by-item matrix may have tens of thousands of columns, which fits poorly in a standard SQL table.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Use SQL for serving and warehousing; use DataFrames and sparse arrays to bridge into linear algebra.</p>"
  },
  {
    "id": "ddia_c4_e1",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Easy",
    "question": "Why is an append-only log generally the fastest way to persist new writes to disk?",
    "options": [
      "It compresses every incoming JSON value automatically before storing bytes.",
      "It skips all OS buffer cache checks and writes directly to CPU L1 registers.",
      "It writes sequentially at the end of a file instead of seeking randomly.",
      "It stores multiple sorted copies of every key to speed up future reads."
    ],
    "answerIndex": 2,
    "explanation": "<p>Appending to the end of a file performs minimal sequential I/O with no random seeks or in-place page rewrites. That simplicity is why logs sit inside WALs, LSM-trees, and event stores.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Nothing beats sequential append for raw write speed; indexes exist to fix its slow reads.</p>"
  },
  {
    "id": "ddia_c4_e2",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Easy",
    "question": "What fundamental trade-off does adding a secondary database index create?",
    "options": [
      "Reads speed up, while indexes add space and slow down writes.",
      "Writes speed up, but point lookups become slower due to extra hash checks.",
      "Range scans stop working unless primary keys are converted to random UUIDs.",
      "Indexes alter logical query results whenever NULL columns are filtered."
    ],
    "answerIndex": 0,
    "explanation": "<p>An index is a derived copy of key pointers that speeds reads, yet every <code>INSERT</code>, <code>UPDATE</code>, or <code>DELETE</code> must keep it updated too, costing write throughput and disk space.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Add indexes for real query patterns, never blindly on every column.</p>"
  },
  {
    "id": "ddia_c4_e3",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Easy",
    "question": "Which limitation prevents a simple in-memory hash map of byte offsets from handling <code>WHERE id BETWEEN 10000 AND 19999</code> efficiently?",
    "options": [
      "Hash maps cannot point to records larger than one 4 KiB filesystem page.",
      "Hash maps store values inline, leaving no room for numeric primary keys.",
      "Hash maps lose durability only when a query touches fewer than 100 rows.",
      "Hash maps scatter keys, forcing 10,000 point lookups."
    ],
    "answerIndex": 3,
    "explanation": "<p>Because keys are hashed across unrelated buckets, there is no sorted range order to scan sequentially. Sorted structures like SSTables and B-trees solve range queries cleanly.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Use hash maps for exact point lookups; use sorted indexes whenever ranges matter.</p>"
  },
  {
    "id": "ddia_c4_e4",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Easy",
    "question": "How does sorting keys inside an SSTable enable a <em>sparse</em> index rather than storing every key in memory?",
    "options": [
      "It keeps keys hashed inside compressed blocks so RAM holds only counts.",
      "One key per block lets queries jump near and scan briefly.",
      "It discards duplicate keys automatically before building the WAL checksum.",
      "It splits every key across multiple random segments for faster parallel seeks."
    ],
    "answerIndex": 1,
    "explanation": "<p>Because entries are ordered, knowing the first key of each few-KiB block narrows any search to one small block that can be read and scanned rapidly.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Sorting unlocks sparse indexes, block compression, and fast sequential range reads.</p>"
  },
  {
    "id": "ddia_c4_e5",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Easy",
    "question": "In an LSM-tree storage engine (such as RocksDB or Cassandra), how are deletions persisted inside immutable SSTable segments?",
    "options": [
      "Compaction immediately rewrites the oldest segment before returning OK.",
      "The engine zeroes out the key's bytes in place on the latest SSTable file.",
      "A tombstone marker is appended and drops old copies on merge.",
      "Deleted keys are removed solely from RAM while remaining readable on disk."
    ],
    "answerIndex": 2,
    "explanation": "<p>Because SSTable segments are immutable once flushed, deleting appends a <strong>tombstone</strong> marker. Background compaction strips the old values once the tombstone merges through them.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Immutable engines delete by writing a marker first and reclaiming bytes during compaction.</p>"
  },
  {
    "id": "ddia_c4_e6",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Easy",
    "question": "Look at the Bloom filter below. When querying key <code>'handheld'</code>, hashed bits <code>(6, 2)</code> return <code>(0, 1)</code>. What does that guarantee?",
    "options": [
      "The key might exist in this SSTable, so the sparse index must be checked.",
      "The key exists in this SSTable with a 1% chance of a stale tombstone.",
      "The Bloom filter is full and must be rebuilt before the next read query.",
      "The key is definitely absent; disk I/O can be skipped."
    ],
    "answerIndex": 3,
    "explanation": "<p>Bloom filters never produce false negatives: if even one hashed bit is <code>0</code>, the key was never inserted into that segment and the engine safely skips reading it from disk.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> In Bloom filters, <code>0</code> means definitely absent; all <code>1</code>s means probably present.</p>",
    "svg": "<svg viewBox=\"0 0 560 76\" width=\"560\" height=\"76\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"16\" y=\"22\" font-size=\"8.5\" font-weight=\"700\" fill=\"#003366\">SSTable Bloom bits (0..9):</text><rect x=\"16\" y=\"30\" width=\"30\" height=\"24\" rx=\"3\" fill=\"#fff\" stroke=\"#cbd5e1\"/><text x=\"31\" y=\"46\" text-anchor=\"middle\" font-size=\"8\" fill=\"#475569\">0</text><rect x=\"50\" y=\"30\" width=\"30\" height=\"24\" rx=\"3\" fill=\"#fff\" stroke=\"#cbd5e1\"/><text x=\"65\" y=\"46\" text-anchor=\"middle\" font-size=\"8\" fill=\"#475569\">0</text><rect x=\"84\" y=\"30\" width=\"30\" height=\"24\" rx=\"3\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"1.4\"/><text x=\"99\" y=\"46\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" fill=\"#1c5b2a\">1</text><rect x=\"118\" y=\"30\" width=\"30\" height=\"24\" rx=\"3\" fill=\"#fff\" stroke=\"#cbd5e1\"/><text x=\"133\" y=\"46\" text-anchor=\"middle\" font-size=\"8\" fill=\"#475569\">0</text><rect x=\"152\" y=\"30\" width=\"30\" height=\"24\" rx=\"3\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"1.4\"/><text x=\"167\" y=\"46\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" fill=\"#1c5b2a\">1</text><rect x=\"186\" y=\"30\" width=\"30\" height=\"24\" rx=\"3\" fill=\"#fff\" stroke=\"#cbd5e1\"/><text x=\"201\" y=\"46\" text-anchor=\"middle\" font-size=\"8\" fill=\"#475569\">0</text><rect x=\"220\" y=\"30\" width=\"30\" height=\"24\" rx=\"3\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"1.4\"/><text x=\"235\" y=\"46\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" fill=\"#991b1b\">0!</text><rect x=\"254\" y=\"30\" width=\"30\" height=\"24\" rx=\"3\" fill=\"#fff\" stroke=\"#cbd5e1\"/><text x=\"269\" y=\"46\" text-anchor=\"middle\" font-size=\"8\" fill=\"#475569\">0</text><rect x=\"288\" y=\"30\" width=\"30\" height=\"24\" rx=\"3\" fill=\"#fff\" stroke=\"#cbd5e1\"/><text x=\"303\" y=\"46\" text-anchor=\"middle\" font-size=\"8\" fill=\"#475569\">0</text><rect x=\"322\" y=\"30\" width=\"30\" height=\"24\" rx=\"3\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"1.4\"/><text x=\"337\" y=\"46\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" fill=\"#1c5b2a\">1</text><text x=\"370\" y=\"41\" font-size=\"8\" font-weight=\"700\" fill=\"#991b1b\">handheld &rarr; bits (6, 2)</text><text x=\"370\" y=\"54\" font-size=\"7.6\" fill=\"#334155\">bit 6 is 0 &rArr; skip SSTable</text></svg>"
  },
  {
    "id": "ddia_c4_e7",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Easy",
    "question": "How does a B-tree's fundamental unit of disk storage differ from an LSM-tree's SSTable?",
    "options": [
      "B-trees store fixed-size pages updated in place; SSTables are immutable files.",
      "B-trees append variable segments to disk; SSTables overwrite one global hash.",
      "B-trees require keeping all keys in RAM; SSTables fit entirely in CPU cache.",
      "B-trees use column-oriented blocks; SSTables store rows in random heap order."
    ],
    "answerIndex": 0,
    "explanation": "<p>Classic B-trees use fixed-size pages (8 KiB in Postgres, 16 KiB in InnoDB) overwritten in place, whereas LSM-trees write immutable sorted segment files and merge them later.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> B-trees = mutable fixed-size pages; LSM-trees = immutable merged segments.</p>"
  },
  {
    "id": "ddia_c4_e8",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Easy",
    "question": "Why does an analytical warehouse storing 100+ columns per fact row prefer <em>column-oriented</em> storage over row-oriented storage?",
    "options": [
      "It guarantees faster single-row OLTP updates when flipping one status flag.",
      "Queries touching 3 columns read and parse only those 3 columns, skipping 97.",
      "It lets databases skip keeping rows aligned across columns during sorting.",
      "It replaces SQL aggregations with unindexed linear full-row JSON scans."
    ],
    "answerIndex": 1,
    "explanation": "<p>Analytical queries almost never run <code>SELECT *</code>. Storing values by column lets engines load only the requested attributes and compress repeated values efficiently.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Row stores fit whole-record OLTP; columnar stores fit narrow-column scans across billions of rows.</p>"
  },
  {
    "id": "ddia_c4_e9",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Easy",
    "question": "In PostgreSQL, what is a <em>covering index</em> (<code>INCLUDE</code> columns)?",
    "options": [
      "An index that locks the entire table heap during concurrent read queries.",
      "A spatial R-tree index covering two-dimensional latitude and longitude ranges.",
      "An index carrying extra non-key columns so queries avoid reading the heap.",
      "An automatic full-text GIN index created for every TEXT column on insert."
    ],
    "answerIndex": 2,
    "explanation": "<p>Storing selected output columns inside the index leaf lets Postgres answer matching queries via an <code>Index Only Scan</code> (once pages are marked all-visible by <code>VACUUM</code>), skipping heap fetches.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Cover your hottest read queries with <code>INCLUDE</code>, while watching index bloat and write cost.</p>"
  },
  {
    "id": "ddia_c4_e10",
    "topic": "Ch. 4: Storage & Retrieval",
    "grade": "Ch. 4 • Easy",
    "question": "Which data structure powers classic full-text search engines like Lucene and PostgreSQL GIN text search?",
    "options": [
      "A B-tree sorted solely by the total character length of each document.",
      "A flat Euclidean distance array storing raw paragraph text inline.",
      "A clustered primary key index grouping documents by insertion timestamp.",
      "An inverted index mapping each term directly to a list of matching doc IDs."
    ],
    "answerIndex": 3,
    "explanation": "<p>Inverted indexes map tokens (or stemmed terms) to postings lists (or sparse bitmaps) of document IDs, making multi-word queries a fast list/bitmap intersection.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Think of full-text search as a giant term-to-document-IDs dictionary optimized for bitwise AND/OR.</p>"
  },
  {
    "id": "ddia_c5_e1",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Easy",
    "question": "During a rolling upgrade, what does <em>forward compatibility</em> require?",
    "options": [
      "Older code reads data written by newer code safely.",
      "Newer code reads older database rows without migration.",
      "All nodes upgrade simultaneously during downtime windows.",
      "Every JSON record embeds a full OpenAPI schema header."
    ],
    "answerIndex": 0,
    "explanation": "<p>Forward compatibility lets older versions decode records written by newer versions while ignoring unknown additions safely.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Backward = new reads old; Forward = old reads new.</p>"
  },
  {
    "id": "ddia_c5_e2",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Easy",
    "question": "Why does DDIA prefer the term <em>encoding</em> over <em>serialization</em> for turning objects into bytes?",
    "options": [
      "Encoding only works for binary formats like Avro or Protobuf.",
      "Clashes with transaction isolation serializability.",
      "JSON and XML parsers do not support serialization terminology.",
      "Encoding guarantees zero-copy reads directly inside CPU caches."
    ],
    "answerIndex": 1,
    "explanation": "<p><em>Serialization</em> is overloaded in databases (transaction serializability in Chapter 8), so DDIA uses <em>encoding/decoding</em> for clarity.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Precision in naming avoids confusion between byte formats and ACID isolation.</p>"
  },
  {
    "id": "ddia_c5_e3",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Easy",
    "question": "Look at the rolling-upgrade flow below. What happens when v1 reads a v2 record, updates <code>severity</code>, and writes back without keeping unknown fields?",
    "options": [
      "The database rejects the write until v1 upgrades to v2.",
      "The v2 record automatically migrates back to schema v1.",
      "The newly added v2 field is silently erased on rewrite.",
      "JSON Schema appends the missing field as an empty array."
    ],
    "answerIndex": 2,
    "explanation": "<p>Decoding into a rigid v1 DTO and re-encoding drops any unrecognized fields added by v2, silently destroying user data.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Old writers must preserve unknown fields untouched when updating newer records.</p>",
    "svg": "<svg viewBox=\"0 0 560 72\" width=\"560\" height=\"72\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"14\" width=\"164\" height=\"44\" rx=\"4\" fill=\"#dbeafe\" stroke=\"#003366\"/><text x=\"92\" y=\"33\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"700\" fill=\"#003366\">v2 writes</text><text x=\"92\" y=\"47\" text-anchor=\"middle\" font-size=\"6.9\" fill=\"#334155\">{id, sev, escalationNote}</text><rect x=\"198\" y=\"14\" width=\"164\" height=\"44\" rx=\"4\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"280\" y=\"33\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"700\" fill=\"#a61b1b\">v1 updates sev</text><text x=\"280\" y=\"47\" text-anchor=\"middle\" font-size=\"6.9\" fill=\"#7f1d1d\">writes {id, sev}</text><rect x=\"386\" y=\"14\" width=\"164\" height=\"44\" rx=\"4\" fill=\"#a61b1b\"/><text x=\"468\" y=\"33\" text-anchor=\"middle\" font-size=\"7.6\" font-weight=\"700\" fill=\"#fff\">v2 reads back</text><text x=\"468\" y=\"47\" text-anchor=\"middle\" font-size=\"6.9\" fill=\"#fee2e2\">escalationNote = ???</text></svg>"
  },
  {
    "id": "ddia_c5_e4",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Easy",
    "question": "Why is decoding untrusted input with Java <code>Serializable</code> or Python <code>pickle</code> dangerous?",
    "options": [
      "Both formats round 64-bit integers above 2^53 automatically.",
      "Both formats require opening an external schema registry port.",
      "Both formats silently strip UTF-8 characters from string fields.",
      "Arbitrary class instantiation enables remote code execution."
    ],
    "answerIndex": 3,
    "explanation": "<p>Language-native object decoders instantiate arbitrary classes from incoming bytes, a classic security hole (CWE-502) leading to RCE.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Never feed untrusted bytes to native object deserializers.</p>"
  },
  {
    "id": "ddia_c5_e5",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Easy",
    "question": "What happens when a JavaScript client calls <code>JSON.parse()</code> on the 64-bit integer <code>9007199254740993</code>?",
    "options": [
      "It silently rounds to 9007199254740992 (IEEE 754 limit).",
      "It throws a SyntaxError rejecting integers above 32 bits.",
      "It automatically wraps the value in a native BigInt type.",
      "It converts the number into a Base64 string automatically."
    ],
    "answerIndex": 0,
    "explanation": "<p>JavaScript represents JSON numbers as IEEE 754 64-bit floats, which lose exact integer precision above <code>2<sup>53</sup></code>.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Send 64-bit snowflake IDs as decimal strings in JSON APIs.</p>"
  },
  {
    "id": "ddia_c5_e6",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Easy",
    "question": "Roughly how much size overhead does Base64-encoding raw binary bytes inside JSON add?",
    "options": [
      "Zero bytes when UTF-8 compression headers are enabled.",
      "About one-third larger (~33% to 34% extra bytes).",
      "Exactly double (+100% size on every binary payload).",
      "About 10% smaller due to fixed ASCII byte alignment."
    ],
    "answerIndex": 1,
    "explanation": "<p>Base64 maps every 3 binary bytes into 4 ASCII characters (plus padding), inflating 256 B to 344 B (+34%) in our local lab.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Prefer binary formats or direct object-storage URLs for large binary payloads.</p>"
  },
  {
    "id": "ddia_c5_e7",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Easy",
    "question": "In Protocol Buffers (Protobuf), what identifies each field on the wire instead of its string name?",
    "options": [
      "The exact UTF-8 byte offset inside the .proto IDL file.",
      "A SHA-256 hash of the message type name and timestamp.",
      "A compact numeric field tag paired with its wire type.",
      "The alphabetical sort position of every declared field."
    ],
    "answerIndex": 2,
    "explanation": "<p>Protobuf replaces verbose field names with small numeric tags (1, 2, 3...) plus wire-type markers, shrinking wire payloads dramatically.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Names are for developers; tag numbers are the true Protobuf contract.</p>"
  },
  {
    "id": "ddia_c5_e8",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Easy",
    "question": "What does a <em>varint</em> (variable-length integer) achieve in Protobuf and Avro?",
    "options": [
      "Encrypts integer values securely before sending over HTTP.",
      "Forces every integer to occupy exactly 8 aligned bytes.",
      "Prevents floating-point overflow on values above 2^128.",
      "Small ints take 1 byte; larger take more."
    ],
    "answerIndex": 3,
    "explanation": "<p>Varints use continuation bits so small frequent integers fit in 1-2 bytes instead of always spending 8 full bytes.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Varints make small IDs, lengths, and counts compact on the wire.</p>"
  },
  {
    "id": "ddia_c5_e9",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Easy",
    "question": "How does Apache Avro differ most visibly from Protocol Buffers on the wire?",
    "options": [
      "Avro omits both field names and numeric tag numbers.",
      "Avro embeds the full JSON schema in every single record.",
      "Avro stores values only as Base64-encoded XML strings.",
      "Avro requires identical field order across reader/writer."
    ],
    "answerIndex": 0,
    "explanation": "<p>Avro concatenates raw typed values with no field names or tags, relying on writer/reader schema comparison at decode time.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> No names + no tags makes Avro even smaller than Protobuf per record.</p>"
  },
  {
    "id": "ddia_c5_e10",
    "topic": "Ch. 5: Encoding & Evolution",
    "grade": "Ch. 5 • Easy",
    "question": "What is the key delivery difference between a message <em>queue</em> and a pub/sub <em>topic</em>?",
    "options": [
      "Queues encrypt bytes automatically while topics send plaintext.",
      "Queues deliver to one consumer; topics fan out to all.",
      "Topics reject binary schemas while queues require Avro IDL.",
      "Topics delete messages before subscribers finish reading."
    ],
    "answerIndex": 1,
    "explanation": "<p>A named queue hands each message to one competing worker; a named topic broadcasts each message to every subscribed consumer group.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Work distribution &rarr; queue; event broadcast &rarr; topic.</p>"
  },
  {
    "id": "ddia_c6_e1",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Easy",
    "question": "Why does database replication <em>not</em> eliminate the need for regular backups?",
    "options": [
      "Replicas store only primary keys without column values.",
      "Deletes copy to every replica; backups keep history.",
      "Followers refuse to accept reads during maintenance.",
      "Replication stops automatically after every 30 days."
    ],
    "answerIndex": 1,
    "explanation": "<p>Replication mirrors accidental deletes and bad updates immediately; backups keep older point-in-time snapshots so you can restore lost data.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Replication protects against hardware loss; backups protect against human and bug errors.</p>"
  },
  {
    "id": "ddia_c6_e2",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Easy",
    "question": "In single-leader replication, which node is allowed to accept client write requests?",
    "options": [
      "Only the designated leader (primary) replica.",
      "Any healthy read-only follower replica at random.",
      "Only the follower with the highest replication lag.",
      "Whichever node happens to hold the smallest SSD."
    ],
    "answerIndex": 0,
    "explanation": "<p>All writes route to the single leader, which records them and streams the ordered log of changes out to read-only followers.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Single-leader keeps write ordering simple because one node decides the sequence.</p>"
  },
  {
    "id": "ddia_c6_e3",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Easy",
    "question": "What does <em>semisynchronous</em> replication mean in a leader-follower cluster?",
    "options": [
      "Every single follower blocks writes until it confirms.",
      "No follower ever confirms writes before client ACK.",
      "One follower is sync and all others run async.",
      "Only DELETE queries replicate synchronously to disk."
    ],
    "answerIndex": 2,
    "explanation": "<p>Semisynchronous keeps one synchronous follower (so at least 2 nodes always hold committed writes) while letting remaining followers replicate asynchronously.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> All-sync halts on any single node outage; semisync balances durability and availability.</p>"
  },
  {
    "id": "ddia_c6_e4",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Easy",
    "question": "What is PostgreSQL's name for the exact log position tagging a follower snapshot?",
    "options": [
      "Global Transaction UUID (GTU) offset marker.",
      "Binlog Segment Index (BSI) block header.",
      "Version Vector Clock (VVC) epoch string.",
      "Log Sequence Number (LSN)."
    ],
    "answerIndex": 3,
    "explanation": "<p>PostgreSQL tags WAL positions with the Log Sequence Number (LSN). MySQL uses binlog coordinates or GTIDs for the same catch-up purpose.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Subtracting a follower's replay LSN from the leader's LSN gives exact lag in bytes.</p>"
  },
  {
    "id": "ddia_c6_e5",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Easy",
    "question": "What defines a <em>zero-disk architecture</em> (ZDA) database such as SlateDB or WarpStream?",
    "options": [
      "Data persists to object storage; disks cache only.",
      "All data lives solely in volatile CPU L2 cache RAM.",
      "Rows write straight to browser localStorage cookies.",
      "WAL segments flush to magnetic tape backup drives."
    ],
    "answerIndex": 0,
    "explanation": "<p>ZDA systems persist durable data directly in object storage (like S3/GCS) and treat local SSD and RAM strictly as disposable caches.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> ZDA trades higher raw latency for stateless, easy-to-operate nodes.</p>"
  },
  {
    "id": "ddia_c6_e6",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Easy",
    "question": "What does <em>split brain</em> mean during a leader failover incident?",
    "options": [
      "A single read query scans two B-tree leaf pages.",
      "Two nodes both act as leader and accept writes.",
      "A follower splits its WAL across two local disks.",
      "A client caches two JSON schemas at the same time."
    ],
    "answerIndex": 1,
    "explanation": "<p>If two nodes both believe they hold leadership during a network partition, conflicting writes corrupt or lose data unless fencing stops the old leader.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Split brain is one of the most destructive failover bugs in distributed databases.</p>"
  },
  {
    "id": "ddia_c6_e7",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Easy",
    "question": "Which consistency guarantee ensures a user immediately sees their own just-submitted edit on reload?",
    "options": [
      "Linearizable total-order consensus reads.",
      "Sloppy quorum hinted-handoff recovery.",
      "Read-after-write (read-your-writes).",
      "Cross-shard eventual anti-entropy sync."
    ],
    "answerIndex": 2,
    "explanation": "<p>Read-after-write prevents the jarring bug where a user submits a form, refreshes immediately, and hits a lagging follower that omits their own write.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> It promises nothing about other users' writes, only your own.</p>"
  },
  {
    "id": "ddia_c6_e8",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Easy",
    "question": "How is an AWS-style cloud <em>region</em> different from an <em>availability zone</em>?",
    "options": [
      "Zones hold only backups while regions hold only caches.",
      "Regions sit inside one rack while zones span continents.",
      "Zones forbid synchronous replication between neighbors.",
      "A region groups multiple separate zone datacenters."
    ],
    "answerIndex": 3,
    "explanation": "<p>Each availability zone is a separate physical facility with independent power/cooling; a cloud region groups nearby zones over fast low-latency links.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Multi-zone survives one datacenter loss; multi-region survives an entire metro outage.</p>"
  },
  {
    "id": "ddia_c6_e9",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Easy",
    "question": "Which replication model does <strong>AWS DynamoDB</strong> actually use under the hood?",
    "options": [
      "Single-leader replication with Multi-Paxos.",
      "Leaderless Dynamo ring with sloppy quorums.",
      "Circular multi-leader replication across clients.",
      "Offline-first CRDT browser sync engine replication."
    ],
    "answerIndex": 0,
    "explanation": "<p>Despite sharing a name with the 2007 leaderless Dynamo paper, modern AWS DynamoDB runs single-leader replication backed by Multi-Paxos consensus.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Never confuse Dynamo (leaderless paper) with DynamoDB (single-leader service).</p>"
  },
  {
    "id": "ddia_c6_e10",
    "topic": "Ch. 6: Replication",
    "grade": "Ch. 6 • Easy",
    "question": "In leaderless replication with <code>n = 3</code>, <code>w = 2</code>, and <code>r = 2</code>, how many unavailable nodes can the database tolerate?",
    "options": [
      "Zero unavailable nodes (all 3 must stay online).",
      "One unavailable node (2 remain for reads/writes).",
      "Two unavailable nodes (1 suffices for quorum).",
      "Three unavailable nodes (quorum needs zero)."
    ],
    "answerIndex": 1,
    "explanation": "<p>With 2 nodes still reachable, both <code>w=2</code> writes and <code>r=2</code> reads succeed while preserving <code>w + r = 4 &gt; 3</code>.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Majority quorums tolerate up to <code>floor((n - 1) / 2)</code> dead replicas.</p>"
  },
  {
    "id": "ddia_c7_e1",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Easy",
    "question": "What is the primary reason to shard a database across multiple nodes instead of only adding read replicas?",
    "options": [
      "Data volume or write throughput exceeds a single node.",
      "Read replicas cannot serve SQL SELECT queries.",
      "Sharding eliminates the need for network encryption.",
      "Single-node databases cannot create B-tree indexes."
    ],
    "answerIndex": 0,
    "explanation": "<p>Read replicas handle high read throughput, but every leader still stores the full dataset and processes every write. Sharding splits data and writes across multiple machines.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Scale reads with replicas first; shard when storage or write throughput outgrows one machine.</p>"
  },
  {
    "id": "ddia_c7_e2",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Easy",
    "question": "How does PostgreSQL typically distinguish <em>partitioning</em> from <em>sharding</em>?",
    "options": [
      "Partitioning copies rows across regions; sharding is local.",
      "Partitioning splits a table on one host; sharding spans hosts.",
      "Partitioning is only for JSONB; sharding is for integers.",
      "Partitioning uses Raft; sharding uses gossip protocols."
    ],
    "answerIndex": 1,
    "explanation": "<p>In PostgreSQL terminology, partitioning breaks one large table into multiple files on the same machine (for example, to drop old months quickly), whereas sharding distributes subsets across multiple machines.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Always check vendor terminology: range, region, tablet, vBucket, vnode, and partition can all mean shard.</p>"
  },
  {
    "id": "ddia_c7_e3",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Easy",
    "question": "In a distributed database that combines sharding with single-leader replication, which statement is true?",
    "options": [
      "Every node holds only one replica of the entire dataset.",
      "Each shard must have two active leaders for failover.",
      "One node can lead some shards and follow others.",
      "Sharding replaces replication so followers are deleted."
    ],
    "answerIndex": 2,
    "explanation": "<p>Each record belongs to one shard, and each shard has one leader plus followers spread across other nodes. A single physical machine routinely acts as leader for some shards and follower for others.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Sharding and replication are orthogonal: shard for scale, replicate each shard for fault tolerance.</p>"
  },
  {
    "id": "ddia_c7_e4",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Easy",
    "question": "What is a <em>hot key</em> (celebrity key) in a sharded database?",
    "options": [
      "A primary key encrypted with a rotating TLS key.",
      "An expired cache key waiting for background eviction.",
      "A composite key containing three or more columns.",
      "One key receiving far more traffic than other keys."
    ],
    "answerIndex": 3,
    "explanation": "<p>Even when keys are evenly assigned across shards, a single popular entity (like a viral post or hospital-wide broadcast unit) concentrates disproportionate read or write load on one key and its owning shard.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Balanced key counts do not guarantee balanced traffic; always monitor per-shard CPU and IOPS skew.</p>"
  },
  {
    "id": "ddia_c7_e5",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Easy",
    "question": "Which workload benefit is the main advantage of <em>key-range sharding</em> over hash sharding?",
    "options": [
      "Fast range scans over nearby sorted partition keys.",
      "Zero possibility of hot shards on timestamp writes.",
      "Automatic elimination of secondary index updates.",
      "Guaranteed equal row counts with fixed letter splits."
    ],
    "answerIndex": 0,
    "explanation": "<p>Because keys stay sorted within each contiguous shard range (like encyclopedia volumes), range scans fetch sequential records from a single shard efficiently.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Choose key-range sharding when range queries over the partition key matter, and watch closely for sequential write hot spots.</p>"
  },
  {
    "id": "ddia_c7_e6",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Easy",
    "question": "Which database sharding model is used when you want range queries on the partition key to be unnecessary and keys spread uniformly?",
    "options": [
      "Single-column timestamp range sharding.",
      "Hashing the partition key before mapping to a shard.",
      "Storing all rows on one leader without partitioning.",
      "Manual alphabetical boundaries spaced two letters apart."
    ],
    "answerIndex": 1,
    "explanation": "<p>A good deterministic hash function maps even very similar keys uniformly across the hash space, eliminating natural clustering at the cost of losing range scans over the partition key.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Hash the partition key when access is mostly point lookups by key and uniform write distribution is the priority.</p>"
  },
  {
    "id": "ddia_c7_e7",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Easy",
    "question": "What does the word <em>consistent</em> mean in <em>consistent hashing</em>?",
    "options": [
      "Every read always sees the most recent committed write.",
      "Cross-shard SQL transactions satisfy ACID serializability.",
      "Most keys stay on the same shard when nodes change.",
      "Replicas use synchronous ACK before replying to clients."
    ],
    "answerIndex": 2,
    "explanation": "<p>Consistent hashing refers strictly to key placement stability when the number of shards or nodes changes; it has nothing to do with replica consistency (Ch. 6) or ACID consistency (Ch. 8).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Never confuse consistent hashing (data placement) with strong consistency (read/write ordering guarantees).</p>"
  },
  {
    "id": "ddia_c7_e8",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Easy",
    "question": "Why do systems like Redis, VoltDB, and FoundationDB sometimes use sharding even on a single physical machine?",
    "options": [
      "To force network round trips for local memory lookups.",
      "To disable B-tree and LSM-tree indexing inside RAM.",
      "To comply with cross-region GDPR residency laws.",
      "To spread load across CPU cores and NUMA memory banks."
    ],
    "answerIndex": 3,
    "explanation": "<p>Running one single-threaded shard process per CPU core avoids cross-core locking overhead and keeps memory accesses local to each core's NUMA bank.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Sharding is not just for clusters; partitioning state per core eliminates lock contention on modern multi-core hardware.</p>"
  },
  {
    "id": "ddia_c7_e9",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Easy",
    "question": "What is a <em>local secondary index</em> also called in information retrieval?",
    "options": [
      "A document-partitioned index.",
      "A term-partitioned global index.",
      "A rendezvous hash ring index.",
      "A gossip-replicated routing index."
    ],
    "answerIndex": 0,
    "explanation": "<p>With a local (document-partitioned) index, each shard maintains secondary index entries covering only the documents/records stored inside that shard.</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Local = document-partitioned (fast writes, scatter-gather reads). Global = term-partitioned (fast single-term reads, multi-shard writes).</p>"
  },
  {
    "id": "ddia_c7_e10",
    "topic": "Ch. 7: Sharding",
    "grade": "Ch. 7 • Easy",
    "question": "Which open-source statement is true about <em>network partitions (netsplits)</em> and <em>database partitioning (sharding)</em>?",
    "options": [
      "Adding shards automatically heals broken network switches.",
      "Network partitions require fixed 1,000-shard pre-splitting.",
      "Both refer to splitting a B-tree leaf page on disk.",
      "They are completely unrelated concepts sharing a word."
    ],
    "answerIndex": 3,
    "explanation": "<p>Database partitioning (sharding) intentionally splits data across nodes for scalability; a network partition (netsplit) is a fault where nodes cannot communicate over the network (Ch. 9).</p><p class='exp-tip'><strong>Architect's Takeaway:</strong> Saying 'sharding' instead of 'partitioning' in design docs avoids confusion with network netsplits.</p>"
  }
];
