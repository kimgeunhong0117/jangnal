import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "이용약관",
  description: "유튜브 요리 칼로리 분석기 이용약관"
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <section className="panel p-6 md:p-10">
        <span className="section-eyebrow">이용약관</span>
        <h1 className="mt-4 text-3xl font-black tracking-tight text-ink-950 md:text-5xl">서비스를 사용할 때의 기본 규칙입니다</h1>
        <p className="mt-4 text-sm leading-7 text-slate-600 md:text-base">
          이 서비스는 요리 영상의 재료와 칼로리를 추정하기 위한 도구이며, 결과는 참고용입니다.
        </p>
      </section>

      <section className="mt-6 space-y-4">
        <div className="panel-soft p-6 md:p-7">
          <h2 className="text-xl font-bold text-ink-950">1. 서비스 이용</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            사용자는 YouTube 링크와 입력한 정보를 정확하게 제공해야 하며, 타인의 권리를 침해하는 방식으로 사용해서는 안 됩니다.
          </p>
        </div>

        <div className="panel-soft p-6 md:p-7">
          <h2 className="text-xl font-bold text-ink-950">2. 결과의 한계</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            칼로리와 재료 추정값은 참고용입니다. 실제 조리 방식, 양념 양, 식품 브랜드에 따라 차이가 날 수 있습니다.
          </p>
        </div>

        <div className="panel-soft p-6 md:p-7">
          <h2 className="text-xl font-bold text-ink-950">3. 금지 사항</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            서버 과부하를 유발하는 반복 요청, 자동화된 대량 요청, 불법 콘텐츠 입력은 제한될 수 있습니다.
          </p>
        </div>

        <div className="panel-soft p-6 md:p-7">
          <h2 className="text-xl font-bold text-ink-950">4. 광고와 외부 서비스</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            서비스는 광고와 외부 API를 통해 운영될 수 있으며, 각 서비스의 약관과 정책이 함께 적용됩니다.
          </p>
        </div>

        <div className="panel-soft p-6 md:p-7">
          <h2 className="text-xl font-bold text-ink-950">5. 책임 범위</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            제공된 결과는 참고용이며, 이를 근거로 한 판단이나 행동에 대한 최종 책임은 사용자에게 있습니다.
          </p>
        </div>

        <div className="panel-soft p-6 md:p-7">
          <h2 className="text-xl font-bold text-ink-950">6. 약관 변경</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            서비스 구조나 정책이 바뀌면 약관도 함께 업데이트될 수 있습니다.
          </p>
        </div>
      </section>

      <div className="mt-6">
        <AdSlot position="bottom" />
      </div>
    </main>
  );
}
