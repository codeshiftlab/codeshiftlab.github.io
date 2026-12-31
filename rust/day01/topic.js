(function () {
  // 1. Dark mode sync across CodeShift Lab
  const THEME_KEY = "devquiz_dark_mode_v1";
  const themeBtn = document.getElementById("themeBtn");
  if (localStorage.getItem(THEME_KEY) === "1") document.body.classList.add("dark");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const dark = document.body.classList.toggle("dark");
      localStorage.setItem(THEME_KEY, dark ? "1" : "0");
    });
  }

  // 2. Reading progress bar
  const prog = document.createElement("div");
  prog.className = "read-progress";
  document.body.appendChild(prog);
  const updateProg = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.width = h > 0 ? `${Math.min(100, (window.scrollY / h) * 100)}%` : "0%";
  };
  window.addEventListener("scroll", updateProg, { passive: true });
  updateProg();

  // 3. Lightweight syntax highlighter (Rust / TOML / Bash / Java) - zero CDN deps
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const RUST_KW = new Set([
    "fn","let","mut","const","static","struct","enum","impl","trait","type",
    "match","if","else","loop","while","for","in","return","break","continue",
    "pub","mod","use","crate","super","self","Self","where","as","ref","move",
    "unsafe","async","await","dyn","true","false","extern"
  ]);
  const RUST_TYPES = new Set([
    "i8","i16","i32","i64","i128","isize",
    "u8","u16","u32","u64","u128","usize",
    "f32","f64","bool","char","str","String","Vec","Option","Result","Some","None","Ok","Err","Box","Rc","Arc","Mutex"
  ]);
  const JAVA_KW = new Set([
    "public","private","protected","class","interface","final","static","void",
    "int","long","double","float","boolean","char","byte","return","if","else",
    "for","while","new","throw","throws","try","catch","synchronized","extends","implements","true","false","null"
  ]);

  function highlightRust(src) {
    const re = /(\/\/[^\n]*|#!?\[[^\]]*\]|"(?:\\.|[^"\\])*"|b?'(?:\\.|[^'\\\n])'|\b[a-zA-Z_][a-zA-Z0-9_]*!|\b(?:0x[\da-fA-F_]+|0o[0-7_]+|0b[01_]+|\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?\d+)?)(?:_?(?:u8|u16|u32|u64|u128|usize|i8|i16|i32|i64|i128|isize|f32|f64))?\b|\b[a-zA-Z_][a-zA-Z0-9_]*\b)/g;
    let out = "", last = 0, m;
    while ((m = re.exec(src)) !== null) {
      out += esc(src.slice(last, m.index));
      const tok = m[0];
      if (tok.startsWith("//")) out += `<span class="tok-com">${esc(tok)}</span>`;
      else if (tok.startsWith("#[") || tok.startsWith("#![")) out += `<span class="tok-attr">${esc(tok)}</span>`;
      else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith("b'")) out += `<span class="tok-str">${esc(tok)}</span>`;
      else if (tok.endsWith("!")) out += `<span class="tok-mac">${esc(tok)}</span>`;
      else if (/^\d/.test(tok)) out += `<span class="tok-num">${esc(tok)}</span>`;
      else if (RUST_KW.has(tok)) out += `<span class="tok-kw">${esc(tok)}</span>`;
      else if (RUST_TYPES.has(tok)) out += `<span class="tok-type">${esc(tok)}</span>`;
      else out += esc(tok);
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  function highlightJava(src) {
    const re = /(\/\/[^\n]*|"(?:\\.|[^"\\])*"|\b\d+\b|\b[a-zA-Z_][a-zA-Z0-9_]*\b)/g;
    let out = "", last = 0, m;
    while ((m = re.exec(src)) !== null) {
      out += esc(src.slice(last, m.index));
      const tok = m[0];
      if (tok.startsWith("//")) out += `<span class="tok-com">${esc(tok)}</span>`;
      else if (tok.startsWith('"')) out += `<span class="tok-str">${esc(tok)}</span>`;
      else if (/^\d/.test(tok)) out += `<span class="tok-num">${esc(tok)}</span>`;
      else if (JAVA_KW.has(tok)) out += `<span class="tok-kw">${esc(tok)}</span>`;
      else out += esc(tok);
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  function highlightToml(src) {
    return src.split("\n").map(line => {
      const hash = line.indexOf("#");
      const body = hash >= 0 ? line.slice(0, hash) : line;
      const com = hash >= 0 ? `<span class="tok-com">${esc(line.slice(hash))}</span>` : "";
      if (/^\s*\[/.test(body)) return `<span class="tok-attr">${esc(body)}</span>${com}`;
      const eq = body.indexOf("=");
      if (eq > 0) {
        const k = body.slice(0, eq);
        const v = esc(body.slice(eq + 1)).replace(/&quot;([^&]*)&quot;|"([^"]*)"/g, (_, a, b) => `<span class="tok-str">"${a ?? b}"</span>`);
        return `<span class="tok-key">${esc(k)}</span>=${v}${com}`;
      }
      return esc(body) + com;
    }).join("\n");
  }

  function highlightBash(src) {
    return src.split("\n").map(line => {
      if (/^\s*#/.test(line)) return `<span class="tok-com">${esc(line)}</span>`;
      return esc(line).replace(/(--[a-zA-Z0-9-]+|-p\b)/g, '<span class="tok-attr">$1</span>')
                      .replace(/^(cargo|rustc|rustup|cd)\b/, '<span class="tok-kw">$1</span>');
    }).join("\n");
  }

  document.querySelectorAll(".code-block pre code[data-lang]").forEach(el => {
    const lang = el.dataset.lang;
    const raw = el.textContent;
    if (lang === "rust") el.innerHTML = highlightRust(raw);
    else if (lang === "java") el.innerHTML = highlightJava(raw);
    else if (lang === "toml") el.innerHTML = highlightToml(raw);
    else if (lang === "bash") el.innerHTML = highlightBash(raw);
  });

  // 4. Copy buttons on every code block
  document.querySelectorAll(".code-block").forEach(block => {
    const btn = block.querySelector(".copy-btn");
    const code = block.querySelector("pre code");
    if (!btn || !code) return;
    btn.addEventListener("click", async () => {
      const txt = code.textContent;
      try {
        await navigator.clipboard.writeText(txt);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = txt;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      const old = btn.textContent;
      btn.textContent = "Copied!";
      btn.classList.add("copied");
      setTimeout(() => {
        btn.textContent = old;
        btn.classList.remove("copied");
      }, 1500);
    });
  });

  // 5. Generic collapsible reveal toggles (hints, lab solutions)
  document.querySelectorAll("[data-reveal]").forEach(btn => {
    btn.addEventListener("click", () => {
      const panel = document.getElementById(btn.dataset.reveal);
      if (!panel) return;
      const open = panel.classList.toggle("open");
      if (btn.dataset.labelShow && btn.dataset.labelHide) {
        btn.textContent = open ? btn.dataset.labelHide : btn.dataset.labelShow;
      }
    });
  });

  // 6. Self-check toggles (upgrades trailing '+' to animated .sc-icon matching DDIA/Python/JVM)
  document.querySelectorAll(".sc-q").forEach(btn => {
    const trailing = btn.lastElementChild;
    if (trailing && trailing.tagName === "SPAN" && trailing.textContent.trim() === "+") {
      trailing.textContent = "";
      trailing.className = "sc-icon";
      trailing.setAttribute("aria-hidden", "true");
    }
    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.sc);
      if (!target) return;
      const open = target.classList.toggle("open");
      btn.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  // 7. Interactive MCQ quiz grading
  document.querySelectorAll(".ex-opt").forEach(btn => {
    btn.addEventListener("click", () => {
      const exId = btn.dataset.ex;
      const chosen = Number(btn.dataset.oi);
      const ans = Number(btn.dataset.ans);
      document.querySelectorAll(`.ex-opt[data-ex="${exId}"]`).forEach(s => {
        s.classList.remove("correct", "wrong");
        if (Number(s.dataset.oi) === ans) s.classList.add("correct");
      });
      if (chosen !== ans) btn.classList.add("wrong");
      const sol = document.getElementById("sol-" + exId);
      if (sol) sol.classList.add("open");
    });
  });

  const allBtn = document.getElementById("toggleAllSols");
  if (allBtn) {
    let open = false;
    allBtn.addEventListener("click", () => {
      open = !open;
      document.querySelectorAll(".ex-sol").forEach(s => s.classList.toggle("open", open));
      allBtn.textContent = open ? "Hide every solution" : "Show every solution";
    });
  }

  // 8. Click-to-zoom lightbox for inline SVGs (works for static SVGs + steppers)
  const lb = document.createElement("div");
  lb.className = "img-lightbox";
  lb.innerHTML = `<button type="button" class="img-lightbox-close" aria-label="Close">&times;</button><div class="img-lightbox-stage"></div><div class="img-lightbox-tip">Pinch or scroll to zoom &middot; Tap outside to close</div>`;
  document.body.appendChild(lb);
  const stage = lb.querySelector(".img-lightbox-stage");
  const closeLb = () => { lb.classList.remove("open"); stage.innerHTML = ""; document.body.style.overflow = ""; };

  const openSvgLightbox = (svg) => {
    stage.innerHTML = "";
    const clone = svg.cloneNode(true);
    const vb = (clone.getAttribute("viewBox") || "").split(/\s+/).map(Number);
    const ratio = vb.length === 4 && vb[3] > 0 ? vb[2] / vb[3] : 1.5;
    if (ratio < 1.25) {
      // Portrait / mobile-first SVG: fit cleanly to screen width & height
      clone.style.width = "min(560px, 90vw)";
    } else {
      clone.style.width = "min(980px, 92vw)";
    }
    clone.style.height = "auto";
    clone.style.display = "block";
    clone.style.cursor = "default";
    stage.appendChild(clone);
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  document.addEventListener("click", (e) => {
    const svg = e.target.closest(".svg-wrap svg, .step-panel.active svg");
    if (svg) {
      openSvgLightbox(svg);
      return;
    }
    const hint = e.target.closest(".svg-zoom-hint");
    if (hint) {
      const container = hint.closest(".svg-wrap, .svg-stepper");
      const targetSvg = container && container.querySelector(".step-panel.active svg, svg");
      if (targetSvg) openSvgLightbox(targetSvg);
    }
  });
  lb.addEventListener("click", (e) => {
    if (e.target === lb || e.target.classList.contains("img-lightbox-close")) closeLb();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lb.classList.contains("open")) closeLb();
  });

  // 9. Interactive Aquascope step-by-step diagram steppers
  document.querySelectorAll(".svg-stepper").forEach(stepper => {
    const tabs = [...stepper.querySelectorAll(".stepper-btn")];
    const panels = [...stepper.querySelectorAll(".step-panel")];
    const counter = stepper.querySelector(".stepper-counter");
    const prevBtn = stepper.querySelector("[data-step-nav='prev']");
    const nextBtn = stepper.querySelector("[data-step-nav='next']");
    if (!tabs.length || !panels.length) return;

    let idx = Math.max(0, tabs.findIndex(t => t.classList.contains("active")));
    const setStep = (next) => {
      idx = Math.max(0, Math.min(panels.length - 1, next));
      tabs.forEach((t, i) => {
        t.classList.toggle("active", i === idx);
        t.setAttribute("aria-selected", String(i === idx));
      });
      panels.forEach((p, i) => p.classList.toggle("active", i === idx));
      if (counter) counter.textContent = `Step ${idx + 1} / ${panels.length}`;
      if (prevBtn) prevBtn.disabled = idx === 0;
      if (nextBtn) nextBtn.disabled = idx === panels.length - 1;
    };

    tabs.forEach((t, i) => t.addEventListener("click", () => setStep(i)));
    if (prevBtn) prevBtn.addEventListener("click", () => setStep(idx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => setStep(idx + 1));
    setStep(idx);
  });
})();
