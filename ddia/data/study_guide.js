// DDIA 2nd Edition Study Guide
// Chapters 1 & 2: visual diagrams, concise notes, and self-checks
// Zero em dashes. High-contrast mobile-first diagrams.
window.QUIZ_STUDY_GUIDE = [

  // ═══════════════════════════════════════════════════════
  // CHAPTER 1: TRADE-OFFS IN DATA SYSTEMS ARCHITECTURE
  // ═══════════════════════════════════════════════════════
  {
    chapter: 1,
    level: "beginner",
    title: "1.1 Data-Intensive Apps, OLTP vs. OLAP & Systems of Record",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Most backend headaches are about moving, storing, and trusting data (not doing hard math). Always know which database is the real <em>truth</em> and which ones are just rebuildable <em>copies</em>.</div>
      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>OLTP</strong> (Online Transaction Processing: live user-facing DB)</span>
        <span class="term-chip">&middot; <strong>OLAP</strong> (Online Analytical Processing: big reporting/BI scans)</span>
        <span class="term-chip">&middot; <strong>BI</strong> (Business Intelligence dashboards)</span>
        <span class="term-chip">&middot; <strong>ETL / ELT</strong> (Extract, Transform, Load pipelines)</span>
        <span class="term-chip">&middot; <strong>QPS</strong> (queries per second)</span>
        <span class="term-chip">&middot; <strong>PK</strong> (Primary Key: unique row ID in a table)</span>
      </div>

      <h4>Diagram Key</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 42" width="640" height="42" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Color and pill legend for diagrams">
          <rect x="6" y="6" width="628" height="30" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <rect x="18" y="13" width="32" height="16" rx="3" fill="#dbeafe" stroke="#003366" stroke-width="0.9"/>
          <text x="34" y="24" text-anchor="middle" font-size="8" font-weight="700" fill="#003366">R</text>
          <text x="56" y="25" font-size="8.4" fill="#334155">Read op</text>

          <rect x="114" y="13" width="32" height="16" rx="3" fill="#fef3c7" stroke="#b45309" stroke-width="0.9"/>
          <text x="130" y="24" text-anchor="middle" font-size="8" font-weight="700" fill="#8f5600">W</text>
          <text x="152" y="25" font-size="8.4" fill="#334155">Write op</text>

          <rect x="216" y="14" width="14" height="14" rx="3" fill="#1c5b2a"/>
          <text x="236" y="25" font-size="8.4" fill="#1c5b2a" font-weight="700">Fast / safe</text>

          <rect x="312" y="14" width="14" height="14" rx="3" fill="#003366"/>
          <text x="332" y="25" font-size="8.4" fill="#003366" font-weight="700">Normal / truth</text>

          <rect x="424" y="14" width="14" height="14" rx="3" fill="#b45309"/>
          <text x="444" y="25" font-size="8.4" fill="#8f5600" font-weight="700">Trade-off / caution</text>

          <rect x="548" y="14" width="14" height="14" rx="3" fill="#a61b1b"/>
          <text x="568" y="25" font-size="8.4" fill="#8b1e1e" font-weight="700">Bottleneck</text>
        </svg>
      </div>

      <h4>OLTP vs. OLAP Query Execution</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 124" width="640" height="124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparison of OLTP point lookup versus OLAP full scan">
          <defs>
            <marker id="aq1g" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#1c5b2a"/></marker>
            <marker id="aq1o" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#b45309"/></marker>
          </defs>
          <!-- OLTP lane -->
          <rect x="8" y="8" width="624" height="50" rx="5" fill="#eaf4ec" stroke="#86c496" stroke-width="1.2"/>
          <rect x="18" y="20" width="64" height="24" rx="4" fill="#1c5b2a"/><text x="50" y="36" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">OLTP</text>
          <rect x="98" y="18" width="150" height="28" rx="4" fill="#fff" stroke="#1c5b2a"/><text x="173" y="36" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1c5b2a">SELECT * WHERE id = 42</text>
          <line x1="248" y1="32" x2="294" y2="32" stroke="#1c5b2a" stroke-width="1.6" marker-end="url(#aq1g)"/>
          <rect x="255" y="15" width="32" height="12" rx="2" fill="#dbeafe" stroke="#003366" stroke-width="0.7"/><text x="271" y="24" text-anchor="middle" font-size="7" font-weight="700" fill="#003366">R 1x</text>
          <rect x="298" y="18" width="158" height="28" rx="4" fill="#dcfce7" stroke="#2e8540"/><text x="377" y="36" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1c5b2a">Touches 1 row via PK index</text>
          <rect x="476" y="18" width="144" height="28" rx="4" fill="#1c5b2a"/><text x="548" y="36" text-anchor="middle" font-size="8.8" font-weight="700" fill="#fff">~0.4 ms · 10k+ req/s</text>

          <!-- OLAP lane -->
          <rect x="8" y="66" width="624" height="50" rx="5" fill="#fef6df" stroke="#d9a72e" stroke-width="1.2"/>
          <rect x="18" y="78" width="64" height="24" rx="4" fill="#b45309"/><text x="50" y="94" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">OLAP</text>
          <rect x="98" y="76" width="150" height="28" rx="4" fill="#fff" stroke="#b45309"/><text x="173" y="94" text-anchor="middle" font-size="8.4" font-weight="700" fill="#8f5600">SELECT SUM(rev) GROUP BY…</text>
          <line x1="248" y1="90" x2="294" y2="90" stroke="#b45309" stroke-width="1.8" marker-end="url(#aq1o)"/>
          <rect x="252" y="73" width="38" height="12" rx="2" fill="#fee2e2" stroke="#a61b1b" stroke-width="0.7"/><text x="271" y="82" text-anchor="middle" font-size="6.8" font-weight="700" fill="#8b1e1e">R 50M</text>
          <rect x="298" y="76" width="158" height="28" rx="4" fill="#fef3c7" stroke="#b45309"/><text x="377" y="94" text-anchor="middle" font-size="8.4" font-weight="700" fill="#8f5600">Scans 3 columns · 50M rows</text>
          <rect x="476" y="76" width="144" height="28" rx="4" fill="#b45309"/><text x="548" y="94" text-anchor="middle" font-size="8.8" font-weight="700" fill="#fff">~4.2 s · few heavy Qs</text>
        </svg>
      </div>

      <p>A <strong>data-intensive</strong> app fights volume, change speed, concurrency, and failures. A <strong>compute-intensive</strong> app fights raw CPU math. Backends usually snap together 5 standard building blocks:</p>
      <ul>
        <li><strong>Databases:</strong> Store data durably so you can find it later.</li>
        <li><strong>Caches:</strong> Remember expensive results to make reads fast.</li>
        <li><strong>Search indexes:</strong> Filter and search text quickly.</li>
        <li><strong>Stream processors:</strong> React to events within seconds.</li>
        <li><strong>Batch processors:</strong> Crunch big piles of accumulated data on a schedule.</li>
      </ul>

      <h4>Operational (OLTP) vs. Analytical (OLAP)</h4>
      <table class="guide-table">
        <tr><th>Dimension</th><th>OLTP (Operational)</th><th>OLAP (Analytical)</th></tr>
        <tr><td><strong>Main read</strong></td><td><strong>Point query</strong> (fetch a few rows by key)</td><td>Scan &amp; aggregate millions of rows</td></tr>
        <tr><td><strong>Main write</strong></td><td>Single-row insert, update, delete</td><td>Bulk import (ETL/ELT) or event stream</td></tr>
        <tr><td><strong>Users</strong></td><td>End users via app code</td><td>Internal analysts, BI tools, ML scientists</td></tr>
        <tr><td><strong>Queries</strong></td><td>Fixed, baked into code (safe &amp; fast)</td><td>Ad-hoc exploratory SQL</td></tr>
        <tr><td><strong>Represents</strong></td><td>Latest current state</td><td>History of events over time</td></tr>
        <tr><td><strong>Scale</strong></td><td>GBs to TBs (many small QPS)</td><td>TBs to PBs (fewer heavy queries)</td></tr>
      </table>
      <p><strong>Real-time / product analytics</strong> (ClickHouse, Pinot, Druid) sits in the middle: live-ingested aggregates served directly inside user-facing features with low latency.</p>

      <h4>System of Record vs. Derived Data (Visual Map)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 130" width="640" height="130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="System of Record feeding Derived Data stores">
          <defs>
            <marker id="ar1" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#003366"/>
            </marker>
          </defs>
          <rect x="20" y="34" width="166" height="62" rx="6" fill="#003366"/>
          <text x="103" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">System of Record</text>
          <text x="103" y="77" text-anchor="middle" font-size="9.5" fill="#fcba19">Written first · Source of truth</text>

          <line x1="186" y1="50" x2="256" y2="28" stroke="#003366" stroke-width="1.6" marker-end="url(#ar1)"/>
          <line x1="186" y1="65" x2="256" y2="65" stroke="#003366" stroke-width="1.6" marker-end="url(#ar1)"/>
          <line x1="186" y1="80" x2="256" y2="102" stroke="#003366" stroke-width="1.6" marker-end="url(#ar1)"/>

          <rect x="260" y="10" width="170" height="32" rx="5" fill="#eaf4ec" stroke="#2e8540" stroke-width="1.5"/>
          <text x="345" y="30" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1c5b2a">Cache (Redis)</text>

          <rect x="260" y="49" width="170" height="32" rx="5" fill="#eef3f8" stroke="#003366" stroke-width="1.5"/>
          <text x="345" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="#003366">Search Index</text>

          <rect x="260" y="88" width="170" height="32" rx="5" fill="#fef6df" stroke="#b45309" stroke-width="1.5"/>
          <text x="345" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8f5600">Warehouse / ML Model</text>

          <rect x="456" y="18" width="166" height="94" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,3"/>
          <text x="539" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Derived Data Test</text>
          <text x="539" y="66" text-anchor="middle" font-size="9.5" fill="#334155">If wiped tonight,</text>
          <text x="539" y="81" text-anchor="middle" font-size="9.5" fill="#334155">can you rebuild it?</text>
          <text x="539" y="99" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1c5b2a">YES = derived copy</text>
        </svg>
      </div>

      <p><strong>Key nuance:</strong> A database product itself is neutral. Whether Redis or Postgres is a system of record or derived data depends strictly on <em>how your app uses it</em>.</p>

      <h4>Concrete Example: One E-Commerce Order Across Layers</h4>
      <ul>
        <li><strong>Truth (database write):</strong> Inserting the order row into Postgres commits the authoritative record inside one ACID transaction.</li>
        <li><strong>Derived copy (in-memory cache read):</strong> Redis caches the hot product page for 60 seconds so repeat reads avoid database load.</li>
        <li><strong>Derived copy (search index read):</strong> Elasticsearch indexes product titles and descriptions for typo-tolerant filtering.</li>
        <li><strong>Derived copy (warehouse analytical scan):</strong> A nightly pipeline copies orders into a columnar warehouse so BI dashboards never touch live Postgres.</li>
      </ul>

      <h4>How to Verify It (Postgres)</h4>
      <pre><code>-- Compare a PK point lookup (OLTP) vs. a full scan (OLAP)
EXPLAIN ANALYZE SELECT * FROM orders WHERE id = 42;
-- Look for: "Index Scan using orders_pkey" (sub-millisecond)
EXPLAIN ANALYZE SELECT customer_id, SUM(total) FROM orders GROUP BY customer_id;
-- Look for: "Seq Scan on orders" (reads every row from disk/cache)</code></pre>
    
      <div class="callout-watchout"><strong>Common Trap (Mixing OLTP &amp; OLAP):</strong> Running heavy reporting/BI scans directly against your live OLTP production database steals CPU, RAM, and disk I/O from real users. Route analytics to a replica, warehouse, or batch rollup instead.</div>
    `,
    tip: "One whiteboard test clears up 80% of architecture confusion: label every store either <strong>Truth</strong> (system of record) or <strong>Copy</strong> (derived data).",
    selfCheck: [
      { q: "Why shouldn't end users run arbitrary SQL directly against an OLTP database?", a: "Authorization risk (seeing or editing other users' rows) and performance risk (one heavy scan slowing down everyone else)." },
      { q: "What makes a dataset 'derived data' rather than a 'system of record'?", a: "It is built from authoritative data elsewhere. If wiped, you can rebuild it from the original source." },
      { q: "Which class of systems serves user-facing analytical charts at low latency?", a: "Real-time / product analytics systems (ClickHouse, Apache Pinot, Apache Druid)." }
    ]
  },

  {
    chapter: 1,
    level: "beginner",
    title: "1.2 Warehouses, Data Lakes, ETL/ELT, HTAP & Reverse ETL",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Keep live customer traffic separate from heavy reporting. Copy raw data out to a cheap lake (for ML) or clean warehouse (for SQL), then send useful results back if the app needs them.</div>
      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>HTAP</strong> (Hybrid Transactional/Analytical Processing)</span>
        <span class="term-chip">&middot; <strong>PII</strong> (Personally Identifiable Information, e.g., email, SSN)</span>
        <span class="term-chip">&middot; <strong>ML / NLP</strong> (Machine Learning / Natural Language Processing)</span>
        <span class="term-chip">&middot; <strong>Reverse ETL</strong> (syncing warehouse outputs back into live app DBs/CRMs)</span>
        <span class="term-chip">&middot; <strong>CRM</strong> (Customer Relationship Management, e.g., Salesforce)</span>
        <span class="term-chip">&middot; <strong>Parquet / Avro</strong> (compact columnar / row file formats for data lakes)</span>
      </div>

      <p>Companies separate OLTP from OLAP for four practical reasons: <strong>data silos</strong> across many apps, <strong>heavy scan interference</strong>, <strong>different schemas</strong> (normalized vs. analytics-friendly), and <strong>security boundaries</strong> keeping PII isolated.</p>

      <div class="svg-wrap">
        <svg viewBox="0 0 640 165" width="640" height="165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Operational databases feeding Data Lake and Data Warehouse via ETL/ELT, with Reverse ETL feeding back">
          <defs>
            <marker id="arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#003366"/>
            </marker>
            <marker id="arrG" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#b45309"/>
            </marker>
          </defs>
          <rect x="12" y="16" width="122" height="36" rx="5" fill="#eef3f8" stroke="#003366" stroke-width="1.5"/>
          <text x="73" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#003366">OLTP Service A</text>
          <rect x="12" y="64" width="122" height="36" rx="5" fill="#eef3f8" stroke="#003366" stroke-width="1.5"/>
          <text x="73" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#003366">OLTP Service B</text>
          <rect x="12" y="112" width="122" height="36" rx="5" fill="#fef6df" stroke="#b45309" stroke-width="1.5"/>
          <text x="73" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#8f5600">SaaS APIs (CRM)</text>

          <rect x="184" y="54" width="108" height="56" rx="5" fill="#003366"/>
          <text x="238" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Data Pipelines</text>
          <text x="238" y="96" text-anchor="middle" font-size="9.5" fill="#fcba19">ETL / ELT / Streams</text>

          <rect x="342" y="22" width="126" height="46" rx="5" fill="#eaf4ec" stroke="#2e8540" stroke-width="1.5"/>
          <text x="405" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#1c5b2a">Data Lake</text>
          <text x="405" y="57" text-anchor="middle" font-size="9" fill="#1c5b2a">Raw Files (Parquet/ML)</text>

          <rect x="342" y="96" width="126" height="46" rx="5" fill="#eef3f8" stroke="#003366" stroke-width="1.5"/>
          <text x="405" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#003366">Data Warehouse</text>
          <text x="405" y="131" text-anchor="middle" font-size="9" fill="#003366">SQL / BI Schemas</text>

          <rect x="516" y="22" width="110" height="46" rx="5" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
          <text x="571" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">ML / Science</text>
          <text x="571" y="57" text-anchor="middle" font-size="9" fill="#475569">Python / Spark</text>

          <rect x="516" y="96" width="110" height="46" rx="5" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
          <text x="571" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">BI Dashboards</text>
          <text x="571" y="131" text-anchor="middle" font-size="9" fill="#475569">Looker / Power BI</text>

          <line x1="134" y1="34" x2="181" y2="68" stroke="#003366" stroke-width="1.5" marker-end="url(#arr)"/>
          <line x1="134" y1="82" x2="181" y2="82" stroke="#003366" stroke-width="1.5" marker-end="url(#arr)"/>
          <line x1="134" y1="130" x2="181" y2="96" stroke="#b45309" stroke-width="1.5" marker-end="url(#arrG)"/>
          <line x1="292" y1="68" x2="339" y2="47" stroke="#003366" stroke-width="1.5" marker-end="url(#arr)"/>
          <line x1="292" y1="96" x2="339" y2="118" stroke="#003366" stroke-width="1.5" marker-end="url(#arr)"/>
          <line x1="405" y1="68" x2="405" y2="93" stroke="#003366" stroke-width="1.5" marker-end="url(#arr)"/>
          <line x1="468" y1="45" x2="513" y2="45" stroke="#003366" stroke-width="1.5" marker-end="url(#arr)"/>
          <line x1="468" y1="119" x2="513" y2="119" stroke="#003366" stroke-width="1.5" marker-end="url(#arr)"/>
          <path d="M571,142 L571,158 L73,158 L73,103" fill="none" stroke="#b45309" stroke-width="1.3" stroke-dasharray="4,3" marker-end="url(#arrG)"/>
          <text x="320" y="155" text-anchor="middle" font-size="8.5" font-weight="700" fill="#8f5600">Reverse ETL (scores, ML models, recs back to operational apps)</text>
        </svg>
      </div>

      <ul>
        <li><strong>ETL vs. ELT:</strong> <em>ETL</em> cleans/transforms before loading; <em>ELT</em> loads raw first and transforms inside the warehouse (the <strong>sushi principle: "raw data is better"</strong>).</li>
        <li><strong>Warehouse vs. Data Lake:</strong> Warehouses enforce SQL/BI schemas. Lakes hold cheap raw files (Parquet, Avro, images, text, audio, matrices) great for <strong>feature engineering</strong>, NLP, and Python/Spark ML.</li>
        <li><strong>DataOps:</strong> Engineering discipline applying automation, testing, governance, and compliance practices to analytical data pipelines.</li>
        <li><strong>HTAP:</strong> Hybrid systems blending OLTP + analytics in one product (useful for fraud detection), though many pair separate engines under the hood and still don't replace a company-wide warehouse across dozens of microservices.</li>
        <li><strong>Reverse ETL:</strong> Pushing derived analytical outputs (risk scores, recommendations) back into live operational apps.</li>
      </ul>

      <h4>Warehouse vs. Data Lake vs. Lakehouse</h4>
      <table class="guide-table">
        <tr><th>Approach</th><th>Schema Timing</th><th>Best For</th><th>Watch Out For</th></tr>
        <tr><td><strong>Data Warehouse</strong></td><td>Schema-on-write (structured first)</td><td>Fast BI SQL, finance, executive dashboards</td><td>Higher storage/compute cost for raw blobs</td></tr>
        <tr><td><strong>Data Lake</strong></td><td>Schema-on-read (raw files first)</td><td>ML training, logs, images, reprocessing history</td><td>"Data swamp" without catalog &amp; ownership</td></tr>
        <tr><td><strong>Lakehouse</strong></td><td>Table format over lake files (e.g., Iceberg, Delta)</td><td>One copy serving both SQL BI and Spark/Python ML</td><td>Extra compaction &amp; metadata tuning</td></tr>
      </table>

      <p><strong>How to verify a pipeline:</strong> Check two numbers daily: <strong>freshness lag</strong> (newest timestamp in the warehouse vs. newest write in the OLTP database) and <strong>row-count reconciliation</strong> (source DB rows written vs. target rows landed for yesterday's partition).</p>
    
      <div class="callout-watchout"><strong>Common Trap (Unguarded Reverse ETL):</strong> Pushing bulk warehouse updates straight back into an OLTP database or external API without rate limits and idempotency keys can trigger write spikes and duplicate records.</div>
    `,
    tip: "<strong>Data Engineer</strong> = builds the pipelines &amp; data infrastructure. <strong>Analytics Engineer</strong> = models clean analytical tables for BI &amp; ML teams.",
    selfCheck: [
      { q: "What is the 'sushi principle' in data lake architecture?", a: "Raw data is better: keeping unmodified source data lets future teams re-transform it freely without losing detail." },
      { q: "Why doesn't HTAP eliminate the enterprise data warehouse?", a: "Organizations have dozens of separate microservice databases and SaaS APIs; one central warehouse is still needed to join across them." },
      { q: "Give a concrete example of Reverse ETL.", a: "Sending ML-computed product recommendations or risk scores from analytics back into an operational backend database." }
    ]
  },

  {
    chapter: 1,
    level: "intermediate",
    title: "1.3 Cloud vs. Self-Hosting & Cloud-Native Disaggregation",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Cloud trades control for speed and elastic billing. Cloud-native databases split storage from compute so machines can crash or scale without losing data.</div>
      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>EBS</strong> (Elastic Block Store: AWS networked virtual disk)</span>
        <span class="term-chip">&middot; <strong>VM</strong> (virtual machine)</span>
        <span class="term-chip">&middot; <strong>SRE</strong> (Site Reliability Engineer)</span>
        <span class="term-chip">&middot; <strong>RAID</strong> (Redundant Array of Independent Disks)</span>
        <span class="term-chip">&middot; <strong>IaaS / SaaS</strong> (rented raw VMs vs. vendor-operated software APIs)</span>
        <span class="term-chip">&middot; <strong>FinOps</strong> (managing cloud spend as part of engineering)</span>
      </div>

      <h4>The Build vs. Buy &amp; Operations Spectrum</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 82" width="640" height="82" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Spectrum from bespoke in-house software to SaaS cloud services">
          <rect x="10" y="20" width="116" height="40" rx="5" fill="#003366"/>
          <text x="68" y="38" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">Bespoke In-House</text>
          <text x="68" y="51" text-anchor="middle" font-size="8" fill="#fcba19">Build + Operate</text>

          <rect x="136" y="20" width="116" height="40" rx="5" fill="#1e4976"/>
          <text x="194" y="38" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">On-Prem Self-Host</text>
          <text x="194" y="51" text-anchor="middle" font-size="8" fill="#dbe6f2">Your rack / servers</text>

          <rect x="262" y="20" width="116" height="40" rx="5" fill="#3a6b9f"/>
          <text x="320" y="38" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">IaaS Cloud VM</text>
          <text x="320" y="51" text-anchor="middle" font-size="8" fill="#eef3f8">Rent VM, you ops</text>

          <rect x="388" y="20" width="116" height="40" rx="5" fill="#eef3f8" stroke="#003366" stroke-width="1.3"/>
          <text x="446" y="38" text-anchor="middle" font-size="9.5" font-weight="700" fill="#003366">Managed Service</text>
          <text x="446" y="51" text-anchor="middle" font-size="8" fill="#475569">OSS run by vendor</text>

          <rect x="514" y="20" width="116" height="40" rx="5" fill="#fef6df" stroke="#b45309" stroke-width="1.5"/>
          <text x="572" y="38" text-anchor="middle" font-size="9.5" font-weight="700" fill="#8f5600">Cloud / SaaS</text>
          <text x="572" y="51" text-anchor="middle" font-size="8" fill="#8f5600">API only, vendor ops</text>

          <text x="14" y="13" font-size="8.5" font-weight="700" fill="#003366">← More control &amp; ops effort</text>
          <text x="626" y="13" text-anchor="end" font-size="8.5" font-weight="700" fill="#8f5600">Less ops effort, more lock-in →</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Factor</th><th>Favors Cloud Service</th><th>Favors Self-Hosting (On-Premises)</th></tr>
        <tr><td><strong>Traffic shape</strong></td><td>Spiky / bursty / idle (e.g., interactive OLAP)</td><td>Steady, predictable, high utilization</td></tr>
        <tr><td><strong>Team skills</strong></td><td>No in-house ops experience with that tool</td><td>Strong ops team who can deeply tune it</td></tr>
        <tr><td><strong>Key downsides</strong></td><td>Vendor lock-in, outages, black-box debugging, sanctions</td><td>Hardware/RAID care, OS patches, capacity &amp; staffing</td></tr>
      </table>

      <h4>Coupled vs. Cloud-Native Disaggregated Storage &amp; Compute</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 144" width="640" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Traditional coupled nodes versus cloud-native separated storage and compute">
          <rect x="14" y="12" width="286" height="118" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>
          <text x="157" y="32" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Traditional (Coupled)</text>
          <rect x="34" y="46" width="110" height="68" rx="4" fill="#eef3f8" stroke="#003366" stroke-width="1.5"/>
          <text x="89" y="71" text-anchor="middle" font-size="10" font-weight="700" fill="#003366">Node 1</text>
          <text x="89" y="88" text-anchor="middle" font-size="9" fill="#475569">CPU + RAM</text>
          <text x="89" y="102" text-anchor="middle" font-size="9" fill="#475569">Local RAID Disk</text>
          <rect x="170" y="46" width="110" height="68" rx="4" fill="#eef3f8" stroke="#003366" stroke-width="1.5"/>
          <text x="225" y="71" text-anchor="middle" font-size="10" font-weight="700" fill="#003366">Node 2</text>
          <text x="225" y="88" text-anchor="middle" font-size="9" fill="#475569">CPU + RAM</text>
          <text x="225" y="102" text-anchor="middle" font-size="9" fill="#475569">Local RAID Disk</text>

          <rect x="340" y="12" width="286" height="118" rx="6" fill="#f8fafc" stroke="#003366" stroke-width="1.5"/>
          <text x="483" y="32" text-anchor="middle" font-size="11" font-weight="700" fill="#003366">Cloud-Native (Disaggregated)</text>
          <rect x="358" y="46" width="76" height="30" rx="4" fill="#003366"/>
          <text x="396" y="65" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">Compute</text>
          <rect x="445" y="46" width="76" height="30" rx="4" fill="#003366"/>
          <text x="483" y="65" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">Compute</text>
          <rect x="532" y="46" width="76" height="30" rx="4" fill="#003366"/>
          <text x="570" y="65" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">Compute</text>
          <line x1="396" y1="76" x2="430" y2="92" stroke="#b45309" stroke-width="1.4"/>
          <line x1="483" y1="76" x2="483" y2="92" stroke="#b45309" stroke-width="1.4"/>
          <line x1="570" y1="76" x2="536" y2="92" stroke="#b45309" stroke-width="1.4"/>
          <rect x="366" y="92" width="234" height="28" rx="4" fill="#fef6df" stroke="#fcba19" stroke-width="1.8"/>
          <text x="483" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="#8f5600">Object Storage (S3 / Blob / R2) · Durable</text>
        </svg>
      </div>

      <ul>
        <li><strong>Local VM disk = ephemeral cache:</strong> Lost if the VM dies or moves to new hardware.</li>
        <li><strong>Virtual block disk (EBS):</strong> Emulates 4 KiB blocks over the network, exposing every I/O to network latency and glitches.</li>
        <li><strong>Object storage (S3 / Blob / R2):</strong> Ideal for large immutable blocks (KB to GB), so cloud-native OLTP DBs (Aurora, Spanner) batch small updates in a separate log tier before flushing big blocks.</li>
      </ul>

      <h4>Where Do My 200 Bytes Go?</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 124" width="640" height="124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Virtual block disk writes versus cloud-native batched object storage writes">
          <defs>
            <marker id="wRed" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#a61b1b"/></marker>
            <marker id="wGrn" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#1c5b2a"/></marker>
          </defs>
          <!-- EBS lane -->
          <rect x="8" y="8" width="624" height="50" rx="5" fill="#fef2f2" stroke="#e6b8b8" stroke-width="1.2"/>
          <rect x="18" y="20" width="90" height="24" rx="4" fill="#a61b1b"/><text x="63" y="36" text-anchor="middle" font-size="8.6" font-weight="700" fill="#fff">Lift-and-Shift</text>
          <rect x="122" y="18" width="102" height="28" rx="4" fill="#fff" stroke="#a61b1b"/><text x="173" y="36" text-anchor="middle" font-size="8.5" font-weight="700" fill="#8b1e1e">UPDATE 200 B</text>
          <line x1="224" y1="32" x2="274" y2="32" stroke="#a61b1b" stroke-width="1.6" marker-end="url(#wRed)"/>
          <rect x="228" y="14" width="42" height="13" rx="2" fill="#fee2e2" stroke="#a61b1b" stroke-width="0.7"/><text x="249" y="23" text-anchor="middle" font-size="6.8" font-weight="700" fill="#8b1e1e">W 4KiB</text>
          <rect x="278" y="18" width="166" height="28" rx="4" fill="#fee2e2" stroke="#a61b1b"/><text x="361" y="36" text-anchor="middle" font-size="8.2" font-weight="700" fill="#8b1e1e">Network block hop (EBS)</text>
          <rect x="462" y="18" width="158" height="28" rx="4" fill="#fff" stroke="#a61b1b"/><text x="541" y="36" text-anchor="middle" font-size="8.1" font-weight="700" fill="#8b1e1e">p99 spikes on net jitter</text>

          <!-- Cloud-native lane -->
          <rect x="8" y="66" width="624" height="50" rx="5" fill="#eaf4ec" stroke="#86c496" stroke-width="1.2"/>
          <rect x="18" y="78" width="90" height="24" rx="4" fill="#1c5b2a"/><text x="63" y="94" text-anchor="middle" font-size="8.6" font-weight="700" fill="#fff">Cloud-Native</text>
          <rect x="122" y="76" width="102" height="28" rx="4" fill="#fff" stroke="#1c5b2a"/><text x="173" y="94" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1c5b2a">UPDATE 200 B</text>
          <line x1="224" y1="90" x2="262" y2="90" stroke="#1c5b2a" stroke-width="1.6" marker-end="url(#wGrn)"/>
          <rect x="266" y="76" width="112" height="28" rx="4" fill="#dcfce7" stroke="#2e8540"/><text x="322" y="94" text-anchor="middle" font-size="8.1" font-weight="700" fill="#1c5b2a">Fast Log / Buffer Tier</text>
          <line x1="378" y1="90" x2="430" y2="90" stroke="#1c5b2a" stroke-width="1.8" marker-end="url(#wGrn)"/>
          <rect x="383" y="72" width="42" height="13" rx="2" fill="#fef3c7" stroke="#b45309" stroke-width="0.7"/><text x="404" y="81" text-anchor="middle" font-size="6.8" font-weight="700" fill="#8f5600">W 16MB</text>
          <rect x="434" y="76" width="186" height="28" rx="4" fill="#1c5b2a"/><text x="527" y="94" text-anchor="middle" font-size="8.4" font-weight="700" fill="#fff">Immutable S3 Blob · Durable</text>
        </svg>
      </div>

      <ul>
        <li><strong>Multitenant systems:</strong> Multiple customers share hardware for efficiency, requiring strict security isolation and noisy-neighbor limits.</li>
        <li><strong>Cloud ops shift (DevOps/SRE):</strong> Less racking disks, more automation, service integration, monitoring <strong>quotas</strong>, and <strong>FinOps</strong> (capacity planning becomes cost optimization).</li>
        <li><strong>Cross-AZ and egress surprise:</strong> Cloud storage looks cheap per GB, yet network bytes transferred across Availability Zones (AZs) or out to the internet add both <em>HTTP/TCP latency</em> and recurring egress fees.</li>
      </ul>

      <p><strong>How to verify it:</strong> Before committing to a cloud DB tier, check (1) your <strong>connection limit</strong> against app replica count, (2) <strong>provisioned IOPS / network disk p99</strong> under write bursts, and (3) whether cross-region backups or chatty replicas trigger hidden data-transfer charges.</p>
    
      <div class="callout-watchout"><strong>Common Trap ("Managed = Zero Ops"):</strong> Cloud-managed databases remove patching and backups, <em>not</em> schema design, bad SQL, missing indexes, or connection-pool exhaustion. You still own query performance and cost runaway.</div>
    `,
    tip: "In the cloud, <strong>capacity planning turns into financial planning</strong>, and forgotten service quotas (like max concurrent connections) still cause outages.",
    selfCheck: [
      { q: "Why do cloud-native databases avoid treating VM local disks as durable storage?", a: "If a VM fails or moves to different hardware, its local disk vanishes, so it is treated only as an ephemeral cache." },
      { q: "What is the main drawback of running a traditional DB on virtual block storage (EBS)?", a: "Every 4 KiB disk I/O becomes a remote network call, adding emulation overhead and jitter sensitivity." },
      { q: "Why do cloud-native OLTP DBs add a separate layer in front of S3?", a: "Object storage excels at large immutable blobs, not tiny random 200-byte row updates." }
    ]
  },

  {
    chapter: 1,
    level: "intermediate",
    title: "1.4 Single-Node vs. Distributed Systems (& When NOT to Distribute)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Every network hop adds failure modes that do not exist inside one machine. Stay single-node until a concrete reason forces you to distribute.</div>
      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>AZ</strong> (Availability Zone: isolated datacenter in a cloud region)</span>
        <span class="term-chip">&middot; <strong>HA</strong> (High Availability: staying up when one node fails)</span>
        <span class="term-chip">&middot; <strong>RAM</strong> (Random-Access Memory)</span>
        <span class="term-chip">&middot; <strong>COST</strong> (Configuration that Outperforms a Single Thread)</span>
        <span class="term-chip">&middot; <strong>ACID</strong> (Atomicity, Consistency, Isolation, Durability: transaction guarantees)</span>
        <span class="term-chip">&middot; <strong>GC</strong> (Garbage Collection pause that briefly freezes a process)</span>
      </div>

      <h4>9 Legitimate Reasons to Distribute</h4>
      <ul>
        <li><strong>Inherent distribution</strong> (users on separate devices) · <strong>Service calls</strong> (decoupled cloud storage/compute)</li>
        <li><strong>Fault tolerance / HA</strong> (survive node/AZ/region loss) · <strong>Scalability</strong> (past one box)</li>
        <li><strong>Latency</strong> (place servers near global users) · <strong>Elasticity</strong> (scale down idle spikes)</li>
        <li><strong>Specialized hardware</strong> (storage-heavy vs. CPU/RAM vs. GPU)</li>
        <li><strong>Data residency</strong> (legal rules keeping user data inside a country) · <strong>Sustainability</strong> (run flexible batch jobs when/where low-carbon power is abundant)</li>
      </ul>

      <div class="svg-wrap">
        <svg viewBox="0 0 640 120" width="640" height="120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="In-process call versus remote network call with ambiguous timeout">
          <rect x="16" y="14" width="230" height="90" rx="6" fill="#eaf4ec" stroke="#2e8540" stroke-width="1.5"/>
          <text x="131" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#1c5b2a">Single Process (Local Call)</text>
          <text x="131" y="58" text-anchor="middle" font-size="9.5" fill="#1e293b">Nanoseconds · Known outcome</text>
          <text x="131" y="75" text-anchor="middle" font-size="9.5" fill="#1e293b">ACID in one DB · Simple debug</text>
          <text x="131" y="93" text-anchor="middle" font-size="9" font-weight="700" fill="#1c5b2a">Default until forced out!</text>

          <rect x="276" y="14" width="348" height="90" rx="6" fill="#fbeaea" stroke="#d8292f" stroke-width="1.5"/>
          <text x="450" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#9e1c20">Network Call (Distributed Ambiguity)</text>
          <rect x="296" y="50" width="76" height="32" rx="4" fill="#003366"/>
          <text x="334" y="70" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">Caller</text>
          <line x1="372" y1="60" x2="520" y2="60" stroke="#d8292f" stroke-width="1.8" stroke-dasharray="4,3"/>
          <text x="446" y="55" text-anchor="middle" font-size="8.5" font-weight="700" fill="#9e1c20">Timeout! Did it run?</text>
          <line x1="520" y1="74" x2="372" y2="74" stroke="#475569" stroke-width="1.4" stroke-dasharray="3,3"/>
          <text x="446" y="89" text-anchor="middle" font-size="8.5" fill="#475569">Unsafe blind retry if not idempotent</text>
          <rect x="524" y="50" width="78" height="32" rx="4" fill="#003366"/>
          <text x="563" y="70" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">Service B</text>
        </svg>
      </div>

      <ul>
        <li><strong>Ambiguous timeouts:</strong> You cannot tell whether the request dropped before arriving, failed mid-way, or succeeded while the reply dropped.</li>
      </ul>

      <h4>4 Ways One Request Can Time Out</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 124" width="640" height="124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four indistinguishable causes of a network timeout">
          <!-- Case 1 -->
          <rect x="8" y="8" width="148" height="106" rx="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
          <text x="82" y="26" text-anchor="middle" font-size="9" font-weight="700" fill="#003366">1. Request Lost</text>
          <line x1="26" y1="44" x2="88" y2="62" stroke="#d8292f" stroke-width="2" stroke-dasharray="3,2"/>
          <text x="94" y="67" font-size="11" font-weight="700" fill="#d8292f">✕</text>
          <text x="82" y="88" text-anchor="middle" font-size="8" fill="#334155">Server never saw it</text>
          <text x="82" y="102" text-anchor="middle" font-size="7.8" font-weight="700" fill="#1c5b2a">DB state: unchanged</text>

          <!-- Case 2 -->
          <rect x="166" y="8" width="148" height="106" rx="5" fill="#fef6df" stroke="#d9a72e" stroke-width="1.2"/>
          <text x="240" y="26" text-anchor="middle" font-size="9" font-weight="700" fill="#8f5600">2. Crashed Mid-Work</text>
          <line x1="184" y1="44" x2="290" y2="64" stroke="#003366" stroke-width="1.8"/>
          <text x="292" y="69" font-size="11" font-weight="700" fill="#d8292f">✕</text>
          <text x="240" y="88" text-anchor="middle" font-size="8" fill="#334155">Process died midway</text>
          <text x="240" y="102" text-anchor="middle" font-size="7.8" font-weight="700" fill="#8f5600">DB state: unknown</text>

          <!-- Case 3 -->
          <rect x="324" y="8" width="148" height="106" rx="5" fill="#fbeaea" stroke="#d8292f" stroke-width="1.3"/>
          <text x="398" y="26" text-anchor="middle" font-size="9" font-weight="700" fill="#9e1c20">3. Reply Lost</text>
          <line x1="342" y1="42" x2="452" y2="56" stroke="#1c5b2a" stroke-width="1.8"/>
          <text x="454" y="60" font-size="9" font-weight="700" fill="#1c5b2a">✓</text>
          <line x1="452" y1="68" x2="394" y2="76" stroke="#d8292f" stroke-width="1.8" stroke-dasharray="3,2"/>
          <text x="382" y="80" font-size="10" font-weight="700" fill="#d8292f">✕</text>
          <text x="398" y="92" text-anchor="middle" font-size="8" fill="#334155">Retry = DOUBLE charge!</text>
          <text x="398" y="104" text-anchor="middle" font-size="7.8" font-weight="700" fill="#9e1c20">DB state: COMMITTED</text>

          <!-- Case 4 -->
          <rect x="482" y="8" width="148" height="106" rx="5" fill="#eef3f8" stroke="#003366" stroke-width="1.2"/>
          <text x="556" y="26" text-anchor="middle" font-size="9" font-weight="700" fill="#003366">4. Just Slow (GC/Q)</text>
          <line x1="500" y1="44" x2="606" y2="58" stroke="#003366" stroke-width="1.8"/>
          <rect x="526" y="64" width="60" height="12" rx="2" fill="#fef3c7" stroke="#b45309"/><text x="556" y="73" text-anchor="middle" font-size="6.8" font-weight="700" fill="#8f5600">paused 6s</text>
          <text x="556" y="89" text-anchor="middle" font-size="8" fill="#334155">Commits AFTER timeout</text>
          <text x="556" y="103" text-anchor="middle" font-size="7.8" font-weight="700" fill="#003366">Need idempotency key</text>
        </svg>
      </div>

      <ul>
        <li><strong>COST tax:</strong> Coordination and network shuffling can make a 100-core cluster slower than one well-tuned thread (modern single-node engines like <strong>DuckDB, SQLite, and KuzuDB</strong> handle huge datasets!).</li>
        <li><strong>Observability &amp; consistency:</strong> Debugging hops requires distributed tracing (<strong>OpenTelemetry, Jaeger, Zipkin</strong>). Separate DBs per service push consistency work up to your app.</li>
      </ul>

      <h4>How to Make Retries Safe (Idempotency Key Pattern)</h4>
      <pre><code>-- Store a client-generated unique key alongside the write in Postgres
CREATE TABLE payments (
  id              BIGSERIAL PRIMARY KEY,
  idempotency_key UUID NOT NULL UNIQUE,
  amount_cents    INT  NOT NULL
);
-- On HTTP timeout retry: duplicate key returns the existing payment instead of charging twice.</code></pre>
      <p><strong>Single-node sanity check:</strong> Before building a distributed cluster for analytics, try running the same aggregation on one laptop or VM with DuckDB over local Parquet files. Only distribute when single-node RAM, disk, or CPU genuinely falls short.</p>
    
      <div class="callout-watchout"><strong>Common Trap (Premature Distribution):</strong> Splitting a problem across multiple machines before one strong node genuinely hits a limit trades simple local bugs for partial failures, network partitions, retries, and consistency headaches.</div>
    `,
    tip: "Move <strong>compute to the data</strong> for huge scans, and benchmark one fast single-node engine before paying the distributed-systems tax.",
    selfCheck: [
      { q: "Why is retrying a timed-out remote request dangerous by default?", a: "The timeout is ambiguous: the server may have already executed the write before the response was lost." },
      { q: "Name three distributed tracing tools mentioned in Chapter 1.", a: "OpenTelemetry, Jaeger, and Zipkin." },
      { q: "Name three modern single-node databases that punch way above their weight.", a: "DuckDB (analytics), SQLite (OLTP/embedded), and KuzuDB (graph)." }
    ]
  },

  {
    chapter: 1,
    level: "advanced",
    title: "1.5 Microservices, Serverless (FaaS) & Cloud vs. Supercomputing (HPC)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Microservices solve <em>team-coordination</em> problems, not small-team speed. Cloud prioritizes nonstop multi-tenant services; HPC prioritizes raw tightly-coupled scientific batch speed.</div>
      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>FaaS</strong> (Function as a Service, e.g., AWS Lambda)</span>
        <span class="term-chip">&middot; <strong>SOA</strong> (Service-Oriented Architecture)</span>
        <span class="term-chip">&middot; <strong>HPC</strong> (High-Performance Computing / supercomputers)</span>
        <span class="term-chip">&middot; <strong>API</strong> (Application Programming Interface)</span>
        <span class="term-chip">&middot; <strong>gRPC</strong> (binary RPC framework over HTTP/2)</span>
        <span class="term-chip">&middot; <strong>TLS</strong> (Transport Layer Security: encrypted network links)</span>
        <span class="term-chip">&middot; <strong>RDMA</strong> (Remote Direct Memory Access: direct node-to-node memory reads/writes)</span>
      </div>

      <ul>
        <li><strong>SOA → Microservices:</strong> Each service owns one purpose, one team, one API, and <strong>its own database</strong>. Sharing a DB turns internal schema into a brittle public API! Evolve APIs safely with contracts (<strong>OpenAPI, gRPC</strong>). Small team? Start with a modular monolith.</li>
        <li><strong>Serverless (FaaS):</strong> Metered pay-per-execution with auto-scale from zero, trading off runtime limits, restricted environments, and <strong>cold start</strong> delays on first invocation.</li>
      </ul>

      <h4>Cloud Datacenter vs. HPC Supercomputer (Visual Compare)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 132" width="640" height="132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cloud Clos multi-tenant network versus HPC torus RDMA network">
          <rect x="14" y="12" width="296" height="108" rx="6" fill="#eef3f8" stroke="#003366" stroke-width="1.5"/>
          <text x="162" y="30" text-anchor="middle" font-size="10.5" font-weight="700" fill="#003366">Cloud (IP / Ethernet Clos Network)</text>
          <rect x="34" y="42" width="76" height="22" rx="3" fill="#003366"/><text x="72" y="57" text-anchor="middle" font-size="8.5" fill="#fff">Tenant A VM</text>
          <rect x="124" y="42" width="76" height="22" rx="3" fill="#b45309"/><text x="162" y="57" text-anchor="middle" font-size="8.5" fill="#fff">Tenant B VM</text>
          <rect x="214" y="42" width="76" height="22" rx="3" fill="#2e8540"/><text x="252" y="57" text-anchor="middle" font-size="8.5" fill="#fff">Tenant C VM</text>
          <line x1="72" y1="64" x2="162" y2="82" stroke="#475569" stroke-width="1.3"/>
          <line x1="162" y1="64" x2="162" y2="82" stroke="#475569" stroke-width="1.3"/>
          <line x1="252" y1="64" x2="162" y2="82" stroke="#475569" stroke-width="1.3"/>
          <rect x="64" y="82" width="196" height="22" rx="3" fill="#fff" stroke="#003366" stroke-width="1.2"/>
          <text x="162" y="96" text-anchor="middle" font-size="8.5" font-weight="700" fill="#003366">High bisection BW · Zero-trust TLS</text>
          <text x="162" y="114" text-anchor="middle" font-size="8" fill="#334155">Goal: stay online when nodes fail</text>

          <rect x="330" y="12" width="296" height="108" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.5"/>
          <text x="478" y="30" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8f5600">HPC / Supercomputer (Mesh / Torus)</text>
          <rect x="366" y="42" width="52" height="22" rx="3" fill="#8f5600"/><text x="392" y="57" text-anchor="middle" font-size="8.5" fill="#fff">Node 1</text>
          <rect x="452" y="42" width="52" height="22" rx="3" fill="#8f5600"/><text x="478" y="57" text-anchor="middle" font-size="8.5" fill="#fff">Node 2</text>
          <rect x="538" y="42" width="52" height="22" rx="3" fill="#8f5600"/><text x="564" y="57" text-anchor="middle" font-size="8.5" fill="#fff">Node 3</text>
          <line x1="418" y1="53" x2="452" y2="53" stroke="#8f5600" stroke-width="1.8"/>
          <line x1="504" y1="53" x2="538" y2="53" stroke="#8f5600" stroke-width="1.8"/>
          <line x1="392" y1="64" x2="392" y2="82" stroke="#8f5600" stroke-width="1.4"/>
          <line x1="564" y1="64" x2="564" y2="82" stroke="#8f5600" stroke-width="1.4"/>
          <rect x="380" y="82" width="196" height="22" rx="3" fill="#fff" stroke="#b45309" stroke-width="1.2"/>
          <text x="478" y="96" text-anchor="middle" font-size="8.5" font-weight="700" fill="#8f5600">Shared memory / RDMA · High trust</text>
          <text x="478" y="114" text-anchor="middle" font-size="8" fill="#475569">Goal: fast batch + checkpoint/restart</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Trait</th><th>Cloud / Online Services</th><th>HPC / Supercomputing</th></tr>
        <tr><td><strong>Network</strong></td><td>IP/Ethernet <strong>Clos</strong> (high <strong>bisection bandwidth</strong>)</td><td>Multidimensional meshes &amp; toruses</td></tr>
        <tr><td><strong>Failure handling</strong></td><td>Route around failed node, stay online</td><td>Stop batch job, replace node, resume from checkpoint</td></tr>
        <tr><td><strong>Geography</strong></td><td>Multi-region / global</td><td>Tightly co-located in one facility</td></tr>
      </table>

      <p><strong>Companion mental model (Conway&rsquo;s Law):</strong> System boundaries tend to mirror how your engineering teams communicate. If one small team owns a feature end to end, keeping it inside a modular monolith avoids paying network serialization and cross-repo coordination costs on every change.</p>
      <p><strong>How to verify a microservice split is healthy:</strong> Ask whether one team can deploy, test, and roll back their service independently without coordinating a shared database migration or simultaneous release with another team.</p>
    
      <div class="callout-watchout"><strong>Common Trap (Distributed Monolith):</strong> Creating 20 microservices that share the same database tables or must all deploy together gives you <em>all</em> the network latency and debugging pain with <em>none</em> of the independent deployment benefits.</div>
    `,
    tip: "Classic design trap: sharing one database across microservices silently couples teams and turns table structure into a brittle public API.",
    selfCheck: [
      { q: "Why should microservices avoid sharing a single database?", a: "Sharing couples deployments by making table schemas an implicit API and lets one service's queries hurt another's performance." },
      { q: "How does HPC failure recovery differ from cloud services?", a: "HPC often pauses the cluster job, fixes the faulty node, and restarts from the last disk checkpoint. Cloud services route around failed nodes to stay online." },
      { q: "What network property do Clos datacenter topologies maximize?", a: "High bisection bandwidth across IP/Ethernet links." }
    ]
  },

  {
    chapter: 1,
    level: "advanced",
    title: "1.6 Data Systems, Law, Privacy & Society",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Keeping extra user data isn't free just because disk is cheap. Laws, breach liability, and deletion rights reshape how databases and logs must be designed.</div>
      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>GDPR</strong> (EU General Data Protection Regulation)</span>
        <span class="term-chip">&middot; <strong>CCPA</strong> (California Consumer Privacy Act)</span>
        <span class="term-chip">&middot; <strong>PCI</strong> (Payment Card Industry security standard)</span>
        <span class="term-chip">&middot; <strong>SOC 2</strong> (security &amp; privacy audit framework)</span>
      </div>

      <ul>
        <li><strong>Privacy &amp; AI laws:</strong> <strong>GDPR</strong> (EU), <strong>CCPA</strong> (California), and the <strong>EU AI Act</strong> regulate personal data purpose, retention, and automated decisions (loans, hiring, insurance, policing).</li>
        <li><strong>Data minimization (<em>Datensparsamkeit</em>):</strong> Collect only what you explicitly need for a clear purpose, and delete it when done. Counters "hoard everything just in case."</li>
        <li><strong>Real storage cost:</strong> Cloud bill + <em>breach liability</em> + <em>regulatory fines</em> + <em>safety risks</em> from compelled disclosure (e.g., IP/location logs exposing sensitive visits).</li>
        <li><strong>Industry audits:</strong> <strong>PCI</strong> for card payments; <strong>SOC 2 Type 2</strong> proving sustained vendor security controls over time.</li>
      </ul>

      <h4>Why "Right to Be Forgotten" Is Hard in Real Systems</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 112" width="640" height="112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GDPR deletion ripple from primary DB across logs, backups, lake, and ML models">
          <rect x="14" y="34" width="118" height="44" rx="5" fill="#eaf4ec" stroke="#2e8540" stroke-width="1.6"/>
          <text x="73" y="53" text-anchor="middle" font-size="10" font-weight="700" fill="#1c5b2a">Primary DB</text>
          <text x="73" y="68" text-anchor="middle" font-size="8.5" fill="#1c5b2a">DELETE works ✓</text>

          <line x1="132" y1="56" x2="164" y2="56" stroke="#d8292f" stroke-width="2" stroke-dasharray="3,2"/>

          <rect x="168" y="18" width="106" height="76" rx="5" fill="#fbeaea" stroke="#d8292f" stroke-width="1.4"/>
          <text x="221" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9e1c20">Append-Only</text>
          <text x="221" y="59" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9e1c20">Event Log</text>
          <text x="221" y="76" text-anchor="middle" font-size="8" fill="#9e1c20">Immutable!</text>

          <rect x="286" y="18" width="106" height="76" rx="5" fill="#fbeaea" stroke="#d8292f" stroke-width="1.4"/>
          <text x="339" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9e1c20">Snapshots &amp;</text>
          <text x="339" y="59" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9e1c20">Backups</text>
          <text x="339" y="76" text-anchor="middle" font-size="8" fill="#9e1c20">Read-only copies</text>

          <rect x="404" y="18" width="106" height="76" rx="5" fill="#fef6df" stroke="#b45309" stroke-width="1.4"/>
          <text x="457" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#8f5600">Data Lake &amp;</text>
          <text x="457" y="59" text-anchor="middle" font-size="9.5" font-weight="700" fill="#8f5600">Warehouse</text>
          <text x="457" y="76" text-anchor="middle" font-size="8" fill="#8f5600">Derived copies</text>

          <rect x="522" y="18" width="106" height="76" rx="5" fill="#fef6df" stroke="#b45309" stroke-width="1.4"/>
          <text x="575" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#8f5600">Trained ML</text>
          <text x="575" y="59" text-anchor="middle" font-size="9.5" font-weight="700" fill="#8f5600">Models</text>
          <text x="575" y="76" text-anchor="middle" font-size="8" fill="#8f5600">Baked in weights</text>

          <text x="398" y="106" text-anchor="middle" font-size="8.5" font-weight="700" fill="#9e1c20">Erasure must account for downstream derived &amp; immutable artifacts too!</text>
        </svg>
      </div>

      <h4>How Crypto-Shredding Works (Practical Deletion Pattern)</h4>
      <p>Encrypt each user&rsquo;s personal fields with a unique per-user encryption key stored in a separate key vault. When the user requests deletion, you delete that single key rather than rewriting terabytes of immutable backups and append-only logs; old copies remain permanently unreadable.</p>

      <h4>3-Point Pre-Ship PII Checklist</h4>
      <ul>
        <li><strong>Retention TTL:</strong> Does every table, log bucket, and warehouse partition have an automatic expiry window?</li>
        <li><strong>No secrets in logs:</strong> Are emails, tokens, and IP addresses stripped or hashed before hitting HTTP/application logs?</li>
        <li><strong>Deletion map:</strong> Can you list every derived store (cache, search index, lake, backup) that receives a copy of user data?</li>
      </ul>
    
      <div class="callout-watchout"><strong>Common Trap (Incomplete Deletion):</strong> Deleting a user row from Postgres while leaving copies forever in search indexes, analytics lakes, or backups can silently violate "right to be forgotten" rules. Design deletion propagation early (or use crypto-shredding).</div>
    `,
    tip: "Data you never collect can never leak, get subpoenaed, or violate retention limits. Always map your full derived-data graph before shipping PII pipelines.",
    selfCheck: [
      { q: "Why does GDPR's 'right to be forgotten' clash with append-only logs and ML?", a: "Deleting one row from the primary DB leaves copies inside immutable logs, backups, derived warehouses, and trained ML weights." },
      { q: "What is data minimization (Datensparsamkeit)?", a: "Collecting and keeping personal data only for an explicit purpose and deleting it when no longer required." },
      { q: "What two industry audit frameworks does Chapter 1 highlight?", a: "PCI (payment card data) and SOC 2 Type 2 (sustained SaaS security controls)." }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 2: DEFINING NONFUNCTIONAL REQUIREMENTS
  // ═══════════════════════════════════════════════════════
  {
    chapter: 2,
    level: "beginner",
    title: "2.1 Case Study: Home Timelines, Fan-Out & Celebrity Hybrid",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> When <strong>database reads</strong> are painfully expensive (joining and sorting rows across 200 followed accounts on every feed refresh), precompute each user's feed on <strong>database write</strong> (inserting into a materialized feed table), except for mega-celebrities where you merge at read time.</div>
      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>JOIN</strong> (combining rows across related DB tables on read)</span>
        <span class="term-chip">&middot; <strong>Materialized view / inbox</strong> (precomputed copy stored for fast reads)</span>
        <span class="term-chip">&middot; <strong>HTTP</strong> (web request/response protocol between client and API)</span>
      </div>

      <p><strong>Functional requirements</strong> say <em>what</em> the app does. <strong>Nonfunctional requirements</strong> say <em>how well</em> it runs: <strong>performance, reliability, scalability, and maintainability</strong>.</p>
      <ul>
        <li><strong>Naive read (polling + JOIN):</strong> 2M feed refreshes/s × 200 follows = 400M lookups/s. Collapses fast.</li>
        <li><strong>Write-time fan-out (materialized timeline):</strong> Push each new post into every follower's cached inbox. <em>Fan-out</em> = how many downstream writes one incoming post triggers.</li>
        <li><strong>Two skew edge cases:</strong>
          <ul>
            <li><em>User following 50k accounts:</em> Nobody reads every post, so sampling/dropping excess writes is fine.</li>
            <li><em>Celebrity poster (100M followers):</em> Pushing to 100M mailboxes stalls writes! Use <strong>hybrid fan-out</strong> (push normal users, pull/merge celebrities on read).</li>
          </ul>
        </li>
      </ul>

      <div class="svg-wrap">
        <svg viewBox="0 0 640 135" width="640" height="135" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hybrid fan-out diagram combining push for regular users and pull-merge for celebrities">
          <defs>
            <marker id="a2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#003366"/>
            </marker>
            <marker id="a2g" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#b45309"/>
            </marker>
          </defs>
          <rect x="14" y="18" width="136" height="38" rx="5" fill="#eef3f8" stroke="#003366" stroke-width="1.5"/>
          <text x="82" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#003366">Regular User Post</text>
          <text x="82" y="49" text-anchor="middle" font-size="9" fill="#475569">~200 followers</text>

          <rect x="14" y="78" width="136" height="38" rx="5" fill="#fef6df" stroke="#b45309" stroke-width="1.5"/>
          <text x="82" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8f5600">Celebrity Post</text>
          <text x="82" y="109" text-anchor="middle" font-size="9" fill="#8f5600">100M+ followers</text>

          <rect x="210" y="18" width="160" height="38" rx="5" fill="#003366"/>
          <text x="290" y="35" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">Follower Inbox Caches</text>
          <text x="290" y="49" text-anchor="middle" font-size="8.5" fill="#fcba19">Fan-out on WRITE (push)</text>

          <rect x="210" y="78" width="160" height="38" rx="5" fill="#eaf4ec" stroke="#2e8540" stroke-width="1.5"/>
          <text x="290" y="95" text-anchor="middle" font-size="10" font-weight="700" fill="#1c5b2a">Celebrity Posts Store</text>
          <text x="290" y="109" text-anchor="middle" font-size="8.5" fill="#1c5b2a">Single write · no mailbox blast</text>

          <rect x="444" y="44" width="180" height="48" rx="5" fill="#f8fafc" stroke="#003366" stroke-width="1.8"/>
          <text x="534" y="65" text-anchor="middle" font-size="10.5" font-weight="700" fill="#003366">Home Timeline API</text>
          <text x="534" y="80" text-anchor="middle" font-size="9" fill="#475569">Read cache + merge celebs</text>

          <line x1="150" y1="37" x2="207" y2="37" stroke="#003366" stroke-width="1.5" marker-end="url(#a2)"/>
          <line x1="150" y1="97" x2="207" y2="97" stroke="#b45309" stroke-width="1.5" marker-end="url(#a2g)"/>
          <line x1="370" y1="37" x2="441" y2="62" stroke="#003366" stroke-width="1.5" marker-end="url(#a2)"/>
          <line x1="370" y1="97" x2="441" y2="74" stroke="#b45309" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#a2g)"/>
        </svg>
      </div>
    
      <p><strong>How to verify it:</strong> Log the downstream fan-out row count per write (<code>rows_written</code>) and track p99 separately for reads vs. writes; alert whenever one incoming event fans out past your threshold (e.g., 100+ rows).</p>
    
      <div class="callout-watchout"><strong>Common Trap (When NOT to use pure Push):</strong> Synchronous fan-out inside one HTTP request works smoothly at ~25 followers, then collapses on one celebrity/broadcast account. Use hybrid routing (flag high-fan-out accounts) or move fan-out off the request path onto an async queue.</div>
    `,
    tip: "<strong>Materialized views</strong> trade extra write work (queued asynchronously during spikes) for fast reads. Hybrid push + pull tames extreme skew.",
    selfCheck: [
      { q: "What does 'fan-out' measure?", a: "How many downstream requests or writes one incoming request triggers." },
      { q: "Why does pure write-time fan-out fail for celebrities?", a: "Writing one post into 100M mailboxes creates huge write storms; merging celebrity posts on read avoids it." },
      { q: "Why is a precomputed timeline cache 'derived data'?", a: "It is materialized from authoritative posts and follows tables, so it can be rebuilt if lost." }
    ]
  },

  {
    chapter: 2,
    level: "intermediate",
    title: "2.2 Performance, Queueing & Metastable Failures",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Users feel <em>client-side response time</em>, not server code speed. Near full capacity, waiting in line spikes sharply and retry storms can lock a service down even after traffic calms down.</div>
      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>CPU</strong> (processor cores executing code)</span>
        <span class="term-chip">&middot; <strong>NIC</strong> (Network Interface Card: the hardware port sending/receiving packets)</span>
        <span class="term-chip">&middot; <strong>I/O</strong> (disk or network input/output wait)</span>
        <span class="term-chip">&middot; <strong>DDoS</strong> (Distributed Denial of Service: traffic flood)</span>
      </div>

      <ul>
        <li><strong>Throughput:</strong> Work per second (drives server count &amp; cost).</li>
        <li><strong>Response time:</strong> Total wait seen by the <em>client</em> (service time + queueing + network).</li>
        <li><strong>Service time:</strong> Only the active CPU/work time on the server.</li>
        <li><strong>Queueing delay:</strong> Waiting for CPU/I/O/NIC. Slow requests stall fast ones behind them (<strong>head-of-line blocking</strong>).</li>
        <li><strong>Latency &amp; jitter:</strong> Waiting/idle delay (e.g., network delay), and random variation in that delay (jitter).</li>
      </ul>

      <div class="svg-wrap">
        <svg viewBox="0 0 640 100" width="640" height="100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Breakdown of client response time">
          <rect x="20" y="24" width="600" height="26" rx="4" fill="#eef3f8" stroke="#003366" stroke-width="1"/>
          <rect x="20" y="24" width="90" height="26" fill="#cbd5e1"/>
          <rect x="110" y="24" width="190" height="26" fill="#fef6df" stroke="#d9a72e" stroke-width="1"/>
          <rect x="300" y="24" width="150" height="26" fill="#003366"/>
          <rect x="450" y="24" width="80" height="26" fill="#fef6df" stroke="#d9a72e" stroke-width="1"/>
          <rect x="530" y="24" width="90" height="26" fill="#cbd5e1"/>
          <text x="65" y="41" text-anchor="middle" font-size="9" font-weight="700" fill="#1e293b">Net Req</text>
          <text x="205" y="41" text-anchor="middle" font-size="9" font-weight="700" fill="#8f5600">Queue Wait (CPU)</text>
          <text x="375" y="41" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">Service Time</text>
          <text x="490" y="41" text-anchor="middle" font-size="8.5" font-weight="700" fill="#8f5600">NIC Q</text>
          <text x="575" y="41" text-anchor="middle" font-size="9" font-weight="700" fill="#1e293b">Net Resp</text>
          <line x1="20" y1="68" x2="620" y2="68" stroke="#003366" stroke-width="1.8"/>
          <text x="320" y="86" text-anchor="middle" font-size="10" font-weight="700" fill="#003366">Client-Observed Response Time (measure here, not just inside the handler!)</text>
        </svg>
      </div>

      <h4>Queueing Knee &amp; Metastable Failure Loop</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 132" width="640" height="132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Queueing knee curve and retry storm feedback loop">
          <defs>
            <marker id="redA" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 Z" fill="#d8292f"/>
            </marker>
          </defs>
          <rect x="14" y="10" width="278" height="112" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
          <line x1="42" y1="98" x2="266" y2="98" stroke="#334155" stroke-width="1.5"/>
          <line x1="42" y1="98" x2="42" y2="24" stroke="#334155" stroke-width="1.5"/>
          <path d="M44,91 C140,89 195,86 218,68 C236,52 246,36 252,22" fill="none" stroke="#d8292f" stroke-width="2.6"/>
          <line x1="252" y1="22" x2="252" y2="98" stroke="#94a3b8" stroke-dasharray="3,3"/>
          <text x="248" y="110" text-anchor="end" font-size="8.5" fill="#475569">Throughput (→ max capacity)</text>
          <text x="34" y="60" text-anchor="middle" font-size="8.5" fill="#475569" transform="rotate(-90 34 60)">Resp Time</text>
          <text x="150" y="25" text-anchor="middle" font-size="9.5" font-weight="700" fill="#003366">Queueing Knee</text>

          <rect x="312" y="10" width="314" height="112" rx="6" fill="#fbeaea" stroke="#d8292f" stroke-width="1.4"/>
          <text x="469" y="28" text-anchor="middle" font-size="10" font-weight="700" fill="#9e1c20">Metastable Failure (Self-Sustaining Loop)</text>
          <rect x="330" y="42" width="110" height="28" rx="4" fill="#fff" stroke="#d8292f"/><text x="385" y="60" text-anchor="middle" font-size="9" font-weight="700" fill="#9e1c20">Slow Responses</text>
          <rect x="498" y="42" width="110" height="28" rx="4" fill="#fff" stroke="#d8292f"/><text x="553" y="60" text-anchor="middle" font-size="9" font-weight="700" fill="#9e1c20">Client Timeouts</text>
          <rect x="414" y="84" width="114" height="28" rx="4" fill="#d8292f"/><text x="471" y="102" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">Retry Storm!</text>
          <line x1="440" y1="56" x2="495" y2="56" stroke="#d8292f" stroke-width="1.6" marker-end="url(#redA)"/>
          <line x1="553" y1="70" x2="528" y2="85" stroke="#d8292f" stroke-width="1.6" marker-end="url(#redA)"/>
          <line x1="414" y1="98" x2="385" y2="73" stroke="#d8292f" stroke-width="1.6" marker-end="url(#redA)"/>
        </svg>
      </div>

      <ul>
        <li><strong>Client fixes:</strong> <strong>Exponential backoff + random jitter</strong>, <strong>circuit breakers</strong>, and <strong>token bucket</strong> retry budgets.</li>
        <li><strong>Server fixes:</strong> <strong>Load shedding</strong> (reject excess requests early) and <strong>backpressure</strong> (tell callers to slow down).</li>
      </ul>
    
      <p><strong>How to verify it:</strong> Chart <em>incoming new requests/s</em> next to <em>retry requests/s</em> and client p99. If new traffic drops back to normal while latency and retries stay pinned high, you are in a metastable loop.</p>
    
      <div class="callout-watchout"><strong>Common Trap (Retry Storms):</strong> Fixed, immediate retries turn a brief 2-second hiccup into a self-inflicted DDoS. Always pair timeouts with <strong>exponential backoff + random jitter</strong> (and a retry budget) so queues actually drain.</div>
    `,
    tip: "Stays broken even after traffic drops back to normal? Suspect a <strong>metastable retry storm</strong>. Break the loop by shedding load or pausing retries.",
    selfCheck: [
      { q: "What makes a failure 'metastable'?", a: "A self-sustaining overload loop (like a retry storm) where recovery fails even after incoming traffic returns to normal." },
      { q: "Why add random jitter to exponential backoff?", a: "Without jitter, timed-out clients retry together in lockstep waves (thundering herd)." },
      { q: "Load shedding vs. backpressure?", a: "Load shedding rejects excess requests early; backpressure signals upstream callers to slow down." }
    ]
  },

  {
    chapter: 2,
    level: "intermediate",
    title: "2.2b Response Time vs. Service Time & Queueing Delay (JFR X-Ray)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> If you wait 8 minutes in line at a coffee shop for a 30-second latte, your <strong>service time</strong> is 30 seconds, but your <strong>response time</strong> is 8m 30s. A timer inside the server only sees the barista; only the <em>client</em> sees the whole wait.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>JFR</strong> (Java Flight Recorder: built-in low-overhead Java profiler)</span>
        <span class="term-chip">&middot; <strong>JMC</strong> (JDK Mission Control: visual desktop app for opening <code>.jfr</code> recordings)</span>
        <span class="term-chip">&middot; <strong>k6</strong> (open-source load-testing tool acting as the client)</span>
        <span class="term-chip">&middot; <strong>HikariCP</strong> (Spring Boot&rsquo;s database connection pool)</span>
      </div>

      <h4>Perspective A: End-to-End Request X-Ray (What JFR Sees vs. Misses)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 198" width="640" height="198" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Timeline X-ray comparing client response time, queueing delay, service time, and JFR visibility">
          <!-- Client truth bracket -->
          <rect x="14" y="10" width="612" height="22" rx="4" fill="#003366"/>
          <text x="320" y="25" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fcba19">CLIENT RESPONSE TIME (k6 stopwatch: the ONLY full truth!)</text>

          <!-- Zone bands -->
          <rect x="14" y="40" width="166" height="16" rx="3" fill="#fee2e2" stroke="#a61b1b" stroke-width="0.9"/>
          <text x="97" y="51" text-anchor="middle" font-size="7.6" font-weight="700" fill="#8b1e1e">BLIND TO JFR (outside code)</text>

          <rect x="186" y="40" width="356" height="16" rx="3" fill="#dcfce7" stroke="#1c5b2a" stroke-width="0.9"/>
          <text x="364" y="51" text-anchor="middle" font-size="7.6" font-weight="700" fill="#1c5b2a">VISIBLE IN JFR / JMC (inside Spring Boot JVM)</text>

          <rect x="548" y="40" width="78" height="16" rx="3" fill="#fee2e2" stroke="#a61b1b" stroke-width="0.9"/>
          <text x="587" y="51" text-anchor="middle" font-size="7.2" font-weight="700" fill="#8b1e1e">BLIND</text>

          <!-- Boxes -->
          <rect x="14" y="66" width="78" height="62" rx="5" fill="#f8fafc" stroke="#475569" stroke-width="1.2"/>
          <text x="53" y="88" text-anchor="middle" font-size="8.6" font-weight="700" fill="#334155">1. Network</text>
          <text x="53" y="102" text-anchor="middle" font-size="7.4" fill="#475569">Request</text>
          <text x="53" y="115" text-anchor="middle" font-size="7.2" fill="#8b1e1e">TCP / TLS</text>

          <rect class="anim-pulse" x="98" y="66" width="82" height="62" rx="5" fill="#fef2f2" stroke="#a61b1b" stroke-width="1.3"/>
          <text x="139" y="86" text-anchor="middle" font-size="8.3" font-weight="700" fill="#8b1e1e">2. OS / Tomcat</text>
          <text x="139" y="99" text-anchor="middle" font-size="8" font-weight="700" fill="#8b1e1e">Queue Delay</text>
          <text x="139" y="115" text-anchor="middle" font-size="7" fill="#8b1e1e">Not in service time!</text>

          <rect x="186" y="66" width="102" height="62" rx="5" fill="#fef6df" stroke="#b45309" stroke-width="1.3"/>
          <text x="237" y="86" text-anchor="middle" font-size="8.4" font-weight="700" fill="#8f5600">3. HikariCP Wait</text>
          <text x="237" y="100" text-anchor="middle" font-size="7.4" fill="#8f5600">Queue for DB conn</text>
          <text x="237" y="116" text-anchor="middle" font-size="7.1" font-weight="700" fill="#8f5600">jdk.ThreadPark</text>

          <rect x="294" y="66" width="96" height="62" rx="5" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.3"/>
          <text x="342" y="86" text-anchor="middle" font-size="8.4" font-weight="700" fill="#1c5b2a">4. Java CPU</text>
          <text x="342" y="100" text-anchor="middle" font-size="7.3" fill="#1c5b2a">Controller / JSON</text>
          <text x="342" y="116" text-anchor="middle" font-size="6.9" font-weight="700" fill="#1c5b2a">ExecutionSample</text>

          <rect x="396" y="66" width="146" height="62" rx="5" fill="#eef3f8" stroke="#003366" stroke-width="1.4"/>
          <text x="469" y="86" text-anchor="middle" font-size="8.5" font-weight="700" fill="#003366">5. Postgres Wait (:5432)</text>
          <text x="469" y="100" text-anchor="middle" font-size="7.3" fill="#334155">SQL + index + GC pauses</text>
          <text x="469" y="116" text-anchor="middle" font-size="7.1" font-weight="700" fill="#003366">jdk.SocketRead / GCPhase</text>

          <rect x="548" y="66" width="78" height="62" rx="5" fill="#f8fafc" stroke="#475569" stroke-width="1.2"/>
          <text x="587" y="88" text-anchor="middle" font-size="8.6" font-weight="700" fill="#334155">6. Network</text>
          <text x="587" y="102" text-anchor="middle" font-size="7.4" fill="#475569">Response</text>
          <text x="587" y="115" text-anchor="middle" font-size="7.2" fill="#8b1e1e">Back to k6</text>

          <!-- Sub-brackets -->
          <rect x="98" y="138" width="190" height="22" rx="4" fill="#fef6df" stroke="#b45309" stroke-width="1"/>
          <text x="193" y="153" text-anchor="middle" font-size="8" font-weight="700" fill="#8f5600">Queueing Delay (waiting in line)</text>

          <rect x="294" y="138" width="248" height="22" rx="4" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1"/>
          <text x="418" y="153" text-anchor="middle" font-size="8" font-weight="700" fill="#1c5b2a">Service Time (actual work done)</text>

          <text x="320" y="182" text-anchor="middle" font-size="8.2" fill="#475569">Pro tip: If k6 reports 120 ms but JFR only explains 12 ms, suspect queueing delay BEFORE your controller runs!</text>
        </svg>
      </div>
      <p class="fig-caption">Figure 2.2b-A. Client-side timing captures every phase; JFR illuminates work inside the JVM while leaving network and OS queues blind.</p>

      <h4>Perspective B: Head-of-Line Blocking (Why Fast Reads Feel Slow)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 162" width="640" height="162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Visual diagram of head-of-line blocking where one slow push write delays fast reads">
          <text x="16" y="19" font-size="10" font-weight="700" fill="#003366">Single worker / busy DB slot: 1 slow CODE_BLUE push (510 ms) blocks 2 tiny 1 ms reads behind it</text>

          <!-- Time axis labels -->
          <text x="132" y="37" font-size="7.8" fill="#64748b">0 ms</text>
          <text x="492" y="37" font-size="7.8" fill="#64748b">510 ms</text>
          <text x="585" y="37" font-size="7.8" fill="#64748b">513 ms</text>

          <!-- Row 1: Slow push -->
          <text x="16" y="61" font-size="8.8" font-weight="700" fill="#8b1e1e">Req A (Push)</text>
          <rect class="anim-pulse" x="132" y="46" width="380" height="22" rx="4" fill="#a61b1b"/>
          <text x="322" y="61" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">Service time: 510 ms (500x fan-out)</text>

          <!-- Row 2: Read 1 -->
          <text x="16" y="92" font-size="8.8" font-weight="700" fill="#334155">Req B (Read)</text>
          <rect x="132" y="77" width="380" height="22" rx="4" fill="#fef6df" stroke="#b45309" stroke-dasharray="4 3"/>
          <text x="322" y="92" text-anchor="middle" font-size="8.1" font-weight="700" fill="#8f5600">Queueing delay: 510 ms</text>
          <rect x="514" y="77" width="24" height="22" rx="3" fill="#2e8540"/>
          <text x="546" y="92" font-size="7.7" font-weight="700" fill="#1c5b2a">1 ms &rarr; feels 511 ms!</text>

          <!-- Row 3: Read 2 -->
          <text x="16" y="123" font-size="8.8" font-weight="700" fill="#334155">Req C (Read)</text>
          <rect x="132" y="108" width="406" height="22" rx="4" fill="#fef6df" stroke="#b45309" stroke-dasharray="4 3"/>
          <text x="335" y="123" text-anchor="middle" font-size="8.1" font-weight="700" fill="#8f5600">Queueing delay: 511 ms</text>
          <rect x="540" y="108" width="24" height="22" rx="3" fill="#2e8540"/>
          <text x="572" y="123" font-size="7.7" font-weight="700" fill="#1c5b2a">1 ms &rarr; 512 ms!</text>

          <text x="16" y="151" font-size="8.4" fill="#475569"><tspan font-weight="700" fill="#003366">DDIA takeaway:</tspan> Fast service time (green) still looks terrible to users when stuck behind a slow request (red)!</text>
        </svg>
      </div>
      <p class="fig-caption">Figure 2.2b-B. Head-of-line blocking: two 1 ms reads wait behind a single 510 ms push fan-out, turning fast work into half-second waits.</p>

      <table class="guide-table">
        <tr><th>Term</th><th>Coffee Shop Equivalent</th><th>Measured Where?</th></tr>
        <tr><td><strong>Service time</strong></td><td>Barista steaming milk (30s)</td><td>Server / JFR (<code>ExecutionSample</code>, <code>SocketRead</code>)</td></tr>
        <tr><td><strong>Queueing delay</strong></td><td>Standing in line (8 min)</td><td><code>jdk.ThreadPark</code> (inside) or gap vs client (outside)</td></tr>
        <tr><td><strong>Response time</strong></td><td>Total door-to-cup time (8m 30s+)</td><td><strong>Client side</strong> (<code>k6</code>, browser, mobile app)</td></tr>
      </table>

      <p><strong>How to verify it:</strong> Run a short <code>k6</code> load test while recording JFR (<code>jcmd &lt;PID&gt; JFR.start duration=20s settings=profile filename=run.jfr</code>). Compare <code>k6</code> client p95/p99 against <code>jfr summary run.jfr</code>; any big unexplained gap is queueing delay or network wait outside your JVM.</p>

      <div class="callout-watchout"><strong>Common Trap (Controller-Only Timers):</strong> A stopwatch placed inside your HTTP controller method misses TCP/TLS handshake time and OS/Tomcat accept-queue waits. It can report a cheerful 5 ms while real users wait 300 ms in line.</div>
    `,
    tip: "Never trust a server-only latency chart as your user experience metric. Always measure end-to-end response time on the client side.",
    selfCheck: [
      { q: "Why is queueing delay NOT part of service time?", a: "Service time only counts active work done on the request. Queueing delay happens while the request waits idle in a line before a thread or DB connection starts working on it." },
      { q: "Which parts of a request are blind to Java Flight Recorder (JFR)?", a: "Network latency and OS/Tomcat accept-queue waits that happen outside your JVM code before the controller method runs." },
      { q: "If a 1 ms read gets stuck behind a 510 ms push write, what does the client experience?", a: "Head-of-line blocking: the client sees ~511 ms response time even though the read's own service time was only 1 ms." }
    ]
  },

  {
    chapter: 2,
    level: "intermediate",
    title: "2.3 Percentiles, Tail Latency Amplification & SLOs / SLAs",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Averages lie when a few requests are painfully slow. Use <strong>p50</strong> for the typical wait and <strong>p95/p99/p999</strong> for the worst tail. Never average percentiles together!</div>
      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>p50 / p95 / p99</strong> (latency below which 50%, 95%, or 99% of requests finish)</span>
        <span class="term-chip">&middot; <strong>SLO</strong> (Service Level Objective: internal reliability target)</span>
        <span class="term-chip">&middot; <strong>SLA</strong> (Service Level Agreement: contract with penalties if missed)</span>
        <span class="term-chip">&middot; <strong>RPC</strong> (Remote Procedure Call: a network call to another service)</span>
      </div>

      <div class="svg-wrap">
        <svg viewBox="0 0 640 126" width="640" height="126" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar chart comparing p50, mean, p95, and p99 response times">
          <line x1="40" y1="96" x2="600" y2="96" stroke="#334155" stroke-width="1.5"/>
          <rect x="65" y="76" width="44" height="20" fill="#94a3b8"/>
          <rect x="115" y="72" width="44" height="24" fill="#94a3b8"/>
          <rect x="165" y="68" width="44" height="28" fill="#003366"/>
          <rect x="215" y="65" width="44" height="31" fill="#94a3b8"/>
          <rect x="265" y="62" width="44" height="34" fill="#94a3b8"/>
          <rect x="315" y="56" width="44" height="40" fill="#94a3b8"/>
          <rect x="365" y="48" width="44" height="48" fill="#94a3b8"/>
          <rect x="415" y="40" width="44" height="56" fill="#94a3b8"/>
          <rect x="465" y="30" width="44" height="66" fill="#b45309"/>
          <rect x="515" y="14" width="44" height="82" fill="#d8292f"/>
          <text x="187" y="112" text-anchor="middle" font-size="9" font-weight="700" fill="#003366">p50 (typical)</text>
          <text x="337" y="112" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">Mean (pulled right)</text>
          <text x="487" y="112" text-anchor="middle" font-size="9" font-weight="700" fill="#8f5600">p95</text>
          <text x="537" y="112" text-anchor="middle" font-size="9" font-weight="700" fill="#9e1c20">p99 (tail!)</text>
          <text x="537" y="10" text-anchor="middle" font-size="8.5" fill="#9e1c20">Slowest 1%</text>
        </svg>
      </div>

      <ul>
        <li><strong>Why tail latency matters:</strong> The slowest requests often belong to your biggest, most valuable customers. Chasing <strong>p99.99</strong> rarely pays off versus cost.</li>
        <li><strong>Tail latency amplification:</strong> When one user request runs <code>k</code> parallel backend calls, it waits for the <strong>slowest</strong> one: <code>P(slow) = 1 − 0.99<sup>k</sup></code>.</li>
      </ul>

      <h4>Parallel Fan-Out: 1 Slow Call Sets the Total Wait</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 128" width="640" height="128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five parallel backend RPC bars showing the single slow 410ms call dictating total response time">
          <rect x="10" y="8" width="620" height="112" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="120" y="29" text-anchor="end" font-size="8.6" font-weight="700" fill="#334155">Users RPC</text>
          <rect x="130" y="19" width="22" height="13" rx="2" fill="#1c5b2a"/><text x="158" y="29" font-size="7.8" fill="#1c5b2a">12 ms ✓</text>

          <text x="120" y="47" text-anchor="end" font-size="8.6" font-weight="700" fill="#334155">Pricing RPC</text>
          <rect x="130" y="37" width="32" height="13" rx="2" fill="#1c5b2a"/><text x="168" y="47" font-size="7.8" fill="#1c5b2a">18 ms ✓</text>

          <text x="120" y="65" text-anchor="end" font-size="8.6" font-weight="700" fill="#334155">Inventory RPC</text>
          <rect x="130" y="55" width="26" height="13" rx="2" fill="#1c5b2a"/><text x="162" y="65" font-size="7.8" fill="#1c5b2a">14 ms ✓</text>

          <text x="120" y="83" text-anchor="end" font-size="8.6" font-weight="700" fill="#334155">Reviews RPC</text>
          <rect x="130" y="73" width="35" height="13" rx="2" fill="#1c5b2a"/><text x="171" y="83" font-size="7.8" fill="#1c5b2a">19 ms ✓</text>

          <text x="120" y="101" text-anchor="end" font-size="8.6" font-weight="700" fill="#8b1e1e">Recs RPC (p99!)</text>
          <rect x="130" y="91" width="398" height="13" rx="2" fill="#a61b1b"/><text x="534" y="101" font-size="8" font-weight="700" fill="#8b1e1e">410 ms (tail)</text>

          <line x1="528" y1="14" x2="528" y2="112" stroke="#a61b1b" stroke-width="1.6" stroke-dasharray="4,3"/>
          <text x="415" y="29" text-anchor="middle" font-size="8.6" font-weight="700" fill="#8b1e1e">User still waits 410 ms (not 18 ms!)</text>
        </svg>
      </div>
      <table class="guide-table">
        <tr><th>Parallel calls (k)</th><th>Odds ≥ 1 call hits p99 tail</th></tr>
        <tr><td>1 call</td><td>1.0%</td></tr>
        <tr><td>10 calls</td><td>9.6%</td></tr>
        <tr><td>50 calls</td><td>39.5%</td></tr>
        <tr><td>100 calls</td><td><strong>63.4%</strong></td></tr>
      </table>

      <ul>
        <li><strong>How to compute cheaply:</strong> <strong>HdrHistogram, t-digest, OpenHistogram, DDSketch</strong>. To combine metrics across servers or minutes, <strong>merge histograms</strong>, never average percentiles!</li>
        <li><strong>SLO vs. SLA:</strong> <strong>SLO</strong> = measurable target (e.g., p99 &lt; 1s, 99.9% valid responses). <strong>SLA</strong> = contract specifying penalties/refunds if you miss it.</li>
      </ul>
    
      <p><strong>How to verify it:</strong> Aggregate latency with histogram buckets (for example, Prometheus <code>histogram_quantile(0.99, sum(rate(http_req_duration_bucket[5m])) by (le))</code>) instead of averaging per-instance <code>p99</code> gauges.</p>
    
      <div class="callout-watchout"><strong>Common Trap (Averaging Percentiles):</strong> You cannot average five servers&rsquo; <code>p99</code> values together to get the true fleet <code>p99</code>. Always combine raw counts or histograms (like Prometheus/HdrHistogram buckets) before computing percentiles.</div>
    `,
    tip: "Any dashboard labeled <em>avg(p99)</em> is lying to you. Sum/merge histogram buckets first, then compute the percentile.",
    selfCheck: [
      { q: "Why can p99/p999 matter more than p50 for revenue?", a: "The slowest requests often belong to heavy power customers with the largest histories and carts." },
      { q: "If a page makes 100 parallel calls that are each 99% fast, how often does the page hit a slow call?", a: "Roughly 63% of the time (1 − 0.99¹⁰⁰ ≈ 0.634)." },
      { q: "Why is averaging percentiles across 10 servers mathematically wrong?", a: "It ignores traffic volume and distribution skew; merge the underlying histograms instead." }
    ]
  },

  {
    chapter: 2,
    level: "intermediate",
    title: "2.4 Faults vs. Failures, Hardware, Software & Human Reliability",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> One broken part is a <em>fault</em>. The whole app stopping is a <em>failure</em>. Disks fail independently, software bugs hit every server at once, and human mistakes usually reveal missing guardrails.</div>
      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>SPOF</strong> (Single Point of Failure)</span>
        <span class="term-chip">&middot; <strong>RAID</strong> (Redundant Array of Independent Disks)</span>
        <span class="term-chip">&middot; <strong>DRAM</strong> (main RAM memory)</span>
        <span class="term-chip">&middot; <strong>ECC</strong> (Error-Correcting Code RAM that catches bit flips)</span>
        <span class="term-chip">&middot; <strong>SSD</strong> (solid-state drive)</span>
        <span class="term-chip">&middot; <strong>HDD</strong> (hard disk drive: spinning magnetic disk)</span>
      </div>

      <div class="svg-wrap">
        <svg viewBox="0 0 640 118" width="640" height="118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Independent hardware fault tolerated versus correlated software bug causing system failure">
          <rect x="14" y="12" width="296" height="94" rx="6" fill="#eaf4ec" stroke="#2e8540" stroke-width="1.5"/>
          <text x="162" y="30" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1c5b2a">Independent Fault (Tolerated!)</text>
          <rect x="34" y="42" width="76" height="30" rx="4" fill="#2e8540"/><text x="72" y="61" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">Node 1 ✓</text>
          <rect x="124" y="42" width="76" height="30" rx="4" fill="#d8292f"/><text x="162" y="61" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">Node 2 ✕</text>
          <rect x="214" y="42" width="76" height="30" rx="4" fill="#2e8540"/><text x="252" y="61" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">Node 3 ✓</text>
          <text x="162" y="92" text-anchor="middle" font-size="9" font-weight="700" fill="#1c5b2a">1 dead node = fault · System stays UP</text>

          <rect x="330" y="12" width="296" height="94" rx="6" fill="#fbeaea" stroke="#d8292f" stroke-width="1.5"/>
          <text x="478" y="30" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9e1c20">Correlated Bug (System Failure!)</text>
          <rect x="350" y="42" width="76" height="30" rx="4" fill="#d8292f"/><text x="388" y="61" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">Node 1 ✕</text>
          <rect x="440" y="42" width="76" height="30" rx="4" fill="#d8292f"/><text x="478" y="61" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">Node 2 ✕</text>
          <rect x="530" y="42" width="76" height="30" rx="4" fill="#d8292f"/><text x="568" y="61" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">Node 3 ✕</text>
          <text x="478" y="92" text-anchor="middle" font-size="9" font-weight="700" fill="#9e1c20">Same bad code everywhere = OUTAGE</text>
        </svg>
      </div>

      <ul>
        <li><strong>SPOF (Single Point of Failure):</strong> Any component whose fault takes the whole service down.</li>
        <li><strong>Fault injection / Chaos Engineering:</strong> Deliberately killing components in controlled tests so error handling stays proven.</li>
        <li><strong>Hardware faults:</strong> HDDs ~2 to 5%/yr, SSDs ~0.5 to 1%/yr (plus occasional uncorrectable bit errors), ~1/1,000 CPUs returning bad math, ECC DRAM flips, rack outages, even rare <strong>solar storms</strong>. Defend with RAID, multi-<strong>availability zone</strong> failover, and zero-downtime <strong>rolling upgrades</strong>.</li>
        <li><strong>Software faults (correlated!):</strong> <strong>Leap-second</strong> kernel hangs, 32,768-hour SSD firmware bugs, runaway memory, <strong>emergent behavior</strong> between interacting systems, and <strong>cascading failures</strong>.</li>
        <li><strong>Human &amp; sociotechnical reliability:</strong> Operator config changes are a leading outage cause. Fix with validation tests, staged rollouts, quick rollbacks, safe defaults, and <strong>blameless postmortems</strong>.</li>
      </ul>

      <div class="worked-example">
        <strong>Human Stakes (UK Post Office Horizon Scandal):</strong> Legal systems assumed software was infallible, leading to hundreds of wrongful convictions from silent accounting bugs. Brief downtime is frustrating; <em>silent data corruption</em> destroys lives.
      </div>

      <p><strong>How to verify it:</strong> An untested backup is just a wish. Schedule a regular scratch-DB restore drill and at least one staging failover test to confirm redundancy actually works before a real outage hits.</p>

      <div class="callout-watchout"><strong>Common Trap (Replication != Backup):</strong> Synchronous or streaming replication faithfully copies an accidental <code>DROP TABLE</code>, bad migration, or silent bug to every replica within milliseconds. Keep immutable point-in-time backups separately.</div>
    `,
    tip: "Reliability covers 4 things: expected behavior, tolerating user mistakes, solid speed under load, and blocking unauthorized abuse.",
    selfCheck: [
      { q: "Fault vs. failure in a RAID array?", a: "One dead drive is a fault; if RAID keeps serving data, there is no failure. Losing the last redundant drive drops the service, causing a failure." },
      { q: "Why are software bugs harder to tolerate than disk failures?", a: "They are correlated: identical code on every replica can trigger the same bug simultaneously." },
      { q: "Why do teams hold blameless postmortems?", a: "Honest incident details uncover missing guardrails, tooling, and priority gaps instead of hiding mistakes out of fear." }
    ]
  },

  {
    chapter: 2,
    level: "advanced",
    title: "2.5 Scalability: Load, Linear Scaling & Shared-X Architectures",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> "Is it scalable?" is meaningless without saying <em>how</em> load grows. Vertical scaling hits a ceiling fast; horizontal shared-nothing scales best but adds distributed complexity.</div>
      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>NAS</strong> (Network-Attached Storage: shared file storage over network)</span>
        <span class="term-chip">&middot; <strong>SAN</strong> (Storage Area Network: high-speed shared block storage)</span>
        <span class="term-chip">&middot; <strong>SLO</strong> (Service Level Objective)</span>
      </div>

      <div class="svg-wrap">
        <svg viewBox="0 0 640 124" width="640" height="124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Shared-memory versus shared-disk versus shared-nothing scaling architectures">
          <rect x="12" y="10" width="194" height="102" rx="6" fill="#eef3f8" stroke="#003366" stroke-width="1.4"/>
          <text x="109" y="28" text-anchor="middle" font-size="10" font-weight="700" fill="#003366">Shared-Memory (Up)</text>
          <rect x="52" y="38" width="114" height="46" rx="4" fill="#003366"/>
          <text x="109" y="57" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">1 Huge Machine</text>
          <text x="109" y="72" text-anchor="middle" font-size="8" fill="#fcba19">CPUs · RAM · Disks</text>
          <text x="109" y="101" text-anchor="middle" font-size="8.2" fill="#334155">Simple, cost grows fast</text>

          <rect x="223" y="10" width="194" height="102" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.4"/>
          <text x="320" y="28" text-anchor="middle" font-size="10" font-weight="700" fill="#8f5600">Shared-Disk (NAS/SAN)</text>
          <rect x="242" y="38" width="70" height="22" rx="3" fill="#8f5600"/><text x="277" y="53" text-anchor="middle" font-size="8.5" fill="#fff">CPU/RAM</text>
          <rect x="328" y="38" width="70" height="22" rx="3" fill="#8f5600"/><text x="363" y="53" text-anchor="middle" font-size="8.5" fill="#fff">CPU/RAM</text>
          <line x1="277" y1="60" x2="320" y2="70" stroke="#8f5600" stroke-width="1.3"/>
          <line x1="363" y1="60" x2="320" y2="70" stroke="#8f5600" stroke-width="1.3"/>
          <rect x="255" y="70" width="130" height="18" rx="3" fill="#fff" stroke="#b45309"/><text x="320" y="82" text-anchor="middle" font-size="8" font-weight="700" fill="#8f5600">Shared Disk Array</text>
          <text x="320" y="101" text-anchor="middle" font-size="8.2" fill="#475569">Lock contention limits scale</text>

          <rect x="434" y="10" width="194" height="102" rx="6" fill="#eaf4ec" stroke="#2e8540" stroke-width="1.4"/>
          <text x="531" y="28" text-anchor="middle" font-size="10" font-weight="700" fill="#1c5b2a">Shared-Nothing (Out)</text>
          <rect x="451" y="38" width="72" height="44" rx="3" fill="#2e8540"/><text x="487" y="57" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">Node 1</text><text x="487" y="71" text-anchor="middle" font-size="7.5" fill="#e2f6e7">CPU/RAM/Disk</text>
          <rect x="539" y="38" width="72" height="44" rx="3" fill="#2e8540"/><text x="575" y="57" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">Node 2</text><text x="575" y="71" text-anchor="middle" font-size="7.5" fill="#e2f6e7">CPU/RAM/Disk</text>
          <line x1="523" y1="60" x2="539" y2="60" stroke="#1c5b2a" stroke-width="1.8"/>
          <text x="531" y="101" text-anchor="middle" font-size="8.2" fill="#1c5b2a">Linear scale + needs sharding</text>
        </svg>
      </div>

      <ul>
        <li><strong>Load parameters:</strong> Measure concrete shapes (req/s, read:write ratio, cache hit rate, followers/user, payload size). <em>100k req/s × 1 KB</em> and <em>3 req/min × 2 GB</em> both equal 100 MB/s yet need totally different designs!</li>
        <li><strong>Linear scalability:</strong> 2× resources handles 2× load at steady SLO.</li>
        <li><strong>Cloud-native twist:</strong> Disaggregated compute nodes share a DB-specialized storage API instead of generic NAS/SAN locking.</li>
        <li><strong>No magic scaling sauce:</strong> Expect to rethink architecture every ~<strong>10× (order of magnitude)</strong> jump. Don't overbuild for mythical 10,000× scale on day one.</li>
      </ul>

      <p><strong>How to verify it:</strong> Write down 3 explicit load parameters before sizing infrastructure: peak <code>req/s</code>, <code>read:write</code> ratio, and worst-case payload size or fan-out factor (e.g., max followers per user).</p>

      <div class="callout-watchout"><strong>Common Trap (Reactive Autoscaling Surprises):</strong> Scaling out app pods automatically during a flash spike often hits a lag window and multiplies open database connections past Postgres&rsquo;s max limit, turning a traffic burst into a DB outage.</div>
    `,
    tip: "Prefer 5 simple services over 50 clever ones. Predictable load? Calm manual/scheduled scaling often beats surprising autoscalers.",
    selfCheck: [
      { q: "Why is 'Database X is scalable' incomplete?", a: "You must state which load dimensions grow (reads, writes, payload size, fan-out, concurrency)." },
      { q: "What limits classic shared-disk (NAS/SAN) scaling?", a: "Locking overhead and contention across nodes sharing the same disk array." },
      { q: "Why doesn't vertical scaling usually yield linear price/performance?", a: "2× bigger boxes usually cost far more than 2× as much, and internal bottlenecks keep gains below 2×." }
    ]
  },

  {
    chapter: 2,
    level: "advanced",
    title: "2.6 Maintainability: Operability, Simplicity & Evolvability",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Writing code is the cheap part; living with it for years is the real bill. Build systems that are calm to run, clear to read, and safe to change backward or forward.</div>
      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>TDD</strong> (Test-Driven Development: write tests before code)</span>
        <span class="term-chip">&middot; <strong>DDD</strong> (Domain-Driven Design: modeling code around business concepts)</span>
      </div>

      <div class="svg-wrap">
        <svg viewBox="0 0 640 108" width="640" height="108" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three pillars of maintainability: operability, simplicity, evolvability">
          <rect x="16" y="14" width="192" height="80" rx="6" fill="#eef3f8" stroke="#003366" stroke-width="1.5"/>
          <text x="112" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#003366">1. Operability</text>
          <text x="112" y="54" text-anchor="middle" font-size="8.8" fill="#334155">Good defaults + overrides</text>
          <text x="112" y="69" text-anchor="middle" font-size="8.8" fill="#334155">Observability · predictable</text>
          <text x="112" y="84" text-anchor="middle" font-size="8.5" font-weight="700" fill="#003366">Watch irony of automation!</text>

          <rect x="224" y="14" width="192" height="80" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.5"/>
          <text x="320" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#8f5600">2. Simplicity</text>
          <text x="320" y="54" text-anchor="middle" font-size="8.8" fill="#475569">Avoid big ball of mud</text>
          <text x="320" y="69" text-anchor="middle" font-size="8.8" fill="#475569">Clean abstractions (SQL, tx)</text>
          <text x="320" y="84" text-anchor="middle" font-size="8.5" font-weight="700" fill="#8f5600">Easy for new devs to grasp</text>

          <rect x="432" y="14" width="192" height="80" rx="6" fill="#eaf4ec" stroke="#2e8540" stroke-width="1.5"/>
          <text x="528" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#1c5b2a">3. Evolvability</text>
          <text x="528" y="54" text-anchor="middle" font-size="8.8" fill="#1c5b2a">Loosely coupled · agile</text>
          <text x="528" y="69" text-anchor="middle" font-size="8.8" fill="#1c5b2a">TDD / refactoring / DDD</text>
          <text x="528" y="84" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1c5b2a">Minimize irreversibility!</text>
        </svg>
      </div>

      <ul>
        <li><strong>Irony of automation:</strong> Automating routine tasks leaves only the rarest, hairiest edge cases for humans, requiring <em>higher</em> operator skill and making broken automation harder to debug than manual steps.</li>
        <li><strong>Essential vs. accidental complexity:</strong> Problem-domain complexity vs. tooling-induced complexity (the line shifts as tools improve). Clean <strong>abstractions</strong> (SQL, transactions, event logs) hide complexity cleanly.</li>
        <li><strong>Reversible change:</strong> One-way migrations raise fear and outage stakes. Reversible steps (feature flags, shadow writes, rollback plans) keep data systems agile.</li>
      </ul>

      <h4>One-Way vs. Expand-and-Contract Migration</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 106" width="640" height="106" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="One-way irreversible migration versus safe reversible expand-and-contract migration">
          <defs>
            <marker id="mgGrn" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#1c5b2a"/></marker>
            <marker id="mgRed" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#a61b1b"/></marker>
          </defs>
          <!-- Unsafe -->
          <rect x="8" y="8" width="624" height="40" rx="5" fill="#fef2f2" stroke="#e6b8b8" stroke-width="1.2"/>
          <text x="18" y="32" font-size="8.6" font-weight="700" fill="#8b1e1e">ONE-WAY</text>
          <rect x="84" y="16" width="136" height="24" rx="4" fill="#fff" stroke="#a61b1b"/><text x="152" y="32" text-anchor="middle" font-size="8.2" fill="#8b1e1e">DROP old column</text>
          <line x1="220" y1="28" x2="254" y2="28" stroke="#a61b1b" stroke-width="1.5" marker-end="url(#mgRed)"/>
          <rect x="258" y="16" width="146" height="24" rx="4" fill="#fee2e2" stroke="#a61b1b"/><text x="331" y="32" text-anchor="middle" font-size="8.2" font-weight="700" fill="#8b1e1e">Old pods crash!</text>
          <rect x="424" y="16" width="194" height="24" rx="4" fill="#a61b1b"/><text x="521" y="32" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fff">No rollback path · High stakes</text>

          <!-- Safe -->
          <rect x="8" y="56" width="624" height="42" rx="5" fill="#eaf4ec" stroke="#86c496" stroke-width="1.2"/>
          <text x="18" y="81" font-size="8.6" font-weight="700" fill="#1c5b2a">SAFE</text>
          <rect x="84" y="65" width="96" height="24" rx="4" fill="#fff" stroke="#1c5b2a"/><text x="132" y="81" text-anchor="middle" font-size="8" font-weight="700" fill="#1c5b2a">1. Add new col</text>
          <line x1="180" y1="77" x2="199" y2="77" stroke="#1c5b2a" stroke-width="1.4" marker-end="url(#mgGrn)"/>
          <rect x="202" y="65" width="102" height="24" rx="4" fill="#fff" stroke="#1c5b2a"/><text x="253" y="81" text-anchor="middle" font-size="8" font-weight="700" fill="#1c5b2a">2. Dual-write</text>
          <line x1="304" y1="77" x2="323" y2="77" stroke="#1c5b2a" stroke-width="1.4" marker-end="url(#mgGrn)"/>
          <rect x="326" y="65" width="96" height="24" rx="4" fill="#dcfce7" stroke="#2e8540"/><text x="374" y="81" text-anchor="middle" font-size="8" font-weight="700" fill="#1c5b2a">3. Verify &amp; cut</text>
          <line x1="422" y1="77" x2="441" y2="77" stroke="#1c5b2a" stroke-width="1.4" marker-end="url(#mgGrn)"/>
          <rect x="444" y="65" width="92" height="24" rx="4" fill="#1c5b2a"/><text x="490" y="81" text-anchor="middle" font-size="8" font-weight="700" fill="#fff">4. Drop old</text>
          <text x="580" y="81" text-anchor="middle" font-size="7.8" font-weight="700" fill="#1c5b2a">Rollback ✓</text>
        </svg>
      </div>

      <p><strong>How to verify it:</strong> Before merging any database migration, ask one question: <em>"If we roll back the app deploy 5 minutes after this migration runs, will the previous app version still work cleanly?"</em></p>

      <div class="callout-watchout"><strong>Common Trap (One-Way Migrations):</strong> Dropping or renaming a column in the same release that removes it from code breaks old pods still serving traffic during a rolling deploy. Use expand-and-contract (add, dual-write, switch reads, drop later).</div>
    `,
    tip: "Good operations can rescue incomplete software; good software cannot survive bad operations. Always design a clean rollback path.",
    selfCheck: [
      { q: "What is the 'irony of automation'?", a: "Automating easy work leaves only rare complex edge cases for humans, raising required operator skill." },
      { q: "How do good abstractions help simplicity?", a: "They hide complex internals behind clean, reusable interfaces so improvements benefit every consumer." },
      { q: "Why does irreversibility hurt evolvability?", a: "Changes without a rollback path carry huge stakes, slowing teams down and magnifying mistakes." }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 2 HANDS-ON LAB NOTES
  // ═══════════════════════════════════════════════════════
  {
    chapter: 2,
    level: "intermediate",
    title: "2.7 Hands-On Lab: Pull vs. Push vs. Hybrid",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Textbook diagrams say "hybrid wins," but real code shows <em>exact</em> row flows. Follow the <code>[R]</code> (read) and <code>[W]</code> (write) pills below to see where every millisecond goes in our Java 21 + Postgres 17 repo.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>k6</strong> (client-side HTTP load tester)</span>
        <span class="term-chip">&middot; <strong>req/s</strong> (requests completed per second)</span>
        <span class="term-chip">&middot; <strong>PK</strong> (primary key)</span>
        <span class="term-chip">&middot; <strong>EXPLAIN ANALYZE</strong> (runs a Postgres query and prints its real plan, row counts, and timings)</span>
        <span class="term-chip">&middot; <strong>CROSS JOIN LATERAL</strong> (runs a subquery per outer row so <code>LIMIT</code> stops early)</span>
      </div>

      <h4>Write Path (<code>POST /api/alerts?mode=...</code>)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 248" width="640" height="248" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Write path diagram for Pull, Push, and Hybrid modes">
          <defs>
            <marker id="aqBlue" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 Z" fill="#003366"/>
            </marker>
            <marker id="aqRed" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 Z" fill="#a61b1b"/>
            </marker>
            <marker id="aqGreen" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 Z" fill="#1c5b2a"/>
            </marker>
          </defs>

          <!-- Lane 1: PULL -->
          <rect x="8" y="8" width="624" height="68" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <rect x="18" y="20" width="70" height="22" rx="4" fill="#475569"/>
          <text x="53" y="35" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">PULL</text>
          <text x="53" y="57" text-anchor="middle" font-size="8.5" fill="#475569">0.79 ms avg</text>

          <rect x="106" y="22" width="118" height="40" rx="4" fill="#fff" stroke="#003366" stroke-width="1.3"/>
          <text x="165" y="39" text-anchor="middle" font-size="9.5" font-weight="700" fill="#003366">createAlertPull()</text>
          <text x="165" y="53" text-anchor="middle" font-size="8.2" fill="#475569">Patient #2001</text>

          <line class="anim-flow" x1="224" y1="42" x2="270" y2="42" stroke="#2340a0" stroke-width="1.8" marker-end="url(#aqBlue)"/>
          <rect x="234" y="25" width="24" height="13" rx="3" fill="#dbeafe" stroke="#003366" stroke-width="0.8"/>
          <text x="246" y="34" text-anchor="middle" font-size="7.5" font-weight="700" fill="#003366">W 1x</text>

          <rect x="274" y="22" width="128" height="40" rx="4" fill="#eef3f8" stroke="#003366" stroke-width="1.3"/>
          <text x="338" y="39" text-anchor="middle" font-size="9.5" font-weight="700" fill="#003366">alerts</text>
          <text x="338" y="53" text-anchor="middle" font-size="8.2" fill="#334155">1 row inserted · DONE</text>

          <rect x="424" y="24" width="196" height="36" rx="4" fill="#eaf4ec" stroke="#2e8540" stroke-width="1"/>
          <text x="522" y="40" text-anchor="middle" font-size="9" font-weight="700" fill="#1c5b2a">12,005 req/s broadcast</text>
          <text x="522" y="52" text-anchor="middle" font-size="8" fill="#1c5b2a">No fan-out write amplification</text>

          <!-- Lane 2: PUSH -->
          <rect x="8" y="88" width="624" height="68" rx="6" fill="#fef2f2" stroke="#e6b8b8" stroke-width="1.2"/>
          <rect x="18" y="100" width="70" height="22" rx="4" fill="#a61b1b"/>
          <text x="53" y="115" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">PUSH</text>
          <text x="53" y="137" text-anchor="middle" font-size="8.5" fill="#8b1e1e">16.06 ms avg</text>

          <rect x="106" y="102" width="118" height="40" rx="4" fill="#fff" stroke="#a61b1b" stroke-width="1.3"/>
          <text x="165" y="119" text-anchor="middle" font-size="9.5" font-weight="700" fill="#8b1e1e">createAlertPush()</text>
          <text x="165" y="133" text-anchor="middle" font-size="8.2" fill="#8b1e1e">@Transactional</text>

          <line x1="224" y1="122" x2="262" y2="122" stroke="#003366" stroke-width="1.5" marker-end="url(#aqBlue)"/>
          <rect x="266" y="102" width="84" height="40" rx="4" fill="#eef3f8" stroke="#003366" stroke-width="1.2"/>
          <text x="308" y="119" text-anchor="middle" font-size="9.2" font-weight="700" fill="#003366">alerts</text>
          <text x="308" y="133" text-anchor="middle" font-size="7.8" fill="#334155">W 1x row</text>

          <line x1="350" y1="122" x2="388" y2="122" stroke="#a61b1b" stroke-width="1.6" marker-end="url(#aqRed)"/>
          <rect x="353" y="103" width="33" height="14" rx="3" fill="#fee2e2" stroke="#a61b1b" stroke-width="0.8"/>
          <text x="369.5" y="113" text-anchor="middle" font-size="7.2" font-weight="700" fill="#8b1e1e">R idx</text>

          <rect x="392" y="102" width="106" height="40" rx="4" fill="#fff" stroke="#a61b1b" stroke-width="1.2"/>
          <text x="445" y="118" text-anchor="middle" font-size="8.8" font-weight="700" fill="#8b1e1e">care_assignments</text>
          <text x="445" y="132" text-anchor="middle" font-size="7.6" fill="#475569">finds 500 clinicians</text>

          <line class="anim-flow-fast" x1="498" y1="122" x2="528" y2="122" stroke="#a61b1b" stroke-width="2.4" marker-end="url(#aqRed)"/>
          <rect x="498" y="102" width="30" height="14" rx="3" fill="#a61b1b"/>
          <text x="513" y="112" text-anchor="middle" font-size="7.2" font-weight="700" fill="#fff">500x</text>

          <rect class="anim-pulse" x="532" y="100" width="90" height="44" rx="4" fill="#fee2e2" stroke="#a61b1b" stroke-width="1.4"/>
          <text x="577" y="117" text-anchor="middle" font-size="8.6" font-weight="700" fill="#8b1e1e">clinician_feed</text>
          <text x="577" y="130" text-anchor="middle" font-size="7.5" fill="#8b1e1e">~4.96M rows!</text>
          <text x="577" y="140" text-anchor="middle" font-size="7.2" fill="#8b1e1e">619 req/s</text>

          <!-- Lane 3: HYBRID -->
          <rect x="8" y="168" width="624" height="72" rx="6" fill="#eaf4ec" stroke="#86c496" stroke-width="1.2"/>
          <rect x="18" y="182" width="70" height="22" rx="4" fill="#1c5b2a"/>
          <text x="53" y="197" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">HYBRID</text>
          <text x="53" y="219" text-anchor="middle" font-size="8.5" fill="#1c5b2a">0.92 ms avg</text>

          <rect x="106" y="184" width="118" height="40" rx="4" fill="#fff" stroke="#1c5b2a" stroke-width="1.3"/>
          <text x="165" y="201" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1c5b2a">createAlertHybrid()</text>
          <text x="165" y="215" text-anchor="middle" font-size="8" fill="#1c5b2a">W 1x into alerts</text>

          <line class="anim-flow" x1="224" y1="204" x2="262" y2="204" stroke="#1c5b2a" stroke-width="1.8" marker-end="url(#aqGreen)"/>
          <rect x="266" y="184" width="128" height="40" rx="4" fill="#fff" stroke="#1c5b2a" stroke-width="1.3"/>
          <text x="330" y="200" text-anchor="middle" font-size="9" font-weight="700" fill="#1c5b2a">patients.is_broadcast</text>
          <text x="330" y="214" text-anchor="middle" font-size="7.8" fill="#475569">1 PK lookup [R]</text>

          <line class="anim-flow" x1="394" y1="194" x2="438" y2="188" stroke="#1c5b2a" stroke-width="1.6" marker-end="url(#aqGreen)"/>
          <rect x="442" y="175" width="178" height="24" rx="4" fill="#dcfce7" stroke="#2e8540" stroke-width="1"/>
          <text x="531" y="191" text-anchor="middle" font-size="8.3" font-weight="700" fill="#1c5b2a">TRUE -> skip fan-out (10,437/s)</text>

          <line x1="394" y1="214" x2="438" y2="220" stroke="#003366" stroke-width="1.4" marker-end="url(#aqBlue)"/>
          <rect x="442" y="207" width="178" height="24" rx="4" fill="#eef3f8" stroke="#003366" stroke-width="1"/>
          <text x="531" y="223" text-anchor="middle" font-size="8.3" font-weight="700" fill="#003366">FALSE -> push (~25 rows)</text>
        </svg>
      </div>

      <h4>Why <code>CROSS JOIN LATERAL</code> Gave a 570x Read Speedup</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 166" width="640" height="166" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparison of naive 3-table merge join versus CROSS JOIN LATERAL">
          <!-- Left: BEFORE -->
          <rect x="10" y="10" width="302" height="146" rx="6" fill="#fef2f2" stroke="#e6b8b8" stroke-width="1.3"/>
          <text x="161" y="29" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8b1e1e">BEFORE: Plain 3-Table Join (277.8 ms)</text>

          <rect x="26" y="42" width="270" height="26" rx="4" fill="#fff" stroke="#a61b1b" stroke-width="1.1"/>
          <text x="161" y="59" text-anchor="middle" font-size="8.6" fill="#8b1e1e">1. Planner guessed 4 rows (actual: 507,653!)</text>

          <text x="161" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="#a61b1b">&darr;</text>

          <rect x="26" y="84" width="270" height="28" rx="4" fill="#fee2e2" stroke="#a61b1b" stroke-width="1.2"/>
          <text x="161" y="102" text-anchor="middle" font-size="8.7" font-weight="700" fill="#8b1e1e">2. Merge Join scanned 557,721 rows</text>

          <text x="161" y="124" text-anchor="middle" font-size="10" font-weight="700" fill="#a61b1b">&darr;</text>

          <rect x="26" y="127" width="270" height="21" rx="4" fill="#a61b1b"/>
          <text x="161" y="141" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">3. LIMIT 50 runs TOO LATE (42.6 req/s)</text>

          <!-- Right: AFTER -->
          <rect x="328" y="10" width="302" height="146" rx="6" fill="#eaf4ec" stroke="#86c496" stroke-width="1.3"/>
          <text x="479" y="29" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1c5b2a">AFTER: CROSS JOIN LATERAL (0.487 ms)</text>

          <rect x="344" y="42" width="270" height="26" rx="4" fill="#fff" stroke="#2e8540" stroke-width="1.1"/>
          <text x="479" y="59" text-anchor="middle" font-size="8.6" fill="#1c5b2a">1. Find clinician's broadcast patient (p.id)</text>

          <text x="479" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="#1c5b2a">&darr;</text>

          <rect x="344" y="84" width="270" height="28" rx="4" fill="#dcfce7" stroke="#2e8540" stroke-width="1.2"/>
          <text x="479" y="102" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1c5b2a">2. LATERAL uses idx_alerts_patient_created</text>

          <text x="479" y="124" text-anchor="middle" font-size="10" font-weight="700" fill="#1c5b2a">&darr;</text>

          <rect x="344" y="127" width="270" height="21" rx="4" fill="#1c5b2a"/>
          <text x="479" y="141" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">3. Only 50 rows touched! (8,384 req/s)</text>
        </svg>
      </div>

      <h4>Actual <code>k6</code> Benchmark Scoreboard</h4>
      <table class="guide-table">
        <tr><th>Mode</th><th>Mixed Feed (95% read / 5% write)</th><th>Broadcast Storm (100% writes)</th><th>Takeaway</th></tr>
        <tr><td><strong>Pull</strong></td><td>2,404 req/s (4.09 ms avg)</td><td>12,005 req/s (0.79 ms avg)</td><td>Fast writes, slower reads</td></tr>
        <tr><td><strong>Push</strong></td><td>12,969 req/s (0.73 ms avg)</td><td>619 req/s (16.06 ms avg, 510 ms max)</td><td>Fast reads, ~5M-row blast on broadcasts</td></tr>
        <tr><td><strong>Hybrid (naive)</strong></td><td>42.6 req/s (245.84 ms reads!)</td><td>10,437 req/s (0.92 ms avg)</td><td>Masked until tagged <code>op:read</code> caught it</td></tr>
        <tr><td><strong>Hybrid (<code>LATERAL</code>)</strong></td><td><strong>8,384 req/s (1.14 ms read / 1.37 ms write)</strong></td><td><strong>10,437 req/s (0.92 ms avg)</strong></td><td><strong>Best balance for mixed + broadcast</strong></td></tr>
      </table>
      <p><strong>Repo detail:</strong> <code>getFeedHybrid</code> uses <code>UNION</code> (not <code>UNION ALL</code>) to deduplicate any leftover push-era broadcast rows still sitting in <code>clinician_feed</code>.</p>
      <p><strong>How to verify it:</strong> Measure table growth before and after a broadcast test with <code>SELECT count(*) FROM clinician_feed;</code> (and check <code>pg_total_relation_size('clinician_feed')</code>) to confirm broadcasts are not multiplying rows.</p>
    
      <div class="callout-watchout"><strong>When to prefer <code>UNION ALL</code>:</strong> Our lab uses <code>UNION</code> only to deduplicate leftover pre-hybrid broadcast rows in <code>clinician_feed</code>. On a clean database where broadcasts never enter <code>clinician_feed</code>, switch to <code>UNION ALL</code> to skip the extra deduplication sort.</div>
    `,
    tip: "Always tag reads and writes separately in load tests. A single blended average hides a broken hot path.",
    selfCheck: [
      { q: "Why did Push collapse to 619 req/s during the broadcast storm?", a: "Each alert fanned out 500 rows into clinician_feed inside one transaction, causing heavy index churn and ~4.64M extra rows." },
      { q: "What did EXPLAIN ANALYZE reveal in naive Hybrid mode?", a: "Stale planner stats (guessed 4 rows, actual 507,653) and a 3-table Merge Join blocking LIMIT 50 pushdown, scanning 557,721 rows." },
      { q: "Why does getFeedHybrid use UNION instead of UNION ALL?", a: "To deduplicate any pre-hybrid broadcast rows that might still sit in clinician_feed from earlier push experiments." }
    ]
  },

  {
    chapter: 2,
    level: "advanced",
    title: "2.8 Hands-On Lab: Composite Index Rule & JFR Triage",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> A composite index is a phone book sorted by <em>(Last Name, First Name)</em>. Filtering only by First Name still forces you to flip through every single page.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Seq Scan</strong> (sequential scan: reading every row in the table)</span>
        <span class="term-chip">&middot; <strong>Index Scan</strong> (jumping straight to matching rows via a B-tree index)</span>
        <span class="term-chip">&middot; <strong>JFR</strong> (Java Flight Recorder profiler)</span>
        <span class="term-chip">&middot; <strong>JMC</strong> (JDK Mission Control visual viewer for <code>.jfr</code> files)</span>
        <span class="term-chip">&middot; <strong>JVM</strong> (Java Virtual Machine)</span>
        <span class="term-chip">&middot; <strong>GC</strong> (garbage collection: automatic JVM memory cleanup)</span>
        <span class="term-chip">&middot; <strong>ZGC</strong> (Z Garbage Collector: ultra-low-pause Java GC)</span>
      </div>

      <h4>Inside <code>idx_feed_clinician_created (clinician_id, created_at DESC)</code></h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 162" width="640" height="162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Composite index leftmost prefix diagram">
          <text x="16" y="20" font-size="10.2" font-weight="700" fill="#003366">Sorted index blocks on disk (grouped by clinician_id first, then newest created_at)</text>

          <!-- Group 1 -->
          <rect x="16" y="34" width="194" height="58" rx="5" fill="#dcfce7" stroke="#1c5b2a" stroke-width="1.6"/>
          <text x="113" y="51" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1c5b2a">clinician_id = 1</text>
          <rect x="26" y="58" width="52" height="24" rx="3" fill="#fff" stroke="#2e8540"/>
          <text x="52" y="74" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1c5b2a">t=99</text>
          <rect x="86" y="58" width="52" height="24" rx="3" fill="#fff" stroke="#2e8540"/>
          <text x="112" y="74" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1c5b2a">t=95</text>
          <rect x="146" y="58" width="52" height="24" rx="3" fill="#f1f5f9" stroke="#94a3b8"/>
          <text x="172" y="74" text-anchor="middle" font-size="8.2" fill="#475569">t=81</text>

          <!-- Group 2 -->
          <rect x="223" y="34" width="194" height="58" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="320" y="51" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">clinician_id = 2</text>
          <rect x="233" y="58" width="52" height="24" rx="3" fill="#fff" stroke="#94a3b8"/>
          <text x="259" y="74" text-anchor="middle" font-size="8.2" fill="#334155">t=98</text>
          <rect x="293" y="58" width="52" height="24" rx="3" fill="#fff" stroke="#94a3b8"/>
          <text x="319" y="74" text-anchor="middle" font-size="8.2" fill="#334155">t=90</text>
          <rect x="353" y="58" width="52" height="24" rx="3" fill="#fff" stroke="#94a3b8"/>
          <text x="379" y="74" text-anchor="middle" font-size="8.2" fill="#334155">t=77</text>

          <!-- Group 3 -->
          <rect x="430" y="34" width="194" height="58" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="527" y="51" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">clinician_id = 500</text>
          <rect x="440" y="58" width="52" height="24" rx="3" fill="#fff" stroke="#94a3b8"/>
          <text x="466" y="74" text-anchor="middle" font-size="8.2" fill="#334155">t=97</text>
          <rect x="500" y="58" width="52" height="24" rx="3" fill="#fff" stroke="#94a3b8"/>
          <text x="526" y="74" text-anchor="middle" font-size="8.2" fill="#334155">t=88</text>
          <rect x="560" y="58" width="52" height="24" rx="3" fill="#fff" stroke="#94a3b8"/>
          <text x="586" y="74" text-anchor="middle" font-size="8.2" fill="#334155">t=70</text>

          <!-- Fast arrow -->
          <rect x="16" y="106" width="292" height="44" rx="5" fill="#eaf4ec" stroke="#2e8540" stroke-width="1.2"/>
          <text x="28" y="124" font-size="8.6" font-weight="700" fill="#1c5b2a">FAST (&lt; 1 ms): WHERE clinician_id = 1 ORDER BY created_at DESC LIMIT 2</text>
          <text x="28" y="139" font-size="8" fill="#1c5b2a">Jumps straight to group 1 and reads [t=99, t=95].</text>

          <!-- Slow arrow -->
          <rect x="322" y="106" width="302" height="44" rx="5" fill="#fef2f2" stroke="#a61b1b" stroke-width="1.2"/>
          <text x="334" y="124" font-size="8.6" font-weight="700" fill="#8b1e1e">SLOW (250 ms): ORDER BY created_at DESC LIMIT 2</text>
          <text x="334" y="139" font-size="8" fill="#8b1e1e">No clinician_id! Must Seq Scan + sort all ~4.96M rows.</text>
        </svg>
      </div>

      <h4>JFR Event Decoder (Measure Before Guessing)</h4>
      <table class="guide-table">
        <tr><th>Event</th><th>Plain-English Question</th><th>If Hot, Check Next</th></tr>
        <tr><td><code>jdk.SocketRead</code></td><td>Waiting on Postgres (port 5432) or an API?</td><td>SQL, indexes, fan-out, pool size</td></tr>
        <tr><td><code>jdk.GCPhasePause</code></td><td>Is GC freezing the app (stop-the-world)?</td><td>Allocation rate first, then G1GC vs ZGC</td></tr>
        <tr><td><code>jdk.ExecutionSample</code></td><td>Is my Java code burning CPU?</td><td>Hot loop, regex, JSON serialization</td></tr>
        <tr><td><code>jdk.ThreadPark</code></td><td>Waiting on a pool or queue (e.g., HikariCP)?</td><td>Slow DB queries or undersized pool</td></tr>
        <tr><td><code>jdk.CPULoad</code></td><td>JVM busy or whole box busy?</td><td>Low <code>jvmUser</code> + high <code>machineTotal</code> = noisy neighbor (e.g., Postgres)</td></tr>
      </table>
      <p><strong>4-step JFR habit:</strong> <code>jfr summary</code> (top 3 events) &rarr; check I/O waits &rarr; check GC pauses &rarr; check CPU and locks.</p>
      <p><strong>How to verify an index is actually used:</strong> Run <code>EXPLAIN ANALYZE</code> for the real query shape, or inspect hit counts over time with <code>SELECT indexrelname, idx_scan FROM pg_stat_user_indexes WHERE relname = 'clinician_feed';</code>.</p>
    
      <div class="callout-watchout"><strong>When NOT to add another index:</strong> Every index speeds up matching reads, <em>but slows down every write</em> and consumes RAM. Check <code>EXPLAIN ANALYZE</code> and query shape first (like our zero-new-index <code>CROSS JOIN LATERAL</code> win) before adding indexes.</div>
    `,
    tip: "Do not waste time tuning GC when jdk.SocketRead dominates your JFR profile. Fix the slow database work first.",
    selfCheck: [
      { q: "Why didn't (clinician_id, created_at DESC) speed up ORDER BY created_at DESC LIMIT 2?", a: "Because clinician_id is the leading column. Without filtering on clinician_id, Postgres cannot use the index order and falls back to a Seq Scan + sort." },
      { q: "In JFR, what does lots of jdk.SocketRead on port 5432 tell you?", a: "App threads are blocked waiting for Postgres responses, so look at SQL plans, indexes, fan-out, or connection pool latency first." },
      { q: "What does low jvmUser with high machineTotal in jdk.CPULoad suggest?", a: "Another process on the same host (like Postgres or a sidecar) is consuming the CPU, not your Java app." }
    ]
  },

  {
    chapter: 2,
    level: "beginner",
    title: "2.9 Hands-On Lab: How Postgres TIMESTAMPTZ Really Works",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Despite its name, Postgres <code>TIMESTAMPTZ</code> does <em>not</em> store a timezone sticker. It stores one universal <strong>UTC</strong> (Coordinated Universal Time) stopwatch tick and converts it to your local clock only when displaying it.</div>
      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>UTC</strong> (Coordinated Universal Time: global reference clock)</span>
        <span class="term-chip">&middot; <strong>OID</strong> (Object Identifier: Postgres internal type ID)</span>
        <span class="term-chip">&middot; <strong>int64</strong> (signed 64-bit integer)</span>
      </div>

      <h4>On-Disk Bytes vs. What pgAdmin Prints</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 164" width="640" height="164" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Postgres TIMESTAMPTZ storage and session timezone conversion">
          <defs>
            <marker id="tzArr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 Z" fill="#003366"/>
            </marker>
          </defs>

          <!-- Write -->
          <rect x="14" y="20" width="122" height="54" rx="5" fill="#eef3f8" stroke="#003366" stroke-width="1.3"/>
          <text x="75" y="40" text-anchor="middle" font-size="9.2" font-weight="700" fill="#003366">SQL: now()</text>
          <text x="75" y="55" text-anchor="middle" font-size="8" fill="#475569">TIMESTAMPTZ</text>
          <text x="75" y="67" text-anchor="middle" font-size="7.5" fill="#475569">(alias -> OID 1184)</text>

          <line class="anim-flow" x1="136" y1="47" x2="176" y2="47" stroke="#2340a0" stroke-width="1.7" marker-end="url(#tzArr)"/>

          <!-- Disk -->
          <rect x="180" y="16" width="224" height="62" rx="6" fill="#003366"/>
          <text x="292" y="37" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fcba19">ON DISK (8-byte signed int64)</text>
          <text x="292" y="54" text-anchor="middle" font-size="8.6" font-weight="700" fill="#fff">microseconds since 2000-01-01 UTC</text>
          <text x="292" y="69" text-anchor="middle" font-size="7.8" fill="#cbd5e1">No "-07" label is stored here!</text>

          <!-- Display forks -->
          <line class="anim-flow" x1="404" y1="36" x2="452" y2="28" stroke="#2340a0" stroke-width="1.6" marker-end="url(#tzArr)"/>
          <line class="anim-flow" x1="404" y1="58" x2="452" y2="66" stroke="#9a5514" stroke-width="1.6" marker-end="url(#tzArr)"/>

          <rect x="456" y="12" width="170" height="30" rx="4" fill="#eaf4ec" stroke="#2e8540" stroke-width="1.1"/>
          <text x="541" y="31" text-anchor="middle" font-size="8.4" font-weight="700" fill="#1c5b2a">UTC-07: 14:11:08-07</text>

          <rect x="456" y="52" width="170" height="30" rx="4" fill="#fef6df" stroke="#b45309" stroke-width="1.1"/>
          <text x="541" y="71" text-anchor="middle" font-size="8.4" font-weight="700" fill="#8f5600">UTC+00: 21:11:08+00</text>

          <!-- Number line -->
          <line x1="56" y1="126" x2="584" y2="126" stroke="#003366" stroke-width="2"/>
          <circle cx="56" cy="126" r="5" fill="#475569"/>
          <circle cx="292" cy="126" r="5.5" fill="#fcba19" stroke="#003366" stroke-width="1.4"/>
          <circle cx="584" cy="126" r="5" fill="#003366"/>

          <text x="56" y="113" text-anchor="middle" font-size="8.8" font-weight="700" fill="#334155">4713 BC</text>
          <text x="56" y="144" text-anchor="middle" font-size="7.6" fill="#475569">Julian Day 0 cap</text>

          <text x="292" y="113" text-anchor="middle" font-size="9" font-weight="700" fill="#003366">0 (2000-01-01 UTC)</text>
          <text x="292" y="144" text-anchor="middle" font-size="7.6" fill="#475569">Negative &larr; | &rarr; Positive</text>

          <text x="584" y="113" text-anchor="middle" font-size="8.8" font-weight="700" fill="#003366">294,276 AD</text>
          <text x="584" y="144" text-anchor="middle" font-size="7.6" fill="#475569">int64 max (2^63-1 &micro;s)</text>
        </svg>
      </div>

      <h4>The Real Date-of-Birth Bug</h4>
      <p>Being born before 2000 is completely safe (just a negative integer). The real bug is <strong>timezone shifting</strong>: if a server saves <code>1990-05-10 00:00:00+00</code> and Vancouver (<code>-07</code>) reads it, it displays as <code>1990-05-09 17:00:00-07</code> (one day earlier!).</p>
      <table class="guide-table">
        <tr><th>Data Kind</th><th>Use Type</th><th>Example</th></tr>
        <tr><td>Exact moment in time</td><td><code>TIMESTAMPTZ</code></td><td>Alert fired, payment, login</td></tr>
        <tr><td>Calendar date (no clock)</td><td><code>DATE</code></td><td>Date of birth, invoice due date, holiday</td></tr>
      </table>

      <p><strong>How to verify it:</strong> Run <code>SET TimeZone = 'UTC'; SELECT created_at FROM alerts LIMIT 1;</code> then <code>SET TimeZone = 'America/Vancouver'; SELECT created_at FROM alerts LIMIT 1;</code>. The displayed string shifts, proving conversion happens on read while the stored bytes stay identical.</p>

      <div class="callout-watchout"><strong>Common Trap (<code>TIMESTAMP</code> Without Time Zone):</strong> Storing event instants in plain <code>TIMESTAMP</code> drops timezone offset context. If a server moves regions or Daylight Saving Time shifts, past events silently become ambiguous or off by an hour.</div>
    `,
    tip: "Rule of thumb: instants get TIMESTAMPTZ, birthdays and calendar dates get DATE.",
    selfCheck: [
      { q: "Does Postgres store '-07' inside a TIMESTAMPTZ column on disk?", a: "No. It stores an 8-byte signed integer of microseconds since 2000-01-01 UTC and shifts to your session TimeZone only at read time." },
      { q: "Why does TIMESTAMPTZ max out at 294,276 AD?", a: "Because a signed 64-bit integer holds ~292,276 years of microseconds forward from Postgres's 2000-01-01 epoch." },
      { q: "Why should Date of Birth use DATE instead of TIMESTAMPTZ?", a: "TIMESTAMPTZ can shift midnight UTC backward across timezones, silently turning a birthday into the previous day." }
    ]
  },
  {
    chapter: 3,
    level: "beginner",
    title: "3.1 Layered Data Models, Declarative Queries & Relational vs. Document",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Every data system stacks translation layers so your code can think in people, orders, or clinics instead of raw bytes on disk, and the model you pick shapes which questions feel effortless versus painful.</div>
      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>JSON / JSONB</strong> (text JSON vs. Postgres binary-indexed JSON)</span>
        <span class="term-chip">&middot; <strong>CMS</strong> (Content Management System)</span>
        <span class="term-chip">&middot; <strong>ERP</strong> (Enterprise Resource Planning)</span>
        <span class="term-chip">&middot; <strong>XML</strong> (tag-based markup format)</span>
        <span class="term-chip">&middot; <strong>SPARQL</strong> (query language for RDF graphs)</span>
      </div>

      <h4>Abstraction Layers: From App Objects to Physics</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 176" width="640" height="176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four stacked layers of data model abstraction">
          <defs>
            <marker id="c3layArr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 Z" fill="#003366"/>
            </marker>
          </defs>
          <rect x="28" y="12" width="410" height="32" rx="5" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.3"/>
          <text x="44" y="32" font-size="9.5" font-weight="700" fill="#1c5b2a">1. Application Objects</text>
          <text x="424" y="32" text-anchor="end" font-size="8.2" fill="#334155">Patient, Alert, Invoice (Java / Python / TS)</text>

          <line class="anim-flow" x1="233" y1="44" x2="233" y2="54" stroke="#003366" stroke-width="1.5" marker-end="url(#c3layArr)"/>

          <rect x="28" y="54" width="410" height="32" rx="5" fill="#eef3f8" stroke="#003366" stroke-width="1.3"/>
          <text x="44" y="74" font-size="9.5" font-weight="700" fill="#003366">2. General-Purpose Model</text>
          <text x="424" y="74" text-anchor="end" font-size="8.2" fill="#334155">SQL Tables, JSON Docs, Graphs, DataFrames</text>

          <line class="anim-flow" x1="233" y1="86" x2="233" y2="96" stroke="#003366" stroke-width="1.5" marker-end="url(#c3layArr)"/>

          <rect x="28" y="96" width="410" height="32" rx="5" fill="#fef6df" stroke="#b45309" stroke-width="1.3"/>
          <text x="44" y="116" font-size="9.5" font-weight="700" fill="#8f5600">3. Storage Representation</text>
          <text x="424" y="116" text-anchor="end" font-size="8.2" fill="#334155">B-tree pages, LSM segments, Parquet bytes</text>

          <line class="anim-flow" x1="233" y1="128" x2="233" y2="138" stroke="#003366" stroke-width="1.5" marker-end="url(#c3layArr)"/>

          <rect x="28" y="138" width="410" height="30" rx="5" fill="#f1f5f9" stroke="#475569" stroke-width="1.2"/>
          <text x="44" y="157" font-size="9.5" font-weight="700" fill="#334155">4. Hardware Signals</text>
          <text x="424" y="157" text-anchor="end" font-size="8.2" fill="#475569">NAND flash voltages, RAM, fiber light pulses</text>

          <rect x="462" y="18" width="154" height="144" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="539" y="39" text-anchor="middle" font-size="9.2" font-weight="700" fill="#003366">Why Layers Matter</text>
          <text x="476" y="61" font-size="8.2" fill="#334155">Each layer hides the</text>
          <text x="476" y="74" font-size="8.2" fill="#334155">mess below it so teams</text>
          <text x="476" y="87" font-size="8.2" fill="#334155">can reason cleanly.</text>
          <line x1="476" y1="100" x2="602" y2="100" stroke="#e2ddd2"/>
          <text x="476" y="117" font-size="8.2" font-weight="700" fill="#8f5600">Layer 2 is the choice</text>
          <text x="476" y="130" font-size="8.2" fill="#334155">that drives schema design,</text>
          <text x="476" y="143" font-size="8.2" fill="#334155">joins, and query speed.</text>
        </svg>
      </div>

      <h4>Declarative vs. Imperative Queries</h4>
      <ul>
        <li><strong>Imperative code:</strong> You spell out step-by-step <em>how</em> to loop, filter, sort, and join records. Manual loops lock in one execution plan and make parallel execution across CPU cores or machines your problem.</li>
        <li><strong>Declarative languages (SQL, Cypher, SPARQL, Datalog):</strong> You state <em>what</em> pattern and constraints you want. The <strong>query optimizer</strong> picks indexes, join algorithms, and implicit parallelism, and improves automatically when the engine upgrades.</li>
      </ul>

      <h4>Why Relational and Document Models Converged</h4>
      <ul>
        <li><strong>Short history:</strong> 1970s hierarchical and network models forced rigid manual access paths. Codd's relational model (1970) organized data into unordered collections of tuples (rows) inside relations (tables). Late-1980s <em>object databases</em> (not to be confused with cloud <em>object storage</em> like S3) and 2000s XML databases stayed niche. 2010s <em>NoSQL</em> championed flexible schemas and scale, while <em>NewSQL</em> blended horizontal scale with relational transactions.</li>
        <li><strong>Modern convergence:</strong> Postgres, MySQL, and Oracle support indexed <code>JSON</code>/<code>JSONB</code> columns; document engines like MongoDB and Couchbase added joins (<code>$lookup</code>) and secondary indexes. Codd's original 1970 paper actually anticipated nested structures under the name <strong>nonsimple domains</strong> (a nested relation inside a column).</li>
      </ul>

      <table class="guide-table">
        <tr><th>Workload Trait</th><th>Relational (SQL)</th><th>Document (JSON / JSONB)</th></tr>
        <tr><td><strong>Data shape</strong></td><td>Many interconnected tables, normalized rows</td><td>Self-contained nested trees (order + line items)</td></tr>
        <tr><td><strong>Relationships</strong></td><td>Strong many-to-one &amp; many-to-many joins</td><td>Mostly one-to-many fetched as one unit</td></tr>
        <tr><td><strong>Schema change</strong></td><td>Explicit migrations enforced on write</td><td>Flexible fields, validated by app on read</td></tr>
        <tr><td><strong>Ecosystem fit</strong></td><td>Finance, ERP, reporting, multi-entity OLTP</td><td>Catalogs, user profiles, CMS, event payloads</td></tr>
      </table>

      <p><strong>How to verify declarative optimization:</strong> Run <code>EXPLAIN SELECT ...</code> before and after adding an index on a SQL table. Notice the engine switches plans (e.g., <code>Seq Scan</code> &rarr; <code>Index Scan</code>) without you changing a single character of application code.</p>
    
      <div class="callout-watchout"><strong>Common Trap (Document DB for Connected Data):</strong> Nesting data into one big document works great when you always load the whole record by ID. The moment you need many-to-many joins or cross-document updates, you end up reimplementing joins slowly in application code.</div>
    `,
    tip: "Choose the data model around your dominant read and update patterns first, and remember that Postgres JSONB lets you mix strict columns with flexible sub-documents inside one system.",
    selfCheck: [
      { q: "Why do declarative query languages like SQL age better than hand-written loops?", a: "They separate what you want from how to fetch it, letting the optimizer adopt new indexes, better join algorithms, and parallel execution without rewriting app code." },
      { q: "Why are 1980s 'object databases' unrelated to modern cloud 'object storage'?", a: "Object databases tried to persist OOP language objects directly as a database model; cloud object storage (like S3) simply stores large binary files/blobs by key." },
      { q: "What did Codd call nested tables inside relational columns in 1970?", a: "Nonsimple domains, an early theoretical precursor to the JSON and XML columns added to SQL databases decades later." }
    ]
  },
  {
    chapter: 3,
    level: "beginner",
    title: "3.2 Impedance Mismatch, ORMs, N+1 & Normalization Trade-Offs",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Converting nested in-memory objects into flat SQL tables creates friction ("impedance mismatch"), and hiding it behind an ORM can accidentally trigger dozens of tiny round-trip queries for a single screen.</div>
      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>ORM</strong> (Object-Relational Mapper, e.g., Hibernate / JPA)</span>
        <span class="term-chip">&middot; <strong>JPA</strong> (Java Persistence API)</span>
        <span class="term-chip">&middot; <strong>CRUD</strong> (Create, Read, Update, Delete)</span>
        <span class="term-chip">&middot; <strong>N+1 Query</strong> (1 query for N parents + N separate queries for each child)</span>
        <span class="term-chip">&middot; <strong>RTT</strong> (Round-Trip Time: one network hop there and back)</span>
      </div>

      <h4>ORMs: Help vs. Hidden Cost</h4>
      <ul>
        <li><strong>Why teams use ORMs (Hibernate, JPA, ActiveRecord):</strong> Less repetitive CRUD boilerplate, built-in query result caching, and help managing schema migrations.</li>
        <li><strong>Where ORMs leak:</strong> They cannot fully hide the relational model, focus on OLTP apps (data engineers still query the underlying SQL schema for analytics), rarely cover search/graph/NoSQL engines well, can generate awkward schemas, and make the <strong>N+1 query storm</strong> easy to trigger accidentally.</li>
      </ul>

      <h4>N+1 Lazy Loading vs. Single JOIN</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 162" width="640" height="162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="N plus 1 ORM lazy query storm compared with a single SQL join">
          <defs>
            <marker id="c3n1ArrR" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#a61b1b"/>
            </marker>
            <marker id="c3n1ArrG" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#1c5b2a"/>
            </marker>
          </defs>
          <rect x="12" y="10" width="616" height="72" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
          <text x="24" y="28" font-size="9" font-weight="700" fill="#a61b1b">BEFORE: ORM Lazy Loading (N+1 = 1 + 20 round trips)</text>
          <rect x="24" y="38" width="90" height="32" rx="4" fill="#fff" stroke="#a61b1b" stroke-width="1.1"/>
          <text x="69" y="57" text-anchor="middle" font-size="8.6" font-weight="700" fill="#a61b1b">App Server</text>

          <line class="anim-flow-fast" x1="114" y1="45" x2="210" y2="45" stroke="#a61b1b" stroke-width="1.4" marker-end="url(#c3n1ArrR)"/>
          <line class="anim-flow-fast" x1="114" y1="53" x2="210" y2="53" stroke="#a61b1b" stroke-width="1.2" marker-end="url(#c3n1ArrR)"/>
          <line class="anim-flow-fast" x1="114" y1="61" x2="210" y2="61" stroke="#a61b1b" stroke-width="1.2" marker-end="url(#c3n1ArrR)"/>

          <rect x="214" y="38" width="128" height="32" rx="4" fill="#fff" stroke="#a61b1b" stroke-width="1.1"/>
          <text x="278" y="52" text-anchor="middle" font-size="8.2" font-weight="700" fill="#a61b1b">1 SELECT alerts</text>
          <text x="278" y="64" text-anchor="middle" font-size="7.6" fill="#475569">+ 20 SELECT patient</text>

          <rect x="358" y="38" width="256" height="32" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
          <text x="486" y="52" text-anchor="middle" font-size="8.3" font-weight="700" fill="#991b1b">21 network trips &times; 1 ms = 21 ms minimum</text>
          <text x="486" y="64" text-anchor="middle" font-size="7.6" fill="#7f1d1d">Worse at 100 rows: 101 ms just in RTT wait!</text>

          <rect x="12" y="92" width="616" height="60" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.2"/>
          <text x="24" y="109" font-size="9" font-weight="700" fill="#1c5b2a">AFTER: Eager Fetch / Single JOIN (1 round trip)</text>
          <rect x="24" y="116" width="90" height="28" rx="4" fill="#fff" stroke="#1c5b2a" stroke-width="1.1"/>
          <text x="69" y="133" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1c5b2a">App Server</text>

          <line class="anim-flow" x1="114" y1="130" x2="210" y2="130" stroke="#1c5b2a" stroke-width="1.7" marker-end="url(#c3n1ArrG)"/>

          <rect x="214" y="116" width="164" height="28" rx="4" fill="#fff" stroke="#1c5b2a" stroke-width="1.1"/>
          <text x="296" y="133" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1c5b2a">1 SELECT ... JOIN patients</text>

          <rect x="394" y="116" width="220" height="28" rx="4" fill="#dcfce7" stroke="#1c5b2a" stroke-width="1"/>
          <text x="504" y="133" text-anchor="middle" font-size="8.3" font-weight="700" fill="#1c5b2a">1 network trip &rarr; ~1.5 ms total</text>
        </svg>
      </div>

      <h4>One-to-Few Trees vs. Unbounded Arrays</h4>
      <ul>
        <li><strong>Good nesting (one-to-few):</strong> A clinician profile with 3 degrees and 2 licenses, or an invoice with 5 line items. Storing it as one JSON tree improves locality and avoids multi-table joins.</li>
        <li><strong>Bad nesting (unbounded growth):</strong> Embedding all comments on a viral post or every alert on a hospital-wide broadcast unit inside one document. Documents bloat, hit size limits, and force full rewrites on every append.</li>
        <li><strong>Free text vs. standardized lists:</strong> Plain-text strings are completely fine for open free-text UI inputs. Standardized IDs win whenever users pick from a drop-down or autocomplete (consistent spelling, disambiguating duplicate city names, single-row renames, localization, and hierarchy-aware search).</li>
      </ul>

      <h4>Normalization (Store IDs) vs. Denormalization (Copy Text)</h4>
      <p>Think of denormalization as a form of <strong>derived data</strong>: you are choosing faster reads in exchange for keeping duplicate copies in sync (via atomic multi-row/doc transactions or stream processors). As a rule of thumb, <strong>normalized = faster writes / slower reads</strong>; <strong>denormalized = faster reads / costlier writes</strong>.</p>
      <table class="guide-table">
        <tr><th>Dimension</th><th>Normalized (IDs + JOIN)</th><th>Denormalized (Embedded Copy)</th></tr>
        <tr><td><strong>Single source of update</strong></td><td>Rename once in one row</td><td>Must update every copy or tolerate drift</td></tr>
        <tr><td><strong>Localization &amp; consistency</strong></td><td>IDs have no language or spelling bugs</td><td>Free-text copies split ("BC" vs. "B.C.")</td></tr>
        <tr><td><strong>Read speed</strong></td><td>Needs a JOIN or second batch fetch</td><td>One read returns ready-to-render text</td></tr>
        <tr><td><strong>Write amplification</strong></td><td>Tiny single-row update</td><td>Potentially thousands of stale copies to fan out</td></tr>
        <tr><td><strong>System sweet spot</strong></td><td>OLTP &amp; small-to-moderate scale</td><td>Analytics &amp; read-heavy derived views</td></tr>
      </table>

      <p><strong>How to verify no N+1 is hiding:</strong> Turn on SQL query logging in tests (e.g., <code>spring.jpa.show-sql=true</code> or a statement-count assertion) and load a page with 20 rows vs. 200 rows. If the query count grows with the row count, you have an N+1.</p>
    
      <div class="callout-watchout"><strong>Common Trap (Silent N+1 Queries):</strong> Lazy-loaded ORM relationships look clean in Java loops, but silently fire 101 database queries for 100 rows. Always log SQL counts in tests or use explicit <code>JOIN FETCH</code> / batch queries on hot paths.</div>
    `,
    tip: "Store human-meaningless IDs for any entity that changes or repeats across records. Only duplicate display text when read latency truly justifies keeping copies in sync.",
    selfCheck: [
      { q: "What causes the N+1 query problem in an ORM?", a: "Fetching N parent rows in 1 query, then lazily triggering 1 extra query per row inside a loop to load a related entity, turning 1 logical lookup into N+1 network round trips." },
      { q: "Why are human-meaningless IDs better than plain strings like 'Victoria' as references?", a: "IDs never change when names are renamed, avoid spelling variants or ambiguous duplicates, support multi-language localization, and keep updates in one row." },
      { q: "Why is denormalization described as a form of derived data?", a: "Because copied fields are redundant representations of a source of truth; you must maintain a process (transactions or async streams) to keep them consistent when the original changes." }
    ]
  },
  {
    chapter: 3,
    level: "intermediate",
    title: "3.3 Relationships, ID Hydration & Star / Snowflake / OBT Schemas",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> When facts share lots of moving parts, you can join IDs at read time ("hydration") for OLTP feeds, or arrange wide event logs into Star, Snowflake, or One Big Table schemas for analytics.</div>
      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>ID Hydration</strong> (fetching full names/objects in batch from IDs)</span>
        <span class="term-chip">&middot; <strong>Star / Snowflake</strong> (fact table linked to dimension tables for analytics)</span>
        <span class="term-chip">&middot; <strong>OBT</strong> (One Big Table: pre-joined wide analytics table)</span>
        <span class="term-chip">&middot; <strong>FK</strong> (Foreign Key: ID pointing to another table&rsquo;s row)</span>
        <span class="term-chip">&middot; <strong>MGET</strong> (multi-key batch cache read in one round trip)</span>
      </div>

      <h4>Many-to-One, Many-to-Many &amp; Direct Referencing</h4>
      <ul>
        <li><strong>Associative (join) table:</strong> In SQL, many-to-many links (e.g., <code>care_assignments(clinician_id, patient_id)</code>) live in a join table with secondary indexes on <strong>both</strong> foreign keys so lookups work fast in either direction without storing the link twice.</li>
        <li><strong>Document alternative:</strong> Store referenced IDs inside documents (indexing fields inside nested arrays like <code>positions[].org_id</code>). Storing ID references on <em>both</em> sides makes bidirectional lookups easy but creates a denormalized link that can drift out of sync.</li>
        <li><strong>Nested-item addressing limitation:</strong> In a nested JSON document, you cannot easily reference an inner item directly by primary key (you must say "item #2 inside user 251's list"). Relational rows let any table point straight to any child row by ID.</li>
      </ul>

      <h4>ID Hydration in Read-Heavy Feeds</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 132" width="640" height="132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ID hydration pattern joining timeline IDs with live entity tables in parallel">
          <defs>
            <marker id="c3hydArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#003366"/>
            </marker>
          </defs>
          <rect x="14" y="34" width="144" height="66" rx="5" fill="#eef3f8" stroke="#003366" stroke-width="1.3"/>
          <text x="86" y="54" text-anchor="middle" font-size="9" font-weight="700" fill="#003366">1. Lean Feed Cache</text>
          <text x="86" y="70" text-anchor="middle" font-size="8" fill="#334155">post_id: 9012</text>
          <text x="86" y="83" text-anchor="middle" font-size="8" fill="#334155">author_id: 44</text>
          <text x="86" y="95" text-anchor="middle" font-size="7.3" fill="#475569">(tiny, rarely stale!)</text>

          <line class="anim-flow" x1="158" y1="67" x2="206" y2="67" stroke="#003366" stroke-width="1.6" marker-end="url(#c3hydArr)"/>

          <rect x="210" y="42" width="102" height="50" rx="5" fill="#fef6df" stroke="#b45309" stroke-width="1.3"/>
          <text x="261" y="63" text-anchor="middle" font-size="8.9" font-weight="700" fill="#8f5600">2. Hydrator</text>
          <text x="261" y="77" text-anchor="middle" font-size="7.7" fill="#334155">App-side join</text>

          <line class="anim-flow" x1="312" y1="53" x2="362" y2="28" stroke="#003366" stroke-width="1.4" marker-end="url(#c3hydArr)"/>
          <line class="anim-flow" x1="312" y1="67" x2="362" y2="67" stroke="#003366" stroke-width="1.4" marker-end="url(#c3hydArr)"/>
          <line class="anim-flow" x1="312" y1="81" x2="362" y2="106" stroke="#003366" stroke-width="1.4" marker-end="url(#c3hydArr)"/>

          <rect x="366" y="10" width="142" height="32" rx="4" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.1"/>
          <text x="437" y="25" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1c5b2a">Profiles Batch MGET</text>
          <text x="437" y="36" text-anchor="middle" font-size="7.3" fill="#475569">name, avatar URL</text>

          <rect x="366" y="51" width="142" height="32" rx="4" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.1"/>
          <text x="437" y="66" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1c5b2a">Posts Batch MGET</text>
          <text x="437" y="77" text-anchor="middle" font-size="7.3" fill="#475569">body text, edited flag</text>

          <rect x="366" y="92" width="142" height="32" rx="4" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.1"/>
          <text x="437" y="107" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1c5b2a">Counts Batch MGET</text>
          <text x="437" y="118" text-anchor="middle" font-size="7.3" fill="#475569">likes, acks, replies</text>

          <line class="anim-flow" x1="508" y1="28" x2="544" y2="56" stroke="#1c5b2a" stroke-width="1.3" marker-end="url(#c3hydArr)"/>
          <line class="anim-flow" x1="508" y1="67" x2="544" y2="67" stroke="#1c5b2a" stroke-width="1.3" marker-end="url(#c3hydArr)"/>
          <line class="anim-flow" x1="508" y1="106" x2="544" y2="78" stroke="#1c5b2a" stroke-width="1.3" marker-end="url(#c3hydArr)"/>

          <rect x="546" y="42" width="80" height="50" rx="5" fill="#003366"/>
          <text x="586" y="63" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fcba19">API JSON</text>
          <text x="586" y="77" text-anchor="middle" font-size="7.5" fill="#fff">fresh + fast</text>
        </svg>
      </div>
      <p>Storing only IDs in the materialized feed cache keeps it tiny and avoids mass rewrites when a user changes their avatar, username, or like count. Hydration is simply an <strong>application-side join</strong> that parallelizes well, and its cost stays independent of how many accounts you follow.</p>

      <h4>Analytics Schemas: Star vs. Snowflake vs. One Big Table</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 166" width="640" height="166" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Star schema, Snowflake schema, and One Big Table side by side">
          <rect x="10" y="10" width="202" height="146" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="111" y="28" text-anchor="middle" font-size="9.2" font-weight="700" fill="#003366">Star Schema</text>
          <line x1="111" y1="62" x2="111" y2="76" stroke="#475569" stroke-width="1.2"/>
          <line x1="111" y1="108" x2="111" y2="122" stroke="#475569" stroke-width="1.2"/>
          <line x1="60" y1="92" x2="77" y2="92" stroke="#475569" stroke-width="1.2"/>
          <line x1="145" y1="92" x2="162" y2="92" stroke="#475569" stroke-width="1.2"/>
          <rect x="81" y="38" width="60" height="24" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="111" y="53" text-anchor="middle" font-size="7.4" font-weight="700" fill="#1c5b2a">dim_date</text>
          <rect x="81" y="122" width="60" height="24" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="111" y="137" text-anchor="middle" font-size="7.4" font-weight="700" fill="#1c5b2a">dim_unit</text>
          <rect x="18" y="80" width="44" height="24" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="40" y="95" text-anchor="middle" font-size="7.2" font-weight="700" fill="#1c5b2a">dim_user</text>
          <rect x="160" y="80" width="44" height="24" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="182" y="95" text-anchor="middle" font-size="7.2" font-weight="700" fill="#1c5b2a">dim_item</text>
          <rect x="75" y="74" width="72" height="36" rx="4" fill="#003366"/>
          <text x="111" y="90" text-anchor="middle" font-size="8" font-weight="700" fill="#fcba19">FACT</text>
          <text x="111" y="102" text-anchor="middle" font-size="6.8" fill="#fff">events (billions)</text>

          <rect x="220" y="10" width="202" height="146" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="321" y="28" text-anchor="middle" font-size="9.2" font-weight="700" fill="#003366">Snowflake Schema</text>
          <line x1="321" y1="62" x2="321" y2="76" stroke="#475569" stroke-width="1.2"/>
          <line x1="321" y1="108" x2="321" y2="122" stroke="#475569" stroke-width="1.2"/>
          <line x1="274" y1="134" x2="291" y2="134" stroke="#475569" stroke-width="1.2"/>
          <line x1="351" y1="134" x2="368" y2="134" stroke="#475569" stroke-width="1.2"/>
          <rect x="291" y="38" width="60" height="24" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="321" y="53" text-anchor="middle" font-size="7.4" font-weight="700" fill="#1c5b2a">dim_date</text>
          <rect x="291" y="122" width="60" height="24" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="321" y="137" text-anchor="middle" font-size="7.4" font-weight="700" fill="#1c5b2a">dim_unit</text>
          <rect x="228" y="122" width="46" height="24" rx="3" fill="#fef6df" stroke="#b45309"/>
          <text x="251" y="137" text-anchor="middle" font-size="6.9" font-weight="700" fill="#8f5600">dim_site</text>
          <rect x="368" y="122" width="46" height="24" rx="3" fill="#fef6df" stroke="#b45309"/>
          <text x="391" y="137" text-anchor="middle" font-size="6.9" font-weight="700" fill="#8f5600">dim_city</text>
          <rect x="285" y="74" width="72" height="36" rx="4" fill="#003366"/>
          <text x="321" y="90" text-anchor="middle" font-size="8" font-weight="700" fill="#fcba19">FACT</text>
          <text x="321" y="102" text-anchor="middle" font-size="6.8" fill="#fff">events (FKs)</text>

          <rect x="430" y="10" width="200" height="146" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="530" y="28" text-anchor="middle" font-size="9.2" font-weight="700" fill="#003366">One Big Table (OBT)</text>
          <rect x="448" y="44" width="164" height="84" rx="4" fill="#eef3f8" stroke="#003366" stroke-width="1.3"/>
          <text x="530" y="64" text-anchor="middle" font-size="8.2" font-weight="700" fill="#003366">Denormalized Wide Table</text>
          <text x="530" y="80" text-anchor="middle" font-size="7.4" fill="#334155">event_ts | user_name | unit</text>
          <text x="530" y="93" text-anchor="middle" font-size="7.4" fill="#334155">site_city | is_holiday | qty</text>
          <text x="530" y="106" text-anchor="middle" font-size="7.4" fill="#334155">100+ columns, zero JOINs</text>
          <text x="530" y="121" text-anchor="middle" font-size="7.1" font-weight="700" fill="#1c5b2a">Fast scans in columnar DBs</text>
          <text x="530" y="144" text-anchor="middle" font-size="7.4" fill="#8f5600">Higher storage &amp; backfill cost</text>
        </svg>
      </div>
      <p>Fact tables record individual events (e.g., one row per item purchased in a retail basket, sharing customer, store, and timestamp IDs) and can grow to 100+ columns and petabytes. Dimension tables encode the <em>who, what, where, when, how, and why</em>.</p>

      <table class="guide-table">
        <tr><th>Schema</th><th>Shape</th><th>Best For</th><th>Trade-Off</th></tr>
        <tr><td><strong>Star</strong></td><td>Central fact + flat dimension tables</td><td>BI tools &amp; readable SQL</td><td>Small repetition inside dimensions</td></tr>
        <tr><td><strong>Snowflake</strong></td><td>Dimensions split into sub-dimensions</td><td>Strict governance &amp; less dim bloat</td><td>More JOINs per query</td></tr>
        <tr><td><strong>One Big Table</strong></td><td>Dims pre-joined into the fact table</td><td>Columnar scan speed (zero JOINs)</td><td>Rewriting history if a dim changes</td></tr>
      </table>

      <p><strong>How to verify hydration stays fast:</strong> Check cache call counts per feed request alongside hit rate. Calling <code>GET</code> 50 times in a loop is a cache-level N+1; replace it with 1 batched <code>MGET</code>.</p>
    
      <div class="callout-watchout"><strong>Common Trap (Duplicating Mutable Names Everywhere):</strong> Copying a display name (like a clinician or unit name) into millions of feed rows makes reads fast, but a single rename turns into a massive bulk <code>UPDATE</code> across old rows. Decide upfront whether history should freeze old names or update them.</div>
    `,
    tip: "In analytics, even a date dimension table earns its keep: pre-computing fiscal quarters, weekends, and regional holidays prevents subtle SQL bugs across dashboards.",
    selfCheck: [
      { q: "Why do high-traffic social feeds cache only post_id and author_id instead of full user names and avatars?", a: "Display names, avatars, and like counts change constantly. Storing only IDs avoids mass fan-out rewrites and lets parallel batch reads hydrate fresh values." },
      { q: "What distinguishes a Snowflake schema from a Star schema?", a: "Snowflake normalizes dimension tables into smaller sub-dimensions (for example unit -> site -> city), reducing duplication at the cost of extra joins." },
      { q: "What addressing limitation do nested JSON arrays have compared to relational tables?", a: "You cannot easily point directly to a nested item by primary key from outside the document; you have to reference it by position inside its parent document." }
    ]
  },
  {
    chapter: 3,
    level: "intermediate",
    title: "3.4 Schema-on-Read vs. Schema-on-Write, Migrations & Data Locality",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> "Schemaless" really means your database does not check the shape on write, so your application code has to handle missing or renamed fields when reading it later.</div>
      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Schema-on-Read</strong> (app interprets flexible data at read time)</span>
        <span class="term-chip">&middot; <strong>Schema-on-Write</strong> (DB enforces column types/constraints before saving)</span>
        <span class="term-chip">&middot; <strong>BSON</strong> (MongoDB&rsquo;s Binary JSON format)</span>
        <span class="term-chip">&middot; <strong>WAL</strong> (Write-Ahead Log: Postgres durability log written on changes)</span>
      </div>

      <h4>Schema-on-Write vs. Schema-on-Read</h4>
      <table class="guide-table">
        <tr><th>Property</th><th>Schema-on-Write (Relational)</th><th>Schema-on-Read (Document / Lake)</th></tr>
        <tr><td><strong>Analogy</strong></td><td>Static typing (compile-time)</td><td>Dynamic typing (runtime)</td></tr>
        <tr><td><strong>Who checks shape?</strong></td><td>Database rejects bad inserts</td><td>Application code handles variants</td></tr>
        <tr><td><strong>Best when</strong></td><td>Uniform shape shared by many writers</td><td>Heterogeneous payloads or external feeds</td></tr>
        <tr><td><strong>Migration style</strong></td><td><code>ALTER TABLE</code> + staged backfill</td><td>Write new shape; handle old shape in reader</td></tr>
      </table>

      <h4>Safe Online Migration: Avoiding Table-Wide Rewrites</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 132" width="640" height="132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Slow full-table UPDATE rewrite versus instant metadata ADD COLUMN with read-time default">
          <defs>
            <marker id="c3migArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#1c5b2a"/>
            </marker>
          </defs>
          <rect x="12" y="12" width="616" height="50" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
          <text x="24" y="29" font-size="8.8" font-weight="700" fill="#a61b1b">RISKY: Rewrite every existing row at once</text>
          <rect x="24" y="36" width="248" height="20" rx="3" fill="#fee2e2" stroke="#dc2626"/>
          <text x="148" y="49" text-anchor="middle" font-size="7.6" font-weight="700" fill="#991b1b">UPDATE orders SET status = 'open' (500M rows)</text>
          <text x="292" y="49" font-size="7.8" fill="#7f1d1d">Heavy WAL + bloat + lock contention + minutes/hours of risk</text>

          <rect x="12" y="72" width="616" height="48" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.2"/>
          <text x="24" y="89" font-size="8.8" font-weight="700" fill="#1c5b2a">SAFE: Metadata-only column + lazy read default</text>
          <rect x="24" y="95" width="194" height="19" rx="3" fill="#dcfce7" stroke="#1c5b2a"/>
          <text x="121" y="108" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1c5b2a">ADD COLUMN status DEFAULT NULL</text>
          <line class="anim-flow" x1="218" y1="104" x2="250" y2="104" stroke="#1c5b2a" stroke-width="1.5" marker-end="url(#c3migArr)"/>
          <rect x="254" y="95" width="154" height="19" rx="3" fill="#dcfce7" stroke="#1c5b2a"/>
          <text x="331" y="108" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1c5b2a">App: null ?? 'open'</text>
          <text x="424" y="108" font-size="7.7" fill="#1c5b2a">Instant (ms), zero rewrite</text>
        </svg>
      </div>
      <p>In modern relational engines, adding a column with a <code>NULL</code> (or constant) default is fast metadata work, whereas running a computed <code>UPDATE</code> across all rows or changing a column's datatype typically rewrites the entire table. Keeping documents small also reduces rewrite cost in document databases.</p>

      <h4>Data Locality, Shredding &amp; Reorderable Lists</h4>
      <ul>
        <li><strong>Locality trade-off:</strong> Storing a JSON/BSON document as one contiguous byte string helps when you read the <em>entire</em> document, but wastes I/O when you read 1 tiny field or overwrite 10 bytes inside a 100 KB payload.</li>
        <li><strong>Locality outside document DBs:</strong> Google Spanner <em>interleaved tables</em>, Oracle <em>multi-table index cluster tables</em>, and Bigtable/HBase/Accumulo <em>column families</em> colocate related rows physically on disk without giving up table schemas.</li>
        <li><strong>Shredding &amp; ordering:</strong> Splitting a nested document into flat SQL tables is called <em>shredding</em>. For user-ordered drag-and-drop lists (like Kanban boards), prefer a <strong>linked list</strong> or <strong>fractional indexing</strong> (inserting midpoint keys like <code>1.5</code>) instead of renumbering every integer rank.</li>
      </ul>

      <h4>Document Queries vs. SQL (Same Monthly Rollup)</h4>
      <pre><code>-- PostgreSQL
SELECT date_trunc('month', observed_at) AS month, sum(count) AS total
FROM sightings
WHERE family = 'Sharks'
GROUP BY month;

// MongoDB Aggregation Pipeline (same logic, JSON stage syntax)
db.sightings.aggregate([
  { $match: { family: "Sharks" } },
  { $group: {
    _id: { year: { $year: "$observedAt" }, month: { $month: "$observedAt" } },
    total: { $sum: "$count" }
  } }
]);</code></pre>
      <p>XML databases use XPath and XQuery for similar queries; JSON equivalents are <strong>JSON Pointer</strong> and <strong>JSONPath</strong>.</p>
      <p><strong>How to verify migration cost:</strong> Test your migration on a realistic staging copy and compare <code>SELECT pg_size_pretty(pg_relation_size('orders'));</code> before and after. A table that doubles in size means you triggered a full rewrite instead of a metadata-only change.</p>
    
      <div class="callout-watchout"><strong>Common Trap ("Schemaless = No Schema"):</strong> Even with <code>JSONB</code> or document DBs, your <em>code</em> still expects a shape. Instead of checking at write time, old/weird records blow up later at 2 AM during reads. Always version payloads and validate at your app boundary.</div>
    `,
    tip: "Never run an unbatched UPDATE across hundreds of millions of rows just to populate a computed column. Add a nullable column, handle the fallback on read, and backfill gently in small batches.",
    selfCheck: [
      { q: "When does schema-on-read genuinely beat schema-on-write?", a: "When records are heterogeneous (too many shapes for one clean table) or dictated by external systems whose format can change without your control." },
      { q: "When can contiguous JSON document locality actually hurt performance?", a: "When queries frequently read a single small field from large documents or perform tiny partial updates that force rewriting the entire document." },
      { q: "How can you reorder a Kanban column without renumbering all N rows?", a: "Use fractional indexing (assigning midpoint keys like 1.5 between 1 and 2) or linked-list pointers, rebalancing only rarely if keys grow too long." }
    ]
  },
  {
    chapter: 3,
    level: "intermediate",
    title: "3.5 Graph Models: Property Graphs, Cypher vs. Recursive SQL & GQL",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> When relationships are the star of your domain and queries hop an unknown number of steps ("is this clinic inside Canada?"), graph databases express in 4 lines what takes dozens of lines of recursive SQL.</div>
      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>CTE</strong> (Common Table Expression: <code>WITH ... AS (...)</code>)</span>
        <span class="term-chip">&middot; <strong>BFS / DFS</strong> (Breadth-First / Depth-First Search)</span>
        <span class="term-chip">&middot; <strong>GQL</strong> (ISO standard Graph Query Language)</span>
        <span class="term-chip">&middot; <strong>Cypher / PGQL / GSQL</strong> (graph query languages)</span>
        <span class="term-chip">&middot; <strong>AGE</strong> (Apache AGE graph extension for Postgres)</span>
      </div>

      <h4>Property Graph Model</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 144" width="640" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Property graph showing clinician linked to clinic inside city, province, and country">
          <defs>
            <marker id="c3pgArr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 Z" fill="#003366"/>
            </marker>
          </defs>
          <rect x="14" y="42" width="112" height="58" rx="8" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.5"/>
          <text x="70" y="61" text-anchor="middle" font-size="8" font-weight="700" fill="#1c5b2a">:Clinician</text>
          <text x="70" y="75" text-anchor="middle" font-size="9" font-weight="700" fill="#151412">Dr. Patel</text>
          <text x="70" y="89" text-anchor="middle" font-size="7.2" fill="#475569">id: 101</text>

          <line class="anim-flow" x1="126" y1="71" x2="174" y2="71" stroke="#003366" stroke-width="1.6" marker-end="url(#c3pgArr)"/>
          <text x="150" y="62" text-anchor="middle" font-size="7" font-weight="700" fill="#003366">:WORKS_AT</text>

          <rect x="178" y="42" width="102" height="58" rx="8" fill="#eef3f8" stroke="#003366" stroke-width="1.5"/>
          <text x="229" y="61" text-anchor="middle" font-size="8" font-weight="700" fill="#003366">:Facility</text>
          <text x="229" y="75" text-anchor="middle" font-size="9" font-weight="700" fill="#151412">Clinic A</text>
          <text x="229" y="89" text-anchor="middle" font-size="7.2" fill="#475569">type: outpatient</text>

          <line class="anim-flow" x1="280" y1="71" x2="322" y2="71" stroke="#003366" stroke-width="1.6" marker-end="url(#c3pgArr)"/>
          <text x="301" y="62" text-anchor="middle" font-size="7" font-weight="700" fill="#003366">:WITHIN</text>

          <rect x="326" y="42" width="88" height="58" rx="8" fill="#fef6df" stroke="#b45309" stroke-width="1.4"/>
          <text x="370" y="61" text-anchor="middle" font-size="8" font-weight="700" fill="#8f5600">:Location</text>
          <text x="370" y="75" text-anchor="middle" font-size="9" font-weight="700" fill="#151412">Victoria</text>
          <text x="370" y="89" text-anchor="middle" font-size="7.2" fill="#475569">kind: city</text>

          <line class="anim-flow" x1="414" y1="71" x2="452" y2="71" stroke="#003366" stroke-width="1.6" marker-end="url(#c3pgArr)"/>
          <text x="433" y="62" text-anchor="middle" font-size="7" font-weight="700" fill="#003366">:WITHIN</text>

          <rect x="456" y="42" width="66" height="58" rx="8" fill="#fef6df" stroke="#b45309" stroke-width="1.4"/>
          <text x="489" y="61" text-anchor="middle" font-size="7.6" font-weight="700" fill="#8f5600">:Location</text>
          <text x="489" y="75" text-anchor="middle" font-size="9" font-weight="700" fill="#151412">BC</text>
          <text x="489" y="89" text-anchor="middle" font-size="7.2" fill="#475569">province</text>

          <line class="anim-flow" x1="522" y1="71" x2="554" y2="71" stroke="#003366" stroke-width="1.6" marker-end="url(#c3pgArr)"/>
          <text x="538" y="62" text-anchor="middle" font-size="6.8" font-weight="700" fill="#003366">:WITHIN</text>

          <rect x="558" y="42" width="70" height="58" rx="8" fill="#003366"/>
          <text x="593" y="61" text-anchor="middle" font-size="7.6" font-weight="700" fill="#fcba19">:Location</text>
          <text x="593" y="75" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">Canada</text>
          <text x="593" y="89" text-anchor="middle" font-size="7.2" fill="#cbd5e1">country</text>

          <text x="320" y="128" text-anchor="middle" font-size="8.2" fill="#475569">Variable-length pattern: <tspan font-weight="700" fill="#003366">[:WITHIN*0..]</tspan> follows 0, 1, 2, or N hops automatically</text>
        </svg>
      </div>

      <h4>Core Graph Concepts</h4>
      <ul>
        <li><strong>Vertices &amp; edges:</strong> Property graph engines (Neo4j, Memgraph, KuzuDB, Amazon Neptune, Apache AGE on Postgres) give each vertex an ID, label, properties map, and incoming/outgoing edges. Every directed edge links a <code>tail</code> vertex to a <code>head</code> vertex with a label and properties.</li>
        <li><strong>Homogeneous vs. heterogeneous:</strong> Graphs can hold one kind of node (roads, web links for PageRank) or mix many node and edge types cleanly (people, cities, allergies, comments), even handling inconsistent regional hierarchies (counties vs. départements) or mixed granularity (city vs. state).</li>
        <li><strong>Representations:</strong> Sparse traversal workloads use an <strong>adjacency list</strong> (neighbors per node); ML and matrix math prefer an <strong>adjacency matrix</strong> (0/1 grid).</li>
        <li><strong>Beyond binary edges:</strong> Standard edges link exactly 2 nodes. To represent a 3-way fact (<em>clinician prescribed drug for condition</em>), insert an intermediate <code>:Prescription</code> vertex or use a hypergraph.</li>
        <li><strong>Emulating in SQL:</strong> Two tables (<code>vertices(id, label, properties)</code> and <code>edges(id, tail_id, head_id, label, properties)</code>) with indexes on <strong>both</strong> <code>tail_id</code> and <code>head_id</code>.</li>
      </ul>

      <h4>Cypher / GQL vs. SQL WITH RECURSIVE</h4>
      <pre><code>-- Cypher / openCypher (ISO GQL 2024 standardizes this pattern-matching style):
MATCH (c:Clinician)-[:WORKS_AT]-&gt;()-[:WITHIN*0..]-&gt;(:Location {name: 'Canada'})
RETURN c.name;

-- Equivalent SQL needs a recursive CTE (plus cycle guards &amp; BFS/DFS choices in real data):
WITH RECURSIVE inside_ca(id) AS (
  SELECT id FROM vertices WHERE label = 'Location' AND properties-&gt;&gt;'name' = 'Canada'
  UNION
  SELECT e.tail_id FROM edges e
  JOIN inside_ca i ON e.head_id = i.id
  WHERE e.label = 'WITHIN'
)
SELECT c.properties-&gt;&gt;'name'
FROM vertices c
JOIN edges w ON w.tail_id = c.id AND w.label = 'WORKS_AT'
JOIN inside_ca i ON w.head_id = i.id;</code></pre>
      <p>Other graph query languages include Gremlin, TigerGraph's GSQL, and PGQL; Oracle also offers non-standard hierarchical SQL extensions.</p>

      <table class="guide-table">
        <tr><th>Question Type</th><th>Best Model</th><th>Why</th></tr>
        <tr><td>Fixed 1-2 hop lookup</td><td>Relational SQL</td><td>Simple indexed JOINs, no extra DB to run</td></tr>
        <tr><td>Variable-depth hierarchy / path</td><td>Property Graph (Cypher / GQL)</td><td>Readable traversal + dedicated adjacency indexes</td></tr>
        <tr><td>Whole-object profile fetch</td><td>Document / JSONB</td><td>Zero traversal, single contiguous read</td></tr>
      </table>

      <p><strong>How to verify recursive SQL terminates safely:</strong> Add Postgres&rsquo;s built-in cycle guard to your CTE: <code>CYCLE id SET is_cycle USING path</code>, then filter with <code>WHERE NOT is_cycle</code>.</p>
    
      <div class="callout-watchout"><strong>Common Trap (Infinite Loops in Recursive SQL):</strong> A single cycle in hierarchy data (A &rarr; B &rarr; A) makes <code>WITH RECURSIVE</code> spin forever until it runs out of memory or hits statement timeout. Always add a depth cap or Postgres&rsquo;s built-in <code>CYCLE</code> clause!</div>
    `,
    tip: "Do not jump to a dedicated graph database just because you have foreign keys. Only adopt one (or Apache AGE on Postgres) when variable-length multi-hop traversals dominate your workload.",
    selfCheck: [
      { q: "When emulating a property graph in two SQL tables (vertices, edges), which two indexes are essential?", a: "One index on edges.tail_id (outgoing hops) and one on edges.head_id (incoming hops) so traversals work efficiently in both directions." },
      { q: "How do you model a 3-way relationship (doctor, drug, diagnosis) in a binary property graph?", a: "Promote the relationship into an intermediate vertex (such as :Prescription) connected by directed edges to all three entities." },
      { q: "What does [:WITHIN*0..] mean in Cypher?", a: "Traverse zero or more consecutive WITHIN edges, matching both direct containment and arbitrarily deep ancestor hierarchies." }
    ]
  },
  {
    chapter: 3,
    level: "advanced",
    title: "3.6 Triple Stores (RDF/SPARQL), Datalog & GraphQL",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Triple stores break every fact into a tiny three-word sentence (<em>subject, predicate, object</em>) for merging global knowledge, Datalog derives new facts with recursive rules, and GraphQL shapes flexible OLTP API responses without risking runaway DB scans.</div>
      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>RDF</strong> (Resource Description Framework: subject-predicate-object triples)</span>
        <span class="term-chip">&middot; <strong>SPARQL</strong> (query language for RDF graphs)</span>
        <span class="term-chip">&middot; <strong>JSON-LD</strong> (JSON for Linked Data)</span>
        <span class="term-chip">&middot; <strong>REST</strong> (HTTP resource API style)</span>
        <span class="term-chip">&middot; <strong>GraphQL</strong> (client-specified API query language, <em>not</em> a graph DB)</span>
        <span class="term-chip">&middot; <strong>URI</strong> (Uniform Resource Identifier: globally unique namespace string)</span>
        <span class="term-chip">&middot; <strong>DataLoader</strong> (per-request batching helper that prevents GraphQL N+1 queries)</span>
      </div>

      <h4>Triple Stores &amp; GraphQL Side by Side</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 150" width="640" height="150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RDF triple encoding compared with GraphQL client-shaped OLTP query">
          <rect x="12" y="12" width="302" height="126" rx="6" fill="#eef3f8" stroke="#003366" stroke-width="1.3"/>
          <text x="163" y="31" text-anchor="middle" font-size="9.2" font-weight="700" fill="#003366">RDF Triple Store (S, P, O)</text>
          <rect x="24" y="42" width="278" height="22" rx="3" fill="#fff" stroke="#cbd5e1"/>
          <text x="34" y="56" font-size="7.8" fill="#151412" font-weight="700">_:c1</text>
          <text x="92" y="56" font-size="7.8" fill="#003366" font-weight="700">:name</text>
          <text x="160" y="56" font-size="7.8" fill="#8f5600">"Dr. Patel" .</text>
          <rect x="24" y="69" width="278" height="22" rx="3" fill="#fff" stroke="#cbd5e1"/>
          <text x="34" y="83" font-size="7.8" fill="#151412" font-weight="700">_:c1</text>
          <text x="92" y="83" font-size="7.8" fill="#003366" font-weight="700">:worksAt</text>
          <text x="160" y="83" font-size="7.8" fill="#1c5b2a">_:clinicA .</text>
          <rect x="24" y="96" width="278" height="22" rx="3" fill="#fff" stroke="#cbd5e1"/>
          <text x="34" y="110" font-size="7.8" fill="#151412" font-weight="700">_:clinicA</text>
          <text x="92" y="110" font-size="7.8" fill="#003366" font-weight="700">:within</text>
          <text x="160" y="110" font-size="7.8" fill="#1c5b2a">ex:Victoria .</text>
          <text x="163" y="131" text-anchor="middle" font-size="7.3" fill="#475569">Quads / 5-tuples add named graph or tx time</text>

          <rect x="326" y="12" width="302" height="126" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.3"/>
          <text x="477" y="31" text-anchor="middle" font-size="9.2" font-weight="700" fill="#8f5600">GraphQL: Bounded OLTP API Layer</text>
          <rect x="338" y="42" width="104" height="58" rx="4" fill="#fff" stroke="#b45309"/>
          <text x="390" y="60" text-anchor="middle" font-size="8" font-weight="700" fill="#8f5600">Client UI</text>
          <text x="390" y="74" text-anchor="middle" font-size="7.1" fill="#475569">asks exact JSON</text>
          <text x="390" y="85" text-anchor="middle" font-size="7.1" fill="#475569">shape it needs</text>

          <line class="anim-flow" x1="442" y1="71" x2="478" y2="71" stroke="#b45309" stroke-width="1.5"/>

          <rect x="478" y="42" width="138" height="58" rx="4" fill="#fff" stroke="#1c5b2a"/>
          <text x="547" y="59" text-anchor="middle" font-size="8" font-weight="700" fill="#1c5b2a">Schema Resolvers</text>
          <text x="547" y="73" text-anchor="middle" font-size="7.1" fill="#334155">SQL / Doc / Graph DB</text>
          <text x="547" y="85" text-anchor="middle" font-size="7.1" fill="#a61b1b">No arbitrary recursion!</text>

          <text x="477" y="117" text-anchor="middle" font-size="7.4" fill="#475569">Prevents DoS queries from untrusted clients</text>
          <text x="477" y="131" text-anchor="middle" font-size="7.3" fill="#8f5600">Duplicated sender/reply objects are OK for UI</text>
        </svg>
      </div>

      <h4>How RDF Triples Map to Property Graphs</h4>
      <ul>
        <li><strong>Object = primitive value (string/number):</strong> Equivalent to a vertex <em>property</em> (<code>_:c1 :name "Dr. Patel"</code>).</li>
        <li><strong>Object = another vertex:</strong> Equivalent to a directed graph <em>edge</em> (<code>_:clinicA :within ex:Victoria</code>).</li>
        <li><strong>Namespaces &amp; Semantic Web legacy:</strong> Predicates use URIs so independent orgs can merge datasets without collisions. Turtle uses <code>_:blankNodes</code> and semicolons to group facts. The Semantic Web's lasting tools include JSON-LD, Schema.org, Open Graph, Wikidata, and biomedical ontologies. Amazon Neptune uses quads (adding graph ID); Datomic uses 5-tuples (adding tx ID and deletion flag).</li>
      </ul>

      <h4>Datalog: Step-by-Step Rule Derivation</h4>
      <pre><code>% Facts (like relational rows):
location(1, "Canada", "country").  location(2, "BC", "province").
within(2, 1).  within(3, 2).       % Victoria(3) -> BC(2) -> Canada(1)

% Rules derive virtual tables (like recursive SQL views):
within_rec(LocID, Name) :- location(LocID, Name, _).          % Rule 1 (base)
within_rec(LocID, Name) :- within(LocID, Via),                % Rule 2 (step)
                           within_rec(Via, Name).</code></pre>
      <p>Rule 1 seeds <code>within_rec(1, "Canada")</code>; Rule 2 fires to add <code>(2, "Canada")</code>; Rule 2 fires again to add <code>(3, "Canada")</code>. Used by Datomic, CozoDB, LogicBlox, and LinkedIn LIquid.</p>

      <h4>GraphQL: Client-Shaped, Intentionally Restricted</h4>
      <pre><code>query { channels { name  recentMessages(latest: 20) {
  content  sender { fullName }  replyTo { content sender { fullName } }
} } }</code></pre>
      <p>The response mirrors this exact JSON shape (even repeating <code>sender</code> objects for UI convenience). GraphQL works over <strong>any</strong> backend database, forbids recursion and unbounded searches to prevent DoS, and introduces its own operational work: translating resolvers to internal REST/gRPC, authorization, and rate limiting.</p>

      <table class="guide-table">
        <tr><th>Language</th><th>Core Primitive</th><th>Recursion?</th><th>Typical Role</th></tr>
        <tr><td><strong>Cypher / GQL</strong></td><td>Nodes + edges + properties</td><td>Yes (<code>*0..</code>)</td><td>Property graph database queries</td></tr>
        <tr><td><strong>SPARQL</strong></td><td><code>(subject, predicate, object)</code></td><td>Yes (<code>*</code> / <code>+</code>)</td><td>RDF, linked data &amp; ontologies</td></tr>
        <tr><td><strong>Datalog</strong></td><td>Rules (<code>head :- body</code>)</td><td>Yes (native)</td><td>Recursive inference &amp; temporal facts</td></tr>
        <tr><td><strong>GraphQL</strong></td><td>Typed field selection tree</td><td>No (by design)</td><td>Client-driven OLTP API gateway</td></tr>
      </table>

      <p><strong>How to verify a GraphQL endpoint is safe:</strong> Enforce a maximum query depth/complexity limit and run a nested integration test checking total SQL queries executed (should stay flat via <code>DataLoader</code> batching).</p>
    
      <div class="callout-watchout"><strong>Common Trap (GraphQL &ne; Graph Database):</strong> GraphQL is an API query layer, not a storage engine. Exposing flexible nested GraphQL queries without depth limits or DataLoader batching can trigger massive N+1 database storms from a single HTTP request!</div>
    `,
    tip: "Do not expose Cypher, SPARQL, or raw SQL to untrusted browser clients. GraphQL exists specifically to give frontends flexibility inside a schema-guarded performance envelope.",
    selfCheck: [
      { q: "In RDF, when does a triple represent a graph edge vs. a vertex property?", a: "When the object is another vertex, the predicate is a directed edge; when the object is a primitive literal (string or number), it is a vertex property." },
      { q: "Why does GraphQL intentionally disallow recursive queries and arbitrary expensive searches?", a: "Because it faces untrusted external clients over OLTP backends; restricting query expressiveness protects servers from runaway CPU/DoS queries." },
      { q: "How does Datalog evaluate a recursive rule like within_rec?", a: "It starts with base facts matched by Rule 1 and repeatedly applies Rule 2 to derive new virtual rows until no additional facts can be generated." }
    ]
  },
  {
    chapter: 3,
    level: "advanced",
    title: "3.7 Event Sourcing, CQRS & DataFrames / Matrices / Arrays",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Event sourcing records every change as a permanent past-tense fact in one ordered log and derives fast read views from it (CQRS); DataFrames pivot flat tables into numeric matrices so ML and scientific tools can run linear algebra.</div>
      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>CQRS</strong> (Command Query Responsibility Segregation: separate write &amp; read models)</span>
        <span class="term-chip">&middot; <strong>Event Sourcing</strong> (store every immutable state-change event, not just latest row)</span>
        <span class="term-chip">&middot; <strong>GDPR / PII</strong> (EU privacy law / Personally Identifiable Information)</span>
        <span class="term-chip">&middot; <strong>FX</strong> (Foreign Exchange rate)</span>
      </div>

      <h4>Event Sourcing &amp; CQRS Flow</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 166" width="640" height="166" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Command validated into immutable ordered event log feeding multiple CQRS read projections">
          <defs>
            <marker id="c3esArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#003366"/>
            </marker>
          </defs>
          <rect x="12" y="34" width="96" height="58" rx="5" fill="#fef6df" stroke="#b45309" stroke-width="1.3"/>
          <text x="60" y="54" text-anchor="middle" font-size="8.6" font-weight="700" fill="#8f5600">Command</text>
          <text x="60" y="68" text-anchor="middle" font-size="7.2" fill="#334155">ReserveSeat</text>
          <text x="60" y="80" text-anchor="middle" font-size="6.9" fill="#a61b1b">(can reject)</text>

          <line class="anim-flow" x1="108" y1="63" x2="144" y2="63" stroke="#003366" stroke-width="1.5" marker-end="url(#c3esArr)"/>

          <rect x="148" y="24" width="212" height="78" rx="6" fill="#003366"/>
          <text x="254" y="42" text-anchor="middle" font-size="8.8" font-weight="700" fill="#fcba19">Immutable Event Log (Source of Truth)</text>
          <rect x="160" y="52" width="58" height="34" rx="3" fill="#dbeafe"/>
          <text x="189" y="67" text-anchor="middle" font-size="7" font-weight="700" fill="#003366">E1</text>
          <text x="189" y="79" text-anchor="middle" font-size="6.4" fill="#334155">Reserved</text>
          <rect x="225" y="52" width="58" height="34" rx="3" fill="#dbeafe"/>
          <text x="254" y="67" text-anchor="middle" font-size="7" font-weight="700" fill="#003366">E2</text>
          <text x="254" y="79" text-anchor="middle" font-size="6.4" fill="#334155">Paid</text>
          <rect x="290" y="52" width="58" height="34" rx="3" fill="#fef3c7"/>
          <text x="319" y="67" text-anchor="middle" font-size="7" font-weight="700" fill="#8f5600">E3</text>
          <text x="319" y="79" text-anchor="middle" font-size="6.4" fill="#334155">Refunded</text>

          <line class="anim-flow" x1="360" y1="45" x2="416" y2="28" stroke="#1c5b2a" stroke-width="1.4" marker-end="url(#c3esArr)"/>
          <line class="anim-flow" x1="360" y1="63" x2="416" y2="63" stroke="#1c5b2a" stroke-width="1.4" marker-end="url(#c3esArr)"/>
          <line class="anim-flow" x1="360" y1="81" x2="416" y2="98" stroke="#1c5b2a" stroke-width="1.4" marker-end="url(#c3esArr)"/>

          <rect x="420" y="12" width="206" height="30" rx="4" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="523" y="30" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1c5b2a">Projection 1: Live Seat Map (SQL)</text>

          <rect x="420" y="48" width="206" height="30" rx="4" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="523" y="66" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1c5b2a">Projection 2: Search Index</text>

          <rect x="420" y="84" width="206" height="30" rx="4" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="523" y="102" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1c5b2a">Projection 3: Revenue Analytics</text>

          <rect x="12" y="118" width="614" height="36" rx="5" fill="#fef2f2" stroke="#dc2626" stroke-width="1.1"/>
          <text x="319" y="133" text-anchor="middle" font-size="8.1" font-weight="700" fill="#991b1b">Replay Hazards: 1) Snapshot external data (FX rates) · 2) Suppress side effects (no duplicate emails!)</text>
          <text x="319" y="146" text-anchor="middle" font-size="7.7" fill="#7f1d1d">3) GDPR erasure in shared logs (crypto-shredding makes rebuilds harder) · 4) Views must read in identical order</text>
        </svg>
      </div>

      <ul>
        <li><strong>Command vs. Event:</strong> A <em>command</em> is a request validated before acceptance (can reject). An <em>event</em> is a past-tense immutable fact; consumers cannot reject it. Fix mistakes by appending a <strong>compensating event</strong> (like <code>Refunded</code>).</li>
        <li><strong>Key strengths:</strong> Captures business <em>intent</em>, enables reproducible view rebuilds (including polyglot or in-memory views rebuilt on restart), provides a built-in audit trail, and absorbs write bursts sequentially. Related to state machine replication.</li>
        <li><strong>GDPR nuance:</strong> If each user has their own isolated log, erasure deletes that log. Shared multi-user logs force workarounds like storing PII externally or <strong>crypto-shredding</strong> (per-user encryption keys), which complicates future state recomputation.</li>
        <li><strong>Systems built for it:</strong> EventStoreDB, MartenDB (on Postgres), Axon, or Apache Kafka paired with stream processors.</li>
      </ul>

      <h4>Event Log vs. Fact Table vs. Mutable OLTP Row</h4>
      <table class="guide-table">
        <tr><th>Model</th><th>Event Types</th><th>Order Guarantee</th><th>Updates Allowed?</th></tr>
        <tr><td><strong>Mutable OLTP Row</strong></td><td>One current state</td><td>Snapshot / tx order</td><td>In-place <code>UPDATE / DELETE</code></td></tr>
        <tr><td><strong>Fact Table (OLAP)</strong></td><td>Usually uniform metrics</td><td>Unordered / time buckets</td><td>Append-only, batch loaded</td></tr>
        <tr><td><strong>Event Sourcing Log</strong></td><td>Heterogeneous domain facts</td><td><strong>Strict identical order</strong></td><td>Append-only + compensating events</td></tr>
      </table>

      <h4>DataFrames, Sparse Matrices &amp; Array Databases</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 124" width="640" height="124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pivoting a relational ratings table into a sparse numeric matrix for ML">
          <defs>
            <marker id="c3matArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#003366"/>
            </marker>
          </defs>
          <rect x="14" y="14" width="228" height="96" rx="5" fill="#eef3f8" stroke="#003366" stroke-width="1.2"/>
          <text x="128" y="32" text-anchor="middle" font-size="8.8" font-weight="700" fill="#003366">Relational / Long Table</text>
          <text x="48" y="50" text-anchor="middle" font-size="7.6" font-weight="700" fill="#334155">user_id</text>
          <text x="126" y="50" text-anchor="middle" font-size="7.6" font-weight="700" fill="#334155">item_id</text>
          <text x="200" y="50" text-anchor="middle" font-size="7.6" font-weight="700" fill="#334155">rating</text>
          <line x1="28" y1="55" x2="228" y2="55" stroke="#cbd5e1" stroke-width="0.9"/>
          <text x="48" y="68" text-anchor="middle" font-size="7.8" fill="#475569">u1</text>
          <text x="126" y="68" text-anchor="middle" font-size="7.8" fill="#475569">m_101</text>
          <text x="200" y="68" text-anchor="middle" font-size="7.8" fill="#003366" font-weight="700">5</text>
          <text x="48" y="82" text-anchor="middle" font-size="7.8" fill="#475569">u1</text>
          <text x="126" y="82" text-anchor="middle" font-size="7.8" fill="#475569">m_204</text>
          <text x="200" y="82" text-anchor="middle" font-size="7.8" fill="#003366" font-weight="700">3</text>
          <text x="48" y="96" text-anchor="middle" font-size="7.8" fill="#475569">u2</text>
          <text x="126" y="96" text-anchor="middle" font-size="7.8" fill="#475569">m_204</text>
          <text x="200" y="96" text-anchor="middle" font-size="7.8" fill="#003366" font-weight="700">4</text>

          <line class="anim-flow" x1="242" y1="62" x2="296" y2="62" stroke="#003366" stroke-width="1.6" marker-end="url(#c3matArr)"/>
          <text x="269" y="52" text-anchor="middle" font-size="7.2" font-weight="700" fill="#003366">pivot /</text>
          <text x="269" y="76" text-anchor="middle" font-size="7.2" font-weight="700" fill="#003366">encode</text>

          <rect x="300" y="14" width="326" height="96" rx="5" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.2"/>
          <text x="463" y="32" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1c5b2a">Sparse Numeric Matrix (ML / Linear Algebra)</text>
          <text x="366" y="50" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1c5b2a">m_101</text>
          <text x="418" y="50" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1c5b2a">m_102</text>
          <text x="464" y="50" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1c5b2a">...</text>
          <text x="510" y="50" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1c5b2a">m_204</text>
          <text x="556" y="50" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1c5b2a">...</text>
          <text x="598" y="50" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1c5b2a">m_5000</text>
          <line x1="318" y1="55" x2="614" y2="55" stroke="#bbf7d0" stroke-width="1"/>
          <text x="328" y="69" font-size="7.8" font-weight="700" fill="#151412">u1</text>
          <text x="366" y="69" text-anchor="middle" font-size="7.8" fill="#1c5b2a" font-weight="700">5</text>
          <text x="418" y="69" text-anchor="middle" font-size="7.8" fill="#64748b">-</text>
          <text x="464" y="69" text-anchor="middle" font-size="7.8" fill="#64748b">...</text>
          <text x="510" y="69" text-anchor="middle" font-size="7.8" fill="#1c5b2a" font-weight="700">3</text>
          <text x="556" y="69" text-anchor="middle" font-size="7.8" fill="#64748b">...</text>
          <text x="598" y="69" text-anchor="middle" font-size="7.8" fill="#64748b">-</text>
          <text x="328" y="84" font-size="7.8" font-weight="700" fill="#151412">u2</text>
          <text x="366" y="84" text-anchor="middle" font-size="7.8" fill="#64748b">-</text>
          <text x="418" y="84" text-anchor="middle" font-size="7.8" fill="#64748b">-</text>
          <text x="464" y="84" text-anchor="middle" font-size="7.8" fill="#64748b">...</text>
          <text x="510" y="84" text-anchor="middle" font-size="7.8" fill="#1c5b2a" font-weight="700">4</text>
          <text x="556" y="84" text-anchor="middle" font-size="7.8" fill="#64748b">...</text>
          <text x="598" y="84" text-anchor="middle" font-size="7.8" fill="#64748b">-</text>
          <text x="463" y="101" text-anchor="middle" font-size="7.2" fill="#475569">Dates scaled to floats · Categories one-hot encoded (0/1)</text>
        </svg>
      </div>
      <ul>
        <li><strong>DataFrames (Pandas, R, Spark, Dask, ArcticDB):</strong> Manipulated step-by-step via imperative wrangling pipelines (<code>filter</code>, <code>groupby</code>, <code>merge</code>, DataFrame's name for SQL <code>JOIN</code>), usually on a private local copy.</li>
        <li><strong>Sparse matrices &amp; array DBs:</strong> Matrices hold numbers only (dates scaled to floats, categories <strong>one-hot encoded</strong> into 0/1 columns). NumPy sparse arrays and <strong>array databases</strong> like TileDB handle geospatial rasters, medical imaging, and astronomy grids far better than wide SQL tables.</li>
        <li><strong>Other specialized models:</strong> Genome sequence similarity search (e.g., GenBank matching long DNA strings), double-entry accounting ledgers (e.g., TigerBeetle), and full-text / vector search indexes.</li>
      </ul>

      <p><strong>How to verify replay determinism:</strong> Periodically replay your event log into a fresh staging projection and diff its final totals/rows against production. Any mismatch reveals a hidden live dependency or non-deterministic handler.</p>
    
      <div class="callout-watchout"><strong>Common Trap (Immutable Log vs. Deletion Law):</strong> Event logs never forget, which clashes directly with GDPR "right to be forgotten" requests. Never store raw PII inside permanent events without a deletion plan (for example, encrypting PII per user key and deleting the key: <em>crypto-shredding</em>).</div>
    `,
    tip: "Before committing to event sourcing, verify you have a concrete plan for three hard problems: deterministic external inputs (like exchange rates), GDPR erasure (crypto-shredding and rebuild cost), and preventing duplicate side effects during replay.",
    selfCheck: [
      { q: "How do you fix a bad past event in an event-sourced system?", a: "Never overwrite or delete the historical event; instead append a compensating event (such as OrderRefunded) so the audit trail stays intact and projections update deterministically." },
      { q: "Why should a foreign-currency purchase event include the exchange rate inside the event payload?", a: "Because replaying that event months later against today's live FX API would produce a different total and break deterministic view rebuilds." },
      { q: "How does GDPR deletion differ between a per-user event log and a shared multi-user log?", a: "A per-user log can simply be deleted whole; a shared log requires storing PII externally or crypto-shredding with per-user keys (which makes rebuilding derived state harder)." }
    ]
  },
  {
    chapter: 3,
    level: "intermediate",
    title: "3.8 Hands-On Lab: Normalized vs. JSONB vs. Recursive SQL (Postgres 18)",
    body: `
    <div class="plain-anchor"><strong>In plain English:</strong> Running all three data models side by side on our local Apple Silicon Mac mini (PostgreSQL 18.4, 50,000 assignments) showed JSONB crushing whole-document reads by 68x fewer buffers, while unindexed JSONB reverse lookups crawled 35x slower until a 99x-bigger GIN index closed the gap.</div>
      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>GIN</strong> (Generalized Inverted Index: fast index inside Postgres <code>JSONB</code> keys/values)</span>
        <span class="term-chip">&middot; <strong>MVCC</strong> (Multi-Version Concurrency Control: Postgres stores old row versions on <code>UPDATE</code>)</span>
        <span class="term-chip">&middot; <strong>CYCLE</strong> (Postgres clause that detects loops in recursive queries)</span>
      </div>

    <h4>Real Buffer &amp; Timing Scoreboard (Local Mac Mini, Postgres 18.4)</h4>
    <div class="svg-wrap">
      <svg viewBox="0 0 640 166" width="640" height="166" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Measured PostgreSQL 18.4 buffer hits and timings comparing normalized join table versus JSONB with and without GIN index">
        <!-- Left panel: Forward Read -->
        <rect x="12" y="12" width="302" height="106" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="163" y="30" text-anchor="middle" font-size="9.2" font-weight="700" fill="#003366">Forward Read (clinician 42 &rarr; 50 patients)</text>
        <text x="26" y="54" font-size="8" font-weight="700" fill="#334155">Normalized JOIN</text>
        <rect x="116" y="42" width="166" height="18" rx="3" fill="#fef6df" stroke="#b45309"/>
        <text x="199" y="54" text-anchor="middle" font-size="7.6" font-weight="700" fill="#8f5600">205 buffers · 0.076 ms</text>
        <text x="26" y="84" font-size="8" font-weight="700" fill="#1c5b2a">JSONB 1-row read</text>
        <rect x="116" y="72" width="22" height="18" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
        <text x="145" y="84" font-size="7.8" font-weight="700" fill="#1c5b2a">3 buffers · 0.009 ms (8.4x faster)</text>
        <text x="163" y="108" text-anchor="middle" font-size="7.3" fill="#475569">Locality wins: 68x fewer buffer hits</text>

        <!-- Right panel: Reverse Read -->
        <rect x="326" y="12" width="302" height="106" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="477" y="30" text-anchor="middle" font-size="9.2" font-weight="700" fill="#003366">Reverse Read (patient 500 &rarr; clinicians)</text>
        <text x="340" y="52" font-size="7.8" font-weight="700" fill="#a61b1b">JSONB (no GIN)</text>
        <rect x="424" y="40" width="190" height="16" rx="3" fill="#fef2f2" stroke="#dc2626"/>
        <text x="519" y="51" text-anchor="middle" font-size="7.4" font-weight="700" fill="#991b1b">125 buffers · 2.420 ms (Seq Scan)</text>
        <text x="340" y="74" font-size="7.8" font-weight="700" fill="#003366">Normalized FK</text>
        <rect x="424" y="62" width="36" height="16" rx="3" fill="#eef3f8" stroke="#003366"/>
        <text x="466" y="73" font-size="7.4" font-weight="700" fill="#003366">11 buffers · 0.070 ms</text>
        <text x="340" y="96" font-size="7.8" font-weight="700" fill="#1c5b2a">JSONB + GIN</text>
        <rect x="424" y="84" width="22" height="16" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
        <text x="452" y="95" font-size="7.4" font-weight="700" fill="#1c5b2a">5 buffers · 0.035 ms (69x vs no GIN)</text>

        <!-- Bottom bar: GIN cost & Migration -->
        <rect x="12" y="126" width="616" height="30" rx="5" fill="#fef6df" stroke="#b45309" stroke-width="1.1"/>
        <text x="320" y="145" text-anchor="middle" font-size="8.1" font-weight="700" fill="#8f5600">Trade-offs: GIN index grew 40 kB &rarr; 3,968 kB (99x!) · 200K-row UPDATE: 217.1 ms (25 MB) vs ADD COLUMN NULL: 0.239 ms (908x faster)</text>
      </svg>
    </div>

    <h4>Summary of All 4 Lab Experiments</h4>
    <table class="guide-table">
      <tr><th>Experiment</th><th>Normalized / Safe</th><th>JSONB / Risky</th><th>Takeaway</th></tr>
      <tr><td><strong>1A. Forward read</strong> (1 clinician &rarr; 50 patients)</td><td><code>0.076 ms</code> · <code>205</code> buffers</td><td><code>0.009 ms</code> · <code>3</code> buffers</td><td>Contiguous JSONB wins whole-doc reads</td></tr>
      <tr><td><strong>1B. Reverse read</strong> (patient 500 &rarr; clinicians)</td><td><code>0.070 ms</code> · <code>11</code> buffers</td><td>No GIN: <code>2.420 ms</code> (<code>125</code> buf)<br/>With GIN: <code>0.035 ms</code> (<code>5</code> buf)</td><td>GIN fixes reverse scans, but index jumped <code>40 kB &rarr; 3,968 kB</code></td></tr>
      <tr><td><strong>2. Rename 1 patient</strong> (write cost)</td><td><code>0.155 ms</code> (1 row always)</td><td><code>0.217 ms</code> (1 doc repacked)</td><td>Denormalized updates unpack/rewrite full JSONB arrays</td></tr>
      <tr><td><strong>3. Recursive hierarchy + cycle</strong></td><td>Downward BC: <code>0.046 ms</code></td><td>Deliberate cycle halted by <code>CYCLE</code> clause in <code>0.249 ms</code></td><td>Always guard <code>UNION ALL</code> CTEs with <code>CYCLE</code></td></tr>
      <tr><td><strong>4. 200K-row migration</strong></td><td><code>ADD COLUMN DEFAULT NULL</code>: <code>0.239 ms</code></td><td>Full <code>UPDATE</code>: <code>217.1 ms</code> · <code>25 MB</code> heap</td><td>Metadata-only column was <strong>908x faster</strong></td></tr>
    </table>

    <h4>Two Subtle Postgres Details We Caught Live</h4>
    <ul>
      <li><strong>Smart optimizer choice:</strong> On the normalized reverse lookup, Postgres chose an 8-page <code>Seq Scan</code> on the tiny 1,000-row <code>ch03_clinicians</code> table instead of an index scan, while the <code>ch03_assignments</code> index lookup itself took only <code>0.003 ms</code> (<code>3</code> buffers).</li>
      <li><strong>Async stats lag:</strong> Immediately after the 200K-row <code>UPDATE</code>, <code>pg_stat_user_tables.n_dead_tup</code> still reported <code>0</code> even though the table physically grew to <code>25 MB</code> due to MVCC tuple duplication. Always inspect physical size with <code>pg_relation_size</code> alongside stats counters.</li>
    </ul>

    <p><strong>How to reproduce these numbers:</strong> Run <code>EXPLAIN (ANALYZE, BUFFERS) SELECT ...;</code> to inspect exact shared-buffer hits, and compare physical table/index growth with <code>SELECT pg_size_pretty(pg_relation_size('ch03_clinicians_doc'));</code> and <code>SELECT pg_size_pretty(pg_indexes_size('ch03_clinicians_doc'));</code>.</p>
  
      <div class="callout-watchout"><strong>Common Trap (Giant JSONB Updates):</strong> Updating even one tiny field inside a large <code>JSONB</code> blob forces Postgres (via MVCC) to rewrite the <em>entire</em> document as a brand-new row version, causing heavy table bloat and extra <code>GIN</code> index churn.</div>
    `,
    tip: "No single model won every row of the scoreboard: JSONB dominated whole-doc reads, normalized tables dominated clean O(1) renames and compact indexing, and Postgres handled both plus CYCLE-guarded hierarchies inside one database.",
    selfCheck: [
      { q: "Why did JSONB forward reads touch only 3 buffers versus 205 buffers for the normalized JOIN?", a: "All 50 embedded patient summaries lived inside one clinician document row (1 index lookup), whereas the normalized JOIN performed 50 separate PK lookups into ch03_patients." },
      { q: "What hidden cost did adding GIN (jsonb_path_ops) introduce even though it sped reverse reads up 69x?", a: "The index size on ch03_clinicians_doc jumped 99x (from 40 kB to 3,968 kB), increasing storage, build time (82 ms on just 1,000 docs), and write maintenance overhead." },
      { q: "Why should you not trust n_dead_tup = 0 right after a large UPDATE?", a: "Postgres stats counters update asynchronously; checking pg_relation_size revealed the table had already swelled to 25 MB from MVCC row rewrites." }
    ]
  }
];
