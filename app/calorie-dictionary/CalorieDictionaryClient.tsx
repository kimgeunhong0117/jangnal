"use client";

import { useMemo, useState } from "react";
import { AdSlot } from "@/components/AdSlot";
import { calorieDictionarySeed } from "@/lib/siteContent";

export function CalorieDictionaryClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("전체");

  const categories = useMemo(() => ["전체", ...new Set(calorieDictionarySeed.map((item) => item.category))], []);

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return calorieDictionarySeed.filter((item) => {
      const matchesQuery =
        !normalizedQuery ||
        [item.ingredient, item.note, ...item.aliases].some((value) => value.toLowerCase().includes(normalizedQuery));
      const matchesCategory = category === "전체" || item.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [category, query]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <section className="panel p-6 md:p-10">
        <span className="section-eyebrow">재료 칼로리 사전</span>
        <h1 className="mt-4 text-3xl font-black tracking-tight text-ink-950 md:text-5xl">자주 쓰는 재료를 빠르게 찾아보세요</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600 md:text-base">
          현재는 샘플 데이터를 보여주고, 나중에는 데이터베이스나 외부 API로 자연스럽게 바꿀 수 있도록 구성했습니다.
        </p>
      </section>

      <div className="mt-6">
        <AdSlot position="top" />
      </div>

      <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-5">
          <div className="panel-soft p-5 md:p-6">
            <div className="grid gap-4 md:grid-cols-[1.4fr_0.6fr]">
              <label className="space-y-2">
                <span className="text-sm font-semibold text-ink-800">재료 검색</span>
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="밥, 계란, 양파..."
                  className="w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-coral-400 focus:ring-4 focus:ring-coral-100"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-semibold text-ink-800">카테고리</span>
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-coral-400 focus:ring-4 focus:ring-coral-100"
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredItems.map((item) => (
              <article key={item.id} className="panel-soft p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{item.category}</p>
                    <h2 className="mt-2 text-xl font-bold text-ink-950">{item.ingredient}</h2>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-500 shadow-sm">
                    {item.source}
                  </span>
                </div>

                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-slate-500">100g 기준</dt>
                    <dd className="font-semibold text-ink-900">{item.caloriesPer100g} kcal</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-slate-500">대표 단위</dt>
                    <dd className="font-semibold text-ink-900">{item.commonUnit}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-slate-500">대표 양</dt>
                    <dd className="font-semibold text-ink-900">{item.commonAmount}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-slate-500">예상 칼로리</dt>
                    <dd className="font-semibold text-coral-600">{item.estimatedCalories} kcal</dd>
                  </div>
                </dl>

                <p className="mt-4 text-sm leading-7 text-slate-600">{item.note}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.aliases.map((alias) => (
                    <span key={alias} className="rounded-full bg-sand-50 px-3 py-1 text-xs text-slate-500">
                      {alias}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="space-y-5">
          <div className="panel-soft p-5 md:p-6">
            <span className="section-eyebrow">데이터 구조</span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink-950">나중에 DB나 API로 바꾸기 쉽게 만들었습니다</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              현재 목록은 `lib/siteContent.ts`의 샘플 데이터입니다. 나중에는 실제 DB 테이블이나 외부 API 응답으로 쉽게 교체할 수 있습니다.
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="rounded-2xl bg-white/80 px-4 py-3">재료명, 카테고리, 100g 기준 칼로리를 함께 보여줍니다.</li>
              <li className="rounded-2xl bg-white/80 px-4 py-3">대표 단위와 대표 양을 함께 넣어 실사용에 가깝게 구성했습니다.</li>
              <li className="rounded-2xl bg-white/80 px-4 py-3">source 값으로 sample, db, api를 나눠 표시할 수 있습니다.</li>
            </ul>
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
