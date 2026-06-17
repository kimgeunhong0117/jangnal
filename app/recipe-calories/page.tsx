import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { recipeCalorieSeed } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: "요리 칼로리",
  description: "자주 먹는 요리의 평균 칼로리 카드"
};

export default function RecipeCaloriesPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <section className="panel p-6 md:p-10">
        <span className="section-eyebrow">요리 칼로리</span>
        <h1 className="mt-4 text-3xl font-black tracking-tight text-ink-950 md:text-5xl">
          자주 찾는 요리의 평균 칼로리를 모아봤습니다
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600 md:text-base">
          샘플 카드 형태로 보여주며, 나중에는 실제 분석 결과와 연결해 사용할 수 있도록 구성했습니다.
        </p>
      </section>

      <div className="mt-6">
        <AdSlot position="top" />
      </div>

      <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {recipeCalorieSeed.map((recipe) => (
          <article key={recipe.id} className="panel-soft p-5 md:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{recipe.category}</p>
                <h2 className="mt-2 text-2xl font-bold text-ink-950">{recipe.name}</h2>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-500 shadow-sm">
                {recipe.source}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">총 칼로리</p>
                <p className="mt-2 text-2xl font-black text-ink-950">{recipe.totalCalories} kcal</p>
              </div>
              <div className="rounded-2xl bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">1인분</p>
                <p className="mt-2 text-2xl font-black text-coral-600">{recipe.caloriesPerServing} kcal</p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-600">{recipe.note}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {recipe.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-sand-50 px-3 py-1 text-xs text-slate-500">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-sand-200 bg-sand-50 px-4 py-3 text-sm text-slate-600">
              기준 인분: {recipe.servingLabel}
            </div>
          </article>
        ))}
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="panel-soft p-6 md:p-7">
          <span className="section-eyebrow">구성 방식</span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink-950">나중에 실제 데이터로 쉽게 바꿀 수 있습니다</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-white/80 p-4">
              <p className="text-sm font-semibold text-ink-900">검색 기준</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">사용자가 찾는 요리 이름을 기준으로 보여줍니다.</p>
            </div>
            <div className="rounded-2xl bg-white/80 p-4">
              <p className="text-sm font-semibold text-ink-900">분석 결과 기준</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">실제 재료 계산 결과와 함께 비교해서 볼 수 있습니다.</p>
            </div>
            <div className="rounded-2xl bg-white/80 p-4">
              <p className="text-sm font-semibold text-ink-900">카테고리 기준</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">한식, 양식, 면류처럼 카테고리별로 묶어 보여줄 수 있습니다.</p>
            </div>
          </div>
        </div>

        <AdSlot position="middle" />
      </section>

      <div className="mt-6">
        <AdSlot position="bottom" />
      </div>
    </main>
  );
}
