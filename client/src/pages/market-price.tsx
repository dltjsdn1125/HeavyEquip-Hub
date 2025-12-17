import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus, Info } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";

// Mock Market Price Data
const MARKET_PRICES = [
  { id: 1, model: "Hyundai HX300A", year: "2022", avgPrice: 14500, trend: "up", change: 50, recent: 14550 },
  { id: 2, model: "Doosan DX140W-5K", year: "2019", avgPrice: 8200, trend: "down", change: -100, recent: 8100 },
  { id: 3, model: "Volvo EC60E", year: "2020", avgPrice: 4800, trend: "stable", change: 0, recent: 4800 },
  { id: 4, model: "Doosan DX55-5K", year: "2018", avgPrice: 3500, trend: "down", change: -50, recent: 3450 },
  { id: 5, model: "Hyundai R140W", year: "2015", avgPrice: 5500, trend: "up", change: 100, recent: 5600 },
  { id: 6, model: "Volvo EC300E", year: "2021", avgPrice: 18000, trend: "stable", change: 0, recent: 18000 },
  { id: 7, model: "Hyundai HX60", year: "2023", avgPrice: 6200, trend: "up", change: 200, recent: 6400 },
  { id: 8, model: "Doosan DX300LC", year: "2018", avgPrice: 11000, trend: "down", change: -300, recent: 10700 },
];

export default function MarketPricePage() {
  const [selectedPrice, setSelectedPrice] = useState<typeof MARKET_PRICES[0] | null>(null);
  const { toast } = useToast();

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <TrendingUp className="w-4 h-4 text-red-500" />;
      case "down": return <TrendingDown className="w-4 h-4 text-blue-500" />;
      default: return <Minus className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <Layout>
      <div className="bg-slate-50 min-h-screen pb-16">
        <div className="bg-white border-b border-border py-8 mb-8">
          <div className="container mx-auto px-4 max-w-7xl">
            <h1 className="text-3xl font-heading font-bold text-slate-900">중장비 시세 정보</h1>
            <p className="text-slate-500 mt-2">최근 거래 데이터를 기반으로 한 모델별 평균 시세입니다.</p>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
             {/* Info Card */}
             <div className="lg:col-span-1 space-y-6">
                <Card className="bg-blue-50 border-blue-100">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-2 text-blue-700 font-bold">
                            <Info className="w-5 h-5" /> 시세 산정 기준
                        </div>
                        <p className="text-sm text-blue-600 leading-relaxed">
                            본 시세 정보는 헤비마켓 내 실거래가와 제휴 딜러들의 매입/판매 가격을 종합하여 산출됩니다.
                            <br/><br/>
                            차량 상태, 옵션, 가동시간에 따라 실제 거래 가격은 상이할 수 있습니다.
                        </p>
                    </CardContent>
                </Card>
                
                <div className="bg-white p-4 rounded-lg border border-border">
                    <h3 className="font-bold mb-4">인기 모델</h3>
                    <div className="space-y-2">
                        {["Hyundai HX300A", "Doosan DX140W", "Volvo EC60E"].map((model, i) => (
                            <div key={i} className="flex justify-between items-center text-sm p-2 hover:bg-slate-50 rounded cursor-pointer transition-colors" onClick={() => toast({title: "검색", description: `${model} 시세를 검색합니다.`})}>
                                <span className="text-slate-600">{i+1}. {model}</span>
                                <span className="text-xs text-slate-400">변동없음</span>
                            </div>
                        ))}
                    </div>
                </div>
             </div>

             {/* Main Table */}
             <div className="lg:col-span-3">
                <Card>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[30%]">모델명</TableHead>
                                <TableHead>연식</TableHead>
                                <TableHead className="text-right">평균 시세</TableHead>
                                <TableHead className="text-right">최근 실거래가</TableHead>
                                <TableHead className="text-center">변동 추이</TableHead>
                                <TableHead className="text-right">상세</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {MARKET_PRICES.map((item) => (
                                <TableRow key={item.id} className="cursor-pointer hover:bg-slate-50" onClick={() => setSelectedPrice(item)}>
                                    <TableCell className="font-bold text-slate-800">{item.model}</TableCell>
                                    <TableCell>{item.year}년</TableCell>
                                    <TableCell className="text-right font-medium">{item.avgPrice.toLocaleString()}만원</TableCell>
                                    <TableCell className="text-right text-slate-600">{item.recent.toLocaleString()}만원</TableCell>
                                    <TableCell className="text-center">
                                        <div className="flex items-center justify-center gap-1">
                                            {getTrendIcon(item.trend)}
                                            <span className={`text-xs ${item.trend === 'up' ? 'text-red-500' : item.trend === 'down' ? 'text-blue-500' : 'text-slate-400'}`}>
                                                {item.change !== 0 ? Math.abs(item.change).toLocaleString() : '-'}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setSelectedPrice(item); }}>조회</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </Card>
             </div>
          </div>
        </div>

        {/* Price Detail Dialog */}
        <Dialog open={!!selectedPrice} onOpenChange={(open) => !open && setSelectedPrice(null)}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>{selectedPrice?.model} ({selectedPrice?.year}년식)</DialogTitle>
                    <DialogDescription>
                        최근 3개월 간의 시세 변동 추이입니다.
                    </DialogDescription>
                </DialogHeader>
                
                {selectedPrice && (
                    <div className="py-4 space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-slate-50 p-4 rounded-lg text-center">
                                <div className="text-sm text-slate-500 mb-1">평균 시세</div>
                                <div className="text-2xl font-bold text-slate-900">{selectedPrice.avgPrice.toLocaleString()}만원</div>
                            </div>
                            <div className="bg-slate-50 p-4 rounded-lg text-center">
                                <div className="text-sm text-slate-500 mb-1">전월 대비</div>
                                <div className={`text-2xl font-bold flex justify-center items-center gap-1 ${selectedPrice.trend === 'up' ? 'text-red-500' : selectedPrice.trend === 'down' ? 'text-blue-500' : 'text-slate-500'}`}>
                                    {getTrendIcon(selectedPrice.trend)}
                                    {selectedPrice.change > 0 ? `+${selectedPrice.change}` : selectedPrice.change}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h4 className="font-bold text-sm">최근 실거래 내역</h4>
                            <div className="border rounded-md divide-y">
                                <div className="flex justify-between p-3 text-sm">
                                    <span>2024.12.15</span>
                                    <span>{selectedPrice.recent.toLocaleString()}만원</span>
                                </div>
                                <div className="flex justify-between p-3 text-sm">
                                    <span>2024.12.01</span>
                                    <span>{(selectedPrice.recent - 100).toLocaleString()}만원</span>
                                </div>
                                <div className="flex justify-between p-3 text-sm">
                                    <span>2024.11.20</span>
                                    <span>{(selectedPrice.recent + 50).toLocaleString()}만원</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="bg-blue-50 text-blue-700 text-xs p-3 rounded flex items-start gap-2">
                             <Info className="w-4 h-4 shrink-0 mt-0.5" />
                             <div>
                                이 모델은 최근 <strong>{selectedPrice.trend === 'up' ? '상승세' : selectedPrice.trend === 'down' ? '하락세' : '보합세'}</strong>를 보이고 있습니다. 
                                {selectedPrice.trend === 'up' ? ' 판매 적기일 수 있습니다.' : ' 구매 적기일 수 있습니다.'}
                             </div>
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}
