import { MobileLayout } from "@/components/MobileLayout";
import { Filter, Search, ChevronRight } from "lucide-react";
import { mockBalita, statusColor } from "@/data/mockData";
import { Link } from "wouter";

export default function MobileRiwayat() {
  const riwayat = [
    { tgl: "14 Apr 2026", ...mockBalita[0] },
    { tgl: "14 Apr 2026", ...mockBalita[1] },
    { tgl: "14 Apr 2026", ...mockBalita[2] },
    { tgl: "15 Mar 2026", ...mockBalita[0] },
    { tgl: "15 Mar 2026", ...mockBalita[1] },
    { tgl: "15 Mar 2026", ...mockBalita[3] },
  ];

  const groups: Record<string, typeof riwayat> = {};
  riwayat.forEach(r => { if (!groups[r.tgl]) groups[r.tgl] = []; groups[r.tgl].push(r); });

  return (
    <MobileLayout>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1565c0 0%, #1976d2 100%)", padding: "24px 22px 22px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 36, height: 36, borderRadius: 11, background: "rgba(255,255,255,0.18)", border: "1.5px solid rgba(255,255,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Search color="white" size={18} />
          </div>
          <div>
            <h2 style={{ color: "white", fontSize: 18, fontWeight: 700 }}>Riwayat Data</h2>
            <p style={{ color: "rgba(255,255,255,0.72)", fontSize: 12 }}>Semua pengukuran tercatat</p>
          </div>
        </div>
        <div style={{ width: 36, height: 36, borderRadius: 11, background: "rgba(255,255,255,0.18)", border: "1.5px solid rgba(255,255,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Filter color="white" size={18} />
        </div>
      </div>

      {/* Filter chips */}
      <div className="no-scrollbar" style={{ background: "white", padding: "12px 16px", display: "flex", gap: 8, overflowX: "auto", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
        {["Semua", "Gizi Baik", "Gizi Kurang", "Gizi Buruk", "Bulan Ini"].map((f, i) => (
          <div key={i} style={{
            padding: "7px 14px", borderRadius: 20, whiteSpace: "nowrap",
            background: i === 0 ? "#1565c0" : "#f0f4f8",
            color: i === 0 ? "white" : "#607d8b",
            fontSize: 12.5, fontWeight: i === 0 ? 700 : 400,
            border: i === 0 ? "none" : "1px solid #e0e8ef",
            flexShrink: 0,
          }}>{f}</div>
        ))}
      </div>

      {/* Summary bar */}
      <div style={{ padding: "12px 16px" }}>
        <div style={{
          background: "white", borderRadius: 16, padding: "14px 16px",
          display: "flex", justifyContent: "space-around",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)",
        }}>
          {[
            { label: "Total", val: "47", color: "#1565c0" },
            { label: "Baik", val: "38", color: "#43a047" },
            { label: "Kurang", val: "7", color: "#ffa000" },
            { label: "Buruk", val: "2", color: "#e53935" },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: s.color }}>{s.val}</div>
              <div style={{ fontSize: 10.5, color: "#90a4ae", marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* List */}
      <div style={{ padding: "0 16px 32px" }}>
        {Object.entries(groups).map(([tgl, items]) => (
          <div key={tgl}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, marginTop: 6 }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#1565c0" }} />
              <span style={{ fontSize: 12, fontWeight: 700, color: "#607d8b", letterSpacing: 0.5 }}>{tgl}</span>
              <div style={{ flex: 1, height: 1, background: "#e8edf2" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 12 }}>
              {items.map((r, i) => {
                const c = statusColor[r.tag];
                return (
                  <Link key={i} href={`/mobile/detail-balita/${r.id}`} style={{
                    background: "white", borderRadius: 16, padding: "12px 14px",
                    display: "flex", alignItems: "center", gap: 12,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                    border: "1px solid rgba(0,0,0,0.05)",
                  }}>
                    <div style={{ width: 40, height: 40, borderRadius: 12, background: "#e3f2fd", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>👶</div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 14, fontWeight: 600, color: "#1a2a3a", marginBottom: 2 }}>{r.nama}</p>
                      <p style={{ fontSize: 11.5, color: "#607d8b" }}>BB: {r.beratBadan} kg</p>
                    </div>
                    <div>
                      <div style={{ background: c.bg, borderRadius: 8, padding: "4px 8px", display: "flex", alignItems: "center", gap: 4 }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: c.dot }} />
                        <span style={{ fontSize: 11, fontWeight: 600, color: c.text }}>{r.status}</span>
                      </div>
                      <div style={{ marginTop: 4, textAlign: "right" }}>
                        <ChevronRight size={16} color="#b0bec5" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </MobileLayout>
  );
}
