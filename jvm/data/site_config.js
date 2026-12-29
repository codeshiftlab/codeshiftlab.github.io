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
    subLabel: "Mod. 1–3 of 5 · Live",
    heading: "JVM Performance & Profiling",
    intro: "Practical notes, local Java 21 labs, JFR/JMC walkthroughs, G1GC vs. ZGC, allocation rate, Escape Analysis, HikariCP sizing, and thread parking.",
    searchPlaceholder: "Search JFR, JMC, G1GC, ZGC, TLAB, Escape Analysis, HikariCP, ThreadPark..."
  },

  stages: [
    { id: 1, desktopTitle: "Stage 1: Easy",      mobileTitle: "Easy",   sub: "Core Tools" },
    { id: 2, desktopTitle: "Stage 2: Medium",    mobileTitle: "Medium", sub: "Reading JFR" },
    { id: 3, desktopTitle: "Stage 3: Hard",      mobileTitle: "Hard",   sub: "GC & Pools" },
    { id: 4, desktopTitle: "Stage 4: Very Hard", mobileTitle: "V.Hard", sub: "Production" }
  ],

  topics: [
    "Ch. 1: JFR, JMC & G1GC vs. ZGC",
    "Ch. 2: Allocation Rate & Escape Analysis",
    "Ch. 3: HikariCP Sizing & Thread Parking"
  ],

  chapterNames: {
    1: "JFR, JDK Mission Control & G1GC vs. ZGC",
    2: "Allocation Rate, Escape Analysis & Object Churn",
    3: "HikariCP Pool Sizing & Thread Parking"
  },

  mockExam: {
    enabled: true,
    desktopBtnLabel: "Sprint Mock (30 Q)",
    mobileBtnLabel: "Mock 30Q",
    badge: "JVM REVIEW",
    title: "JVM Performance Timed Review",
    description: "Timed review drawn across Modules 1–3 (JFR/JMC, G1GC vs. ZGC, Allocation Rate, Escape Analysis, HikariCP & ThreadPark).",
    totalQuestions: 30,
    durationMinutes: 30,
    passingPercent: 80,
    topicQuotas: {}
  },

  footerText: "CodeShift Lab · JVM Performance & Profiling · Mod. 1–3",
  tipLabel: "Architect's Takeaway",
  explanationTitle: "Reasoning & Profiling Notes",
  defaultStage: 1
};
