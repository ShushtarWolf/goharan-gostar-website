"use client";

import PageShell from "@/components/layout/PageShell";
import InnerPageHero from "@/components/layout/InnerPageHero";
import PageContent from "@/components/layout/PageContent";
import { typo } from "@/components/layout/typography";
import { ui } from "@/content/ui";
import { t, type Locale, type Localized } from "@/lib/i18n";

const APPS: { title: Localized<string>; body: Localized<string> }[] = [
  {
    title: { fa: "فیلتراسیون", en: "Filtration" },
    body: {
      fa: "جداسازی ناخالصی از جریان سیال با حفرات ۱ تا ۲۰۰ میکرون و توزیع یکنواخت.",
      en: "Separating impurities from fluid flows with uniform 1–200 µm pores.",
    },
  },
  {
    title: { fa: "تخلیه گاز", en: "Gas Discharge" },
    body: {
      fa: "تخلیه گاز تجمع‌یافته در مخازن و جلوگیری از ورود جرقه و ناخالصی.",
      en: "Vent accumulated tank gases while blocking sparks and contaminants.",
    },
  },
  {
    title: { fa: "قطع‌کن", en: "Stop The Flow" },
    body: {
      fa: "عبور هوا و انسداد با تماس مایع — مانند فیلتر کیسه ساکشن.",
      en: "Air passes; liquid contact blocks flow — e.g. suction-bag filters.",
    },
  },
  {
    title: { fa: "رهاسازی", en: "Release The Flow" },
    body: {
      fa: "نگهداری و رهاسازی کنترل‌شده مایع از حفرات (مانند نوک ماژیک).",
      en: "Hold and release liquid at a controlled rate (e.g. marker tips).",
    },
  },
  {
    title: { fa: "انتشار", en: "Dispersion" },
    body: {
      fa: "جذب مایع و انتشار با نرخ ثابت در هوا — خوشبوکننده و حشره‌کش.",
      en: "Wick liquid and release at a steady rate into air — fresheners, insecticides.",
    },
  },
  {
    title: { fa: "حباب‌ساز", en: "Bubble Blower" },
    body: {
      fa: "تزریق کنترل‌شده گاز به مایع به‌صورت حباب‌های ریز.",
      en: "Controlled gas injection into liquids as fine bubbles.",
    },
  },
];

export default function ApplicationsView({ locale }: { locale: Locale }) {
  return (
    <PageShell>
      <InnerPageHero
        eyebrow={ui.brand}
        title={t(ui.nav.applications, locale)}
      />
      <PageContent>
        <div className="space-y-14">
          {APPS.map((a) => (
            <section key={t(a.title, locale)} data-reveal className="text-center">
              <h2 data-typo className={typo.sectionTitle}>
                {t(a.title, locale)}
              </h2>
              <p data-typo className={`mt-4 max-w-2xl mx-auto ${typo.bodyOnDark}`}>
                {t(a.body, locale)}
              </p>
            </section>
          ))}
        </div>
      </PageContent>
    </PageShell>
  );
}