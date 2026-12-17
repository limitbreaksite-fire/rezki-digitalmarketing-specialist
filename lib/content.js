// Teks statis halaman publik (sesuai wireframe). Edit di sini, atau pindahkan ke CMS bila perlu.
export const HOME = {
  hero: {
    // 1 headline per slide hero (urutan = urutan slide). {word} = posisi kata yang berganti-ganti.
    headlines: [
      { lines: ["I EDIT", "{word},", "NOT JUST", "FOOTAGE."], words: ["STORIES", "MOMENTS", "EMOTIONS", "ENERGY", "MOODS"] },
      { lines: ["I CUT", "{word},", "NOT JUST", "ACTION."], words: ["SPEED", "IMPACT", "POWER", "ADRENALINE"] },
      { lines: ["I SHAPE", "{word},", "NOT JUST", "SCENES."], words: ["ATMOSPHERE", "MOOD", "LIGHT", "SILENCE"] },
      { lines: ["I TURN", "{word}", "INTO", "STORIES."], words: ["MOMENTS", "MEMORIES", "VIBES", "ROUTINES"] },
    ],
    sub: "Video Editor · Motion · Visual Storytelling",
    meta: "Based in Indonesia · Available for Remote Work",
  },
  intro: {
    kicker: "ABOUT THE EDITOR",
    title: ["I’M ", "REZZ."],
    roles: ["Video Editor", "Motion Designer", "Creative Content"],
    body:
      "I’m a multidisciplinary creative with a background in design, motion, digital content and marketing — now putting that experience into the thing I love most: editing.",
    quoteTitle: "A CREATIVE MINDSET WITH A PRACTICAL APPROACH.",
    quote:
      "I approach editing from both sides of the screen: how something should look, and why someone would want to keep watching.",
  },
  mindset: {
    kicker: "MY EDITING MINDSET",
    lines: ["I DON’T JUST CUT FOOTAGE.", "I THINK ABOUT WHY THE CUT WORKS."],
    items: [
      { icon: "pacing", label: "Pacing", text: "Keep the audience watching." },
      { icon: "sound", label: "Sound", text: "Make the story feel alive." },
      { icon: "colour", label: "Colour", text: "Create the right atmosphere." },
      { icon: "story", label: "Story", text: "Not just what, but why." },
      { icon: "emotion", label: "Emotion", text: "Leave something behind." },
    ],
  },
  edits: { kicker: "SELECTED EDITS", sub: "Six different moods. One editor.", language: ["ENERGY", "MOTION", "ATMOSPHERE", "EMOTION", "CONNECTION", "EXPERIENCE"] },
  persona: {
    title: "FOR PERSONA",
    lead: "A PROJECT MADE SPECIFICALLY FOR THIS OPPORTUNITY.",
    tags: "Hospitality / Lifestyle / Storytelling",
    quote: ["“I didn’t want to tell you", "I could do this.", "I wanted to show you.”"],
    why: "WHY PERSONA?",
    whySub: "The kind of creative work you make genuinely excites me.",
    whyItems: [
      { icon: "hospitality", label: "Hospitality", text: "People, place and experience." },
      { icon: "lifestyle", label: "Lifestyle", text: "Real moments, real stories." },
      { icon: "story", label: "Storytelling", text: "More than just pretty visuals." },
      { icon: "social", label: "Social content", text: "Made for today’s audience." },
    ],
    whyBody:
      "I’m genuinely excited about the possibility of joining Persona and contributing to the kind of creative work I want to make more of. If given the opportunity, I’m coming in ready to give it everything I’ve got.",
  },
};

export const ABOUT = {
  hero: { kicker: "ABOUT", lines: ["MORE THAN", "AN EDITOR."], outline: ["STILL AN EDITOR", "AT HEART."], sub: "A journey shaped by curiosity, creativity and a love for storytelling." },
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
    sub: "A simple process, from footage to final story.",
    steps: [
      { n: "01", title: "OBSERVE", text: "Understand the footage, the context and the story behind it.", art: "drama" },
      { n: "02", title: "BUILD", text: "Find the rhythm, structure and visual language.", art: "neon" },
      { n: "03", title: "REFINE", text: "Sound, colour, pacing, typography and the details that matter.", art: "motion" },
      { n: "04", title: "DELIVER", text: "Make something that works for the audience and the platform.", art: "temple" },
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
    title: ["HOPEFULLY,", "WITH PERSONA."],
    body: "I’m genuinely excited about the possibility of joining Persona and contributing to the kind of creative work I want to make more of. If given the opportunity, I’m coming ready to give it everything I’ve got.",
  },
};
