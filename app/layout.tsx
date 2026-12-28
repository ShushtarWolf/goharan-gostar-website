import type { Metadata } from "next";
import { asset } from "@/lib/asset";
import { inter, kalameh } from "@/lib/fonts";
import "./globals.css";

const isGhPages = process.env.GITHUB_PAGES === "true";

export const metadata: Metadata = {
  metadataBase: new URL("https://goharangostar.com"),
  title: "گوهران گستر نادین | GXPORE",
  description:
    "اولین و تخصصی‌ترین تولیدکننده قطعات متخلخل پلیمری در ایران و خاورمیانه",
  robots: isGhPages
    ? {
        index: false,
        follow: false,
        nocache: true,
        googleBot: { index: false, follow: false, noimageindex: true },
      }
    : { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${kalameh.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href={asset("/frames/sUOZV/000.webp")}
          type="image/webp"
        />
        {/* Cinematic home: don't reopen at a restored mid-page / footer scroll. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => {
  const path = location.pathname.replace(/\\/$/, "");
  const isCinematicHome =
    /(?:^|\\/)(?:fa|en)$/.test(path) ||
    /(?:^|\\/)(?:fa|en)\\/preview\\/solutions$/.test(path);
  if (!isCinematicHome) return;
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (!location.hash) scrollTo(0, 0);
})();`,
          }}
        />
      </head>
      <body className="min-h-full bg-graphite font-sans text-mist">{children}</body>
    </html>
  );
}
