import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { IndexRedirect } from "@/pages/IndexRedirect";
import MobileLogin from "@/pages/mobile/MobileLogin";
import MobileBeranda from "@/pages/mobile/MobileBeranda";
import MobileInputData from "@/pages/mobile/MobileInputData";
import MobileHasil from "@/pages/mobile/MobileHasil";
import MobileRiwayat from "@/pages/mobile/MobileRiwayat";
import MobileProfil from "@/pages/mobile/MobileProfil";
import MobileNotifikasi from "@/pages/mobile/MobileNotifikasi";
import MobileLaporanHarian from "@/pages/mobile/MobileLaporanHarian";
import MobileDetailBalita from "@/pages/mobile/MobileDetailBalita";
import DesktopLogin from "@/pages/desktop/DesktopLogin";
import DesktopDashboard from "@/pages/desktop/DesktopDashboard";
import DesktopDataBalita from "@/pages/desktop/DesktopDataBalita";
import DesktopDetailBalita from "@/pages/desktop/DesktopDetailBalita";
import DesktopLaporan from "@/pages/desktop/DesktopLaporan";
import DesktopManajemen from "@/pages/desktop/DesktopManajemen";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={IndexRedirect} />

      {/* Mobile Routes */}
      <Route path="/mobile/login" component={MobileLogin} />
      <Route path="/mobile/beranda" component={MobileBeranda} />
      <Route path="/mobile/input-data" component={MobileInputData} />
      <Route path="/mobile/hasil" component={MobileHasil} />
      <Route path="/mobile/riwayat" component={MobileRiwayat} />
      <Route path="/mobile/profil" component={MobileProfil} />
      <Route path="/mobile/notifikasi" component={MobileNotifikasi} />
      <Route path="/mobile/laporan-harian" component={MobileLaporanHarian} />
      <Route path="/mobile/detail-balita/:id" component={MobileDetailBalita} />

      {/* Desktop Routes */}
      <Route path="/desktop/login" component={DesktopLogin} />
      <Route path="/desktop/dashboard" component={DesktopDashboard} />
      <Route path="/desktop/data-balita" component={DesktopDataBalita} />
      <Route path="/desktop/detail-balita/:id" component={DesktopDetailBalita} />
      <Route path="/desktop/detail-balita" component={DesktopDetailBalita} />
      <Route path="/desktop/laporan" component={DesktopLaporan} />
      <Route path="/desktop/manajemen" component={DesktopManajemen} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
