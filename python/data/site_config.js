// Comprehensive Python (Java -> Python) - Track Configuration
window.QUIZ_CONFIG = {
  brandBadge: "PYTHON",
  pageTitle: "Comprehensive Python · Study Guide & Quiz",
  headerTitle: "Comprehensive Python · Guide & Quiz",
  storageKey: "python_systems_quiz_v1",
  themeKey: "devquiz_dark_mode_v1",
  letters: ["A", "B", "C", "D"],

  guideTab: {
    desktopLabel: "Study Guide",
    mobileLabel: "Guide",
    subLabel: "Day 1 of 13 · Live",
    heading: "Comprehensive Python (Java → Python)",
    intro: "CPython internals, memory layout, Aquascope diagrams, and output-prediction puzzles built from the 13-day comprehensive-python track.",
    searchPlaceholder: "Search bytecode, dis, refcount, gc, interning, PyFrameObject, GIL, weakref..."
  },

  stages: [
    { id: 1, desktopTitle: "Stage 1: Easy",      mobileTitle: "Easy",   sub: "Core Model" },
    { id: 2, desktopTitle: "Stage 2: Medium",    mobileTitle: "Medium", sub: "Internals" },
    { id: 3, desktopTitle: "Stage 3: Hard",      mobileTitle: "Hard",   sub: "Traps" },
    { id: 4, desktopTitle: "Stage 4: Very Hard", mobileTitle: "V.Hard", sub: "Systems" }
  ],

  topics: [
    "Day 1: Execution Model & Memory"
  ],

  chapterNames: {
    1: "Execution Model and Memory Architecture"
  },

  mockExam: {
    enabled: true,
    desktopBtnLabel: "Sprint Mock (16 Q)",
    mobileBtnLabel: "Mock 16Q",
    badge: "PYTHON REVIEW",
    title: "Comprehensive Python Timed Review",
    description: "Timed review drawn across live Python days (currently Day 1: Execution Model & Memory).",
    totalQuestions: 16,
    durationMinutes: 18,
    passingPercent: 80,
    topicQuotas: {}
  },

  footerText: "CodeShift Lab · Comprehensive Python · Day 1/13",
  tipLabel: "Systems Takeaway",
  explanationTitle: "CPython Internals & Reasoning",
  defaultStage: 1
};
