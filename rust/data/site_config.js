// Comprehensive Rust (Java -> Rust) - Track Configuration
window.QUIZ_CONFIG = {
  brandBadge: "RUST",
  pageTitle: "Comprehensive Rust · Study Guide & Quiz",
  headerTitle: "Comprehensive Rust · Guide & Quiz",
  storageKey: "rust_systems_quiz_v1",
  themeKey: "devquiz_dark_mode_v1",
  letters: ["A", "B", "C", "D"],

  guideTab: {
    desktopLabel: "Study Guide",
    mobileLabel: "Guide",
    subLabel: "Module 01 of 07 · Live",
    heading: "Comprehensive Rust (Java → Rust)",
    intro: "Ownership, types, borrowing, lifetimes, traits, concurrency, typestate, and unsafe Rust for Java & Python engineers, paired with step-by-step memory diagrams and rustc-verified puzzles.",
    searchPlaceholder: "Search cargo, clippy, let, mut, shadowing, slice, &str, struct, enum, newtype, Send, Sync, E0502..."
  },

  stages: [
    { id: 1, desktopTitle: "Stage 1: Easy",      mobileTitle: "Easy",   sub: "Core Rules" },
    { id: 2, desktopTitle: "Stage 2: Medium",    mobileTitle: "Medium", sub: "Memory" },
    { id: 3, desktopTitle: "Stage 3: Hard",      mobileTitle: "Hard",   sub: "Traps" },
    { id: 4, desktopTitle: "Stage 4: Very Hard", mobileTitle: "V.Hard", sub: "Compiler" }
  ],

  topics: [
    "Mod. 1: Basics (Java -> Rust)"
  ],

  chapterNames: {
    1: "Basics: Cargo, Types, Slices, User-Defined Types & Debugging"
  },

  mockExam: {
    enabled: true,
    desktopBtnLabel: "Sprint Mock (24 Q)",
    mobileBtnLabel: "Mock 24Q",
    badge: "RUST REVIEW",
    title: "Comprehensive Rust Timed Review",
    description: "Timed review drawn across live Rust modules (Module 01: Basics, Java -> Rust).",
    totalQuestions: 24,
    durationMinutes: 24,
    passingPercent: 80,
    topicQuotas: {}
  },

  footerText: "CodeShift Lab · Comprehensive Rust · Mod. 00 Bridge + Mod. 01/07",
  tipLabel: "Rust Takeaway",
  explanationTitle: "Rust Internals & Compiler Reasoning",
  defaultStage: 1
};
