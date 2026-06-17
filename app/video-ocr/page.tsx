import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { VideoUploadAnalyzerClient } from "@/components/VideoUploadAnalyzerClient";

export const metadata: Metadata = {
  title: "영상 OCR 분석",
  description: "사용자가 직접 올린 영상 파일에서 재료를 읽어오는 페이지입니다."
};

export default function VideoOcrPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <section className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="panel p-6 md:p-8">
          <span className="section-eyebrow">영상 OCR 분석</span>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-ink-950 md:text-5xl">
            업로드한 영상에서 보이는 글자를 읽어 재료를 찾습니다
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600 md:text-base">
            서버로 파일을 보내지 않고 브라우저에서만 처리합니다. 길이가 긴 영상도 앞, 중간, 뒤를 골고루 확인하도록 구성했습니다.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-sand-50 px-4 py-3 text-sm text-slate-600">
              <span className="block font-semibold text-ink-900">서버 저장 없음</span>
              업로드한 파일은 브라우저에서만 잠깐 사용합니다.
            </div>
            <div className="rounded-2xl bg-sand-50 px-4 py-3 text-sm text-slate-600">
              <span className="block font-semibold text-ink-900">최대 20프레임</span>
              긴 영상은 중요한 부분만 골고루 확인합니다.
            </div>
            <div className="rounded-2xl bg-sand-50 px-4 py-3 text-sm text-slate-600">
              <span className="block font-semibold text-ink-900">재료 추출까지 연결</span>
              결과를 단위 변환과 칼로리 계산으로 바로 넘길 수 있습니다.
            </div>
          </div>
        </div>

        <AdSlot position="top" className="min-h-[240px]" />
      </section>

      <div className="mt-6">
        <AdSlot position="mobile" />
      </div>

      <div className="mt-6">
        <VideoUploadAnalyzerClient />
      </div>

      <div className="mt-6">
        <AdSlot position="middle" />
      </div>
    </main>
  );
}
