window.QUIZ_CONFIG = {
  brandBadge: "BOOK",
  pageTitle: "My Book · Study Guide & Quiz",
  headerTitle: "My Book · Reader-Ready Study Guide & Quiz",
  storageKey: "reader_ready_template_progress_v1",
  themeKey: "devquiz_dark_mode_v1",
  letters: ["A", "B", "C", "D"],
  guideTab: {
    desktopLabel: "Study Guide",
    mobileLabel: "Guide",
    subLabel: "Ch. 1 · Live",
    heading: "My Book Study Guide",
    intro: "Editorial notes, visual diagrams, worked exercises, and quizzes.",
    searchPlaceholder: "Search topics..."
  },
  stages: [
    { id: 1, desktopTitle: "Stage 1: Easy",      mobileTitle: "Easy",   sub: "Basics" },
    { id: 2, desktopTitle: "Stage 2: Medium",    mobileTitle: "Medium", sub: "Patterns" },
    { id: 3, desktopTitle: "Stage 3: Hard",      mobileTitle: "Hard",   sub: "Scenarios" },
    { id: 4, desktopTitle: "Stage 4: Very Hard", mobileTitle: "V.Hard", sub: "Mastery" }
  ],
  topics: ["Ch. 1: Sample Topic"],
  chapterNames: { 1: "Sample Chapter Title" },
  mockExam: {
    enabled: true,
    desktopBtnLabel: "Sprint Mock",
    mobileBtnLabel: "Mock",
    badge: "REVIEW",
    title: "Timed Review",
    description: "Mixed review drawn across all live chapters.",
    totalQuestions: 4,
    durationMinutes: 10,
    passingPercent: 80,
    topicQuotas: {}
  },
  footerText: "CodeShift Lab · Reader-Ready Edition",
  tipLabel: "Key Takeaway",
  explanationTitle: "Worked Solution",
  defaultStage: 1
};
