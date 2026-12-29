import type { Metadata } from "next";
import SocialWorksheets from "@/components/SocialWorksheets";

export const metadata: Metadata = {
  title: "사회 학습지 폴더 📂 - 수연쌤의 아카데미",
  description:
    "중3 사회 단원별 학습지 자료실. 중 3 사회 2단원 학습지(헌법과 국가 기관) HWPX 다운로드 및 웹 빈칸 개념 학습.",
};

export default function WorksheetsPage() {
  return (
    <div className="flex-1 bg-[#fffdf8]">
      <SocialWorksheets />
    </div>
  );
}
