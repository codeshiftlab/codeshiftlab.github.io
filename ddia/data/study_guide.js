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
          <text x="546" y="92" font-size="7.7" font-weight="700" fill="#1c5b2a">1 ms &#8594; feels 511 ms!</text>

          <!-- Row 3: Read 2 -->
          <text x="16" y="123" font-size="8.8" font-weight="700" fill="#334155">Req C (Read)</text>
          <rect x="132" y="108" width="406" height="22" rx="4" fill="#fef6df" stroke="#b45309" stroke-dasharray="4 3"/>
          <text x="335" y="123" text-anchor="middle" font-size="8.1" font-weight="700" fill="#8f5600">Queueing delay: 511 ms</text>
          <rect x="540" y="108" width="24" height="22" rx="3" fill="#2e8540"/>
          <text x="572" y="123" font-size="7.7" font-weight="700" fill="#1c5b2a">1 ms &#8594; 512 ms!</text>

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
          <text x="292" y="144" text-anchor="middle" font-size="7.6" fill="#475569">Negative &larr; | &#8594; Positive</text>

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
          <text x="504" y="133" text-anchor="middle" font-size="8.3" font-weight="700" fill="#1c5b2a">1 network trip &#8594; ~1.5 ms total</text>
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
        <text x="163" y="30" text-anchor="middle" font-size="9.2" font-weight="700" fill="#003366">Forward Read (clinician 42 &#8594; 50 patients)</text>
        <text x="26" y="54" font-size="8" font-weight="700" fill="#334155">Normalized JOIN</text>
        <rect x="116" y="42" width="166" height="18" rx="3" fill="#fef6df" stroke="#b45309"/>
        <text x="199" y="54" text-anchor="middle" font-size="7.6" font-weight="700" fill="#8f5600">205 buffers · 0.076 ms</text>
        <text x="26" y="84" font-size="8" font-weight="700" fill="#1c5b2a">JSONB 1-row read</text>
        <rect x="116" y="72" width="22" height="18" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
        <text x="145" y="84" font-size="7.8" font-weight="700" fill="#1c5b2a">3 buffers · 0.009 ms (8.4x faster)</text>
        <text x="163" y="108" text-anchor="middle" font-size="7.3" fill="#475569">Locality wins: 68x fewer buffer hits</text>

        <!-- Right panel: Reverse Read -->
        <rect x="326" y="12" width="302" height="106" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="477" y="30" text-anchor="middle" font-size="9.2" font-weight="700" fill="#003366">Reverse Read (patient 500 &#8594; clinicians)</text>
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
        <text x="320" y="145" text-anchor="middle" font-size="8.1" font-weight="700" fill="#8f5600">Trade-offs: GIN index grew 40 kB &#8594; 3,968 kB (99x!) · 200K-row UPDATE: 217.1 ms (25 MB) vs ADD COLUMN NULL: 0.239 ms (908x faster)</text>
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
  },
  {
    chapter: 4,
    level: "beginner",
    title: "4.1 Append-Only Logs, Hash Indexes & SSTables",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Appending a line to a file is the fastest disk write possible, so databases start with an append-only log and add sorted index structures like SSTables to turn slow full-file scans into fast jumps.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Log</strong> (append-only binary/text sequence of records on disk, not just app error logs)</span>
        <span class="term-chip">&middot; <strong>O(n)</strong> (work doubles when record count doubles)</span>
        <span class="term-chip">&middot; <strong>SSTable</strong> (Sorted Strings Table: immutable file sorted by key)</span>
        <span class="term-chip">&middot; <strong>Sparse Index</strong> (in-memory map storing only 1 key per compressed block)</span>
      </div>

      <h4>From Naive Append-Only Log to Sorted SSTable</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 162" width="640" height="162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparing naive append-only log scan, in-memory hash map offsets, and SSTable sparse index">
          <defs>
            <marker id="c4aArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#003366"/>
            </marker>
          </defs>
          <!-- Panel 1 -->
          <rect x="10" y="12" width="194" height="138" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
          <text x="107" y="30" text-anchor="middle" font-size="8.8" font-weight="700" fill="#a61b1b">1. Plain Log File</text>
          <rect x="24" y="42" width="166" height="18" rx="3" fill="#fff" stroke="#dc2626"/>
          <text x="32" y="54" font-size="7.2" fill="#334155">12: London</text>
          <rect x="24" y="64" width="166" height="18" rx="3" fill="#fff" stroke="#dc2626"/>
          <text x="32" y="76" font-size="7.2" fill="#334155">42: Golden Gate</text>
          <rect x="24" y="86" width="166" height="18" rx="3" fill="#fee2e2" stroke="#dc2626"/>
          <text x="32" y="98" font-size="7.2" font-weight="700" fill="#991b1b">42: Exploratorium (latest)</text>
          <text x="107" y="123" text-anchor="middle" font-size="7.6" font-weight="700" fill="#a61b1b">Write: fast append</text>
          <text x="107" y="137" text-anchor="middle" font-size="7.4" fill="#7f1d1d">Read: O(n) full disk scan</text>

          <!-- Panel 2 -->
          <rect x="222" y="12" width="194" height="138" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.2"/>
          <text x="319" y="30" text-anchor="middle" font-size="8.8" font-weight="700" fill="#8f5600">2. In-Memory Hash Map</text>
          <rect x="236" y="42" width="76" height="62" rx="3" fill="#fff" stroke="#b45309"/>
          <text x="274" y="56" text-anchor="middle" font-size="7.2" font-weight="700" fill="#8f5600">RAM offsets</text>
          <text x="244" y="72" font-size="7.2" fill="#334155">12 &#8594; 0</text>
          <text x="244" y="88" font-size="7.2" fill="#334155">42 &#8594; 128</text>
          <line class="anim-flow" x1="312" y1="84" x2="340" y2="84" stroke="#b45309" stroke-width="1.4" marker-end="url(#c4aArr)"/>
          <rect x="342" y="42" width="60" height="62" rx="3" fill="#fff" stroke="#b45309"/>
          <text x="372" y="60" text-anchor="middle" font-size="6.8" fill="#475569">disk file</text>
          <text x="372" y="86" text-anchor="middle" font-size="6.8" font-weight="700" fill="#8f5600">@128</text>
          <text x="319" y="123" text-anchor="middle" font-size="7.6" font-weight="700" fill="#8f5600">Point read: 1 seek</text>
          <text x="319" y="137" text-anchor="middle" font-size="7.4" fill="#78350f">Keys must fit in RAM; no ranges</text>

          <!-- Panel 3 -->
          <rect x="434" y="12" width="196" height="138" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.2"/>
          <text x="532" y="30" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1c5b2a">3. Sorted SSTable + Sparse</text>
          <rect x="448" y="42" width="76" height="62" rx="3" fill="#fff" stroke="#1c5b2a"/>
          <text x="486" y="56" text-anchor="middle" font-size="7" font-weight="700" fill="#1c5b2a">Sparse Idx</text>
          <text x="454" y="72" font-size="6.8" fill="#334155">handbag &#8594; 0</text>
          <text x="454" y="88" font-size="6.8" fill="#334155">handsome &#8594; 4K</text>
          <line class="anim-flow" x1="524" y1="70" x2="544" y2="70" stroke="#1c5b2a" stroke-width="1.4" marker-end="url(#c4aArr)"/>
          <rect x="546" y="42" width="70" height="62" rx="3" fill="#dcfce7" stroke="#1c5b2a"/>
          <text x="581" y="58" text-anchor="middle" font-size="6.6" font-weight="700" fill="#1c5b2a">Compressed</text>
          <text x="581" y="72" text-anchor="middle" font-size="6.6" fill="#1c5b2a">4 KiB block</text>
          <text x="581" y="86" text-anchor="middle" font-size="6.5" fill="#1c5b2a">scan inside</text>
          <text x="532" y="123" text-anchor="middle" font-size="7.6" font-weight="700" fill="#1c5b2a">Small index + range scans</text>
          <text x="532" y="137" text-anchor="middle" font-size="7.4" fill="#1c5b2a">Blocks compress well on disk</text>
        </svg>
      </div>

      <ul>
        <li><strong>Core storage trade-off:</strong> An index is a derived structure that speeds up <em>disk reads</em>, but every index adds extra disk space and slows down <em>database writes</em>. That is why databases do not index every column automatically.</li>
        <li><strong>Why raw hash indexes fall short:</strong> Hash offset maps cannot reclaim overwritten log space on their own, lose RAM state on crash (slow full-log rebuild), force all keys to fit in RAM, and cannot answer range queries like <code>10000..19999</code> efficiently.</li>
        <li><strong>Why SSTables win:</strong> Sorting keys once per immutable file lets a tiny <strong>sparse index</strong> (e.g., 1 key per few-KiB compressed block) locate keys with minimal RAM and scan ranges sequentially.</li>
      </ul>

      <table class="guide-table">
        <tr><th>Structure</th><th>Disk Write</th><th>Point Read</th><th>Range Query</th><th>RAM Requirement</th></tr>
        <tr><td><strong>Append-only log</strong></td><td>Fastest sequential</td><td><code>O(n)</code> full scan</td><td><code>O(n)</code> full scan</td><td>Minimal</td></tr>
        <tr><td><strong>Log + Hash map</strong></td><td>Fast append</td><td><code>O(1)</code> disk seek</td><td>Poor (check every key)</td><td>All keys must fit in RAM</td></tr>
        <tr><td><strong>SSTable + Sparse</strong></td><td>Sorted immutable write</td><td>Jump block + tiny scan</td><td>Fast sequential scan</td><td>1 key per block only</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Over-Indexing Write-Heavy Tables):</strong> Adding indexes "just in case" turns every single <code>INSERT</code> into multiple extra disk/page writes. On our Mac mini Postgres lab (Section 4.8), adding 4 random-order B-tree indexes slowed 200K inserts by <strong>4.6x</strong>.</div>

      <h4>How to Verify It</h4>
      <pre><code># Compare an O(n) unindexed scan vs an indexed lookup inside psql:
EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM ch04_write_0idx WHERE patient_id = 42;</code></pre>
    `,
    tip: "Every index is a deliberate trade: faster reads today in exchange for slower writes and extra storage on every future insert.",
    selfCheck: [
      { q: "Why can't an in-memory hash index efficiently answer WHERE id BETWEEN 10000 AND 19999?", a: "Hash maps scatter neighboring keys across unrelated buckets, so you must look up every single key in the range individually instead of scanning sequentially." },
      { q: "How does a sparse index avoid keeping every single key in RAM?", a: "Because SSTable keys are sorted, storing just the first key of each few-KiB block lets you seek straight to the right block and scan a tiny slice." },
      { q: "Why is a database index considered derived data?", a: "Adding or dropping an index never changes the logical contents of the database; it only changes read and write performance and can always be rebuilt from primary data." }
    ]
  },
  {
    chapter: 4,
    level: "intermediate",
    title: "4.2 LSM-Trees, Tombstones, Bloom Filters & Compaction",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> LSM-trees keep writes blazing fast by buffering them in a sorted RAM tree (memtable), flushing immutable sorted files (SSTables) to disk, and merging old files quietly in the background while Bloom filters skip files that definitely do not contain your key.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>LSM-tree</strong> (Log-Structured Merge-tree: RocksDB, Cassandra, ScyllaDB, HBase)</span>
        <span class="term-chip">&middot; <strong>Memtable</strong> (in-memory sorted tree/skip-list buffering fresh writes)</span>
        <span class="term-chip">&middot; <strong>WAL</strong> (Write-Ahead Log: append-only disk crash-safety log)</span>
        <span class="term-chip">&middot; <strong>Tombstone</strong> (special delete marker written to log)</span>
        <span class="term-chip">&middot; <strong>Bloom filter</strong> (compact bit array for fast probabilistic "definitely absent" checks)</span>
      </div>

      <h4>LSM-Tree Write, Read &amp; Background Compaction Path</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 166" width="640" height="166" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="LSM-tree write path through WAL and memtable into immutable SSTable segments and background compaction">
          <defs>
            <marker id="c4lsmArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#003366"/>
            </marker>
          </defs>
          <!-- Write -->
          <rect x="12" y="42" width="76" height="44" rx="5" fill="#fef3c7" stroke="#b45309" stroke-width="1.3"/>
          <text x="50" y="61" text-anchor="middle" font-size="8.4" font-weight="700" fill="#8f5600">W Write</text>
          <text x="50" y="74" text-anchor="middle" font-size="7" fill="#475569">put / delete</text>

          <line class="anim-flow" x1="88" y1="54" x2="124" y2="34" stroke="#b45309" stroke-width="1.4" marker-end="url(#c4lsmArr)"/>
          <line class="anim-flow" x1="88" y1="74" x2="124" y2="96" stroke="#1c5b2a" stroke-width="1.4" marker-end="url(#c4lsmArr)"/>

          <!-- WAL -->
          <rect x="128" y="14" width="132" height="36" rx="5" fill="#fef6df" stroke="#b45309"/>
          <text x="194" y="30" text-anchor="middle" font-size="8.1" font-weight="700" fill="#8f5600">1a. Disk WAL (append)</text>
          <text x="194" y="42" text-anchor="middle" font-size="6.8" fill="#475569">unsorted · checksummed</text>

          <!-- Memtable -->
          <rect x="128" y="76" width="132" height="46" rx="5" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.3"/>
          <text x="194" y="95" text-anchor="middle" font-size="8.1" font-weight="700" fill="#1c5b2a">1b. RAM Memtable</text>
          <text x="194" y="109" text-anchor="middle" font-size="6.9" fill="#334155">red-black / skip list / trie</text>

          <line class="anim-flow" x1="260" y1="99" x2="306" y2="99" stroke="#1c5b2a" stroke-width="1.5" marker-end="url(#c4lsmArr)"/>
          <text x="283" y="90" text-anchor="middle" font-size="6.8" font-weight="700" fill="#1c5b2a">flush</text>

          <!-- SSTables -->
          <rect x="310" y="16" width="166" height="106" rx="6" fill="#eef3f8" stroke="#003366" stroke-width="1.2"/>
          <text x="393" y="32" text-anchor="middle" font-size="8.3" font-weight="700" fill="#003366">Immutable SSTables (disk/S3)</text>
          <rect x="322" y="40" width="142" height="20" rx="3" fill="#dbeafe" stroke="#003366"/>
          <text x="393" y="53" text-anchor="middle" font-size="7.1" font-weight="700" fill="#003366">Seg 3 (newest) · Bloom + Sparse</text>
          <rect x="322" y="65" width="142" height="20" rx="3" fill="#fff" stroke="#475569"/>
          <text x="393" y="78" text-anchor="middle" font-size="7.1" fill="#334155">Seg 2 (older) · tombstone</text>
          <rect x="322" y="90" width="142" height="20" rx="3" fill="#fff" stroke="#475569"/>
          <text x="393" y="103" text-anchor="middle" font-size="7.1" fill="#334155">Seg 1 (oldest) · deleted later</text>

          <line class="anim-flow" x1="476" y1="70" x2="514" y2="70" stroke="#003366" stroke-width="1.5" marker-end="url(#c4lsmArr)"/>

          <!-- Compaction -->
          <rect x="518" y="38" width="110" height="62" rx="6" fill="#003366"/>
          <text x="573" y="60" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fcba19">Compaction</text>
          <text x="573" y="74" text-anchor="middle" font-size="6.9" fill="#fff">mergesort pass</text>
          <text x="573" y="87" text-anchor="middle" font-size="6.8" fill="#cbd5e1">keeps newest key</text>

          <rect x="12" y="132" width="616" height="24" rx="4" fill="#dbeafe" stroke="#003366" stroke-width="1"/>
          <text x="320" y="148" text-anchor="middle" font-size="7.8" font-weight="700" fill="#003366">R Read order: RAM Memtable &#8594; Seg 3 &#8594; Seg 2 &#8594; Seg 1 (Bloom filter skips segments where bit = 0!)</text>
        </svg>
      </div>

      <h4>Bloom Filter Check (10 bits/key ≈ 1% False Positives)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 94" width="640" height="94" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bloom filter 10-bit array showing definitely absent versus possibly present check">
          <text x="16" y="20" font-size="8.2" font-weight="700" fill="#003366">Bit array (after inserting "handbag" &#8594; bits 2, 4, 9):</text>
          <rect x="16" y="28" width="28" height="22" rx="3" fill="#fff" stroke="#cbd5e1"/><text x="30" y="42" text-anchor="middle" font-size="8" fill="#64748b">0</text>
          <rect x="46" y="28" width="28" height="22" rx="3" fill="#fff" stroke="#cbd5e1"/><text x="60" y="42" text-anchor="middle" font-size="8" fill="#64748b">0</text>
          <rect x="76" y="28" width="28" height="22" rx="3" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.4"/><text x="90" y="42" text-anchor="middle" font-size="8" font-weight="700" fill="#1c5b2a">1</text>
          <rect x="106" y="28" width="28" height="22" rx="3" fill="#fff" stroke="#cbd5e1"/><text x="120" y="42" text-anchor="middle" font-size="8" fill="#64748b">0</text>
          <rect x="136" y="28" width="28" height="22" rx="3" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.4"/><text x="150" y="42" text-anchor="middle" font-size="8" font-weight="700" fill="#1c5b2a">1</text>
          <rect x="166" y="28" width="28" height="22" rx="3" fill="#fff" stroke="#cbd5e1"/><text x="180" y="42" text-anchor="middle" font-size="8" fill="#64748b">0</text>
          <rect x="196" y="28" width="28" height="22" rx="3" fill="#fff" stroke="#cbd5e1"/><text x="210" y="42" text-anchor="middle" font-size="8" fill="#64748b">0</text>
          <rect x="226" y="28" width="28" height="22" rx="3" fill="#fff" stroke="#cbd5e1"/><text x="240" y="42" text-anchor="middle" font-size="8" fill="#64748b">0</text>
          <rect x="256" y="28" width="28" height="22" rx="3" fill="#fff" stroke="#cbd5e1"/><text x="270" y="42" text-anchor="middle" font-size="8" fill="#64748b">0</text>
          <rect x="286" y="28" width="28" height="22" rx="3" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.4"/><text x="300" y="42" text-anchor="middle" font-size="8" font-weight="700" fill="#1c5b2a">1</text>
          <text x="30" y="61" text-anchor="middle" font-size="6.4" fill="#64748b">0</text><text x="60" y="61" text-anchor="middle" font-size="6.4" fill="#64748b">1</text><text x="90" y="61" text-anchor="middle" font-size="6.4" font-weight="700" fill="#1c5b2a">2</text><text x="120" y="61" text-anchor="middle" font-size="6.4" fill="#64748b">3</text><text x="150" y="61" text-anchor="middle" font-size="6.4" font-weight="700" fill="#1c5b2a">4</text><text x="180" y="61" text-anchor="middle" font-size="6.4" fill="#64748b">5</text><text x="210" y="61" text-anchor="middle" font-size="6.4" fill="#64748b">6</text><text x="240" y="61" text-anchor="middle" font-size="6.4" fill="#64748b">7</text><text x="270" y="61" text-anchor="middle" font-size="6.4" fill="#64748b">8</text><text x="300" y="61" text-anchor="middle" font-size="6.4" font-weight="700" fill="#1c5b2a">9</text>

          <rect x="334" y="14" width="294" height="32" rx="4" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="346" y="29" font-size="7.6" font-weight="700" fill="#1c5b2a">Query "handheld" &#8594; bits (6, 2) = (0, 1)</text>
          <text x="346" y="40" font-size="7" fill="#334155">Has a 0 bit &#8594; DEFINITELY NOT in SSTable (skip disk!)</text>

          <rect x="334" y="52" width="294" height="32" rx="4" fill="#fef6df" stroke="#b45309"/>
          <text x="346" y="67" font-size="7.6" font-weight="700" fill="#8f5600">All bits = 1 &#8594; PROBABLY present</text>
          <text x="346" y="78" font-size="7" fill="#475569">+5 bits/key cuts false positives by 10x</text>
        </svg>
      </div>

      <ul>
        <li><strong>Tombstones &amp; deletes:</strong> You cannot erase inside immutable files. Deleting writes a <strong>tombstone</strong> marker; compaction discards older values once merged past them.</li>
        <li><strong>Object-storage LSM &amp; embedded engines:</strong> Immutable SSTables fit cloud object storage naturally (SlateDB, Delta Lake). Embedded libraries (no network server) like RocksDB, SQLite, LMDB, DuckDB, and KuzuDB run directly inside your app process (great for mobile apps or single-tenant shards).</li>
      </ul>

      <table class="guide-table">
        <tr><th>Compaction Strategy</th><th>How Segments Merge</th><th>Best For</th><th>Trade-Off</th></tr>
        <tr><td><strong>Size-tiered</strong></td><td>Merges several smaller SSTables into one larger one</td><td>Write-heavy bursts</td><td>Needs lots of temp disk space; slower reads</td></tr>
        <tr><td><strong>Leveled</strong></td><td>Fixed-size key-range SSTables grouped in L0, L1, L2...</td><td>Read-heavy or hot-key updates</td><td>Lower space overhead; more background rewrites</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (GDPR Deletes &amp; Bloom Filters):</strong> Deleted rows can linger in older SSTables until tombstones compact all the way down. Also, Bloom filters speed up <em>missing point lookups</em>, never <em>range queries</em> (you cannot hash every key in an interval).</div>

      <h4>How to Verify It</h4>
      <pre><code># In RocksDB / Cassandra ops metrics, watch:
# 1) bloom filter useful vs false-positive counters
# 2) L0 file count (rising L0 = compaction falling behind, latency stalls coming!)</code></pre>
    `,
    tip: "Choose size-tiered compaction when writes dominate and disk headroom is generous; choose leveled compaction when predictable reads and tighter disk space matter.",
    selfCheck: [
      { q: "Why does an LSM-tree still write an unsorted WAL to disk if writes go into a RAM memtable?", a: "To survive crashes without losing buffered memtable data; once the memtable flushes to an SSTable on disk, that WAL slice can be discarded." },
      { q: "Can a Bloom filter ever produce a false negative (claiming a key is absent when it actually exists)?", a: "No. If any hashed bit is 0, the key was definitely never inserted into that SSTable. Only false positives (all bits 1 by coincidence) can occur." },
      { q: "Why do embedded databases like SQLite or DuckDB differ from client/server databases like Postgres?", a: "They run as in-process libraries reading local files directly via function calls with no network API, trading multi-writer server features for zero network overhead." }
    ]
  },
  {
    chapter: 4,
    level: "intermediate",
    title: "4.3 B-Trees, Page Splits, WAL & Copy-on-Write Variants",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> B-trees divide disk space into fixed-size pages (8 KiB in Postgres, 16 KiB in MySQL) that are updated in place, keeping a balanced 3-to-4-level tree where almost any lookup finishes in just a handful of page reads.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>B-tree / B+ tree</strong> (balanced page-based ordered index tree)</span>
        <span class="term-chip">&middot; <strong>Branching factor</strong> (number of child page pointers inside one page, often ~500)</span>
        <span class="term-chip">&middot; <strong>Torn page</strong> (half-written page corrupted by power loss mid-write)</span>
        <span class="term-chip">&middot; <strong>fsync</strong> (OS syscall forcing buffered writes safely onto physical disk)</span>
        <span class="term-chip">&middot; <strong>CoW</strong> (Copy-on-Write: write modified pages to new locations instead of overwriting)</span>
      </div>

      <h4>B-Tree Lookup &amp; Page Split</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 162" width="640" height="162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="B-tree root to leaf lookup for key 251 and page split on overflow">
          <defs>
            <marker id="c4btArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#003366"/>
            </marker>
          </defs>
          <!-- Root -->
          <rect x="200" y="10" width="240" height="28" rx="4" fill="#003366"/>
          <text x="320" y="28" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fcba19">Root Page: [ 100 | 200 | 300 | 400 ]</text>

          <line class="anim-flow" x1="286" y1="38" x2="210" y2="62" stroke="#003366" stroke-width="1.5" marker-end="url(#c4btArr)"/>
          <line x1="360" y1="38" x2="452" y2="62" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>

          <!-- Internal -->
          <rect x="92" y="62" width="236" height="28" rx="4" fill="#eef3f8" stroke="#003366" stroke-width="1.3"/>
          <text x="210" y="80" text-anchor="middle" font-size="8" font-weight="700" fill="#003366">Internal (200-300): [ 220 | 250 | 270 ]</text>

          <rect x="358" y="62" width="268" height="28" rx="4" fill="#fef6df" stroke="#b45309" stroke-width="1.2"/>
          <text x="492" y="80" text-anchor="middle" font-size="7.8" font-weight="700" fill="#8f5600">Split Case (333-345 full, insert 334)</text>

          <line class="anim-flow" x1="210" y1="90" x2="176" y2="112" stroke="#1c5b2a" stroke-width="1.5" marker-end="url(#c4btArr)"/>

          <!-- Leaf -->
          <rect x="44" y="114" width="264" height="32" rx="4" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.4"/>
          <text x="176" y="129" text-anchor="middle" font-size="8" font-weight="700" fill="#1c5b2a">Leaf (250-270): [ 250 | <tspan fill="#003366">251 &larr; FOUND!</tspan> | 264 ]</text>
          <text x="176" y="141" text-anchor="middle" font-size="6.8" fill="#475569">4 levels &times; 500 branching factor &asymp; 250 TB addressable</text>

          <!-- Split result -->
          <rect x="358" y="114" width="128" height="32" rx="4" fill="#fef2f2" stroke="#dc2626"/>
          <text x="422" y="133" text-anchor="middle" font-size="7.5" font-weight="700" fill="#a61b1b">333-337 (incl. 334)</text>
          <rect x="498" y="114" width="128" height="32" rx="4" fill="#fef2f2" stroke="#dc2626"/>
          <text x="562" y="133" text-anchor="middle" font-size="7.5" font-weight="700" fill="#a61b1b">337-345 (half full)</text>
          <line x1="452" y1="90" x2="422" y2="114" stroke="#b45309" stroke-width="1.2"/>
          <line x1="532" y1="90" x2="562" y2="114" stroke="#b45309" stroke-width="1.2"/>
        </svg>
      </div>

      <ul>
        <li><strong>Depth stays tiny:</strong> B-trees stay balanced at <code>O(log n)</code> depth. Even huge multi-terabyte tables usually need only 3 or 4 page reads per lookup.</li>
        <li><strong>Crash safety via WAL:</strong> Page splits overwrite multiple pages in place. To prevent orphan or <strong>torn pages</strong> after a power cut, every change hits an append-only <strong>WAL</strong> and flushes with <code>fsync</code> before modifying tree pages (similar to filesystem journaling).</li>
        <li><strong>Useful B-tree variants:</strong> <strong>Copy-on-write</strong> (LMDB writes new pages elsewhere instead of overwriting in place, great for snapshot isolation), abbreviated interior boundary keys (higher branching factor), sibling leaf pointers (fast ordered scans without climbing back up), and sequential leaf layout.</li>
      </ul>

      <table class="guide-table">
        <tr><th>Database</th><th>Default Page Size</th><th>Crash Recovery Mechanism</th></tr>
        <tr><td>Classic / textbooks</td><td><code>4 KiB</code></td><td>WAL (or journaling)</td></tr>
        <tr><td><strong>PostgreSQL</strong></td><td><code>8 KiB</code></td><td>WAL + full-page writes after checkpoint</td></tr>
        <tr><td><strong>MySQL InnoDB</strong></td><td><code>16 KiB</code></td><td>Redo log + doublewrite buffer</td></tr>
        <tr><td><strong>LMDB</strong></td><td>OS page</td><td>Copy-on-write (no WAL needed)</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Forgetting WAL Durability):</strong> Buffering B-tree pages in RAM without flushing the WAL via <code>fsync</code> means a sudden power loss can silently lose acknowledged commits or corrupt a multi-page split.</div>

      <h4>How to Verify It</h4>
      <pre><code>-- Inspect PostgreSQL's configured page size &amp; WAL mode:
