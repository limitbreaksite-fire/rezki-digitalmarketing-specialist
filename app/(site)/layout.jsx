import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SiteEffects from "@/components/site/SiteEffects";
import Track from "@/components/site/Track";
import LeadWidget from "@/components/site/LeadWidget";
import { I18nProvider } from "@/components/site/I18n";
import { getSettings } from "@/lib/db";
import { getLocale } from "@/lib/i18n";
import { ui } from "@/lib/dict";

export default async function SiteLayout({ children }) {
  const [settings, locale] = await Promise.all([getSettings(), getLocale()]);
  const T = ui(locale);
  return (
    <I18nProvider locale={locale} t={T}>
      <a href="#main" className="skip-link">{T.skip}</a>
      <Header email={settings.email} social={settings.social} />
      <main id="main">{children}</main>
      <Footer settings={settings} locale={locale} />
      <SiteEffects />
      <Track />
      <LeadWidget whatsapp={settings.whatsapp || "6288271839200"} />
    </I18nProvider>
  );
}
