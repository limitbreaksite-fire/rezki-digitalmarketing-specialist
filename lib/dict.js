// Teks antarmuka (tombol, label, aria) dua bahasa. Isi halaman ada di lib/content*.js, lib/aboutMe*.js, lib/skillsCopy.js.
export const UI = {
  en: {
    skip: "Skip to content",
    nav: { home: "HOME", aboutMe: "ABOUT ME", experience: "EXPERIENCE", work: "WORK", thought: "MY THOUGHT" },
    talk: "LET’S TALK", email: "Email", menu: "Menu", openMenu: "Open menu", closeMenu: "Close menu", mobileMenu: "Mobile menu", mainNav: "Main", home: "Rezz.studio — home",
    lang: "Language", moreAbout: "MORE ABOUT ME", viewAll: "VIEW ALL WORK", viewExp: "VIEW MY EXPERIENCE", swap: "Click to change",
    footer: { based: "Based in", open: "Open to Opportunities", rights: "All rights reserved.", about: "About Me", work: "Work", exp: "Experience", thought: "My Thought", nav: "Footer" },
    wa: { label: "Chat via WhatsApp", msg: "Hi Rezki, I saw your portfolio on rezz.studio and would like to chat.", aria: "Chat on WhatsApp" },
    cta: { recruiter: "I’M A RECRUITER →", email: "EMAIL ME", recruiterMsg: "Hi Rezki, I’m a recruiter and I’m interested in your performance marketing & SEO experience. Can we talk?", hiring: ["Hiring for ", "performance", " or ", "SEO", "?"] },
    hero: { explore: "EXPLORE WORK", carousel: "Work categories", pick: "Choose a category" },
    xp: { years: "Years of experience", roles: "Roles & companies", disciplines: "Core disciplines", timeline: "Career timeline", folioSub: "Campaign results, dashboards, and creative work.", view: "View details", hide: "Hide details", yr: "YR", yrs: "YRS", prev: "Previous slide", next: "Next slide", choose: "Choose slide", enlarged: "Enlarged slide", close: "Close", slides: "Portfolio slides" },
    sk: { back: "Back to Core Stack", showcase: "VISUAL SHOWCASE", items: "items", mindset: "MINDSET & PERSPECTIVE", trap: "The Common Trap", right: "The Right Mindset", framework: "Execution Framework", tools: "Tools & Stack Used", prev: "← Previous", next: "Next", more: "Other disciplines", usingNow: "NOW USING", viewCase: "View Case", prevA: "Previous", nextA: "Next", closeA: "Close" },
    nf: { title: "404 — Page not found", text: "This cut isn’t on the timeline.", back: "BACK TO HOME" },
    thought: { sub: "Notes on SEO, paid ads, content, and reading the data.", all: "All" },
  },
  id: {
    skip: "Lewati ke konten",
    nav: { home: "BERANDA", aboutMe: "TENTANG SAYA", experience: "PENGALAMAN", work: "KARYA", thought: "PEMIKIRAN" },
    talk: "MARI NGOBROL", email: "Email", menu: "Menu", openMenu: "Buka menu", closeMenu: "Tutup menu", mobileMenu: "Menu mobile", mainNav: "Utama", home: "Rezz.studio — beranda",
    lang: "Bahasa", moreAbout: "LEBIH LANJUT TENTANG SAYA", viewAll: "LIHAT SEMUA KARYA", viewExp: "LIHAT PENGALAMAN SAYA", swap: "Klik untuk ganti",
    footer: { based: "Berbasis di", open: "Terbuka untuk Peluang", rights: "Hak cipta dilindungi.", about: "Tentang Saya", work: "Karya", exp: "Pengalaman", thought: "Pemikiran", nav: "Footer" },
    wa: { label: "Chat via WhatsApp", msg: "Halo Rezki, saya lihat portofolio kamu di rezz.studio dan ingin ngobrol.", aria: "Chat WhatsApp" },
    cta: { recruiter: "SAYA RECRUITER →", email: "KIRIM EMAIL", recruiterMsg: "Halo Rezki, saya recruiter dan tertarik dengan pengalaman kamu di performance marketing & SEO. Boleh ngobrol?", hiring: ["Mencari talenta ", "performance", " atau ", "SEO", "?"] },
    hero: { explore: "LIHAT KARYA", carousel: "Kategori karya", pick: "Pilih kategori" },
    xp: { years: "Tahun pengalaman", roles: "Posisi & perusahaan", disciplines: "Disiplin utama", timeline: "Perjalanan karier", folioSub: "Hasil kampanye, dashboard, dan karya kreatif.", view: "Lihat detail", hide: "Sembunyikan detail", yr: "THN", yrs: "THN", prev: "Slide sebelumnya", next: "Slide berikutnya", choose: "Pilih slide", enlarged: "Slide diperbesar", close: "Tutup", slides: "Slide portofolio" },
    sk: { back: "Kembali ke Core Stack", showcase: "GALERI VISUAL", items: "item", mindset: "MINDSET & SUDUT PANDANG", trap: "Jebakan Umum", right: "Mindset yang Tepat", framework: "Kerangka Eksekusi", tools: "Tools & Stack yang Dipakai", prev: "← Sebelumnya", next: "Berikutnya", more: "Disiplin lainnya", usingNow: "SEDANG PAKAI", viewCase: "Lihat Studi Kasus", prevA: "Sebelumnya", nextA: "Berikutnya", closeA: "Tutup" },
    nf: { title: "404 — Halaman tidak ditemukan", text: "Potongan ini tidak ada di timeline.", back: "KEMBALI KE BERANDA" },
    thought: { sub: "Catatan tentang SEO, iklan berbayar, konten, dan membaca data.", all: "Semua" },
  },
};
export const ui = (loc) => UI[loc] || UI.en;
