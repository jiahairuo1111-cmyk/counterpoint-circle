import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"合序 He Xu｜可解释的八字交友平台",description:"从可核验的八字排盘出发，用五行互补与真实偏好发现可能合拍的人。",icons:{icon:"/favicon.svg"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="zh-CN"><body>{children}</body></html>}
