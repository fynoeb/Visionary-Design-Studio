import { Link, useLocation } from "wouter";
import { Home, ClipboardList, PlusSquare, Bell, User } from "lucide-react";

export function MobileLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { icon: Home, label: "Beranda", href: "/mobile/beranda" },
    { icon: ClipboardList, label: "Riwayat", href: "/mobile/riwayat" },
    { icon: PlusSquare, label: "Input", href: "/mobile/input-data", main: true },
    { icon: Bell, label: "Notifikasi", href: "/mobile/notifikasi" },
    { icon: User, label: "Profil", href: "/mobile/profil" },
  ];

  return (
    <div style={{
      width: "100%", maxWidth: 480, margin: "0 auto", minHeight: "100dvh", background: "#f0f4f8",
      position: "relative", overflowX: "hidden", display: "flex", flexDirection: "column"
    }}>
      <div style={{ flex: 1, paddingBottom: 80 }}>
        {children}
      </div>

      {/* Bottom Nav */}
      <div style={{
        position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 480,
        background: "rgba(255,255,255,0.95)", backdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(0,0,0,0.08)",
        display: "flex", justifyContent: "space-around", alignItems: "center",
        paddingBottom: "env(safe-area-inset-bottom, 20px)", paddingTop: 10,
        boxShadow: "0 -4px 20px rgba(0,0,0,0.06)", zIndex: 50
      }}>
        {navItems.map((n, i) => {
          const active = location === n.href;
          const Icon = n.icon;
          
          if (n.main) {
            return (
              <Link key={i} href={n.href} className="flex items-center justify-center cursor-pointer">
                <div style={{
                  width: 52, height: 52, borderRadius: 18,
                  background: "linear-gradient(135deg, #1565c0, #42a5f5)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 4px 16px rgba(21,101,192,0.4)", marginTop: -20,
                  color: "white"
                }}>
                  <Icon size={24} />
                </div>
              </Link>
            );
          }

          return (
            <Link key={i} href={n.href} className="flex flex-col items-center gap-1 cursor-pointer">
              <Icon size={22} color={active ? "#1565c0" : "#9e9e9e"} />
              <span style={{ fontSize: 10.5, color: active ? "#1565c0" : "#9e9e9e", fontWeight: active ? 700 : 400 }}>{n.label}</span>
              {active && <div style={{ width: 16, height: 3, borderRadius: 2, background: "#1565c0", marginTop: 2 }} />}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
