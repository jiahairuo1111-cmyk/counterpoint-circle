import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://he-xu-bazi-match.juliegold.chatgpt.site"),
  title: "Counterpoint | Five Elements Compatibility",
  description: "Know your nature. Meet your complement. A relationship platform for discovering people whose nature may complement yours.",
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/zh" } },
  openGraph: {
    title: "Counterpoint | Know your nature. Meet your complement.",
    description: "Discover people whose nature may complement yours, through a calm and explainable Five Elements lens.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "Counterpoint — Five Elements Compatibility" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Counterpoint | Know your nature. Meet your complement.",
    description: "Discover people whose nature may complement yours, through a calm and explainable Five Elements lens.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
