"use client";
import { motion } from "motion/react";
import { useT } from "./I18n";

// Tombol ajakan: chat WhatsApp langsung (pesan untuk recruiter) atau kirim email.
export default function XpCta({ email, whatsapp }) {
  const T = useT().cta;
  const num = String(whatsapp || "6288271839200").replace(/\D/g, "");
  return (
    <div className="xp-cta-btns">
      <motion.a className="btn btn-accent" href={`https://wa.me/${num}?text=${encodeURIComponent(T.recruiterMsg)}`} target="_blank" rel="noopener noreferrer"
        whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }}>
        {T.recruiter}
      </motion.a>
      <motion.a className="btn btn-outline" href={`mailto:${email}`} whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }}>{T.email}</motion.a>
    </div>
  );
}
