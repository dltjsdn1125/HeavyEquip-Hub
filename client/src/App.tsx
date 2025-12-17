import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import SearchPage from "@/pages/search";
import ProductDetail from "@/pages/product";
import SellPage from "@/pages/sell";
import CommunityPage from "@/pages/community";
import AuthPage from "@/pages/auth";
import MyPage from "@/pages/my-page";
import AdminPage from "@/pages/admin";
import MarketPricePage from "@/pages/market-price";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/search" component={SearchPage} />
      <Route path="/product/:id" component={ProductDetail} />
      <Route path="/sell" component={SellPage} />
      <Route path="/community" component={CommunityPage} />
      <Route path="/auth" component={AuthPage} />
      <Route path="/my-page" component={MyPage} />
      <Route path="/admin" component={AdminPage} />
      <Route path="/market-price" component={MarketPricePage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
