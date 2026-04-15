import { MobileLayout } from "@/components/MobileLayout";
import { mockBalita, statusColor } from "@/data/mockData";
import { User, Plus, ClipboardList, Bell, FileText, ChevronRight } from "lucide-react";
import { Link } from "wouter";

export default function MobileBeranda() {
  const recentBalita = mockBalita.slice(0, 4);

  return (
    <MobileLayout>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1565c0 0%, #1976d2 100%)",
        padding: "24px 22px 24px",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 12.5, marginBottom: 3 }}>Selamat datang,</p>
            <h2 style={{ color: "white", fontSize: 20, fontWeight: 700, marginBottom: 2 }}>Siti Aminah</h2>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>Posyandu Mawar · Kel. Limau Manis</p>
          </div>
          <div style={{
            width: 44, height: 44, borderRadius: 14,
            background: "rgba(255,255,255,0.2)",
            border: "1.5px solid rgba(255,255,255,0.35)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <User color="white" size={22} />
          </div>
        </div>

        {/* Stats row */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
          gap: 10, marginTop: 24,
        }}>
          {[
            { label: "Total Balita", val: "47", emoji: "👶" },
            { label: "Gizi Baik", val: "38", emoji: "✅" },
            { label: "Perhatian", val: "9", emoji: "⚠️" },
          ].map((s, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.15)",
              backdropFilter: "blur(10px)",
              borderRadius: 14,
              padding: "12px 10px",
              border: "1px solid rgba(255,255,255,0.2)",
              textAlign: "center",
            }}>
              <div style={{ fontSize: 20, marginBottom: 4 }}>{s.emoji}</div>
              <div style={{ color: "white", fontSize: 20, fontWeight: 700, lineHeight: 1.1 }}>{s.val}</div>
              <div style={{ color: "rgba(255,255,255,0.72)", fontSize: 10.5, marginTop: 3 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div style={{ padding: "24px 16px 0" }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1a2a3a", marginBottom: 12 }}>Aksi Cepat</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <Link href="/mobile/input-data" style={{
            background: "white", borderRadius: 16, padding: "14px",
            display: "flex", alignItems: "center", gap: 12,
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)",
          }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: "#e3f2fd", display: "flex", alignItems: "center", justifyContent: "center", color: "#1565c0" }}>
              <Plus size={20} />
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#1a2a3a", lineHeight: 1.3 }}>Input Data Balita</span>
          </Link>
          
          <Link href="/mobile/riwayat" style={{
            background: "white", borderRadius: 16, padding: "14px",
            display: "flex", alignItems: "center", gap: 12,
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)",
          }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: "#e8f5e9", display: "flex", alignItems: "center", justifyContent: "center", color: "#2e7d32" }}>
              <ClipboardList size={20} />
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#1a2a3a", lineHeight: 1.3 }}>Riwayat Pengukuran</span>
          </Link>

          <Link href="/mobile/notifikasi" style={{
            background: "white", borderRadius: 16, padding: "14px",
            display: "flex", alignItems: "center", gap: 12,
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)",
          }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: "#fff3e0", display: "flex", alignItems: "center", justifyContent: "center", color: "#e65100" }}>
              <Bell size={20} />
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#1a2a3a", lineHeight: 1.3 }}>Notifikasi</span>
          </Link>

          <Link href="/mobile/laporan-harian" style={{
            background: "white", borderRadius: 16, padding: "14px",
            display: "flex", alignItems: "center", gap: 12,
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)",
          }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: "#f3e5f5", display: "flex", alignItems: "center", justifyContent: "center", color: "#6a1b9a" }}>
              <FileText size={20} />
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#1a2a3a", lineHeight: 1.3 }}>Laporan Harian</span>
          </Link>
        </div>
      </div>

      {/* Recent balita */}
      <div style={{ padding: "24px 16px 32px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1a2a3a" }}>Data Terbaru</h3>
          <Link href="/mobile/riwayat" style={{ fontSize: 12.5, color: "#1565c0", fontWeight: 600, display: "flex", alignItems: "center" }}>
            Lihat semua <ChevronRight size={14} />
          </Link>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {recentBalita.map((b, i) => {
            const c = statusColor[b.tag];
            return (
              <Link key={i} href={`/mobile/detail-balita/${b.id}`} style={{
                background: "white", borderRadius: 16, padding: "12px 14px",
                display: "flex", alignItems: "center", gap: 12,
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                border: "1px solid rgba(0,0,0,0.05)",
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 12, background: "#e3f2fd",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 18, flexShrink: 0,
                }}>👶</div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 14, fontWeight: 600, color: "#1a2a3a", marginBottom: 2 }}>{b.nama}</p>
                  <p style={{ fontSize: 11.5, color: "#607d8b" }}>24 bln · {b.beratBadan} kg</p>
                </div>
                <div style={{
                  background: c.bg, borderRadius: 8, padding: "4px 8px",
                  display: "flex", alignItems: "center", gap: 4,
                }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: c.dot }} />
                  <span style={{ fontSize: 11, fontWeight: 600, color: c.text }}>{b.status}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </MobileLayout>
  );
}
