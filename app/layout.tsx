import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://he-xu-bazi-match.juliegold.chatgpt.site"),
  title: "合序 He Xu｜可解释的八字交友平台",
  description: "从可核验的八字排盘出发，用五行互补与真实偏好发现可能合拍的人。",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "合序 He Xu｜可解释的八字交友平台",
    description: "不是用八字定义你，而是多一种理解彼此的方式。",
    type: "website",
    locale: "zh_CN",
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "合序——可解释的八字交友平台" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "合序 He Xu｜可解释的八字交友平台",
    description: "不是用八字定义你，而是多一种理解彼此的方式。",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
