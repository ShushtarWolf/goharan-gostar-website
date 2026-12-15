"use client";

import PageShell from "@/components/layout/PageShell";
import InnerPageHero from "@/components/layout/InnerPageHero";
import PageContent from "@/components/layout/PageContent";
import { typo } from "@/components/layout/typography";
import { ui } from "@/content/ui";
import { APPS } from "@/content/applications";
import { t, type Locale } from "@/lib/i18n";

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