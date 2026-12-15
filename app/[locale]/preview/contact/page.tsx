import type { Metadata } from "next";
import ContactView from "@/components/pages/ContactView";
import { isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

/** Review copy of the redesigned Contact page. Not linked, not indexed. The live page is untouched. */
export const metadata: Metadata = {
  title: "Preview: Contact | GXPORE",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default async function ContactPreview({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return <ContactView locale={raw as Locale} />;
}
