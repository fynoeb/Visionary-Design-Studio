export function MobileHasil() {
  return (
    <div style={{
      width: 390, minHeight: 844, background: "#f0f4f8",
      fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    }}>
      {/* Status bar */}
      <div style={{ background: "#1565c0", padding: "10px 22px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ color: "white", fontSize: 13, fontWeight: 600 }}>9:41</span>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <svg width="16" height="11" viewBox="0 0 16 11" fill="white"><rect x="0" y="4" width="2.5" height="7" rx="0.8" /><rect x="4" y="2.5" width="2.5" height="8.5" rx="0.8" /><rect x="8" y="0.5" width="2.5" height="10.5" rx="0.8" /><rect x="12" y="0" width="2.5" height="11" rx="0.8" /></svg>
          <svg width="15" height="11" viewBox="0 0 15 11" fill="white"><path d="M7.5 2C9.4 2 11.1 2.8 12.3 4L14 2.2C12.4 0.8 10.1 0 7.5 0C4.9 0 2.6 0.8 1 2.2L2.7 4C3.9 2.8 5.6 2 7.5 2Z" /><circle cx="7.5" cy="9" r="2" /></svg>
          <div style={{ width: 20, height: 10, border: "1.5px solid rgba(255,255,255,0.8)", borderRadius: 2.5, position: "relative" }}>
            <div style={{ position: "absolute", left: 1, top: 1, bottom: 1, right: 5, background: "white", borderRadius: 1 }} />
          </div>
        </div>
      </div>

      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1565c0 0%, #1976d2 100%)",
        padding: "14px 22px 22px",
        display: "flex", alignItems: "center", gap: 14,
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: 11,
          background: "rgba(255,255,255,0.18)", border: "1.5px solid rgba(255,255,255,0.3)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round"><path d="M19 12H5M12 5l-7 7 7 7" /></svg>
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

      <div style={{ padding: "16px 16px 100px", display: "flex", flexDirection: "column", gap: 12 }}>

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
            fontSize: 40, marginBottom: 14,
            boxShadow: "0 8px 24px rgba(67,160,71,0.35)",
          }}>✅</div>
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
              {/* Progress bar */}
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
              { label: "Berat Badan", val: "11.2 kg", icon: "⚖️" },
              { label: "Tinggi Badan", val: "87.5 cm", icon: "📏" },
              { label: "Lingkar Kepala", val: "47.8 cm", icon: "🧠" },
              { label: "Lingkar Lengan", val: "14.2 cm", icon: "💪" },
            ].map((d, i) => (
              <div key={i} style={{ background: "#f8fafb", borderRadius: 14, padding: "12px", border: "1px solid #e8edf2" }}>
                <div style={{ fontSize: 20, marginBottom: 6 }}>{d.icon}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#1a2a3a" }}>{d.val}</div>
                <div style={{ fontSize: 11, color: "#90a4ae", marginTop: 2 }}>{d.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Rekomendasi */}
        <div style={{ background: "white", borderRadius: 18, padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: "#e3f2fd", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>💡</div>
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
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#e8f5e9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, flexShrink: 0 }}>✓</div>
              <p style={{ fontSize: 12.5, color: "#455a64", lineHeight: 1.5 }}>{r}</p>
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <button style={{
            padding: "13px 0", borderRadius: 14,
            background: "white", color: "#1565c0",
            fontWeight: 700, fontSize: 13.5, border: "2px solid #1565c0",
            boxShadow: "0 2px 8px rgba(21,101,192,0.15)",
          }}>
            📄 Simpan PDF
          </button>
          <button style={{
            padding: "13px 0", borderRadius: 14,
            background: "linear-gradient(135deg, #1565c0, #1976d2)",
            color: "white", fontWeight: 700, fontSize: 13.5, border: "none",
            boxShadow: "0 6px 20px rgba(21,101,192,0.35)",
          }}>
            📤 Bagikan
          </button>
        </div>
      </div>

      {/* Bottom nav */}
      <div style={{
        position: "fixed", bottom: 0, left: 0, width: 390,
        background: "rgba(255,255,255,0.95)", backdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(0,0,0,0.08)",
        display: "flex", justifyContent: "space-around", alignItems: "center",
        paddingBottom: 20, paddingTop: 10,
      }}>
        {[
          { icon: "🏠", label: "Beranda" },
          { icon: "📋", label: "Data" },
          { icon: "➕", label: "Input", main: true },
          { icon: "🔔", label: "Notifikasi" },
          { icon: "👤", label: "Profil" },
        ].map((n, i) => n.main ? (
          <div key={i} style={{ width: 52, height: 52, borderRadius: 18, background: "linear-gradient(135deg, #1565c0, #42a5f5)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, boxShadow: "0 4px 16px rgba(21,101,192,0.4)", marginTop: -10 }}>{n.icon}</div>
        ) : (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
            <span style={{ fontSize: 22 }}>{n.icon}</span>
            <span style={{ fontSize: 10.5, color: "#9e9e9e" }}>{n.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
