import { Layout } from "@/components/layout";
import { PRODUCTS } from "@/lib/mock-data";
import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import { 
  MapPin, Calendar, Clock, Phone, MessageSquare, Heart, 
  Share2, AlertTriangle, ShieldCheck, ChevronRight 
} from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function ProductDetail() {
  const { id } = useParams();
  const { toast } = useToast();
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0]; 
  const similarProducts = PRODUCTS.filter(p => p.id !== product.id).slice(0, 4);

  // Simple gallery state
  const [activeImage, setActiveImage] = useState(product.imageUrl);

  const handleContact = () => {
    toast({
      title: "연락처 복사 완료",
      description: `${product.seller.phone} 번호가 클립보드에 복사되었습니다.`,
    });
  };

  const handleMessage = () => {
    toast({
      title: "문의 메시지 전송",
      description: "판매자에게 '이 매물에 관심있습니다' 메시지를 보냈습니다.",
    });
  };

  const handleAction = (action: string) => {
    toast({
      title: "알림",
      description: `${action} 기능이 실행되었습니다.`,
    });
  };

  return (
    <Layout>
      <div className="bg-white pb-16">
        {/* Breadcrumb */}
        <div className="bg-slate-50 border-b border-border py-3">
          <div className="container mx-auto px-4 max-w-7xl flex items-center text-sm text-slate-500">
            <Link href="/">홈</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <Link href="/search">매물 검색</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="font-medium text-slate-900">{product.manufacturer} {product.modelName}</span>
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-7xl mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
            
            {/* Left Column: Images */}
            <div className="lg:col-span-2 space-y-6">
              <div className="aspect-[4/3] bg-slate-100 rounded-xl overflow-hidden border border-border">
                <img 
                  src={activeImage} 
                  alt={product.modelName} 
                  className="w-full h-full object-cover transition-opacity duration-300"
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                 {[product.imageUrl, product.imageUrl, product.imageUrl, product.imageUrl].map((img, i) => (
                   <div 
                    key={i} 
                    className={`aspect-[4/3] bg-slate-100 rounded-lg overflow-hidden border cursor-pointer ${activeImage === img ? 'ring-2 ring-primary border-primary' : 'border-border hover:ring-2 hover:ring-primary/50'}`}
                    onClick={() => setActiveImage(img)}
                   >
                     <img 
                      src={img} 
                      className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" 
                     />
                   </div>
                 ))}
              </div>

              <div className="mt-12">
                <h3 className="text-xl font-heading font-bold mb-6 border-b border-border pb-4">상세 설명</h3>
                <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed whitespace-pre-line">
                  {product.description}
                  <br/><br/>
                  - 제조사: {product.manufacturer}<br/>
                  - 모델명: {product.modelName}<br/>
                  - 연식: {product.year}년<br/>
                  - 가동시간: {product.hours.toLocaleString()}시간<br/>
                  - 톤수: {product.tonnage}톤<br/>
                  <br/>
                  차고지는 {product.location}에 위치해 있습니다. 언제든지 시운전 가능합니다.
                </div>
              </div>
            </div>

            {/* Right Column: Info & Actions */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                
                {/* Title & Price */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline">{product.manufacturer}</Badge>
                    <span className="text-sm text-slate-500">{product.year}년식</span>
                  </div>
                  <h1 className="text-3xl font-heading font-bold text-slate-900 mb-4">{product.modelName}</h1>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-heading font-bold text-slate-900">{product.price.toLocaleString()}</span>
                    <span className="text-xl text-slate-500">만원</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                    <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-200 border-none">가격협의 가능</Badge>
                  </div>
                </div>

                <Separator />

                {/* Key Specs Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <div className="text-xs text-slate-500 mb-1 flex items-center gap-1"><Calendar className="w-3 h-3"/> 연식</div>
                    <div className="font-bold text-slate-900">{product.year}년</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <div className="text-xs text-slate-500 mb-1 flex items-center gap-1"><Clock className="w-3 h-3"/> 가동시간</div>
                    <div className="font-bold text-slate-900">{product.hours.toLocaleString()}시간</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <div className="text-xs text-slate-500 mb-1 flex items-center gap-1">톤수</div>
                    <div className="font-bold text-slate-900">{product.tonnage}톤</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <div className="text-xs text-slate-500 mb-1 flex items-center gap-1"><MapPin className="w-3 h-3"/> 지역</div>
                    <div className="font-bold text-slate-900">{product.location}</div>
                  </div>
                </div>

                {/* Seller Info */}
                <Card className="border-border shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500 text-lg">
                        {product.seller.name[0]}
                      </div>
                      <div>
                        <div className="font-bold text-lg">{product.seller.name}</div>
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <span className={`px-1.5 py-0.5 rounded text-white ${product.seller.type === 'dealer' ? 'bg-blue-500' : 'bg-green-500'}`}>
                            {product.seller.type === 'dealer' ? '인증 딜러' : '개인 판매자'}
                          </span>
                          <span>평점 {product.seller.rating}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <Button onClick={handleContact} className="w-full h-12 text-lg font-bold gap-2">
                        <Phone className="w-5 h-5" />
                        {product.seller.phone}
                      </Button>
                      <Button onClick={handleMessage} variant="outline" className="w-full h-12 text-lg font-bold gap-2">
                        <MessageSquare className="w-5 h-5" />
                        문의하기
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Utility Buttons */}
                <div className="grid grid-cols-3 gap-3">
                  <Button onClick={() => handleAction("찜하기")} variant="ghost" className="flex flex-col h-auto py-3 gap-1 text-slate-600 hover:text-red-500 hover:bg-red-50">
                    <Heart className="w-5 h-5" />
                    <span className="text-xs">찜하기</span>
                  </Button>
                  <Button onClick={() => handleAction("공유")} variant="ghost" className="flex flex-col h-auto py-3 gap-1 text-slate-600">
                    <Share2 className="w-5 h-5" />
                    <span className="text-xs">공유</span>
                  </Button>
                  <Button onClick={() => handleAction("신고")} variant="ghost" className="flex flex-col h-auto py-3 gap-1 text-slate-600 hover:text-orange-500 hover:bg-orange-50">
                    <AlertTriangle className="w-5 h-5" />
                    <span className="text-xs">신고</span>
                  </Button>
                </div>
                
                <div className="bg-slate-100 p-4 rounded-lg text-xs text-slate-500 leading-relaxed">
                  <div className="flex items-center gap-2 font-bold text-slate-700 mb-1">
                    <ShieldCheck className="w-4 h-4 text-green-600" />
                    거래 안전 수칙
                  </div>
                  직거래 시 반드시 실물을 확인하고 계약서를 작성하세요. 
                  선입금을 요구하는 경우 각별히 주의하시기 바랍니다.
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Similar Items (Mock AI) */}
        <div className="container mx-auto px-4 max-w-7xl mt-24 border-t border-border pt-16">
          <h2 className="text-2xl font-heading font-bold mb-8">이 매물과 비슷한 추천 매물</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {similarProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
