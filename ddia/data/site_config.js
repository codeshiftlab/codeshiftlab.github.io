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
    subLabel: "Ch. 1–2 of 14 · Live",
    heading: "DDIA 2nd Edition Study Guide",
    intro: "100% original engineering notes, trade-off tables, custom SVG diagrams, and self-checks, built chapter by chapter. (Currently live: Chapters 1–2.)",
    searchPlaceholder: "Search OLTP, fan-out, p99, metastable, SLO, S3, GDPR..."
  },

  stages: [
    { id: 1, desktopTitle: "Stage 1: Easy",      mobileTitle: "Easy",   sub: "Core Models" },
    { id: 2, desktopTitle: "Stage 2: Medium",    mobileTitle: "Medium", sub: "Trade-Offs" },
    { id: 3, desktopTitle: "Stage 3: Hard",      mobileTitle: "Hard",   sub: "Scenarios" },
    { id: 4, desktopTitle: "Stage 4: Very Hard", mobileTitle: "V.Hard", sub: "Architect" }
  ],

  topics: [
    "Ch. 1: Architecture Trade-Offs",
    "Ch. 2: Nonfunctional Requirements"
  ],

  chapterNames: {
    1: "Trade-Offs in Data Systems Architecture",
    2: "Defining Nonfunctional Requirements"
  },

  mockExam: {
    enabled: true,
    desktopBtnLabel: "Sprint Mock (25 Q)",
    mobileBtnLabel: "Mock 25Q",
    badge: "ARCHITECTURE REVIEW",
    title: "DDIA 2nd Ed Timed Review",
    description: "Mixed timed review drawn across all published chapters (Ch. 1–2) and difficulty stages.",
    totalQuestions: 25,
    durationMinutes: 30,
    passingPercent: 80,
    topicQuotas: {}
  },

  footerText: "CodeShift Lab · DDIA 2nd Edition Deep Mastery (Ch. 1–2 Live) · 100% Original Notes & Scenarios",
  tipLabel: "Architect's Takeaway",
  explanationTitle: "Deep Reasoning & Trade-Off Analysis",
  defaultStage: 1
};
