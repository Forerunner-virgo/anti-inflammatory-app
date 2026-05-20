import type { Metadata, Viewport } from "next";
import { Ma_Shan_Zheng, Noto_Serif_SC } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const maShanZheng = Ma_Shan_Zheng({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-ma-shan-zheng",
  display: "swap",
});

const notoSerifSC = Noto_Serif_SC({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-noto-serif-sc",
  display: "swap",
});

export const metadata: Metadata = {
  title: "养膳 · AI 抗炎饮食",
  description: "东方养生美学 · 智能抗炎菜谱",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#f7f3ed",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${maShanZheng.variable} ${notoSerifSC.variable} h-full`}
    >
      <body className="min-h-dvh font-song antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
