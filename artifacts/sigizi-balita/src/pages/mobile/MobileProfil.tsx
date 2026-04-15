import { MobileLayout } from "@/components/MobileLayout";
import { User, Bell, Lock, BookOpen, HelpCircle, LogOut, ChevronRight } from "lucide-react";
import { useLocation } from "wouter";

export default function MobileProfil() {
  const [, setLocation] = useLocation();

  return (
    <MobileLayout>
      {/* Header gradient */}
      <div style={{
        background: "linear-gradient(160deg, #1565c0 0%, #1976d2 60%, #42a5f5 100%)",
        padding: "20px 22px 60px",
        textAlign: "center",
        position: "relative",
      }}>
        <h2 style={{ color: "white", fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Profil Kader</h2>
        {/* Avatar */}
        <div style={{
          width: 80, height: 80, borderRadius: "50%",
          background: "rgba(255,255,255,0.9)",
          border: "3px solid rgba(255,255,255,0.8)",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto",
          color: "#1565c0",
          boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
        }}>
          <User size={40} />
        </div>
      </div>

      {/* Info card */}
      <div style={{ margin: "-36px 16px 14px", position: "relative", zIndex: 10 }}>
        <div style={{
          background: "white", borderRadius: 20, padding: "18px 20px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
          border: "1px solid rgba(0,0,0,0.05)",
          textAlign: "center",
        }}>
          <h3 style={{ fontSize: 19, fontWeight: 800, color: "#1a2a3a", marginBottom: 4 }}>Siti Aminah</h3>
          <p style={{ fontSize: 13, color: "#607d8b", marginBottom: 12 }}>Kader Posyandu Mawar</p>
          <div style={{ display: "flex", justifyContent: "space-around", borderTop: "1px solid #f0f4f8", paddingTop: 14 }}>
            {[
              { label: "Posyandu", val: "Mawar" },
              { label: "Kelurahan", val: "Limau Manis" },
              { label: "Total Balita", val: "47" },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#1565c0" }}>{s.val}</div>
                <div style={{ fontSize: 10.5, color: "#90a4ae", marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Menu items */}
      <div style={{ padding: "0 16px", display: "flex", flexDirection: "column", gap: 10 }}>
        {/* Info pribadi */}
        <div style={{ background: "white", borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", border: "1px solid rgba(0,0,0,0.05)" }}>
          <div style={{ padding: "12px 16px", borderBottom: "1px solid #f5f5f5", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 11, background: "#e3f2fd", display: "flex", alignItems: "center", justifyContent: "center", color: "#1565c0" }}>
              <User size={18} />
            </div>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a" }}>Informasi Pribadi</span>
          </div>
          {[
            { label: "NIK", val: "1371024502830001" },
            { label: "Email", val: "siti.aminah@posyandu.id" },
            { label: "No. HP", val: "+62 812-3456-7890" },
            { label: "Jabatan", val: "Kader Aktif" },
          ].map((item, i) => (
            <div key={i} style={{
              padding: "12px 16px",
              borderBottom: i < 3 ? "1px solid #f5f5f5" : "none",
              display: "flex", justifyContent: "space-between", alignItems: "center",
            }}>
              <span style={{ fontSize: 13, color: "#607d8b" }}>{item.label}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#1a2a3a" }}>{item.val}</span>
            </div>
          ))}
        </div>

        {/* Menu lain */}
        <div style={{ background: "white", borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", border: "1px solid rgba(0,0,0,0.05)" }}>
          {[
            { icon: <Bell size={18} color="#1565c0" />, label: "Pengaturan Notifikasi", color: "#e3f2fd" },
            { icon: <Lock size={18} color="#6a1b9a" />, label: "Ubah Password", color: "#f3e5f5" },
            { icon: <BookOpen size={18} color="#2e7d32" />, label: "Panduan Penggunaan", color: "#e8f5e9" },
            { icon: <HelpCircle size={18} color="#e65100" />, label: "Bantuan & Dukungan", color: "#fff3e0" },
          ].map((m, i) => (
            <div key={i} style={{
              padding: "13px 16px",
              borderBottom: i < 3 ? "1px solid #f5f5f5" : "none",
              display: "flex", alignItems: "center", gap: 12,
            }}>
              <div style={{ width: 36, height: 36, borderRadius: 11, background: m.color, display: "flex", alignItems: "center", justifyContent: "center" }}>{m.icon}</div>
              <span style={{ fontSize: 14, color: "#1a2a3a", flex: 1 }}>{m.label}</span>
              <ChevronRight size={16} color="#b0bec5" />
            </div>
          ))}
        </div>

        {/* Logout button */}
        <button onClick={() => setLocation("/mobile/login")} style={{
          width: "100%", padding: "14px 0", borderRadius: 16,
          background: "#fce4ec", color: "#c62828",
          fontWeight: 700, fontSize: 15, border: "none",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          marginTop: 8
        }}>
          <LogOut size={18} /> Keluar dari Akun
        </button>

        <p style={{ textAlign: "center", fontSize: 11.5, color: "#b0bec5", marginBottom: 32, marginTop: 16 }}>
          SIGIZI BALITA v1.0.0 · Puskesmas Pauh, Padang
        </p>
      </div>
    </MobileLayout>
  );
}