SHOW block_size;      -- 8192 (8 KiB)
SHOW wal_level;</code></pre>
    `,
    tip: "With a branching factor of ~500, a 4-level B-tree can index ~250 TB of data; most index lookups cost just 3 to 4 page reads (and the top levels stay hot in RAM).",
    selfCheck: [
      { q: "Why can a page split corrupt a B-tree if the server crashes halfway through?", a: "Updating the parent pointer and writing two new half-full child pages requires multiple disk writes; crashing mid-way can leave an orphan page or a half-written torn page." },
      { q: "How does LMDB avoid needing a WAL for crash recovery?", a: "It uses copy-on-write: modified pages and their ancestors are written to new disk locations, leaving the previous valid tree completely intact until the new root pointer switches atomically." },
      { q: "How does abbreviating keys in interior B-tree pages improve read speed?", a: "More boundary keys fit inside one fixed-size page, raising the branching factor and keeping the overall tree shallower." }
    ]
  },
  {
    chapter: 4,
    level: "advanced",
    title: "4.4 B-Trees vs. LSM-Trees: SSD GC, Write Amplification & Bloat",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> LSM-trees usually win write-heavy workloads via big sequential flushes, while B-trees usually win predictable reads and range scans, and on modern SSDs random writes trigger extra erase-block garbage collection and flash wear.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>NVMe SSD</strong> (fast flash drive on the PCIe bus, replacing slower SATA/HDD)</span>
        <span class="term-chip">&middot; <strong>SSD GC</strong> (Garbage Collection: copying live 4 KiB pages before erasing a 512 KiB block)</span>
        <span class="term-chip">&middot; <strong>Write Amplification</strong> (bytes actually written to disk &divide; logical bytes from app)</span>
        <span class="term-chip">&middot; <strong>Backpressure</strong> (pausing writes/reads when compaction falls behind)</span>
        <span class="term-chip">&middot; <strong>VACUUM</strong> (Postgres cleanup reclaiming dead tuples left by updates/deletes)</span>
      </div>

      <h4>Why Sequential Writes Beat Random Writes Even on SSDs</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 144" width="640" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SSD 4 KiB page write versus 512 KiB erase block garbage collection for sequential versus random writes">
          <!-- Sequential -->
          <rect x="12" y="14" width="300" height="116" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.3"/>
          <text x="162" y="33" text-anchor="middle" font-size="9" font-weight="700" fill="#1c5b2a">Sequential Writes (LSM SSTable)</text>
          <text x="162" y="48" text-anchor="middle" font-size="7.3" fill="#334155">512 KiB Erase Block belongs to ONE file:</text>
          <rect x="28" y="56" width="30" height="28" rx="2" fill="#bbf7d0" stroke="#1c5b2a"/><text x="43" y="73" text-anchor="middle" font-size="6.4" fill="#1c5b2a">dead</text>
          <rect x="62" y="56" width="30" height="28" rx="2" fill="#bbf7d0" stroke="#1c5b2a"/><text x="77" y="73" text-anchor="middle" font-size="6.4" fill="#1c5b2a">dead</text>
          <rect x="96" y="56" width="30" height="28" rx="2" fill="#bbf7d0" stroke="#1c5b2a"/><text x="111" y="73" text-anchor="middle" font-size="6.4" fill="#1c5b2a">dead</text>
          <rect x="130" y="56" width="30" height="28" rx="2" fill="#bbf7d0" stroke="#1c5b2a"/><text x="145" y="73" text-anchor="middle" font-size="6.4" fill="#1c5b2a">dead</text>
          <rect x="164" y="56" width="30" height="28" rx="2" fill="#bbf7d0" stroke="#1c5b2a"/><text x="179" y="73" text-anchor="middle" font-size="6.4" fill="#1c5b2a">dead</text>
          <rect x="198" y="56" width="30" height="28" rx="2" fill="#bbf7d0" stroke="#1c5b2a"/><text x="213" y="73" text-anchor="middle" font-size="6.4" fill="#1c5b2a">dead</text>
          <rect x="232" y="56" width="64" height="28" rx="2" fill="#1c5b2a"/><text x="264" y="73" text-anchor="middle" font-size="6.8" font-weight="700" fill="#fff">ERASE 1x!</text>
          <text x="162" y="103" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1c5b2a">Whole block drops together &#8594; zero GC copying</text>
          <text x="162" y="117" text-anchor="middle" font-size="7.1" fill="#334155">Lower write amplification &amp; less SSD wear</text>

          <!-- Random -->
          <rect x="328" y="14" width="300" height="116" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
          <text x="478" y="33" text-anchor="middle" font-size="9" font-weight="700" fill="#a61b1b">Random Writes (In-Place B-Tree)</text>
          <text x="478" y="48" text-anchor="middle" font-size="7.3" fill="#334155">512 KiB Block mixes live &amp; stale 4 KiB pages:</text>
          <rect x="344" y="56" width="30" height="28" rx="2" fill="#fee2e2" stroke="#dc2626"/><text x="359" y="73" text-anchor="middle" font-size="6.4" fill="#a61b1b">dead</text>
          <rect x="378" y="56" width="30" height="28" rx="2" fill="#dbeafe" stroke="#003366"/><text x="393" y="73" text-anchor="middle" font-size="6.4" font-weight="700" fill="#003366">LIVE</text>
          <rect x="412" y="56" width="30" height="28" rx="2" fill="#fee2e2" stroke="#dc2626"/><text x="427" y="73" text-anchor="middle" font-size="6.4" fill="#a61b1b">dead</text>
          <rect x="446" y="56" width="30" height="28" rx="2" fill="#dbeafe" stroke="#003366"/><text x="461" y="73" text-anchor="middle" font-size="6.4" font-weight="700" fill="#003366">LIVE</text>
          <rect x="480" y="56" width="30" height="28" rx="2" fill="#fee2e2" stroke="#dc2626"/><text x="495" y="73" text-anchor="middle" font-size="6.4" fill="#a61b1b">dead</text>
          <rect x="514" y="56" width="98" height="28" rx="2" fill="#a61b1b"/><text x="563" y="73" text-anchor="middle" font-size="6.8" font-weight="700" fill="#fff">COPY LIVE + ERASE</text>
          <text x="478" y="103" text-anchor="middle" font-size="7.5" font-weight="700" fill="#a61b1b">Extra GC writes steal bandwidth &amp; wear flash</text>
          <text x="478" y="117" text-anchor="middle" font-size="7.1" fill="#7f1d1d">Each write hits WAL + full tree page (2x+)</text>
        </svg>
      </div>

      <ul>
        <li><strong>Write amplification:</strong> LSM-trees write to WAL, memtable flush, and compactions (large values can be stored separately to cut compaction cost, e.g., WiscKey). B-trees write to WAL plus an entire modified page. Lower write amplification extends SSD life and boosts max write throughput.</li>
        <li><strong>Snapshots &amp; fragmentation:</strong> Immutable SSTables make point-in-time snapshots trivial (just keep old files from deletion). B-trees can fragment with unused middle pages after mass deletes until a background <code>VACUUM</code> cleans them up.</li>
      </ul>

      <table class="guide-table">
        <tr><th>Metric / Behavior</th><th>B-Tree (e.g., Postgres, InnoDB)</th><th>LSM-Tree (e.g., RocksDB, Cassandra)</th></tr>
        <tr><td><strong>Point read latency</strong></td><td>Predictable (1 tree path)</td><td>May check several SSTables (Bloom helps)</td></tr>
        <tr><td><strong>Range scans</strong></td><td>Fast &amp; simple on leaf pages</td><td>Must merge segments (Bloom cannot help)</td></tr>
        <tr><td><strong>Write throughput</strong></td><td>Lower (random page overwrites)</td><td>Higher (sequential segment flushes)</td></tr>
        <tr><td><strong>Tail latency spikes</strong></td><td>Checkpoint / lock pressure</td><td>Compaction backpressure stalls</td></tr>
        <tr><td><strong>Disk compression</strong></td><td>Moderate (page fragmentation)</td><td>Strong (compressed immutable blocks)</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Too-Short LSM Benchmarks):</strong> Benchmarking an empty LSM-tree makes writes look artificially fast because compaction has not started yet. Run load tests long enough for compaction to compete with live writes for disk bandwidth.</div>

      <h4>How to Verify It</h4>
      <pre><code>-- Check physical heap bloat vs live rows in Postgres:
SELECT relname, pg_size_pretty(pg_relation_size(oid)) AS heap_size
FROM pg_class WHERE relname = 'ch04_bloat';</code></pre>
    `,
    tip: "Do not guess B-tree vs. LSM from rules of thumb alone: benchmark your exact key size, overwrite ratio, and range-scan share long enough for steady-state compaction or checkpoints to kick in.",
    selfCheck: [
      { q: "Why are sequential writes still faster than random writes on NVMe SSDs with no moving parts?", a: "Flash reads/writes 4 KiB pages but erases 512 KiB blocks. Random writes mix live and dead pages in one block, forcing SSD garbage collection to copy live pages before erasing." },
      { q: "Why can RocksDB experience sudden latency spikes under heavy sustained writes?", a: "When compaction falls behind incoming writes and the memtable fills up, the engine applies backpressure by stalling reads and writes until flushing catches up." },
      { q: "Why do short benchmarks flatter LSM-trees unfairly?", a: "An empty LSM-tree runs zero background compactions, letting live writes use 100% of disk bandwidth instead of sharing it with merge threads." }
    ]
  },
  {
    chapter: 4,
    level: "intermediate",
    title: "4.5 Secondary Indexes, Clustered vs. Heap, Covering & In-Memory DBs",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> A clustered index stores the full row right inside the B-tree leaves, a heap file keeps rows in a separate pile, and a covering index packs extra columns into the index itself so queries skip the heap completely.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Clustered Index</strong> (row stored directly inside index leaves: MySQL InnoDB PK)</span>
        <span class="term-chip">&middot; <strong>Heap File</strong> (unordered row storage referenced by pointer: Postgres)</span>
        <span class="term-chip">&middot; <strong>Covering Index / INCLUDE</strong> (index holding extra columns to answer queries alone)</span>
        <span class="term-chip">&middot; <strong>Visibility Map</strong> (Postgres bitmap marking pages safe for Index-Only Scans)</span>
      </div>

      <h4>Where the Actual Row Lives</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 132" width="640" height="132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparing clustered index, heap file secondary index lookup, and covering index-only scan">
          <defs>
            <marker id="c4idxArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#003366"/>
            </marker>
          </defs>
          <!-- Clustered -->
          <rect x="10" y="12" width="198" height="108" rx="6" fill="#eef3f8" stroke="#003366" stroke-width="1.2"/>
          <text x="109" y="30" text-anchor="middle" font-size="8.6" font-weight="700" fill="#003366">1. Clustered (InnoDB PK)</text>
          <rect x="24" y="42" width="170" height="44" rx="4" fill="#dbeafe" stroke="#003366"/>
          <text x="109" y="59" text-anchor="middle" font-size="7.6" font-weight="700" fill="#003366">Index Leaf Page</text>
          <text x="109" y="74" text-anchor="middle" font-size="7.2" fill="#334155">id=42 | full row inline!</text>
          <text x="109" y="106" text-anchor="middle" font-size="7.1" fill="#475569">No heap hop for PK lookup</text>

          <!-- Heap -->
          <rect x="220" y="12" width="200" height="108" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.2"/>
          <text x="320" y="30" text-anchor="middle" font-size="8.6" font-weight="700" fill="#8f5600">2. Heap File (Postgres)</text>
          <rect x="232" y="42" width="76" height="44" rx="4" fill="#fff" stroke="#b45309"/>
          <text x="270" y="59" text-anchor="middle" font-size="7.2" font-weight="700" fill="#8f5600">Index Leaf</text>
          <text x="270" y="74" text-anchor="middle" font-size="6.8" fill="#475569">key &#8594; ctid</text>
          <line class="anim-flow" x1="308" y1="64" x2="332" y2="64" stroke="#b45309" stroke-width="1.4" marker-end="url(#c4idxArr)"/>
          <rect x="334" y="42" width="74" height="44" rx="4" fill="#fef3c7" stroke="#b45309"/>
          <text x="371" y="59" text-anchor="middle" font-size="7.2" font-weight="700" fill="#8f5600">Heap Page</text>
          <text x="371" y="74" text-anchor="middle" font-size="6.8" fill="#475569">extra read!</text>
          <text x="320" y="106" text-anchor="middle" font-size="7.1" fill="#78350f">200 rows &#8594; up to 200 heap hits</text>

          <!-- Covering -->
          <rect x="432" y="12" width="198" height="108" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.3"/>
          <text x="531" y="30" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1c5b2a">3. Covering (INCLUDE)</text>
          <rect x="446" y="42" width="170" height="44" rx="4" fill="#dcfce7" stroke="#1c5b2a"/>
          <text x="531" y="59" text-anchor="middle" font-size="7.6" font-weight="700" fill="#1c5b2a">Index Leaf + Included Cols</text>
          <text x="531" y="74" text-anchor="middle" font-size="7.1" fill="#1c5b2a">key | sev, type (skip heap!)</text>
          <text x="531" y="106" text-anchor="middle" font-size="7.1" font-weight="700" fill="#1c5b2a">Heap Fetches: 0 (after VACUUM)</text>
        </svg>
      </div>

      <ul>
        <li><strong>Secondary indexes:</strong> Unlike PKs, secondary keys can match multiple rows. Engines solve this either with a postings list of row IDs or by appending each row's unique ID to make index entries unique.</li>
        <li><strong>In-memory databases (counterintuitive truth):</strong> RAM-first DBs (VoltDB, SingleStore, TimesTen, RAMCloud, Redis, Memcached) are often faster <strong>not</strong> because disk-based DBs hit SSDs (the OS page cache already keeps hot data in RAM!), but because they skip the overhead of encoding in-memory structures into disk-friendly byte layouts. Durable in-memory DBs still append changes to disk logs or snapshots so restarts reload state.</li>
      </ul>

      <table class="guide-table">
        <tr><th>Index / Store Type</th><th>Speed Benefit</th><th>Storage / Write Cost</th></tr>
        <tr><td><strong>Clustered (InnoDB PK)</strong></td><td>1 lookup yields full row</td><td>Secondary indexes store PK &amp; pay double lookup</td></tr>
        <tr><td><strong>Heap + Secondary (Postgres)</strong></td><td>Fast writes if row fits in place</td><td>Extra heap read per row match</td></tr>
        <tr><td><strong>Covering (<code>INCLUDE</code>)</strong></td><td><code>Index Only Scan</code> (no heap hop)</td><td>Bigger index + slower updates</td></tr>
        <tr><td><strong>In-memory DB</strong></td><td>Zero disk-encoding overhead; rich types (queues/sets)</td><td>RAM cost per GB; async disk log (Redis) may lose recent writes</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Expecting Index-Only Scans Without VACUUM):</strong> In Postgres, an index does not carry MVCC transaction visibility. Until <code>VACUUM</code> updates the visibility map, even a covering index still triggers heap fetches to check if rows are still visible!</div>

      <h4>How to Verify It</h4>
      <pre><code>EXPLAIN (ANALYZE, BUFFERS)
SELECT severity, alert_type FROM ch04_alerts WHERE patient_id = 42 LIMIT 200;
-- Look for: "Index Only Scan" and "Heap Fetches: 0"</code></pre>
    `,
    tip: "Use INCLUDE covering indexes only on your hottest read queries; every included column inflates index size and slows writes.",
    selfCheck: [
      { q: "What is the surprising main reason in-memory databases outperform disk-based databases on hot datasets?", a: "Not avoiding disk reads (OS caches already keep hot pages in RAM), but avoiding the CPU overhead of encoding in-memory structures into on-disk formats." },
      { q: "Why does Postgres sometimes still report Heap Fetches > 0 during an Index Only Scan?", a: "Postgres stores MVCC visibility in heap pages, not indexes. Recently modified pages not yet marked all-visible by VACUUM must still be checked on the heap." },
      { q: "What happens in a heap file when an UPDATE makes a row larger than its old slot?", a: "It must move to a new heap location with enough space, requiring either updating all index pointers or leaving behind a forwarding pointer." }
    ]
  },
  {
    chapter: 4,
    level: "intermediate",
    title: "4.6 Cloud Data Warehouses, Columnar Storage & Bitmap Compression",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Analytics queries scan billions of rows but usually touch only 3 to 5 of 100+ columns, so columnar engines store each column separately and compress repeated values with bitmaps and run-length encoding.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Parquet / ORC / Lance</strong> (immutable columnar file formats on object storage)</span>
        <span class="term-chip">&middot; <strong>Iceberg / Delta</strong> (table formats tracking files, schemas, ACID &amp; time travel)</span>
        <span class="term-chip">&middot; <strong>Data Catalog</strong> (REST service listing tables: Polaris, Unity Catalog)</span>
        <span class="term-chip">&middot; <strong>RLE</strong> (Run-Length Encoding: store repeated runs as count+value)</span>
        <span class="term-chip">&middot; <strong>Roaring Bitmap</strong> (hybrid bitmap switching between raw bits &amp; RLE)</span>
      </div>

      <h4>Row-Oriented vs. Column-Oriented Storage</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 156" width="640" height="156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Row-oriented layout loading all columns versus column-oriented layout reading only needed columns and compressing with bitmaps">
          <!-- Row -->
          <rect x="12" y="12" width="300" height="90" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
          <text x="162" y="30" text-anchor="middle" font-size="8.8" font-weight="700" fill="#a61b1b">Row-Oriented (OLTP / Wide-Column)</text>
          <rect x="26" y="40" width="272" height="18" rx="2" fill="#fee2e2" stroke="#dc2626"/>
          <text x="162" y="52" text-anchor="middle" font-size="7" fill="#7f1d1d">row 1: date | prod | qty | price | store | ... (100 cols)</text>
          <rect x="26" y="62" width="272" height="18" rx="2" fill="#fee2e2" stroke="#dc2626"/>
          <text x="162" y="74" text-anchor="middle" font-size="7" fill="#7f1d1d">row 2: date | prod | qty | price | store | ... (100 cols)</text>
          <text x="162" y="94" text-anchor="middle" font-size="7.1" font-weight="700" fill="#a61b1b">Querying 3 cols still loads &amp; parses all 100!</text>

          <!-- Columnar -->
          <rect x="328" y="12" width="300" height="90" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.3"/>
          <text x="478" y="30" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1c5b2a">Column-Oriented (Parquet / Snowflake / DuckDB)</text>
          <rect x="342" y="40" width="60" height="42" rx="3" fill="#dcfce7" stroke="#1c5b2a" stroke-width="1.4"/>
          <text x="372" y="55" text-anchor="middle" font-size="7.2" font-weight="700" fill="#1c5b2a">date</text>
          <text x="372" y="69" text-anchor="middle" font-size="6.4" fill="#1c5b2a">RLE: 2&times;Jan1</text>
          <rect x="410" y="40" width="60" height="42" rx="3" fill="#dcfce7" stroke="#1c5b2a" stroke-width="1.4"/>
          <text x="440" y="55" text-anchor="middle" font-size="7.2" font-weight="700" fill="#1c5b2a">prod</text>
          <text x="440" y="69" text-anchor="middle" font-size="6.4" fill="#1c5b2a">bitmap</text>
          <rect x="478" y="40" width="60" height="42" rx="3" fill="#dcfce7" stroke="#1c5b2a" stroke-width="1.4"/>
          <text x="508" y="55" text-anchor="middle" font-size="7.2" font-weight="700" fill="#1c5b2a">qty</text>
          <text x="508" y="69" text-anchor="middle" font-size="6.4" fill="#1c5b2a">loaded!</text>
          <rect x="546" y="40" width="68" height="42" rx="3" fill="#f1f5f9" stroke="#94a3b8" stroke-dasharray="3 2"/>
          <text x="580" y="55" text-anchor="middle" font-size="6.9" fill="#64748b">97 other</text>
          <text x="580" y="69" text-anchor="middle" font-size="6.6" fill="#64748b">SKIPPED!</text>
          <text x="478" y="94" text-anchor="middle" font-size="7.1" font-weight="700" fill="#1c5b2a">Rows share index k across columns (reassemble safely)</text>

          <!-- Decoupled Lakehouse bar -->
          <rect x="12" y="112" width="616" height="34" rx="5" fill="#eef3f8" stroke="#003366"/>
          <text x="320" y="127" text-anchor="middle" font-size="7.8" font-weight="700" fill="#003366">Modern Cloud Warehouse Stack (decoupled compute &amp; storage):</text>
          <text x="320" y="139" text-anchor="middle" font-size="7.3" fill="#334155">Query Engine (Trino/DataFusion) &#8594; Data Catalog (Polaris/Unity) &#8594; Table Format (Iceberg/Delta) &#8594; Storage Format (Parquet on S3)</text>
        </svg>
      </div>

      <ul>
        <li><strong>Sort order (whole rows together!):</strong> Never sort columns independently, or row 23 would scramble! Sort entire rows by primary query keys (e.g., <code>date_key</code>, then <code>product_sk</code>). The 1st sort key compresses dramatically with RLE.</li>
        <li><strong>Fast bitwise filters:</strong> Bitmap encoding turns low-cardinality columns into 1 bitmap per distinct value. <code>WHERE prod IN (31, 68)</code> becomes a fast CPU <strong>bitwise OR</strong>; <code>AND store = 3</code> becomes a <strong>bitwise AND</strong>.</li>
        <li><strong>Bulk writes:</strong> Updating 1 row in the middle of a compressed column file is slow, so warehouses buffer recent writes in a row-oriented RAM store and merge them into immutable columnar files in bulk.</li>
      </ul>

      <table class="guide-table">
        <tr><th>System / Term</th><th>Storage Layout</th><th>Primary Use Case</th></tr>
        <tr><td><strong>Snowflake / BigQuery / DuckDB</strong></td><td>Column-oriented</td><td>Analytical rollups scanning few columns across billions of rows</td></tr>
        <tr><td><strong>Bigtable / HBase / Accumulo</strong></td><td>Row-oriented (<em>wide-column!</em>)</td><td>Sparse key-value/OLTP rows (do NOT confuse with columnar!)</td></tr>
        <tr><td><strong>HTAP (e.g., SingleStore, HANA)</strong></td><td>Row + Column dual engines</td><td>OLTP + analytics behind one SQL interface</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap ("Wide-Column" &ne; "Column-Oriented"):</strong> Despite the similar name, wide-column databases (Bigtable, HBase, Accumulo) store all values of a row together (row-oriented). Only true columnar stores (Parquet, Snowflake, DuckDB, Arrow) separate columns physically.</div>

      <h4>How to Verify It</h4>
      <pre><code># Inspect column counts &amp; row groups inside any Parquet file with DuckDB:
duckdb -c "SELECT file_name, row_group_id, path_in_schema, total_compressed_size FROM parquet_metadata('sales.parquet') LIMIT 10;"</code></pre>
    `,
    tip: "Sort columnar tables by your most common time/filter key first: you get both block skipping AND massive run-length compression on the first sort column.",
    selfCheck: [
      { q: "Why would sorting each column independently inside a columnar store completely break the database?", a: "Because row reconstruction relies on the kth item in every column belonging to the exact same row; independent sorting scrambles row alignment." },
      { q: "What job does a table format like Apache Iceberg or Delta Lake do on top of Parquet?", a: "Parquet files are immutable, so table formats track which files belong to a table, schema versions, ACID transactions, garbage collection, and time-travel snapshots." },
      { q: "Why is 'wide-column' (Bigtable/HBase) easy to confuse with 'column-oriented' (Parquet/Snowflake)?", a: "Wide-column describes the logical data model (many optional columns per row), while storing rows contiguously; column-oriented describes physical column-by-column storage for analytics." }
    ]
  },
  {
    chapter: 4,
    level: "advanced",
    title: "4.7 Vectorized Execution, Data Cubes, Spatial, Full-Text & Vector Indexes",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Standard B-trees only sort one dimension cleanly, so databases add SIMD/compiled engines for CPU speed, data cubes for precomputed totals, R-trees for maps, inverted indexes for text search, and HNSW/IVF graphs for AI semantic search.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>SIMD</strong> (Single Instruction, Multiple Data: CPU processes batches in 1 cycle)</span>
        <span class="term-chip">&middot; <strong>R-tree / GiST</strong> (2D/3D spatial bounding-box index, e.g., PostGIS)</span>
        <span class="term-chip">&middot; <strong>Inverted Index</strong> (term &rarr; postings list of doc IDs: Lucene, Postgres GIN)</span>
        <span class="term-chip">&middot; <strong>RAG</strong> (Retrieval-Augmented Generation: grounding LLM answers with search)</span>
        <span class="term-chip">&middot; <strong>IVF / HNSW</strong> (approximate vector indexes trading tiny recall loss for speed)</span>
      </div>

      <h4>Three Specialized Multi-Dimensional Indexes</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 132" width="640" height="132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparing 2D spatial R-tree boxes, inverted full-text postings list, and HNSW multi-layer vector graph">
          <!-- Spatial -->
          <rect x="10" y="12" width="198" height="108" rx="6" fill="#eef3f8" stroke="#003366" stroke-width="1.2"/>
          <text x="109" y="29" text-anchor="middle" font-size="8.4" font-weight="700" fill="#003366">1. Spatial (R-tree / PostGIS)</text>
          <rect x="26" y="40" width="166" height="60" rx="3" fill="#fff" stroke="#cbd5e1"/>
          <rect x="38" y="48" width="54" height="36" fill="#dbeafe" stroke="#003366" stroke-dasharray="3 2"/>
          <rect x="106" y="56" width="66" height="36" fill="#eaf4ec" stroke="#1c5b2a"/>
          <circle cx="52" cy="60" r="3" fill="#003366"/><circle cx="72" cy="70" r="3" fill="#003366"/>
          <circle cx="122" cy="68" r="3" fill="#1c5b2a"/><circle cx="148" cy="78" r="3" fill="#1c5b2a"/>
          <text x="109" y="112" text-anchor="middle" font-size="6.9" fill="#475569">Filters lat &amp; lon box at once</text>

          <!-- Full-Text -->
          <rect x="220" y="12" width="200" height="108" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.2"/>
          <text x="320" y="29" text-anchor="middle" font-size="8.4" font-weight="700" fill="#8f5600">2. Inverted Index (Lucene/GIN)</text>
          <rect x="234" y="42" width="172" height="22" rx="3" fill="#fff" stroke="#b45309"/>
          <text x="244" y="56" font-size="7.2" fill="#334155"><tspan font-weight="700" fill="#8f5600">"cardiac"</tspan> &#8594; [2000, 4000, 6000]</text>
          <rect x="234" y="70" width="172" height="22" rx="3" fill="#fff" stroke="#b45309"/>
          <text x="244" y="84" font-size="7.2" fill="#334155"><tspan font-weight="700" fill="#8f5600">"oncolog"</tspan> &#8594; [2000, 4000, 9100]</text>
          <text x="320" y="112" text-anchor="middle" font-size="6.9" fill="#78350f">Bitwise AND + trigrams / edit dist</text>

          <!-- Vector HNSW -->
          <rect x="432" y="12" width="198" height="108" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.2"/>
          <text x="531" y="29" text-anchor="middle" font-size="8.4" font-weight="700" fill="#1c5b2a">3. Vector HNSW (pgvector/Faiss)</text>
          <rect x="448" y="40" width="166" height="20" rx="3" fill="#fff" stroke="#1c5b2a"/>
          <text x="531" y="53" text-anchor="middle" font-size="6.8" fill="#1c5b2a">Top layer: sparse long hops</text>
          <line class="anim-flow" x1="531" y1="60" x2="531" y2="70" stroke="#1c5b2a" stroke-width="1.3"/>
          <rect x="448" y="70" width="166" height="26" rx="3" fill="#dcfce7" stroke="#1c5b2a"/>
          <text x="531" y="86" text-anchor="middle" font-size="6.8" font-weight="700" fill="#1c5b2a">Bottom layer: dense local zoom</text>
          <text x="531" y="112" text-anchor="middle" font-size="6.9" fill="#1c5b2a">Cosine / Euclidean · approx. fast</text>
        </svg>
      </div>

      <ul>
        <li><strong>Fast OLAP CPU execution:</strong> <strong>Query compilation</strong> generates native machine code (LLVM / JIT); <strong>vectorized processing</strong> processes column batches in tight loops with <strong>SIMD</strong> instructions, sequential memory access, and operations directly on compressed bitmaps.</li>
        <li><strong>Materialized views &amp; OLAP data cubes:</strong> Virtual views just expand SQL; materialized views persist results on disk (updated on write or via systems like Materialize). Data cubes precompute grids of aggregates (<code>SUM</code>/<code>COUNT</code>) across chosen dimensions for instant rollups, but cannot slice by unincluded columns (like price &gt; $100).</li>
        <li><strong>Two meanings of "vector":</strong> In vectorized query execution, a vector is a <em>batch of bits/values</em> for CPU speed. In semantic search, a <strong>vector embedding</strong> is an array of 1,000+ floating-point numbers representing meaning (e.g., "cancel subscription" sits near "close account").</li>
        <li><strong>Full-text extras:</strong> Lucene (used by Elasticsearch/Solr) merges SSTable-like inverted index segments. <strong>Trigrams</strong> (3-char substrings) enable arbitrary substring/regex search; <strong>Levenshtein automata</strong> find fuzzy matches within edit distance 1-2.</li>
      </ul>

      <table class="guide-table">
        <tr><th>Vector Index Type</th><th>How It Searches</th><th>Accuracy vs. Speed</th></tr>
        <tr><td><strong>Flat</strong></td><td>Compares query vector against every vector</td><td>100% exact · slow at scale</td></tr>
        <tr><td><strong>IVF</strong> (Inverted File)</td><td>Clusters space into centroids; checks <code>probes</code> nearest</td><td>Approximate · tunable via probes</td></tr>
        <tr><td><strong>HNSW</strong></td><td>Multi-layer proximity graph zooming top &rarr; bottom</td><td>Approximate · very fast, higher RAM</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Concatenated B-Tree for Map Bounding Boxes):</strong> A B-tree on <code>(latitude, longitude)</code> cannot filter both coordinates at once: it scans all longitudes within the latitude band (or vice versa). Use PostGIS R-tree/GiST, Bkd-trees, space-filling curves, or H3 hexagonal grids.</div>

      <h4>How to Verify It</h4>
      <pre><code>-- Compare Postgres full-text GIN index vs leading-wildcard LIKE:
