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
    subLabel: "Mod. 1–4 of 5 · Live",
    heading: "JVM Performance & Profiling",
    intro: "Practical notes, local Java 21 labs, JFR/JMC walkthroughs, G1GC vs. ZGC, allocation rate, Escape Analysis, HikariCP sizing, thread parking, and virtual threads.",
    searchPlaceholder: "Search JFR, G1GC, ZGC, Escape Analysis, HikariCP, ThreadPark, virtual threads, pinning..."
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
    "Ch. 4: Virtual vs. Platform Threads"
  ],

  chapterNames: {
    1: "JFR, JDK Mission Control & G1GC vs. ZGC",
    2: "Allocation Rate, Escape Analysis & Object Churn",
    3: "HikariCP Pool Sizing & Thread Parking",
    4: "Virtual Threads vs. Platform Threads (Java 21)"
  },

  mockExam: {
    enabled: true,
    desktopBtnLabel: "Sprint Mock (32 Q)",
    mobileBtnLabel: "Mock 32Q",
    badge: "JVM REVIEW",
    title: "JVM Performance Timed Review",
    description: "Timed review drawn across Modules 1–4 (JFR/JMC, G1GC vs. ZGC, Churn, HikariCP, ThreadPark & Virtual Threads).",
    totalQuestions: 32,
    durationMinutes: 32,
    passingPercent: 80,
    topicQuotas: {}
  },

  footerText: "CodeShift Lab · JVM Performance & Profiling · Mod. 1–4",
  tipLabel: "Architect's Takeaway",
  explanationTitle: "Reasoning & Profiling Notes",
  defaultStage: 1
};
