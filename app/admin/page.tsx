'use client';

import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  ArrowLeft,
  Database,
  FileText,
  Users,
  TrendingUp,
  AlertCircle,
  Download
} from 'lucide-react';

export default function AdminDashboard() {
  const { data: session, status } = useSession();

  if (status === 'loading') {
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
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>접근 권한 없음</CardTitle>
            <CardDescription>관리자 권한이 필요합니다.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/">
              <Button className="w-full">홈으로 돌아가기</Button>
            </Link>
          </CardContent>
        </Card>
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
          <h1 className="text-xl font-bold text-green-700">관리자 대시보드</h1>
          <div className="w-20"></div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 max-w-6xl">
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">
                전체 시장
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">12</div>
              <p className="text-xs text-gray-500 mt-1">등록된 시장 수</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">
                전체 사용자
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">0</div>
              <p className="text-xs text-gray-500 mt-1">가입 사용자 수</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">
                게시글
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">0</div>
              <p className="text-xs text-gray-500 mt-1">전체 게시글</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">
                검토 대기
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">0</div>
              <p className="text-xs text-gray-500 mt-1">수정 제안 건</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="data" className="space-y-6">
          <TabsList>
            <TabsTrigger value="data">데이터 관리</TabsTrigger>
            <TabsTrigger value="revisions">수정 제안</TabsTrigger>
            <TabsTrigger value="reports">신고 관리</TabsTrigger>
            <TabsTrigger value="users">사용자 관리</TabsTrigger>
          </TabsList>

          <TabsContent value="data" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>데이터 수집</CardTitle>
                <CardDescription>
                  VWorld API를 통해 전국 전통시장 데이터를 수집합니다
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-4 p-4 border rounded-lg">
                  <Database className="h-8 w-8 text-green-600 flex-shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">VWorld 전체 데이터 수집</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      전국 17개 시도의 모든 전통시장 데이터를 수집합니다.
                      이미 등록된 시장은 자동으로 업데이트됩니다.
                    </p>
                    <div className="bg-yellow-50 border border-yellow-200 rounded p-3 mb-3">
                      <p className="text-sm text-yellow-800">
                        <AlertCircle className="inline h-4 w-4 mr-1" />
                        이 작업은 시간이 오래 걸릴 수 있습니다 (예상: 30분~1시간)
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button className="bg-green-600 hover:bg-green-700">
                        <Download className="h-4 w-4 mr-2" />
                        전체 데이터 수집 시작
                      </Button>
                      <Button variant="outline">
                        수집 로그 확인
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 border rounded-lg">
                  <FileText className="h-8 w-8 text-blue-600 flex-shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">데이터 검증</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      수집된 데이터의 정확도를 확인하고 수정이 필요한 항목을 찾습니다.
                    </p>
                    <Button variant="outline">
                      <AlertCircle className="h-4 w-4 mr-2" />
                      검증이 필요한 시장 (0개)
                    </Button>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 border rounded-lg">
                  <TrendingUp className="h-8 w-8 text-purple-600 flex-shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">통계</h3>
                    <div className="grid grid-cols-2 gap-4 mt-3">
                      <div>
                        <p className="text-sm text-gray-600">상설시장</p>
                        <p className="text-2xl font-bold">9</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">오일장</p>
                        <p className="text-2xl font-bold">3</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">최근 업데이트</p>
                        <p className="text-sm font-medium">오늘</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">검증 필요</p>
                        <p className="text-2xl font-bold">0</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="revisions">
            <Card>
              <CardHeader>
                <CardTitle>수정 제안 관리</CardTitle>
                <CardDescription>
                  사용자들이 제안한 시장 정보 수정 내역을 검토합니다
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-gray-500">
                  <FileText className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                  <p>검토 대기 중인 수정 제안이 없습니다</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle>신고 관리</CardTitle>
                <CardDescription>
                  사용자들이 신고한 게시글과 댓글을 검토합니다
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-gray-500">
                  <AlertCircle className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                  <p>처리 대기 중인 신고가 없습니다</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>사용자 관리</CardTitle>
                <CardDescription>
                  가입 사용자 및 활동 내역을 확인합니다
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-gray-500">
                  <Users className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                  <p>등록된 사용자가 없습니다</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
