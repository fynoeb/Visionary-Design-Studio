export function MobileRiwayat() {
  const riwayat = [
    { tgl: "14 Apr 2026", nama: "Aisyah Putri", status: "Gizi Baik", bb: "11.2", tag: "good" },
    { tgl: "14 Apr 2026", nama: "Budi Santoso", status: "Gizi Kurang", bb: "8.6", tag: "warn" },
    { tgl: "14 Apr 2026", nama: "Dani Putra", status: "Gizi Buruk", bb: "6.1", tag: "bad" },
    { tgl: "15 Mar 2026", nama: "Aisyah Putri", status: "Gizi Baik", bb: "10.9", tag: "good" },
    { tgl: "15 Mar 2026", nama: "Budi Santoso", status: "Gizi Kurang", bb: "8.3", tag: "warn" },
    { tgl: "15 Mar 2026", nama: "Citra Dewi", status: "Gizi Baik", bb: "13.5", tag: "good" },
  ];
  const statusColor: Record<string, { bg: string; text: string; dot: string }> = {
    good: { bg: "#e8f5e9", text: "#2e7d32", dot: "#43a047" },
    warn: { bg: "#fff8e1", text: "#f57f17", dot: "#ffa000" },
    bad: { bg: "#fce4ec", text: "#b71c1c", dot: "#e53935" },
  };
  const groups: Record<string, typeof riwayat> = {};
  riwayat.forEach(r => { if (!groups[r.tgl]) groups[r.tgl] = []; groups[r.tgl].push(r); });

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
          <div style={{ width: 20, height: 10, border: "1.5px solid rgba(255,255,255,0.8)", borderRadius: 2.5, position: "relative" }}>
            <div style={{ position: "absolute", left: 1, top: 1, bottom: 1, right: 5, background: "white", borderRadius: 1 }} />
          </div>
        </div>
      </div>

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1565c0 0%, #1976d2 100%)", padding: "14px 22px 22px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 36, height: 36, borderRadius: 11, background: "rgba(255,255,255,0.18)", border: "1.5px solid rgba(255,255,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round"><path d="M19 12H5M12 5l-7 7 7 7" /></svg>
          </div>
          <div>
            <h2 style={{ color: "white", fontSize: 18, fontWeight: 700 }}>Riwayat Data</h2>
            <p style={{ color: "rgba(255,255,255,0.72)", fontSize: 12 }}>Semua pengukuran tercatat</p>
          </div>
        </div>
        <div style={{ width: 36, height: 36, borderRadius: 11, background: "rgba(255,255,255,0.18)", border: "1.5px solid rgba(255,255,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
        </div>
      </div>

      {/* Filter chips */}
      <div style={{ background: "white", padding: "12px 16px", display: "flex", gap: 8, overflowX: "auto", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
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
      <div style={{ padding: "0 16px 100px" }}>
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
                  <div key={i} style={{
                    background: "white", borderRadius: 16, padding: "12px 14px",
                    display: "flex", alignItems: "center", gap: 12,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                    border: "1px solid rgba(0,0,0,0.05)",
                  }}>
                    <div style={{ width: 40, height: 40, borderRadius: 12, background: "#e3f2fd", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>👶</div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 14, fontWeight: 600, color: "#1a2a3a", marginBottom: 2 }}>{r.nama}</p>
                      <p style={{ fontSize: 11.5, color: "#607d8b" }}>BB: {r.bb} kg</p>
                    </div>
                    <div>
                      <div style={{ background: c.bg, borderRadius: 8, padding: "4px 8px", display: "flex", alignItems: "center", gap: 4 }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: c.dot }} />
                        <span style={{ fontSize: 11, fontWeight: 600, color: c.text }}>{r.status}</span>
                      </div>
                      <div style={{ marginTop: 4, textAlign: "right" }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#b0bec5" strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6" /></svg>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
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
          { icon: "📋", label: "Data", active: true },
          { icon: "➕", label: "Input", main: true },
          { icon: "🔔", label: "Notifikasi" },
          { icon: "👤", label: "Profil" },
        ].map((n, i) => (n as any).main ? (
          <div key={i} style={{ width: 52, height: 52, borderRadius: 18, background: "linear-gradient(135deg, #1565c0, #42a5f5)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, boxShadow: "0 4px 16px rgba(21,101,192,0.4)", marginTop: -10 }}>{n.icon}</div>
        ) : (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
            <span style={{ fontSize: 22 }}>{n.icon}</span>
            <span style={{ fontSize: 10.5, color: (n as any).active ? "#1565c0" : "#9e9e9e", fontWeight: (n as any).active ? 700 : 400 }}>{n.label}</span>
            {(n as any).active && <div style={{ width: 16, height: 3, borderRadius: 2, background: "#1565c0" }} />}
          </div>
        ))}
      </div>
    </div>
  );
}
