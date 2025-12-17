import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { Loader2, Camera, Sparkles, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SellPage() {
  const { register, handleSubmit, setValue, watch } = useForm();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const { toast } = useToast();

  const onImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        analyzeImage();
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = () => {
    setIsAnalyzing(true);
    setAnalyzed(false);
    
    // Mock AI Analysis Delay
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalyzed(true);
      
      // Auto-fill form with mock data
      setValue("manufacturer", "hyundai");
      setValue("modelName", "R60-9S");
      setValue("tonnage", "5");
      setValue("year", "2018");
      
      toast({
        title: "AI 이미지 분석 완료!",
        description: "사진에서 제조사, 모델명, 연식을 자동으로 추출했습니다.",
        duration: 3000,
      });
    }, 2000);
  };

  const onSubmit = (data: any) => {
    console.log(data);
    toast({
      title: "매물 등록 신청 완료",
      description: "관리자 승인 후 게시됩니다.",
    });
  };

  return (
    <Layout>
      <div className="bg-slate-50 min-h-screen py-12">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-heading font-bold text-slate-900 mb-2">내 장비 판매하기</h1>
            <p className="text-slate-500">사진만 올리면 AI가 정보를 자동으로 입력해드립니다.</p>
          </div>

          <Card className="border-border shadow-md overflow-hidden">
            <CardHeader className="bg-white border-b border-border">
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                AI 간편 등록
              </CardTitle>
              <CardDescription>
                장비 사진을 업로드하면 제조사, 모델명 등을 자동으로 인식합니다.
              </CardDescription>
            </CardHeader>
            
            <CardContent className="p-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                
                {/* Image Upload Area */}
                <div className="space-y-4">
                  <Label className="text-base font-bold">장비 사진 (필수)</Label>
                  <div className={`
                    border-2 border-dashed rounded-xl p-8 text-center transition-all
                    ${imagePreview ? 'border-primary/50 bg-primary/5' : 'border-slate-300 hover:border-primary hover:bg-slate-50'}
                  `}>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      id="image-upload"
                      onChange={onImageUpload}
                    />
                    
                    {!imagePreview ? (
                      <label htmlFor="image-upload" className="cursor-pointer flex flex-col items-center gap-3">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-200">
                          <Camera className="w-8 h-8 text-slate-400" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-700">사진 업로드 또는 드래그</p>
                          <p className="text-sm text-slate-400">JPG, PNG 파일 (최대 10MB)</p>
                        </div>
                      </label>
                    ) : (
                      <div className="relative">
                        <img src={imagePreview} alt="Preview" className="max-h-[300px] mx-auto rounded-lg shadow-sm" />
                        {isAnalyzing && (
                          <div className="absolute inset-0 bg-black/50 rounded-lg flex flex-col items-center justify-center text-white backdrop-blur-sm">
                            <Loader2 className="w-10 h-10 animate-spin mb-2" />
                            <p className="font-bold">AI 분석중...</p>
                          </div>
                        )}
                        {analyzed && (
                          <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg flex items-center gap-2 animate-in fade-in zoom-in">
                            <CheckCircle className="w-4 h-4" /> 분석 완료
                          </div>
                        )}
                        <label htmlFor="image-upload" className="absolute bottom-4 right-4 bg-white text-slate-900 px-4 py-2 rounded-lg text-sm font-bold shadow cursor-pointer hover:bg-slate-100">
                          사진 변경
                        </label>
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="manufacturer">제조사</Label>
                    <Select onValueChange={(v) => setValue("manufacturer", v)} defaultValue={watch("manufacturer")}>
                      <SelectTrigger className={analyzed ? "border-green-400 ring-2 ring-green-400/20" : ""}>
                        <SelectValue placeholder="선택해주세요" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hyundai">현대 (Hyundai)</SelectItem>
                        <SelectItem value="doosan">두산 (Doosan)</SelectItem>
                        <SelectItem value="volvo">볼보 (Volvo)</SelectItem>
                        <SelectItem value="cat">CAT</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="modelName">모델명</Label>
                    <Input 
                      id="modelName" 
                      placeholder="예: R60-9S" 
                      {...register("modelName")} 
                      className={analyzed ? "border-green-400 ring-2 ring-green-400/20" : ""}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tonnage">톤수 (Ton)</Label>
                    <Input 
                      id="tonnage" 
                      type="number" 
                      placeholder="예: 5" 
                      {...register("tonnage")} 
                      className={analyzed ? "border-green-400 ring-2 ring-green-400/20" : ""}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="year">연식</Label>
                    <Input 
                      id="year" 
                      type="number" 
                      placeholder="예: 2018" 
                      {...register("year")} 
                      className={analyzed ? "border-green-400 ring-2 ring-green-400/20" : ""}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                    <Label htmlFor="hours">가동시간 (Hr)</Label>
                    <Input id="hours" type="number" placeholder="예: 3500" {...register("hours")} />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="price">판매 희망 가격 (만원)</Label>
                    <Input id="price" type="number" placeholder="예: 4500" {...register("price")} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">상세 설명</Label>
                  <Textarea 
                    id="description" 
                    placeholder="장비의 상태, 정비 이력, 옵션 등을 자세히 적어주세요." 
                    className="min-h-[150px]"
                    {...register("description")}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full font-bold text-lg h-12">
                  매물 등록하기
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
