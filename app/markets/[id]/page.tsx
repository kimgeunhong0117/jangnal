'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  ArrowLeft,
  MapPin,
  Phone,
  Calendar,
  Download,
  Heart,
  AlertCircle,
  Car,
  Navigation,
  CreditCard,
} from 'lucide-react';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';

interface MarketDetail {
  id: string;
  name: string;
  address: string;
  addressDetail?: string;
  sido: string;
  sigungu: string;
  latitude: number;
  longitude: number;
  phone?: string;
  hasParking: boolean;
  hasRestroom: boolean;
  acceptsOnuriCard: boolean;
  openingRuleType: string;
  openingRuleFormatted: string;
  needsVerification: boolean;
  description?: string;
  nextOpening?: {
    date: string;
    needsVerification: boolean;
  };
  upcomingDates: Array<{
    date: string;
    needsVerification: boolean;
  }>;
}

export default function MarketDetailPage() {
  const params = useParams();
  const [market, setMarket] = useState<MarketDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      fetchMarketDetail();
    }
  }, [params.id]);

  const fetchMarketDetail = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/markets/${params.id}`);
      const data = await response.json();
      setMarket(data.market);
    } catch (error) {
      console.error('Failed to fetch market detail:', error);
    } finally {
      setLoading(false);
    }
  };

  const groupDatesByMonth = (dates: Array<{ date: string; needsVerification: boolean }>) => {
    const grouped: Record<string, Array<{ date: string; needsVerification: boolean }>> = {};

    dates.forEach((item) => {
      const date = new Date(item.date);
      const monthKey = format(date, 'yyyy-MM', { locale: ko });
      if (!grouped[monthKey]) {
        grouped[monthKey] = [];
      }
      grouped[monthKey].push(item);
    });

    return grouped;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">로딩 중...</p>
        </div>
      </div>
    );
  }

  if (!market) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-700 mb-2">시장을 찾을 수 없습니다</h2>
          <Link href="/markets">
            <Button variant="outline" className="mt-4">
              목록으로 돌아가기
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const groupedDates = groupDatesByMonth(market.upcomingDates);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/markets">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              목록으로
            </Button>
          </Link>
          <h1 className="text-xl font-bold text-green-700">장날</h1>
          <Button variant="outline" size="sm">
            <Heart className="h-4 w-4 mr-2" />
            즐겨찾기
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 max-w-4xl">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">{market.name}</h1>
          <div className="flex items-center gap-2 text-gray-600">
            <MapPin className="h-4 w-4" />
            <span>
              {market.sido} {market.sigungu}
            </span>
          </div>
        </div>

        {market.nextOpening && (
          <Card className="mb-6 bg-green-50 border-green-200">
            <CardHeader>
              <CardTitle className="text-green-800 flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                다음 장날
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-700">
                {format(new Date(market.nextOpening.date), 'yyyy년 M월 d일 (eee)', {
                  locale: ko,
                })}
              </div>
              {market.nextOpening.needsVerification && (
                <Badge variant="outline" className="mt-2">
                  <AlertCircle className="h-3 w-3 mr-1" />
                  확인 필요
                </Badge>
              )}
            </CardContent>
          </Card>
        )}

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <Card>
            <CardHeader>
              <CardTitle>기본 정보</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <div className="text-sm text-gray-500 mb-1">주소</div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-gray-600" />
                  <div>
                    <div>{market.address}</div>
                    {market.addressDetail && (
                      <div className="text-sm text-gray-500">{market.addressDetail}</div>
                    )}
                  </div>
                </div>
              </div>

              {market.phone && (
                <div>
                  <div className="text-sm text-gray-500 mb-1">전화번호</div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-600" />
                    <a href={`tel:${market.phone}`} className="hover:text-green-600">
                      {market.phone}
                    </a>
                  </div>
                </div>
              )}

              <div>
                <div className="text-sm text-gray-500 mb-1">장날 유형</div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-600" />
                  <span>{market.openingRuleFormatted}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>편의시설</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <Car className={market.hasParking ? 'text-green-600' : 'text-gray-400'} />
                <div>
                  <div className="font-medium">주차장</div>
                  <div className="text-sm text-gray-500">
                    {market.hasParking ? '이용 가능' : '정보 없음'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Navigation className={market.hasRestroom ? 'text-green-600' : 'text-gray-400'} />
                <div>
                  <div className="font-medium">화장실</div>
                  <div className="text-sm text-gray-500">
                    {market.hasRestroom ? '이용 가능' : '정보 없음'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <CreditCard
                  className={market.acceptsOnuriCard ? 'text-green-600' : 'text-gray-400'}
                />
                <div>
                  <div className="font-medium">온누리상품권</div>
                  <div className="text-sm text-gray-500">
                    {market.acceptsOnuriCard ? '사용 가능' : '정보 없음'}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>향후 장날 일정</CardTitle>
              <Link href={`/api/markets/${market.id}/calendar`}>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  캘린더 구독
                </Button>
              </Link>
            </div>
            <CardDescription>앞으로 3개월간의 장날 일정입니다</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {Object.entries(groupedDates).map(([monthKey, dates]) => (
                <div key={monthKey}>
                  <h3 className="font-semibold mb-3 text-gray-700">
                    {format(new Date(dates[0].date), 'yyyy년 M월', { locale: ko })}
                  </h3>
                  <div className="grid grid-cols-7 gap-2">
                    {dates.map((item, index) => {
                      const date = new Date(item.date);
                      const isToday =
                        date.toDateString() === new Date().toDateString();
                      return (
                        <div
                          key={index}
                          className={`p-2 text-center rounded border ${
                            isToday
                              ? 'bg-green-100 border-green-600 font-bold'
                              : 'border-gray-200'
                          }`}
                        >
                          <div className="text-xs text-gray-500">
                            {format(date, 'eee', { locale: ko })}
                          </div>
                          <div className="text-lg">{format(date, 'd')}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>시장 커뮤니티</CardTitle>
            <CardDescription>시장 정보, 후기, 거래 게시판</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-gray-500">
              <p className="mb-4">아직 작성된 게시글이 없습니다.</p>
              <Button className="bg-green-600 hover:bg-green-700">첫 게시글 작성하기</Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
