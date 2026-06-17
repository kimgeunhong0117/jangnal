"use client";

import { useRef, useState, type FormEvent } from "react";
import { AnalysisProgress } from "@/components/AnalysisProgress";
import { AnalysisReport } from "@/components/AnalysisReport";
import type { YoutubeAnalyzeResponse } from "@/types";

const categories = ["전체", "한식", "양식", "중식", "일식", "디저트", "반찬", "도시락", "다이어트"] as const;

type HomeCategory = (typeof categories)[number];
type SubmitStatus = "idle" | "loading" | "success" | "error";

export default function HomePage() {
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<HomeCategory>("전체");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [message, setMessage] = useState("카테고리를 고르고 YouTube 링크를 넣어주세요.");
  const [analysis, setAnalysis] = useState<YoutubeAnalyzeResponse | null>(null);
  const analysisRef = useRef<HTMLElement | null>(null);

  function scrollToAnalysis(): void {
    if (typeof window === "undefined") {
      return;
    }

    window.requestAnimationFrame(() => {
      analysisRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();

    const trimmedUrl = youtubeUrl.trim();
    if (!trimmedUrl) {
      setStatus("error");
      setAnalysis(null);
      setMessage("YouTube 링크를 먼저 입력해 주세요.");
      scrollToAnalysis();
      return;
    }

    setStatus("loading");
    setAnalysis(null);
    setMessage("영상 정보를 확인하고 있습니다.");
    scrollToAnalysis();

    try {
      const response = await fetch("/api/youtube/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          url: trimmedUrl,
          demoMode: false
        })
      });

      const data = (await response.json()) as YoutubeAnalyzeResponse;

      if (!response.ok || !data.ok) {
        throw new Error(data.error ?? "분석에 실패했습니다.");
      }

      setAnalysis(data);
      setStatus("success");
      setMessage(
        data.analysis?.calorieReport
          ? "분석이 완료되었습니다. 아래에서 재료, 칼로리 범위, 먹는 양별 결과를 확인할 수 있습니다."
          : "분석은 완료되었지만 재료나 칼로리 결과가 충분하지 않습니다."
      );
      scrollToAnalysis();
    } catch (error) {
      setStatus("error");
      setAnalysis(null);
      setMessage(error instanceof Error ? error.message : "분석 중 오류가 발생했습니다.");
      scrollToAnalysis();
    }
  }

  const recipe = analysis?.analysis ?? null;
  const hasReport = Boolean(recipe?.calorieReport);

  return (
    <main className="min-h-screen bg-hero-radial py-6 sm:py-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
        <section className="panel p-6 sm:p-8">
          <p className="section-eyebrow">카테고리</p>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-ink-950 sm:text-5xl">유튜브 링크만 넣어주세요</h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
            YouTube 요리 영상 링크를 넣으면 영상 정보, 재료, 칼로리 범위, 조리 순서를 한 번에 확인할 수 있습니다.
          </p>

          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="카테고리 선택">
            {categories.map((category) => {
              const isSelected = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={[
                    "rounded-full border px-4 py-2 text-sm font-semibold transition",
                    isSelected
                      ? "border-ink-950 bg-ink-950 text-white shadow-sm"
                      : "border-sand-200 bg-white text-slate-600 hover:border-coral-300 hover:text-coral-600"
                  ].join(" ")}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
            <div className="grid gap-2">
              <label htmlFor="youtube-url" className="text-sm font-bold text-ink-800">
                YouTube 링크
              </label>
              <input
                id="youtube-url"
                name="youtubeUrl"
                type="url"
                inputMode="url"
                value={youtubeUrl}
                onChange={(event) => setYoutubeUrl(event.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                autoComplete="off"
                className="w-full rounded-2xl border border-sand-200 bg-white px-4 py-4 text-sm text-ink-900 outline-none transition placeholder:text-slate-400 focus:border-coral-400 focus:ring-4 focus:ring-coral-100"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex items-center justify-center rounded-full bg-ink-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-ink-800 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "loading" ? "분석 중..." : "분석 시작"}
              </button>
              <span className="text-sm font-medium text-slate-500">
                선택한 카테고리: <span className="text-ink-900">{selectedCategory}</span>
              </span>
            </div>
          </form>

          <p className={["mt-4 text-sm leading-7", status === "error" ? "text-rose-600" : "text-slate-600"].join(" ")}>
            {message}
          </p>
        </section>

        <section ref={analysisRef} className="space-y-6">
          {status === "idle" ? (
            <div className="panel-soft p-6 sm:p-8">
              <p className="text-sm font-semibold text-ink-900">아직 분석을 시작하지 않았습니다.</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                YouTube 링크를 넣고 분석을 시작하면 영상 정보부터 재료와 칼로리 결과까지 아래 영역에 표시됩니다.
              </p>
            </div>
          ) : status === "loading" ? (
            <AnalysisProgress
              status="analyzing"
              message="영상 정보 확인 중, 재료 추출 중, 칼로리 계산 중 순서로 처리하고 있습니다."
            />
          ) : status === "error" ? (
            <div className="panel p-6 sm:p-8">
              <p className="text-sm font-semibold text-rose-600">분석 실패</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">{message}</p>
              <p className="mt-2 text-sm leading-7 text-slate-500">링크 형식이나 API 상태를 다시 확인한 뒤 한 번 더 시도해 주세요.</p>
            </div>
          ) : recipe && hasReport ? (
            <AnalysisReport
              analysis={recipe}
              thumbnailUrl={analysis?.thumbnailUrl}
              channelTitle={analysis?.channelTitle}
              publishedAt={analysis?.publishedAt}
              sourceLabel={analysis?.isDemoMode ? "데모 데이터" : "실제 분석"}
            />
          ) : null}
        </section>
      </div>
    </main>
  );
}
