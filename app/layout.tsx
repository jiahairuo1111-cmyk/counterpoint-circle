import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://he-xu-bazi-match.juliegold.chatgpt.site"),
  title: "He Xu｜Five Elements Compatibility",
  description: "Don’t find someone like you. Find someone who balances you—through a verifiable, explainable Eastern relationship map.",
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/zh" } },
  openGraph: {
    title: "He Xu｜Five Elements Compatibility",
    description: "Don’t find someone like you. Find someone who balances you.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "He Xu — Explainable Bazi Social Matching" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "He Xu｜Five Elements Compatibility",
    description: "Don’t find someone like you. Find someone who balances you.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
