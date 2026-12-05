import TransitionLink from "@/components/motion/TransitionLink";
import { departmentUi } from "@/content/departments";
import { asset } from "@/lib/asset";
import { t, type Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";

const className =
  "inline-flex items-center justify-center rounded-full border border-cyan/50 px-6 py-3 text-sm text-cyan transition hover:bg-cyan hover:text-graphite";

export default function DatasheetLink({
  locale,
  url,
}: {
  locale: Locale;
  url?: string;
}) {
  const label = t(departmentUi.download, locale);
  if (!url) {
    return (
      <TransitionLink
        href={href(locale, "contact")}
        locale={locale}
        path="contact"
        className={className}
      >
        {label}
      </TransitionLink>
    );
  }

  const external = /^https?:\/\//.test(url);
  const to = external ? url : asset(url.startsWith("/") ? url : `/${url}`);
  return (
    <a
      href={to}
      className={className}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : { download: "" })}
    >
      {label}
    </a>
  );
}
