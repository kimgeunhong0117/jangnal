'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, MessageSquare, Eye, Heart, MoreVertical } from 'lucide-react';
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
  comments?: Comment[];
}

interface Comment {
  id: string;
  content: string;
  createdAt: string;
  author: {
    id: string;
    name?: string;
    image?: string;
  };
}

export default function PostDetailPage() {
  const params = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    if (params.id) {
      fetchPost();
    }
  }, [params.id]);

  const fetchPost = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/posts/${params.id}`);
      const data = await response.json();
      setPost(data.post);
    } catch (error) {
      console.error('Failed to fetch post:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCommentSubmit = async () => {
    if (!commentText.trim()) return;

    try {
      const response = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: commentText,
          postId: params.id,
        }),
      });

      if (response.ok) {
        setCommentText('');
        fetchPost();
      }
    } catch (error) {
      console.error('Failed to submit comment:', error);
    }
  };

  const getTagLabel = (tag: string) => {
    const tagMap: Record<string, string> = {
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

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-700 mb-2">게시글을 찾을 수 없습니다</h2>
          <Link href="/community">
            <Button variant="outline" className="mt-4">
              목록으로 돌아가기
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/community">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              목록으로
            </Button>
          </Link>
          <h1 className="text-xl font-bold text-green-700">게시글</h1>
          <Button variant="ghost" size="sm">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 max-w-4xl">
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <Badge className={getTagColor(post.tag)}>
                  {getTagLabel(post.tag)}
                </Badge>
                {post.isTradePost && post.tradeStatus && (
                  <Badge
                    variant={post.tradeStatus === 'available' ? 'default' : 'secondary'}
                    className={
                      post.tradeStatus === 'available' ? 'bg-green-600' : 'bg-gray-500'
                    }
                  >
                    {post.tradeStatus === 'available' ? '거래가능' : '거래완료'}
                  </Badge>
                )}
              </div>
              {post.isTradePost && post.tradePrice && (
                <span className="text-2xl font-bold text-green-600">
                  {post.tradePrice.toLocaleString()}원
                </span>
              )}
            </div>

            <h1 className="text-2xl font-bold mb-4">{post.title}</h1>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={post.author.image} />
                  <AvatarFallback>
                    {post.author.name?.charAt(0) || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium">{post.author.name || '익명'}</div>
                  <div className="text-sm text-gray-500">
                    {formatDistanceToNow(new Date(post.createdAt), {
                      addSuffix: true,
                      locale: ko,
                    })}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  <span>{post.viewCount}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MessageSquare className="h-4 w-4" />
                  <span>{post.comments?.length || 0}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="h-4 w-4" />
                  <span>{post.likeCount}</span>
                </div>
              </div>
            </div>
          </CardHeader>

          <Separator />

          <CardContent className="pt-6">
            <div className="prose max-w-none whitespace-pre-wrap">{post.content}</div>

            <div className="mt-6 flex gap-2">
              <Button variant="outline" size="sm">
                <Heart className="h-4 w-4 mr-1" />
                좋아요
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="font-semibold">
              댓글 {post.comments?.length || 0}개
            </h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 mb-6">
              {post.comments && post.comments.length > 0 ? (
                post.comments.map((comment) => (
                  <div key={comment.id} className="flex gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={comment.author.image} />
                      <AvatarFallback>
                        {comment.author.name?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">
                          {comment.author.name || '익명'}
                        </span>
                        <span className="text-xs text-gray-500">
                          {formatDistanceToNow(new Date(comment.createdAt), {
                            addSuffix: true,
                            locale: ko,
                          })}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700">{comment.content}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-500 py-8">
                  아직 댓글이 없습니다. 첫 댓글을 작성해보세요!
                </p>
              )}
            </div>

            <Separator className="my-4" />

            <div className="space-y-3">
              <Textarea
                placeholder="댓글을 입력하세요..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                rows={3}
              />
              <div className="flex justify-end">
                <Button
                  onClick={handleCommentSubmit}
                  disabled={!commentText.trim()}
                  className="bg-green-600 hover:bg-green-700"
                >
                  댓글 작성
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
