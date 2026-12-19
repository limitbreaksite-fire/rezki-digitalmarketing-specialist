// Teks statis halaman publik (sesuai wireframe). Edit di sini, atau pindahkan ke CMS bila perlu.
export const HOME = {
  hero: {
    // 1 headline per slide hero (urutan = urutan slide). {word} = posisi kata yang berganti-ganti.
    headlines: [
      { lines: ["I DRIVE", "{word},", "NOT JUST", "TRAFFIC."], words: ["GROWTH", "LEADS", "REVENUE", "RESULTS"] },
      { lines: ["I RANK", "{word},", "NOT JUST", "KEYWORDS."], words: ["INTENT", "VISIBILITY", "AUTHORITY", "TRUST"] },
      { lines: ["I SCALE", "{word},", "NOT JUST", "BUDGETS."], words: ["ROAS", "PROFIT", "CAMPAIGNS", "IMPACT"] },
      { lines: ["I TURN", "{word}", "INTO", "CUSTOMERS."], words: ["CLICKS", "SEARCHES", "VIEWS", "FOLLOWERS"] },
    ],
    slideLabels: ["PERFORMANCE ADS", "SEO & SEARCH", "SOCIAL MEDIA", "ANALYTICS"],
    sub: "Performance Marketing · SEO · Digital Marketing",
    meta: "Based in Indonesia · Open to Opportunities",
  },
  intro: {
    kicker: "ABOUT THE MARKETER",
    title: ["I’M ", "REZKI."],
    roles: ["Performance Marketing", "SEO Specialist", "Digital Marketing"],
    body:
      "I’m a digital marketer who turns data into growth — running paid media, ranking websites on search, and building social content that converts. Five years across beauty, services, and telecom.",
    quoteTitle: "A DATA-DRIVEN MINDSET WITH A CREATIVE EDGE.",
    quote:
      "I look at every campaign from both sides of the dashboard: what the numbers say, and why someone would care enough to click.",
  },
  mindset: {
    kicker: "MY MARKETING MINDSET",
    lines: ["I DON’T JUST RUN CAMPAIGNS.", "I THINK ABOUT WHY THEY CONVERT."],
    items: [
      { icon: "search", label: "Intent", text: "Start from what people want." },
      { icon: "chart", label: "Data", text: "Let the numbers lead." },
      { icon: "funnel", label: "Funnel", text: "Fix the leak, not the symptom." },
      { icon: "story", label: "Message", text: "Say it so it sticks." },
      { icon: "target", label: "Growth", text: "Measure what matters." },
    ],
  },
  edits: {
    kicker: "CORE STACK",
    sub: "Six disciplines behind every campaign I run. Open a card to see the work and the thinking.",
    languageLabel: "MARKETING LANGUAGE",
    languageSub: "Different goals, different approaches.",
    language: ["TRAFFIC", "LEADS", "ROAS", "RANKINGS", "ENGAGEMENT", "RETENTION"],
  },
  persona: {
    kicker: "COLLABORATION",
    title: "FOR YOUR BRAND",
    lead: "A GROWTH APPROACH BUILT FOR YOUR BUSINESS.",
    tags: "Performance Marketing / SEO / Social Media",
    quote: ["“I don’t just want to tell you", "I can grow your business.", "I want to show you how.”"],
    watch: "WATCH MY INTRO",
    why: "WHY WORK WITH ME?",
    whySub: "What you can expect when we build growth together.",
    whyItems: [
      { icon: "chart", label: "Measurable results", text: "Every rupiah tracked to an outcome." },
      { icon: "search", label: "Search visibility", text: "Be found by customers already looking." },
      { icon: "story", label: "Content that converts", text: "Stories built for today’s audience." },
      { icon: "funnel", label: "Clear reporting", text: "Dashboards you can actually read." },
    ],
    whyBody:
      "Whether you’re a startup or an established company, the approach is the same: understand the business, find the leverage, test fast, and report honestly. If we’re a fit, I’ll come in ready to give it everything I’ve got.",
    cta: "LET’S BUILD GROWTH YOU CAN MEASURE.",
  },
};
export const ABOUT = {
  hero: { kicker: "WORK", lines: ["WORK THAT"], grad: 0, prefix: "MOVES THE ", words: ["NEEDLE.", "NUMBERS.", "AUDIENCE.", "BUSINESS."], sub: "Six disciplines, one goal: measurable growth." },
  story: {
    kicker: "MY STORY",
    sub: "A journey shaped by curiosity, creativity and a love for storytelling.",
    steps: [
      { n: "01", img: "/samples/story-1-graphic.svg", title: "Graphic Design", text: "Visual foundation.", art: "drama" },
      { n: "02", img: "/samples/story-2-motion.svg", title: "Motion Design", text: "Bringing ideas to life.", art: "neon" },
      { n: "03", img: "/samples/story-3-digital.svg", title: "Digital Content", text: "Understanding audience.", art: "motion" },
      { n: "04", img: "/samples/story-4-marketing.svg", title: "Marketing Content", text: "Learning what makes content work.", art: "fun" },
      { n: "05", img: "/samples/story-5-video.svg", title: "Video Editing", text: "Finding my main medium.", art: "neon" },
      { n: "06", img: "/samples/story-6-story.svg", title: "Creative Storytelling", text: "Where everything comes together.", art: "travel" },
    ],
  },
  process: {
    kicker: "THE WAY I WORK",
    sub: "A simple process, from audit to measurable growth.",
    steps: [
      { n: "01", title: "AUDIT", text: "Understand the business, the data, and where the biggest opportunity is leaking.", art: "drama" },
      { n: "02", title: "PLAN", text: "Build the strategy, the priorities, and targets that are realistic.", art: "neon" },
      { n: "03", title: "EXECUTE", text: "Run the campaigns, content, and technical fixes with discipline.", art: "motion" },
      { n: "04", title: "OPTIMIZE", text: "Read the results, make the call, and repeat what works.", art: "temple" },
    ],
  },
  people: {
    kicker: "THE PEOPLE BEHIND THE WORK",
    sub: "No creative work happens in isolation. Here are some of the people who have been part of the journey.",
    items: [
      { role: "Creative Collaborator", bio: "A photographer who taught me to slow down and look twice. Our shoots shaped how I think about framing, light and the moment before the cut.", sub: "Photographer", quote: "Always pushes me to see things from a different angle.", art: "drama" },
      { role: "Former Teammate", bio: "We spent long nights in design and motion reviews. He showed me that consistency and small details are what make work feel premium.", sub: "Design & Motion", quote: "Taught me the value of details and consistency.", art: "motion" },
      { role: "Mentor", bio: "Someone in the creative industry who challenged my ideas and pushed me to think about the story first, and the software second.", sub: "Creative Industry", quote: "Helped me think more deeply about storytelling.", art: "neon" },
      { role: "Friend", bio: "The person who watches every rough cut, gives honest feedback, and shows up with coffee when the deadline is at 2 a.m.", sub: "Idea & Support", quote: "Always there for feedback, late-night edits and coffee.", art: "travel" },
      { role: "Client", bio: "A brand owner who trusted me with their story. Working together taught me how editing can turn a message into something people remember.", sub: "Brand Owner", quote: "Trusted me with the story behind the brand.", art: "temple" },
      { role: "Family", bio: "My constant support system. They believed in this path long before I could explain it, and still ask to watch the latest edit.", sub: "Support System", quote: "Believed in this path long before I did.", art: "fun" },
    ],
  },
  next: {
    kicker: "THE NEXT CHAPTER?",
    title: ["HOPEFULLY,", "WITH YOUR TEAM."],
    body: "I’m genuinely excited about joining a team that gives me room to own growth end to end. If given the opportunity, I’m coming ready to give it everything I’ve got.",
  },
};

