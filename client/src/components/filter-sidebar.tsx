import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Search } from "lucide-react";

export function FilterSidebar() {
  return (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded-lg border border-border shadow-sm">
        <h3 className="font-heading font-bold text-lg mb-4 flex items-center gap-2">
          <Search className="w-4 h-4" />
          상세 검색
        </h3>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>모델명 검색</Label>
            <Input placeholder="예: R60, DX140" />
          </div>
          <Button className="w-full font-bold">검색 적용</Button>
        </div>
      </div>

      <Accordion type="multiple" defaultValue={["manufacturer", "tonnage", "price"]} className="w-full">
        
        <AccordionItem value="manufacturer" className="bg-white px-4 rounded-lg border border-border shadow-sm mb-4">
          <AccordionTrigger className="font-bold hover:no-underline">제조사</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2 pt-2">
              {["현대 (Hyundai)", "두산 (Doosan)", "볼보 (Volvo)", "코벨코 (Kobelco)", "히타치 (Hitachi)", "CAT"].map((brand) => (
                <div key={brand} className="flex items-center space-x-2">
                  <Checkbox id={brand} />
                  <Label htmlFor={brand} className="font-normal cursor-pointer">{brand}</Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="tonnage" className="bg-white px-4 rounded-lg border border-border shadow-sm mb-4">
          <AccordionTrigger className="font-bold hover:no-underline">톤수 (Ton)</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 pt-4 px-2">
              <Slider defaultValue={[0, 50]} max={50} step={1} />
              <div className="flex justify-between text-sm text-slate-500 font-medium">
                <span>0톤</span>
                <span>50톤+</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="price" className="bg-white px-4 rounded-lg border border-border shadow-sm mb-4">
          <AccordionTrigger className="font-bold hover:no-underline">가격 (만원)</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 pt-4 px-2">
              <Slider defaultValue={[0, 50000]} max={50000} step={100} />
              <div className="flex justify-between text-sm text-slate-500 font-medium">
                <span>0원</span>
                <span>5억원+</span>
              </div>
              <div className="flex items-center space-x-2 pt-2">
                <Checkbox id="negotiable" />
                <Label htmlFor="negotiable" className="font-medium cursor-pointer">가격 협의 가능만 보기</Label>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="year" className="bg-white px-4 rounded-lg border border-border shadow-sm mb-4">
          <AccordionTrigger className="font-bold hover:no-underline">연식</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2 pt-2">
              <div className="grid grid-cols-2 gap-2">
                <Input type="number" placeholder="2010" />
                <Input type="number" placeholder="2025" />
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

      </Accordion>
    </div>
  );
}
