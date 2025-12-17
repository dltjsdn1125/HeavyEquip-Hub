import { Layout } from "@/components/layout";
import { POSTS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { MessageSquare, ThumbsUp, Eye, Search, Edit3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function CommunityPage() {
  return (
    <Layout>
      <div className="bg-slate-50 min-h-screen pb-16">
        <div className="bg-white border-b border-border py-8 mb-8">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex justify-between items-end">
              <div>
                <h1 className="text-3xl font-heading font-bold text-slate-900">커뮤니티</h1>
                <p className="text-slate-500 mt-2">중장비 정보 공유와 시세 토론의 장</p>
              </div>
              <Button className="gap-2 font-bold">
                <Edit3 className="w-4 h-4" /> 글쓰기
              </Button>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="w-full lg:w-64 shrink-0 space-y-4">
              <Card>
                <CardContent className="p-4 space-y-2">
                  <Button variant="ghost" className="w-full justify-start font-bold bg-slate-100 text-primary">전체글</Button>
                  <Button variant="ghost" className="w-full justify-start text-slate-600">자유게시판</Button>
                  <Button variant="ghost" className="w-full justify-start text-slate-600">시세문의</Button>
                  <Button variant="ghost" className="w-full justify-start text-slate-600">정비/부품</Button>
                  <Button variant="ghost" className="w-full justify-start text-slate-600">구인/구직</Button>
                </CardContent>
              </Card>

              <div className="bg-white p-4 rounded-lg border border-border">
                <h3 className="font-bold mb-3 text-sm">인기 태그</h3>
                <div className="flex flex-wrap gap-2">
                  {["#굴삭기", "#6W", "#현대", "#유압펌프", "#요소수", "#단가표"].map(tag => (
                    <Badge key={tag} variant="secondary" className="cursor-pointer hover:bg-slate-200">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Board */}
            <div className="flex-1 space-y-4">
              <div className="flex gap-2 mb-4">
                <Input placeholder="검색어를 입력하세요" className="bg-white" />
                <Button variant="outline"><Search className="w-4 h-4" /></Button>
              </div>

              {/* Post List */}
              <div className="space-y-4">
                {POSTS.map((post) => (
                  <Card key={post.id} className="hover:border-primary/50 transition-colors cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="bg-slate-50">{post.tag}</Badge>
                            <span className="text-xs text-slate-400">{post.date}</span>
                          </div>
                          <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary">{post.title}</h3>
                          <div className="text-sm text-slate-500">작성자: {post.author}</div>
                        </div>
                        <div className="flex items-center gap-4 text-slate-400 text-sm">
                           <div className="flex items-center gap-1">
                             <Eye className="w-4 h-4" /> {post.views}
                           </div>
                           <div className="flex items-center gap-1">
                             <ThumbsUp className="w-4 h-4" /> 0
                           </div>
                           <div className="flex items-center gap-1 text-primary">
                             <MessageSquare className="w-4 h-4" /> {post.comments}
                           </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                
                {/* Duplicate for visual fill */}
                {[1, 2, 3, 4].map((i) => (
                   <Card key={`dup-${i}`} className="hover:border-primary/50 transition-colors cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="bg-slate-50">자유</Badge>
                            <span className="text-xs text-slate-400">2024-12-10</span>
                          </div>
                          <h3 className="text-lg font-bold text-slate-900 mb-2">굴삭기 자격증 실기 팁 공유합니다.</h3>
                          <div className="text-sm text-slate-500">작성자: 김기사</div>
                        </div>
                        <div className="flex items-center gap-4 text-slate-400 text-sm">
                           <div className="flex items-center gap-1"><Eye className="w-4 h-4" /> 520</div>
                           <div className="flex items-center gap-1"><ThumbsUp className="w-4 h-4" /> 12</div>
                           <div className="flex items-center gap-1 text-primary"><MessageSquare className="w-4 h-4" /> 8</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="flex justify-center pt-8">
                 <Button variant="outline">더보기</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
