import BidiText from "@/components/departments/BidiText";
import type { Locale } from "@/lib/i18n";

type Tag = "p" | "h1" | "h2" | "h3" | "span";

type Props = {
  text: string;
  locale: Locale;
  as?: Tag;
  className?: string;
};

/**
 * Persian lines that contain Latin (PVA, PES, GXPORE) keep `<bdi>` and use
 * the section reveal, because the typography fill rewrites text and would
 * drop the isolates. Pure Persian and English use the shared line fill.
 */
export default function Copy({ text, locale, as: Tag = "p", className }: Props) {
  const needsBidi = locale === "fa" && /[A-Za-z]/.test(text);
  if (needsBidi) {
    return (
      <Tag data-reveal className={className}>
        <BidiText text={text} />
      </Tag>
    );
  }
  return (
    <Tag data-typo className={className}>
      {text}
    </Tag>
  );
}
