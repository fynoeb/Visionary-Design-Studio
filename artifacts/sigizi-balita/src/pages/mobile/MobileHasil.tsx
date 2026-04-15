import { MobileLayout } from "@/components/MobileLayout";
import { ChevronLeft, Share2, Download, Scale, Ruler, Brain, Dumbbell, CheckCircle2, Lightbulb } from "lucide-react";
import { useLocation } from "wouter";

export default function MobileHasil() {
  const [, setLocation] = useLocation();

  return (
    <MobileLayout>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1565c0 0%, #1976d2 100%)",
        padding: "24px 22px 22px",
        display: "flex", alignItems: "center", gap: 14,
      }}>
        <div 
          onClick={() => setLocation("/mobile/input-data")}
          style={{
            width: 36, height: 36, borderRadius: 11, cursor: "pointer",
            background: "rgba(255,255,255,0.18)", border: "1.5px solid rgba(255,255,255,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
          <ChevronLeft color="white" size={20} />
        </div>
        <div>
          <h2 style={{ color: "white", fontSize: 18, fontWeight: 700 }}>Hasil Analisis</h2>
          <p style={{ color: "rgba(255,255,255,0.72)", fontSize: 12 }}>Aisyah Putri · 24 Bulan</p>
        </div>
        <div style={{ marginLeft: "auto" }}>
          <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: 10, padding: "6px 10px" }}>
            <span style={{ color: "white", fontSize: 11, fontWeight: 600 }}>14 Apr 2026</span>
          </div>
        </div>
      </div>

      <div style={{ padding: "16px 16px 32px", display: "flex", flexDirection: "column", gap: 14 }}>

        {/* Status utama */}
        <div style={{
          background: "white", borderRadius: 20, padding: "20px",
          boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
          border: "1px solid rgba(0,0,0,0.05)",
          display: "flex", flexDirection: "column", alignItems: "center",
        }}>
          <div style={{
            width: 88, height: 88, borderRadius: "50%",
            background: "linear-gradient(135deg, #43a047, #66bb6a)",
            display: "flex", alignItems: "center", justifyContent: "center",
            marginBottom: 14,
            boxShadow: "0 8px 24px rgba(67,160,71,0.35)",
            color: "white"
          }}>
            <CheckCircle2 size={44} />
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: "#2e7d32", marginBottom: 4 }}>GIZI BAIK</h2>
          <p style={{ fontSize: 13, color: "#607d8b", textAlign: "center", maxWidth: 240 }}>
            Status gizi balita dalam kondisi normal dan sesuai standar WHO
          </p>
          <div style={{
            marginTop: 14, background: "#e8f5e9", borderRadius: 12, padding: "8px 20px",
            display: "flex", alignItems: "center", gap: 6,
          }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#43a047" }} />
            <span style={{ fontSize: 12.5, color: "#2e7d32", fontWeight: 600 }}>Akurasi Model: 94.3%</span>
          </div>
        </div>

        {/* Indikator gizi */}
        <div style={{ background: "white", borderRadius: 18, padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a", marginBottom: 14 }}>Indikator Antropometri (Z-Score)</h3>
          {[
            { label: "BB/U (Berat Badan/Umur)", val: "-0.8 SD", status: "Normal", color: "#43a047" },
            { label: "TB/U (Tinggi Badan/Umur)", val: "-1.2 SD", status: "Normal", color: "#43a047" },
            { label: "BB/TB (Berat Badan/Tinggi)", val: "-0.5 SD", status: "Normal", color: "#43a047" },
            { label: "IMT/U (Indeks Massa Tubuh)", val: "-0.3 SD", status: "Normal", color: "#43a047" },
          ].map((ind, i) => (
            <div key={i} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, alignItems: "center" }}>
                <span style={{ fontSize: 12.5, color: "#455a64", fontWeight: 500 }}>{ind.label}</span>
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: ind.color }}>{ind.val}</span>
                  <div style={{ background: "#e8f5e9", borderRadius: 6, padding: "2px 6px" }}>
                    <span style={{ fontSize: 10, color: ind.color, fontWeight: 600 }}>{ind.status}</span>
                  </div>
                </div>
              </div>
              <div style={{ height: 7, background: "#f0f0f0", borderRadius: 4, overflow: "hidden" }}>
                <div style={{ height: "100%", width: "62%", background: `linear-gradient(90deg, ${ind.color}, ${ind.color}aa)`, borderRadius: 4 }} />
              </div>
            </div>
          ))}
        </div>

        {/* Data pengukuran */}
        <div style={{ background: "white", borderRadius: 18, padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a", marginBottom: 12 }}>Data Pengukuran</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { label: "Berat Badan", val: "11.2 kg", icon: <Scale size={20} color="#1565c0" /> },
              { label: "Tinggi Badan", val: "87.5 cm", icon: <Ruler size={20} color="#1565c0" /> },
              { label: "Lingkar Kepala", val: "47.8 cm", icon: <Brain size={20} color="#1565c0" /> },
              { label: "Lingkar Lengan", val: "14.2 cm", icon: <Dumbbell size={20} color="#1565c0" /> },
            ].map((d, i) => (
              <div key={i} style={{ background: "#f8fafb", borderRadius: 14, padding: "12px", border: "1px solid #e8edf2" }}>
                <div style={{ marginBottom: 6 }}>{d.icon}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#1a2a3a" }}>{d.val}</div>
                <div style={{ fontSize: 11, color: "#90a4ae", marginTop: 2 }}>{d.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Rekomendasi */}
        <div style={{ background: "white", borderRadius: 18, padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: "#e3f2fd", display: "flex", alignItems: "center", justifyContent: "center", color: "#1565c0" }}><Lightbulb size={18} /></div>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a" }}>Rekomendasi Tindak Lanjut</h3>
          </div>
          {[
            "Lanjutkan pemberian ASI dan MPASI bergizi seimbang sesuai usia",
            "Pantau pertumbuhan setiap bulan di Posyandu secara rutin",
            "Berikan imunisasi sesuai jadwal program pemerintah",
            "Stimulasi tumbuh kembang dengan bermain aktif minimal 1 jam/hari",
          ].map((r, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 10,
              padding: "10px 12px", background: "#f8fafb", borderRadius: 12, border: "1px solid #e8edf2",
            }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#e8f5e9", display: "flex", alignItems: "center", justifyContent: "center", color: "#2e7d32", flexShrink: 0 }}>
                <CheckCircle2 size={14} />
              </div>
              <p style={{ fontSize: 12.5, color: "#455a64", lineHeight: 1.5 }}>{r}</p>
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <button onClick={() => setLocation("/mobile/beranda")} style={{
            padding: "13px 0", borderRadius: 14,
            background: "white", color: "#1565c0",
            fontWeight: 700, fontSize: 13.5, border: "2px solid #1565c0",
            boxShadow: "0 2px 8px rgba(21,101,192,0.15)",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8
          }}>
            <Download size={16} /> Simpan PDF
          </button>
          <button onClick={() => setLocation("/mobile/beranda")} style={{
            padding: "13px 0", borderRadius: 14,
            background: "linear-gradient(135deg, #1565c0, #1976d2)",
            color: "white", fontWeight: 700, fontSize: 13.5, border: "none",
            boxShadow: "0 6px 20px rgba(21,101,192,0.35)",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8
          }}>
            <Share2 size={16} /> Bagikan
          </button>
        </div>
      </div>
    </MobileLayout>
  );
}
