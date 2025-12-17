import { Layout } from "@/components/layout";
import { ProductCard } from "@/components/product-card";
import { FilterSidebar } from "@/components/filter-sidebar";
import { PRODUCTS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ListFilter } from "lucide-react";
import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useLocation } from "wouter";

export default function SearchPage() {
  const [products, setProducts] = useState(PRODUCTS);
  const [sortOrder, setSortOrder] = useState("latest");
  const [location, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const query = searchParams.get('q');

  useEffect(() => {
    // Simple mock filtering based on query param
    if (query) {
      setProducts(PRODUCTS.filter(p => 
        p.modelName.toLowerCase().includes(query.toLowerCase()) || 
        p.manufacturer.toLowerCase().includes(query.toLowerCase())
      ));
    } else {
      setProducts(PRODUCTS);
    }
  }, [query]);

  const handleSortChange = (value: string) => {
    setSortOrder(value);
    let sorted = [...products];
    if (value === "price_asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (value === "price_desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (value === "latest") {
      // Mock logic as we don't have real dates in mock data for all
      sorted = [...products]; 
    }
    setProducts(sorted);
  };

  const handleLoadMore = () => {
    // Mock loading more by appending current list
    setProducts(prev => [...prev, ...PRODUCTS.slice(0, 3)]);
  };

  return (
    <Layout>
      <div className="bg-slate-50 min-h-screen pb-16">
        {/* Header */}
        <div className="bg-white border-b border-border py-8 mb-8">
          <div className="container mx-auto px-4 max-w-7xl">
            <h1 className="text-3xl font-heading font-bold text-slate-900">매물 검색</h1>
            <p className="text-slate-500 mt-2">원하시는 조건의 중장비를 찾아보세요.</p>
            {query && (
               <div className="mt-4 inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-bold">
                 검색어: "{query}" <span className="cursor-pointer hover:underline" onClick={() => { setLocation('/search'); setProducts(PRODUCTS); }}>x</span>
               </div>
            )}
          </div>
        </div>

        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters - Desktop */}
            <aside className="hidden lg:block w-64 shrink-0">
              <FilterSidebar />
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex justify-between items-center mb-6">
                <div className="text-sm text-slate-500 font-medium">
                  총 <span className="text-primary font-bold">{products.length}</span>개의 매물이 있습니다.
                </div>
                
                <div className="flex items-center gap-2">
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="outline" size="sm" className="lg:hidden gap-2">
                        <ListFilter className="w-4 h-4" /> 필터
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-[300px] sm:w-[350px] overflow-y-auto">
                      <div className="mt-6">
                         <FilterSidebar />
                      </div>
                    </SheetContent>
                  </Sheet>

                  <Select value={sortOrder} onValueChange={handleSortChange}>
                    <SelectTrigger className="w-[140px] bg-white">
                      <SelectValue placeholder="정렬 기준" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="latest">최신 등록순</SelectItem>
                      <SelectItem value="price_asc">가격 낮은순</SelectItem>
                      <SelectItem value="price_desc">가격 높은순</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product, idx) => (
                  <ProductCard key={`${product.id}-${idx}`} product={product} />
                ))}
              </div>
              
              <div className="mt-12 flex justify-center">
                <Button variant="outline" size="lg" className="min-w-[200px]" onClick={handleLoadMore}>더보기</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
