import { ui } from "@/content/ui";
import { href } from "@/lib/paths";
import { t, type Locale } from "@/lib/i18n";
import TransitionLink from "@/components/motion/TransitionLink";
import type { ReactNode, SVGProps } from "react";

/** Main Iran mobile, also used for WhatsApp. */
const IRAN_MOBILE = ui.contact.phoneIran;

function waMe(phone: string) {
  return `https://wa.me/${phone.replace(/\D/g, "").replace(/^00/, "")}`;
}

function iconProps(props: SVGProps<SVGSVGElement>) {
  return {
    viewBox: "0 0 24 24",
    width: 20,
    height: 20,
    "aria-hidden": true as const,
    focusable: false,
    ...props,
  };
}

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps(props)} fill="currentColor">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.11 20.45H3.56V9h3.55v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function PhoneIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps(props)} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.35 1.9.66 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.31 1.85.53 2.81.66A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps(props)} fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48a8.97 8.97 0 0 1-1.66-2.06c-.17-.3 0-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.11 3.22 5.11 4.51 1.9.82 2.41.83 3.28.7.5-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35ZM12.05 21.8h-.01a9.8 9.8 0 0 1-4.99-1.37l-.36-.21-3.7.97 1-3.61-.23-.37a9.8 9.8 0 0 1-1.5-5.23c0-5.42 4.42-9.83 9.86-9.83a9.8 9.8 0 0 1 6.96 2.88 9.77 9.77 0 0 1 2.88 6.95c0 5.42-4.42 9.82-9.85 9.82Zm8.41-18.22A11.8 11.8 0 0 0 12.04 0C5.45 0 .1 5.34.1 11.91c0 2.1.55 4.15 1.6 5.95L0 24l6.3-1.65a11.9 11.9 0 0 0 5.74 1.46h.01c6.59 0 11.94-5.35 11.94-11.92 0-3.18-1.24-6.17-3.5-8.41Z" />
    </svg>
  );
}

function SocialButton({
  href,
  label,
  external,
  children,
}: {
  href: string;
  label: string;
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cyan/35 text-cyan transition hover:border-cyan hover:bg-cyan hover:text-graphite"
    >
      {children}
    </a>
  );
}

export default function SiteFooter({ locale }: { locale: Locale }) {
  const home = href(locale);
  const links: { label: string; url: string; internal?: boolean }[] = [
    { label: t(ui.footerNav.news, locale), url: `${href(locale, "knowledge")}#news`, internal: true },
    { label: t(ui.footerNav.knowledge, locale), url: href(locale, "knowledge"), internal: true },
    { label: t(ui.footerNav.products, locale), url: href(locale, "products"), internal: true },
    { label: t(ui.footerNav.departments, locale), url: `${home}#solutions` },
    { label: t(ui.footerNav.careers, locale), url: href(locale, "career"), internal: true },
  ];
  const c = ui.contact;
  const fc = ui.footerContact;

  return (
    <footer className="border-t border-white/10 bg-graphite px-6 pb-[calc(6rem+env(safe-area-inset-bottom,0px))] pt-12 md:px-12 md:pb-[calc(7rem+env(safe-area-inset-bottom,0px))]">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <p className="font-display text-xl font-semibold text-mist">
            {t(ui.company, locale)}
          </p>
          <p className="mt-1 text-xs tracking-[0.3em] text-cyan">{ui.brand}</p>
          <nav
            aria-label="Footer"
            className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-mist/70"
          >
            {links.map((item) =>
              item.internal ? (
                <TransitionLink
                  key={item.url}
                  href={item.url}
                  className="transition hover:text-cyan"
                >
                  {item.label}
                </TransitionLink>
              ) : (
                <a key={item.url} href={item.url} className="transition hover:text-cyan">
                  {item.label}
                </a>
              ),
            )}
          </nav>
        </div>

        <div className="text-sm leading-8 text-mist/70">
          <p className="mb-2 text-[11px] font-medium tracking-[0.35em] text-cyan md:text-xs">
            {t(fc.heading, locale)}
          </p>
          <p>{t(fc.headOffice, locale)}</p>
          <p>{t(fc.factory, locale)}</p>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
            {fc.phonesIran.map((phone) => (
              <li key={phone}>
                <a href={`tel:${phone}`} dir="ltr" className="transition hover:text-cyan">
                  {phone}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4">{t(fc.turkey, locale)}</p>
          <p>
            <a href={`tel:${c.phoneTurkey}`} dir="ltr" className="transition hover:text-cyan">
              {c.phoneTurkey}
            </a>
          </p>
          <p className="mt-4">
            <a href={`mailto:${c.email}`} dir="ltr" className="transition hover:text-cyan">
              {c.email}
            </a>
          </p>
          <div className="mt-5 flex items-center gap-3">
            <SocialButton href={fc.linkedin.url} label={t(fc.social.linkedin, locale)} external>
              <LinkedInIcon />
            </SocialButton>
            <SocialButton href={`tel:${IRAN_MOBILE}`} label={t(fc.social.phone, locale)}>
              <PhoneIcon />
            </SocialButton>
            <SocialButton
              href={waMe(IRAN_MOBILE)}
              label={t(fc.social.whatsapp, locale)}
              external
            >
              <WhatsAppIcon />
            </SocialButton>
          </div>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl border-t border-white/10 pt-6 text-xs tracking-wide text-mist/45">
        {t(ui.footer, locale)}
      </p>
    </footer>
  );
}
