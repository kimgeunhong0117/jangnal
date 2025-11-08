'use client';

import { signIn } from 'next-auth/react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';

export default function SignInPage() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/';

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              홈으로
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader className="text-center">
            <div className="mb-4">
              <h1 className="text-4xl font-bold text-green-700">장날</h1>
            </div>
            <CardTitle>로그인</CardTitle>
            <CardDescription>
              전국 전통시장 오일장 정보를 확인하려면 로그인하세요
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={() => signIn('kakao', { callbackUrl })}
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900"
              size="lg"
            >
              <svg
                className="mr-2 h-5 w-5"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 3C6.477 3 2 6.477 2 10.8c0 2.794 1.84 5.25 4.608 6.656-.226.805-.735 2.595-.84 3.005-.126.488.178.482.376.35.157-.105 2.527-1.735 3.485-2.396.78.11 1.582.165 2.371.165 5.523 0 10-3.477 10-7.78S17.523 3 12 3z" />
              </svg>
              카카오로 시작하기
            </Button>

            <div className="text-center text-sm text-gray-500">
              <p>계속 진행하면 장날의</p>
              <p>
                <Link href="/terms" className="text-green-600 hover:underline">
                  이용약관
                </Link>
                {' '}및{' '}
                <Link href="/privacy" className="text-green-600 hover:underline">
                  개인정보처리방침
                </Link>
                에 동의하는 것으로 간주됩니다.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 text-center text-sm text-gray-600">
          <p>아직 계정이 없으신가요?</p>
          <p className="mt-1">카카오로 시작하기를 클릭하면 자동으로 계정이 생성됩니다.</p>
        </div>
      </div>
    </div>
  );
}
