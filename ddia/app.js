(() => {
  const CFG = window.QUIZ_CONFIG || {};
  const LETTERS = CFG.letters || ["A", "B", "C", "D"];
  const STORAGE_KEY = CFG.storageKey || "quiz_template_progress_v1";
  const THEME_KEY = CFG.themeKey || "quiz_template_dark_v1";
  const STAGES = CFG.stages || [
    { id: 1, desktopTitle: "Stage 1: Easy", mobileTitle: "Easy", sub: "Basics" },
    { id: 2, desktopTitle: "Stage 2: Medium", mobileTitle: "Medium", sub: "Core" },
    { id: 3, desktopTitle: "Stage 3: Hard", mobileTitle: "Hard", sub: "Applied" },
    { id: 4, desktopTitle: "Stage 4: Very Hard", mobileTitle: "V.Hard", sub: "Mastery" },
  ];
  const TOPICS = CFG.topics || [];
  const CHAPTER_NAMES = CFG.chapterNames || {};
  const MOCK_CFG = CFG.mockExam || { enabled: false };
  const MOCK_DURATION_SEC = (MOCK_CFG.durationMinutes || 45) * 60;
  const MOCK_PASS_PCT = MOCK_CFG.passingPercent || 80;

  const state = {
    view: "quiz",
    stage: CFG.defaultStage || STAGES[0].id,
    filteredIndices: [],
    currentPos: 0,
    topic: "ALL",
    missedOnly: false,
    shakyOnly: false,
    progress: loadProgress(),
    streak: 0,
    guideSearch: "",
    guideLevel: "all",
    mock: {
      phase: "intro",
      questions: [],
      answers: {},
      flagged: {},
      pos: 0,
      remainingSec: MOCK_DURATION_SEC,
      elapsedSec: 0,
      timerId: null,
      showMissedOnly: false,
    },
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    const blank = {};
    STAGES.forEach((s) => (blank[s.id] = {}));
    return blank;
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (_) {}
  }

  const $ = (id) => document.getElementById(id);
  const els = {
    brandBadge: $("brandBadge"),
    headerTitle: $("headerTitle"),
    stepperBar: $("stepperBar"),
    stepperTabs: $("stepperTabs"),
    practiceStats: $("practiceStats"),
    openMockBtn: $("openMockBtn"),
    mockDesktopLbl: $("mockDesktopLbl"),
    mockMobileLbl: $("mockMobileLbl"),
    themeToggleBtn: $("themeToggleBtn"),
    studyGuideView: $("studyGuideView"),
    guideHeading: $("guideHeading"),
    guideIntro: $("guideIntro"),
    studyGuideContent: $("studyGuideContent"),
    chapterJumpBar: $("chapterJumpBar"),
    guideSearchInput: $("guideSearchInput"),
    guideLevelBtns: document.querySelectorAll(".pill-btn[data-level]"),
    guideEmptyMsg: $("guideEmptyMsg"),
    clearGuideFilterBtn: $("clearGuideFilterBtn"),
    guideMockBtn: $("guideMockBtn"),
    startStage1Btn: $("startStage1Btn"),
    quizView: $("quizView"),
    quizActionStrip: $("quizActionStrip"),
    controlsBar: $("controlsBar"),
    toggleFiltersBtn: $("toggleFiltersBtn"),
    toggleMapMobileBtn: $("toggleMapMobileBtn"),
    resetStageMobileBtn: $("resetStageMobileBtn"),
    topicFilter: $("topicFilter"),
    missedOnlyToggle: $("missedOnlyToggle"),
    shakyOnlyToggle: $("shakyOnlyToggle"),
    confidenceBar: $("confidenceBar"),
    confBtns: document.querySelectorAll(".conf-btn[data-conf]"),
    toggleMapBtn: $("toggleMapBtn"),
    resetStageBtn: $("resetStageBtn"),
    questionMapPanel: $("questionMapPanel"),
    mapGrid: $("mapGrid"),
    progressFill: $("progressFill"),
    streakCount: $("streakCount"),
    stageScore: $("stageScore"),
    qNumber: $("qNumber"),
    qTopic: $("qTopic"),
    qGrade: $("qGrade"),
    qStatusBadge: $("qStatusBadge"),
    questionBody: $("questionBody"),
    questionDiagram: $("questionDiagram"),
    optionsList: $("optionsList"),
    feedbackBanner: $("feedbackBanner"),
    retryBtn: $("retryBtn"),
    showAnswerBtn: $("showAnswerBtn"),
    showExplanationBtn: $("showExplanationBtn"),
    prevBtn: $("prevBtn"),
    nextBtn: $("nextBtn"),
    explanationBox: $("explanationBox"),
    explanationTitle: $("explanationTitle"),
    explanationContent: $("explanationContent"),
    mockView: $("mockView"),
    mockBadge: $("mockBadge"),
    mockTitle: $("mockTitle"),
    mockDesc: $("mockDesc"),
    mockSpecCount: $("mockSpecCount"),
    mockSpecTime: $("mockSpecTime"),
    mockSpecPass: $("mockSpecPass"),
    mockSpecPassSub: $("mockSpecPassSub"),
    mockSpecTopics: $("mockSpecTopics"),
    mockIntroPanel: $("mockIntroPanel"),
    mockActivePanel: $("mockActivePanel"),
    mockResultPanel: $("mockResultPanel"),
    mockActionStrip: $("mockActionStrip"),
    exitMockIntroBtn: $("exitMockIntroBtn"),
    startMockNowBtn: $("startMockNowBtn"),
    mockAnsweredCount: $("mockAnsweredCount"),
    mockTimer: $("mockTimer"),
    quitMockBtn: $("quitMockBtn"),
    submitMockBtn: $("submitMockBtn"),
    mockNavMap: $("mockNavMap"),
    mockQNumber: $("mockQNumber"),
    mockQTopic: $("mockQTopic"),
    mockQGrade: $("mockQGrade"),
    mockFlagBtn: $("mockFlagBtn"),
    mockFlagStripBtn: $("mockFlagStripBtn"),
    mockQuestionBody: $("mockQuestionBody"),
    mockOptionsList: $("mockOptionsList"),
    mockPrevBtn: $("mockPrevBtn"),
    mockNextBtn: $("mockNextBtn"),
    mockResultHero: $("mockResultHero"),
    mockResultBadge: $("mockResultBadge"),
    mockResultHeadline: $("mockResultHeadline"),
    mockResultSub: $("mockResultSub"),
    mockDomainBars: $("mockDomainBars"),
    retakeMockBtn: $("retakeMockBtn"),
    resultBackPracticeBtn: $("resultBackPracticeBtn"),
    toggleWrongReviewBtn: $("toggleWrongReviewBtn"),
    mockReviewList: $("mockReviewList"),
    footerText: $("footerText"),
    footerShortcuts: $("footerShortcuts"),
  };

  function hydrateFromConfig() {
    document.title = CFG.pageTitle || "Study Guide & Practice Quiz";
    els.brandBadge.textContent = CFG.brandBadge || "QUIZ";
    els.headerTitle.textContent = CFG.headerTitle || document.title;
    els.explanationTitle.textContent = CFG.explanationTitle || "Explanation & Reasoning";
    els.footerText.textContent = CFG.footerText || "Practice Quiz";
    els.footerShortcuts.innerHTML = `Shortcuts: <strong>${LETTERS[0]}–${LETTERS[LETTERS.length - 1]}</strong> Answer &middot; <strong>N</strong> Next &middot; <strong>P</strong> Previous`;

    // Study Guide header
    const g = CFG.guideTab || {};
    els.guideHeading.textContent = g.heading || "Study Guide";
    els.guideIntro.textContent = g.intro || "";
    if (g.searchPlaceholder) els.guideSearchInput.placeholder = g.searchPlaceholder;

    // Build dynamic stepper tabs
    const guideBtnHtml = `<button class="stage-tab" data-view="guide" id="guideTabBtn">
      <span class="step-node step-node-guide"></span>
      <span class="step-title"><span class="desk-only">${g.desktopLabel || "Study Guide"}</span><span class="mob-only">${g.mobileLabel || "Guide"}</span></span>
      <span class="step-sub">${g.subLabel || "Reference"}</span>
    </button>`;
    const stageBtnsHtml = STAGES.map(
      (s) => `<button class="stage-tab" data-stage="${s.id}">
        <span class="step-node"></span>
        <span class="step-title"><span class="desk-only">${s.desktopTitle}</span><span class="mob-only">${s.mobileTitle}</span></span>
        <span class="step-sub">${s.sub} &middot; <span id="miniProg${s.id}">0/0</span></span>
      </button>`
    ).join("");
    els.stepperTabs.innerHTML = guideBtnHtml + stageBtnsHtml;
    els.stageTabs = els.stepperTabs.querySelectorAll(".stage-tab");
    els.stageTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        stopMockTimer();
        if (tab.dataset.view === "guide") state.view = "guide";
        else {
          state.view = "quiz";
          state.stage = Number(tab.dataset.stage);
          rebuildFilter();
        }
        render();
        window.scrollTo(0, 0);
      });
    });

    // Populate topic dropdown
    const allTopics = TOPICS.length ? TOPICS : detectTopicsFromQuestions();
    els.topicFilter.innerHTML =
      `<option value="ALL">All Chapters</option>` +
      allTopics.map((t) => `<option value="${t}">${t}</option>`).join("");

    // Mock exam toggle & metadata
    if (!MOCK_CFG.enabled) {
      els.openMockBtn.classList.add("hidden");
      els.guideMockBtn.classList.add("hidden");
    } else {
      els.mockDesktopLbl.textContent = MOCK_CFG.desktopBtnLabel || `Timed Mock (${MOCK_CFG.totalQuestions || 30} Q)`;
      els.mockMobileLbl.textContent = MOCK_CFG.mobileBtnLabel || `Mock ${MOCK_CFG.totalQuestions || 30}Q`;
      els.mockBadge.textContent = MOCK_CFG.badge || "MOCK EXAM";
      els.mockTitle.textContent = MOCK_CFG.title || "Timed Mock Exam";
      els.mockDesc.textContent = MOCK_CFG.description || "";
      const cnt = MOCK_CFG.totalQuestions || 30;
      const mins = MOCK_CFG.durationMinutes || 45;
      const passCnt = Math.ceil((cnt * MOCK_PASS_PCT) / 100);
      els.mockSpecCount.textContent = String(cnt);
      els.mockSpecTime.textContent = `${mins}:00`;
      els.mockSpecPass.textContent = `${MOCK_PASS_PCT}%`;
      els.mockSpecPassSub.textContent = `Pass (${passCnt}/${cnt})`;
      els.mockSpecTopics.textContent = allTopics.length ? `${allTopics.length} Topics` : "All";
    }
  }

  function detectTopicsFromQuestions() {
    const s = new Set();
    STAGES.forEach((st) => getStageQuestions(st.id).forEach((q) => s.add(q.topic)));
    return [...s];
  }

  const LEVEL_META = {
    beginner: { label: "Beginner", cls: "level-beginner" },
    intermediate: { label: "Intermediate", cls: "level-intermediate" },
    advanced: { label: "Advanced", cls: "level-advanced" },
  };

  function renderStudyGuide() {
    const sections = window.QUIZ_STUDY_GUIDE || [];
    const term = state.guideSearch.trim().toLowerCase();

    const filtered = sections.filter((sec) => {
      if (state.guideLevel !== "all" && sec.level !== state.guideLevel) return false;
      if (!term) return true;
      const hay = `${sec.title} ${sec.body} ${sec.tip || ""} ${(sec.selfCheck || []).map((c) => c.q + " " + c.a).join(" ")}`
        .replace(/<[^>]+>/g, " ")
        .toLowerCase();
      return hay.includes(term);
    });

    const chapters = {};
    const order = [];
    filtered.forEach((sec) => {
      const ch = sec.chapter || 1;
      if (!chapters[ch]) {
        chapters[ch] = [];
        order.push(ch);
      }
      chapters[ch].push(sec);
    });

    const allCh = [...new Set(sections.map((s) => s.chapter || 1))];
    els.chapterJumpBar.innerHTML = allCh
      .map((ch) => `<button class="chapter-jump-btn" data-jump-ch="${ch}">Ch. ${ch}: ${(CHAPTER_NAMES[ch] || "Topic").split(":")[0]}</button>`)
      .join("");
    els.chapterJumpBar.querySelectorAll("[data-jump-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ch = btn.dataset.jumpCh;
        const target = $(`guide-chapter-${ch}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        else {
          state.guideSearch = "";
          state.guideLevel = "all";
          els.guideSearchInput.value = "";
          els.guideLevelBtns.forEach((b) => b.classList.toggle("active", b.dataset.level === "all"));
          renderStudyGuide();
          setTimeout(() => $(`guide-chapter-${ch}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 20);
        }
      });
    });

    if (!filtered.length) {
      els.studyGuideContent.innerHTML = "";
      els.guideEmptyMsg.classList.remove("hidden");
      return;
    }
    els.guideEmptyMsg.classList.add("hidden");

    const tipLabel = CFG.tipLabel || "Pro-Tip";
    els.studyGuideContent.innerHTML = order
      .map((ch) => {
        const cards = chapters[ch];
        return `<div class="chapter-block" id="guide-chapter-${ch}">
          <div class="chapter-heading">
            <span class="chapter-num">Chapter ${ch}</span>
            <span class="chapter-name">${CHAPTER_NAMES[ch] || `Chapter ${ch}`}</span>
          </div>
          <div class="chapter-cards">
            ${cards
              .map((sec) => {
                const lm = LEVEL_META[sec.level] || { label: sec.level || "Core", cls: "level-beginner" };
                const sc = (sec.selfCheck || []).length
                  ? `<div class="self-check">
                      <div class="self-check-title">Quick Self-Check (${sec.selfCheck.length}, tap to reveal)</div>
                      ${sec.selfCheck
                        .map(
                          (c, i) => `<div class="self-check-item">
                            <div class="sc-question" role="button" tabindex="0">
                              <span class="sc-num">${i + 1}.</span><span>${c.q}</span><span class="sc-hint">▼ Answer</span>
                            </div>
                            <div class="sc-answer">${c.a}</div>
                          </div>`
                        )
                        .join("")}
                    </div>`
                  : "";
                return `<article class="guide-card">
                  <div class="card-header-row">
                    <h3>${sec.title}</h3>
                    <span class="level-badge ${lm.cls}">${lm.label}</span>
                  </div>
                  ${sec.body}
                  ${sec.tip ? `<div class="guide-tip"><strong>${tipLabel}:</strong> ${sec.tip}</div>` : ""}
                  ${sc}
                </article>`;
              })
              .join("")}
          </div>
        </div>`;
      })
      .join("");

    els.studyGuideContent.querySelectorAll(".sc-question").forEach((el) => {
      const toggle = () => el.nextElementSibling.classList.toggle("visible");
      el.addEventListener("click", toggle);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    });
  }

  function getStageQuestions(stage = state.stage) {
    return (window.QUIZ_STAGES && window.QUIZ_STAGES[stage]) || [];
  }

  function getQuestionState(qId) {
    if (!state.progress[state.stage]) state.progress[state.stage] = {};
    return state.progress[state.stage][qId] || null;
  }

  function setQuestionState(qId, patch) {
    if (!state.progress[state.stage]) state.progress[state.stage] = {};
    state.progress[state.stage][qId] = { ...(state.progress[state.stage][qId] || {}), ...patch };
    saveProgress();
  }

  function rebuildFilter() {
    const questions = getStageQuestions();
    const prog = state.progress[state.stage] || {};
    state.filteredIndices = [];
    questions.forEach((q, idx) => {
      const okTopic = state.topic === "ALL" || q.topic === state.topic;
      const st = prog[q.id];
      const okMissed = !state.missedOnly || st?.status === "wrong";
      const okShaky = !state.shakyOnly || (st?.confidence === "guess" || st?.confidence === "shaky");
      if (okTopic && okMissed && okShaky) state.filteredIndices.push(idx);
    });
    state.currentPos = 0;
  }

  function updateMiniStats() {
    STAGES.forEach((s) => {
      const qs = getStageQuestions(s.id);
      const prog = state.progress[s.id] || {};
      const ok = qs.filter((q) => prog[q.id]?.status === "correct").length;
      const el = $(`miniProg${s.id}`);
      if (el) el.textContent = `${ok}/${qs.length}`;
    });
  }

  function renderMap() {
    const questions = getStageQuestions();
    const prog = state.progress[state.stage] || {};
    const activeIdx = state.filteredIndices[state.currentPos];
    els.mapGrid.innerHTML = "";
    questions.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.className = "map-cell";
      btn.textContent = idx + 1;
      const st = prog[q.id]?.status;
      if (st) btn.classList.add(st);
      if (idx === activeIdx) btn.classList.add("current");
      btn.addEventListener("click", () => {
        const pos = state.filteredIndices.indexOf(idx);
        if (pos >= 0) state.currentPos = pos;
        else {
          state.topic = "ALL";
          state.missedOnly = false;
          els.topicFilter.value = "ALL";
          els.missedOnlyToggle.checked = false;
          rebuildFilter();
          state.currentPos = idx;
        }
        render();
      });
      els.mapGrid.appendChild(btn);
    });
  }

  function render() {
    updateMiniStats();
    const isMock = state.view === "mock";
    els.stepperBar.classList.toggle("hidden", isMock && state.mock.phase === "active");
    els.practiceStats.classList.toggle("hidden", isMock);
    document.body.classList.toggle("mobile-hide-footer", state.view === "quiz" || (isMock && state.mock.phase === "active"));

    els.stageTabs.forEach((tab) => {
      if (tab.dataset.view === "guide") tab.classList.toggle("active", state.view === "guide");
      else tab.classList.toggle("active", state.view === "quiz" && Number(tab.dataset.stage) === state.stage);
    });

    els.studyGuideView.classList.toggle("hidden", state.view !== "guide");
    els.quizView.classList.toggle("hidden", state.view !== "quiz");
    els.quizActionStrip.classList.toggle("hidden", state.view !== "quiz");
    els.mockView.classList.toggle("hidden", state.view !== "mock");
    els.mockActionStrip.classList.toggle("hidden", !(isMock && state.mock.phase === "active"));

    if (state.view === "guide") return;
    if (isMock) return renderMock();

    const questions = getStageQuestions();
    const prog = state.progress[state.stage] || {};
    const total = questions.length;
    const correctTotal = questions.filter((q) => prog[q.id]?.status === "correct").length;
    els.stageScore.textContent = `${correctTotal} / ${total}`;
    els.streakCount.textContent = state.streak;
    els.progressFill.style.width = total ? `${(correctTotal / total) * 100}%` : "0%";

    if (!state.filteredIndices.length) {
      els.qNumber.textContent = "No matching questions";
      els.qTopic.textContent = state.topic === "ALL" ? "All Chapters" : state.topic;
      els.qGrade.textContent = `Stage ${state.stage}`;
      els.qStatusBadge.textContent = "";
      els.questionBody.innerHTML = state.missedOnly
        ? "<p>Great work! You have no missed questions under this filter.</p>"
        : state.shakyOnly
        ? "<p>Nothing marked Shaky or Guess under this filter, nice mastery!</p>"
        : "<p>No questions found for this filter.</p>";
      els.questionDiagram.classList.add("hidden");
      els.optionsList.innerHTML = "";
      els.feedbackBanner.classList.add("hidden");
      els.confidenceBar.classList.add("hidden");
      els.retryBtn.classList.add("hidden");
      els.explanationBox.classList.add("hidden");
      els.prevBtn.disabled = true;
      els.nextBtn.disabled = true;
      renderMap();
      return;
    }

    const qIdx = state.filteredIndices[state.currentPos];
    const q = questions[qIdx];
    const qs = getQuestionState(q.id) || {};

    els.qNumber.textContent = `Question ${qIdx + 1} of ${total}`;
    els.qTopic.textContent = q.topic || "General";
    els.qGrade.textContent = q.grade || `Stage ${state.stage}`;
    els.qStatusBadge.textContent =
      qs.status === "correct" ? "✓ Solid" : qs.status === "wrong" ? "↻ Revisit" : qs.status === "revealed" ? "Answer Shown" : "";
    els.qStatusBadge.style.color =
      qs.status === "correct" ? "var(--success)" : qs.status === "wrong" ? "var(--danger)" : "var(--warning)";

    els.questionBody.innerHTML = q.question;
    if (q.svg) {
      els.questionDiagram.innerHTML = q.svg;
      els.questionDiagram.classList.remove("hidden");
    } else {
      els.questionDiagram.innerHTML = "";
      els.questionDiagram.classList.add("hidden");
    }

    els.optionsList.innerHTML = "";
    const locked = ["correct", "wrong", "revealed"].includes(qs.status);
    q.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.disabled = locked;
      if (qs.selectedIndex === idx) btn.classList.add(idx === q.answerIndex ? "selected-correct" : "selected-wrong");
      else if (qs.status === "revealed" && idx === q.answerIndex) btn.classList.add("revealed-answer");
      btn.innerHTML = `<span class="option-letter">${LETTERS[idx]}</span><span>${opt}</span>`;
      btn.addEventListener("click", () => handleSelect(q, idx));
      els.optionsList.appendChild(btn);
    });

    els.feedbackBanner.className = "feedback-banner";
    if (qs.status === "correct") {
      els.feedbackBanner.classList.add("correct");
      els.feedbackBanner.textContent = `Spot on! (${LETTERS[q.answerIndex]})`;
      els.retryBtn.classList.add("hidden");
    } else if (qs.status === "wrong") {
      els.feedbackBanner.classList.add("wrong");
      els.feedbackBanner.textContent = `Good attempt (${LETTERS[qs.selectedIndex]}). Check the reasoning below or tap Retry when ready.`;
      els.retryBtn.classList.remove("hidden");
    } else if (qs.status === "revealed") {
      els.feedbackBanner.classList.add("info");
      els.feedbackBanner.textContent = `Key answer: (${LETTERS[q.answerIndex]}).`;
      els.retryBtn.classList.remove("hidden");
    } else {
      els.feedbackBanner.classList.add("hidden");
      els.retryBtn.classList.add("hidden");
    }

    if (qs.status === "correct" || qs.status === "wrong" || qs.status === "revealed") {
      els.confidenceBar.classList.remove("hidden");
      els.confBtns.forEach((b) => {
        b.classList.remove("active-guess", "active-shaky", "active-solid");
        if (qs.confidence === b.dataset.conf) b.classList.add(`active-${b.dataset.conf}`);
      });
    } else {
      els.confidenceBar.classList.add("hidden");
    }

    if (qs.showExplanation) {
      els.explanationContent.innerHTML = q.explanation;
      els.explanationBox.classList.remove("hidden");
      els.showExplanationBtn.innerHTML = `<span class="desk-only">Hide Explanation</span><span class="mob-only">Hide</span>`;
    } else {
      els.explanationBox.classList.add("hidden");
      els.showExplanationBtn.innerHTML = `<span class="desk-only">Show Explanation</span><span class="mob-only">Explain</span>`;
    }

    els.prevBtn.disabled = state.currentPos <= 0;
    els.nextBtn.disabled = state.currentPos >= state.filteredIndices.length - 1;
    renderMap();
  }

  function handleSelect(q, idx) {
    if (idx === q.answerIndex) {
      state.streak += 1;
      setQuestionState(q.id, { selectedIndex: idx, status: "correct" });
    } else {
      state.streak = 0;
      setQuestionState(q.id, { selectedIndex: idx, status: "wrong" });
    }
    render();
  }

  // Timed Mock Exam
  const shuffle = (arr) => {
    const c = arr.slice();
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
  };
  const fmtTime = (s) => `${String(Math.floor(Math.max(0, s) / 60)).padStart(2, "0")}:${String(Math.max(0, s) % 60).padStart(2, "0")}`;
  function stopMockTimer() {
    if (state.mock.timerId) {
      clearInterval(state.mock.timerId);
      state.mock.timerId = null;
    }
  }

  function sampleMockQuestions() {
    const all = STAGES.flatMap((s) => getStageQuestions(s.id));
    const totalWanted = Math.min(MOCK_CFG.totalQuestions || 30, all.length);
    const quotas = MOCK_CFG.topicQuotas || {};
    if (Object.keys(quotas).length) {
      const picked = [];
      Object.entries(quotas).forEach(([topic, cnt]) => {
        picked.push(...shuffle(all.filter((q) => q.topic === topic)).slice(0, cnt));
      });
      return shuffle(picked).slice(0, totalWanted);
    }
    return shuffle(all).slice(0, totalWanted);
  }

  function startMockExam() {
    stopMockTimer();
    state.mock.questions = sampleMockQuestions();
    state.mock.answers = {};
    state.mock.flagged = {};
    state.mock.pos = 0;
    state.mock.remainingSec = MOCK_DURATION_SEC;
    state.mock.elapsedSec = 0;
    state.mock.showMissedOnly = false;
    state.mock.phase = "active";
    state.mock.timerId = setInterval(() => {
      state.mock.remainingSec -= 1;
      state.mock.elapsedSec += 1;
      updateMockTimer();
      if (state.mock.remainingSec <= 0) submitMockExam(true);
    }, 1000);
    render();
    window.scrollTo(0, 0);
  }

  function updateMockTimer() {
    els.mockTimer.textContent = fmtTime(state.mock.remainingSec);
    els.mockTimer.classList.remove("timer-warn", "timer-danger");
    if (state.mock.remainingSec <= 180) els.mockTimer.classList.add("timer-danger");
    else if (state.mock.remainingSec <= 600) els.mockTimer.classList.add("timer-warn");
  }

  function submitMockExam(timedOut = false) {
    if (!timedOut) {
      const left = state.mock.questions.length - Object.keys(state.mock.answers).length;
      if (left > 0 && !confirm(`You still have ${left} unanswered question(s). Submit exam?`)) return;
    }
    stopMockTimer();
    state.mock.phase = "result";
    render();
    window.scrollTo(0, 0);
  }

  function renderMock() {
    const p = state.mock.phase;
    els.mockIntroPanel.classList.toggle("hidden", p !== "intro");
    els.mockActivePanel.classList.toggle("hidden", p !== "active");
    els.mockResultPanel.classList.toggle("hidden", p !== "result");
    if (p === "intro") return;

    const qs = state.mock.questions;
    if (p === "active") {
      const pos = state.mock.pos;
      const q = qs[pos];
      els.mockAnsweredCount.textContent = `${Object.keys(state.mock.answers).length} / ${qs.length} answered`;
      updateMockTimer();

      els.mockNavMap.innerHTML = "";
      qs.forEach((_, idx) => {
        const b = document.createElement("button");
        b.className = "map-cell";
        b.textContent = idx + 1;
        if (state.mock.flagged[idx]) b.classList.add("flagged");
        else if (state.mock.answers[idx] !== undefined) b.classList.add("answered");
        if (idx === pos) b.classList.add("current");
        b.addEventListener("click", () => {
          state.mock.pos = idx;
          renderMock();
        });
        els.mockNavMap.appendChild(b);
      });

      els.mockQNumber.textContent = `Exam Q${pos + 1} of ${qs.length}`;
      els.mockQTopic.textContent = q.topic || "General";
      els.mockQGrade.textContent = q.grade || "";
      const flagged = !!state.mock.flagged[pos];
      els.mockFlagBtn.textContent = flagged ? "★ Flagged" : "☆ Flag for Review";
      els.mockFlagStripBtn.textContent = flagged ? "★ Flagged" : "☆ Flag";
      els.mockFlagBtn.classList.toggle("flagged", flagged);
      els.mockQuestionBody.innerHTML = q.question;
      els.mockOptionsList.innerHTML = "";
      q.options.forEach((opt, idx) => {
        const b = document.createElement("button");
        b.className = "option-btn";
        if (state.mock.answers[pos] === idx) b.classList.add("selected-neutral");
        b.innerHTML = `<span class="option-letter">${LETTERS[idx]}</span><span>${opt}</span>`;
        b.addEventListener("click", () => {
          state.mock.answers[pos] = idx;
          renderMock();
        });
        els.mockOptionsList.appendChild(b);
      });
      els.mockPrevBtn.disabled = pos <= 0;
      els.mockNextBtn.disabled = pos >= qs.length - 1;
      return;
    }

    let correct = 0;
    const stats = {};
    qs.forEach((q, idx) => {
      const ok = state.mock.answers[idx] === q.answerIndex;
      if (ok) correct += 1;
      if (!stats[q.topic]) stats[q.topic] = { total: 0, correct: 0 };
      stats[q.topic].total += 1;
      if (ok) stats[q.topic].correct += 1;
    });
    const pct = qs.length ? Math.round((correct / qs.length) * 100) : 0;
    const pass = pct >= MOCK_PASS_PCT;
    els.mockResultHero.className = `result-hero ${pass ? "pass" : "fail"}`;
    els.mockResultBadge.textContent = pass ? "STRONG PASS" : "BUILDING MOMENTUM";
    els.mockResultHeadline.textContent = `${correct} / ${qs.length} (${pct}%)`;
    els.mockResultSub.textContent = `Time: ${fmtTime(state.mock.elapsedSec)} · Pass mark: ${MOCK_PASS_PCT}%`;
    els.mockDomainBars.innerHTML = Object.entries(stats)
      .map(([t, st]) => {
        const dp = Math.round((st.correct / st.total) * 100);
        return `<div class="domain-bar-row"><span><strong>${t}</strong></span><div class="domain-bar-track"><div class="domain-bar-fill ${dp >= MOCK_PASS_PCT ? "fill-pass" : "fill-fail"}" style="width:${dp}%"></div></div><span>${st.correct}/${st.total} (${dp}%)</span></div>`;
      })
      .join("");
    els.toggleWrongReviewBtn.textContent = state.mock.showMissedOnly ? "Show All Questions" : "Show To Revisit Only";
    els.mockReviewList.innerHTML =
      qs
        .map((q, idx) => {
          const picked = state.mock.answers[idx];
          const ok = picked === q.answerIndex;
          if (state.mock.showMissedOnly && ok) return "";
          return `<article class="review-item ${ok ? "r-correct" : "r-wrong"}">
            <div class="review-head"><span><strong>Q${idx + 1}</strong> · ${q.topic}</span><span style="font-weight:700;color:${ok ? "var(--success)" : "var(--danger)"}">${ok ? "✓ Solid" : "↻ Revisit"}</span></div>
            <div class="review-q">${q.question}</div>
            <div class="review-ans"><div><strong>Yours:</strong> ${picked === undefined ? "Unanswered" : `${LETTERS[picked]}, ${q.options[picked]}`}</div>${ok ? "" : `<div><strong>Correct:</strong> ${LETTERS[q.answerIndex]}, ${q.options[q.answerIndex]}</div>`}</div>
            <div class="explanation-box" style="margin-top:8px"><div class="explanation-content">${q.explanation}</div></div>
          </article>`;
        })
        .join("") || `<div class="guide-empty">Perfect score, zero missed questions!</div>`;
  }

  // Events
  els.openMockBtn.addEventListener("click", () => { stopMockTimer(); state.view = "mock"; state.mock.phase = "intro"; render(); window.scrollTo(0, 0); });
  els.guideMockBtn.addEventListener("click", () => { state.view = "mock"; state.mock.phase = "intro"; render(); window.scrollTo(0, 0); });
  els.startStage1Btn.addEventListener("click", () => { state.view = "quiz"; state.stage = STAGES[0].id; rebuildFilter(); render(); window.scrollTo(0, 0); });
  els.guideSearchInput.addEventListener("input", (e) => { state.guideSearch = e.target.value; renderStudyGuide(); });
  els.guideLevelBtns.forEach((b) => b.addEventListener("click", () => { state.guideLevel = b.dataset.level; els.guideLevelBtns.forEach((x) => x.classList.toggle("active", x === b)); renderStudyGuide(); }));
  els.clearGuideFilterBtn.addEventListener("click", () => { state.guideSearch = ""; state.guideLevel = "all"; els.guideSearchInput.value = ""; els.guideLevelBtns.forEach((x) => x.classList.toggle("active", x.dataset.level === "all")); renderStudyGuide(); });
  els.topicFilter.addEventListener("change", (e) => { state.topic = e.target.value; rebuildFilter(); render(); });
  els.missedOnlyToggle.addEventListener("change", (e) => { state.missedOnly = e.target.checked; rebuildFilter(); render(); });
  els.shakyOnlyToggle.addEventListener("change", (e) => { state.shakyOnly = e.target.checked; rebuildFilter(); render(); });
  els.confBtns.forEach((b) => b.addEventListener("click", () => {
    const q = getStageQuestions()[state.filteredIndices[state.currentPos]];
    if (!q) return;
    setQuestionState(q.id, { confidence: b.dataset.conf });
    render();
  }));
  els.toggleMapBtn.addEventListener("click", () => els.questionMapPanel.classList.toggle("hidden"));
  els.toggleMapMobileBtn.addEventListener("click", () => els.questionMapPanel.classList.toggle("hidden"));
  els.toggleFiltersBtn.addEventListener("click", () => {
    const open = els.controlsBar.classList.toggle("open");
    els.toggleFiltersBtn.setAttribute("aria-expanded", String(open));
    els.toggleFiltersBtn.textContent = open ? "Filters ▴" : "Filters ▾";
  });
  const doReset = () => { if (!confirm(`Reset progress for Stage ${state.stage}?`)) return; state.progress[state.stage] = {}; state.streak = 0; saveProgress(); rebuildFilter(); render(); };
  els.resetStageBtn.addEventListener("click", doReset);
  els.resetStageMobileBtn.addEventListener("click", doReset);
  els.retryBtn.addEventListener("click", () => { const q = getStageQuestions()[state.filteredIndices[state.currentPos]]; if (q) { setQuestionState(q.id, { selectedIndex: null, status: null }); render(); } });
  els.showAnswerBtn.addEventListener("click", () => { const q = getStageQuestions()[state.filteredIndices[state.currentPos]]; if (q) { setQuestionState(q.id, { status: "revealed", selectedIndex: q.answerIndex }); render(); } });
  els.showExplanationBtn.addEventListener("click", () => { const q = getStageQuestions()[state.filteredIndices[state.currentPos]]; if (q) { const p = getQuestionState(q.id); setQuestionState(q.id, { showExplanation: !(p && p.showExplanation) }); render(); } });
  els.prevBtn.addEventListener("click", () => { if (state.currentPos > 0) { state.currentPos -= 1; render(); } });
  els.nextBtn.addEventListener("click", () => { if (state.currentPos < state.filteredIndices.length - 1) { state.currentPos += 1; render(); } });
  els.exitMockIntroBtn.addEventListener("click", () => { state.view = "quiz"; render(); });
  els.startMockNowBtn.addEventListener("click", startMockExam);
  els.quitMockBtn.addEventListener("click", () => { if (!confirm("Exit mock exam?")) return; stopMockTimer(); state.view = "quiz"; render(); });
  els.submitMockBtn.addEventListener("click", () => submitMockExam(false));
  const toggleFlag = () => { state.mock.flagged[state.mock.pos] = !state.mock.flagged[state.mock.pos]; renderMock(); };
  els.mockFlagBtn.addEventListener("click", toggleFlag);
  els.mockFlagStripBtn.addEventListener("click", toggleFlag);
  els.mockPrevBtn.addEventListener("click", () => { if (state.mock.pos > 0) { state.mock.pos -= 1; renderMock(); } });
  els.mockNextBtn.addEventListener("click", () => { if (state.mock.pos < state.mock.questions.length - 1) { state.mock.pos += 1; renderMock(); } });
  els.retakeMockBtn.addEventListener("click", startMockExam);
  els.resultBackPracticeBtn.addEventListener("click", () => { state.view = "quiz"; render(); });
  els.toggleWrongReviewBtn.addEventListener("click", () => { state.mock.showMissedOnly = !state.mock.showMissedOnly; renderMock(); });

  // Bedtime dark mode
  const applyTheme = (dark) => {
    document.body.classList.toggle("dark", dark);
    els.themeToggleBtn.textContent = dark ? "☀️" : "🌙";
  };
  let isDark = false;
  try { isDark = localStorage.getItem(THEME_KEY) === "1"; } catch (_) {}
  applyTheme(isDark);
  els.themeToggleBtn.addEventListener("click", () => {
    isDark = !isDark;
    try { localStorage.setItem(THEME_KEY, isDark ? "1" : "0"); } catch (_) {}
    applyTheme(isDark);
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement?.tagName)) return;
    const key = e.key.toUpperCase();
    if (state.view === "mock" && state.mock.phase === "active") {
      if (LETTERS.includes(key)) { state.mock.answers[state.mock.pos] = LETTERS.indexOf(key); renderMock(); }
      else if (key === "N" && state.mock.pos < state.mock.questions.length - 1) { state.mock.pos += 1; renderMock(); }
      else if (key === "P" && state.mock.pos > 0) { state.mock.pos -= 1; renderMock(); }
      return;
    }
    if (state.view !== "quiz") return;
    const q = getStageQuestions()[state.filteredIndices[state.currentPos]];
    if (!q) return;
    const qs = getQuestionState(q.id) || {};
    const locked = ["correct", "wrong", "revealed"].includes(qs.status);
    if (LETTERS.includes(key) && !locked) handleSelect(q, LETTERS.indexOf(key));
    else if (key === "N" && state.currentPos < state.filteredIndices.length - 1) { state.currentPos += 1; render(); }
    else if (key === "P" && state.currentPos > 0) { state.currentPos -= 1; render(); }
  });

  hydrateFromConfig();
  renderStudyGuide();
  rebuildFilter();
  render();
})();
