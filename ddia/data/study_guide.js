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
      </ul>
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
      <div class="plain-anchor"><strong>In plain English:</strong> When reading is painfully expensive (like merging 200 accounts on every feed refresh), precompute each user's feed on write, except for mega-celebrities where you merge on read.</div>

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
      <div class="plain-anchor"><strong>In plain English:</strong> Despite its name, Postgres <code>TIMESTAMPTZ</code> does <em>not</em> store a timezone sticker. It stores one universal UTC stopwatch tick and converts it to your local clock only when displaying it.</div>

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
    `,
    tip: "Rule of thumb: instants get TIMESTAMPTZ, birthdays and calendar dates get DATE.",
    selfCheck: [
      { q: "Does Postgres store '-07' inside a TIMESTAMPTZ column on disk?", a: "No. It stores an 8-byte signed integer of microseconds since 2000-01-01 UTC and shifts to your session TimeZone only at read time." },
      { q: "Why does TIMESTAMPTZ max out at 294,276 AD?", a: "Because a signed 64-bit integer holds ~292,276 years of microseconds forward from Postgres's 2000-01-01 epoch." },
      { q: "Why should Date of Birth use DATE instead of TIMESTAMPTZ?", a: "TIMESTAMPTZ can shift midnight UTC backward across timezones, silently turning a birthday into the previous day." }
    ]
  }
];
