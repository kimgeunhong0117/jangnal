'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Heart, MapPin, Phone, Calendar, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';

interface Favorite {
  id: string;
  createdAt: string;
  market: {
    id: string;
    name: string;
    address: string;
    sido: string;
    sigungu: string;
    phone?: string;
    openingRuleType: string;
    hasParking: boolean;
    hasRestroom: boolean;
    acceptsOnuriCard: boolean;
  };
}

export default function FavoritesPage() {
  const { data: session, status } = useSession();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'authenticated') {
      fetchFavorites();
    } else if (status === 'unauthenticated') {
      setLoading(false);
    }
  }, [status]);

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/favorites');
      const data = await response.json();
      setFavorites(data.favorites || []);
    } catch (error) {
      console.error('Failed to fetch favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (favoriteId: string) => {
    try {
      const response = await fetch(`/api/favorites/${favoriteId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setFavorites(favorites.filter((f) => f.id !== favoriteId));
      }
    } catch (error) {
      console.error('Failed to remove favorite:', error);
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">로딩 중...</p>
        </div>
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="border-b bg-white sticky top-0 z-50 shadow-sm">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                홈으로
              </Button>
            </Link>
            <h1 className="text-xl font-bold text-green-700">즐겨찾기</h1>
            <div className="w-20"></div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-16 max-w-md text-center">
          <Heart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-700 mb-2">로그인이 필요합니다</h2>
          <p className="text-gray-500 mb-6">
            즐겨찾기 기능을 사용하려면 로그인해주세요.
          </p>
          <Link href="/api/auth/signin">
            <Button className="bg-green-600 hover:bg-green-700">
              로그인하기
            </Button>
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              홈으로
            </Button>
          </Link>
          <h1 className="text-xl font-bold text-green-700">즐겨찾기</h1>
          <div className="w-20"></div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 max-w-4xl">
        {favorites.length === 0 ? (
          <Card>
            <CardContent className="py-16 text-center">
              <Heart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                즐겨찾기한 시장이 없습니다
              </h3>
              <p className="text-gray-500 mb-4">
                자주 가는 시장을 즐겨찾기에 추가해보세요!
              </p>
              <Link href="/markets">
                <Button className="bg-green-600 hover:bg-green-700">
                  시장 둘러보기
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">
                즐겨찾기 {favorites.length}개
              </h2>
            </div>

            {favorites.map((favorite) => (
              <Card key={favorite.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2">
                        {favorite.market.name}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {favorite.market.sido} {favorite.market.sigungu}
                      </CardDescription>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveFavorite(favorite.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex items-start gap-2 text-gray-600">
                      <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <span className="line-clamp-2">{favorite.market.address}</span>
                    </div>

                    {favorite.market.phone && (
                      <div className="flex items-center gap-2 text-gray-600">
                        <Phone className="h-4 w-4 flex-shrink-0" />
                        <a
                          href={`tel:${favorite.market.phone}`}
                          className="hover:text-green-600"
                        >
                          {favorite.market.phone}
                        </a>
                      </div>
                    )}

                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="h-4 w-4 flex-shrink-0" />
                      <span>
                        {favorite.market.openingRuleType === 'ALWAYS_OPEN' && '상설시장'}
                        {favorite.market.openingRuleType === 'MONTHLY_BY_DAYS' && '오일장'}
                        {favorite.market.openingRuleType === 'WEEKLY_BY_WEEKDAYS' && '주간시장'}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {favorite.market.hasParking && (
                      <Badge variant="outline" className="text-xs">
                        주차
                      </Badge>
                    )}
                    {favorite.market.hasRestroom && (
                      <Badge variant="outline" className="text-xs">
                        화장실
                      </Badge>
                    )}
                    {favorite.market.acceptsOnuriCard && (
                      <Badge variant="outline" className="text-xs">
                        온누리상품권
                      </Badge>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Link href={`/markets/${favorite.market.id}`} className="flex-1">
                      <Button className="w-full bg-green-600 hover:bg-green-700">
                        상세보기
                      </Button>
                    </Link>
                    <Link href={`/api/markets/${favorite.market.id}/calendar`}>
                      <Button variant="outline">
                        <Calendar className="h-4 w-4 mr-2" />
                        캘린더
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
