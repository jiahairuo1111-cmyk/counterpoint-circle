import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://he-xu-bazi-match.juliegold.chatgpt.site"),
  title: "He Xu | Five Elements Compatibility",
  description: "Know your nature. Meet your complement. An ancient Eastern relationship compatibility platform with a verifiable, explainable foundation.",
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/zh" } },
  openGraph: {
    title: "He Xu | Know your nature. Meet your complement.",
    description: "Ancient Eastern relationship compatibility, made calm, transparent, and explainable.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "He Xu — Explainable Bazi Social Matching" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "He Xu | Know your nature. Meet your complement.",
    description: "Ancient Eastern relationship compatibility, made calm, transparent, and explainable.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}