(function () {
  const ch = window.CHAPTER_NUM;
  const meta = window.CHAPTER_META || {};
  const guideCards = (window.QUIZ_STUDY_GUIDE || []).filter(c => c.chapter === ch);
  const topicPrefix = `Ch. ${ch}:`;

  // Dark mode sync with index.html & index.html
  const THEME_KEY = "devquiz_dark_mode_v1";
  const themeBtn = document.getElementById("themeBtn");
  if (localStorage.getItem(THEME_KEY) === "1") document.body.classList.add("dark");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const dark = document.body.classList.toggle("dark");
      localStorage.setItem(THEME_KEY, dark ? "1" : "0");
    });
  }

  // Hero
  document.getElementById("chEyebrow").textContent = `Chapter ${String(ch).padStart(2, "0")}`;
  document.getElementById("chTitle").innerHTML = meta.titleHtml || meta.title || `Chapter ${ch}`;
  document.getElementById("chIntro").textContent = meta.intro || "";

  // Build section IDs & TOC
  const secLinks = guideCards.map((c, idx) => {
    const numMatch = c.title.match(/^(\d+\.\d+[a-z]?)/);
    const label = numMatch ? `§${numMatch[1]}` : `${idx + 1}`;
    const shortTitle = c.title.replace(/^\d+\.\d+[a-z]?\s*/, "");
    return { id: `sec-${idx + 1}`, label, shortTitle };
  });

  const tocGrid = document.getElementById("tocGrid");
  tocGrid.innerHTML = secLinks.map(s =>
    `<a class="toc-item" href="#${s.id}"><span class="toc-sec">${s.label}</span><span>${s.shortTitle}</span></a>`
  ).join("")
  + (meta.appendixHtml ? `<a class="toc-item" href="#appendix"><span class="toc-sec amber">App.</span><span>Appendix &amp; Quick Reference</span></a>` : "")
  + `<a class="toc-item" href="#exercises"><span class="toc-sec amber">Ex.</span><span>Exercises, with worked solutions</span></a>`;

  // Render guide sections
  const sectionsEl = document.getElementById("sectionsContainer");
  sectionsEl.innerHTML = guideCards.map((c, idx) => {
    const scHtml = (c.selfCheck || []).length ? `
      <div class="sc-box">
        <div class="sc-title">Quick Self-Check (${c.selfCheck.length}, tap to reveal)</div>
        ${c.selfCheck.map((s, si) => `
          <div class="sc-item">
            <button type="button" class="sc-q" data-sc="${idx}-${si}" aria-expanded="false">
              <span><strong>${si + 1}.</strong> ${s.q}</span>
              <span class="sc-icon" aria-hidden="true"></span>
            </button>
            <div class="sc-a" id="sc-${idx}-${si}">${s.a}</div>
          </div>
        `).join("")}
      </div>` : "";

    const tipHtml = c.tip ? `<div class="guide-tip"><strong>Architect's Takeaway:</strong> ${c.tip}</div>` : "";
    return `
      <article class="section-card" id="sec-${idx + 1}">
        <div class="section-head">
          <h2>${c.title}</h2>
          <span class="level-pill ${c.level || "intermediate"}">${c.level || ""}</span>
        </div>
        ${c.body}
        ${tipHtml}
        ${scHtml}
      </article>
    `;
  }).join("");

  sectionsEl.querySelectorAll("[data-sc]").forEach(btn => {
    btn.addEventListener("click", () => {
      const open = document.getElementById("sc-" + btn.dataset.sc).classList.toggle("open");
      btn.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  // Appendix
  if (meta.appendixHtml) {
    document.getElementById("appendixContainer").innerHTML = `
      <section class="major-section" id="appendix">
        <div class="major-eyebrow">Appendix</div>
        <h2>${meta.appendixTitle || "Quick Reference Appendix"}</h2>
        <p class="major-lead">${meta.appendixLead || "Commands, checklists, and reference tables tied directly to this chapter."}</p>
        <div class="section-card">${meta.appendixHtml}</div>
      </section>
    `;
  }

  // Exercises grouped by stage (Easy / Medium / Hard / Very Hard)
  const stageSources = [
    { num: 1, title: "Easy", sub: "Core Models" },
    { num: 2, title: "Medium", sub: "Trade-Offs" },
    { num: 3, title: "Hard", sub: "Scenarios" },
    { num: 4, title: "Very Hard", sub: "Architect" }
  ];
  const letters = ["A", "B", "C", "D"];
  let globalIdx = 0;
  let groupsHtml = "";

  stageSources.forEach(st => {
    const raw = ((window.QUIZ_STAGES && window.QUIZ_STAGES[st.num]) || []);
    const qs = raw.filter(q => (q.topic || "").startsWith(topicPrefix));
    if (!qs.length) return;
    const startNum = globalIdx + 1;
    const endNum = globalIdx + qs.length;
    groupsHtml += `
      <div class="ex-group-head">
        <h3>${st.title}</h3>
        <div class="ex-group-sub">${st.sub} &middot; Exercises ${startNum}&ndash;${endNum}</div>
      </div>
    `;
    groupsHtml += qs.map(q => {
      globalIdx += 1;
      const exId = globalIdx;
      const opts = q.options.map((opt, oi) => `
        <button type="button" class="ex-opt" data-ex="${exId}" data-oi="${oi}" data-ans="${q.answerIndex}">
          <span class="ex-letter">${letters[oi]}</span>
          <span>${opt}</span>
        </button>
      `).join("");
      return `
        <div class="ex-card">
          <div class="ex-num">Exercise ${exId}</div>
          <div class="ex-q">${q.question}</div>
          ${q.svg ? `<div class="svg-wrap" style="margin:12px 0;">${q.svg}</div>` : ""}
          <div class="ex-opts">${opts}</div>
          <button type="button" class="ex-sol-btn" data-sol="${exId}">Show solution &rarr;</button>
          <div class="ex-sol" id="sol-${exId}">
            <p><strong>Correct answer: (${letters[q.answerIndex]})</strong></p>
            ${q.explanation}
          </div>
        </div>
      `;
    }).join("");
  });

  document.getElementById("exercisesContainer").innerHTML = `
    <section class="major-section" id="exercises">
      <div class="major-eyebrow">Exercises</div>
      <h2>Exercises</h2>
      <p class="major-lead">${globalIdx} interactive problems grouped by difficulty. Try each one before opening its worked solution.</p>
      <button type="button" class="btn-outline" id="toggleAllSols">Show every solution</button>
      ${groupsHtml}
    </section>
  `;

  // Interactive option clicks
  document.querySelectorAll(".ex-opt").forEach(btn => {
    btn.addEventListener("click", () => {
      const exId = btn.dataset.ex;
      const chosen = Number(btn.dataset.oi);
      const ans = Number(btn.dataset.ans);
      const siblings = document.querySelectorAll(`.ex-opt[data-ex="${exId}"]`);
      siblings.forEach(s => {
        s.classList.remove("correct", "wrong");
        if (Number(s.dataset.oi) === ans) s.classList.add("correct");
      });
      if (chosen !== ans) btn.classList.add("wrong");
      document.getElementById("sol-" + exId).classList.add("open");
    });
  });

  // Per-question solution toggle
  document.querySelectorAll(".ex-sol-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const sol = document.getElementById("sol-" + btn.dataset.sol);
      const open = sol.classList.toggle("open");
      btn.innerHTML = open ? "Hide solution &uarr;" : "Show solution &rarr;";
    });
  });

  // Show/hide every solution button
  let allOpen = false;
  document.getElementById("toggleAllSols").addEventListener("click", (e) => {
    allOpen = !allOpen;
    document.querySelectorAll(".ex-sol").forEach(s => s.classList.toggle("open", allOpen));
    document.querySelectorAll(".ex-sol-btn").forEach(b => {
      b.innerHTML = allOpen ? "Hide solution &uarr;" : "Show solution &rarr;";
    });
    e.target.textContent = allOpen ? "Hide every solution" : "Show every solution";
  });

  // Bottom nav
  const navEl = document.getElementById("chNav");
  navEl.innerHTML = `
    ${meta.prevHref ? `<a href="${meta.prevHref}">&larr; ${meta.prevLabel}</a>` : `<a href="index.html">&larr; All Chapters</a>`}
    <a href="quiz.html?quiz=${ch}">Sprint Quiz Mode &rarr;</a>
    ${meta.nextHref ? `<a href="${meta.nextHref}">${meta.nextLabel} &rarr;</a>` : `<a href="index.html">All 14 Chapters &rarr;</a>`}
  `;

  // Subtle attribution disclaimer footer
  const disc = document.createElement("p");
  disc.style.cssText = "margin:28px 0 0;font-family:var(--serif);font-style:italic;font-size:0.82rem;line-height:1.5;color:var(--muted);opacity:0.85;text-align:center;";
  disc.innerHTML = "Unofficial personal study companion. All notes, diagrams, and benchmark experiments are original (measured locally on a consumer Mac mini). Designing Data-Intensive Applications (2nd Edition) is &copy; Martin Kleppmann, Chris Riccomini, and O&rsquo;Reilly Media; not affiliated with or endorsed by the authors or publisher.";
  navEl.insertAdjacentElement("afterend", disc);

  // Minimal 2px reading progress bar
  const prog = document.createElement("div");
  prog.className = "read-progress";
  document.body.appendChild(prog);
  const updateProg = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.width = h > 0 ? `${Math.min(100, (window.scrollY / h) * 100)}%` : "0%";
  };
  window.addEventListener("scroll", updateProg, { passive: true });
  updateProg();

  // Click-to-expand image & inline SVG lightbox (Escape / backdrop / X to close)
  const lb = document.createElement("div");
  lb.className = "img-lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.innerHTML = `<button type="button" class="img-lightbox-close" aria-label="Close image">&times;</button><img alt="" /><div class="img-lightbox-stage"></div><div class="img-lightbox-cap"></div>`;
  document.body.appendChild(lb);

  const lbImg = lb.querySelector("img");
  const lbStage = lb.querySelector(".img-lightbox-stage");
  const lbCap = lb.querySelector(".img-lightbox-cap");
  const closeLb = () => {
    lb.classList.remove("open");
    lbImg.style.display = "none";
    lbImg.removeAttribute("src");
    lbStage.classList.remove("open");
    lbStage.innerHTML = "";
    document.body.style.overflow = "";
  };

  document.addEventListener("click", (e) => {
    const target = e.target;
    if (target.closest && target.closest(".img-lightbox")) return;

    if (target.tagName === "IMG" && target.closest(".section-card, .svg-wrap")) {
      lbStage.classList.remove("open");
      lbStage.innerHTML = "";
      lbImg.style.display = "block";
      lbImg.src = target.currentSrc || target.src;
      lbImg.alt = target.alt || "";
      lbCap.textContent = target.alt ? `${target.alt} (Press Esc or click outside to close)` : "Press Esc or click outside to close";
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
      return;
    }

    const svg = target.closest && target.closest(".svg-wrap svg");
    if (svg) {
      lbImg.style.display = "none";
      lbImg.removeAttribute("src");
      lbStage.innerHTML = "";
      const clone = svg.cloneNode(true);
      const vb = (clone.getAttribute("viewBox") || "").split(/\s+/).map(Number);
      const ratio = vb.length === 4 && vb[3] > 0 ? vb[2] / vb[3] : 1.6;
      clone.style.width = ratio < 1.25 ? "min(560px, 90vw)" : "min(1020px, 92vw)";
      clone.style.height = "auto";
      lbStage.appendChild(clone);
      lbStage.classList.add("open");
      const label = svg.getAttribute("aria-label") || "";
      lbCap.textContent = label ? `${label} (Pinch/scroll to zoom · Press Esc or click outside to close)` : "Pinch/scroll to zoom · Press Esc or click outside to close";
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
    }
  });

  lb.addEventListener("click", (e) => {
    if (e.target === lb || e.target.classList.contains("img-lightbox-close")) closeLb();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lb.classList.contains("open")) closeLb();
  });
})();
