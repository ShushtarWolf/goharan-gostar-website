import PageShell from "@/components/layout/PageShell";
import { localeDir, type Locale } from "@/lib/i18n";
import type { ReactNode } from "react";

export default function DepartmentFrame({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <div dir={localeDir(locale)} lang={locale}>
      <PageShell>
        <main>{children}</main>
      </PageShell>
    </div>
  );
}
