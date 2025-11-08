'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowLeft, MessageSquare, Eye, Heart, TrendingUp, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { ko } from 'date-fns/locale';

interface Post {
  id: string;
  title: string;
  content: string;
  tag: string;
  isTradePost: boolean;
  tradePrice?: number;
  tradeStatus?: string;
  viewCount: number;
  likeCount: number;
  createdAt: string;
  author: {
    id: string;
    name?: string;
    image?: string;
  };
  _count: {
    comments: number;
  };
}

export default function CommunityPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentTag, setCurrentTag] = useState('all');

  useEffect(() => {
    fetchPosts(currentTag);
  }, [currentTag]);

  const fetchPosts = async (tag: string) => {
    try {
      setLoading(true);
      const params = new URLSearchParams({ limit: '20' });
      if (tag !== 'all') {
        params.append('tag', tag);
      }
      const response = await fetch(`/api/posts?${params}`);
      const data = await response.json();
      setPosts(data.posts || []);
    } catch (error) {
      console.error('Failed to fetch posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTagLabel = (tag: string) => {
    const tagMap: Record<string, string> = {
      all: '전체',
      info: '정보',
      review: '후기',
      question: '질문',
      trade: '거래',
    };
    return tagMap[tag] || tag;
  };

  const getTagColor = (tag: string) => {
    const colorMap: Record<string, string> = {
      info: 'bg-blue-100 text-blue-700',
      review: 'bg-purple-100 text-purple-700',
      question: 'bg-orange-100 text-orange-700',
      trade: 'bg-green-100 text-green-700',
    };
    return colorMap[tag] || 'bg-gray-100 text-gray-700';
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
            <h1 className="text-xl font-bold text-green-700">커뮤니티</h1>
            <Button className="bg-green-600 hover:bg-green-700">
              글쓰기
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 max-w-4xl">
        <Tabs value={currentTag} onValueChange={setCurrentTag} className="mb-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="all">전체</TabsTrigger>
            <TabsTrigger value="info">정보</TabsTrigger>
            <TabsTrigger value="review">후기</TabsTrigger>
            <TabsTrigger value="question">질문</TabsTrigger>
            <TabsTrigger value="trade">거래</TabsTrigger>
          </TabsList>
        </Tabs>

        {loading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <Card>
            <CardContent className="py-16 text-center">
              <MessageSquare className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                아직 작성된 게시글이 없습니다
              </h3>
              <p className="text-gray-500 mb-4">
                첫 번째 게시글을 작성해보세요!
              </p>
              <Button className="bg-green-600 hover:bg-green-700">
                글쓰기
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <Link key={post.id} href={`/community/${post.id}`}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Badge className={getTagColor(post.tag)}>
                          {getTagLabel(post.tag)}
                        </Badge>
                        {post.isTradePost && post.tradeStatus && (
                          <Badge
                            variant={post.tradeStatus === 'available' ? 'default' : 'secondary'}
                            className={
                              post.tradeStatus === 'available'
                                ? 'bg-green-600'
                                : 'bg-gray-500'
                            }
                          >
                            {post.tradeStatus === 'available' ? '거래가능' : '거래완료'}
                          </Badge>
                        )}
                      </div>
                      {post.isTradePost && post.tradePrice && (
                        <span className="font-bold text-green-600">
                          {post.tradePrice.toLocaleString()}원
                        </span>
                      )}
                    </div>
                    <CardTitle className="text-lg line-clamp-1">{post.title}</CardTitle>
                    <CardDescription className="line-clamp-2 mt-2">
                      {post.content}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={post.author.image} />
                          <AvatarFallback>
                            {post.author.name?.charAt(0) || 'U'}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-gray-600">
                          {post.author.name || '익명'}
                        </span>
                        <span className="text-xs text-gray-400">
                          {formatDistanceToNow(new Date(post.createdAt), {
                            addSuffix: true,
                            locale: ko,
                          })}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <Eye className="h-4 w-4" />
                          <span>{post.viewCount}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageSquare className="h-4 w-4" />
                          <span>{post._count.comments}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Heart className="h-4 w-4" />
                          <span>{post.likeCount}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
