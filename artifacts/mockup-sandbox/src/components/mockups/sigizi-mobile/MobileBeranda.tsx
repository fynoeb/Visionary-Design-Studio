export function MobileBeranda() {
  const balita = [
    { nama: "Aisyah Putri", usia: "24 bln", status: "Gizi Baik", bb: "11.2 kg", tag: "good" },
    { nama: "Budi Santoso", usia: "18 bln", status: "Gizi Kurang", bb: "8.6 kg", tag: "warn" },
    { nama: "Citra Dewi", usia: "36 bln", status: "Gizi Baik", bb: "13.8 kg", tag: "good" },
    { nama: "Dani Putra", usia: "12 bln", status: "Gizi Buruk", bb: "6.1 kg", tag: "bad" },
  ];
  const statusColor: Record<string, { bg: string; text: string; dot: string }> = {
    good: { bg: "#e8f5e9", text: "#2e7d32", dot: "#43a047" },
    warn: { bg: "#fff8e1", text: "#f57f17", dot: "#ffa000" },
    bad: { bg: "#fce4ec", text: "#b71c1c", dot: "#e53935" },
  };
  return (
    <div style={{
      width: 390, minHeight: 844, background: "#f0f4f8",
      fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      overflowX: "hidden",
    }}>
      {/* Status bar */}
      <div style={{ background: "#1565c0", padding: "10px 22px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ color: "white", fontSize: 13, fontWeight: 600 }}>9:41</span>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <svg width="16" height="11" viewBox="0 0 16 11" fill="white"><rect x="0" y="4" width="2.5" height="7" rx="0.8" /><rect x="4" y="2.5" width="2.5" height="8.5" rx="0.8" /><rect x="8" y="0.5" width="2.5" height="10.5" rx="0.8" /><rect x="12" y="0" width="2.5" height="11" rx="0.8" /></svg>
          <svg width="15" height="11" viewBox="0 0 15 11" fill="white"><path d="M7.5 2C9.4 2 11.1 2.8 12.3 4L14 2.2C12.4 0.8 10.1 0 7.5 0C4.9 0 2.6 0.8 1 2.2L2.7 4C3.9 2.8 5.6 2 7.5 2Z" /><circle cx="7.5" cy="9" r="2" /></svg>
          <div style={{ display: "flex", alignItems: "center", background: "rgba(255,255,255,0.2)", borderRadius: 3, padding: "1px 4px" }}>
            <div style={{ width: 20, height: 10, border: "1.5px solid rgba(255,255,255,0.8)", borderRadius: 2.5, position: "relative" }}>
              <div style={{ position: "absolute", left: 1, top: 1, bottom: 1, right: 5, background: "white", borderRadius: 1 }} />
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1565c0 0%, #1976d2 100%)",
        padding: "14px 22px 24px",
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
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
              <path d="M18 20a6 6 0 0 0-12 0" /><circle cx="12" cy="10" r="4" />
            </svg>
          </div>
        </div>

        {/* Stats row */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
          gap: 10, marginTop: 18,
        }}>
          {[
            { label: "Total Balita", val: "47", icon: "👶" },
            { label: "Gizi Baik", val: "38", icon: "✅" },
            { label: "Perlu Perhatian", val: "9", icon: "⚠️" },
          ].map((s, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.15)",
              backdropFilter: "blur(10px)",
              borderRadius: 14,
              padding: "12px 10px",
              border: "1px solid rgba(255,255,255,0.2)",
              textAlign: "center",
            }}>
              <div style={{ fontSize: 20, marginBottom: 4 }}>{s.icon}</div>
              <div style={{ color: "white", fontSize: 20, fontWeight: 700, lineHeight: 1.1 }}>{s.val}</div>
              <div style={{ color: "rgba(255,255,255,0.72)", fontSize: 10.5, marginTop: 3 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div style={{ padding: "18px 16px 0" }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1a2a3a", marginBottom: 12 }}>Aksi Cepat</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            { icon: "➕", label: "Input Data Balita", color: "#1565c0", bg: "#e3f2fd" },
            { icon: "📋", label: "Riwayat Pengukuran", color: "#2e7d32", bg: "#e8f5e9" },
            { icon: "🔔", label: "Notifikasi", color: "#e65100", bg: "#fff3e0" },
            { icon: "📊", label: "Laporan Harian", color: "#6a1b9a", bg: "#f3e5f5" },
          ].map((a, i) => (
            <div key={i} style={{
              background: "white",
              borderRadius: 16,
              padding: "14px 14px",
              display: "flex", alignItems: "center", gap: 12,
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              border: "1px solid rgba(0,0,0,0.05)",
            }}>
              <div style={{
                width: 42, height: 42, borderRadius: 12,
                background: a.bg, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 20, flexShrink: 0,
              }}>{a.icon}</div>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#1a2a3a", lineHeight: 1.3 }}>{a.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent balita */}
      <div style={{ padding: "18px 16px 100px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1a2a3a" }}>Data Terbaru</h3>
          <span style={{ fontSize: 12.5, color: "#1565c0", fontWeight: 600 }}>Lihat semua</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {balita.map((b, i) => {
            const c = statusColor[b.tag];
            return (
              <div key={i} style={{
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
                  <p style={{ fontSize: 11.5, color: "#607d8b" }}>{b.usia} · {b.bb}</p>
                </div>
                <div style={{
                  background: c.bg, borderRadius: 8, padding: "4px 8px",
                  display: "flex", alignItems: "center", gap: 4,
                }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: c.dot }} />
                  <span style={{ fontSize: 11, fontWeight: 600, color: c.text }}>{b.status}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom nav */}
      <div style={{
        position: "fixed", bottom: 0, left: 0, width: 390,
        background: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(0,0,0,0.08)",
        display: "flex", justifyContent: "space-around", alignItems: "center",
        paddingBottom: 20, paddingTop: 10,
        boxShadow: "0 -4px 20px rgba(0,0,0,0.06)",
      }}>
        {[
          { icon: "🏠", label: "Beranda", active: true },
          { icon: "📋", label: "Data", active: false },
          { icon: "➕", label: "Input", active: false, main: true },
          { icon: "🔔", label: "Notifikasi", active: false },
          { icon: "👤", label: "Profil", active: false },
        ].map((n, i) => n.main ? (
          <div key={i} style={{
            width: 52, height: 52, borderRadius: 18,
            background: "linear-gradient(135deg, #1565c0, #42a5f5)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 22,
            boxShadow: "0 4px 16px rgba(21,101,192,0.4)",
            marginTop: -10,
          }}>{n.icon}</div>
        ) : (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
            <span style={{ fontSize: 22 }}>{n.icon}</span>
            <span style={{ fontSize: 10.5, color: n.active ? "#1565c0" : "#9e9e9e", fontWeight: n.active ? 700 : 400 }}>{n.label}</span>
            {n.active && <div style={{ width: 16, height: 3, borderRadius: 2, background: "#1565c0" }} />}
          </div>
        ))}
      </div>
    </div>
  );
}
