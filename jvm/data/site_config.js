// JVM Performance & Profiling - Track Configuration
window.QUIZ_CONFIG = {
  brandBadge: "JVM LAB",
  pageTitle: "JVM Performance & Profiling · Study Guide & Quiz",
  headerTitle: "JVM Performance & Profiling · Guide & Quiz",
  storageKey: "jvm_perf_quiz_progress_v1",
  themeKey: "devquiz_dark_mode_v1",
  letters: ["A", "B", "C", "D"],

  guideTab: {
    desktopLabel: "Study Guide",
    mobileLabel: "Guide",
    subLabel: "All 5 of 5 · Complete!",
    heading: "JVM Performance & Profiling",
    intro: "Complete 5-module Java 21 performance track: JFR/JMC, G1GC vs. ZGC, allocation churn, Escape Analysis, HikariCP sizing, thread parking, virtual threads, JIT warmup, and container CPU limits.",
    searchPlaceholder: "Search JFR, G1GC, ZGC, Escape Analysis, HikariCP, ThreadPark, virtual threads, JIT, C2, cgroup..."
  },

  stages: [
    { id: 1, desktopTitle: "Stage 1: Easy",      mobileTitle: "Easy",   sub: "Core Tools" },
    { id: 2, desktopTitle: "Stage 2: Medium",    mobileTitle: "Medium", sub: "Reading JFR" },
    { id: 3, desktopTitle: "Stage 3: Hard",      mobileTitle: "Hard",   sub: "GC & Threads" },
    { id: 4, desktopTitle: "Stage 4: Very Hard", mobileTitle: "V.Hard", sub: "Production" }
  ],

  topics: [
    "Ch. 1: JFR, JMC & G1GC vs. ZGC",
    "Ch. 2: Allocation Rate & Escape Analysis",
    "Ch. 3: HikariCP Sizing & Thread Parking",
    "Ch. 4: Virtual vs. Platform Threads",
    "Ch. 5: JIT Warmup & Container CPU Limits"
  ],

  chapterNames: {
    1: "JFR, JDK Mission Control & G1GC vs. ZGC",
    2: "Allocation Rate, Escape Analysis & Object Churn",
    3: "HikariCP Pool Sizing & Thread Parking",
    4: "Virtual Threads vs. Platform Threads (Java 21)",
    5: "JIT Warmup, C1/C2 & Container CPU Limits"
  },

  mockExam: {
    enabled: true,
    desktopBtnLabel: "Full Mock (40 Q)",
    mobileBtnLabel: "Mock 40Q",
    badge: "JVM FULL EXAM",
    title: "JVM Performance Timed Exam",
    description: "Full timed exam drawn across all 5 modules (JFR/JMC, G1GC vs. ZGC, Churn, HikariCP, ThreadPark, Virtual Threads, JIT & Container CPU Limits).",
    totalQuestions: 40,
    durationMinutes: 40,
    passingPercent: 80,
    topicQuotas: {}
  },

  footerText: "CodeShift Lab · JVM Performance & Profiling · Complete (5/5 Modules)",
  tipLabel: "Architect's Takeaway",
  explanationTitle: "Reasoning & Profiling Notes",
  defaultStage: 1
};
