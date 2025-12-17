import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { 
  LayoutDashboard, Users, ShoppingBag, MessageSquare, 
  Settings, LogOut, Search, Bell, MoreVertical, ShieldAlert
} from "lucide-react";
import { Link } from "wouter";
import { PRODUCTS, POSTS } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { useAuth } from "@/lib/use-auth";

export default function AdminPage() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'users' | 'products' | 'reports'>('dashboard');
  const { logout } = useAuth();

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

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <p className="text-sm text-slate-500 font-medium mb-2">총 회원수</p>
                  <h3 className="text-3xl font-bold">1,240 <span className="text-sm text-green-500 font-normal">+12%</span></h3>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <p className="text-sm text-slate-500 font-medium mb-2">신규 등록 매물</p>
                  <h3 className="text-3xl font-bold">45 <span className="text-sm text-green-500 font-normal">+5%</span></h3>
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
                  <h3 className="text-3xl font-bold text-red-500">3 <span className="text-sm text-slate-400 font-normal">미처리</span></h3>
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
                    <CardTitle>신고 접수 현황</CardTitle>
                    <CardDescription>커뮤니티 및 매물 신고 내역</CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex items-start gap-4 p-4 rounded-lg bg-red-50 border border-red-100">
                        <div className="p-2 bg-white rounded-full text-red-500 shadow-sm mt-1">
                          <ShieldAlert className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-slate-800 text-sm">허위 매물 의심 신고</h4>
                          <p className="text-xs text-slate-600 mt-1">사용자 '김철수'님이 매물 #1024에 대해 신고했습니다. "가격이 너무 저렴하고 사진이 도용된 것 같습니다."</p>
                          <div className="mt-3 flex gap-2">
                             <Button onClick={handleBlock} size="sm" variant="destructive" className="h-7 text-xs">차단 처리</Button>
                             <Button onClick={handleReject} size="sm" variant="outline" className="h-7 text-xs bg-white">반려</Button>
                          </div>
                        </div>
                        <span className="text-xs text-slate-400 whitespace-nowrap">10분 전</span>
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
            <CardHeader>
              <CardTitle>전체 회원 관리</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-8 text-center text-slate-500">회원 목록이 여기에 표시됩니다. (데모)</div>
            </CardContent>
          </Card>
        );
      case 'products':
        return (
          <Card>
            <CardHeader>
              <CardTitle>전체 상품 관리</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-8 text-center text-slate-500">모든 등록 상품 목록이 여기에 표시됩니다. (데모)</div>
            </CardContent>
          </Card>
        );
      case 'reports':
        return (
          <Card>
            <CardHeader>
              <CardTitle>신고 관리</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-8 text-center text-slate-500">신고 접수 내역 전체가 표시됩니다. (데모)</div>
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
      <main className="flex-1 overflow-y-auto">
        {/* Top Bar */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8">
          <h2 className="font-bold text-lg text-slate-800">관리자 대시보드</h2>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <Input className="pl-9 w-64 h-9 bg-slate-100 border-none" placeholder="통합 검색..." />
            </div>
            <Button variant="ghost" size="icon" className="text-slate-500">
              <Bell className="w-5 h-5" />
            </Button>
            <div className="w-8 h-8 bg-slate-200 rounded-full"></div>
          </div>
        </header>

        <div className="p-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
