import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import { HideOnHome } from "@/components/HideOnHome";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getPublicEnv } from "@/lib/env";
import "./globals.css";

const publicEnv = getPublicEnv();

function resolveMetadataBase(): URL {
  const fallback = new URL("http://localhost:3000");

  if (!publicEnv.siteUrl) {
    return fallback;
  }

  try {
    return new URL(publicEnv.siteUrl);
  } catch {
    return fallback;
  }
}

export const metadata: Metadata = {
  metadataBase: resolveMetadataBase(),
  title: {
    default: "유튜브 요리 칼로리 분석기",
    template: "%s | 유튜브 요리 칼로리 분석기"
  },
  description: "유튜브 요리 영상에서 재료와 칼로리를 쉽게 확인하는 분석 서비스입니다.",
  applicationName: "유튜브 요리 칼로리 분석기",
  keywords: ["YouTube", "요리", "칼로리", "재료", "Next.js", "분석"]
};

function AdSenseScript() {
  if (!publicEnv.ads.enabled || !publicEnv.ads.clientId) {
    return null;
  }

  return (
    <Script
      async
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(publicEnv.ads.clientId)}`}
    />
  );
}

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-hero-radial text-ink-900 antialiased">
        <AdSenseScript />
        <div className="min-h-screen">
          <HideOnHome>
            <SiteHeader />
          </HideOnHome>
          {children}
          <HideOnHome>
            <SiteFooter />
          </HideOnHome>
        </div>
      </body>
    </html>
  );
}
