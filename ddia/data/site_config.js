// DDIA 2nd Edition - Chapter-by-Chapter Deep Mastery Configuration
window.QUIZ_CONFIG = {
  brandBadge: "DDIA 2E",
  pageTitle: "DDIA 2nd Edition · Deep Mastery Study Guide & Quiz",
  headerTitle: "DDIA 2nd Edition · Study Guide & Mastery Quiz",
  storageKey: "ddia2e_quiz_progress_v1",
  themeKey: "devquiz_dark_mode_v1",
  letters: ["A", "B", "C", "D"],

  guideTab: {
    desktopLabel: "Study Guide",
    mobileLabel: "Guide",
    subLabel: "Ch. 1–14 of 14 · Complete",
    heading: "DDIA 2nd Edition Study Guide",
    intro: "All 14 chapters live. Notes, trade-off tables, visual diagrams, and self-checks.",
    searchPlaceholder: "Search OLTP, LSM, replication, ACID, Raft, Spark, Kafka, CDC, unbundling, privacy, bias, GDPR, TTL..."
  },

  stages: [
    { id: 1, desktopTitle: "Stage 1: Easy",      mobileTitle: "Easy",   sub: "Core Models" },
    { id: 2, desktopTitle: "Stage 2: Medium",    mobileTitle: "Medium", sub: "Trade-Offs" },
    { id: 3, desktopTitle: "Stage 3: Hard",      mobileTitle: "Hard",   sub: "Scenarios" },
    { id: 4, desktopTitle: "Stage 4: Very Hard", mobileTitle: "V.Hard", sub: "Architect" }
  ],

  topics: [
    "Ch. 1: Architecture Trade-Offs",
    "Ch. 2: Nonfunctional Requirements",
    "Ch. 3: Data Models & Query Languages",
    "Ch. 4: Storage & Retrieval",
    "Ch. 5: Encoding & Evolution",
    "Ch. 6: Replication",
    "Ch. 7: Sharding",
    "Ch. 8: Transactions",
    "Ch. 9: Trouble with Distributed Systems",
    "Ch. 10: Consistency & Consensus",
    "Ch. 11: Batch Processing",
    "Ch. 12: Stream Processing",
    "Ch. 13: Philosophy of Streaming Systems",
    "Ch. 14: Doing the Right Thing"
  ],

  chapterNames: {
    1: "Trade-Offs in Data Systems Architecture",
    2: "Defining Nonfunctional Requirements",
    3: "Data Models and Query Languages",
    4: "Storage and Retrieval",
    5: "Encoding and Evolution",
    6: "Replication",
    7: "Sharding",
    8: "Transactions",
    9: "The Trouble with Distributed Systems",
    10: "Consistency and Consensus",
    11: "Batch Processing",
    12: "Stream Processing",
    13: "A Philosophy of Streaming Systems",
    14: "Doing the Right Thing"
  },

  mockExam: {
    enabled: true,
    desktopBtnLabel: "Sprint Mock (40 Q)",
    mobileBtnLabel: "Mock 40Q",
    badge: "ARCHITECTURE REVIEW",
    title: "DDIA 2nd Ed Timed Review",
    description: "Mixed timed review drawn across all 14 published chapters (Ch. 1–14) and difficulty stages.",
    totalQuestions: 40,
    durationMinutes: 45,
    passingPercent: 80,
    topicQuotas: {}
  },

  footerText: "CodeShift Lab · DDIA 2nd Edition · Ch. 1–14 Complete",
  tipLabel: "Architect's Takeaway",
  explanationTitle: "Deep Reasoning & Trade-Off Analysis",
  defaultStage: 1
};
