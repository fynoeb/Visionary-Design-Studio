import { MobileLayout } from "@/components/MobileLayout";
import { FileText, Download, Calendar, CheckCircle, Clock, ChevronRight } from "lucide-react";

const laporan = [
  { id: 1, judul: "Laporan Harian 14 April 2026", posyandu: "Posyandu Mawar", totalDiperiksa: 12, giziBarik: 10, giziKurang: 2, giziBuruk: 0, status: "selesai", waktu: "Hari ini, 10:30" },
  { id: 2, judul: "Laporan Harian 13 April 2026", posyandu: "Posyandu Mawar", totalDiperiksa: 8, giziBarik: 7, giziKurang: 1, giziBuruk: 0, status: "selesai", waktu: "Kemarin, 11:15" },
  { id: 3, judul: "Laporan Harian 10 April 2026", posyandu: "Posyandu Mawar", totalDiperiksa: 15, giziBarik: 11, giziKurang: 3, giziBuruk: 1, status: "selesai", waktu: "4 hari lalu" },
  { id: 4, judul: "Laporan Bulanan Maret 2026", posyandu: "Posyandu Mawar", totalDiperiksa: 47, giziBarik: 38, giziKurang: 7, giziBuruk: 2, status: "selesai", waktu: "31 Mar 2026" },
];

export default function MobileLaporanHarian() {
  return (
    <MobileLayout>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1565c0 0%, #1976d2 100%)", padding: "24px 22px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h2 style={{ color: "white", fontSize: 20, fontWeight: 700 }}>Laporan Harian</h2>
            <p style={{ color: "rgba(255,255,255,0.72)", fontSize: 12.5, marginTop: 2 }}>Posyandu Mawar · Kel. Limau Manis</p>
          </div>
          <div style={{ width: 44, height: 44, borderRadius: 14, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <FileText color="white" size={22} />
          </div>
        </div>

        {/* Summary today */}
        <div style={{ marginTop: 20, background: "rgba(255,255,255,0.15)", borderRadius: 16, padding: "14px 16px" }}>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 12, marginBottom: 10 }}>Ringkasan Hari Ini — 14 April 2026</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
            {[
              { label: "Diperiksa", val: "12", color: "white" },
              { label: "Gizi Baik", val: "10", color: "#69f0ae" },
              { label: "Perhatian", val: "2", color: "#ffcc80" },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ color: s.color, fontSize: 24, fontWeight: 800, lineHeight: 1 }}>{s.val}</div>
                <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 10.5, marginTop: 3 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Generate button */}
      <div style={{ padding: "16px", background: "white", borderBottom: "1px solid #e8edf2" }}>
        <button style={{
          width: "100%", padding: "13px 0", borderRadius: 14,
          background: "linear-gradient(135deg, #1565c0, #1976d2)",
          border: "none", color: "white", fontSize: 14.5, fontWeight: 700,
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          boxShadow: "0 4px 14px rgba(21,101,192,0.35)",
        }}>
          <FileText size={18} /> Buat Laporan Hari Ini
        </button>
      </div>

      {/* Laporan list */}
      <div style={{ padding: "16px 16px 32px", display: "flex", flexDirection: "column", gap: 12 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a", marginBottom: 4 }}>Riwayat Laporan</h3>

        {laporan.map((l) => (
          <div key={l.id} style={{ background: "white", borderRadius: 16, padding: "14px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13.5, fontWeight: 700, color: "#1a2a3a", marginBottom: 2 }}>{l.judul}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 5, color: "#90a4ae", fontSize: 11.5 }}>
                  <Calendar size={11} /> {l.waktu}
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 4, background: "#e8f5e9", borderRadius: 8, padding: "4px 8px" }}>
                <CheckCircle size={12} color="#2e7d32" />
                <span style={{ fontSize: 11, fontWeight: 700, color: "#2e7d32" }}>Selesai</span>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 12 }}>
              {[
                { label: "Diperiksa", val: l.totalDiperiksa, color: "#1565c0" },
                { label: "Gizi Baik", val: l.giziBarik, color: "#2e7d32" },
                { label: "Perlu Perhatian", val: l.giziKurang + l.giziBuruk, color: "#f57f17" },
              ].map((s, i) => (
                <div key={i} style={{ background: "#f8fafb", borderRadius: 10, padding: "8px 10px", textAlign: "center" }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: s.color }}>{s.val}</div>
                  <div style={{ fontSize: 9.5, color: "#90a4ae", marginTop: 2 }}>{s.label}</div>
                </div>
              ))}
            </div>

            <button style={{
              width: "100%", padding: "9px 0", borderRadius: 10,
              background: "#e3f2fd", border: "none", color: "#1565c0",
              fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center",
              justifyContent: "center", gap: 6,
            }}>
              <Download size={15} /> Unduh PDF
            </button>
          </div>
        ))}
      </div>
    </MobileLayout>
  );
}
