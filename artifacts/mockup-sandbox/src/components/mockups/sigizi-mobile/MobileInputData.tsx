export function MobileInputData() {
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

      {/* Top bar */}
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
          <h2 style={{ color: "white", fontSize: 18, fontWeight: 700 }}>Input Data Balita</h2>
          <p style={{ color: "rgba(255,255,255,0.72)", fontSize: 12 }}>Pengukuran Antropometri</p>
        </div>
      </div>

      {/* Step indicator */}
      <div style={{ background: "white", padding: "14px 22px", display: "flex", alignItems: "center", gap: 8, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
        {[1, 2, 3].map((s, i) => {
          const active = s === 1, done = false;
          const labels = ["Data Balita", "Antropometri", "Konfirmasi"];
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", flex: i < 2 ? 1 : "unset" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: active ? "#1565c0" : "#e0e0e0",
                  color: active ? "white" : "#9e9e9e",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, fontWeight: 700,
                }}>{s}</div>
                <span style={{ fontSize: 10, color: active ? "#1565c0" : "#9e9e9e", fontWeight: active ? 700 : 400 }}>{labels[i]}</span>
              </div>
              {i < 2 && <div style={{ flex: 1, height: 2, background: "#e0e0e0", marginBottom: 16, marginLeft: 6, marginRight: 6 }} />}
            </div>
          );
        })}
      </div>

      <div style={{ padding: "16px 16px 100px", display: "flex", flexDirection: "column", gap: 14 }}>
        {/* Section: Identitas Balita */}
        <div style={{ background: "white", borderRadius: 18, padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: "#e3f2fd", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>👶</div>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a" }}>Identitas Balita</h3>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { label: "Nama Lengkap Balita", placeholder: "Masukkan nama lengkap", value: "" },
              { label: "NIK Balita", placeholder: "16 digit NIK", value: "" },
              { label: "Nama Ibu / Orang Tua", placeholder: "Nama ibu kandung", value: "" },
            ].map((f, i) => (
              <div key={i}>
                <label style={{ display: "block", fontSize: 11.5, fontWeight: 600, color: "#607d8b", letterSpacing: 0.5, marginBottom: 6 }}>{f.label.toUpperCase()}</label>
                <div style={{
                  background: "#f8fafb", border: "1.5px solid #e0e8ef",
                  borderRadius: 12, padding: "11px 14px",
                  fontSize: 14.5, color: "#9e9e9e",
                }}>{f.placeholder}</div>
              </div>
            ))}
            {/* Gender */}
            <div>
              <label style={{ display: "block", fontSize: 11.5, fontWeight: 600, color: "#607d8b", letterSpacing: 0.5, marginBottom: 8 }}>JENIS KELAMIN</label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div style={{ padding: "11px 0", textAlign: "center", borderRadius: 12, background: "#e3f2fd", border: "2px solid #1565c0", color: "#1565c0", fontWeight: 700, fontSize: 14 }}>♂ Laki-laki</div>
                <div style={{ padding: "11px 0", textAlign: "center", borderRadius: 12, background: "#f8fafb", border: "1.5px solid #e0e8ef", color: "#9e9e9e", fontSize: 14 }}>♀ Perempuan</div>
              </div>
            </div>
            {/* Tanggal lahir */}
            <div>
              <label style={{ display: "block", fontSize: 11.5, fontWeight: 600, color: "#607d8b", letterSpacing: 0.5, marginBottom: 6 }}>TANGGAL LAHIR</label>
              <div style={{
                background: "#f8fafb", border: "1.5px solid #e0e8ef", borderRadius: 12,
                padding: "11px 14px", display: "flex", justifyContent: "space-between", alignItems: "center",
              }}>
                <span style={{ fontSize: 14.5, color: "#9e9e9e" }}>DD/MM/YYYY</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9e9e9e" strokeWidth="2" strokeLinecap="round"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
              </div>
            </div>
          </div>
        </div>

        {/* Section: Data Pengukuran */}
        <div style={{ background: "white", borderRadius: 18, padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: "#e8f5e9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>📏</div>
            <div>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a" }}>Data Pengukuran</h3>
              <p style={{ fontSize: 11, color: "#90a4ae" }}>Tanggal: 14 April 2026</p>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { label: "Berat Badan (BB)", unit: "kg", icon: "⚖️", val: "" },
              { label: "Tinggi / Panjang Badan", unit: "cm", icon: "📐", val: "" },
              { label: "Lingkar Kepala", unit: "cm", icon: "🧠", val: "" },
              { label: "Lingkar Lengan Atas", unit: "cm", icon: "💪", val: "" },
            ].map((f, i) => (
              <div key={i}>
                <label style={{ display: "block", fontSize: 10, fontWeight: 700, color: "#607d8b", letterSpacing: 0.5, marginBottom: 6 }}>{f.icon} {f.label.toUpperCase()}</label>
                <div style={{ background: "#f8fafb", border: "1.5px solid #e0e8ef", borderRadius: 12, padding: "10px 12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 14, color: "#9e9e9e" }}>0.0</span>
                  <span style={{ fontSize: 11, color: "#90a4ae", fontWeight: 600 }}>{f.unit}</span>
                </div>
              </div>
            ))}
          </div>
          {/* Metode pengukuran */}
          <div style={{ marginTop: 12 }}>
            <label style={{ display: "block", fontSize: 11.5, fontWeight: 600, color: "#607d8b", letterSpacing: 0.5, marginBottom: 8 }}>METODE PENGUKURAN TINGGI</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div style={{ padding: "10px 0", textAlign: "center", borderRadius: 12, background: "#e8f5e9", border: "2px solid #2e7d32", color: "#2e7d32", fontWeight: 700, fontSize: 13 }}>Berbaring (PB)</div>
              <div style={{ padding: "10px 0", textAlign: "center", borderRadius: 12, background: "#f8fafb", border: "1.5px solid #e0e8ef", color: "#9e9e9e", fontSize: 13 }}>Berdiri (TB)</div>
            </div>
          </div>
        </div>

        {/* Tombol */}
        <button style={{
          width: "100%", padding: "15px 0", borderRadius: 16,
          background: "linear-gradient(135deg, #1565c0 0%, #1976d2 100%)",
          color: "white", fontWeight: 700, fontSize: 16, border: "none",
          boxShadow: "0 8px 24px rgba(21,101,192,0.35)",
          letterSpacing: 0.3,
        }}>
          Analisis Status Gizi →
        </button>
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
          { icon: "🏠", label: "Beranda", active: false },
          { icon: "📋", label: "Data", active: false },
          { icon: "➕", label: "Input", active: true, main: true },
          { icon: "🔔", label: "Notifikasi", active: false },
          { icon: "👤", label: "Profil", active: false },
        ].map((n, i) => n.main ? (
          <div key={i} style={{
            width: 52, height: 52, borderRadius: 18,
            background: "linear-gradient(135deg, #1565c0, #42a5f5)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 22, boxShadow: "0 4px 16px rgba(21,101,192,0.4)", marginTop: -10,
          }}>{n.icon}</div>
        ) : (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
            <span style={{ fontSize: 22 }}>{n.icon}</span>
            <span style={{ fontSize: 10.5, color: n.active ? "#1565c0" : "#9e9e9e", fontWeight: n.active ? 700 : 400 }}>{n.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
