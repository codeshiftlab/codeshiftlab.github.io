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
  }
];