EXPLAIN (ANALYZE, BUFFERS)
SELECT id FROM ch04_search WHERE tsv @@ to_tsquery('english', 'cardiac &amp; oncology');</code></pre>
    `,
    tip: "Do not confuse SIMD 'vectorized execution' with LLM 'vector embeddings': one batches CPU bits, the other maps text/images into high-dimensional meaning space.",
    selfCheck: [
      { q: "Why can't a concatenated B-tree index on (latitude, longitude) efficiently answer a rectangular map search?", a: "It sorts first by latitude, so once you restrict latitude you still have to filter longitudes anywhere from pole to pole (no simultaneous 2D pruning)." },
      { q: "Why can't an OLAP data cube answer 'share of sales from items over $100' if price is not a cube dimension?", a: "Data cubes only precompute aggregates along their chosen dimensions; slicing by anything omitted requires falling back to raw fact rows." },
      { q: "What trade-off do IVF and HNSW vector indexes make compared to a Flat index?", a: "They return approximate nearest neighbors much faster by searching only promising partitions or graph neighborhoods instead of comparing every vector." }
    ]
  },
  {
    chapter: 4,
    level: "intermediate",
    title: "4.8 Hands-On Lab: Index-Only Scans, Bloat & GIN (Postgres 18)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Running Chapter 4's core storage ideas on our local Apple Silicon Mac mini (PostgreSQL 18.4) turned theory into hard numbers: covering indexes cut buffers 41x, 4 extra B-tree indexes slowed inserts 4.6x, plain VACUUM left a 75%-deleted table at 38 MB, and GIN full-text search beat LIKE by 135x.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>INCLUDE</strong> (Postgres covering-index syntax storing non-search columns in leaves)</span>
        <span class="term-chip">&middot; <strong>VACUUM FULL</strong> (rewrites entire table with exclusive lock to return disk to OS)</span>
        <span class="term-chip">&middot; <strong>tsvector / tsquery</strong> (Postgres built-in stemmed full-text tokens &amp; queries)</span>
      </div>

      <h4>Real PostgreSQL 18.4 Scoreboard (Local Mac Mini)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 168" width="640" height="168" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Measured PostgreSQL 18.4 results for Index Only Scan, write overhead, VACUUM bloat, and GIN full-text search">
          <!-- Exp 1 -->
          <rect x="10" y="10" width="304" height="72" rx="6" fill="#fff" stroke="#cbd5e1"/>
          <text x="22" y="27" font-size="8.2" font-weight="700" fill="#003366">Exp 1: 500K rows &#8594; Latest 200 alerts</text>
          <rect x="22" y="34" width="218" height="17" rx="3" fill="#fef6df" stroke="#b45309"/>
          <text x="28" y="46" font-size="7" font-weight="700" fill="#8f5600">Regular Index Scan: 204 buf · 0.319 ms</text>
          <rect x="22" y="56" width="16" height="17" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="44" y="68" font-size="7.1" font-weight="700" fill="#1c5b2a">Covering + VACUUM: 5 buf · 0.079 ms (Heap: 0)</text>

          <!-- Exp 2 -->
          <rect x="326" y="10" width="304" height="72" rx="6" fill="#fff" stroke="#cbd5e1"/>
          <text x="338" y="27" font-size="8.2" font-weight="700" fill="#003366">Exp 2: 200K random inserts (write cost)</text>
          <rect x="338" y="34" width="52" height="17" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="396" y="46" font-size="7.1" font-weight="700" fill="#1c5b2a">0 indexes: 254 ms · 12 MB</text>
          <rect x="338" y="56" width="234" height="17" rx="3" fill="#fef2f2" stroke="#dc2626"/>
          <text x="344" y="68" font-size="7" font-weight="700" fill="#991b1b">4 B-trees: 1,174 ms (4.6x slower!) · 21 MB</text>

          <!-- Exp 3 -->
          <rect x="10" y="90" width="304" height="68" rx="6" fill="#fff" stroke="#cbd5e1"/>
          <text x="22" y="107" font-size="8.2" font-weight="700" fill="#003366">Exp 3: Delete 75% of 200K rows</text>
          <rect x="22" y="114" width="218" height="16" rx="3" fill="#fef6df" stroke="#b45309"/>
          <text x="28" y="125" font-size="6.9" font-weight="700" fill="#8f5600">Plain VACUUM (12.6 ms): still 38 MB on OS!</text>
          <rect x="22" y="135" width="54" height="16" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="82" y="146" font-size="7" font-weight="700" fill="#1c5b2a">VACUUM FULL (57.6 ms): 9.5 MB (4x smaller)</text>

          <!-- Exp 4 -->
          <rect x="326" y="90" width="304" height="68" rx="6" fill="#fff" stroke="#cbd5e1"/>
          <text x="338" y="107" font-size="8.2" font-weight="700" fill="#003366">Exp 4: 200K clinical notes text search</text>
          <rect x="338" y="114" width="234" height="16" rx="3" fill="#fef2f2" stroke="#dc2626"/>
          <text x="344" y="125" font-size="6.9" font-weight="700" fill="#991b1b">LIKE '%cardiac%': 15.402 ms · 6,061 buf</text>
          <rect x="338" y="135" width="14" height="16" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="358" y="146" font-size="7" font-weight="700" fill="#1c5b2a">GIN tsvector: 0.114 ms (135x!) · 107 buf</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Experiment</th><th>Baseline</th><th>Optimized / Alternate</th><th>Disk Cost</th></tr>
        <tr><td><strong>1. Index-Only Scan</strong></td><td><code>0.319 ms</code> · <code>204</code> buf</td><td><code>0.079 ms</code> · <code>5</code> buf (<strong>4.0x</strong>)</td><td>Covering idx <code>24 MB</code> vs PK <code>11 MB</code></td></tr>
        <tr><td><strong>2. 4 extra B-trees</strong></td><td><code>254 ms</code> (0 indexes)</td><td><code>1,174 ms</code> (<strong>4.6x slower</strong>)</td><td><code>12 MB &rarr; 21 MB</code></td></tr>
        <tr><td><strong>3. 75% delete bloat</strong></td><td>Plain <code>VACUUM</code>: <code>38 MB</code></td><td><code>VACUUM FULL</code>: <code>9.5 MB</code></td><td><code>VACUUM FULL</code> takes exclusive lock!</td></tr>
        <tr><td><strong>4. Full-text search</strong></td><td><code>LIKE</code>: <code>15.402 ms</code></td><td><code>GIN</code>: <code>0.114 ms</code> (<strong>135x</strong>)</td><td>GIN idx <code>17 MB</code> (<code>598 ms</code> build)</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Running VACUUM FULL in Production Peak Hours):</strong> <code>VACUUM FULL</code> rewrites the entire table and holds an <code>ACCESS EXCLUSIVE</code> lock, blocking all reads and writes. Use plain <code>VACUUM</code>/autovacuum for routine maintenance, or tools like <code>pg_repack</code> if you must shrink disk space online.</div>

      <h4>How to Verify It</h4>
      <pre><code>psql -h localhost -p 5432 -d alertfeed -v ON_ERROR_STOP=1 -f notes/ch04-lab.sql</code></pre>
    `,
    tip: "Measure storage trade-offs directly in Postgres with EXPLAIN (ANALYZE, BUFFERS) and pg_size_pretty: buffer counts stay rock-steady even when OS caching makes millisecond timings noisy.",
    selfCheck: [
      { q: "Why did deleting 75% of rows followed by plain VACUUM keep ch04_bloat at 38 MB on disk?", a: "Plain VACUUM marks dead tuples reusable for future inserts inside Postgres, but usually cannot truncate empty space out of the middle of an OS file." },
      { q: "Why did 4 extra B-tree indexes slow 200K random inserts down 4.6x?", a: "Every single INSERT had to update 4 separate sorted B-tree index structures on scattered pages in addition to appending to the heap." },
      { q: "Why was GIN full-text search 135x faster than LIKE '%cardiac%'?", a: "A leading wildcard prevents B-tree use so Postgres scanned all 200,000 rows (6,061 buffers). GIN jumped straight to the inverted postings list for cardiac & oncology." }
    ]
  },
  {
    chapter: 5,
    level: "beginner",
    title: "5.1 Rolling Upgrades, Compatibility & Unknown-Field Loss",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> During rolling deploys or delayed mobile updates, old and new versions run side by side, so every data format needs both backward compatibility (new reads old) and forward compatibility (old reads new without dropping unknown fields).</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Encoding</strong> (in-memory objects &rarr; self-contained bytes, also called serialization/marshaling)</span>
        <span class="term-chip">&middot; <strong>Decoding</strong> (bytes &rarr; in-memory objects; avoids clashing with tx "serializability")</span>
        <span class="term-chip">&middot; <strong>Rolling upgrade</strong> (staged rollout updating a few nodes at a time with zero downtime)</span>
      </div>

      <h4>The Unknown-Field Loss Trap (v2 &rarr; v1 &rarr; v2)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 132" width="640" height="132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rolling upgrade showing v2 writing a new field, v1 updating and accidentally dropping the unknown field versus preserving it">
          <defs>
            <marker id="c5cArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#003366"/>
            </marker>
          </defs>
          <!-- Bad path -->
          <rect x="12" y="12" width="616" height="50" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
          <text x="24" y="28" font-size="8.4" font-weight="700" fill="#a61b1b">DATA LOSS: Rigid v1 DTO drops unknown field on rewrite</text>
          <rect x="24" y="34" width="176" height="22" rx="3" fill="#dbeafe" stroke="#003366"/>
          <text x="112" y="48" text-anchor="middle" font-size="7.1" font-weight="700" fill="#003366">v2 writes {id, sev, escalationNote}</text>
          <line class="anim-flow" x1="200" y1="45" x2="232" y2="45" stroke="#a61b1b" stroke-width="1.4" marker-end="url(#c5cArr)"/>
          <rect x="236" y="34" width="180" height="22" rx="3" fill="#fee2e2" stroke="#dc2626"/>
          <text x="326" y="48" text-anchor="middle" font-size="7.1" font-weight="700" fill="#991b1b">v1 updates sev, writes {id, sev}</text>
          <line class="anim-flow" x1="416" y1="45" x2="448" y2="45" stroke="#a61b1b" stroke-width="1.4" marker-end="url(#c5cArr)"/>
          <rect x="452" y="34" width="164" height="22" rx="3" fill="#a61b1b"/>
          <text x="534" y="48" text-anchor="middle" font-size="7.1" font-weight="700" fill="#fff">v2 reads: escalationNote GONE!</text>

          <!-- Good path -->
          <rect x="12" y="72" width="616" height="48" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.2"/>
          <text x="24" y="88" font-size="8.4" font-weight="700" fill="#1c5b2a">SAFE: v1 preserves unknown fields untouched when re-encoding</text>
          <rect x="24" y="94" width="176" height="20" rx="3" fill="#dbeafe" stroke="#003366"/>
          <text x="112" y="107" text-anchor="middle" font-size="7.1" font-weight="700" fill="#003366">v2 writes {id, sev, escalationNote}</text>
          <line class="anim-flow" x1="200" y1="104" x2="232" y2="104" stroke="#1c5b2a" stroke-width="1.4" marker-end="url(#c5cArr)"/>
          <rect x="236" y="94" width="180" height="20" rx="3" fill="#dcfce7" stroke="#1c5b2a"/>
          <text x="326" y="107" text-anchor="middle" font-size="7.1" font-weight="700" fill="#1c5b2a">v1 keeps raw unknown bytes/keys</text>
          <line class="anim-flow" x1="416" y1="104" x2="448" y2="104" stroke="#1c5b2a" stroke-width="1.4" marker-end="url(#c5cArr)"/>
          <rect x="452" y="94" width="164" height="20" rx="3" fill="#1c5b2a"/>
          <text x="534" y="107" text-anchor="middle" font-size="7.1" font-weight="700" fill="#fff">v2 reads: escalationNote INTACT</text>
        </svg>
      </div>

      <ul>
        <li><strong>Backward compatibility (easier):</strong> Newer code reads data written by older code. You already know the old shape, so you handle missing fields with defaults.</li>
        <li><strong>Forward compatibility (trickier):</strong> Older code reads data written by newer code and ignores additions safely (without stripping them on rewrite!).</li>
        <li><strong>Zero-copy formats:</strong> Formats like Cap'n Proto and FlatBuffers skip encoding/decoding by sharing one layout in RAM and on disk/network.</li>
      </ul>

      <table class="guide-table">
        <tr><th>Scenario</th><th>Request Direction</th><th>Response Direction</th></tr>
        <tr><td><strong>Old client &rarr; New server</strong></td><td>Backward compatible (new reads old)</td><td>Forward compatible (old reads new)</td></tr>
        <tr><td><strong>New client &rarr; Old server</strong></td><td>Forward compatible (old reads new)</td><td>Backward compatible (new reads old)</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Silent Field Stripping):</strong> In our local Node lab, decoding a v2 alert into a rigid v1 DTO and writing it back silently erased <code>escalationNote</code>. Use Protobuf unknown-field retention, Avro schema translation, or explicit pass-through maps in JSON.</div>

      <h4>How to Verify It</h4>
      <pre><code>node notes/ch05-encoding-lab.mjs   # reproduces unknown-field loss live</code></pre>
    `,
    tip: "Rolling upgrades stay boring only when old code ignores new fields cleanly AND preserves them if it updates and rewrites a record.",
    selfCheck: [
      { q: "Why is forward compatibility generally trickier than backward compatibility?", a: "Because older code was written before the new fields existed; it must ignore unknown additions cleanly and avoid erasing them during read-modify-write updates." },
      { q: "When an older mobile app calls a newer API server, which compatibility is needed on the response?", a: "Forward compatibility, because the older client must decode a response written by the newer server." },
      { q: "What do zero-copy formats like FlatBuffers or Cap'n Proto avoid?", a: "The CPU overhead of translating between separate in-memory pointer graphs and flat wire-byte encodings." }
    ]
  },
  {
    chapter: 5,
    level: "beginner",
    title: "5.2 Language-Specific Formats, JSON/XML/CSV & JSON Schema",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Built-in encoders like Java serialization or Python pickle lock you to one language and open remote-code-execution holes, while text formats like JSON work everywhere as long as you guard against large-integer rounding and Base64 bloat.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>IEEE 754 double</strong> (64-bit float exact only up to <code>2<sup>53</sup></code> for integers)</span>
        <span class="term-chip">&middot; <strong>Base64</strong> (text encoding for raw bytes; adds ~33% size overhead)</span>
        <span class="term-chip">&middot; <strong>CWE-502</strong> (unsafe deserialization security flaw allowing arbitrary code execution)</span>
      </div>

      <h4>Four Classic Text / Built-In Format Hazards</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 120" width="640" height="120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four encoding pitfalls: language lock-in security, JSON 53-bit integer rounding, Base64 bloat, and open vs closed JSON Schema">
          <rect x="10" y="14" width="146" height="92" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
          <text x="83" y="33" text-anchor="middle" font-size="7.8" font-weight="700" fill="#a61b1b">1. Built-In Encoders</text>
          <text x="83" y="51" text-anchor="middle" font-size="6.9" fill="#334155">Java Serializable,</text>
          <text x="83" y="64" text-anchor="middle" font-size="6.9" fill="#334155">Python pickle, Ruby</text>
          <text x="83" y="81" text-anchor="middle" font-size="6.9" font-weight="700" fill="#991b1b">RCE risk (CWE-502)</text>
          <text x="83" y="95" text-anchor="middle" font-size="6.7" fill="#7f1d1d">Bloated + single-lang</text>

          <rect x="168" y="14" width="146" height="92" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.2"/>
          <text x="241" y="33" text-anchor="middle" font-size="7.8" font-weight="700" fill="#8f5600">2. JSON &gt; 2^53 Bug</text>
          <text x="241" y="51" text-anchor="middle" font-size="6.8" fill="#334155">In: 9007199254740993</text>
          <text x="241" y="66" text-anchor="middle" font-size="6.8" font-weight="700" fill="#a61b1b">JS: 9007199254740992</text>
          <text x="241" y="83" text-anchor="middle" font-size="6.8" font-weight="700" fill="#1c5b2a">Fix: send decimal str</text>
          <text x="241" y="96" text-anchor="middle" font-size="6.7" fill="#475569">No int vs float type</text>

          <rect x="326" y="14" width="146" height="92" rx="6" fill="#eef3f8" stroke="#003366" stroke-width="1.2"/>
          <text x="399" y="33" text-anchor="middle" font-size="7.8" font-weight="700" fill="#003366">3. Base64 Bloat</text>
          <text x="399" y="51" text-anchor="middle" font-size="6.9" fill="#334155">JSON/XML lack raw</text>
          <text x="399" y="64" text-anchor="middle" font-size="6.9" fill="#334155">binary byte strings.</text>
          <text x="399" y="81" text-anchor="middle" font-size="6.9" font-weight="700" fill="#003366">256 B &#8594; 344 B (+34%)</text>
          <text x="399" y="95" text-anchor="middle" font-size="6.7" fill="#475569">Measured locally</text>

          <rect x="484" y="14" width="146" height="92" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.2"/>
          <text x="557" y="33" text-anchor="middle" font-size="7.8" font-weight="700" fill="#1c5b2a">4. JSON Schema</text>
          <text x="557" y="51" text-anchor="middle" font-size="6.9" fill="#334155">Open model (default):</text>
          <text x="557" y="64" text-anchor="middle" font-size="6.8" fill="#1c5b2a">additionalProperties: true</text>
          <text x="557" y="81" text-anchor="middle" font-size="6.9" fill="#334155">Closed: false (strict)</text>
          <text x="557" y="95" text-anchor="middle" font-size="6.7" fill="#475569">Used in OpenAPI/PG</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Format</th><th>Cross-Language?</th><th>Schema / Types</th><th>Main Weak Spot</th></tr>
        <tr><td><strong>Java Serializable / pickle</strong></td><td>No (tied to runtime)</td><td>Arbitrary class graph</td><td>Security (RCE), poor versioning, slow/bloated</td></tr>
        <tr><td><strong>JSON</strong></td><td>Yes (universal)</td><td>Optional JSON Schema</td><td>No int/float split, <code>&gt;2<sup>53</sup></code> rounding, Base64</td></tr>
        <tr><td><strong>XML</strong></td><td>Yes</td><td>Optional XML Schema</td><td>Verbose, complex; text vs. number ambiguous</td></tr>
        <tr><td><strong>CSV</strong></td><td>Yes (flat tables)</td><td>None</td><td>No nesting; flaky escaping of commas/newlines</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (64-Bit IDs in JSON APIs):</strong> JavaScript silently rounds integers above <code>9007199254740992</code> (<code>2<sup>53</sup></code>). That is why APIs using 64-bit snowflake IDs return them as decimal strings (e.g., <code>"eventIdStr": "9007199254740993"</code>) alongside or instead of raw JSON numbers.</div>

      <h4>How to Verify It</h4>
      <pre><code>node -e 'console.log(JSON.parse("{"id":9007199254740993}").id)'
# Prints: 9007199254740992  (silently corrupted!)</code></pre>
    `,
    tip: "Never use Java serialization or Python pickle across services or untrusted input; stick to JSON for wide interoperability or Protobuf/Avro for compact typed contracts.",
    selfCheck: [
      { q: "Why is decoding untrusted bytes with Java Serializable or Python pickle a severe security risk?", a: "The decoder can instantiate arbitrary classes during parsing, frequently enabling remote code execution (RCE) attacks." },
      { q: "In JSON Schema, what does setting additionalProperties: false change?", a: "It switches from the default open content model (unknown fields allowed) to a closed content model (only explicitly listed fields allowed)." },
      { q: "Why does CSV struggle with schema evolution compared to JSON?", a: "CSV has no built-in schema, column types, or nesting, and parser implementations often disagree on escaping commas and newlines." }
    ]
  },
  {
    chapter: 5,
    level: "intermediate",
    title: "5.3 Binary JSON (MessagePack) vs. Protocol Buffers & Field Tags",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Binary JSON formats like MessagePack shave only ~20% because they still repeat field names in every record, while Protocol Buffers (and Thrift) replace names with tiny numeric field tags and cut payload size by over half.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>MessagePack / CBOR / BSON</strong> (binary encodings of JSON that keep field names)</span>
        <span class="term-chip">&middot; <strong>Protobuf / Thrift</strong> (schema-driven binary encodings using numeric field tags)</span>
        <span class="term-chip">&middot; <strong>IDL</strong> (Interface Definition Language: <code>.proto</code> contract generating typed code)</span>
        <span class="term-chip">&middot; <strong>Varint</strong> (variable-length integer: small numbers take 1 byte, larger take more)</span>
      </div>

      <h4>Measured Byte Sizes on the Same Clinical Alert Record</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 132" width="640" height="132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Measured byte size comparison: JSON 77 bytes, MessagePack-style 62 bytes, Protobuf-style 34 bytes, Avro-style 32 bytes">
          <text x="16" y="24" font-size="8.6" font-weight="700" fill="#003366">Same record: { clinicianName: "Dr. Patel", alertCode: 1337, tags: ["cardiology", "urgent"] }</text>

          <text x="16" y="50" font-size="7.8" font-weight="700" fill="#a61b1b">Minified JSON</text>
          <rect x="138" y="38" width="460" height="18" rx="3" fill="#fef2f2" stroke="#dc2626"/>
          <text x="590" y="50" text-anchor="end" font-size="7.5" font-weight="700" fill="#991b1b">77 B (baseline, human-readable)</text>

          <text x="16" y="76" font-size="7.8" font-weight="700" fill="#8f5600">MessagePack-style</text>
          <rect x="138" y="64" width="370" height="18" rx="3" fill="#fef6df" stroke="#b45309"/>
          <text x="500" y="76" text-anchor="end" font-size="7.5" font-weight="700" fill="#8f5600">62 B (-19%, still carries names)</text>

          <text x="16" y="102" font-size="7.8" font-weight="700" fill="#003366">Protobuf-style</text>
          <rect x="138" y="90" width="204" height="18" rx="3" fill="#eef3f8" stroke="#003366"/>
          <text x="350" y="102" font-size="7.5" font-weight="700" fill="#003366">34 B (-56%, tags + varint)</text>

          <text x="16" y="124" font-size="7.8" font-weight="700" fill="#1c5b2a">Avro-style</text>
          <rect x="138" y="112" width="192" height="16" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="338" y="123" font-size="7.5" font-weight="700" fill="#1c5b2a">32 B (-58%, no names or tags!)</text>
        </svg>
      </div>

      <pre><code>syntax = "proto3";
message AlertRecord {
  string clinician_name = 1;  // tag 1 (NOT field name!) goes on the wire
  int64  alert_code     = 2;  // varint: 1337 fits in 2 bytes
  repeated string tags  = 3;  // repeated tag 3 entries replace array syntax
}</code></pre>

      <table class="guide-table">
        <tr><th>Protobuf Schema Change</th><th>Safe?</th><th>Why</th></tr>
        <tr><td><strong>Rename a field</strong> (keep tag)</td><td>Yes (both directions)</td><td>Encoded bytes only store the tag number, never the name</td></tr>
        <tr><td><strong>Add field with NEW tag</strong></td><td>Yes (both directions)</td><td>Old code skips unknown tag via wire type; new fills default</td></tr>
        <tr><td><strong>Remove field + <code>reserve</code> tag</strong></td><td>Yes (if tag never reused)</td><td>Reusing an old tag corrupts historical data silently</td></tr>
        <tr><td><strong>Widen <code>int32</code> &rarr; <code>int64</code></strong></td><td>Backward only</td><td>Old 32-bit readers truncate values that exceed 32 bits</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Reusing a Retired Tag Number):</strong> Never recycle a deleted Protobuf field tag (e.g., reusing tag <code>4</code> for a new field years later). Use <code>reserved 4;</code> so old stored bytes are never misread as the wrong field!</div>

      <h4>How to Verify It</h4>
      <pre><code>node notes/ch05-encoding-lab.mjs   # outputs 77 B vs 62 B vs 34 B vs 32 B</code></pre>
    `,
    tip: "In Protobuf, field names are just for humans in code; field TAG NUMBERS are the true wire contract.",
    selfCheck: [
      { q: "Why does MessagePack only save ~19% compared to minified JSON on a single record?", a: "Without a shared schema, MessagePack still has to embed every field name string (like clinicianName) inside every encoded record." },
      { q: "How does old Protobuf code skip an unrecognized new field safely?", a: "Each field carries a tag number and wire-type annotation telling the parser exact byte length to skip (and keep in unknown-field bytes)." },
      { q: "Why is changing a Protobuf field from int32 to int64 backward compatible but not forward compatible?", a: "New 64-bit code can widen old 32-bit values cleanly, while old 32-bit code reading a large 64-bit value truncates it." }
    ]
  },
  {
    chapter: 5,
    level: "intermediate",
    title: "5.4 Apache Avro: Writer/Reader Schemas & Schema Registries",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Apache Avro drops both field names AND tag numbers from the wire (the smallest binary layout!), relying on comparing the exact <em>writer's schema</em> against the <em>reader's schema</em> at decode time.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Writer's schema</strong> (exact schema version used to encode the bytes)</span>
        <span class="term-chip">&middot; <strong>Reader's schema</strong> (version expected by the decoding application)</span>
        <span class="term-chip">&middot; <strong>Schema registry</strong> (service mapping tiny version IDs &rarr; full Avro/Protobuf schemas, e.g., Confluent/Apicurio)</span>
      </div>

      <h4>Avro Schema Resolution (Different Field Orders Still Work!)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 128" width="640" height="128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Avro resolving writer schema to reader schema by matching field names, ignoring removed fields, and filling defaults">
          <defs>
            <marker id="c5avArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#003366"/>
            </marker>
          </defs>
          <rect x="14" y="14" width="184" height="100" rx="6" fill="#eef3f8" stroke="#003366" stroke-width="1.2"/>
          <text x="106" y="32" text-anchor="middle" font-size="8.2" font-weight="700" fill="#003366">Writer's Schema (exact)</text>
          <text x="28" y="53" font-size="7.3" fill="#334155">1. clinicianName : string</text>
          <text x="28" y="72" font-size="7.3" fill="#334155">2. legacyCode : long</text>
          <text x="28" y="91" font-size="7.3" fill="#334155">3. tags : array&lt;string&gt;</text>

          <line class="anim-flow" x1="198" y1="50" x2="264" y2="50" stroke="#1c5b2a" stroke-width="1.5" marker-end="url(#c5avArr)"/>
          <line class="anim-flow" x1="198" y1="88" x2="264" y2="68" stroke="#1c5b2a" stroke-width="1.5" marker-end="url(#c5avArr)"/>

          <rect x="268" y="26" width="108" height="76" rx="5" fill="#fef6df" stroke="#b45309"/>
          <text x="322" y="48" text-anchor="middle" font-size="7.8" font-weight="700" fill="#8f5600">Avro Resolver</text>
          <text x="322" y="64" text-anchor="middle" font-size="6.8" fill="#334155">matches by name</text>
          <text x="322" y="78" text-anchor="middle" font-size="6.7" fill="#a61b1b">ignores legacyCode</text>
          <text x="322" y="92" text-anchor="middle" font-size="6.7" fill="#1c5b2a">fills default note</text>

          <line class="anim-flow" x1="376" y1="64" x2="438" y2="64" stroke="#003366" stroke-width="1.5" marker-end="url(#c5avArr)"/>

          <rect x="442" y="14" width="184" height="100" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.2"/>
          <text x="534" y="32" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1c5b2a">Reader's Schema (v2)</text>
          <text x="456" y="53" font-size="7.3" fill="#1c5b2a">tags : array&lt;string&gt;</text>
          <text x="456" y="72" font-size="7.3" fill="#1c5b2a">clinicianName : string</text>
          <text x="456" y="91" font-size="7.3" font-weight="700" fill="#8f5600">note : [null, str] = null</text>
        </svg>
      </div>

      <ul>
        <li><strong>Where is the writer's schema stored?</strong> (1) <em>Large batch file</em>: once in the header (Avro object container file). (2) <em>DB / Kafka records</em>: prefix each record with a tiny integer version ID pointing to a <strong>Schema Registry</strong>. (3) <em>Network connection</em>: negotiate once on connection setup (Avro RPC).</li>
        <li><strong>Dynamic schemas shine:</strong> Exporting SQL tables to binary Avro needs no manual tag table! Add/drop a column and regenerate the JSON schema automatically.</li>
        <li><strong>Strict nullability:</strong> Nothing is nullable by default in Avro; use a union with <code>null</code> first (<code>["null", "long"]</code>, default <code>null</code>).</li>
      </ul>

      <table class="guide-table">
        <tr><th>Avro Change</th><th>Backward?</th><th>Forward?</th></tr>
        <tr><td>Add or remove field <strong>with default</strong></td><td>Yes</td><td>Yes</td></tr>
        <tr><td>Add field <strong>without default</strong></td><td><strong>No</strong> (new reader fails on old data)</td><td>Yes</td></tr>
        <tr><td>Remove field <strong>without default</strong></td><td>Yes</td><td><strong>No</strong> (old reader fails on new data)</td></tr>
        <tr><td>Rename field using reader <code>aliases</code></td><td>Yes</td><td><strong>No</strong></td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Decoding With the Wrong Writer Schema):</strong> Avro bytes carry zero tags or type markers. Decoding bytes using anything other than the <em>exact</em> writer's schema silently produces garbage values instead of throwing a clear field-mismatch error.</div>

      <h4>How to Verify It</h4>
      <pre><code># Confluent Schema Registry check before deploying a new schema version:
curl -s -X POST -H "Content-Type: application/vnd.schemaregistry.v1+json" \
  --data @alert-v2.json http://localhost:8081/compatibility/subjects/alerts-value/versions/latest</code></pre>
    `,
    tip: "Use Protobuf for static hand-written RPC contracts; consider Avro for Kafka event pipelines and dynamically generated database-to-file exports.",
    selfCheck: [
      { q: "Why does Avro beat Protobuf for dynamically exporting changing SQL tables to binary files?", a: "Avro has no manual numeric field tags to maintain across exports; fields match by name between writer and reader schemas." },
      { q: "Why does Avro store only a tiny version ID in each Kafka message rather than the whole JSON schema?", a: "Embedding the full schema inside every small record would dwarf the 32-byte payload and erase all binary space savings." },
      { q: "If you rename a field using Avro aliases, why is it backward compatible but not forward compatible?", a: "New readers know the alias pointing to the old name, whereas old readers do not yet know the new field name written by new code." }
    ]
  },
  {
    chapter: 5,
    level: "intermediate",
    title: "5.5 Dataflow Through Databases, Archives & REST / gRPC Services",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Data outlives code! Databases store mixed schema eras written years apart, while REST (OpenAPI/JSON) and gRPC (Protobuf) let teams deploy servers and clients independently as long as API contracts stay compatible.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>REST</strong> (HTTP resource-based API style, usually JSON)</span>
        <span class="term-chip">&middot; <strong>OpenAPI / Swagger</strong> (YAML/JSON IDL documenting REST endpoints &amp; generating SDKs)</span>
        <span class="term-chip">&middot; <strong>gRPC</strong> (HTTP/2 binary RPC framework using Protobuf contracts)</span>
        <span class="term-chip">&middot; <strong>ASN.1 / DER</strong> (1984 binary schema still used inside X.509 TLS certificates)</span>
      </div>

      <h4>Three Core Dataflow Paths</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 120" width="640" height="120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three dataflow modes: through databases across time, through REST or gRPC services, and through async message brokers">
          <defs>
            <marker id="c5dfArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#003366"/>
            </marker>
          </defs>
          <rect x="10" y="14" width="198" height="92" rx="6" fill="#eef3f8" stroke="#003366" stroke-width="1.2"/>
          <text x="109" y="33" text-anchor="middle" font-size="8.2" font-weight="700" fill="#003366">1. Through Databases</text>
          <text x="109" y="51" text-anchor="middle" font-size="7" fill="#334155">Message to your future self</text>
          <text x="109" y="66" text-anchor="middle" font-size="6.9" font-weight="700" fill="#8f5600">5-yr-old rows + fresh rows</text>
          <text x="109" y="81" text-anchor="middle" font-size="6.8" fill="#475569">Archives: rewrite once into</text>
          <text x="109" y="94" text-anchor="middle" font-size="6.8" fill="#1c5b2a">latest Avro or Parquet</text>

          <rect x="220" y="14" width="200" height="92" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.2"/>
          <text x="320" y="33" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1c5b2a">2. Through Services (API)</text>
          <text x="320" y="51" text-anchor="middle" font-size="7" fill="#334155">REST (OpenAPI) / gRPC (proto)</text>
          <text x="320" y="66" text-anchor="middle" font-size="6.9" font-weight="700" fill="#1c5b2a">Update servers first,</text>
          <text x="320" y="81" text-anchor="middle" font-size="6.8" fill="#475569">clients later (back-req,</text>
          <text x="320" y="94" text-anchor="middle" font-size="6.8" fill="#475569">fwd-resp compatibility)</text>

          <rect x="432" y="14" width="198" height="92" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.2"/>
          <text x="531" y="33" text-anchor="middle" font-size="8.2" font-weight="700" fill="#8f5600">3. Async Messaging</text>
          <text x="531" y="51" text-anchor="middle" font-size="7" fill="#334155">Kafka, RabbitMQ, Pub/Sub</text>
          <text x="531" y="66" text-anchor="middle" font-size="6.9" font-weight="700" fill="#8f5600">Sender fires &amp; forgets</text>
          <text x="531" y="81" text-anchor="middle" font-size="6.8" fill="#475569">Contract: Schema Registry</text>
          <text x="531" y="94" text-anchor="middle" font-size="6.8" fill="#475569">+ AsyncAPI specs</text>
        </svg>
      </div>

      <ul>
        <li><strong>Code-first vs. contract-first:</strong> FastAPI/Spring Boot often write code first and auto-generate OpenAPI docs; gRPC writes the <code>.proto</code> contract first and generates client/server stubs in multiple languages.</li>
        <li><strong>Versioning external APIs:</strong> External clients cannot be forced to upgrade, so breaking changes live side by side using URL versions (<code>/v2/alerts</code>), HTTP <code>Accept</code> headers, or per-API-key pinned versions.</li>
      </ul>

      <table class="guide-table">
        <tr><th>Feature</th><th>REST + JSON / OpenAPI</th><th>gRPC + Protobuf</th></tr>
        <tr><td><strong>Human readability</strong></td><td>High (curl + browser friendly)</td><td>Binary (needs tooling/decoder)</td></tr>
        <tr><td><strong>Public / external APIs</strong></td><td>De facto standard</td><td>Rare (mostly internal service-to-service)</td></tr>
        <tr><td><strong>Payload size &amp; codegen</strong></td><td>Larger JSON; optional OpenAPI SDKs</td><td>Compact binary; strict generated stubs</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap ("Data Outlives Code"):</strong> Never assume upgrading a service automatically migrates old database rows. Five-year-old records still sit on disk in their old encoding until rewritten lazily (compaction, batch backfill) or dumped into a clean warehouse archive.</div>

      <h4>How to Verify It</h4>
      <pre><code># Diff two OpenAPI or .proto versions in CI before deploying:
# e.g., buf breaking --against '.git#branch=main'</code></pre>
    `,
    tip: "Choose REST + OpenAPI for public/browser APIs and gRPC + Protobuf for tight, polyglot internal microservice contracts.",
    selfCheck: [
      { q: "Why does the phrase 'data outlives code' matter during schema design?", a: "Services replace old code within minutes, while database records written years ago remain on disk in older encodings until explicitly migrated." },
      { q: "When dumping a database snapshot for analytics or archival storage, which schema version is best?", a: "Rewrite consistently using the latest schema (often in Avro object container files or Parquet) since you are copying every row anyway." },
      { q: "How do RESTful APIs differ from direct database queries in access control?", a: "Services encapsulate business rules behind predetermined endpoints instead of exposing arbitrary SQL/query freedom to clients." }
    ]
  },
  {
    chapter: 5,
    level: "advanced",
    title: "5.6 Why RPC != Local Call, Discovery, Meshes & Durable Workflows",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Treating a network call like a local function call ("location transparency") hides timeouts, lost responses, and duplicate retries; workflow engines like Temporal make multi-service steps reliable by logging every RPC call durably.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>RPC</strong> (Remote Procedure Call: calling another process over the network)</span>
        <span class="term-chip">&middot; <strong>Idempotence</strong> (repeating a request produces the same result as running once)</span>
        <span class="term-chip">&middot; <strong>Service mesh</strong> (sidecar proxies handling TLS, routing &amp; observability: Istio, Linkerd)</span>
        <span class="term-chip">&middot; <strong>BPMN</strong> (graphical workflow notation used by Camunda/Orkes)</span>
      </div>

      <h4>5 Ways a Network RPC Differs From a Local Function Call</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 128" width="640" height="128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Local function call predictability versus network RPC ambiguity, timeouts, duplicate retries, latency variance, and type translation">
          <rect x="12" y="14" width="290" height="100" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.2"/>
          <text x="157" y="33" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1c5b2a">Local Function Call</text>
          <text x="26" y="53" font-size="7.3" fill="#334155">&bull; Returns result, throws, or hangs</text>
          <text x="26" y="69" font-size="7.3" fill="#334155">&bull; Nanoseconds, predictable timing</text>
          <text x="26" y="85" font-size="7.3" fill="#334155">&bull; Passes RAM pointers directly</text>
          <text x="26" y="101" font-size="7.3" fill="#334155">&bull; Single language, exact types</text>

          <rect x="318" y="14" width="310" height="100" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
          <text x="473" y="33" text-anchor="middle" font-size="8.6" font-weight="700" fill="#a61b1b">Network Request (RPC / HTTP)</text>
          <text x="332" y="53" font-size="7.3" fill="#7f1d1d">&bull; Timeout = unknown outcome! (did it run?)</text>
          <text x="332" y="69" font-size="7.3" fill="#7f1d1d">&bull; Retries risk DUPLICATES without idempotency</text>
          <text x="332" y="85" font-size="7.3" fill="#7f1d1d">&bull; Wild latency variance (1 ms to 30 s)</text>
          <text x="332" y="101" font-size="7.3" fill="#7f1d1d">&bull; Must encode bytes &amp; translate types (2^53!)</text>
        </svg>
      </div>

      <ul>
        <li><strong>Load balancing &amp; discovery evolution:</strong> Hardware balancers &rarr; software balancers (NGINX, HAProxy) &rarr; DNS (simple, but caching causes stale IPs on fast churn) &rarr; dynamic registries (<strong>etcd, ZooKeeper</strong> with heartbeats) &rarr; <strong>service meshes</strong> (Istio, Linkerd sidecars handling mTLS &amp; tracing).</li>
        <li><strong>Durable execution (Temporal, Restate):</strong> Logs every step/activity result to durable storage (like a WAL). On crash/retry, completed RPCs return cached log outputs instead of re-charging a card! Classic ETL orchestrators (Airflow, Dagster, Prefect) schedule batch pipelines; Camunda/Orkes run BPMN graphs.</li>
      </ul>

      <table class="guide-table">
        <tr><th>Discovery / Routing Tool</th><th>Best For</th><th>Limitation</th></tr>
        <tr><td><strong>DNS</strong></td><td>Stable endpoints across regions</td><td>TTL caching yields stale IPs when pods churn fast</td></tr>
        <tr><td><strong>NGINX / HAProxy</strong></td><td>Simple, reliable HTTP load balancing</td><td>Extra hop; separate from app telemetry</td></tr>
        <tr><td><strong>etcd / ZooKeeper</strong></td><td>Dynamic clusters + shard metadata</td><td>Clients must integrate registry queries</td></tr>
        <tr><td><strong>Service Mesh (Istio/Linkerd)</strong></td><td>Kubernetes mTLS + deep observability</td><td>Operational &amp; sidecar latency complexity</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Non-Deterministic Durable Workflows):</strong> Temporal replays workflow code from the log! Calling <code>Math.random()</code>, live wall-clock time, or reordering activity calls breaks deterministic replay. Always use framework clocks/IDs and version new workflow code separately.</div>

      <h4>How to Verify It</h4>
      <pre><code># Always include an idempotency key on payment / mutation RPCs:
POST /payments   Idempotency-Key: 7c3f8a12-...</code></pre>
    `,
    tip: "Never hide network timeouts behind a fake local method call: design explicit retries, timeouts, and idempotency keys right into every remote API.",
    selfCheck: [
      { q: "When a network RPC times out, why is retrying unsafe without idempotency?", a: "You cannot tell whether the request was lost on the way in or succeeded with only the response lost; retrying can charge or mutate twice." },
      { q: "Why is DNS sometimes awkward for rapidly scaling Kubernetes microservices?", a: "DNS records are aggressively cached across clients and resolvers, leaving callers hitting stale IP addresses of terminated instances." },
      { q: "How does Temporal avoid double-charging a card when re-running a failed workflow?", a: "It logs completed activity outputs durably; on replay, already-finished steps return their logged result instead of calling the payment RPC again." }
    ]
  },
  {
    chapter: 5,
    level: "advanced",
    title: "5.7 Event-Driven Brokers, Actors & Real Encoding Lab",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Asynchronous message brokers (Kafka, RabbitMQ, Pub/Sub) decouple senders from receivers with buffering and fan-out, while distributed actor frameworks (Akka, Orleans, Erlang/OTP) make messaging feel natural because actors already expect unreliable delivery.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Queue</strong> (each message goes to 1 competing consumer)</span>
        <span class="term-chip">&middot; <strong>Topic</strong> (each message fans out to ALL subscribers)</span>
        <span class="term-chip">&middot; <strong>AsyncAPI</strong> (OpenAPI-style contract spec for async messaging)</span>
        <span class="term-chip">&middot; <strong>Actor model</strong> (isolated stateful entities communicating via async messages)</span>
      </div>

      <h4>Queue vs. Topic &amp; Actor Message Flow</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 120" width="640" height="120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Message broker queue delivering to one consumer versus topic fanning out to all subscribers">
          <defs>
            <marker id="c5mbArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#003366"/>
            </marker>
          </defs>
          <!-- Queue -->
          <rect x="12" y="14" width="298" height="92" rx="6" fill="#eef3f8" stroke="#003366" stroke-width="1.2"/>
          <text x="161" y="32" text-anchor="middle" font-size="8.4" font-weight="700" fill="#003366">Named Queue (1 message &#8594; 1 consumer)</text>
          <rect x="26" y="48" width="76" height="32" rx="4" fill="#dbeafe" stroke="#003366"/>
          <text x="64" y="68" text-anchor="middle" font-size="7.4" font-weight="700" fill="#003366">Producer</text>
          <line class="anim-flow" x1="102" y1="64" x2="128" y2="64" stroke="#003366" stroke-width="1.4" marker-end="url(#c5mbArr)"/>
          <rect x="132" y="48" width="68" height="32" rx="4" fill="#fef6df" stroke="#b45309"/>
          <text x="166" y="68" text-anchor="middle" font-size="7.2" font-weight="700" fill="#8f5600">Queue</text>
          <line class="anim-flow" x1="200" y1="56" x2="226" y2="48" stroke="#1c5b2a" stroke-width="1.4" marker-end="url(#c5mbArr)"/>
          <rect x="230" y="38" width="66" height="22" rx="3" fill="#eaf4ec" stroke="#1c5b2a"/>
          <text x="263" y="52" text-anchor="middle" font-size="6.8" font-weight="700" fill="#1c5b2a">Worker A ✓</text>
          <rect x="230" y="68" width="66" height="22" rx="3" fill="#f1f5f9" stroke="#94a3b8"/>
          <text x="263" y="82" text-anchor="middle" font-size="6.8" fill="#64748b">Worker B</text>

          <!-- Topic -->
          <rect x="330" y="14" width="298" height="92" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.2"/>
          <text x="479" y="32" text-anchor="middle" font-size="8.4" font-weight="700" fill="#1c5b2a">Named Topic (1 message &#8594; ALL subscribers)</text>
          <rect x="344" y="48" width="76" height="32" rx="4" fill="#dbeafe" stroke="#003366"/>
          <text x="382" y="68" text-anchor="middle" font-size="7.4" font-weight="700" fill="#003366">Publisher</text>
          <line class="anim-flow" x1="420" y1="64" x2="446" y2="64" stroke="#003366" stroke-width="1.4" marker-end="url(#c5mbArr)"/>
          <rect x="450" y="48" width="68" height="32" rx="4" fill="#fef6df" stroke="#b45309"/>
          <text x="484" y="68" text-anchor="middle" font-size="7.2" font-weight="700" fill="#8f5600">Topic</text>
          <line class="anim-flow" x1="518" y1="56" x2="544" y2="48" stroke="#1c5b2a" stroke-width="1.4" marker-end="url(#c5mbArr)"/>
          <line class="anim-flow" x1="518" y1="72" x2="544" y2="80" stroke="#1c5b2a" stroke-width="1.4" marker-end="url(#c5mbArr)"/>
          <rect x="548" y="38" width="66" height="22" rx="3" fill="#dcfce7" stroke="#1c5b2a"/>
          <text x="581" y="52" text-anchor="middle" font-size="6.8" font-weight="700" fill="#1c5b2a">Sub A ✓</text>
          <rect x="548" y="68" width="66" height="22" rx="3" fill="#dcfce7" stroke="#1c5b2a"/>
          <text x="581" y="82" text-anchor="middle" font-size="6.8" font-weight="700" fill="#1c5b2a">Sub B ✓</text>
        </svg>
      </div>

      <ul>
        <li><strong>Why brokers beat direct RPC for decoupling:</strong> Buffers spikes when consumers lag, redelivers after crashes, removes direct service discovery, fans out to multiple subscribers, and keeps senders independent.</li>
        <li><strong>Brokers &amp; retention:</strong> RabbitMQ, ActiveMQ, NATS, Redpanda, Apache Kafka, Kinesis, Azure Service Bus, and Pub/Sub. Some delete messages right after consumption; log-based brokers like Kafka can retain events indefinitely for event sourcing.</li>
        <li><strong>Why actors tolerate location transparency better than RPC:</strong> Even local actors communicate via asynchronous messages that can fail or arrive later, so moving actors across nodes fits the mental model far better (still needs forward/backward compatible encoding for rolling upgrades!).</li>
      </ul>

      <table class="guide-table">
        <tr><th>Lab Check (<code>notes/ch05-encoding-lab.mjs</code>)</th><th>Measured Output</th><th>Lesson</th></tr>
        <tr><td>Minified JSON vs. MessagePack</td><td><code>77 B</code> vs <code>62 B</code> (<code>-19%</code>)</td><td>Keeping field names limits savings</td></tr>
        <tr><td>Protobuf-style vs. Avro-style</td><td><code>34 B</code> (<code>-56%</code>) vs <code>32 B</code> (<code>-58%</code>)</td><td>Schemas cut size over half</td></tr>
        <tr><td>Single tiny JSON + gzip</td><td><code>95 B</code> (bigger than raw!)</td><td>Gzip headers hurt tiny payloads</td></tr>
        <tr><td>Base64 on 256 B binary</td><td><code>344 B</code> (<code>+34%</code>)</td><td>Text wrappers add ~1/3 bloat</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Republishing Brokers Dropping Unknown Fields):</strong> Just like database read-modify-write, an older consumer that decodes a message and republishes it to a downstream topic can silently strip new fields unless unknown fields are preserved.</div>

      <h4>How to Verify It</h4>
      <pre><code>node /Users/karthik/dev/ddia2/notes/ch05-encoding-lab.mjs</code></pre>
    `,
    tip: "Pair Kafka/brokers with a Schema Registry and AsyncAPI specs: bytes move asynchronously, so schema bugs discovered at runtime are harder to roll back than synchronous HTTP errors.",
    selfCheck: [
      { q: "What is the key delivery difference between a message queue and a pub/sub topic?", a: "A queue delivers each message to one competing consumer; a topic fans out a copy of each message to every subscriber." },
      { q: "Why does location transparency fit distributed actor frameworks better than classic RPC?", a: "Actors already assume asynchronous message passing where delivery can be delayed or lost, even inside a single process." },
      { q: "Why did gzipping a single 77-byte JSON alert inflate it to 95 bytes in our local lab?", a: "Compression framing headers and checksums outweigh any savings on a tiny 1-record payload; compression shines on batches or larger docs." }
    ]
  },
  {
    chapter: 6,
    level: "beginner",
    title: "6.1 Why Replicate? Backups vs. Replication &amp; Single-Leader Basics",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Replication keeps live copies of the same data on multiple networked machines for lower latency, higher availability, and read scale; single-leader replication sends every write to one leader node that streams changes to read-only followers.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Replica</strong> (node holding a copy of the dataset)</span>
        <span class="term-chip">&middot; <strong>Leader / Follower</strong> (primary accepting writes vs. read-only standby copies)</span>
        <span class="term-chip">&middot; <strong>Semisynchronous</strong> (1 sync follower + remaining async followers)</span>
        <span class="term-chip">&middot; <strong>LSN / GTID</strong> (exact log position tagging a follower snapshot)</span>
        <span class="term-chip">&middot; <strong>ZDA</strong> (Zero-Disk Architecture: persist straight to object storage, disk/RAM as cache only)</span>
      </div>

      <h4>Single-Leader Replication: Sync vs. Async Follower</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 156" width="640" height="156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Single-leader replication showing a client writing to the leader, synchronous ACK wait from follower 1 before responding, and asynchronous background copy to follower 2">
          <defs>
            <marker id="c6a1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#003366"/>
            </marker>
            <marker id="c6a2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#1c5b2a"/>
            </marker>
          </defs>
          <rect x="14" y="54" width="96" height="46" rx="6" fill="#eef3f8" stroke="#003366" stroke-width="1.3"/>
          <text x="62" y="75" text-anchor="middle" font-size="8" font-weight="700" fill="#003366">Client App</text>
          <text x="62" y="88" text-anchor="middle" font-size="6.8" fill="#334155">W post alert</text>

          <line class="anim-flow" x1="110" y1="77" x2="178" y2="77" stroke="#003366" stroke-width="1.5" marker-end="url(#c6a1)"/>

          <rect x="182" y="42" width="136" height="70" rx="6" fill="#003366"/>
          <text x="250" y="68" text-anchor="middle" font-size="8.6" font-weight="700" fill="#fcba19">Leader (Primary)</text>
          <text x="250" y="83" text-anchor="middle" font-size="7" fill="#fff">Accepts ALL writes</text>
          <text x="250" y="96" text-anchor="middle" font-size="6.7" fill="#cbd5e1">Assigns log order (LSN)</text>

          <!-- Sync follower -->
          <line class="anim-flow" x1="318" y1="60" x2="404" y2="40" stroke="#1c5b2a" stroke-width="1.5" marker-end="url(#c6a2)"/>
          <rect x="408" y="14" width="218" height="52" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.3"/>
          <text x="517" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#1c5b2a">Follower 1 (SYNC)</text>
          <text x="517" y="48" text-anchor="middle" font-size="6.9" fill="#1c5b2a">Leader waits for ACK &#8594; zero loss on crash</text>
          <text x="517" y="59" text-anchor="middle" font-size="6.4" fill="#334155">(blocks writes if Follower 1 hangs!)</text>

          <!-- Async follower -->
          <line class="anim-flow" x1="318" y1="94" x2="404" y2="114" stroke="#b45309" stroke-width="1.5" stroke-dasharray="4 2" marker-end="url(#c6a1)"/>
          <rect x="408" y="88" width="218" height="52" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.3"/>
          <text x="517" y="108" text-anchor="middle" font-size="8" font-weight="700" fill="#8f5600">Follower 2 (ASYNC)</text>
          <text x="517" y="122" text-anchor="middle" font-size="6.9" fill="#8f5600">No ACK wait &#8594; low write latency</text>
          <text x="517" y="133" text-anchor="middle" font-size="6.4" fill="#334155">(may lag behind; may lose recent writes)</text>
        </svg>
      </div>

      <ul>
        <li><strong>Why backups are still mandatory:</strong> Replication copies mistakes immediately (a rogue <code>DELETE</code> wipes every replica!). Backups preserve immutable past snapshots so you can travel back in time.</li>
        <li><strong>Adding a new follower without downtime:</strong> (1) Take a consistent snapshot tagged with its exact log position (Postgres <strong>LSN</strong>, MySQL <strong>binlog / GTID</strong>), (2) copy it over, (3) replay changes after that LSN until caught up.</li>
        <li><strong>2nd Edition shift: Object-storage-backed &amp; Zero-Disk Databases (ZDA):</strong> Cloud stores (S3, GCS) offer multi-zone durability and conditional writes (compare-and-set / CAS) for leader election. Systems like <strong>SlateDB</strong>, <strong>Turbopuffer</strong>, <strong>WarpStream</strong>, and <strong>Bufstream</strong> persist data straight to object storage and treat local SSD/RAM purely as caches (trading higher raw latency and per-API call fees for simpler operations).</li>
      </ul>

      <table class="guide-table">
        <tr><th>Mode</th><th>Durability on Leader Loss</th><th>Write Availability</th><th>Used In Practice</th></tr>
        <tr><td><strong>All Synchronous</strong></td><td>Zero lost writes</td><td>One dead node stops ALL writes</td><td>Impractical</td></tr>
        <tr><td><strong>Semisynchronous</strong></td><td>Zero lost writes (2+ copies)</td><td>Promotes another follower if sync dies</td><td>Common balanced HA</td></tr>
        <tr><td><strong>Fully Asynchronous</strong></td><td>Recent unreplicated writes lost</td><td>Leader writes even if all followers lag</td><td>Read scaling / cross-region</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Confusing Replication With Backups):</strong> If an engineer runs <code>DROP TABLE alerts</code> or deploys a bad batch delete, replication faithfully deletes that data across every single follower in milliseconds! Always keep point-in-time backups in separate object storage (e.g., WAL-G, Litestream).</div>

      <h4>How to Verify It</h4>
      <pre><code>-- Live Postgres primary: inspect followers, sync_state, and exact byte lag:
SELECT application_name, state, sync_state,
       pg_wal_lsn_diff(pg_current_wal_lsn(), replay_lsn) AS lag_bytes
FROM pg_stat_replication;</code></pre>
    `,
    tip: "Semisynchronous replication (leader + 1 sync follower, rest async) guarantees at least two up-to-date copies without halting writes whenever a single read replica restarts.",
    selfCheck: [
      { q: "Why can't replication replace regular backups?", a: "Replication immediately propagates accidental deletes or corrupt updates to every copy; only historical snapshots let you restore past state." },
      { q: "Why isn't making ALL followers synchronous realistic in production?", a: "If any single follower crashes or hangs on a network hiccup, the leader must block every write until it recovers, turning one fault into a full outage." },
      { q: "How do Zero-Disk Architectures (like SlateDB or WarpStream) simplify replication?", a: "They persist state directly to durable cloud object storage (using conditional writes for coordination) and treat node disks purely as disposable caches." }
    ]
  },
  {
    chapter: 6,
    level: "intermediate",
    title: "6.2 Node Outages, Failover, Split Brain &amp; Fencing",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Recovering a crashed follower is easy (replay missed log entries from its last LSN), but replacing a failed leader (<em>failover</em>) risks lost writes, reused primary keys, and two nodes thinking they are both leader (<em>split brain</em>).</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Catch-up recovery</strong> (follower replays log entries since its last committed LSN)</span>
        <span class="term-chip">&middot; <strong>Failover</strong> (promoting a follower to leader and rerouting writes)</span>
        <span class="term-chip">&middot; <strong>Split brain</strong> (two leaders accepting conflicting writes simultaneously)</span>
        <span class="term-chip">&middot; <strong>Fencing</strong> (stopping or isolating the old leader so it cannot keep writing)</span>
      </div>

      <h4>Real Failover Hazard: Auto-Increment PK Reuse + Redis Leak</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 132" width="640" height="132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Async failover hazard where old leader assigns id=101 in MySQL and Redis, crashes before replicating, promoted follower reuses id=101 for Patient B, causing Redis cross-patient leak">
          <defs>
            <marker id="c6b1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#a61b1b"/>
            </marker>
          </defs>
          <rect x="10" y="16" width="144" height="80" rx="6" fill="#eef3f8" stroke="#003366" stroke-width="1.2"/>
          <text x="82" y="36" text-anchor="middle" font-size="7.8" font-weight="700" fill="#003366">1. Old Leader</text>
          <text x="82" y="52" text-anchor="middle" font-size="7" fill="#151412">INSERT Patient A</text>
          <text x="82" y="66" text-anchor="middle" font-size="7" font-weight="700" fill="#003366">id = 101</text>
          <text x="82" y="82" text-anchor="middle" font-size="6.5" fill="#a61b1b">Crashes before sync!</text>

          <line class="anim-flow" x1="154" y1="56" x2="184" y2="56" stroke="#a61b1b" stroke-width="1.4" marker-end="url(#c6b1)"/>

          <rect x="188" y="16" width="144" height="80" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.2"/>
          <text x="260" y="36" text-anchor="middle" font-size="7.8" font-weight="700" fill="#8f5600">2. Redis Cache</text>
          <text x="260" y="56" text-anchor="middle" font-size="7" fill="#8f5600">key: <tspan font-weight="700">101</tspan></text>
          <text x="260" y="72" text-anchor="middle" font-size="6.6" fill="#334155">"Patient A private lab"</text>

          <line class="anim-flow" x1="332" y1="56" x2="362" y2="56" stroke="#a61b1b" stroke-width="1.4" marker-end="url(#c6b1)"/>

          <rect x="366" y="16" width="264" height="80" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.4"/>
          <text x="498" y="36" text-anchor="middle" font-size="7.8" font-weight="700" fill="#a61b1b">3. Promoted Follower (Lagging at id=100)</text>
          <text x="498" y="53" text-anchor="middle" font-size="7" fill="#7f1d1d">Inserts Patient B &#8594; reuses <tspan font-weight="700">id = 101</tspan></text>
          <text x="498" y="70" text-anchor="middle" font-size="7" font-weight="700" fill="#a61b1b">Reads Redis[101] &#8594; LEAKS Patient A's report!</text>
          <text x="498" y="84" text-anchor="middle" font-size="6.4" fill="#7f1d1d">(Same failure class as GitHub's classic MySQL/Redis outage)</text>

          <text x="320" y="117" text-anchor="middle" font-size="7.1" fill="#475569">Lab proof (ch06-replication-lab.mjs Exp 4): discarding unreplicated async writes breaks external systems sharing auto-increment IDs.</text>
        </svg>
      </div>

      <ul>
        <li><strong>Three steps of automatic failover:</strong> (1) Detect leader failure via timeout (no foolproof way to distinguish crash vs. slow network!), (2) elect the most up-to-date follower (highest LSN), (3) reconfigure clients and force any returning old leader to step down.</li>
        <li><strong>The timeout dilemma:</strong> Too long means slow recovery; too short triggers unnecessary failovers during transient CPU/GC/network spikes, making an overload worse!</li>
        <li><strong>Follower disk risk:</strong> If a follower stays down for days, the leader must either hold huge WAL files (risking disk-full!) or drop them (forcing the returning follower to restore from backup).</li>
      </ul>

      <table class="guide-table">
        <tr><th>Failover Risk</th><th>Why It Happens</th><th>Mitigation</th></tr>
        <tr><td><strong>Lost committed writes</strong></td><td>Async follower promoted before catching up</td><td>Semisync replication or consensus (Raft)</td></tr>
        <tr><td><strong>External ID reuse leak</strong></td><td>DB counter rolls back while Redis/Kafka kept ID</td><td>Use UUIDs/ULIDs or avoid discarding writes</td></tr>
        <tr><td><strong>Split brain</strong></td><td>Network partition leaves two active leaders</td><td>Majority election + fencing tokens</td></tr>
        <tr><td><strong>Manual vs. auto failover</strong></td><td>Auto failover can misfire under transient load</td><td>Some ops teams still prefer manual promotion</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Unchecked Auto-Shutdown Fencing):</strong> Poorly designed "shut down if two leaders exist" scripts can accidentally shut down <em>both</em> leaders during a partition, turning a split-brain risk into 100% downtime.</div>

      <h4>How to Verify It</h4>
      <pre><code>node /Users/karthik/dev/ddia2/notes/ch06-replication-lab.mjs  # see Exp 4 live!</code></pre>
    `,
    tip: "Avoid leaking sequential DB auto-increment primary keys into external caches when using async failover; prefer globally unique IDs or synchronous/consensus replication.",
    selfCheck: [
      { q: "Why is choosing the failover leader-timeout threshold always a painful trade-off?", a: "Too long delays recovery during real outages; too short causes unnecessary failovers during brief network hiccups or GC spikes, worsening overload." },
      { q: "How did promoting a lagging async MySQL follower cause private data disclosure via Redis?", a: "The new leader reused auto-increment primary keys that the crashed old leader had already written into Redis for different users." },
      { q: "What is fencing in leader failover?", a: "A safety mechanism that isolates, revokes permissions from, or shuts down an old leader so split-brain writes cannot corrupt data." }
    ]
  },
  {
    chapter: 6,
    level: "intermediate",
    title: "6.3 Replication Logs: Statement vs. WAL Shipping vs. Logical",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Databases copy changes to followers in three ways: raw SQL statements (fragile with <code>NOW()</code>/<code>RAND()</code>), low-level disk-byte WAL shipping (fast, tightly coupled to one version), or row-level logical logs (decoupled, great for zero-downtime upgrades and CDC!).</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Statement-based</strong> (forwards raw <code>INSERT/UPDATE/DELETE</code> SQL text)</span>
        <span class="term-chip">&middot; <strong>WAL shipping</strong> (physical byte-offset changes to B-tree/heap disk blocks)</span>
        <span class="term-chip">&middot; <strong>Logical (row-based)</strong> (decoupled row insert/update/delete events)</span>
        <span class="term-chip">&middot; <strong>CDC</strong> (Change Data Capture: streaming logical row events to Kafka/warehouses)</span>
      </div>

      <h4>Comparing What Actually Crosses the Wire</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 120" width="640" height="120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparing statement-based SQL text, physical WAL byte offsets, and logical row-based JSON-like change events">
          <rect x="10" y="14" width="198" height="92" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
          <text x="109" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#a61b1b">1. Statement-Based</text>
          <text x="109" y="54" text-anchor="middle" font-size="6.8" fill="#7f1d1d">"UPDATE alerts SET ts=NOW()"</text>
          <text x="109" y="72" text-anchor="middle" font-size="6.7" fill="#334155">Breaks on NOW(), RAND(),</text>
          <text x="109" y="85" text-anchor="middle" font-size="6.7" fill="#334155">triggers, ordering &amp; UDFs</text>
          <text x="109" y="99" text-anchor="middle" font-size="6.3" font-weight="700" fill="#a61b1b">Compact, fragile</text>

          <rect x="221" y="14" width="198" height="92" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.2"/>
          <text x="320" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#8f5600">2. Physical WAL Shipping</text>
          <text x="320" y="54" text-anchor="middle" font-size="6.8" fill="#8f5600">"Page 4812, offset 96: 0x3F.."</text>
          <text x="320" y="72" text-anchor="middle" font-size="6.7" fill="#334155">Tied to exact disk format</text>
          <text x="320" y="85" text-anchor="middle" font-size="6.7" fill="#334155">&amp; exact DB major version</text>
          <text x="320" y="99" text-anchor="middle" font-size="6.3" font-weight="700" fill="#8f5600">Zero-downtime upgrade: HARD</text>

          <rect x="432" y="14" width="198" height="92" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.3"/>
          <text x="531" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#1c5b2a">3. Logical (Row-Based)</text>
          <text x="531" y="54" text-anchor="middle" font-size="6.8" fill="#1c5b2a">"UPD id=42 status='ACK'"</text>
          <text x="531" y="72" text-anchor="middle" font-size="6.7" fill="#334155">Decoupled from storage bytes;</text>
          <text x="531" y="85" text-anchor="middle" font-size="6.7" fill="#334155">supports cross-version &amp; CDC</text>
          <text x="531" y="99" text-anchor="middle" font-size="6.3" font-weight="700" fill="#1c5b2a">Zero-downtime upgrade: YES</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Method</th><th>Examples</th><th>Rolling Major Upgrade?</th><th>External CDC Friendly?</th></tr>
        <tr><td><strong>Statement-based</strong></td><td>Old MySQL &lt;5.1, VoltDB (deterministic)</td><td>Sometimes</td><td>Poor</td></tr>
        <tr><td><strong>Physical WAL</strong></td><td>PostgreSQL streaming, Oracle</td><td>No (same binary format)</td><td>No (raw block bytes)</td></tr>
        <tr><td><strong>Logical (row)</strong></td><td>MySQL binlog (row), Postgres logical</td><td><strong>Yes</strong></td><td><strong>Yes</strong> (Debezium, warehouses)</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Nondeterministic Functions in Statement Logs):</strong> Writing <code>UPDATE t SET created_at = NOW()</code> or <code>RAND()</code> under raw statement replication assigns <em>different</em> values on leader vs. follower! Databases either replace them with fixed literals at log time or switch to row-based logical logs.</div>

      <h4>How to Verify It</h4>
      <pre><code>-- Inspect Postgres WAL mode (set 'logical' for CDC or zero-downtime upgrades):
SHOW wal_level;</code></pre>
    `,
    tip: "Choose logical replication whenever you need rolling major-version database upgrades or downstream Change Data Capture into Kafka or analytics warehouses.",
    selfCheck: [
      { q: "Why does physical WAL shipping block running a newer Postgres major version on followers while the leader stays on the old version?", a: "Physical WAL logs exact byte-level disk block changes, tightly coupling the replication stream to the storage engine's internal binary layout." },
      { q: "What information does a logical replication log record contain for a DELETE when a table has a primary key vs. when it does not?", a: "With a PK it logs just the primary key; without one it must log the old values of all columns to uniquely identify the deleted row." },
      { q: "Why do systems like VoltDB make statement-based replication safe?", a: "They restrict transactions to be strictly deterministic and execute them in a fixed total order (state machine replication)." }
    ]
  },
  {
    chapter: 6,
    level: "intermediate",
    title: "6.4 Replication Lag Anomalies: Read-After-Write, Monotonic &amp; Prefix",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> "Eventual consistency" gives zero promise about <em>how soon</em> async followers catch up, creating three jarring user bugs: your own write vanishes, time seems to jump backward, or an answer arrives before the question!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Read-after-write</strong> (user always sees their own submitted edits on reload)</span>
        <span class="term-chip">&middot; <strong>Monotonic reads</strong> (user never sees older state after observing newer state)</span>
        <span class="term-chip">&middot; <strong>Consistent prefix</strong> (causally ordered writes stay in the same order when read)</span>
        <span class="term-chip">&middot; <strong>Region vs. Zone</strong> (region = geographic area; zone = independent datacenter inside it)</span>
      </div>

      <h4>The Three Classic Lag Anomalies</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 124" width="640" height="124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three replication lag anomalies: read-after-write miss, monotonic reads going backward in time, and consistent prefix showing an answer before the question">
          <rect x="10" y="14" width="198" height="96" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
          <text x="109" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#a61b1b">1. Read-After-Write</text>
          <text x="109" y="53" text-anchor="middle" font-size="6.8" fill="#151412">W leader: CODE_BLUE (v2)</text>
          <text x="109" y="67" text-anchor="middle" font-size="6.8" fill="#a61b1b">R stale follower: null (v1)</text>
          <text x="109" y="85" text-anchor="middle" font-size="6.5" fill="#334155">Fix: read own edits / 1 min</text>
          <text x="109" y="98" text-anchor="middle" font-size="6.5" font-weight="700" fill="#003366">from leader or >= write LSN</text>

          <rect x="221" y="14" width="198" height="96" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.2"/>
          <text x="320" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#8f5600">2. Monotonic Reads</text>
          <text x="320" y="53" text-anchor="middle" font-size="6.8" fill="#151412">R1 fresh follower: sees alert</text>
          <text x="320" y="67" text-anchor="middle" font-size="6.8" fill="#8f5600">R2 lagging follower: vanishes!</text>
          <text x="320" y="85" text-anchor="middle" font-size="6.5" fill="#334155">Fix: pin each user to 1</text>
          <text x="320" y="98" text-anchor="middle" font-size="6.5" font-weight="700" fill="#003366">replica (hash user_id)</text>

          <rect x="432" y="14" width="198" height="96" rx="6" fill="#eef3f8" stroke="#003366" stroke-width="1.2"/>
          <text x="531" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#003366">3. Consistent Prefix</text>
          <text x="531" y="53" text-anchor="middle" font-size="6.8" fill="#151412">Shard B fast: "Yes, send ICU!"</text>
          <text x="531" y="67" text-anchor="middle" font-size="6.8" fill="#003366">Shard A slow: "Need backup?"</text>
          <text x="531" y="85" text-anchor="middle" font-size="6.5" fill="#334155">Fix: co-locate causal writes</text>
          <text x="531" y="98" text-anchor="middle" font-size="6.5" font-weight="700" fill="#003366">on 1 shard or track deps</text>
        </svg>
      </div>

      <ul>
        <li><strong>Cross-device &amp; multi-region wrinkle:</strong> Remembering "last write timestamp" on one browser tab fails when the same user switches to mobile cellular data (different device + maybe routed to a different region!). Centralize metadata or route all of that user's requests to the leader region.</li>
        <li><strong>Zones vs. Regions:</strong> Availability Zones inside one region have low enough latency to act like one location (surviving a datacenter outage). Surviving a <em>regional</em> outage requires cross-region replication (higher latency + egress bills).</li>
        <li><strong>NewSQL note:</strong> Modern distributed SQL databases offer strong consistency (linearizability + ACID) at scale, sparing app code from tricky manual lag workarounds.</li>
      </ul>

      <table class="guide-table">
        <tr><th>Guarantee</th><th>Stronger Than Eventual?</th><th>Cross-User Promise?</th></tr>
        <tr><td><strong>Read-after-write</strong></td><td>Yes</td><td>No (own writes only)</td></tr>
        <tr><td><strong>Monotonic reads</strong></td><td>Yes</td><td>No (no moving backward per user)</td></tr>
        <tr><td><strong>Consistent prefix</strong></td><td>Yes</td><td>Orders causally linked writes</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Pretending Async Is Sync):</strong> Assuming replication lag stays under 50 ms forever leads to baffling phantom-data bugs during traffic bursts or follower restarts. Design explicitly for minutes of lag!</div>

      <h4>How to Verify It</h4>
      <pre><code>node /Users/karthik/dev/ddia2/notes/ch06-replication-lab.mjs  # see Exp 2 live!</code></pre>
    `,
    tip: "Hash each user ID to a sticky replica for monotonic reads, and route reads to the leader (or wait for >= client write LSN) right after that user submits a write.",
    selfCheck: [
      { q: "What is the exact difference between read-after-write and monotonic reads?", a: "Read-after-write ensures you immediately see your own updates; monotonic reads ensure subsequent reads never travel backward to older data (even updates made by others)." },
      { q: "Why does cross-device read-after-write break if the browser stores lastWriteLSN in localStorage?", a: "The user's mobile phone cannot read the laptop's localStorage and may even hit a completely different geographic region." },
      { q: "Which anomaly occurs when causally linked messages across different shards replicate at different speeds?", a: "A consistent-prefix violation: an observer sees the reply before the question that triggered it." }
    ]
  },
  {
    chapter: 6,
    level: "hard",
    title: "6.5 Multi-Leader Replication, Topologies &amp; Sync Engines (Local-First)",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Multi-leader replication lets multiple nodes accept writes independently (e.g., one leader per cloud region, or every user's offline laptop/phone via a <strong>sync engine</strong>), hiding network latency and surviving partitions at the cost of write conflicts.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Topology</strong> (communication graph: circular, star, or all-to-all)</span>
        <span class="term-chip">&middot; <strong>Sync engine</strong> (client library syncing local DB replicas in background)</span>
        <span class="term-chip">&middot; <strong>Offline-first</strong> (works smoothly with zero internet; offline = long lag)</span>
        <span class="term-chip">&middot; <strong>Local-first</strong> (offline-first + open sync protocol; survives vendor shutdown, e.g. Git)</span>
      </div>

      <h4>Multi-Leader Topologies (Circular vs. Star vs. All-to-All)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 124" width="640" height="124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparing circular topology, star topology, and all-to-all multi-leader topology">
          <!-- Circular -->
          <rect x="10" y="12" width="198" height="100" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.2"/>
          <text x="109" y="29" text-anchor="middle" font-size="8" font-weight="700" fill="#8f5600">Circular</text>
          <circle cx="109" cy="48" r="10" fill="#fff" stroke="#b45309"/><text x="109" y="51" text-anchor="middle" font-size="7" font-weight="700" fill="#8f5600">1</text>
          <circle cx="145" cy="78" r="10" fill="#fff" stroke="#b45309"/><text x="145" y="81" text-anchor="middle" font-size="7" font-weight="700" fill="#8f5600">2</text>
          <circle cx="73" cy="78" r="10" fill="#fff" stroke="#b45309"/><text x="73" y="81" text-anchor="middle" font-size="7" font-weight="700" fill="#8f5600">3</text>
          <line x1="117" y1="54" x2="137" y2="71" stroke="#b45309" stroke-width="1.3"/>
          <line x1="135" y1="78" x2="83" y2="78" stroke="#b45309" stroke-width="1.3"/>
          <line x1="81" y1="71" x2="101" y2="54" stroke="#b45309" stroke-width="1.3"/>
          <text x="109" y="102" text-anchor="middle" font-size="6.4" fill="#7f1d1d">1 dead node breaks ring</text>

          <!-- Star -->
          <rect x="221" y="12" width="198" height="100" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.2"/>
          <text x="320" y="29" text-anchor="middle" font-size="8" font-weight="700" fill="#8f5600">Star (Tree)</text>
          <circle cx="320" cy="64" r="11" fill="#003366"/><text x="320" y="67" text-anchor="middle" font-size="7" font-weight="700" fill="#fcba19">1</text>
          <circle cx="272" cy="52" r="9" fill="#fff" stroke="#b45309"/><text x="272" y="55" text-anchor="middle" font-size="6.8" fill="#8f5600">2</text>
          <circle cx="368" cy="52" r="9" fill="#fff" stroke="#b45309"/><text x="368" y="55" text-anchor="middle" font-size="6.8" fill="#8f5600">3</text>
          <circle cx="320" cy="88" r="9" fill="#fff" stroke="#b45309"/><text x="320" y="91" text-anchor="middle" font-size="6.8" fill="#8f5600">4</text>
          <line x1="281" y1="54" x2="309" y2="62" stroke="#b45309" stroke-width="1.2"/>
          <line x1="359" y1="54" x2="331" y2="62" stroke="#b45309" stroke-width="1.2"/>
          <line x1="320" y1="77" x2="320" y2="75" stroke="#b45309" stroke-width="1.2"/>
          <text x="320" y="103" text-anchor="middle" font-size="6.4" fill="#7f1d1d">Dead root blocks everyone</text>

          <!-- All-to-all -->
          <rect x="432" y="12" width="198" height="100" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.3"/>
          <text x="531" y="29" text-anchor="middle" font-size="8" font-weight="700" fill="#1c5b2a">All-to-All</text>
          <circle cx="531" cy="48" r="10" fill="#fff" stroke="#1c5b2a"/><text x="531" y="51" text-anchor="middle" font-size="7" font-weight="700" fill="#1c5b2a">1</text>
          <circle cx="567" cy="78" r="10" fill="#fff" stroke="#1c5b2a"/><text x="567" y="81" text-anchor="middle" font-size="7" font-weight="700" fill="#1c5b2a">2</text>
          <circle cx="495" cy="78" r="10" fill="#fff" stroke="#1c5b2a"/><text x="495" y="81" text-anchor="middle" font-size="7" font-weight="700" fill="#1c5b2a">3</text>
          <line x1="539" y1="54" x2="559" y2="71" stroke="#1c5b2a" stroke-width="1.3"/>
          <line x1="557" y1="78" x2="505" y2="78" stroke="#1c5b2a" stroke-width="1.3"/>
          <line x1="503" y1="71" x2="523" y2="54" stroke="#1c5b2a" stroke-width="1.3"/>
          <text x="531" y="102" text-anchor="middle" font-size="6.4" fill="#1c5b2a">Resilient, but messages overtake!</text>
        </svg>
      </div>

      <ul>
        <li><strong>Loop prevention:</strong> In circular/star setups, tag every write with the list of node IDs it has traversed so a node ignores any change already carrying its own ID.</li>
        <li><strong>Causal overtaking in all-to-all:</strong> Leader 1 sends <code>INSERT</code>, Leader 3 sends <code>UPDATE</code>, and faster links deliver the <code>UPDATE</code> to Leader 2 <em>before</em> the <code>INSERT</code>! Wall-clock timestamps cannot fix this safely; use version vectors (Section 6.8).</li>
        <li><strong>Sync engines (Google Docs, Figma, Linear, PouchDB, Automerge, Yjs):</strong> Keeping state locally enables instant <strong>16 ms</strong> (60 Hz) UI response and offline work, without fragile per-click RPC error handling. Best when a user's working set fits locally (not an entire e-commerce catalog!).</li>
      </ul>

      <table class="guide-table">
        <tr><th>Constraint / Need</th><th>Single-Leader</th><th>Multi-Leader (Async)</th></tr>
        <tr><td><strong>Unique usernames / non-negative balance</strong></td><td><strong>Yes</strong> (1 ordering point)</td><td>No (two leaders can both approve!)</td></tr>
        <tr><td><strong>Local writes across 3 continents</strong></td><td>Slow cross-region RTT</td><td><strong>Fast</strong> local-region writes</td></tr>
        <tr><td><strong>Single-region deployment</strong></td><td><strong>Preferred</strong></td><td>Rarely worth the complexity</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Synchronous Multi-Leader):</strong> Making multi-leader replication synchronous across two nodes stops writes whenever the link drops, losing the main benefit of multi-leader while keeping extra complexity!</div>

      <h4>How to Verify It</h4>
      <pre><code># Ask one design question before adopting multi-leader:
# "Can two leaders independently accept writes that violate a business invariant
#  (unique username, room double-booking, bank overdraft)?" If yes, keep 1 leader!</code></pre>
    `,
    tip: "Never enable server-side multi-leader replication inside a single region: reserve it for geo-distributed low-latency writes or offline-first/local-first client sync engines.",
    selfCheck: [
      { q: "How do circular and star multi-leader topologies prevent infinite replication loops?", a: "Each write carries the IDs of all nodes it has passed through; a node ignores any incoming write already tagged with its own ID." },
      { q: "Why can all-to-all multi-leader replication still deliver an UPDATE before its INSERT?", a: "Because different network links run at different speeds, letting a downstream update overtake the original insert along a faster path." },
      { q: "What distinguishes local-first software from ordinary offline-first software?", a: "Local-first also uses an open sync protocol so your data continues working even if the original software vendor shuts down its cloud service (like Git)." }
    ]
  },
  {
    chapter: 6,
    level: "hard",
    title: "6.6 Conflict Resolution: LWW, Siblings, OT &amp; CRDTs",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Two writes are <em>concurrent</em> whenever neither knew about the other (even hours apart offline!). You can avoid conflicts (home region), silently drop losers (LWW), keep <em>siblings</em> for humans, or auto-merge safely using <strong>CRDTs</strong> or <strong>OT</strong>.</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>LWW</strong> (Last Write Wins: greatest timestamp wins; concurrent losers silently dropped)</span>
        <span class="term-chip">&middot; <strong>Siblings</strong> (multiple concurrent versions kept side by side until merged)</span>
        <span class="term-chip">&middot; <strong>OT</strong> (Operational Transformation: adjusts edit indexes, e.g. Google Docs)</span>
        <span class="term-chip">&middot; <strong>CRDT</strong> (Conflict-Free Replicated Data Type: unique element IDs, e.g. Automerge, Yjs, Riak)</span>
        <span class="term-chip">&middot; <strong>SEC</strong> (Strong Eventual Consistency: eventual + guaranteed convergence)</span>
      </div>

      <h4>Merging Concurrent Text Edits (<code>"ice"</code> &rarr; <code>"nice!"</code>)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 128" width="640" height="128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparing OT index transformation shifting exclamation insert from index 3 to 4 versus CRDT immutable character IDs attaching exclamation after ID 3A">
          <!-- OT -->
          <rect x="10" y="14" width="300" height="100" rx="6" fill="#eef3f8" stroke="#003366" stroke-width="1.3"/>
          <text x="160" y="34" text-anchor="middle" font-size="8.2" font-weight="700" fill="#003366">OT (Index Transform · e.g. Google Docs)</text>
          <text x="160" y="53" text-anchor="middle" font-size="7" fill="#151412">Replica A: insert 'n' at index <tspan font-weight="700">0</tspan> &#8594; "nice"</text>
          <text x="160" y="69" text-anchor="middle" font-size="7" fill="#151412">Replica B: insert '!' at index <tspan font-weight="700">3</tspan> &#8594; "ice!"</text>
          <text x="160" y="88" text-anchor="middle" font-size="6.9" font-weight="700" fill="#a61b1b">Naive merge = "nic!e" (WRONG!)</text>
          <text x="160" y="103" text-anchor="middle" font-size="7" font-weight="700" fill="#1c5b2a">Transform idx 3 &#8594; 4 &rArr; "nice!"</text>

          <!-- CRDT -->
          <rect x="330" y="14" width="300" height="100" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.3"/>
          <text x="480" y="34" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1c5b2a">CRDT (Immutable IDs · Automerge / Yjs)</text>
          <text x="480" y="53" text-anchor="middle" font-size="7" fill="#151412">Base: i(1A) c(2A) e(3A)</text>
          <text x="480" y="69" text-anchor="middle" font-size="7" fill="#151412">A: insert n(4A) after <tspan font-weight="700">nil</tspan></text>
          <text x="480" y="85" text-anchor="middle" font-size="7" fill="#151412">B: insert !(4B) after <tspan font-weight="700">3A</tspan></text>
          <text x="480" y="103" text-anchor="middle" font-size="7" font-weight="700" fill="#1c5b2a">No transform needed &rArr; "nice!"</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Strategy</th><th>Data Loss?</th><th>Main Catch</th></tr>
        <tr><td><strong>Conflict avoidance</strong> (1 home leader)</td><td>None</td><td>Breaks if user moves / region fails over</td></tr>
        <tr><td><strong>LWW</strong> (greatest wall-clock timestamp)</td><td><strong>Yes (silent!)</strong></td><td>Sensitive to clock skew (Exp 3: 5 ms lost update!)</td></tr>
        <tr><td><strong>Manual siblings</strong> (CouchDB)</td><td>None</td><td>App API changes; naive set-union resurrects deleted cart items!</td></tr>
        <tr><td><strong>CRDT / OT</strong> (automatic merge)</td><td>None (preserves intent)</td><td>Cannot enforce hard caps (e.g. &le;5 items or no room overlap)</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (The Deleted-Item Resurrection Bug):</strong> Merging two shopping carts by taking a naive set union brings deleted items back to life (Replica 1 removed <em>Book</em>, Replica 2 still had <em>Book</em> &rarr; union restores <em>Book</em>!). Track explicit deletions (tombstones) with CRDTs instead.</div>

      <h4>How to Verify It</h4>
      <pre><code>node /Users/karthik/dev/ddia2/notes/ch06-replication-lab.mjs  # see Exp 3 (LWW 5ms loss)!</code></pre>
    `,
    tip: "Choose LWW only when writes are immutable unique-key inserts (or losing concurrent updates is truly harmless); otherwise reach for CRDTs or single-leader coordination.",
    selfCheck: [
      { q: "Why is 'last write wins' misleading when two writes are concurrent?", a: "Concurrent writes have no true order, so picking the highest wall-clock timestamp essentially selects a random winner and silently deletes the other write." },
      { q: "Why does naive set-union conflict resolution resurrect deleted items in a shopping cart?", a: "Without tracking explicit deletions (tombstones), a stale sibling still containing the deleted item puts it right back into the merged union." },
      { q: "How do CRDTs avoid transforming character indexes like OT does?", a: "CRDTs assign every character a unique immutable ID and express insertions relative to a predecessor ID, converging deterministically regardless of arrival order." }
    ]
  },
  {
    chapter: 6,
    level: "hard",
    title: "6.7 Leaderless Replication, Quorums (<code>w + r &gt; n</code>) &amp; Edge Cases",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Leaderless (Dynamo-style) databases drop failover completely by writing to <code>w</code> and reading from <code>r</code> of <code>n</code> replicas in parallel; whenever <code>w + r &gt; n</code>, read and write sets overlap, cutting stale reads to 0% in ideal cases (though subtle edge cases still break strict guarantees!).</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Dynamo vs. DynamoDB</strong> (paper = leaderless; AWS DynamoDB = single-leader Multi-Paxos!)</span>
        <span class="term-chip">&middot; <strong>Read repair</strong> (client writes newer value back to stale replica seen during read)</span>
        <span class="term-chip">&middot; <strong>Hinted handoff</strong> (temp node stores missed writes until downed node returns)</span>
        <span class="term-chip">&middot; <strong>Anti-entropy</strong> (background diff syncing rarely read keys)</span>
        <span class="term-chip">&middot; <strong>Sloppy quorum</strong> (<code>ANY</code>: write to non-home reachable node during partition)</span>
      </div>

      <h4>Measured Quorum Overlap (<code>ch06-replication-lab.mjs</code>, <code>n = 5</code>, 20,000 Trials)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 162" width="640" height="162" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Measured stale-read rates for n=5 replicas: w=1,r=1 is 80.17% stale, w=2,r=2 is 29.77% stale, w=3,r=2 is 10.07% stale, and w=3,r=3 or w=5,r=1 are 0.00% stale">
          <rect x="12" y="10" width="616" height="142" rx="6" fill="#fff" stroke="#cbd5e1"/>
          <text x="320" y="29" text-anchor="middle" font-size="8.4" font-weight="700" fill="#003366">Stale-Read Probability Across 20,000 Random Trials (n = 5 Replicas)</text>

          <text x="26" y="57" font-size="7.5" font-weight="700" fill="#a61b1b">w=1, r=1 (sum=2)</text>
          <rect x="148" y="45" width="385" height="18" rx="3" fill="#fef2f2" stroke="#dc2626"/>
          <text x="340" y="57" text-anchor="middle" font-size="7.2" font-weight="700" fill="#991b1b">80.17% stale (16,034 / 20,000)</text>

          <text x="26" y="81" font-size="7.5" font-weight="700" fill="#8f5600">w=2, r=2 (sum=4)</text>
          <rect x="148" y="69" width="143" height="18" rx="3" fill="#fef6df" stroke="#b45309"/>
          <text x="299" y="81" font-size="7.2" font-weight="700" fill="#8f5600">29.77% stale (5,955 / 20,000)</text>

          <text x="26" y="105" font-size="7.5" font-weight="700" fill="#8f5600">w=3, r=2 (sum=5)</text>
          <rect x="148" y="93" width="48" height="18" rx="3" fill="#fef6df" stroke="#b45309"/>
          <text x="204" y="105" font-size="7.2" font-weight="700" fill="#8f5600">10.07% stale (2,014 / 20,000)</text>

          <text x="26" y="129" font-size="7.5" font-weight="700" fill="#1c5b2a">w=3, r=3 (sum=6)</text>
          <rect x="148" y="117" width="6" height="18" rx="2" fill="#1c5b2a"/>
          <text x="162" y="129" font-size="7.2" font-weight="700" fill="#1c5b2a">0.00% stale (0 / 20,000 · quorum overlap!)</text>
        </svg>
      </div>

      <ul>
        <li><strong>Resilience to gray failures &amp; request hedging:</strong> Because reads query multiple replicas in parallel and take the fastest valid answers (<em>request hedging</em>), one slow/degraded node rarely triggers tail spikes or messy failover elections.</li>
        <li><strong>Monitoring staleness is harder:</strong> With no global leader write order, leaderless DBs cannot report one clean "LSN lag bytes" metric (hinted handoff queue size is only a noisy proxy).</li>
      </ul>

      <table class="guide-table">
        <tr><th>Edge Case Breaking Strict Quorum (Even When <code>w + r &gt; n</code>)</th><th>What Happens</th></tr>
        <tr><td><strong>Sloppy quorum / <code>ANY</code></strong></td><td>Write lands on non-home node; subsequent <code>r</code> reads miss it</td></tr>
        <tr><td><strong>Node restored from older copy</strong></td><td>Drops new-value count below <code>w</code></td></tr>
        <tr><td><strong>Partial failed write</strong> (<code>&lt; w</code> succeeded)</td><td>NOT rolled back! Later reads may or may not see it</td></tr>
        <tr><td><strong>Concurrent read + write / LWW clock skew</strong></td><td>Non-linearizable reads or silently dropped writes</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Dynamo vs. DynamoDB):</strong> Interviews and docs constantly mix them up! Amazon's 2007 <strong>Dynamo</strong> paper inspired leaderless databases (Cassandra, ScyllaDB, Riak). <strong>AWS DynamoDB</strong> uses single-leader replication with Multi-Paxos consensus!</div>

      <h4>How to Verify It</h4>
      <pre><code>node /Users/karthik/dev/ddia2/notes/ch06-replication-lab.mjs  # reproduce Exp 1!</code></pre>
    `,
    tip: "Treat quorum math (w + r > n) as a strong knob reducing stale reads rather than a magical guarantee of linearizability; check rebalancing, partial writes, and sloppy quorums.",
    selfCheck: [
      { q: "In a 5-node leaderless cluster, why did w=3, r=2 still return stale reads ~10% of the time?", a: "Because w + r = 5 is NOT strictly greater than n = 5, leaving a 1-in-10 chance (C(2,2)/C(5,2)) that the 2 read nodes miss all 3 written nodes." },
      { q: "How does anti-entropy complement read repair?", a: "Read repair only fixes keys that clients actively read; anti-entropy periodically scans in the background to sync cold, rarely read keys too." },
      { q: "What happens to a failed leaderless write that succeeded on 1 of 3 replicas when w=2?", a: "It is not rolled back on that 1 replica, so later reads might still observe the value even though the client received an error." }
    ]
  },
  {
    chapter: 6,
    level: "advanced",
    title: "6.8 Detecting Concurrent Writes: Happens-Before &amp; Version Vectors",
    body: `
      <div class="plain-anchor"><strong>In plain English:</strong> Wall-clock timestamps cannot tell whether Write B replaced Write A or ran unaware of it; <strong>version vectors</strong> track one counter per replica so databases know accurately which values to overwrite and which to preserve as siblings!</div>

      <div class="terms-strip">
        <span class="terms-strip-label">Terms in this section:</span>
        <span class="term-chip"><strong>Happens-before</strong> (A &rarr; B means B knew about or built upon A)</span>
        <span class="term-chip">&middot; <strong>Concurrent</strong> (neither A &rarr; B nor B &rarr; A; exact clock time irrelevant!)</span>
        <span class="term-chip">&middot; <strong>Version vector</strong> (map of <code>{replica: counter}</code> sent on read &amp; echoed on write)</span>
        <span class="term-chip">&middot; <strong>Dotted version vector</strong> (Riak 2.0 refinement tracking per-write causal dots)</span>
      </div>

      <h4>Happens-Before vs. Concurrent (Version Vector Check)</h4>
      <div class="svg-wrap">
        <svg viewBox="0 0 640 128" width="640" height="128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparing causal overwrite where west 1, east 0 happens before west 1, east 1 versus concurrent sibling writes west 1, east 0 and west 0, east 1">
          <!-- Causal -->
          <rect x="10" y="14" width="300" height="100" rx="6" fill="#eaf4ec" stroke="#1c5b2a" stroke-width="1.3"/>
          <text x="160" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#1c5b2a">CAUSAL (Overwrite Safely!)</text>
          <rect x="28" y="48" width="110" height="32" rx="4" fill="#fff" stroke="#1c5b2a"/>
          <text x="83" y="68" text-anchor="middle" font-size="7" font-weight="700" fill="#1c5b2a">{west:1, east:0}</text>
          <text x="160" y="68" text-anchor="middle" font-size="9" font-weight="700" fill="#1c5b2a">&#8594;</text>
          <rect x="182" y="48" width="110" height="32" rx="4" fill="#fff" stroke="#1c5b2a"/>
          <text x="237" y="68" text-anchor="middle" font-size="7" font-weight="700" fill="#1c5b2a">{west:1, east:1}</text>
          <text x="160" y="100" text-anchor="middle" font-size="6.8" fill="#1c5b2a">Every counter &le; and one &lt; &rArr; overwrite old!</text>

          <!-- Concurrent -->
          <rect x="330" y="14" width="300" height="100" rx="6" fill="#fef6df" stroke="#b45309" stroke-width="1.3"/>
          <text x="480" y="34" text-anchor="middle" font-size="8" font-weight="700" fill="#8f5600">CONCURRENT (Keep Both Siblings!)</text>
          <rect x="348" y="48" width="110" height="32" rx="4" fill="#fff" stroke="#b45309"/>
          <text x="403" y="68" text-anchor="middle" font-size="7" font-weight="700" fill="#8f5600">{west:1, east:0}</text>
          <text x="480" y="68" text-anchor="middle" font-size="8.5" font-weight="700" fill="#a61b1b">&#8741;</text>
          <rect x="502" y="48" width="110" height="32" rx="4" fill="#fff" stroke="#b45309"/>
          <text x="557" y="68" text-anchor="middle" font-size="7" font-weight="700" fill="#8f5600">{west:0, east:1}</text>
          <text x="480" y="100" text-anchor="middle" font-size="6.8" fill="#8f5600">Neither dominates &rArr; return BOTH for merge!</text>
        </svg>
      </div>

      <table class="guide-table">
        <tr><th>Client Rule (Read-Before-Write)</th><th>Why It Matters</th></tr>
        <tr><td>1. Server returns all siblings + version vector (<code>causal context</code>)</td><td>Client sees full unmerged state</td></tr>
        <tr><td>2. Client merges siblings and echoes the prior version vector on write</td><td>Proves which past versions were merged</td></tr>
        <tr><td>3. Server overwrites values &le; echoed vector, keeps higher/concurrent</td><td>Zero lost updates across multiple replicas</td></tr>
      </table>

      <div class="callout-watchout"><strong>Common Trap (Writing Without Reading the Version Vector):</strong> If a client blindly sends a write with no prior version vector, the server treats it as concurrent with <em>every</em> existing value and keeps piling up unmerged siblings forever!</div>

      <h4>How to Verify It</h4>
      <pre><code>node /Users/karthik/dev/ddia2/notes/ch06-replication-lab.mjs
# Exp 3: west={west:1,east:0} vs east={west:0,east:1} -> concurrent=true (both preserved!)</code></pre>
    `,
    tip: "Version vectors (not wall clocks!) tell you whether one write superseded another; pair them with CRDTs or app-level merge logic so concurrent writes converge cleanly with zero silent loss.",
    selfCheck: [
      { q: "Two clients edit the same record 2 hours apart while offline. Are their writes concurrent?", a: "Yes! Concurrency means neither operation knew about or depended on the other; physical clock overlap does not matter." },
      { q: "Why isn't a single scalar version number per key enough in a leaderless multi-replica database?", a: "Multiple replicas accept writes independently, so you need one version counter per replica (a version vector) to track what each replica has seen." },
      { q: "In our lab, {west:1, east:0} vs {west:0, east:1} returns concurrent=true. Why?", a: "Neither vector is component-wise less-than-or-equal to the other (west is higher in the first, east is higher in the second)." }
    ]
  },
  {
    "chapter": 7,
    "level": "beginner",
    "title": "7.1 Why Shard? Sharding vs. Replication &amp; When Not to Shard",
    "body": "\n      <div class=\"plain-anchor\"><strong>In plain English:</strong> Replication copies the <em>same</em> data onto several machines for safety and read scale; sharding splits <em>different</em> subsets of data across machines when a single node can no longer hold the dataset or keep up with writes.</div>\n\n      <div class=\"terms-strip\">\n        <span class=\"terms-strip-label\">Terms in this section:</span>\n        <span class=\"term-chip\"><strong>Shard / Partition</strong> (one non-overlapping subset of records)</span>\n        <span class=\"term-chip\">&middot; <strong>Partition Key</strong> (column or key prefix deciding which shard owns a row)</span>\n        <span class=\"term-chip\">&middot; <strong>Scale-Out</strong> (horizontal scaling by adding smaller nodes)</span>\n        <span class=\"term-chip\">&middot; <strong>NUMA</strong> (Non-Uniform Memory Access: some RAM banks are physically closer to one CPU core)</span>\n        <span class=\"term-chip\">&middot; <strong>Netsplit</strong> (network failure isolating nodes, unrelated to data partitioning)</span>\n      </div>\n\n      <h4>Sharding Combined With Single-Leader Replication</h4>\n      <div class=\"svg-wrap\">\n        <svg viewBox=\"0 0 640 162\" width=\"640\" height=\"162\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Three database nodes combining sharding and single-leader replication so each node acts as leader for one shard and follower for two other shards\">\n          <rect x=\"20\" y=\"18\" width=\"180\" height=\"126\" rx=\"8\" fill=\"#eef3f8\" stroke=\"#003366\" stroke-width=\"1.4\"/>\n          <text x=\"110\" y=\"38\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#003366\">Node 1</text>\n          <rect x=\"36\" y=\"50\" width=\"148\" height=\"24\" rx=\"5\" fill=\"#003366\"/>\n          <text x=\"110\" y=\"65\" text-anchor=\"middle\" font-size=\"7.5\" font-weight=\"700\" fill=\"#fcba19\">Shard A (LEADER)</text>\n          <rect x=\"36\" y=\"80\" width=\"148\" height=\"24\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"1.1\"/>\n          <text x=\"110\" y=\"95\" text-anchor=\"middle\" font-size=\"7.5\" fill=\"#1c5b2a\">Shard B (follower)</text>\n          <rect x=\"36\" y=\"110\" width=\"148\" height=\"24\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"1.1\"/>\n          <text x=\"110\" y=\"125\" text-anchor=\"middle\" font-size=\"7.5\" fill=\"#1c5b2a\">Shard C (follower)</text>\n\n          <rect x=\"230\" y=\"18\" width=\"180\" height=\"126\" rx=\"8\" fill=\"#eef3f8\" stroke=\"#003366\" stroke-width=\"1.4\"/>\n          <text x=\"320\" y=\"38\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#003366\">Node 2</text>\n          <rect x=\"246\" y=\"50\" width=\"148\" height=\"24\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"1.1\"/>\n          <text x=\"320\" y=\"65\" text-anchor=\"middle\" font-size=\"7.5\" fill=\"#1c5b2a\">Shard A (follower)</text>\n          <rect x=\"246\" y=\"80\" width=\"148\" height=\"24\" rx=\"5\" fill=\"#003366\"/>\n          <text x=\"320\" y=\"95\" text-anchor=\"middle\" font-size=\"7.5\" font-weight=\"700\" fill=\"#fcba19\">Shard B (LEADER)</text>\n          <rect x=\"246\" y=\"110\" width=\"148\" height=\"24\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"1.1\"/>\n          <text x=\"320\" y=\"125\" text-anchor=\"middle\" font-size=\"7.5\" fill=\"#1c5b2a\">Shard C (follower)</text>\n\n          <rect x=\"440\" y=\"18\" width=\"180\" height=\"126\" rx=\"8\" fill=\"#eef3f8\" stroke=\"#003366\" stroke-width=\"1.4\"/>\n          <text x=\"530\" y=\"38\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#003366\">Node 3</text>\n          <rect x=\"456\" y=\"50\" width=\"148\" height=\"24\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"1.1\"/>\n          <text x=\"530\" y=\"65\" text-anchor=\"middle\" font-size=\"7.5\" fill=\"#1c5b2a\">Shard A (follower)</text>\n          <rect x=\"456\" y=\"80\" width=\"148\" height=\"24\" rx=\"5\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"1.1\"/>\n          <text x=\"530\" y=\"95\" text-anchor=\"middle\" font-size=\"7.5\" fill=\"#1c5b2a\">Shard B (follower)</text>\n          <rect x=\"456\" y=\"110\" width=\"148\" height=\"24\" rx=\"5\" fill=\"#003366\"/>\n          <text x=\"530\" y=\"125\" text-anchor=\"middle\" font-size=\"7.5\" font-weight=\"700\" fill=\"#fcba19\">Shard C (LEADER)</text>\n        </svg>\n      </div>\n\n      <ul>\n        <li><strong>Same concept, many product names:</strong> Databases call a shard a <em>partition</em> (Kafka), <em>range</em> (CockroachDB), <em>region</em> (HBase, TiDB), <em>vBucket</em> (Couchbase), <em>vnode</em> (Riak), <em>token-range</em> (Cassandra), or <em>tablet</em> (Bigtable, YugabyteDB, ScyllaDB). PostgreSQL treats <em>partitioning</em> as splitting one table into files on the same machine, and <em>sharding</em> as spreading across machines.</li>\n        <li><strong>Each record belongs to one shard (but lives on multiple nodes):</strong> Sharding decides ownership; replication keeps extra copies of each shard on peer nodes for fault tolerance.</li>\n        <li><strong>Single-machine sharding:</strong> Systems like <strong>Redis</strong>, <strong>VoltDB</strong>, and <strong>FoundationDB</strong> run one single-threaded process per CPU core and shard data across cores inside a single host to avoid lock contention and respect NUMA memory locality.</li>\n        <li><strong>Sharding complexity tax:</strong> You must pick a partition key up front (hard to change later). Database reads without the partition key search every shard, cross-shard joins get expensive, and multi-shard writes require slower distributed transactions.</li>\n      </ul>\n\n      <table class=\"guide-table\">\n        <tr><th>Bottleneck</th><th>Best First Move</th><th>Why</th></tr>\n        <tr><td>Read throughput too high</td><td>Add read replicas (Ch. 6)</td><td>Simpler than sharding; avoids cross-shard joins</td></tr>\n        <tr><td>Data volume &gt; 1 node disk</td><td>Shard across nodes</td><td>Each machine stores only a fraction of the rows</td></tr>\n        <tr><td>Write throughput &gt; 1 node CPU/IO</td><td>Shard across nodes</td><td>Spreads write load across multiple leaders in parallel</td></tr>\n        <tr><td>Single-node lock contention</td><td>Per-core sharding / NUMA</td><td>One single-threaded shard per CPU core eliminates locks</td></tr>\n      </table>\n\n      <div class=\"callout-watchout\"><strong>Common Trap (Sharding Too Early):</strong> A single modern server can handle tens of thousands of queries per second and terabytes of data. Do not introduce cross-shard joins, distributed transactions, and rebalancing headaches just because you have high <em>read</em> traffic: use read replicas and indexes first.</div>\n\n      <h4>How to Verify It</h4>\n      <pre><code>-- Postgres single-node table partitioning (fast DROP, same host, NOT multi-node sharding):\nSELECT inhrelid::regclass AS partition_name,\n       pg_size_pretty(pg_total_relation_size(inhrelid)) AS size\nFROM pg_inherits\nWHERE inhparent = 'alerts'::regclass;</code></pre>\n    ",
    "tip": "Shard when a single node can no longer fit your data or absorb your write throughput; if reads are your only bottleneck, read replicas from Chapter 6 are far simpler.",
    "selfCheck": [
      {
        "q": "What is the key difference between replication and sharding?",
        "a": "Replication stores copies of the SAME data on multiple nodes for availability and read scale; sharding splits DIFFERENT records across nodes to scale storage and write throughput."
      },
      {
        "q": "How does PostgreSQL distinguish partitioning from sharding?",
        "a": "PostgreSQL partitioning splits a large table into multiple files on the SAME machine (making bulk drops fast), while sharding distributes subsets across multiple machines."
      },
      {
        "q": "Why do Redis and VoltDB use sharding even on a single server?",
        "a": "They run one single-threaded process per CPU core to exploit parallelism and NUMA memory locality without lock contention."
      }
    ]
  },
  {
    "chapter": 7,
    "level": "intermediate",
    "title": "7.2 Sharding for Multitenancy &amp; Cell-Based Architectures",
    "body": "\n      <div class=\"plain-anchor\"><strong>In plain English:</strong> In SaaS (Software as a Service) platforms, giving each customer (tenant) its own shard isolates noisy neighbors, security bugs, backups, and outages so one customer cannot drag down the rest.</div>\n\n      <div class=\"terms-strip\">\n        <span class=\"terms-strip-label\">Terms in this section:</span>\n        <span class=\"term-chip\"><strong>Multitenancy</strong> (one platform serving many isolated customers)</span>\n        <span class=\"term-chip\">&middot; <strong>Cell-Based Architecture</strong> (grouping app services + storage for a subset of tenants into an independent blast-radius unit)</span>\n        <span class=\"term-chip\">&middot; <strong>GDPR / CCPA</strong> (data privacy laws granting export and deletion rights)</span>\n        <span class=\"term-chip\">&middot; <strong>Data Residency</strong> (legal rule forcing data to stay inside a country/region)</span>\n      </div>\n\n      <h4>Cell-Based Multitenant Isolation</h4>\n      <div class=\"svg-wrap\">\n        <svg viewBox=\"0 0 640 148\" width=\"640\" height=\"148\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Three isolated cells showing Cell 1 healthy for tenants A and B, Cell 2 suffering a noisy-neighbor fault contained inside Cell 2, and Cell 3 serving EU residency tenant E\">\n          <rect x=\"20\" y=\"18\" width=\"184\" height=\"110\" rx=\"8\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"1.3\"/>\n          <text x=\"112\" y=\"37\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"700\" fill=\"#1c5b2a\">Cell 1 (US-East)</text>\n          <rect x=\"36\" y=\"48\" width=\"152\" height=\"26\" rx=\"5\" fill=\"#fff\" stroke=\"#1c5b2a\" stroke-width=\"1\"/>\n          <text x=\"112\" y=\"64\" text-anchor=\"middle\" font-size=\"7.2\" fill=\"#1c5b2a\">App Services (A, B)</text>\n          <rect x=\"36\" y=\"82\" width=\"152\" height=\"32\" rx=\"5\" fill=\"#003366\"/>\n          <text x=\"112\" y=\"97\" text-anchor=\"middle\" font-size=\"7.2\" font-weight=\"700\" fill=\"#fcba19\">DB Shard: Tenants A, B</text>\n          <text x=\"112\" y=\"108\" text-anchor=\"middle\" font-size=\"6.4\" fill=\"#cbd5e1\">Healthy &#183; zero impact</text>\n\n          <rect x=\"228\" y=\"18\" width=\"184\" height=\"110\" rx=\"8\" fill=\"#fef2f2\" stroke=\"#a61b1b\" stroke-width=\"1.4\"/>\n          <text x=\"320\" y=\"37\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"700\" fill=\"#a61b1b\">Cell 2 (Blast Radius!)</text>\n          <rect x=\"244\" y=\"48\" width=\"152\" height=\"26\" rx=\"5\" fill=\"#fff\" stroke=\"#a61b1b\" stroke-width=\"1\"/>\n          <text x=\"320\" y=\"64\" text-anchor=\"middle\" font-size=\"7.2\" fill=\"#a61b1b\">App Services (C, D)</text>\n          <rect x=\"244\" y=\"82\" width=\"152\" height=\"32\" rx=\"5\" fill=\"#a61b1b\"/>\n          <text x=\"320\" y=\"97\" text-anchor=\"middle\" font-size=\"7.2\" font-weight=\"700\" fill=\"#fff\">DB Shard: Tenant C spike</text>\n          <text x=\"320\" y=\"108\" text-anchor=\"middle\" font-size=\"6.4\" fill=\"#fecaca\">Fault contained in Cell 2</text>\n\n          <rect x=\"436\" y=\"18\" width=\"184\" height=\"110\" rx=\"8\" fill=\"#eef3f8\" stroke=\"#003366\" stroke-width=\"1.3\"/>\n          <text x=\"528\" y=\"37\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"700\" fill=\"#003366\">Cell 3 (EU Residency)</text>\n          <rect x=\"452\" y=\"48\" width=\"152\" height=\"26\" rx=\"5\" fill=\"#fff\" stroke=\"#003366\" stroke-width=\"1\"/>\n          <text x=\"528\" y=\"64\" text-anchor=\"middle\" font-size=\"7.2\" fill=\"#003366\">App Services (EU Tenant E)</text>\n          <rect x=\"452\" y=\"82\" width=\"152\" height=\"32\" rx=\"5\" fill=\"#003366\"/>\n          <text x=\"528\" y=\"97\" text-anchor=\"middle\" font-size=\"7.2\" font-weight=\"700\" fill=\"#fcba19\">DB Shard: Tenant E (GDPR)</text>\n          <text x=\"528\" y=\"108\" text-anchor=\"middle\" font-size=\"6.4\" fill=\"#cbd5e1\">Pin shard to EU region</text>\n        </svg>\n      </div>\n\n      <ul>\n        <li><strong>Seven operational wins:</strong> (1) <em>Resource isolation</em> (noisy neighbor contained), (2) <em>permission isolation</em> (access-control bugs less likely to leak cross-tenant rows), (3) <em>cell-based fault isolation</em>, (4) <em>per-tenant backup and restore</em>, (5) <em>regulatory compliance</em> (export/delete a single GDPR/CCPA shard), (6) <em>data residency</em> (pin a shard to a legal region), and (7) <em>gradual schema rollout</em> (migrate one tenant at a time, reducing blast radius).</li>\n        <li><strong>How systems package it:</strong> Shards can be physically separate embedded databases or separately managed schemas/portions of a logical database (such as schema-based sharding in Citus).</li>\n        <li><strong>The three big challenges:</strong> One whale tenant may outgrow a single node (forcing you to shard <em>within</em> that tenant, as Slack did with Vitess); thousands of tiny tenants add too much overhead if each gets its own shard (requiring grouping + migration as tenants grow); and cross-tenant features need cross-shard joins.</li>\n      </ul>\n\n      <table class=\"guide-table\">\n        <tr><th>Isolation Model</th><th>Noisy Neighbor Protection</th><th>Operational Overhead</th><th>Cross-Tenant Queries</th></tr>\n        <tr><td>Shared table (<code>tenant_id</code> column)</td><td>Weak</td><td>Lowest</td><td>Single SQL join</td></tr>\n        <tr><td>Grouped tenants per shard</td><td>Moderate (shared per cell)</td><td>Medium (need tenant moves)</td><td>Cross-shard fan-out</td></tr>\n        <tr><td>One shard / DB per tenant</td><td>Strongest</td><td>Highest (at large tenant count)</td><td>Expensive / separate OLAP</td></tr>\n      </table>\n\n      <div class=\"callout-watchout\"><strong>Common Trap (Assuming Every Tenant Fits on One Machine):</strong> Enterprise tenants often grow 100x larger than average ones. If you design purely for one-tenant-per-shard without a path to split an oversized tenant, your biggest paying customer eventually becomes a single-node bottleneck.</div>\n\n      <h4>How to Verify It</h4>\n      <pre><code>-- Check per-tenant row skew before deciding whether to isolate or split a whale tenant:\nSELECT tenant_id, count(*) AS rows\nFROM alerts\nGROUP BY tenant_id\nORDER BY rows DESC\nLIMIT 10;</code></pre>\n    ",
    "tip": "Sharding by tenant buys isolation, regional pinning, and safe per-tenant rollouts, as long as you plan for moving small tenants when they grow and splitting whale tenants that outgrow one node.",
    "selfCheck": [
      {
        "q": "How does a cell-based architecture limit blast radius compared to storage-only sharding?",
        "a": "Each cell bundles both the application services AND the database shards for a group of tenants, so an application bug or traffic spike in one cell leaves other cells running normally."
      },
      {
        "q": "How does per-tenant sharding simplify GDPR or CCPA deletion requests?",
        "a": "Because a customer's records sit together in one shard, exporting or erasing their data becomes a clean operation on that shard instead of hunting across shared tables."
      },
      {
        "q": "What happens if one tenant grows too big for a single database machine?",
        "a": "You must additionally shard INSIDE that tenant by a finer key (such as workspace or patient ID), combining multitenancy with scalability sharding."
      }
    ]
  },
  {
    "chapter": 7,
    "level": "beginner",
    "title": "7.3 Sharding by Key Range &amp; Rebalancing Splits",
    "body": "\n      <div class=\"plain-anchor\"><strong>In plain English:</strong> Key-range sharding assigns contiguous sorted ranges of keys to each shard (like volumes A-B, C-E, T-Z of a print encyclopedia), making range scans fast but risking hot spots whenever writes cluster on nearby keys like today's timestamp.</div>\n\n      <div class=\"terms-strip\">\n        <span class=\"terms-strip-label\">Terms in this section:</span>\n        <span class=\"term-chip\"><strong>Pre-Splitting</strong> (creating initial empty shard boundaries before loading data)</span>\n        <span class=\"term-chip\">&middot; <strong>Shard Split / Merge</strong> (halving an oversized shard or combining shrunken adjacent shards)</span>\n        <span class=\"term-chip\">&middot; <strong>Concatenated Key</strong> (compound key sorted by first column, then second)</span>\n      </div>\n\n      <h4>Timestamp Hot Shard vs. Sensor-ID Prefix (Lab: 10 Shards, 10,000 Writes)</h4>\n      <div class=\"svg-wrap\">\n        <svg viewBox=\"0 0 640 154\" width=\"640\" height=\"154\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Comparison showing timestamp-first key range writes all piling onto shard 9 with 10000 writes leaving 9 shards idle, versus sensor-ID prefixed keys spreading 850 to 1100 writes across all 10 shards\">\n          <text x=\"160\" y=\"20\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"700\" fill=\"#a61b1b\">BEFORE: Key = timestamp (Hot Shard!)</text>\n          <rect x=\"20\" y=\"30\" width=\"280\" height=\"106\" rx=\"7\" fill=\"#fef2f2\" stroke=\"#a61b1b\" stroke-width=\"1.2\"/>\n          <!-- 10 bars: 0..8 empty, 9 tall -->\n          <rect x=\"34\" y=\"114\" width=\"20\" height=\"3\" fill=\"#cbd5e1\"/><text x=\"44\" y=\"128\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#475569\">0</text>\n          <rect x=\"60\" y=\"114\" width=\"20\" height=\"3\" fill=\"#cbd5e1\"/><text x=\"70\" y=\"128\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#475569\">1</text>\n          <rect x=\"86\" y=\"114\" width=\"20\" height=\"3\" fill=\"#cbd5e1\"/><text x=\"96\" y=\"128\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#475569\">2</text>\n          <rect x=\"112\" y=\"114\" width=\"20\" height=\"3\" fill=\"#cbd5e1\"/><text x=\"122\" y=\"128\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#475569\">3</text>\n          <rect x=\"138\" y=\"114\" width=\"20\" height=\"3\" fill=\"#cbd5e1\"/><text x=\"148\" y=\"128\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#475569\">4</text>\n          <rect x=\"164\" y=\"114\" width=\"20\" height=\"3\" fill=\"#cbd5e1\"/><text x=\"174\" y=\"128\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#475569\">5</text>\n          <rect x=\"190\" y=\"114\" width=\"20\" height=\"3\" fill=\"#cbd5e1\"/><text x=\"200\" y=\"128\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#475569\">6</text>\n          <rect x=\"216\" y=\"114\" width=\"20\" height=\"3\" fill=\"#cbd5e1\"/><text x=\"226\" y=\"128\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#475569\">7</text>\n          <rect x=\"242\" y=\"114\" width=\"20\" height=\"3\" fill=\"#cbd5e1\"/><text x=\"252\" y=\"128\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#475569\">8</text>\n          <rect x=\"268\" y=\"42\" width=\"20\" height=\"75\" fill=\"#a61b1b\"/><text x=\"278\" y=\"128\" text-anchor=\"middle\" font-size=\"6.2\" font-weight=\"700\" fill=\"#a61b1b\">9</text>\n          <text x=\"142\" y=\"76\" text-anchor=\"middle\" font-size=\"7.4\" fill=\"#a61b1b\">9 of 10 nodes sit idle</text>\n          <text x=\"266\" y=\"38\" text-anchor=\"end\" font-size=\"6.5\" font-weight=\"700\" fill=\"#a61b1b\">10,000 W</text>\n\n          <text x=\"480\" y=\"20\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"700\" fill=\"#1c5b2a\">AFTER: Key = sensor_id + timestamp</text>\n          <rect x=\"340\" y=\"30\" width=\"280\" height=\"106\" rx=\"7\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"1.2\"/>\n          <rect x=\"354\" y=\"79\" width=\"20\" height=\"38\" fill=\"#1c5b2a\"/><text x=\"364\" y=\"128\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#1c5b2a\">0</text>\n          <rect x=\"380\" y=\"77\" width=\"20\" height=\"40\" fill=\"#1c5b2a\"/><text x=\"390\" y=\"128\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#1c5b2a\">1</text>\n          <rect x=\"406\" y=\"77\" width=\"20\" height=\"40\" fill=\"#1c5b2a\"/><text x=\"416\" y=\"128\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#1c5b2a\">2</text>\n          <rect x=\"432\" y=\"79\" width=\"20\" height=\"38\" fill=\"#1c5b2a\"/><text x=\"442\" y=\"128\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#1c5b2a\">3</text>\n          <rect x=\"458\" y=\"79\" width=\"20\" height=\"38\" fill=\"#1c5b2a\"/><text x=\"468\" y=\"128\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#1c5b2a\">4</text>\n          <rect x=\"484\" y=\"85\" width=\"20\" height=\"32\" fill=\"#1c5b2a\"/><text x=\"494\" y=\"128\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#1c5b2a\">5</text>\n          <rect x=\"510\" y=\"83\" width=\"20\" height=\"34\" fill=\"#1c5b2a\"/><text x=\"520\" y=\"128\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#1c5b2a\">6</text>\n          <rect x=\"536\" y=\"86\" width=\"20\" height=\"31\" fill=\"#1c5b2a\"/><text x=\"546\" y=\"128\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#1c5b2a\">7</text>\n          <rect x=\"562\" y=\"86\" width=\"20\" height=\"31\" fill=\"#1c5b2a\"/><text x=\"572\" y=\"128\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#1c5b2a\">8</text>\n          <rect x=\"588\" y=\"77\" width=\"20\" height=\"40\" fill=\"#1c5b2a\"/><text x=\"598\" y=\"128\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#1c5b2a\">9</text>\n          <text x=\"480\" y=\"62\" text-anchor=\"middle\" font-size=\"7.2\" fill=\"#1c5b2a\">850 to 1,100 writes per shard (balanced!)</text>\n          <text x=\"480\" y=\"72\" text-anchor=\"middle\" font-size=\"6.3\" fill=\"#334155\">Trade-off: cross-sensor query scans each sensor separately</text>\n        </svg>\n      </div>\n\n      <ul>\n        <li><strong>Non-uniform boundaries:</strong> Just like encyclopedia volumes cover A-B in one book and T-Z in another, shard boundaries must match actual data density rather than equal alphabetical spacing.</li>\n        <li><strong>Manual vs. automatic boundaries:</strong> <strong>Vitess</strong> uses manual key-range boundaries; <strong>Bigtable</strong>, <strong>HBase</strong>, <strong>CockroachDB</strong>, <strong>RethinkDB</strong>, <strong>FoundationDB</strong>, and MongoDB's range option split automatically. <strong>YugabyteDB</strong> supports both.</li>\n        <li><strong>Sorted inside each shard:</strong> Storing keys in a B-tree or SSTable keeps range scans and concatenated keys fast (for example, fetch one month of readings with a single sequential disk/memory range read).</li>\n        <li><strong>How rebalancing splits work:</strong> Databases can <em>pre-split</em> empty ranges up front, split a shard automatically once it exceeds a size threshold (e.g., HBase default <strong>10 GB</strong>) or sustained write threshold, and merge adjacent small shards after large deletes.</li>\n      </ul>\n\n      <table class=\"guide-table\">\n        <tr><th>Property</th><th>Key = <code>timestamp</code></th><th>Key = <code>(sensor_id, timestamp)</code></th></tr>\n        <tr><td>Live write distribution</td><td>Hot shard (1 node takes all writes)</td><td>Balanced across all active sensors</td></tr>\n        <tr><td>Single-sensor time range read</td><td>Fast (1 shard)</td><td>Fast (1 shard)</td></tr>\n        <tr><td>All-sensors time range read</td><td>Fast (1 shard, latest data)</td><td>Slow (separate range query per sensor)</td></tr>\n      </table>\n\n      <div class=\"callout-watchout\"><strong>Common Trap (Splitting Under Peak Load):</strong> Splitting a shard rewrites its data into new files (like log-structured compaction). Because the shard that needs splitting is usually already hot, the split I/O can temporarily overload that node even further.</div>\n\n      <h4>How to Verify It</h4>\n      <pre><code>node /Users/karthik/dev/ddia2/notes/ch07-sharding-lab.mjs\n# Exp 5:\n# Timestamp key first: [0,0,0,0,0,0,0,0,0,10000]\n# Sensor-ID prefix:    [1050,1100,1100,1050,1050,900,950,850,850,1100]</code></pre>\n    ",
    "tip": "Prefixing a monotonic timestamp with an entity ID (sensor or device ID) eliminates write hot shards, at the price of issuing one range scan per entity for cross-entity queries.",
    "selfCheck": [
      {
        "q": "Why does sharding purely by timestamp create a hot shard during live ingestion?",
        "a": "Every incoming event has a timestamp close to 'now', so all writes land on the single shard owning the current time range while older shards sit idle."
      },
      {
        "q": "What is the read-path trade-off of changing the key from timestamp to (sensor_id, timestamp)?",
        "a": "Writes spread evenly across shards, but querying all sensors over a time window now requires a separate range scan for each sensor ID."
      },
      {
        "q": "Why can automatic shard splitting hurt an already struggling node?",
        "a": "Splitting rewrites the shard's files (similar to compaction), adding heavy disk and CPU load right when the shard is already busy."
      }
    ]
  },
  {
    "chapter": 7,
    "level": "intermediate",
    "title": "7.4 Sharding by Hash: Modulo N Trap, Fixed Shards &amp; Hash Ranges",
    "body": "\n      <div class=\"plain-anchor\"><strong>In plain English:</strong> Hashing the partition key scrambles nearby keys uniformly across shards to kill range hot spots, but taking <code>hash(key) % N</code> moves almost every key when you add a node; fixed shards or hash ranges keep rebalancing cheap.</div>\n\n      <div class=\"terms-strip\">\n        <span class=\"terms-strip-label\">Terms in this section:</span>\n        <span class=\"term-chip\"><strong>Non-Cryptographic Hash</strong> (fast deterministic function like MD5 or Murmur3, not for passwords)</span>\n        <span class=\"term-chip\">&middot; <strong>Fixed Shards</strong> (create e.g. 1,000 shards once; move whole shards between nodes)</span>\n        <span class=\"term-chip\">&middot; <strong>Hash-Range Sharding</strong> (split a 16/32/64-bit hash space into adaptive contiguous ranges)</span>\n        <span class=\"term-chip\">&middot; <strong>Cluster Key</strong> (sort order within a partition in warehouses like BigQuery, Snowflake, Delta Lake)</span>\n      </div>\n\n      <h4>Rebalancing Movement: <code>mod N</code> vs. Fixed 1,000 Shards (Lab: 10,000 Keys)</h4>\n      <div class=\"svg-wrap\">\n        <svg viewBox=\"0 0 640 144\" width=\"640\" height=\"144\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Bar chart comparing key movement on cluster rescale: 3 to 4 nodes moves 75.4 percent with mod N versus 24.9 percent with fixed 1000 shards; 10 to 11 nodes moves 91.0 percent with mod N versus 8.9 percent with fixed 1000 shards\">\n          <text x=\"16\" y=\"24\" font-size=\"8.4\" font-weight=\"700\" fill=\"#003366\">Scale 3 &#8594; 4 Nodes</text>\n          <text x=\"16\" y=\"46\" font-size=\"7.2\" fill=\"#a61b1b\">hash(k) % N</text>\n          <rect x=\"115\" y=\"34\" width=\"380\" height=\"16\" rx=\"4\" fill=\"#fef2f2\" stroke=\"#a61b1b\" stroke-width=\"0.9\"/>\n          <rect x=\"115\" y=\"34\" width=\"286\" height=\"16\" rx=\"4\" fill=\"#a61b1b\"/>\n          <text x=\"505\" y=\"46\" font-size=\"7.5\" font-weight=\"700\" fill=\"#a61b1b\">75.4% moved (7,537)</text>\n\n          <text x=\"16\" y=\"70\" font-size=\"7.2\" fill=\"#1c5b2a\">Fixed 1,000</text>\n          <rect x=\"115\" y=\"58\" width=\"380\" height=\"16\" rx=\"4\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"0.9\"/>\n          <rect x=\"115\" y=\"58\" width=\"95\" height=\"16\" rx=\"4\" fill=\"#1c5b2a\"/>\n          <text x=\"505\" y=\"70\" font-size=\"7.5\" font-weight=\"700\" fill=\"#1c5b2a\">24.9% moved (250 shards)</text>\n\n          <text x=\"16\" y=\"96\" font-size=\"8.4\" font-weight=\"700\" fill=\"#003366\">Scale 10 &#8594; 11 Nodes</text>\n          <text x=\"16\" y=\"116\" font-size=\"7.2\" fill=\"#a61b1b\">hash(k) % N</text>\n          <rect x=\"115\" y=\"104\" width=\"380\" height=\"16\" rx=\"4\" fill=\"#fef2f2\" stroke=\"#a61b1b\" stroke-width=\"0.9\"/>\n          <rect x=\"115\" y=\"104\" width=\"346\" height=\"16\" rx=\"4\" fill=\"#a61b1b\"/>\n          <text x=\"505\" y=\"116\" font-size=\"7.5\" font-weight=\"700\" fill=\"#a61b1b\">91.0% moved (9,101)</text>\n\n          <text x=\"16\" y=\"138\" font-size=\"7.2\" fill=\"#1c5b2a\">Fixed 1,000</text>\n          <rect x=\"115\" y=\"126\" width=\"380\" height=\"16\" rx=\"4\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"0.9\"/>\n          <rect x=\"115\" y=\"126\" width=\"34\" height=\"16\" rx=\"4\" fill=\"#1c5b2a\"/>\n          <text x=\"505\" y=\"138\" font-size=\"7.5\" font-weight=\"700\" fill=\"#1c5b2a\">8.9% moved (90 shards)</text>\n        </svg>\n      </div>\n\n      <ul>\n        <li><strong>Deterministic hashes only:</strong> MongoDB uses <strong>MD5</strong>; Cassandra and ScyllaDB use <strong>Murmur3</strong>. Never rely on built-in language hashes like Java's <code>Object.hashCode()</code> or Ruby's <code>Object#hash</code>: they can return different values for the same key across JVM or process restarts!</li>\n        <li><strong>Fixed number of shards:</strong> Create far more shards than nodes (e.g., 1,000 shards on 10 nodes = 100/node), ideally divisible by many factors. Adding a node reassigns <em>whole shards</em> without changing <code>hash(key) % 1000</code>. Used by <strong>Citus</strong>, <strong>Riak</strong>, <strong>Elasticsearch</strong>, and <strong>Couchbase</strong>. You can even assign more shards to beefier machines.</li>\n        <li><strong>Sharding by hash range:</strong> Map keys through a hash function, then assign contiguous <em>hash</em> ranges to shards (like 0..16,383 to shard 0). Shards split adaptively as data grows (no fixed upper node cap!). Used by <strong>YugabyteDB</strong>, <strong>DynamoDB</strong>, and as a MongoDB option.</li>\n        <li><strong>Compound keys keep inner range scans:</strong> Hashing loses range scans over the partition key, but with a compound key <code>(user_id, created_at)</code> you hash <code>user_id</code> to pick one shard and keep <code>created_at</code> sorted inside it.</li>\n        <li><strong>Warehouse parallel:</strong> <strong>BigQuery</strong> (partition key + cluster columns), <strong>Snowflake</strong> (micro-partitions + cluster keys), and <strong>Delta Lake</strong> use sorting within partitions to speed up range scans, filtering, and compression.</li>\n      </ul>\n\n      <table class=\"guide-table\">\n        <tr><th>Hash Strategy</th><th>Key Move on 10&rarr;11</th><th>Adapts to Growth?</th><th>Main Limitation</th></tr>\n        <tr><td><code>hash(k) % N</code></td><td>~91% (catastrophic)</td><td>No</td><td>Massive network/disk copy on every resize</td></tr>\n        <tr><td>Fixed shards (e.g. 1,000)</td><td>~9% (whole shards)</td><td>Poorly (hard cap)</td><td>Cannot have more nodes than shards; resharding is expensive</td></tr>\n        <tr><td>Hash range (adaptive split)</td><td>Only split/moved range</td><td>Yes</td><td>Shard split rewrites files; no range scan on partition key</td></tr>\n      </table>\n\n      <div class=\"callout-watchout\"><strong>Common Trap (Java <code>Object.hashCode()</code> as a Shard Function):</strong> Calling <code>key.hashCode() % shards</code> in Java works in unit tests on one JVM, then routes the exact same key to the wrong shard on another service or after a restart. Always use a portable, deterministic hash like Murmur3 or xxHash.</div>\n\n      <h4>How to Verify It</h4>\n      <pre><code>node /Users/karthik/dev/ddia2/notes/ch07-sharding-lab.mjs\n# Exp 1:\n# 3 -> 4 nodes  | mod N moved: 75.4% | fixed-1000 moved: 24.9% (250 shards)\n# 10 -> 11 nodes | mod N moved: 91.0% | fixed-1000 moved:  8.9% ( 90 shards)</code></pre>\n    ",
    "tip": "Never shard with hash(key) % N or Object.hashCode(). Use a deterministic hash with fixed shards (predictable dataset) or hash ranges (unpredictable growth).",
    "selfCheck": [
      {
        "q": "Why is Java's Object.hashCode() unsafe for distributed sharding?",
        "a": "It is not guaranteed to produce the same value across different processes or JVM versions, so two nodes can route the same key to different shards."
      },
      {
        "q": "What is the main limitation of picking a fixed number of shards up front (like 1,000)?",
        "a": "You can never scale beyond 1,000 nodes without an expensive full resharding rewrite, and each shard's size grows proportionally with total data."
      },
      {
        "q": "How do you preserve time-range scans while still using hash sharding?",
        "a": "Use a compound key where only the first column (e.g., user_id) is hashed as the partition key, and records within that shard are sorted by timestamp."
      }
    ]
  },
  {
    "chapter": 7,
    "level": "intermediate",
    "title": "7.5 Consistent Hashing &amp; Virtual Nodes (Cassandra / ScyllaDB)",
    "body": "\n      <div class=\"plain-anchor\"><strong>In plain English:</strong> Consistent hashing places keys and nodes on a hash ring so adding a node moves only ~1/N of the keys; assigning multiple virtual ranges per node (vnodes) prevents random boundary luck from overloading one machine.</div>\n\n      <div class=\"terms-strip\">\n        <span class=\"terms-strip-label\">Terms in this section:</span>\n        <span class=\"term-chip\"><strong>Consistent Hashing</strong> (minimal key movement when shard count changes; NOT replica or ACID consistency!)</span>\n        <span class=\"term-chip\">&middot; <strong>Vnode / Token Range</strong> (one of many small hash ranges owned by a single physical node)</span>\n        <span class=\"term-chip\">&middot; <strong>Rendezvous Hashing</strong> (Highest Random Weight: pick node with max hash(key, node))</span>\n        <span class=\"term-chip\">&middot; <strong>Jump Consistent Hash</strong> (fast zero-memory formula mapping keys to N buckets)</span>\n      </div>\n\n      <h4>Virtual Nodes Smooth Out Random Ring Skew (Lab: 4 Nodes, 10,000 Keys)</h4>\n      <div class=\"svg-wrap\">\n        <svg viewBox=\"0 0 640 144\" width=\"640\" height=\"144\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Comparison of consistent hash ring load balance across 4 nodes showing 1 vnode per node has extreme 4009.5x skew, 16 vnodes per node has 8.62x skew, and 256 vnodes per node smooths down to 1.67x skew\">\n          <rect x=\"20\" y=\"16\" width=\"186\" height=\"110\" rx=\"8\" fill=\"#fef2f2\" stroke=\"#a61b1b\" stroke-width=\"1.2\"/>\n          <text x=\"113\" y=\"34\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"700\" fill=\"#a61b1b\">1 vnode / node</text>\n          <rect x=\"44\" y=\"102\" width=\"24\" height=\"3\" fill=\"#a61b1b\"/>\n          <rect x=\"78\" y=\"46\" width=\"24\" height=\"59\" fill=\"#a61b1b\"/>\n          <rect x=\"112\" y=\"96\" width=\"24\" height=\"9\" fill=\"#a61b1b\"/>\n          <rect x=\"146\" y=\"94\" width=\"24\" height=\"11\" fill=\"#a61b1b\"/>\n          <text x=\"113\" y=\"118\" text-anchor=\"middle\" font-size=\"7\" font-weight=\"700\" fill=\"#a61b1b\">max/min = 4,009.5x</text>\n\n          <rect x=\"227\" y=\"16\" width=\"186\" height=\"110\" rx=\"8\" fill=\"#fef6df\" stroke=\"#b45309\" stroke-width=\"1.2\"/>\n          <text x=\"320\" y=\"34\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"700\" fill=\"#8f5600\">16 vnodes / node (Cassandra)</text>\n          <rect x=\"251\" y=\"94\" width=\"24\" height=\"11\" fill=\"#b45309\"/>\n          <rect x=\"285\" y=\"88\" width=\"24\" height=\"17\" fill=\"#b45309\"/>\n          <rect x=\"319\" y=\"52\" width=\"24\" height=\"53\" fill=\"#b45309\"/>\n          <rect x=\"353\" y=\"96\" width=\"24\" height=\"9\" fill=\"#b45309\"/>\n          <text x=\"320\" y=\"118\" text-anchor=\"middle\" font-size=\"7\" font-weight=\"700\" fill=\"#8f5600\">max/min = 8.62x</text>\n\n          <rect x=\"434\" y=\"16\" width=\"186\" height=\"110\" rx=\"8\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"1.2\"/>\n          <text x=\"527\" y=\"34\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"700\" fill=\"#1c5b2a\">256 vnodes / node (ScyllaDB)</text>\n          <rect x=\"458\" y=\"82\" width=\"24\" height=\"23\" fill=\"#1c5b2a\"/>\n          <rect x=\"492\" y=\"72\" width=\"24\" height=\"33\" fill=\"#1c5b2a\"/>\n          <rect x=\"526\" y=\"80\" width=\"24\" height=\"25\" fill=\"#1c5b2a\"/>\n          <rect x=\"560\" y=\"69\" width=\"24\" height=\"36\" fill=\"#1c5b2a\"/>\n          <text x=\"527\" y=\"118\" text-anchor=\"middle\" font-size=\"7\" font-weight=\"700\" fill=\"#1c5b2a\">max/min = 1.67x</text>\n        </svg>\n      </div>\n\n      <ul>\n        <li><strong>Two defining properties of consistent hashing:</strong> (1) roughly equal numbers of keys map to each shard, and (2) when the shard count changes, as few keys as possible move.</li>\n        <li><strong>Do not confuse the word \"consistent\":</strong> Consistent hashing has nothing to do with replica consistency (Chapter 6) or ACID consistency (Chapter 8); it simply describes a key's tendency to stay put on the same shard.</li>\n        <li><strong>Proportional random boundaries:</strong> Instead of fixing shards up front, <strong>Cassandra</strong> (default <strong>16</strong> ranges/node) and <strong>ScyllaDB</strong> (default <strong>256</strong> ranges/node) split the hash space proportionally to the number of nodes with random boundaries. When a new node joins, existing nodes transfer slices of several ranges to it.</li>\n        <li><strong>Modern alternatives:</strong> <strong>Rendezvous hashing</strong> (highest random weight) and <strong>jump consistent hashing</strong> also minimize movement, though they reassign individual keys scattered across nodes instead of splitting contiguous ranges.</li>\n      </ul>\n\n      <table class=\"guide-table\">\n        <tr><th>Algorithm</th><th>Rebalance Granularity</th><th>Key Benefit</th><th>Trade-Off</th></tr>\n        <tr><td>Hash-ring vnodes (Cassandra/ScyllaDB)</td><td>Slices of contiguous ranges</td><td>Proportional to node count; easy recovery</td><td>High vnode counts add metadata overhead</td></tr>\n        <tr><td>Rendezvous hashing</td><td>Individual keys</td><td>No ring state needed; easy weights</td><td>Computes hash per node per lookup</td></tr>\n        <tr><td>Jump consistent hash</td><td>Individual keys</td><td>Tiny memory &amp; ultra-fast</td><td>Only supports numbered buckets 0..N-1</td></tr>\n      </table>\n\n      <div class=\"callout-watchout\"><strong>Common Trap (Weak Hash + Few Vnodes):</strong> In our lab using non-avalanche FNV-1a on sequential node names, <code>vnodes=1</code> produced a massive 4,009.5x skew! Real databases pair strong mixing hashes like Murmur3 with many vnodes (16 to 256 per node) so every machine averages out evenly.</div>\n\n      <h4>How to Verify It</h4>\n      <pre><code>node /Users/karthik/dev/ddia2/notes/ch07-sharding-lab.mjs\n# Exp 2 (4 nodes, 10,000 keys):\n# vnodes/node=  1 | max/min=4009.50x\n# vnodes/node= 16 | max/min=8.62x\n# vnodes/node=256 | max/min=1.67x</code></pre>\n    ",
    "tip": "Consistent hashing keeps keys anchored when nodes come and go, and adding virtual nodes (16 to 256 per node) smooths out unlucky random boundaries across the ring.",
    "selfCheck": [
      {
        "q": "What does the word 'consistent' mean in consistent hashing?",
        "a": "That keys tend to remain assigned to the same shard when nodes are added or removed. It is unrelated to replica consistency or ACID transactions."
      },
      {
        "q": "Why do Cassandra and ScyllaDB assign 16 to 256 ranges (vnodes) per physical node instead of 1?",
        "a": "Random single boundaries can leave huge uneven gaps; averaging many smaller ranges per node balances storage and load much more evenly."
      },
      {
        "q": "How do rendezvous hashing and jump consistent hashing differ from range splitting when a node is added?",
        "a": "They reassign individual keys scattered across all existing nodes rather than splitting contiguous subranges from a few nodes."
      }
    ]
  },
  {
    "chapter": 7,
    "level": "intermediate",
    "title": "7.6 Skew, Hot Spots, Key Salting &amp; Auto vs. Manual Rebalancing",
    "body": "\n      <div class=\"plain-anchor\"><strong>In plain English:</strong> Even a perfect hash distributes <em>keys</em> evenly, not <em>traffic</em>; when one hot key (like a celebrity post or ICU broadcast alert) swamps one shard, you split writes with key salting, isolate it on a dedicated shard, or use adaptive capacity.</div>\n\n      <div class=\"terms-strip\">\n        <span class=\"terms-strip-label\">Terms in this section:</span>\n        <span class=\"term-chip\"><strong>Skew / Hot Shard</strong> (disproportionate data or query load on one shard)</span>\n        <span class=\"term-chip\">&middot; <strong>Hot Key</strong> (one key generating extreme reads/writes, e.g., broadcast unit)</span>\n        <span class=\"term-chip\">&middot; <strong>Key Salting</strong> (appending random digits like <code>#00..#99</code> to split writes across shards)</span>\n        <span class=\"term-chip\">&middot; <strong>Heat Management</strong> (cloud auto-splitting for hot partitions, e.g. S3 / DynamoDB adaptive capacity)</span>\n      </div>\n\n      <h4>Broadcast Hot Key Before &amp; After 2-Digit Salting (Lab: 8 Shards, 30% Hot Writes)</h4>\n      <div class=\"svg-wrap\">\n        <svg viewBox=\"0 0 640 148\" width=\"640\" height=\"148\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Bar chart showing unsalted ICU broadcast hot key overloading shard 6 with 3877 writes (38.8 percent) while 2-digit salting flattens the peak down to 1306 writes (13.1 percent) across all 8 shards\">\n          <text x=\"160\" y=\"20\" text-anchor=\"middle\" font-size=\"8.3\" font-weight=\"700\" fill=\"#a61b1b\">BEFORE: Unsalted (max 38.8% on Shard 6)</text>\n          <rect x=\"20\" y=\"28\" width=\"280\" height=\"106\" rx=\"7\" fill=\"#fef2f2\" stroke=\"#a61b1b\" stroke-width=\"1.2\"/>\n          <rect x=\"34\" y=\"96\" width=\"24\" height=\"19\" fill=\"#64748b\"/>\n          <rect x=\"66\" y=\"95\" width=\"24\" height=\"20\" fill=\"#64748b\"/>\n          <rect x=\"98\" y=\"95\" width=\"24\" height=\"20\" fill=\"#64748b\"/>\n          <rect x=\"130\" y=\"96\" width=\"24\" height=\"19\" fill=\"#64748b\"/>\n          <rect x=\"162\" y=\"94\" width=\"24\" height=\"21\" fill=\"#64748b\"/>\n          <rect x=\"194\" y=\"95\" width=\"24\" height=\"20\" fill=\"#64748b\"/>\n          <rect x=\"226\" y=\"42\" width=\"24\" height=\"73\" fill=\"#a61b1b\"/>\n          <rect x=\"258\" y=\"94\" width=\"24\" height=\"21\" fill=\"#64748b\"/>\n          <text x=\"238\" y=\"39\" text-anchor=\"middle\" font-size=\"6.4\" font-weight=\"700\" fill=\"#a61b1b\">3,877</text>\n          <text x=\"160\" y=\"128\" text-anchor=\"middle\" font-size=\"6.6\" fill=\"#a61b1b\">Read cost: 1 shard &#183; Write bottleneck: Shard 6!</text>\n\n          <text x=\"480\" y=\"20\" text-anchor=\"middle\" font-size=\"8.3\" font-weight=\"700\" fill=\"#1c5b2a\">AFTER: Salted #00..#99 (max 13.1%)</text>\n          <rect x=\"340\" y=\"28\" width=\"280\" height=\"106\" rx=\"7\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"1.2\"/>\n          <rect x=\"354\" y=\"88\" width=\"24\" height=\"27\" fill=\"#1c5b2a\"/>\n          <rect x=\"386\" y=\"86\" width=\"24\" height=\"29\" fill=\"#1c5b2a\"/>\n          <rect x=\"418\" y=\"87\" width=\"24\" height=\"28\" fill=\"#1c5b2a\"/>\n          <rect x=\"450\" y=\"88\" width=\"24\" height=\"27\" fill=\"#1c5b2a\"/>\n          <rect x=\"482\" y=\"86\" width=\"24\" height=\"29\" fill=\"#1c5b2a\"/>\n          <rect x=\"514\" y=\"87\" width=\"24\" height=\"28\" fill=\"#1c5b2a\"/>\n          <rect x=\"546\" y=\"87\" width=\"24\" height=\"28\" fill=\"#1c5b2a\"/>\n          <rect x=\"578\" y=\"86\" width=\"24\" height=\"29\" fill=\"#1c5b2a\"/>\n          <text x=\"480\" y=\"76\" text-anchor=\"middle\" font-size=\"7\" fill=\"#1c5b2a\">Peak dropped 3x: 1,190 to 1,306 / shard</text>\n          <text x=\"480\" y=\"128\" text-anchor=\"middle\" font-size=\"6.6\" fill=\"#8f5600\">Read cost: fan out to all 100 salted keys &amp; merge!</text>\n        </svg>\n      </div>\n\n      <ul>\n        <li><strong>Application-level salting trade-off:</strong> Appending 2 random digits (<code>00</code>-<code>99</code>) spreads writes for one hot key across 100 logical keys. The price: reads must fetch and combine all 100 keys, so salting helps <em>write-hot</em> keys but does not reduce total read work. Only salt known hot keys (needs bookkeeping as viral keys heat up and cool down).</li>\n        <li><strong>Dedicated shard isolation:</strong> Range and hash-range systems can isolate a single hot key into its own shard, even pinning it to a dedicated machine. Cloud stores like <strong>S3</strong> (heat management) and <strong>DynamoDB</strong> (adaptive capacity) automate this internally.</li>\n        <li><strong>Automatic vs. manual rebalancing:</strong> Fully automatic rebalancing saves toil and autoscales, while manual rebalancing prevents surprises and lets you pre-scale for known spikes (e.g., Cyber Monday or World Cup ticket drops). <strong>Couchbase</strong> and <strong>Riak</strong> take a middle ground: suggest a plan automatically, then wait for a human to commit it.</li>\n      </ul>\n\n      <table class=\"guide-table\">\n        <tr><th>Rebalancing Mode</th><th>Strength</th><th>Risk</th></tr>\n        <tr><td>Fully automatic</td><td>Low toil; reacts fast to traffic shifts</td><td>Can trigger cascading failures if slow node looks dead</td></tr>\n        <tr><td>Semi-automatic (suggest + commit)</td><td>Automation computes math; human gates risk</td><td>Slower response to surprise 3 AM spikes</td></tr>\n        <tr><td>Manual</td><td>Zero surprises; great for planned surges</td><td>Highest ops burden; easy to delay too long</td></tr>\n      </table>\n\n      <div class=\"callout-watchout\"><strong>Common Trap (Auto-Rebalance + Auto-Failure-Detection Storm):</strong> If an overloaded node responds slowly, other nodes may falsely declare it dead and automatically copy its shards elsewhere. The extra rebalancing traffic overloads healthy nodes too, triggering a cascading cluster failure!</div>\n\n      <h4>How to Verify It</h4>\n      <pre><code>node /Users/karthik/dev/ddia2/notes/ch07-sharding-lab.mjs\n# Exp 3 (30% writes to unit:ICU_BROADCAST):\n# Unsalted max shard: 3877/10000 (38.8%)\n# Salted #00..#99:    1306/10000 (13.1%)</code></pre>\n    ",
    "tip": "Key salting kills write hot spots at the cost of scatter-gather reads; keep a human in the loop for rebalancing unless you have proven safeguards against cascading storms.",
    "selfCheck": [
      {
        "q": "Why doesn't consistent hashing solve a celebrity or broadcast hot key?",
        "a": "Consistent hashing distributes KEYS evenly, not REQUESTS. All traffic for one viral key still hashes to the single shard owning that key."
      },
      {
        "q": "Why should you only salt hot keys instead of every key in the table?",
        "a": "Salting forces reads to query all N salted variants (e.g., 100 keys) and merge them, adding massive read overhead to the 99.9% of keys that are not hot."
      },
      {
        "q": "How can combining automatic failure detection with automatic rebalancing cause a cascading outage?",
        "a": "A temporarily overloaded node looks dead, triggering shard copies that saturate the network and CPU of neighboring nodes, causing them to look dead too."
      }
    ]
  },
  {
    "chapter": 7,
    "level": "advanced",
    "title": "7.7 Request Routing &amp; Coordination Services",
    "body": "\n      <div class=\"plain-anchor\"><strong>In plain English:</strong> Unlike stateless app servers behind a round-robin load balancer, a sharded database read or write must reach a node that actually holds that shard, using forwarding, a routing tier, or a shard-aware client backed by consensus metadata.</div>\n\n      <div class=\"terms-strip\">\n        <span class=\"terms-strip-label\">Terms in this section:</span>\n        <span class=\"term-chip\"><strong>Request Routing</strong> (resolving a partition key to the owning node's IP:port)</span>\n        <span class=\"term-chip\">&middot; <strong>Coordination Service</strong> (ZooKeeper, etcd, or built-in Raft storing authoritative shard maps)</span>\n        <span class=\"term-chip\">&middot; <strong>Gossip Protocol</strong> (peer-to-peer rumor sharing of cluster state, e.g., Riak)</span>\n      </div>\n\n      <h4>Three Ways to Route a Request to the Right Shard</h4>\n      <div class=\"svg-wrap\">\n        <svg viewBox=\"0 0 640 162\" width=\"640\" height=\"162\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Three request routing architectures: contact any node which forwards to the owner, send all traffic through a shard-aware routing tier like mongos, or use a shard-aware client connecting directly to the owning node\">\n          <!-- Option 1 -->\n          <rect x=\"14\" y=\"16\" width=\"194\" height=\"130\" rx=\"8\" fill=\"#eef3f8\" stroke=\"#003366\" stroke-width=\"1.2\"/>\n          <text x=\"111\" y=\"34\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" fill=\"#003366\">1. Any Node + Forward</text>\n          <rect x=\"28\" y=\"48\" width=\"54\" height=\"24\" rx=\"4\" fill=\"#fff\" stroke=\"#003366\" stroke-width=\"1\"/>\n          <text x=\"55\" y=\"63\" text-anchor=\"middle\" font-size=\"7\" fill=\"#003366\">Client</text>\n          <line class=\"anim-flow\" x1=\"82\" y1=\"60\" x2=\"108\" y2=\"60\" stroke=\"#003366\" stroke-width=\"1.3\"/>\n          <rect x=\"110\" y=\"46\" width=\"84\" height=\"28\" rx=\"4\" fill=\"#fef6df\" stroke=\"#b45309\" stroke-width=\"1\"/>\n          <text x=\"152\" y=\"63\" text-anchor=\"middle\" font-size=\"6.8\" fill=\"#8f5600\">Node 1 (wrong)</text>\n          <line class=\"anim-flow\" x1=\"152\" y1=\"74\" x2=\"152\" y2=\"96\" stroke=\"#b45309\" stroke-width=\"1.3\"/>\n          <rect x=\"110\" y=\"98\" width=\"84\" height=\"28\" rx=\"4\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"1\"/>\n          <text x=\"152\" y=\"115\" text-anchor=\"middle\" font-size=\"6.8\" font-weight=\"700\" fill=\"#1c5b2a\">Node 2 (owner)</text>\n\n          <!-- Option 2 -->\n          <rect x=\"223\" y=\"16\" width=\"194\" height=\"130\" rx=\"8\" fill=\"#eef3f8\" stroke=\"#003366\" stroke-width=\"1.2\"/>\n          <text x=\"320\" y=\"34\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" fill=\"#003366\">2. Routing Tier (mongos)</text>\n          <rect x=\"237\" y=\"72\" width=\"46\" height=\"24\" rx=\"4\" fill=\"#fff\" stroke=\"#003366\" stroke-width=\"1\"/>\n          <text x=\"260\" y=\"87\" text-anchor=\"middle\" font-size=\"7\" fill=\"#003366\">Client</text>\n          <line class=\"anim-flow\" x1=\"283\" y1=\"84\" x2=\"300\" y2=\"84\" stroke=\"#003366\" stroke-width=\"1.3\"/>\n          <rect x=\"302\" y=\"66\" width=\"48\" height=\"36\" rx=\"4\" fill=\"#003366\"/>\n          <text x=\"326\" y=\"82\" text-anchor=\"middle\" font-size=\"6.4\" font-weight=\"700\" fill=\"#fcba19\">Router</text>\n          <text x=\"326\" y=\"93\" text-anchor=\"middle\" font-size=\"5.6\" fill=\"#cbd5e1\">shard map</text>\n          <line class=\"anim-flow\" x1=\"350\" y1=\"84\" x2=\"365\" y2=\"108\" stroke=\"#1c5b2a\" stroke-width=\"1.3\"/>\n          <rect x=\"360\" y=\"98\" width=\"46\" height=\"28\" rx=\"4\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"1\"/>\n          <text x=\"383\" y=\"115\" text-anchor=\"middle\" font-size=\"6.5\" font-weight=\"700\" fill=\"#1c5b2a\">Owner</text>\n\n          <!-- Option 3 -->\n          <rect x=\"432\" y=\"16\" width=\"194\" height=\"130\" rx=\"8\" fill=\"#eef3f8\" stroke=\"#003366\" stroke-width=\"1.2\"/>\n          <text x=\"529\" y=\"34\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" fill=\"#003366\">3. Shard-Aware Client</text>\n          <rect x=\"446\" y=\"54\" width=\"66\" height=\"34\" rx=\"4\" fill=\"#003366\"/>\n          <text x=\"479\" y=\"69\" text-anchor=\"middle\" font-size=\"6.8\" font-weight=\"700\" fill=\"#fcba19\">Smart Client</text>\n          <text x=\"479\" y=\"80\" text-anchor=\"middle\" font-size=\"5.7\" fill=\"#cbd5e1\">caches map</text>\n          <line class=\"anim-flow\" x1=\"512\" y1=\"71\" x2=\"548\" y2=\"106\" stroke=\"#1c5b2a\" stroke-width=\"1.4\"/>\n          <rect x=\"546\" y=\"98\" width=\"66\" height=\"28\" rx=\"4\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"1\"/>\n          <text x=\"579\" y=\"115\" text-anchor=\"middle\" font-size=\"6.8\" font-weight=\"700\" fill=\"#1c5b2a\">Node 2 (direct)</text>\n          <text x=\"529\" y=\"138\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#1c5b2a\">Lowest latency (no extra hop)</text>\n        </svg>\n      </div>\n\n      <ul>\n        <li><strong>Three hard problems in every routing tier:</strong> (1) How do you avoid a single point of failure or <em>split brain</em> in the coordinator deciding shard ownership? (2) How do routers learn promptly when a shard moves? (3) How do you safely handle in-flight requests during a live cutover?</li>\n        <li><strong>Consensus-backed metadata stores:</strong> <strong>ZooKeeper</strong> (HBase, SolrCloud) and <strong>etcd</strong> (Kubernetes) hold the authoritative shard-to-node map and push change notifications. <strong>MongoDB</strong> uses config servers + <code>mongos</code> routers. <strong>Kafka</strong>, <strong>YugabyteDB</strong>, <strong>TiDB</strong>, and <strong>ScyllaDB</strong> embed <strong>Raft</strong> consensus directly.</li>\n        <li><strong>Gossip alternative (Riak):</strong> Nodes share topology updates peer-to-peer with no central coordinator. It is weaker and can briefly disagree on ownership (split brain), which leaderless databases tolerate because they already expect weak consistency.</li>\n        <li><strong>DNS + OLAP note:</strong> Clients still use DNS to discover stable node or router IPs. Analytical (OLAP) databases typically fan out joins and aggregations across many shards in parallel (covered in Chapter 11) instead of routing to one shard.</li>\n      </ul>\n\n      <table class=\"guide-table\">\n        <tr><th>Coordinator Style</th><th>Examples</th><th>Split-Brain Risk</th><th>Extra Network Hop?</th></tr>\n        <tr><td>External consensus (ZooKeeper / etcd)</td><td>HBase, SolrCloud, Kubernetes</td><td>Protected by quorum</td><td>Depends on routing tier</td></tr>\n        <tr><td>Embedded Raft</td><td>Kafka, YugabyteDB, TiDB, ScyllaDB</td><td>Protected by quorum</td><td>Smart client = 0 extra hops</td></tr>\n        <tr><td>Gossip protocol</td><td>Riak</td><td>Possible briefly</td><td>Contact any node = 0 or 1 hop</td></tr>\n      </table>\n\n      <div class=\"callout-watchout\"><strong>Common Trap (Stale Routing Cache During Cutover):</strong> When a shard moves from Node 1 to Node 2, clients with cached routing tables can still send writes to Node 1. Without a fencing check or redirect protocol rejecting stale requests, writes can land on the old owner and vanish!</div>\n\n      <h4>How to Verify It</h4>\n      <pre><code>-- Inspect shard/partition placement metadata in a running MongoDB router (mongos):\nsh.status()\n-- Or check Kafka partition leaders / ISRs (metadata managed via built-in Raft / KRaft):\nkafka-topics.sh --describe --topic alerts --bootstrap-server localhost:9092</code></pre>\n    ",
    "tip": "Consensus-backed metadata (ZooKeeper, etcd, or embedded Raft) prevents two nodes from claiming the same shard during cutovers; smart clients skip extra network hops once they subscribe to updates.",
    "selfCheck": [
      {
        "q": "How does request routing for a sharded database differ from load balancing stateless web servers?",
        "a": "Any stateless web server can handle any request, whereas a sharded DB request must land on a node that actually holds a replica of the target shard."
      },
      {
        "q": "Why do HBase, Kafka, and ScyllaDB use ZooKeeper or Raft instead of gossip for shard assignments?",
        "a": "Consensus guarantees a single authoritative shard-to-node map and prevents split brain where two nodes disagree about who owns a shard."
      },
      {
        "q": "What is the main latency advantage of a shard-aware client over a routing tier?",
        "a": "The client connects directly to the owning node with zero intermediary hop, saving network latency on every read and write."
      }
    ]
  },
  {
    "chapter": 7,
    "level": "advanced",
    "title": "7.8 Secondary Indexes: Local (Document-Partitioned) vs. Global (Term-Partitioned)",
    "body": "\n      <div class=\"plain-anchor\"><strong>In plain English:</strong> Secondary indexes do not line up neatly with the primary shard key: <em>local</em> indexes keep writes fast (1 shard) but force scatter-gather reads across every shard, while <em>global</em> indexes keep single-term reads fast (1 shard) but make writes touch multiple shards.</div>\n\n      <div class=\"terms-strip\">\n        <span class=\"terms-strip-label\">Terms in this section:</span>\n        <span class=\"term-chip\"><strong>Local Secondary Index</strong> (document-partitioned: each shard indexes only its own records)</span>\n        <span class=\"term-chip\">&middot; <strong>Global Secondary Index</strong> (term-partitioned: separately sharded by the indexed value/term)</span>\n        <span class=\"term-chip\">&middot; <strong>Postings List</strong> (list of record IDs matching a term like <code>color:red</code>)</span>\n        <span class=\"term-chip\">&middot; <strong>Tail Latency Amplification</strong> (query waiting for the slowest of N shards spikes p95/p99)</span>\n      </div>\n\n      <h4>Local vs. Global Secondary Index Architecture</h4>\n      <div class=\"svg-wrap\">\n        <svg viewBox=\"0 0 640 162\" width=\"640\" height=\"162\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Side-by-side comparison of local document-partitioned secondary index where writes hit 1 shard and reads scatter-gather all shards, versus global term-partitioned secondary index where reading color red hits 1 index shard but writing touches multiple index shards\">\n          <!-- Local -->\n          <rect x=\"16\" y=\"14\" width=\"296\" height=\"134\" rx=\"8\" fill=\"#eef3f8\" stroke=\"#003366\" stroke-width=\"1.2\"/>\n          <text x=\"164\" y=\"32\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"700\" fill=\"#003366\">Local (Document-Partitioned)</text>\n          <rect x=\"30\" y=\"44\" width=\"124\" height=\"58\" rx=\"5\" fill=\"#fff\" stroke=\"#003366\" stroke-width=\"1\"/>\n          <text x=\"92\" y=\"59\" text-anchor=\"middle\" font-size=\"7.2\" font-weight=\"700\" fill=\"#003366\">Shard 0 (IDs 0-499)</text>\n          <text x=\"92\" y=\"75\" text-anchor=\"middle\" font-size=\"6.8\" fill=\"#334155\">color:red &#8594; [12, 88]</text>\n          <text x=\"92\" y=\"90\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#1c5b2a\">W touches ONLY Shard 0</text>\n          <rect x=\"174\" y=\"44\" width=\"124\" height=\"58\" rx=\"5\" fill=\"#fff\" stroke=\"#003366\" stroke-width=\"1\"/>\n          <text x=\"236\" y=\"59\" text-anchor=\"middle\" font-size=\"7.2\" font-weight=\"700\" fill=\"#003366\">Shard 1 (IDs 500-999)</text>\n          <text x=\"236\" y=\"75\" text-anchor=\"middle\" font-size=\"6.8\" fill=\"#334155\">color:red &#8594; [512, 740]</text>\n          <text x=\"236\" y=\"90\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#1c5b2a\">W touches ONLY Shard 1</text>\n          <rect x=\"30\" y=\"110\" width=\"268\" height=\"28\" rx=\"5\" fill=\"#fef6df\" stroke=\"#b45309\" stroke-width=\"1\"/>\n          <text x=\"164\" y=\"127\" text-anchor=\"middle\" font-size=\"6.9\" font-weight=\"700\" fill=\"#8f5600\">R color=red &#8594; scatter-gather ALL shards (tail p95 spikes!)</text>\n\n          <!-- Global -->\n          <rect x=\"328\" y=\"14\" width=\"296\" height=\"134\" rx=\"8\" fill=\"#eaf4ec\" stroke=\"#1c5b2a\" stroke-width=\"1.2\"/>\n          <text x=\"476\" y=\"32\" text-anchor=\"middle\" font-size=\"8.4\" font-weight=\"700\" fill=\"#1c5b2a\">Global (Term-Partitioned)</text>\n          <rect x=\"342\" y=\"44\" width=\"124\" height=\"58\" rx=\"5\" fill=\"#fff\" stroke=\"#1c5b2a\" stroke-width=\"1\"/>\n          <text x=\"404\" y=\"59\" text-anchor=\"middle\" font-size=\"7.2\" font-weight=\"700\" fill=\"#1c5b2a\">Index Shard 0 (a-r)</text>\n          <text x=\"404\" y=\"75\" text-anchor=\"middle\" font-size=\"6.8\" fill=\"#334155\">color:red &#8594; [12,88,512,740]</text>\n          <text x=\"404\" y=\"90\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#1c5b2a\">R 1 term = 1 index shard!</text>\n          <rect x=\"486\" y=\"44\" width=\"124\" height=\"58\" rx=\"5\" fill=\"#fff\" stroke=\"#1c5b2a\" stroke-width=\"1\"/>\n          <text x=\"548\" y=\"59\" text-anchor=\"middle\" font-size=\"7.2\" font-weight=\"700\" fill=\"#1c5b2a\">Index Shard 1 (s-z)</text>\n          <text x=\"548\" y=\"75\" text-anchor=\"middle\" font-size=\"6.8\" fill=\"#334155\">color:silver &#8594; [42,601]</text>\n          <text x=\"548\" y=\"90\" text-anchor=\"middle\" font-size=\"6.2\" fill=\"#a61b1b\">W hits multiple index shards</text>\n          <rect x=\"342\" y=\"110\" width=\"268\" height=\"28\" rx=\"5\" fill=\"#fef2f2\" stroke=\"#a61b1b\" stroke-width=\"1\"/>\n          <text x=\"476\" y=\"127\" text-anchor=\"middle\" font-size=\"6.9\" font-weight=\"700\" fill=\"#a61b1b\">Needs distributed tx (sync) or async updates (stale reads)</text>\n        </svg>\n      </div>\n\n      <ul>\n        <li><strong>Local index tail-latency math (Lab: per-shard p95 = 5% slow):</strong> Even when shards run in parallel, waiting for ALL shards amplifies tail latency: 4 shards = <strong>18.5%</strong> slow, 16 shards = <strong>56.0%</strong> slow, 32 shards = <strong>80.6%</strong> slow, 64 shards = <strong>96.2%</strong> slow! Adding shards stores more data, but does <em>not</em> scale full-search query throughput.</li>\n        <li><strong>Who uses local indexes:</strong> <strong>MongoDB</strong>, <strong>Riak</strong>, <strong>Cassandra</strong>, <strong>Elasticsearch</strong>, <strong>SolrCloud</strong>, and <strong>VoltDB</strong>.</li>\n        <li><strong>Global index multi-term caveat:</strong> Fetching a single term's postings list hits 1 index shard, yet fetching the full rows still hits the record shards. Computing <code>AND</code> across two terms on different index shards may pull long postings lists across the network to intersect them.</li>\n        <li><strong>Who uses global indexes:</strong> <strong>CockroachDB</strong>, <strong>TiDB</strong>, and <strong>YugabyteDB</strong> (updated via distributed transactions); <strong>DynamoDB</strong> supports both local and global (global updates are <em>asynchronous</em>, so reads can be stale!).</li>\n      </ul>\n\n      <table class=\"guide-table\">\n        <tr><th>Dimension</th><th>Local (Document-Partitioned)</th><th>Global (Term-Partitioned)</th></tr>\n        <tr><td>Write path</td><td>Fast (1 shard only)</td><td>Complex (multiple index shards)</td></tr>\n        <tr><td>Single-term index read</td><td>Scatter-gather ALL shards</td><td>1 index shard for postings list</td></tr>\n        <tr><td>Multi-term <code>AND</code></td><td>Intersect locally per shard</td><td>Network transfer + intersect postings lists</td></tr>\n        <tr><td>Consistency</td><td>Matches shard locally</td><td>Sync distributed tx OR async (stale)</td></tr>\n      </table>\n\n      <div class=\"callout-watchout\"><strong>Common Trap (Hand-Rolling Secondary Indexes in App Code):</strong> On a pure key-value store, updating a separate index key from application code without multi-object transactions causes race conditions and partial write failures that permanently desync the index from your data.</div>\n\n      <h4>How to Verify It</h4>\n      <pre><code>node /Users/karthik/dev/ddia2/notes/ch07-sharding-lab.mjs\n# Exp 4 (per-shard p95 = 5% slow):\n# shards= 1 ->  5.0% slow query rate\n# shards=16 -> 56.0% slow query rate\n# shards=64 -> 96.2% slow query rate</code></pre>\n    ",
    "tip": "Local secondary indexes optimize writes at the cost of scatter-gather tail latency across every shard; global indexes optimize single-term reads at the cost of multi-shard writes (distributed transactions or async staleness).",
    "selfCheck": [
      {
        "q": "Why does adding more shards NOT increase query throughput for a scatter-gather query on a local secondary index?",
        "a": "Because every shard still has to execute every query that lacks the partition key, so total per-node work stays just as high while tail latency gets worse."
      },
      {
        "q": "Why can DynamoDB global secondary index reads return stale data?",
        "a": "DynamoDB updates global secondary indexes asynchronously after writing the base item, creating replication-like lag between the table and the index."
      },
      {
        "q": "With 16 shards and a 5% chance any shard hits its p95 latency, why are 56% of scatter-gather queries slow?",
        "a": "The query finishes only when the slowest shard replies: 1 - (0.95)^16 = 56.0% chance at least one shard is slow."
      }
    ]
  }
];
