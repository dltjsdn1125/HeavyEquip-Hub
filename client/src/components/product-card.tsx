import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/lib/mock-data";
import { MapPin, Clock, Calendar, Heart } from "lucide-react";
import { Link } from "wouter";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`}>
      <a className="block group h-full">
        <Card className="h-full overflow-hidden border-border/50 hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
          <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
            <img 
              src={product.imageUrl} 
              alt={product.modelName} 
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute top-3 right-3 z-10">
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  // Mock functionality
                  alert("찜 목록에 추가되었습니다.");
                }}
                className="bg-white/90 p-2 rounded-full hover:bg-white hover:text-red-500 transition-colors shadow-sm"
              >
                <Heart className="w-4 h-4" />
              </button>
            </div>
            {product.featured && (
              <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground font-bold hover:bg-primary/90">
                추천 매물
              </Badge>
            )}
          </div>
          
          <CardContent className="p-4">
            <div className="flex justify-between items-start mb-2">
              <Badge variant="outline" className="text-xs font-medium text-slate-500 border-slate-200">
                {product.manufacturer}
              </Badge>
              <span className="text-xs text-slate-400 font-medium">
                {product.tonnage}톤급
              </span>
            </div>
            
            <h3 className="font-heading font-bold text-lg text-slate-900 mb-1 group-hover:text-primary transition-colors line-clamp-1">
              {product.modelName}
            </h3>
            
            <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
              <div className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>{product.year}년</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{product.hours.toLocaleString()}시간</span>
              </div>
            </div>

            <div className="font-heading font-bold text-xl text-slate-900">
              {product.price.toLocaleString()} <span className="text-sm font-normal text-slate-500">만원</span>
            </div>
          </CardContent>

          <CardFooter className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500">
            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {product.location}
            </div>
            <div className="flex items-center gap-1">
              <span className={`w-2 h-2 rounded-full ${product.seller.type === 'dealer' ? 'bg-blue-500' : 'bg-green-500'}`}></span>
              {product.seller.type === 'dealer' ? '딜러' : '개인'}
            </div>
          </CardFooter>
        </Card>
      </a>
    </Link>
  );
}
