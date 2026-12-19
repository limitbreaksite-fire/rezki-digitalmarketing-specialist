// Isi halaman About Me (/work). Edit teksnya di sini.
export const ABOUT_ME = {
  kicker: "ABOUT ME",
  sub: "The things that keep me curious, creating, and learning — beyond the dashboard.",
  headline: { lines: ["ABOUT"], grad: 0, prefix: "", words: ["ME.", "MY WORLD.", "MY CRAFT.", "MY STORY."] },
  interest: {
    kicker: "MY INTEREST",
    sub: "Six things I keep coming back to.",
    items: [
      { n: "01", title: "Search & SEO", text: "Understanding how people look for answers and making sure they find them." },
      { n: "02", title: "Performance Ads", text: "Turning budget into measurable results, one test at a time." },
      { n: "03", title: "Content & Storytelling", text: "Ideas that earn attention instead of just asking for it." },
      { n: "04", title: "Video & Motion", text: "Editing and motion design — where my creative roots started." },
      { n: "05", title: "Data & Analytics", text: "Reading the numbers until they tell a clear story." },
      { n: "06", title: "AI-Assisted Workflows", text: "Using AI tools to move faster without losing the human touch." },
    ],
  },
  hobbies: {
    kicker: "HOBBIES & PASSION",
    sub: "The creative side that never switched off — edits, stories, and the things I make for fun.",
    followKicker: "FOLLOW MY JOURNEY",
    followSub: "Where I share what I make and what I learn along the way.",
    socials: [
      { key: "instagram", name: "Instagram", text: "Behind the scenes, creative experiments, and everyday inspiration." },
      { key: "tiktok", name: "TikTok", text: "Short-form content and quick lessons on what makes people stop scrolling." },
      { key: "linkedin", name: "LinkedIn", text: "Marketing insights, case notes, and career updates." },
    ],
  },
};
ABOUT_ME.soon = "Coming soon";
export const SOCIAL_FALLBACK = { linkedin: "https://www.linkedin.com/in/rezki-xii" };
export const socialHandle = (url = "") => {
  try { const p = new URL(url).pathname.split("/").filter(Boolean); const last = p[p.length - 1] || ""; return last.startsWith("@") ? last : /linkedin/.test(url) ? last : `@${last}`; } catch { return ""; }
};
