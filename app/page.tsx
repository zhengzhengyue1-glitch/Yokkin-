import type { Metadata } from "next";
import { Portfolio } from "./Portfolio";

export const metadata: Metadata = {
  title: "Yokkin — 视觉设计 / 交互设计 / 音乐",
  description:
    "郑征岳 Yokkin 的个人作品集：舞台创意、交互媒体、演出制作与音乐现场。",
};

export default function Home() {
  return <Portfolio />;
}
