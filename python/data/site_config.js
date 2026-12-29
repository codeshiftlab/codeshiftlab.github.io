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
    subLabel: "Days 1–6 of 13 · Live",
    heading: "Comprehensive Python (Java → Python)",
    intro: "CPython internals, memory, collections, scopes, functions, decorators, generators, streaming pipelines, Aquascope diagrams, and output puzzles.",
    searchPlaceholder: "Search bytecode, PyObject, list, dict, LEGB, closures, yield, itertools, async for..."
  },

  stages: [
    { id: 1, desktopTitle: "Stage 1: Easy",      mobileTitle: "Easy",   sub: "Core Model" },
    { id: 2, desktopTitle: "Stage 2: Medium",    mobileTitle: "Medium", sub: "Internals" },
    { id: 3, desktopTitle: "Stage 3: Hard",      mobileTitle: "Hard",   sub: "Traps" },
    { id: 4, desktopTitle: "Stage 4: Very Hard", mobileTitle: "V.Hard", sub: "Systems" }
  ],

  topics: [
    "Day 1: Execution Model & Memory",
    "Day 2: Types, Mutability & Memory",
    "Day 3: Collections & Data Structures",
    "Day 4: Control Flow & Scopes",
    "Day 5: Functions, Closures & Decorators",
    "Day 6: Iterators & Generators"
  ],

  chapterNames: {
    1: "Execution Model and Memory Architecture",
    2: "Types, Mutability, and Memory Layout",
    3: "Collections and Data Structures",
    4: "Control Flow, Comprehensions, and Scopes",
    5: "Functions, Closures, and Decorators",
    6: "Iterators, Generators, and Data Streaming"
  },

  mockExam: {
    enabled: true,
    desktopBtnLabel: "Sprint Mock (40 Q)",
    mobileBtnLabel: "Mock 40Q",
    badge: "PYTHON REVIEW",
    title: "Comprehensive Python Timed Review",
    description: "Timed review drawn across live Python days (Days 1–6: Execution through Generators & Streaming).",
    totalQuestions: 40,
    durationMinutes: 40,
    passingPercent: 80,
    topicQuotas: {}
  },

  footerText: "CodeShift Lab · Comprehensive Python · Days 1–6/13",
  tipLabel: "Systems Takeaway",
  explanationTitle: "CPython Internals & Reasoning",
  defaultStage: 1
};
