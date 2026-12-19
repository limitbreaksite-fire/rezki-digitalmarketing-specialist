"use client";
// Konteks bahasa untuk komponen client. Diisi dari layout (server) → berubah otomatis setelah router.refresh().
import { createContext, useContext } from "react";

const Ctx = createContext({ locale: "en", t: {} });
export function I18nProvider({ locale, t, children }) { return <Ctx.Provider value={{ locale, t }}>{children}</Ctx.Provider>; }
export const useI18n = () => useContext(Ctx);
export const useT = () => useContext(Ctx).t;
