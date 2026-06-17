import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { getContactEmail } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: "유튜브 요리 칼로리 분석기 개인정보처리방침"
};

export default function PrivacyPage() {
  const contactEmail = getContactEmail();

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <section className="panel p-6 md:p-10">
        <span className="section-eyebrow">개인정보처리방침</span>
        <h1 className="mt-4 text-3xl font-black tracking-tight text-ink-950 md:text-5xl">어떤 정보를 어떻게 다루는지 안내합니다</h1>
        <p className="mt-4 text-sm leading-7 text-slate-600 md:text-base">
          이 문서는 서비스가 어떤 정보를 수집하고, 왜 쓰는지, 어디까지 보관하는지 간단히 설명합니다.
        </p>
      </section>

      <section className="mt-6 space-y-4">
        <div className="panel-soft p-6 md:p-7">
          <h2 className="text-xl font-bold text-ink-950">1. 수집하는 정보</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            사용자가 넣은 YouTube 링크, 검색어, 문의 이메일, 그리고 분석에 필요한 최소한의 사용 기록만 처리합니다. 영상 파일은 서버에 저장하지 않습니다.
          </p>
        </div>

        <div className="panel-soft p-6 md:p-7">
          <h2 className="text-xl font-bold text-ink-950">2. 사용하는 이유</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            재료 추출, 칼로리 계산, 문의 응대, 서비스 품질 개선, 광고 노출 여부 확인을 위해 사용합니다.
          </p>
        </div>

        <div className="panel-soft p-6 md:p-7">
          <h2 className="text-xl font-bold text-ink-950">3. 보관과 삭제</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            가능한 한 적은 기간만 보관하고, 브라우저 기록과 서버 로그는 운영에 필요한 범위 안에서만 사용합니다.
          </p>
        </div>

        <div className="panel-soft p-6 md:p-7">
          <h2 className="text-xl font-bold text-ink-950">4. 외부 서비스</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            YouTube API, 식품영양성분 DB, 조리식품 레시피 DB, USDA API, AdSense를 연결할 수 있습니다. 각 서비스의 정책도 함께 따라야 합니다.
          </p>
        </div>

        <div className="panel-soft p-6 md:p-7">
          <h2 className="text-xl font-bold text-ink-950">5. 문의</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            개인정보 관련 문의는 <a className="font-semibold text-coral-600" href={`mailto:${contactEmail}`}>{contactEmail}</a> 으로 보내주세요.
          </p>
        </div>

        <div className="panel-soft p-6 md:p-7">
          <h2 className="text-xl font-bold text-ink-950">6. 참고</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            실제 서비스 운영 전에는 광고 정책, 개인정보처리방침, 이용약관을 다시 확인해 주시기 바랍니다.
          </p>
        </div>
      </section>

      <div className="mt-6">
        <AdSlot position="bottom" />
      </div>
    </main>
  );
}
