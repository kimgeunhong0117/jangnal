import type { Metadata } from "next";
import { CalorieDictionaryClient } from "./CalorieDictionaryClient";

export const metadata: Metadata = {
  title: "칼로리 사전",
  description: "재료별 샘플 칼로리 사전"
};

export default function CalorieDictionaryPage() {
  return <CalorieDictionaryClient />;
}
