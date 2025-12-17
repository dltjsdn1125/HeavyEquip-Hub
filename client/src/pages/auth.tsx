import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Link, useLocation } from "wouter";
import { User, Building2, Lock } from "lucide-react";
import { useAuth } from "@/lib/use-auth";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function AuthPage() {
  const [location, setLocation] = useLocation();
  const { login } = useAuth();
  const { toast } = useToast();
  const [userType, setUserType] = useState<'individual' | 'dealer' | 'admin'>('individual');
  const [loginType, setLoginType] = useState<'individual' | 'dealer' | 'admin'>('individual');
  const [email, setEmail] = useState("user@example.com");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    login(loginType);
    
    if (loginType === 'admin') {
      toast({
        title: "관리자 로그인",
        description: "관리자 계정으로 접속했습니다.",
      });
      setLocation('/admin');
    } else {
      toast({
        title: "로그인 성공",
        description: "환영합니다!",
      });
      setLocation('/my-page');
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock signup logic
    login(userType);
    toast({
      title: "가입 완료",
      description: "회원가입이 완료되어 자동 로그인되었습니다.",
    });
    setLocation('/my-page');
  };

  const setTestAccount = (type: 'individual' | 'dealer' | 'admin') => {
    setLoginType(type);
    if (type === 'admin') setEmail('admin@example.com');
    else if (type === 'dealer') setEmail('dealer@example.com');
    else setEmail('user@example.com');
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <Link href="/">
            <a className="flex items-center justify-center gap-2 mb-6">
              <div className="bg-primary w-10 h-10 rounded flex items-center justify-center">
                <span className="font-heading font-bold text-slate-900 text-2xl">H</span>
              </div>
              <span className="font-heading font-bold text-3xl tracking-tight text-slate-900">HeavyMarket</span>
            </a>
          </Link>
          <h2 className="mt-6 text-3xl font-heading font-bold text-slate-900">
            환영합니다!
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            중장비 거래의 모든 것, 헤비마켓에서 시작하세요.
          </p>
        </div>

        <Card className="border-border shadow-lg">
          <CardHeader>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-4">
                <TabsTrigger value="login">로그인</TabsTrigger>
                <TabsTrigger value="signup">회원가입</TabsTrigger>
              </TabsList>
              
              <TabsContent value="login">
                <form className="space-y-4" onSubmit={handleLogin}>
                  <div className="space-y-3 mb-4">
                    <Label className="text-sm text-slate-500">로그인 유형</Label>
                    <RadioGroup 
                      value={loginType} 
                      onValueChange={(val) => setLoginType(val as any)} 
                      className="flex gap-4"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="individual" id="login-individual" />
                        <Label htmlFor="login-individual" className="cursor-pointer">개인</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="dealer" id="login-dealer" />
                        <Label htmlFor="login-dealer" className="cursor-pointer">딜러</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="admin" id="login-admin" />
                        <Label htmlFor="login-admin" className="cursor-pointer font-bold text-slate-700">관리자</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">이메일</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="name@example.com" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">비밀번호</Label>
                    <Input id="password" type="password" defaultValue="password" />
                  </div>
                  <Button type="submit" className="w-full font-bold h-10">
                    로그인
                  </Button>
                  <div className="text-center text-xs text-slate-500 mt-4">
                    <p className="mb-2">테스트 계정 선택:</p>
                    <span className="cursor-pointer hover:text-primary hover:underline mx-2" onClick={() => setTestAccount('individual')}>[개인]</span>
                    <span className="cursor-pointer hover:text-primary hover:underline mx-2" onClick={() => setTestAccount('dealer')}>[딜러]</span>
                    <span className="cursor-pointer hover:text-primary hover:underline mx-2" onClick={() => setTestAccount('admin')}>[관리자]</span>
                  </div>
                </form>
              </TabsContent>

              <TabsContent value="signup">
                <form className="space-y-4" onSubmit={handleSignup}>
                  <div className="space-y-3 mb-6">
                    <Label className="text-base">회원 유형 선택</Label>
                    <RadioGroup 
                      value={userType} 
                      onValueChange={(val) => setUserType(val as 'individual' | 'dealer')} 
                      className="grid grid-cols-2 gap-4"
                    >
                      <div>
                        <RadioGroupItem value="individual" id="individual" className="peer sr-only" />
                        <Label
                          htmlFor="individual"
                          className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-white p-4 hover:bg-slate-50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:text-primary cursor-pointer transition-all"
                        >
                          <User className="mb-2 h-6 w-6" />
                          <span className="font-bold">일반/개인 판매자</span>
                        </Label>
                      </div>
                      <div>
                        <RadioGroupItem value="dealer" id="dealer" className="peer sr-only" />
                        <Label
                          htmlFor="dealer"
                          className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-white p-4 hover:bg-slate-50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:text-primary cursor-pointer transition-all"
                        >
                          <Building2 className="mb-2 h-6 w-6" />
                          <span className="font-bold">전문 딜러</span>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="signup-email">이메일</Label>
                    <Input id="signup-email" type="email" placeholder="name@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-password">비밀번호</Label>
                    <Input id="signup-password" type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-name">이름 (또는 상호명)</Label>
                    <Input id="signup-name" placeholder="홍길동" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-phone">휴대폰 번호</Label>
                    <Input id="signup-phone" placeholder="010-0000-0000" />
                  </div>

                  <Button type="submit" className="w-full font-bold h-10 mt-4">
                    가입하기
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
