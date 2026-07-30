import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Yokkin — 视觉设计 / 交互设计 / 音乐",
    template: "%s — Yokkin",
  },
  description:
    "郑征岳 Yokkin 的个人作品集：舞台创意、交互媒体、演出制作与音乐现场。",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
