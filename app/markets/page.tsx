'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Phone, Calendar, ArrowLeft, ChevronRight } from 'lucide-react';

interface Market {
  id: string;
  name: string;
  address: string;
  sido: string;
  sigungu: string;
  phone?: string;
  hasParking: boolean;
  hasRestroom: boolean;
  acceptsOnuriCard: boolean;
  openingRuleType: string;
  needsVerification: boolean;
  nextOpening?: {
    date: string;
    needsVerification: boolean;
  };
}

export default function MarketsPage() {
  const searchParams = useSearchParams();
  const [markets, setMarkets] = useState<Market[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const openToday = searchParams.get('openToday') === 'true';

  useEffect(() => {
    fetchMarkets();
  }, [page, openToday]);

  const fetchMarkets = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '20',
      });

      if (search) {
        params.append('search', search);
      }

      if (openToday) {
        params.append('openToday', 'true');
      }

      const response = await fetch(`/api/markets?${params}`);
      const data = await response.json();

      setMarkets(data.markets || []);
      setTotalPages(data.pagination?.totalPages || 1);
    } catch (error) {
      console.error('Failed to fetch markets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchMarkets();
  };

  const formatNextOpening = (nextOpening?: { date: string; needsVerification: boolean }) => {
    if (!nextOpening) return '정보 없음';

    const date = new Date(nextOpening.date);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return '오늘';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return '내일';
    } else {
      const month = date.getMonth() + 1;
      const day = date.getDate();
      const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
      const weekday = weekdays[date.getDay()];
      return `${month}/${day} (${weekday})`;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                홈으로
              </Button>
            </Link>
            <h1 className="text-xl font-bold text-green-700">장날</h1>
          </div>

          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="시장 이름, 지역으로 검색"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button type="submit" className="bg-green-600 hover:bg-green-700">
              검색
            </Button>
          </form>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        {openToday && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <h2 className="text-lg font-semibold text-green-800 mb-2">
              오늘 열리는 시장
            </h2>
            <p className="text-sm text-green-700">
              오늘 개장하는 전통시장과 오일장을 모아봤습니다.
            </p>
          </div>
        )}

        {loading ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </CardHeader>
                <CardContent>
                  <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : markets.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              검색 결과가 없습니다
            </h3>
            <p className="text-gray-500">
              다른 검색어로 다시 시도해보세요.
            </p>
          </div>
        ) : (
          <>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {markets.map((market) => (
                <Link key={market.id} href={`/markets/${market.id}`}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <CardHeader>
                      <CardTitle className="flex items-start justify-between">
                        <span className="text-lg">{market.name}</span>
                        {market.nextOpening?.date && (
                          <Badge
                            variant={
                              formatNextOpening(market.nextOpening) === '오늘'
                                ? 'default'
                                : 'secondary'
                            }
                            className={
                              formatNextOpening(market.nextOpening) === '오늘'
                                ? 'bg-green-600'
                                : ''
                            }
                          >
                            {formatNextOpening(market.nextOpening)}
                          </Badge>
                        )}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {market.sido} {market.sigungu}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2 text-gray-600">
                          <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                          <span className="line-clamp-2">{market.address}</span>
                        </div>

                        {market.phone && (
                          <div className="flex items-center gap-2 text-gray-600">
                            <Phone className="h-4 w-4 flex-shrink-0" />
                            <span>{market.phone}</span>
                          </div>
                        )}

                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar className="h-4 w-4 flex-shrink-0" />
                          <span>
                            {market.openingRuleType === 'ALWAYS_OPEN' && '상설시장'}
                            {market.openingRuleType === 'MONTHLY_BY_DAYS' && '오일장'}
                            {market.openingRuleType === 'WEEKLY_BY_WEEKDAYS' && '주간시장'}
                            {market.openingRuleType === 'HYBRID' && '복합시장'}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-1 mt-3">
                          {market.hasParking && (
                            <Badge variant="outline" className="text-xs">
                              주차
                            </Badge>
                          )}
                          {market.hasRestroom && (
                            <Badge variant="outline" className="text-xs">
                              화장실
                            </Badge>
                          )}
                          {market.acceptsOnuriCard && (
                            <Badge variant="outline" className="text-xs">
                              온누리상품권
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-end text-green-600 font-medium text-sm">
                        자세히 보기
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                <Button
                  variant="outline"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  이전
                </Button>
                <div className="flex items-center gap-2 px-4">
                  <span className="text-sm text-gray-600">
                    {page} / {totalPages}
                  </span>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                >
                  다음
                </Button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
