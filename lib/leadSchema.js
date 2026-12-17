// Skema form lead untuk 3 target audiens. Dipakai bersama oleh:
//  - widget front end (render form)   - API publik (validasi)   - admin (label & detail)
// type: text | email | tel | url | textarea | select | multi   |   step: 1 = kontak, 2 = kebutuhan

const budgetMonthly = ["< Rp 5 juta", "Rp 5–15 juta", "Rp 15–50 juta", "Rp 50–150 juta", "> Rp 150 juta", "Belum ditentukan"];

export const AUDIENCES = {
  recruiter: {
    label: "Recruiter",
    tagline: "Sedang mencari talenta digital marketing",
    desc: "Lowongan, kontrak, atau proyek freelance",
    color: "#7c8cff",
    fields: [
      { key: "name", label: "Nama lengkap", type: "text", required: true, step: 1, placeholder: "Nama kamu", max: 80 },
      { key: "email", label: "Email", type: "email", required: true, step: 1, placeholder: "nama@perusahaan.com" },
      { key: "whatsapp", label: "WhatsApp", type: "tel", step: 1, placeholder: "08xx xxxx xxxx" },
      { key: "company", label: "Perusahaan / agensi", type: "text", required: true, step: 1, placeholder: "Nama perusahaan", max: 100 },
      { key: "jobTitle", label: "Posisi yang dibuka", type: "text", required: true, step: 2, placeholder: "mis. Digital Marketing Lead", max: 100 },
      { key: "employmentType", label: "Jenis kerja sama", type: "select", step: 2, options: ["Full-time", "Kontrak", "Freelance / proyek", "Part-time"] },
      { key: "workMode", label: "Sistem kerja", type: "select", step: 2, options: ["Remote", "Hybrid", "On-site"] },
      { key: "location", label: "Lokasi kerja", type: "text", step: 2, placeholder: "Kota / negara", max: 80 },
      { key: "salaryRange", label: "Kisaran gaji / budget per bulan", type: "select", step: 2, options: ["< Rp 5 juta", "Rp 5–10 juta", "Rp 10–20 juta", "Rp 20–35 juta", "> Rp 35 juta", "Dibahas nanti"] },
      { key: "startDate", label: "Target mulai", type: "select", step: 2, options: ["Segera", "< 1 bulan", "1–3 bulan", "Fleksibel"] },
      { key: "jdLink", label: "Link job description", type: "url", step: 2, placeholder: "https://…" },
      { key: "message", label: "Pesan singkat", type: "textarea", step: 2, placeholder: "Ceritakan sedikit tentang role-nya…", max: 800 },
    ],
  },
  corporate: {
    label: "Corporate",
    tagline: "Butuh strategi & eksekusi digital marketing",
    desc: "Brand, perusahaan, atau tim marketing internal",
    color: "#c04bff",
    fields: [
      { key: "name", label: "Nama lengkap", type: "text", required: true, step: 1, placeholder: "Nama kamu", max: 80 },
      { key: "email", label: "Email kantor", type: "email", required: true, step: 1, placeholder: "nama@perusahaan.com" },
      { key: "whatsapp", label: "WhatsApp", type: "tel", required: true, step: 1, placeholder: "08xx xxxx xxxx" },
      { key: "company", label: "Nama perusahaan", type: "text", required: true, step: 1, placeholder: "PT / brand", max: 100 },
      { key: "position", label: "Jabatan", type: "text", step: 1, placeholder: "mis. Marketing Manager", max: 80 },
      { key: "industry", label: "Industri", type: "text", step: 2, placeholder: "mis. Telekomunikasi, F&B, Properti", max: 80 },
      { key: "companySize", label: "Ukuran perusahaan", type: "select", step: 2, options: ["1–50 orang", "51–200 orang", "201–1.000 orang", "> 1.000 orang"] },
      { key: "needs", label: "Yang dibutuhkan", type: "multi", required: true, step: 2, options: ["Strategi digital marketing", "Performance Ads (Meta/Google/TikTok)", "SEO & GEO", "Social media & konten", "Analytics & dashboard", "CRM & marketing automation", "Pelatihan tim"] },
      { key: "channels", label: "Channel yang sudah berjalan", type: "multi", step: 2, options: ["Website", "SEO", "Meta Ads", "Google Ads", "TikTok", "Marketplace", "Email / WhatsApp blast", "Belum ada"] },
      { key: "budget", label: "Budget marketing per bulan", type: "select", step: 2, options: budgetMonthly },
      { key: "timeline", label: "Target mulai", type: "select", step: 2, options: ["Segera", "< 1 bulan", "Kuartal ini", "Masih riset"] },
      { key: "decision", label: "Peran dalam keputusan", type: "select", step: 2, options: ["Pengambil keputusan", "Bersama tim", "Masih riset awal"] },
      { key: "goal", label: "Target utama", type: "textarea", required: true, step: 2, placeholder: "mis. naikkan lead B2B 2× dalam 6 bulan", max: 800 },
    ],
  },
  umkm: {
    label: "UMKM",
    tagline: "Mau usaha lebih ramai & terukur",
    desc: "Pemilik usaha kecil & menengah",
    color: "#34d399",
    fields: [
      { key: "name", label: "Nama kamu", type: "text", required: true, step: 1, placeholder: "Nama panggilan juga boleh", max: 80 },
      { key: "whatsapp", label: "WhatsApp", type: "tel", required: true, step: 1, placeholder: "08xx xxxx xxxx" },
      { key: "email", label: "Email (opsional)", type: "email", step: 1, placeholder: "nama@email.com" },
      { key: "businessName", label: "Nama usaha", type: "text", required: true, step: 1, placeholder: "Nama brand / toko", max: 100 },
      { key: "businessType", label: "Jenis usaha", type: "select", required: true, step: 2, options: ["Makanan & minuman", "Fashion", "Kecantikan & kesehatan", "Jasa", "Kerajinan & produk rumahan", "Pendidikan", "Lainnya"] },
      { key: "city", label: "Kota", type: "text", step: 2, placeholder: "mis. Surabaya", max: 60 },
      { key: "products", label: "Produk / jasa utama", type: "textarea", step: 2, placeholder: "Jual apa? Harga kisaran berapa?", max: 500 },
      { key: "presence", label: "Sudah aktif di", type: "multi", step: 2, options: ["Instagram", "TikTok", "WhatsApp Business", "Marketplace", "Website", "Belum ada"] },
      { key: "adBudget", label: "Budget iklan per bulan", type: "select", step: 2, options: ["< Rp 1 juta", "Rp 1–3 juta", "Rp 3–10 juta", "> Rp 10 juta", "Belum tahu"] },
      { key: "goal", label: "Tujuan utama", type: "select", required: true, step: 2, options: ["Menaikkan penjualan", "Lebih banyak pesanan via WhatsApp", "Menambah followers & dikenal", "Merapikan konten & branding", "Konsultasi dulu"] },
      { key: "problem", label: "Kendala terbesar saat ini", type: "textarea", step: 2, placeholder: "mis. iklan jalan tapi tidak ada yang beli", max: 600 },
      { key: "contactTime", label: "Waktu enak dihubungi", type: "select", step: 2, options: ["Pagi", "Siang", "Sore", "Malam", "Kapan saja"] },
    ],
  },
};

