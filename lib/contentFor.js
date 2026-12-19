// Pilih isi halaman sesuai bahasa. Struktur EN dan ID sama persis.
import * as EN from "./content.js";
import * as ID from "./content.id.js";
import { ABOUT_ME as ME_EN } from "./aboutMe.js";
import { ABOUT_ME as ME_ID } from "./aboutMe.id.js";

export function getContent(locale) {
  const L = locale === "id" ? ID : EN;
  return { HOME: L.HOME, ABOUT: { ...EN.ABOUT, ...L.ABOUT }, EXPERIENCE: L.EXPERIENCE, ABOUT_ME: locale === "id" ? ME_ID : ME_EN };
}
