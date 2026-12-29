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
    subLabel: "All 13 of 13 Days · Complete",
    heading: "Comprehensive Python (Java → Python)",
    intro: "Complete 13-day track: CPython internals, memory, collections, generators, OOP, dataclasses, mypy, buffered I/O, GIL/asyncio, pytest, profiling, pymalloc, memoryview, and production pipelines.",
    searchPlaceholder: "Search bytecode, dataclass, mypy, GIL, pytest, pymalloc, memoryview, sys.intern, SIGTERM..."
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
    "Day 6: Iterators & Generators",
    "Day 7: OOP, Dunders & Protocols",
    "Day 8: Dataclasses & Protocols",
    "Day 9: Type Hints & Exceptions",
    "Day 10: File I/O & Parsing",
    "Day 11: Concurrency, GIL & Asyncio",
    "Day 12: Testing, Profiling & Packaging",
    "Day 13: Production Pipelines"
  ],

  chapterNames: {
    1: "Execution Model and Memory Architecture",
    2: "Types, Mutability, and Memory Layout",
    3: "Collections and Data Structures",
    4: "Control Flow, Comprehensions, and Scopes",
    5: "Functions, Closures, and Decorators",
    6: "Iterators, Generators, and Data Streaming",
    7: "OOP, Dunder Methods, and Protocols",
    8: "Dataclasses, Slots, and Modern Classes",
    9: "Type Hints, Mypy, and Defensive Patterns",
    10: "File I/O, Context Managers, and Parsing",
    11: "Concurrency, GIL, Threading, and Asyncio",
    12: "Testing with Pytest, Profiling, and Packaging",
    13: "High-Throughput Pipelines and Production Robustness"
  },

  mockExam: {
    enabled: true,
    desktopBtnLabel: "Sprint Mock (40 Q)",
    mobileBtnLabel: "Mock 40Q",
    badge: "PYTHON REVIEW",
    title: "Comprehensive Python Timed Review",
    description: "Complete 13-day timed review covering Execution through Production Pipelines, pymalloc, memoryview & SIGTERM.",
    totalQuestions: 40,
    durationMinutes: 40,
    passingPercent: 80,
    topicQuotas: {}
  },

  footerText: "CodeShift Lab · Comprehensive Python · Complete 13/13",
  tipLabel: "Systems Takeaway",
  explanationTitle: "CPython Internals & Reasoning",
  defaultStage: 1
};
