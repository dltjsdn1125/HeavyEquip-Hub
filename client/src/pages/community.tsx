import { Layout } from "@/components/layout";
import { POSTS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { MessageSquare, ThumbsUp, Eye, Search, Edit3, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";

export default function CommunityPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();
  const [isWriteOpen, setIsWriteOpen] = useState(false);
  
  // State for Post Detail Modal
  const [selectedPost, setSelectedPost] = useState<typeof POSTS[0] | null>(null);

  const filteredPosts = POSTS.filter(post => {
    const matchesCategory = activeCategory === "all" || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = [
    { id: "all", label: "전체글" },
    { id: "free", label: "자유게시판" },
    { id: "price", label: "시세문의" },
    { id: "maintenance", label: "정비/부품" },
    { id: "jobs", label: "구인/구직" },
    { id: "notice", label: "공지사항" },
  ];

  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault();
    setIsWriteOpen(false);
    toast({
      title: "게시글 등록 완료",
      description: "새로운 글이 등록되었습니다.",
    });
  };
  
  const handleTagClick = (tag: string) => {
      // Clean tag string if it has hash
      const cleanTag = tag.replace('#', '');
      setSearchQuery(cleanTag);
      toast({
          title: "태그 검색",
          description: `'${cleanTag}' 태그로 검색되었습니다.`
      });
  };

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
              
              <Dialog open={isWriteOpen} onOpenChange={setIsWriteOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2 font-bold">
                    <Edit3 className="w-4 h-4" /> 글쓰기
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[600px]">
                  <DialogHeader>
                    <DialogTitle>새 게시글 작성</DialogTitle>
                    <DialogDescription>
                      커뮤니티 가이드라인을 준수하여 글을 작성해주세요.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmitPost} className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="category">카테고리</Label>
                      <Select defaultValue="free">
                        <SelectTrigger>
                          <SelectValue placeholder="카테고리 선택" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="free">자유게시판</SelectItem>
                          <SelectItem value="price">시세문의</SelectItem>
                          <SelectItem value="maintenance">정비/부품</SelectItem>
                          <SelectItem value="jobs">구인/구직</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="title">제목</Label>
                      <Input id="title" placeholder="제목을 입력하세요" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="content">내용</Label>
                      <Textarea id="content" placeholder="내용을 입력하세요" className="min-h-[200px]" required />
                    </div>
                    <DialogFooter>
                      <Button type="submit" className="font-bold">등록하기</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="w-full lg:w-64 shrink-0 space-y-4">
              <Card>
                <CardContent className="p-4 space-y-2">
                  {categories.map((cat) => (
                    <Button
                      key={cat.id}
                      variant="ghost"
                      onClick={() => setActiveCategory(cat.id)}
                      className={cn(
                        "w-full justify-start font-medium",
                        activeCategory === cat.id 
                          ? "bg-slate-100 text-primary font-bold" 
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                      )}
                    >
                      {cat.label}
                    </Button>
                  ))}
                </CardContent>
              </Card>

              <div className="bg-white p-4 rounded-lg border border-border">
                <h3 className="font-bold mb-3 text-sm">인기 태그</h3>
                <div className="flex flex-wrap gap-2">
                  {["#굴삭기", "#6W", "#현대", "#유압펌프", "#요소수", "#단가표"].map(tag => (
                    <Badge key={tag} variant="secondary" className="cursor-pointer hover:bg-slate-200 transition-colors" onClick={() => handleTagClick(tag)}>
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Board */}
            <div className="flex-1 space-y-4">
              <div className="flex gap-2 mb-4">
                <Input 
                  placeholder="검색어를 입력하세요" 
                  className="bg-white" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Button variant="outline"><Search className="w-4 h-4" /></Button>
              </div>

              {/* Post List */}
              <div className="space-y-4">
                {filteredPosts.length > 0 ? (
                  filteredPosts.map((post) => (
                    <Card key={post.id} className="hover:border-primary/50 transition-colors cursor-pointer group" onClick={() => setSelectedPost(post)}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1 min-w-0 mr-4">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline" className="bg-slate-50 shrink-0">{post.tag}</Badge>
                              <span className="text-xs text-slate-400">{post.date}</span>
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary truncate">{post.title}</h3>
                            <div className="text-sm text-slate-500">작성자: {post.author}</div>
                          </div>
                          <div className="flex items-center gap-4 text-slate-400 text-sm shrink-0">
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
                  ))
                ) : (
                  <div className="text-center py-12 bg-white rounded-lg border border-dashed border-slate-300">
                    <p className="text-slate-500">검색 결과가 없습니다.</p>
                  </div>
                )}
              </div>

              <div className="flex justify-center pt-8">
                 <Button variant="outline">더보기</Button>
              </div>
            </div>
          </div>
        </div>

        {/* Post Detail Dialog (Mock) */}
        <Dialog open={!!selectedPost} onOpenChange={(open) => !open && setSelectedPost(null)}>
            <DialogContent className="sm:max-w-[700px] h-[80vh] flex flex-col p-0 gap-0 overflow-hidden">
                {selectedPost && (
                    <>
                        <DialogHeader className="p-6 pb-2 border-b">
                             <div className="flex items-center gap-2 mb-2">
                                <Badge variant="outline" className="bg-slate-50">{selectedPost.tag}</Badge>
                                <span className="text-xs text-slate-500">{selectedPost.date}</span>
                            </div>
                            <DialogTitle className="text-xl leading-snug">{selectedPost.title}</DialogTitle>
                            <DialogDescription className="flex justify-between items-center mt-2">
                                <span>작성자: {selectedPost.author}</span>
                                <span className="flex items-center gap-4 text-xs">
                                    <span className="flex items-center gap-1"><Eye className="w-3 h-3"/> {selectedPost.views}</span>
                                    <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3"/> {selectedPost.comments}</span>
                                </span>
                            </DialogDescription>
                        </DialogHeader>
                        
                        <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50">
                            <div className="prose max-w-none mb-12">
                                <p>안녕하세요, {selectedPost.author}입니다.</p>
                                <p>이 게시글은 커뮤니티 기능 테스트를 위한 목업 데이터입니다.</p>
                                <p>실제 서비스에서는 사용자가 작성한 본문 내용이 이곳에 표시됩니다.</p>
                                <br />
                                <p>중장비 거래나 정보 공유에 대해 궁금한 점이 있으시면 댓글로 남겨주세요.</p>
                                <p>감사합니다.</p>
                            </div>

                            <Separator className="my-8" />

                            {/* Comments Mock */}
                            <div className="space-y-6">
                                <h4 className="font-bold text-sm">댓글 {selectedPost.comments}개</h4>
                                <div className="space-y-4">
                                    {[...Array(selectedPost.comments > 3 ? 3 : selectedPost.comments)].map((_, i) => (
                                        <div key={i} className="flex gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-500">
                                                U{i+1}
                                            </div>
                                            <div className="flex-1 bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                                                <div className="flex justify-between items-center mb-1">
                                                    <span className="text-sm font-bold">사용자{i+1}</span>
                                                    <span className="text-xs text-slate-400">1시간 전</span>
                                                </div>
                                                <p className="text-sm text-slate-600">좋은 정보 감사합니다! 도움이 많이 되네요.</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex gap-2 mt-4">
                                    <Input placeholder="댓글을 입력하세요..." />
                                    <Button size="sm">등록</Button>
                                </div>
                            </div>
                        </div>

                        <DialogFooter className="p-4 border-t bg-white">
                            <div className="flex w-full justify-between items-center">
                                <Button variant="ghost" size="sm" className="text-slate-500" onClick={() => toast({ title: "신고 접수", description: "게시글을 신고하였습니다." })}>
                                    <span className="text-xs">신고하기</span>
                                </Button>
                                <div className="flex gap-2">
                                    <Button variant="outline" onClick={() => setSelectedPost(null)}>닫기</Button>
                                    <Button className="gap-2" onClick={() => toast({ title: "좋아요", description: "이 글을 추천했습니다." })}>
                                        <ThumbsUp className="w-4 h-4" /> 추천
                                    </Button>
                                </div>
                            </div>
                        </DialogFooter>
                    </>
                )}
            </DialogContent>
        </Dialog>

      </div>
    </Layout>
  );
}
