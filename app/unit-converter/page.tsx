"use client";

import { useMemo, useState } from "react";
import { AdSlot } from "@/components/AdSlot";
import { unitConversionSeed } from "@/lib/siteContent";

export default function UnitConverterPage() {
  const [amount, setAmount] = useState("1");
  const [unit, setUnit] = useState("큰술");

  const selected = unitConversionSeed.find((item) => item.unit === unit) ?? unitConversionSeed[0];
  const numericAmount = Number(amount.replace(/,/g, "."));
  const safeAmount = Number.isFinite(numericAmount) && numericAmount > 0 ? numericAmount : 0;

  const result = useMemo(() => {
    const baseGrams = safeAmount * selected.grams;
    return {
      grams: baseGrams,
      milliliters: baseGrams,
      selectedUnitText: `${safeAmount || 0} ${selected.unit}`,
      note: selected.note
    };
  }, [safeAmount, selected]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <section className="panel p-6 md:p-10">
        <span className="section-eyebrow">단위 변환기</span>
        <h1 className="mt-4 text-3xl font-black tracking-tight text-ink-950 md:text-5xl">
          큰술, 작은술, 컵, 공기, g, ml를 한 번에 계산합니다
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600 md:text-base">
          재료의 양을 실제 칼로리 계산에 쓰기 쉬운 형태로 바꿔줍니다. 요리 영상 분석 결과와 함께 쓰기 좋게 만든 단위 안내 화면입니다.
        </p>
      </section>

      <div className="mt-6">
        <AdSlot position="top" />
      </div>

      <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-6">
          <div className="panel-soft p-6 md:p-7">
            <span className="section-eyebrow">계산기</span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink-950">간단하게 양을 바꿔보세요</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-[1fr_220px]">
              <label className="space-y-2">
                <span className="text-sm font-semibold text-ink-800">양</span>
                <input
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  inputMode="decimal"
                  placeholder="1"
                  className="w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-coral-400 focus:ring-4 focus:ring-coral-100"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-semibold text-ink-800">단위</span>
                <select
                  value={unit}
                  onChange={(event) => setUnit(event.target.value)}
                  className="w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-coral-400 focus:ring-4 focus:ring-coral-100"
                >
                  {unitConversionSeed.map((item) => (
                    <option key={item.unit} value={item.unit}>
                      {item.unit}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-3xl bg-sand-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">선택한 단위</p>
                <p className="mt-2 text-2xl font-black text-ink-950">{result.selectedUnitText}</p>
                <p className="mt-2 text-sm text-slate-600">{selected.reference}</p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">예상 g</p>
                <p className="mt-2 text-2xl font-black text-ink-950">{Math.round(result.grams)} g</p>
                <p className="mt-2 text-sm text-slate-600">칼로리 계산에 쓰기 좋은 기준입니다.</p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">예상 ml</p>
                <p className="mt-2 text-2xl font-black text-ink-950">{Math.round(result.milliliters)} ml</p>
                <p className="mt-2 text-sm text-slate-600">액체 기준으로 볼 때 참고할 수 있습니다.</p>
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-coral-200 bg-coral-50 px-4 py-4 text-sm leading-7 text-coral-700">
              {result.note}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {unitConversionSeed.map((item) => (
              <article key={item.unit} className="panel-soft p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{item.unit}</p>
                <h3 className="mt-2 text-xl font-bold text-ink-950">{item.grams}g</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{item.reference}</p>
                <p className="mt-3 text-sm text-coral-600">{item.note}</p>
              </article>
            ))}
          </div>
        </div>

        <aside className="space-y-6">
          <div className="panel-soft p-6 md:p-7">
            <span className="section-eyebrow">자주 쓰는 기준</span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink-950">많이 쓰는 단위를 한눈에 정리했습니다</h2>
            <div className="mt-5 space-y-3 text-sm">
              {unitConversionSeed.map((item) => (
                <div key={item.unit} className="rounded-2xl bg-white/80 px-4 py-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-semibold text-ink-900">{item.unit}</span>
                    <span className="text-slate-500">{item.grams}g</span>
                  </div>
                  <p className="mt-2 text-slate-600">{item.note}</p>
                </div>
              ))}
            </div>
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