// Halaman Work Experience (bisa diubah lewat Admin → Experience; ini hanya isi awal)
export const EXPERIENCE = {
  kicker: "WORK EXPERIENCE",
  title: ["5 YEARS OF", "GROWTH", "THAT SHOWS."],
  rotate: ["SHOWS.", "SCALES.", "CONVERTS.", "RANKS.", "LASTS."], // kata terakhir headline yang berganti-ganti
  intro:
    "Performance marketing, SEO, and social media across beauty, services, and telecom — from the first ad dollar to the dashboard that proves it.",
  // Urutan: dari pengalaman terlama (atas) ke terbaru (bawah)
  items: [
    {
      id: "clinic", company: "Beauty Clinic", org: "", role: "Performance Marketing Specialist",
      period: "3 years", years: 3, location: "Indonesia", current: false,
      summary: "Three years running paid acquisition for a beauty clinic, where every campaign had to turn into booked appointments.",
      highlights: [
        "Ran and optimized paid campaigns for treatments and promotions.",
        "Tested creatives, audiences, and offers to lower cost per lead.",
        "Tracked leads through to bookings and reported results to management.",
      ],
      tags: ["Meta Ads", "Lead Generation", "Creative Testing", "Reporting"], metrics: [], image: "/samples/xp-silhouette.svg",
    },
    {
      id: "xado", company: "PT Xado Indonesia", org: "", role: "Social Media Specialist",
      period: "1 year", years: 1, location: "Indonesia", current: false,
      summary: "Owned the social media presence end to end, from content planning to community and reporting.",
      highlights: [
        "Planned and scheduled content calendars across the brand’s social channels.",
        "Managed community interaction and kept brand voice consistent.",
        "Reported on reach, engagement, and growth to guide the next content cycle.",
      ],
      tags: ["Content Planning", "Community", "Social Analytics"], metrics: [], image: "/samples/xp-silhouette.svg",
    },
    {
      id: "falcom", company: "Falcom Technology", org: "PT Mitra Kabel Indonesia", role: "Digital Marketing Lead",
      period: "1 year · until Jan 2027", years: 1, location: "Surabaya, Indonesia", current: true,
      summary: "Leading digital marketing for a networking and FTTH technology brand: paid media, SEO/GEO, social media, and lead reporting in one system.",
      highlights: [
        "Plan and optimize paid campaigns with ROAS and lead quality as the main yardsticks.",
        "Build the SEO/GEO content roadmap and the website structure that carries organic growth.",
        "Design the social media strategy and a cross-division content workflow.",
        "Set up lead tracking and reporting so every channel can be measured.",
      ],
      tags: ["Performance Ads", "SEO / GEO", "Social Media", "Analytics"], metrics: [], image: "/samples/xp-silhouette.svg",
    },
  ],
};
