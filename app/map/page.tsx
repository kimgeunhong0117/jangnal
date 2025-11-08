'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Search, MapPin, Phone, Calendar, Navigation as NavigationIcon } from 'lucide-react';

declare global {
  interface Window {
    kakao: any;
  }
}

interface Market {
  id: string;
  name: string;
  address: string;
  sido: string;
  sigungu: string;
  latitude: number;
  longitude: number;
  phone?: string;
  openingRuleType: string;
  nextOpening?: {
    date: string;
    needsVerification: boolean;
  };
}

export default function MapPage() {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<any>(null);
  const [markets, setMarkets] = useState<Market[]>([]);
  const [selectedMarket, setSelectedMarket] = useState<Market | null>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const kakaoKey = '32eb9f6c33400c7e23a6762db1330886';

    if (typeof window !== 'undefined' && window.kakao && window.kakao.maps) {
      initializeMap();
      return;
    }

    const script = document.createElement('script');
    script.src = `//dapi.kakao.com/v2/maps/sdk.js?appkey=${kakaoKey}&autoload=false`;
    script.async = true;

    script.onload = () => {
      if (window.kakao && window.kakao.maps) {
        window.kakao.maps.load(() => {
          initializeMap();
        });
      }
    };

    script.onerror = () => {
      console.error('Failed to load Kakao Maps script');
      setLoading(false);
    };

    document.head.appendChild(script);

    return () => {
      try {
        if (script.parentNode) {
          document.head.removeChild(script);
        }
      } catch (e) {
        console.log('Script cleanup error:', e);
      }
    };
  }, []);

  useEffect(() => {
    if (map) {
      fetchMarkets();
    }
  }, [map]);

  const initializeMap = () => {
    if (!mapRef.current) return;

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          setUserLocation({ lat, lng });
          createMap(lat, lng);
        },
        () => {
          createMap(37.5665, 126.9780);
        }
      );
    } else {
      createMap(37.5665, 126.9780);
    }
  };

  const createMap = (lat: number, lng: number) => {
    try {
      if (!mapRef.current) {
        console.error('Map container not found');
        setLoading(false);
        return;
      }

      const container = mapRef.current;
      const options = {
        center: new window.kakao.maps.LatLng(lat, lng),
        level: 8,
      };

      const kakaoMap = new window.kakao.maps.Map(container, options);
      setMap(kakaoMap);
      setLoading(false);

      if (userLocation || (lat !== 37.5665 && lng !== 126.9780)) {
        const markerPosition = new window.kakao.maps.LatLng(lat, lng);
        const marker = new window.kakao.maps.Marker({
          position: markerPosition,
          image: new window.kakao.maps.MarkerImage(
            'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIxNiIgY3k9IjE2IiByPSIxMiIgZmlsbD0iIzM0ODBFMyIgZmlsbC1vcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSIxNiIgY3k9IjE2IiByPSI2IiBmaWxsPSIjMzQ4MEUzIi8+PC9zdmc+',
            new window.kakao.maps.Size(32, 32)
          ),
        });
        marker.setMap(kakaoMap);
      }
    } catch (error) {
      console.error('Failed to create map:', error);
      setLoading(false);
    }
  };

  const fetchMarkets = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/markets?limit=100');
      const data = await response.json();
      setMarkets(data.markets || []);
      displayMarkers(data.markets || []);
    } catch (error) {
      console.error('Failed to fetch markets:', error);
    } finally {
      setLoading(false);
    }
  };

  const displayMarkers = (marketList: Market[]) => {
    if (!map) return;

    marketList.forEach((market) => {
      const position = new window.kakao.maps.LatLng(market.latitude, market.longitude);

      const markerImage = new window.kakao.maps.MarkerImage(
        'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCAzMiA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTYgMEMxMC40NzcgMCA2IDQuNDc3IDYgMTBDNiAxNy41IDE2IDMwIDE2IDMwQzE2IDMwIDI2IDE3LjUgMjYgMTBDMjYgNC40NzcgMjEuNTIzIDAgMTYgMFpNMTYgMTRDMTMuNzkxIDE0IDEyIDEyLjIwOSAxMiAxMEMxMiA3Ljc5MSAxMy43OTEgNiAxNiA2QzE4LjIwOSA2IDIwIDcuNzkxIDIwIDEwQzIwIDEyLjIwOSAxOC4yMDkgMTQgMTYgMTRaIiBmaWxsPSIjMTY5NzVDIi8+PC9zdmc+',
        new window.kakao.maps.Size(32, 40),
        { offset: new window.kakao.maps.Point(16, 40) }
      );

      const marker = new window.kakao.maps.Marker({
        position: position,
        image: markerImage,
      });

      marker.setMap(map);

      window.kakao.maps.event.addListener(marker, 'click', () => {
        setSelectedMarket(market);
        map.setCenter(position);
      });
    });
  };

  const moveToMarket = (market: Market) => {
    if (!map) return;
    const position = new window.kakao.maps.LatLng(market.latitude, market.longitude);
    map.setCenter(position);
    map.setLevel(5);
    setSelectedMarket(market);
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
      return `${month}/${day}`;
    }
  };

  return (
    <div className="h-screen flex flex-col">
      <header className="border-b bg-white z-50 shadow-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              홈으로
            </Button>
          </Link>
          <h1 className="text-lg font-bold text-green-700">지도에서 시장 찾기</h1>
          <div className="w-20"></div>
        </div>
      </header>

      <div className="flex-1 relative">
        <div ref={mapRef} className="w-full h-full" />

        {loading && (
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-lg px-4 py-2">
            <p className="text-sm text-gray-600">시장 정보를 불러오는 중...</p>
          </div>
        )}

        {selectedMarket && (
          <div className="absolute bottom-4 left-4 right-4 md:left-auto md:w-96">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{selectedMarket.name}</CardTitle>
                    <CardDescription className="flex items-center gap-1 mt-1">
                      <MapPin className="h-3 w-3" />
                      {selectedMarket.sido} {selectedMarket.sigungu}
                    </CardDescription>
                  </div>
                  {selectedMarket.nextOpening && (
                    <Badge
                      variant={
                        formatNextOpening(selectedMarket.nextOpening) === '오늘'
                          ? 'default'
                          : 'secondary'
                      }
                      className={
                        formatNextOpening(selectedMarket.nextOpening) === '오늘'
                          ? 'bg-green-600'
                          : ''
                      }
                    >
                      {formatNextOpening(selectedMarket.nextOpening)}
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2 text-gray-600">
                    <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <span className="line-clamp-2">{selectedMarket.address}</span>
                  </div>

                  {selectedMarket.phone && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <Phone className="h-4 w-4 flex-shrink-0" />
                      <a href={`tel:${selectedMarket.phone}`} className="hover:text-green-600">
                        {selectedMarket.phone}
                      </a>
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="h-4 w-4 flex-shrink-0" />
                    <span>
                      {selectedMarket.openingRuleType === 'ALWAYS_OPEN' && '상설시장'}
                      {selectedMarket.openingRuleType === 'MONTHLY_BY_DAYS' && '오일장'}
                      {selectedMarket.openingRuleType === 'WEEKLY_BY_WEEKDAYS' && '주간시장'}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <Link href={`/markets/${selectedMarket.id}`} className="flex-1">
                    <Button className="w-full bg-green-600 hover:bg-green-700">
                      상세보기
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    onClick={() => {
                      if (userLocation) {
                        window.open(
                          `https://map.kakao.com/link/to/${selectedMarket.name},${selectedMarket.latitude},${selectedMarket.longitude}`,
                          '_blank'
                        );
                      }
                    }}
                  >
                    <NavigationIcon className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <Button
            variant="outline"
            size="sm"
            className="bg-white"
            onClick={() => {
              if (navigator.geolocation && map) {
                navigator.geolocation.getCurrentPosition((position) => {
                  const lat = position.coords.latitude;
                  const lng = position.coords.longitude;
                  const moveLatLng = new window.kakao.maps.LatLng(lat, lng);
                  map.setCenter(moveLatLng);
                  map.setLevel(5);
                });
              }
            }}
          >
            <NavigationIcon className="h-4 w-4 mr-1" />
            내 위치
          </Button>
        </div>
      </div>
    </div>
  );
}
