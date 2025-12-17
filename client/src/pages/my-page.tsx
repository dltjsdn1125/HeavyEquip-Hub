import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Edit2, Trash2, Eye, TrendingUp, MoreHorizontal, PlusCircle, CheckCircle2 } from "lucide-react";
import { PRODUCTS } from "@/lib/mock-data";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function MyPage() {
  const { toast } = useToast();
  // Mocking "My Products" by taking a slice of the mock data
  const [myProducts, setMyProducts] = useState(PRODUCTS.slice(0, 3));

  const handleDelete = (id: string) => {
    if (confirm("정말로 이 매물을 삭제하시겠습니까?")) {
      setMyProducts(prev => prev.filter(p => p.id !== id));
      toast({
        title: "삭제 완료",
        description: "매물이 삭제되었습니다.",
      });
    }
  };

  const handleEdit = () => {
    toast({
      title: "수정 페이지 이동",
      description: "매물 수정 페이지로 이동합니다. (데모)",
    });
  };

  return (
    <Layout>
      <div className="bg-slate-50 min-h-screen pb-16">
        <div className="bg-white border-b border-border py-8 mb-8">
          <div className="container mx-auto px-4 max-w-7xl flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-heading font-bold text-slate-900">마이 페이지</h1>
              <p className="text-slate-500 mt-2">내 정보와 등록한 매물을 관리하세요.</p>
            </div>
            <Link href="/sell">
              <Button className="gap-2 font-bold">
                <PlusCircle className="w-4 h-4" /> 매물 등록하기
              </Button>
            </Link>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Profile Card */}
            <Card className="lg:col-span-1 h-fit border-border">
              <CardContent className="p-6 text-center">
                <div className="w-24 h-24 bg-slate-200 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-slate-500">
                  김
                </div>
                <h2 className="text-xl font-bold mb-1">김철수</h2>
                <Badge variant="outline" className="mb-4 bg-blue-50 text-blue-600 border-blue-200">개인 판매자</Badge>
                
                <div className="text-sm text-slate-500 space-y-2 mb-6 text-left p-4 bg-slate-50 rounded-lg">
                  <div className="flex justify-between">
                    <span>이메일</span>
                    <span className="font-medium text-slate-900">user@example.com</span>
                  </div>
                  <div className="flex justify-between">
                    <span>연락처</span>
                    <span className="font-medium text-slate-900">010-1234-5678</span>
                  </div>
                  <div className="flex justify-between">
                    <span>가입일</span>
                    <span className="font-medium text-slate-900">2024.12.01</span>
                  </div>
                </div>

                <Button variant="outline" className="w-full">프로필 수정</Button>
              </CardContent>
            </Card>

            {/* Main Content Area */}
            <div className="lg:col-span-3 space-y-6">
              
              {/* Stats Overview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-full text-primary">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">판매 중인 매물</p>
                      <h3 className="text-2xl font-bold">3건</h3>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="p-3 bg-green-100 rounded-full text-green-600">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">거래 완료</p>
                      <h3 className="text-2xl font-bold">12건</h3>
                    </div>
                  </CardContent>
                </Card>
                 <Card>
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="p-3 bg-slate-100 rounded-full text-slate-600">
                      <Eye className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">총 조회수</p>
                      <h3 className="text-2xl font-bold">1,450</h3>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Management Tabs */}
              <Card>
                <CardHeader>
                  <CardTitle>내 매물 관리</CardTitle>
                  <CardDescription>등록한 매물의 상태를 변경하거나 수정/삭제할 수 있습니다.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="selling">
                    <TabsList className="mb-4">
                      <TabsTrigger value="selling">판매 중</TabsTrigger>
                      <TabsTrigger value="sold">판매 완료</TabsTrigger>
                      <TabsTrigger value="hidden">숨김</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="selling">
                      <div className="rounded-md border border-slate-200">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead className="w-[100px]">이미지</TableHead>
                              <TableHead>상품 정보</TableHead>
                              <TableHead>가격</TableHead>
                              <TableHead>등록일</TableHead>
                              <TableHead className="text-right">관리</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {myProducts.map((product) => (
                              <TableRow key={product.id}>
                                <TableCell>
                                  <img src={product.imageUrl} className="w-16 h-12 object-cover rounded bg-slate-100" />
                                </TableCell>
                                <TableCell>
                                  <div className="font-bold text-slate-900">{product.modelName}</div>
                                  <div className="text-xs text-slate-500">{product.manufacturer} · {product.year}년식</div>
                                </TableCell>
                                <TableCell>
                                  <div className="font-bold">{product.price.toLocaleString()}만</div>
                                </TableCell>
                                <TableCell className="text-slate-500 text-sm">2024.12.10</TableCell>
                                <TableCell className="text-right">
                                  <div className="flex justify-end gap-2">
                                    <Button onClick={handleEdit} variant="outline" size="icon" className="h-8 w-8 text-slate-500 hover:text-primary">
                                      <Edit2 className="w-4 h-4" />
                                    </Button>
                                    <Button onClick={() => handleDelete(product.id)} variant="outline" size="icon" className="h-8 w-8 text-slate-500 hover:text-red-500 hover:bg-red-50">
                                      <Trash2 className="w-4 h-4" />
                                    </Button>
                                  </div>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="sold">
                      <div className="p-8 text-center text-slate-500 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                        판매 완료된 내역이 없습니다.
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
