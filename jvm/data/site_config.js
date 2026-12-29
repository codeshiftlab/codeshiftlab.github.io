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
    subLabel: "Mod. 1 of 5 · Live",
    heading: "JVM Performance & Profiling",
    intro: "Practical notes, local Java 21 labs, JFR/JMC walkthroughs, and G1GC vs. Generational ZGC comparisons.",
    searchPlaceholder: "Search JFR, JMC, G1GC, ZGC, allocation, SocketRead, ThreadPark..."
  },

  stages: [
    { id: 1, desktopTitle: "Stage 1: Easy",      mobileTitle: "Easy",   sub: "Core Tools" },
    { id: 2, desktopTitle: "Stage 2: Medium",    mobileTitle: "Medium", sub: "Reading JFR" },
    { id: 3, desktopTitle: "Stage 3: Hard",      mobileTitle: "Hard",   sub: "GC Trade-Offs" },
    { id: 4, desktopTitle: "Stage 4: Very Hard", mobileTitle: "V.Hard", sub: "Production" }
  ],

  topics: [
    "Ch. 1: JFR, JMC & G1GC vs. ZGC"
  ],

  chapterNames: {
    1: "JFR, JDK Mission Control & G1GC vs. ZGC"
  },

  mockExam: {
    enabled: true,
    desktopBtnLabel: "Sprint Mock (16 Q)",
    mobileBtnLabel: "Mock 16Q",
    badge: "JVM REVIEW",
    title: "JVM Performance Timed Review",
    description: "Timed review drawn across Module 1 (JFR, JMC, G1GC vs. ZGC) and all difficulty stages.",
    totalQuestions: 16,
    durationMinutes: 20,
    passingPercent: 80,
    topicQuotas: {}
  },

  footerText: "CodeShift Lab · JVM Performance & Profiling · Module 1",
  tipLabel: "Architect's Takeaway",
  explanationTitle: "Reasoning & Profiling Notes",
  defaultStage: 1
};
