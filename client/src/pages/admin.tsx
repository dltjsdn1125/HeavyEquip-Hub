import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { 
  LayoutDashboard, Users, ShoppingBag, MessageSquare, 
  Settings, LogOut, Search, Bell, MoreVertical, ShieldAlert,
  Ban, CheckCircle, XCircle
} from "lucide-react";
import { Link } from "wouter";
import { PRODUCTS, POSTS } from "@/lib/mock-data";
import { USERS, REPORTS } from "@/lib/admin-data";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { useAuth } from "@/lib/use-auth";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function AdminPage() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'users' | 'products' | 'reports'>('dashboard');
  const { logout } = useAuth();
  const [selectedUser, setSelectedUser] = useState<typeof USERS[0] | null>(null);

  const handleBlock = () => {
    toast({
      title: "차단 완료",
      description: "해당 사용자를 차단했습니다.",
      variant: "destructive",
    });
  };

  const handleReject = () => {
     toast({
      title: "반려 완료",
      description: "신고 내역을 반려 처리했습니다.",
    });
  };

  const handleResolveReport = (id: string) => {
      toast({
          title: "처리 완료",
          description: "신고 건이 정상적으로 처리되었습니다.",
      });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <p className="text-sm text-slate-500 font-medium mb-2">총 회원수</p>
                  <h3 className="text-3xl font-bold">{USERS.length.toLocaleString()} <span className="text-sm text-green-500 font-normal">+12%</span></h3>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <p className="text-sm text-slate-500 font-medium mb-2">신규 등록 매물</p>
                  <h3 className="text-3xl font-bold">{PRODUCTS.length} <span className="text-sm text-green-500 font-normal">+5%</span></h3>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <p className="text-sm text-slate-500 font-medium mb-2">거래 완료</p>
                  <h3 className="text-3xl font-bold">128 <span className="text-sm text-slate-400 font-normal">이번 달</span></h3>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <p className="text-sm text-slate-500 font-medium mb-2">신고 접수</p>
                  <h3 className="text-3xl font-bold text-red-500">{REPORTS.filter(r => r.status === 'pending').length} <span className="text-sm text-slate-400 font-normal">미처리</span></h3>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>최근 등록 상품</CardTitle>
                    <CardDescription>검수 대기중인 상품 목록입니다.</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setActiveTab('products')}>전체보기</Button>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>상품명</TableHead>
                        <TableHead>판매자</TableHead>
                        <TableHead>상태</TableHead>
                        <TableHead className="text-right">관리</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {PRODUCTS.slice(0, 5).map((p) => (
                        <TableRow key={p.id}>
                          <TableCell className="font-medium">{p.modelName}</TableCell>
                          <TableCell>{p.seller.name}</TableCell>
                          <TableCell>
                            <Badge variant="secondary" className="bg-green-100 text-green-700">판매중</Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon" className="h-8 w-8"><MoreVertical className="w-4 h-4" /></Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

               <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>최근 신고 접수</CardTitle>
                    <CardDescription>미처리된 신고 내역입니다.</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setActiveTab('reports')}>전체보기</Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {REPORTS.slice(0, 3).map((report) => (
                      <div key={report.id} className="flex items-start gap-4 p-4 rounded-lg bg-red-50 border border-red-100">
                        <div className="p-2 bg-white rounded-full text-red-500 shadow-sm mt-1">
                          <ShieldAlert className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-slate-800 text-sm">{report.reason}</h4>
                          <p className="text-xs text-slate-600 mt-1">신고자: {report.reporter} | 대상: {report.targetType} #{report.targetId}</p>
                          <div className="mt-3 flex gap-2">
                             <Button onClick={handleBlock} size="sm" variant="destructive" className="h-7 text-xs">차단</Button>
                             <Button onClick={handleReject} size="sm" variant="outline" className="h-7 text-xs bg-white">반려</Button>
                          </div>
                        </div>
                        <span className="text-xs text-slate-400 whitespace-nowrap">{report.date}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );
      case 'users':
        return (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>전체 회원 관리</CardTitle>
                <CardDescription>가입된 모든 회원의 정보를 조회하고 관리합니다.</CardDescription>
              </div>
              <div className="flex gap-2">
                  <Input placeholder="이름, 이메일 검색" className="w-64" />
                  <Button variant="outline"><Search className="w-4 h-4" /></Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>이름</TableHead>
                    <TableHead>구분</TableHead>
                    <TableHead>이메일/연락처</TableHead>
                    <TableHead>가입일</TableHead>
                    <TableHead>상태</TableHead>
                    <TableHead>신고누적</TableHead>
                    <TableHead className="text-right">관리</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {USERS.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={user.type === 'dealer' ? "bg-blue-50 text-blue-700 border-blue-200" : ""}>
                            {user.type === 'dealer' ? '전문딜러' : '개인'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">{user.email}</div>
                        <div className="text-xs text-slate-500">{user.phone}</div>
                      </TableCell>
                      <TableCell>{user.joinDate}</TableCell>
                      <TableCell>
                         {user.status === 'active' ? (
                             <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-none">정상</Badge>
                         ) : (
                             <Badge variant="destructive">정지</Badge>
                         )}
                      </TableCell>
                      <TableCell>
                          {user.reportCount > 0 ? (
                              <span className="text-red-500 font-bold">{user.reportCount}회</span>
                          ) : (
                              <span className="text-slate-400">-</span>
                          )}
                      </TableCell>
                      <TableCell className="text-right">
                         <Dialog>
                             <DialogTrigger asChild>
                                <Button variant="ghost" size="sm" onClick={() => setSelectedUser(user)}>상세</Button>
                             </DialogTrigger>
                             <DialogContent>
                                 <DialogHeader>
                                     <DialogTitle>회원 상세 정보</DialogTitle>
                                 </DialogHeader>
                                 <div className="space-y-4 py-4">
                                     <div className="grid grid-cols-2 gap-4">
                                         <div>
                                             <div className="text-sm text-slate-500">이름</div>
                                             <div className="font-bold">{user.name}</div>
                                         </div>
                                         <div>
                                             <div className="text-sm text-slate-500">회원 유형</div>
                                             <div>{user.type === 'dealer' ? '전문 딜러' : '개인 판매자'}</div>
                                         </div>
                                         <div>
                                             <div className="text-sm text-slate-500">연락처</div>
                                             <div>{user.phone}</div>
                                         </div>
                                         <div>
                                             <div className="text-sm text-slate-500">이메일</div>
                                             <div>{user.email}</div>
                                         </div>
                                     </div>
                                     <div className="bg-slate-50 p-4 rounded-lg">
                                         <div className="text-sm font-bold mb-2">관리자 메모</div>
                                         <Input placeholder="특이사항을 입력하세요" />
                                     </div>
                                 </div>
                                 <DialogFooter>
                                     {user.status === 'active' ? (
                                         <Button variant="destructive" onClick={handleBlock}>계정 정지</Button>
                                     ) : (
                                         <Button variant="outline" className="border-green-500 text-green-600 hover:bg-green-50">정지 해제</Button>
                                     )}
                                     <Button>저장</Button>
                                 </DialogFooter>
                             </DialogContent>
                         </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        );
      case 'products':
        return (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>전체 상품 관리</CardTitle>
                <CardDescription>등록된 모든 매물을 관리합니다.</CardDescription>
              </div>
              <div className="flex gap-2">
                  <Select defaultValue="all">
                      <SelectTrigger className="w-[120px]">
                          <SelectValue placeholder="상태" />
                      </SelectTrigger>
                      <SelectContent>
                          <SelectItem value="all">전체</SelectItem>
                          <SelectItem value="active">판매중</SelectItem>
                          <SelectItem value="sold">판매완료</SelectItem>
                      </SelectContent>
                  </Select>
                  <Input placeholder="모델명 검색" className="w-64" />
                  <Button variant="outline"><Search className="w-4 h-4" /></Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>이미지</TableHead>
                    <TableHead>상품정보</TableHead>
                    <TableHead>가격</TableHead>
                    <TableHead>판매자</TableHead>
                    <TableHead>등록일</TableHead>
                    <TableHead className="text-right">관리</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                   {PRODUCTS.map((product) => (
                       <TableRow key={product.id}>
                           <TableCell>
                               <img src={product.imageUrl} className="w-12 h-12 rounded object-cover bg-slate-100" />
                           </TableCell>
                           <TableCell>
                               <div className="font-bold">{product.modelName}</div>
                               <div className="text-xs text-slate-500">{product.manufacturer} | {product.year}년식</div>
                           </TableCell>
                           <TableCell>{product.price.toLocaleString()}만원</TableCell>
                           <TableCell>{product.seller.name}</TableCell>
                           <TableCell>2024-12-17</TableCell>
                           <TableCell className="text-right">
                               <Button variant="ghost" size="sm" className="text-red-500 hover:bg-red-50 hover:text-red-600">삭제</Button>
                           </TableCell>
                       </TableRow>
                   ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        );
      case 'reports':
        return (
          <Card>
             <CardHeader>
              <CardTitle>신고 관리</CardTitle>
              <CardDescription>접수된 모든 신고 내역입니다.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>접수일</TableHead>
                        <TableHead>사유</TableHead>
                        <TableHead>대상</TableHead>
                        <TableHead>신고자</TableHead>
                        <TableHead>상태</TableHead>
                        <TableHead className="text-right">처리</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                        {REPORTS.map((report) => (
                            <TableRow key={report.id}>
                                <TableCell>{report.date}</TableCell>
                                <TableCell className="font-medium">{report.reason}</TableCell>
                                <TableCell>
                                    <Badge variant="outline">{report.targetType}</Badge>
                                </TableCell>
                                <TableCell>{report.reporter}</TableCell>
                                <TableCell>
                                    {report.status === 'pending' ? (
                                        <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">대기중</Badge>
                                    ) : (
                                        <Badge variant="outline" className="bg-gray-100 text-gray-500 border-gray-200">처리완료</Badge>
                                    )}
                                </TableCell>
                                <TableCell className="text-right">
                                    {report.status === 'pending' && (
                                        <div className="flex justify-end gap-2">
                                            <Button size="sm" variant="outline" onClick={() => handleResolveReport(report.id)}>처리</Button>
                                        </div>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                 </Table>
            </CardContent>
          </Card>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white shrink-0 hidden md:block">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="bg-primary w-8 h-8 rounded flex items-center justify-center">
               <span className="font-heading font-bold text-slate-900 text-lg">H</span>
            </div>
            <span className="font-heading font-bold text-xl tracking-tight">Admin</span>
          </div>
        </div>
        <nav className="p-4 space-y-2">
          <Button 
            variant="ghost" 
            className={`w-full justify-start gap-3 ${activeTab === 'dashboard' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard className="w-5 h-5" /> 대시보드
          </Button>
          <Button 
            variant="ghost" 
            className={`w-full justify-start gap-3 ${activeTab === 'users' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
            onClick={() => setActiveTab('users')}
          >
            <Users className="w-5 h-5" /> 회원 관리
          </Button>
          <Button 
            variant="ghost" 
            className={`w-full justify-start gap-3 ${activeTab === 'products' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
            onClick={() => setActiveTab('products')}
          >
            <ShoppingBag className="w-5 h-5" /> 상품 관리
          </Button>
          <Button 
            variant="ghost" 
            className={`w-full justify-start gap-3 ${activeTab === 'reports' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
            onClick={() => setActiveTab('reports')}
          >
            <MessageSquare className="w-5 h-5" /> 게시판/신고
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 text-slate-400 hover:text-white hover:bg-slate-800">
            <Settings className="w-5 h-5" /> 설정
          </Button>
        </nav>
        <div className="absolute bottom-4 left-4 right-4">
          <Link href="/">
             <Button variant="destructive" className="w-full gap-2" onClick={() => logout()}>
               <LogOut className="w-4 h-4" /> 나가기
             </Button>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-screen">
        {/* Top Bar */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm">
          <h2 className="font-bold text-lg text-slate-800">
              {activeTab === 'dashboard' && '관리자 대시보드'}
              {activeTab === 'users' && '회원 관리'}
              {activeTab === 'products' && '상품 관리'}
              {activeTab === 'reports' && '신고 및 게시판 관리'}
          </h2>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <Input className="pl-9 w-64 h-9 bg-slate-100 border-none" placeholder="통합 검색..." />
            </div>
            <Button variant="ghost" size="icon" className="text-slate-500 relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </Button>
            <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-500">A</div>
          </div>
        </header>

        <div className="p-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
