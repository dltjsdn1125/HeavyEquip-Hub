import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PRODUCTS, POSTS } from "@/lib/mock-data";
import { ProductCard } from "@/components/product-card";
import { Search, ArrowRight, TrendingUp, ShieldCheck, Truck } from "lucide-react";
import heroImage from "@assets/generated_images/hero_background_of_heavy_construction_equipment.png";
import { Link } from "wouter";

export default function Home() {
  const featuredProducts = PRODUCTS.filter(p => p.featured);
  const recentProducts = PRODUCTS.slice(0, 4);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[500px] w-full bg-slate-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Construction Site" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight animate-in slide-in-from-bottom-4 duration-700">
            중장비 거래의 <span className="text-primary">새로운 기준</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto animate-in slide-in-from-bottom-5 duration-700 delay-100">
            신뢰할 수 있는 매물 정보와 투명한 시세.<br/>
            HeavyMarket에서 쉽고 빠르게 거래하세요.
          </p>
          
          <div className="bg-white/10 backdrop-blur-md p-2 rounded-lg max-w-2xl mx-auto flex gap-2 border border-white/20 animate-in slide-in-from-bottom-6 duration-700 delay-200">
            <Input 
              className="h-12 bg-white border-0 text-lg placeholder:text-slate-400 focus-visible:ring-0" 
              placeholder="모델명, 제조사 (예: 현대 5톤 굴삭기)" 
            />
            <Link href="/search">
              <Button size="lg" className="h-12 px-8 font-bold text-lg">
                <Search className="w-5 h-5 mr-2" />
                검색
              </Button>
            </Link>
          </div>
          
          <div className="mt-8 flex justify-center gap-4 text-sm font-medium text-slate-400 animate-in fade-in duration-1000 delay-300">
            <span>인기 검색어:</span>
            <Link href="/search?q=현대 5톤">
               <span className="text-white hover:text-primary cursor-pointer underline-offset-4 hover:underline">현대 5톤</span>
            </Link>
            <Link href="/search?q=두산 02">
               <span className="text-white hover:text-primary cursor-pointer underline-offset-4 hover:underline">두산 02</span>
            </Link>
            <Link href="/search?q=볼보 6W">
               <span className="text-white hover:text-primary cursor-pointer underline-offset-4 hover:underline">볼보 6W</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats / Trust Bar (Glassmorphism Style) */}
      <section className="relative z-20 pb-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center bg-white/70 backdrop-blur-lg border border-white/40 shadow-xl rounded-2xl p-8 -mt-8 md:-mt-16">
            <div className="flex flex-col items-center gap-2 p-4 border-b md:border-b-0 md:border-r border-slate-200/50 last:border-0">
              <div className="p-4 rounded-full bg-slate-50 text-slate-800 mb-2 shadow-sm border border-slate-100">
                <TrendingUp className="w-8 h-8 stroke-[1.5]" />
              </div>
              <h3 className="font-bold text-xl text-slate-800">실시간 시세 데이터</h3>
              <p className="text-slate-600 text-sm font-medium">빅데이터 기반의 정확한 시세 정보 제공</p>
            </div>
            <div className="flex flex-col items-center gap-2 p-4 border-b md:border-b-0 md:border-r border-slate-200/50 last:border-0">
              <div className="p-4 rounded-full bg-slate-50 text-slate-800 mb-2 shadow-sm border border-slate-100">
                <ShieldCheck className="w-8 h-8 stroke-[1.5]" />
              </div>
              <h3 className="font-bold text-xl text-slate-800">검증된 딜러</h3>
              <p className="text-slate-600 text-sm font-medium">철저한 심사를 통과한 인증 딜러</p>
            </div>
            <div className="flex flex-col items-center gap-2 p-4">
              <div className="p-4 rounded-full bg-slate-50 text-slate-800 mb-2 shadow-sm border border-slate-100">
                <Truck className="w-8 h-8 stroke-[1.5]" />
              </div>
              <h3 className="font-bold text-xl text-slate-800">안전한 직거래</h3>
              <p className="text-slate-600 text-sm font-medium">개인 간 거래도 안전하게 지원</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-heading font-bold text-slate-900 mb-2">추천 매물</h2>
              <p className="text-slate-500">전문가가 엄선한 최상의 컨디션 장비</p>
            </div>
            <Link href="/search">
              <Button variant="outline" className="hidden sm:flex items-center gap-2">
                전체보기 <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Community Preview */}
      <section className="py-16 bg-white border-t border-border">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="flex-1">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-heading font-bold">커뮤니티 인기글</h2>
                <Link href="/community">
                  <a className="text-sm font-medium text-primary hover:underline">더보기</a>
                </Link>
              </div>
              <div className="space-y-4">
                {POSTS.map((post) => (
                  <div key={post.id} className="flex items-center justify-between p-4 rounded-lg bg-slate-50 border border-slate-100 hover:border-primary/30 transition-colors cursor-pointer group">
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded text-xs font-bold bg-slate-200 text-slate-600 mb-2">{post.tag}</span>
                      <h4 className="font-bold text-slate-800 group-hover:text-primary transition-colors">{post.title}</h4>
                    </div>
                    <div className="text-right text-xs text-slate-400">
                      <div>{post.author}</div>
                      <div>{post.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 bg-slate-900 rounded-2xl p-8 text-white relative overflow-hidden">
               <div className="relative z-10">
                 <h2 className="text-2xl font-heading font-bold mb-4">내 장비 팔 때도 HeavyMarket</h2>
                 <p className="text-slate-300 mb-8 leading-relaxed">
                   AI 이미지 분석으로 간편하게 등록하고,<br/>
                   최적의 가격으로 판매하세요.
                 </p>
                 <Link href="/sell">
                  <Button size="lg" className="bg-primary text-slate-900 hover:bg-amber-400 font-bold border-none">
                    내 차 팔기 바로가기
                  </Button>
                 </Link>
               </div>
               <div className="absolute right-0 bottom-0 opacity-20 w-64 h-64 translate-x-10 translate-y-10">
                 <img src={heroImage} className="w-full h-full object-cover rounded-full" />
               </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
