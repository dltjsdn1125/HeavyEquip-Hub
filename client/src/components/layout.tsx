import { Link, useLocation } from "wouter";
import { Search, User, Menu, PlusCircle, Globe, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";
import { useAuth } from "@/lib/use-auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const navItems = [
    { label: "매물 검색", href: "/search" },
    { label: "커뮤니티", href: "/community" },
    { label: "시세 정보", href: "/market-price" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      {/* Top Utility Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800 hidden md:block">
        <div className="container mx-auto flex justify-between items-center max-w-7xl">
          <div className="flex gap-4">
            <span>고객센터: 1588-0000</span>
            <span>제휴 문의</span>
          </div>
          <div className="flex gap-4 items-center">
            {user ? (
               <>
                <span className="font-bold text-white">{user.name}님 환영합니다</span>
                <span className="cursor-pointer hover:text-white transition-colors" onClick={() => logout()}>로그아웃</span>
               </>
            ) : (
              <>
                <Link href="/auth">
                  <span className="cursor-pointer hover:text-white transition-colors">로그인</span>
                </Link>
                <Link href="/auth">
                   <span className="cursor-pointer hover:text-white transition-colors">회원가입</span>
                </Link>
              </>
            )}
            <span className="flex items-center gap-1 cursor-pointer hover:text-white transition-colors ml-2">
              <Globe className="w-3 h-3" /> KRW
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 max-w-7xl">
          <div className="flex items-center gap-8">
            <Link href="/">
              <a className="flex items-center gap-2">
                <div className="bg-primary w-8 h-8 rounded flex items-center justify-center">
                  <span className="font-heading font-bold text-slate-900 text-xl">H</span>
                </div>
                <span className="font-heading font-bold text-xl tracking-tight text-slate-900">HeavyMarket</span>
              </a>
            </Link>
            
            <nav className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <a className={`text-sm font-medium transition-colors hover:text-primary ${
                    location === item.href ? "text-primary font-bold" : "text-slate-600"
                  }`}>
                    {item.label}
                  </a>
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2">
               <Link href="/sell">
                <Button className="font-bold gap-2">
                  <PlusCircle className="w-4 h-4" />
                  내 차 팔기
                </Button>
              </Link>
              
              {user && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="/avatars/01.png" alt={user.name} />
                        <AvatarFallback className="bg-slate-200 text-slate-600 font-bold">{user.name[0]}</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user.name}</p>
                        <p className="text-xs leading-none text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {user.type === 'admin' ? (
                       <Link href="/admin">
                        <DropdownMenuItem className="cursor-pointer">
                          <User className="mr-2 h-4 w-4" />
                          <span>관리자 페이지</span>
                        </DropdownMenuItem>
                      </Link>
                    ) : (
                      <Link href="/my-page">
                        <DropdownMenuItem className="cursor-pointer">
                          <User className="mr-2 h-4 w-4" />
                          <span>마이 페이지</span>
                        </DropdownMenuItem>
                      </Link>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="cursor-pointer text-red-600 focus:text-red-600" onClick={() => logout()}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>로그아웃</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>

            {/* Mobile Menu */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-4 mt-8">
                  {user && (
                     <div className="flex items-center gap-3 pb-4 border-b border-border">
                       <Avatar>
                        <AvatarFallback>{user.name[0]}</AvatarFallback>
                       </Avatar>
                       <div>
                         <div className="font-bold">{user.name}</div>
                         <div className="text-xs text-slate-500">{user.email}</div>
                       </div>
                     </div>
                  )}
                  {navItems.map((item) => (
                    <Link key={item.href} href={item.href}>
                      <a onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium py-2 border-b border-border">
                        {item.label}
                      </a>
                    </Link>
                  ))}
                  <div className="mt-4 flex flex-col gap-2">
                    <Link href="/sell">
                      <Button className="w-full font-bold">내 차 팔기</Button>
                    </Link>
                    {user ? (
                      <>
                        {user.type === 'admin' ? (
                          <Link href="/admin">
                            <Button variant="outline" className="w-full">관리자 페이지</Button>
                          </Link>
                        ) : (
                          <Link href="/my-page">
                            <Button variant="outline" className="w-full">마이 페이지</Button>
                          </Link>
                        )}
                        <Button variant="destructive" className="w-full" onClick={() => logout()}>로그아웃</Button>
                      </>
                    ) : (
                      <Link href="/auth">
                        <Button variant="outline" className="w-full">로그인</Button>
                      </Link>
                    )}
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-primary w-6 h-6 rounded flex items-center justify-center">
                  <span className="font-heading font-bold text-slate-900 text-sm">H</span>
                </div>
                <span className="font-heading font-bold text-lg text-white">HeavyMarket</span>
              </div>
              <p className="text-sm leading-relaxed mb-4">
                중고 중장비 거래의 새로운 기준.<br/>
                신뢰할 수 있는 매물과 투명한 가격 정보를 제공합니다.
              </p>
            </div>
            
            <div>
              <h3 className="text-white font-bold mb-4 font-heading">바로가기</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/search"><a className="hover:text-primary transition-colors">매물 검색</a></Link></li>
                <li><Link href="/sell"><a className="hover:text-primary transition-colors">내 차 팔기</a></Link></li>
                <li><Link href="/community"><a className="hover:text-primary transition-colors">커뮤니티</a></Link></li>
                <li><Link href="/market-price"><a className="hover:text-primary transition-colors">시세 정보</a></Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-4 font-heading">고객 지원</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">공지사항</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">자주 묻는 질문</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">1:1 문의</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">제휴 문의</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-4 font-heading">Contact</h3>
              <ul className="space-y-2 text-sm">
                <li>고객센터: 1588-0000</li>
                <li>이메일: help@heavymarket.com</li>
                <li>평일 09:00 - 18:00 (주말/공휴일 휴무)</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-xs text-center md:text-left flex flex-col md:flex-row justify-between items-center">
            <p>&copy; 2025 HeavyMarket. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0 items-center">
              <a href="#" className="hover:text-white">이용약관</a>
              <a href="#" className="hover:text-white">개인정보처리방침</a>
              {/* Admin Login Button */}
              {!user && (
                  <Link href="/auth">
                    <a className="text-slate-600 hover:text-slate-500 ml-4 transition-colors">관리자 로그인</a>
                  </Link>
              )}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
