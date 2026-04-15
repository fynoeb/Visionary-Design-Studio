import { Link, useLocation } from "wouter";
import { LayoutDashboard, Users, FileText, UsersRound, Settings } from "lucide-react";

export function DesktopLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const sidebar = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/desktop/dashboard" },
    { icon: Users, label: "Data Balita", href: "/desktop/data-balita" },
    { icon: FileText, label: "Laporan", href: "/desktop/laporan" },
    { icon: UsersRound, label: "Pengguna", href: "/desktop/manajemen" },
    { icon: Settings, label: "Pengaturan", href: "#" },
  ];

  return (
    <div style={{ width: "100%", height: "100dvh", display: "flex", overflow: "hidden", background: "#f0f4f8" }}>
      {/* Sidebar */}
      <div style={{
        width: 240, background: "linear-gradient(180deg, #0d2b70 0%, #1565c0 100%)",
        display: "flex", flexDirection: "column", padding: "0 0 24px",
        boxShadow: "4px 0 20px rgba(13,43,112,0.15)", zIndex: 10
      }}>
        {/* Logo */}
        <div style={{ padding: "24px 20px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 11,
              background: "rgba(255,255,255,0.15)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, color: "white"
            }}>👶</div>
            <div>
              <div style={{ color: "white", fontSize: 14.5, fontWeight: 800 }}>SIGIZI BALITA</div>
              <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 10 }}>Admin Dashboard</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "16px 12px", display: "flex", flexDirection: "column", gap: 4 }}>
          <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 10, fontWeight: 700, letterSpacing: 1.5, padding: "8px 10px 8px" }}>MENU UTAMA</p>
          {sidebar.map((item, i) => {
            const active = location === item.href || location.startsWith(item.href + "/");
            const Icon = item.icon;
            return (
              <Link key={i} href={item.href} className="cursor-pointer">
                <div style={{
                  display: "flex", alignItems: "center", gap: 12, padding: "10px 12px",
                  borderRadius: 12,
                  background: active ? "rgba(255,255,255,0.15)" : "transparent",
                  border: active ? "1px solid rgba(255,255,255,0.2)" : "1px solid transparent",
                  color: active ? "white" : "rgba(255,255,255,0.65)",
                  transition: "all 0.2s"
                }}>
                  <Icon size={18} />
                  <span style={{ fontSize: 13.5, fontWeight: active ? 700 : 500 }}>{item.label}</span>
                  {active && <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#69f0ae", marginLeft: "auto" }} />}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* User */}
        <div style={{ padding: "12px 16px", margin: "0 12px", borderRadius: 14, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>👩‍⚕️</div>
            <div>
              <div style={{ color: "white", fontSize: 12.5, fontWeight: 600 }}>dr. Sari Wulandari</div>
              <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 10.5 }}>Bidan Koordinator</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {children}
      </div>
    </div>
  );
}