export const AUDIENCE_KEYS = Object.keys(AUDIENCES);
export const STATUSES = [
  { key: "new", label: "Baru" }, { key: "contacted", label: "Dihubungi" }, { key: "meeting", label: "Meeting" },
  { key: "won", label: "Deal" }, { key: "lost", label: "Batal" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clip = (v, n) => String(v ?? "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, n);

export function normalizePhone(v) {
  let d = String(v || "").replace(/[^\d+]/g, "");
  if (d.startsWith("+")) d = d.slice(1);
  if (d.startsWith("0")) d = "62" + d.slice(1);
  return d;
}

// Validasi + pembersihan. Mengembalikan { ok, errors: {key: pesan}, clean: {key: nilai} }.
export function validateLead(audience, data = {}) {
  const def = AUDIENCES[audience];
  if (!def) return { ok: false, errors: { audience: "Pilih salah satu kategori." }, clean: {} };
  const errors = {}, clean = {};
  for (const f of def.fields) {
    const raw = data[f.key];
    let v;
    if (f.type === "multi") {
      v = (Array.isArray(raw) ? raw : []).map((x) => String(x)).filter((x) => f.options.includes(x));
      if (f.required && !v.length) errors[f.key] = "Pilih minimal satu.";
    } else {
      v = clip(raw, f.max || 200);
      if (!v) { if (f.required) errors[f.key] = "Wajib diisi."; }
      else if (f.type === "email" && !EMAIL_RE.test(v)) errors[f.key] = "Format email belum benar.";
      else if (f.type === "tel") { const p = normalizePhone(v); if (p.length < 9 || p.length > 15) errors[f.key] = "Nomor WhatsApp belum benar."; else v = p; }
      else if (f.type === "url" && !/^https?:\/\/\S+\.\S+/i.test(v)) errors[f.key] = "Awali dengan https://";
      else if (f.type === "select" && !f.options.includes(v)) errors[f.key] = "Pilihan tidak valid.";
    }
    clean[f.key] = v;
  }
  return { ok: !Object.keys(errors).length, errors, clean };
}

// Persentase kolom yang terisi (dipakai untuk "Kelengkapan detail" di dashboard)
export function completeness(audience, clean = {}) {
  const def = AUDIENCES[audience]; if (!def) return 0;
  const filled = def.fields.filter((f) => (f.type === "multi" ? (clean[f.key] || []).length : String(clean[f.key] || "").length)).length;
  return Math.round((filled / def.fields.length) * 100);
}

export const fieldLabel = (audience, key) => AUDIENCES[audience]?.fields.find((f) => f.key === key)?.label || key;

// ---- Pesan WhatsApp otomatis (disesuaikan per audiens, terisi dari data form) ----
export const WA_NUMBER = "6288271839200";
const L = (v) => (Array.isArray(v) ? v.join(", ") : String(v || "").trim());
export function buildWaMessage(audience, d = {}) {
  const rows = (pairs) => pairs.filter(([, v]) => L(v)).map(([k, v]) => `• ${k}: ${L(v)}`).join("\n");
  if (audience === "recruiter") {
    return `Halo Rezki, saya ${L(d.name)} dari ${L(d.company)}. 👋\n\nSaya menemukan portofolio kamu di rezz.studio dan tertarik membahas peluang kerja sama untuk posisi *${L(d.jobTitle)}*.\n\n` +
      rows([["Jenis kerja sama", d.employmentType], ["Sistem kerja", d.workMode], ["Lokasi", d.location], ["Kisaran gaji", d.salaryRange], ["Target mulai", d.startDate], ["Job description", d.jdLink]]) +
      (L(d.message) ? `\n\nCatatan: ${L(d.message)}` : "") + `\n\nKapan kira-kira kamu ada waktu untuk ngobrol singkat? Terima kasih 🙏`;
  }
  if (audience === "corporate") {
    return `Halo Rezki, saya ${L(d.name)}${L(d.position) ? ` (${L(d.position)})` : ""} dari *${L(d.company)}*. 👋\n\nKami ingin berdiskusi soal kebutuhan digital marketing:\n` +
      rows([["Industri", d.industry], ["Ukuran perusahaan", d.companySize], ["Yang dibutuhkan", d.needs], ["Channel berjalan", d.channels], ["Budget per bulan", d.budget], ["Target mulai", d.timeline], ["Peran saya", d.decision]]) +
      `\n\n🎯 Target utama: ${L(d.goal)}\n\nBisa kita jadwalkan meeting singkat untuk membahasnya? Terima kasih 🙏`;
  }
  return `Halo Kak Rezki, saya ${L(d.name)}, pemilik *${L(d.businessName)}*${L(d.city) ? ` di ${L(d.city)}` : ""}. 👋\n\nSaya mau minta bantuan supaya usaha saya makin ramai:\n` +
    rows([["Jenis usaha", d.businessType], ["Produk/jasa", d.products], ["Sudah aktif di", d.presence], ["Budget iklan per bulan", d.adBudget]]) +
    `\n\n🎯 Tujuan: ${L(d.goal)}${L(d.problem) ? `\n😓 Kendala: ${L(d.problem)}` : ""}\n\n${L(d.contactTime) ? `Waktu enak dihubungi: ${L(d.contactTime)}. ` : ""}Boleh dibantu ya, Kak? Terima kasih 🙏`;
}
