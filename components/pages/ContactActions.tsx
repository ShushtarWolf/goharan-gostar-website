import { ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import {
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/pages/SocialIcons";
import type { ReactNode } from "react";

const MOBILE = ui.footerContact.phonesIran[0];
const waMe = (phone: string) =>
  `https://wa.me/${phone.replace(/\D/g, "").replace(/^00/, "")}`;

const pill =
  "inline-flex min-h-11 items-center gap-2.5 rounded-full border border-cyan/35 px-5 py-2.5 text-sm font-medium text-cyan transition hover:border-cyan hover:bg-cyan hover:text-graphite md:text-base";

function Action({
  href,
  external,
  children,
  icon,
}: {
  href: string;
  external?: boolean;
  children: ReactNode;
  icon: ReactNode;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={pill}
    >
      {icon}
      <span>{children}</span>
    </a>
  );
}

/** Call / WhatsApp / LinkedIn / email pills. Same targets as the footer buttons. */
export default function ContactActions({
  locale,
  withEmail,
}: {
  locale: Locale;
  withEmail?: boolean;
}) {
  const fc = ui.footerContact;
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Action href={`tel:${MOBILE}`} icon={<PhoneIcon />}>
        {t(fc.social.phone, locale)}
      </Action>
      <Action href={waMe(MOBILE)} external icon={<WhatsAppIcon />}>
        {t(fc.social.whatsapp, locale)}
      </Action>
      <Action href={fc.linkedin.url} external icon={<LinkedInIcon />}>
        {t(fc.social.linkedin, locale)}
      </Action>
      {withEmail ? (
        <Action href={`mailto:${ui.contact.email}`} icon={<MailIcon />}>
          <span dir="ltr">{ui.contact.email}</span>
        </Action>
      ) : null}
    </div>
  );
}
