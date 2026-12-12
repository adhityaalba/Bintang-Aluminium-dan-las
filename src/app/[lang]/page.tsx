import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { business } from "@/content/business";
import { buildWhatsappUrl } from "@/lib/whatsapp";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyWa } from "@/components/layout/StickyWa";
import { Hero } from "@/components/sections/Hero";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { Services } from "@/components/sections/Services";
import { FinishPicker } from "@/components/sections/FinishPicker";
import { Process } from "@/components/sections/Process";
import { Work } from "@/components/sections/Work";
import { Reviews } from "@/components/sections/Reviews";
import { Faq } from "@/components/sections/Faq";
import { Location } from "@/components/sections/Location";
import { Estimate } from "@/components/sections/Estimate";
import { LocalBusinessJsonLd } from "@/components/seo/LocalBusinessJsonLd";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);
  const newTab = t.a11y.newTab;

  return (
    <>
      <a href="#main" className="skip-link">{t.a11y.skip}</a>
      <Header lang={lang} t={{ nav: t.nav, a11y: t.a11y }} waHref={buildWhatsappUrl(business.whatsapp, t.wa.general)} />
      <main id="main">
        <Hero t={t.hero} waMessage={t.wa.general} />
        <ProofStrip t={t.proof} />
        <Services t={t.services} waTemplate={t.wa.service} />
        <FinishPicker t={t.finish} waTemplate={t.wa.finish} />
        <Process t={t.process} />
        <Work t={t.work} newTab={newTab} />
        <Reviews t={t.reviews} newTab={newTab} />
        <Faq t={t.faq} />
        <Location t={t.location} newTab={newTab} />
        <Estimate t={t.estimate} wa={t.wa} newTab={newTab} />
      </main>
      <Footer t={t.footer} newTab={newTab} />
      <StickyWa label={t.wa.sticky} message={t.wa.general} />
      <LocalBusinessJsonLd description={t.meta.description} />
    </>
  );
}
