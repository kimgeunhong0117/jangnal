import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Map, Search, Heart } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-green-700">장날</h1>
          <nav className="flex items-center gap-4">
            <Link href="/markets">
              <Button variant="ghost">시장 찾기</Button>
            </Link>
            <Link href="/auth/signin">
              <Button variant="outline">로그인</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <section className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 text-gray-900">
            오늘은 어디 시장 열려있을까?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            전국 전통시장과 오일장의 장날 정보를 한눈에 확인하세요
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/markets?openToday=true">
              <Button size="lg" className="bg-green-600 hover:bg-green-700">
                <Calendar className="mr-2 h-5 w-5" />
                오늘 열리는 시장 보기
              </Button>
            </Link>
            <Link href="/map">
              <Button size="lg" variant="outline">
                <Map className="mr-2 h-5 w-5" />
                지도에서 찾기
              </Button>
            </Link>
          </div>
        </section>

        <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card>
            <CardHeader>
              <Calendar className="h-8 w-8 text-green-600 mb-2" />
              <CardTitle>장날 자동 계산</CardTitle>
              <CardDescription>
                1·6일장, 5일장 등 모든 형태의 장날을 자동으로 계산합니다
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Map className="h-8 w-8 text-blue-600 mb-2" />
              <CardTitle>지도에서 검색</CardTitle>
              <CardDescription>
                내 주변 시장을 지도에서 쉽게 찾아보세요
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Heart className="h-8 w-8 text-red-600 mb-2" />
              <CardTitle>즐겨찾기</CardTitle>
              <CardDescription>
                자주 가는 시장을 즐겨찾기하고 장날 알림을 받으세요
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Search className="h-8 w-8 text-purple-600 mb-2" />
              <CardTitle>시장 커뮤니티</CardTitle>
              <CardDescription>
                시장 정보, 후기, 거래 게시판을 이용하세요
              </CardDescription>
            </CardHeader>
          </Card>
        </section>

        <section className="text-center bg-green-50 rounded-lg p-12">
          <h3 className="text-3xl font-bold mb-4">지금 바로 시작하세요</h3>
          <p className="text-gray-600 mb-6">
            전국 1,000개 이상의 전통시장 정보를 제공합니다
          </p>
          <Link href="/markets">
            <Button size="lg" className="bg-green-600 hover:bg-green-700">
              시장 둘러보기
            </Button>
          </Link>
        </section>
      </main>

      <footer className="border-t mt-16 py-8 bg-gray-50">
        <div className="container mx-auto px-4 text-center text-sm text-gray-600">
          <p>데이터 출처: VWorld, 국토교통부, 소상공인시장진흥공단</p>
          <p className="mt-2">© 2025 장날. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
