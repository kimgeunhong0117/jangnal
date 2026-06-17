import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { contactTopics, getContactEmail } from "@/lib/siteContent";

export const metadata = {
  title: "문의하기",
  description: "유튜브 요리 칼로리 분석기 문의 페이지"
};

export default function ContactPage() {
  const contactEmail = getContactEmail();

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <section className="panel p-6 md:p-10">
        <span className="section-eyebrow">문의하기</span>
        <h1 className="mt-4 text-3xl font-black tracking-tight text-ink-950 md:text-5xl">
          오류 제보, 광고 문의, 기능 제안을 보내주세요
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600 md:text-base">
          문의 이메일은 환경변수로 관리할 수 있습니다. 필요한 경우 운영 중에도 쉽게 바꿀 수 있습니다.
        </p>
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-6">
          <div className="panel-soft p-6 md:p-7">
            <span className="section-eyebrow">연락 방법</span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink-950">이메일로 바로 연락할 수 있습니다</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              아래 주소로 메일을 보내주시면 됩니다. 나중에 문의 폼이나 CRM으로 바꿔도 구조가 유지되도록 만들었습니다.
            </p>
            <div className="mt-5 rounded-3xl border border-sand-200 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Contact email</p>
              <p className="mt-2 text-2xl font-black text-ink-950">{contactEmail}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href={`mailto:${contactEmail}`}
                  className="inline-flex items-center justify-center rounded-full bg-ink-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-ink-800"
                >
                  이메일 보내기
                </Link>
                <Link
                  href="/privacy"
                  className="inline-flex items-center justify-center rounded-full border border-sand-200 bg-white px-5 py-3 text-sm font-semibold text-ink-800 transition hover:border-coral-300 hover:text-coral-600"
                >
                  개인정보처리방침 보기
                </Link>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {contactTopics.map((topic) => (
              <article key={topic.title} className="panel-soft p-5">
                <h3 className="text-lg font-bold text-ink-950">{topic.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{topic.detail}</p>
              </article>
            ))}
          </div>
        </div>

        <aside className="space-y-6">
          <div className="panel-soft p-6 md:p-7">
            <span className="section-eyebrow">연락 정보</span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink-950">운영용 이메일을 한 곳에서 관리합니다</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              배포 후에는 `CONTACT_EMAIL` 값만 바꿔도 문의 주소가 자동으로 바뀝니다.
            </p>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/80 px-4 py-3">
                <dt className="text-slate-500">환경변수 이름</dt>
                <dd className="font-semibold text-ink-900">CONTACT_EMAIL</dd>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/80 px-4 py-3">
                <dt className="text-slate-500">기본값</dt>
                <dd className="font-semibold text-ink-900">contact@example.com</dd>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/80 px-4 py-3">
                <dt className="text-slate-500">용도</dt>
                <dd className="font-semibold text-ink-900">문의 / 광고 / 수정 요청</dd>
              </div>
            </dl>
          </div>

          <AdSlot position="middle" />
        </aside>
      </section>

      <div className="mt-6">
        <AdSlot position="bottom" />
      </div>
    </main>
  );
}
