export function DesktopDashboard() {
  const sidebar = [
    { icon: "📊", label: "Dashboard", active: true },
    { icon: "👶", label: "Data Balita", active: false },
    { icon: "📄", label: "Laporan", active: false },
    { icon: "👥", label: "Pengguna", active: false },
    { icon: "⚙️", label: "Pengaturan", active: false },
  ];
  const stats = [
    { label: "Total Balita", val: "312", sub: "dari 21 Posyandu", icon: "👶", color: "#1565c0", bg: "#e3f2fd", trend: "+12 bulan ini" },
    { label: "Gizi Baik", val: "248", sub: "79.5% dari total", icon: "✅", color: "#2e7d32", bg: "#e8f5e9", trend: "+8 bulan ini" },
    { label: "Gizi Kurang", val: "47", sub: "15.1% dari total", icon: "⚠️", color: "#f57f17", bg: "#fff8e1", trend: "-3 bulan ini" },
    { label: "Gizi Buruk", val: "17", sub: "5.4% dari total", icon: "🚨", color: "#c62828", bg: "#fce4ec", trend: "-1 bulan ini" },
  ];
  const posyandu = [
    { name: "Pos. Mawar", total: 47, baik: 38, kurang: 7, buruk: 2 },
    { name: "Pos. Melati", total: 52, baik: 44, kurang: 6, buruk: 2 },
    { name: "Pos. Anggrek", total: 38, baik: 28, kurang: 8, buruk: 2 },
    { name: "Pos. Dahlia", total: 41, baik: 35, kurang: 4, buruk: 2 },
    { name: "Pos. Kenanga", total: 45, baik: 36, kurang: 7, buruk: 2 },
  ];
  const recent = [
    { nama: "Aisyah Putri", posyandu: "Mawar", status: "Gizi Baik", tgl: "14/04/2026", tag: "good" },
    { nama: "Budi Santoso", posyandu: "Melati", status: "Gizi Kurang", tgl: "14/04/2026", tag: "warn" },
    { nama: "Dani Putra", posyandu: "Anggrek", status: "Gizi Buruk", tgl: "14/04/2026", tag: "bad" },
    { nama: "Citra Dewi", posyandu: "Dahlia", status: "Gizi Baik", tgl: "13/04/2026", tag: "good" },
    { nama: "Faiz Rahman", posyandu: "Kenanga", status: "Gizi Baik", tgl: "13/04/2026", tag: "good" },
  ];
  const statusColor: Record<string, { bg: string; text: string; dot: string }> = {
    good: { bg: "#e8f5e9", text: "#2e7d32", dot: "#43a047" },
    warn: { bg: "#fff8e1", text: "#f57f17", dot: "#ffa000" },
    bad: { bg: "#fce4ec", text: "#b71c1c", dot: "#e53935" },
  };

  return (
    <div style={{
      width: 1280, height: 800, display: "flex", overflow: "hidden",
      fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      background: "#f0f4f8",
    }}>
      {/* Sidebar */}
      <div style={{
        width: 220, background: "linear-gradient(180deg, #0d2b70 0%, #1565c0 100%)",
        display: "flex", flexDirection: "column",
        padding: "0 0 24px",
        boxShadow: "4px 0 20px rgba(13,43,112,0.15)",
      }}>
        {/* Logo */}
        <div style={{ padding: "24px 20px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 11,
              background: "rgba(255,255,255,0.15)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20,
            }}>👶</div>
            <div>
              <div style={{ color: "white", fontSize: 14.5, fontWeight: 800 }}>SIGIZI BALITA</div>
              <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 10 }}>Admin Dashboard</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 10px" }}>
          <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 10, fontWeight: 700, letterSpacing: 1.5, padding: "8px 10px 4px" }}>MENU UTAMA</p>
          {sidebar.map((item, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "10px 12px",
              borderRadius: 12, marginBottom: 2,
              background: item.active ? "rgba(255,255,255,0.15)" : "transparent",
              cursor: "pointer",
              border: item.active ? "1px solid rgba(255,255,255,0.2)" : "1px solid transparent",
            }}>
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              <span style={{ color: item.active ? "white" : "rgba(255,255,255,0.65)", fontSize: 13.5, fontWeight: item.active ? 700 : 400 }}>{item.label}</span>
              {item.active && <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#69f0ae", marginLeft: "auto" }} />}
            </div>
          ))}
        </nav>

        {/* User */}
        <div style={{ padding: "12px 16px", margin: "0 10px", borderRadius: 14, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>👩‍⚕️</div>
            <div>
              <div style={{ color: "white", fontSize: 12.5, fontWeight: 600 }}>dr. Sari Wulandari</div>
              <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 10.5 }}>Bidan Koordinator</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Top bar */}
        <div style={{ background: "white", padding: "0 28px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #e8edf2", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <div>
            <h2 style={{ fontSize: 17, fontWeight: 800, color: "#1a2a3a" }}>Dashboard Statistik Gizi</h2>
            <p style={{ fontSize: 11.5, color: "#90a4ae" }}>Senin, 14 April 2026 · Kecamatan Pauh</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* Period selector */}
            <div style={{ display: "flex", background: "#f0f4f8", borderRadius: 10, padding: 3, gap: 2 }}>
              {["Minggu", "Bulan", "Kuartal", "Tahun"].map((p, i) => (
                <div key={i} style={{ padding: "6px 12px", borderRadius: 8, background: i === 1 ? "white" : "transparent", fontSize: 12.5, color: i === 1 ? "#1565c0" : "#9e9e9e", fontWeight: i === 1 ? 700 : 400, boxShadow: i === 1 ? "0 1px 4px rgba(0,0,0,0.08)" : "none" }}>{p}</div>
              ))}
            </div>
            <button style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 18px", borderRadius: 10, background: "linear-gradient(135deg, #1565c0, #1976d2)", border: "none", color: "white", fontSize: 13, fontWeight: 700, boxShadow: "0 4px 12px rgba(21,101,192,0.3)" }}>
              <span>📄</span> Ekspor PDF
            </button>
          </div>
        </div>

        {/* Content area */}
        <div style={{ flex: 1, overflow: "auto", padding: "20px 24px" }}>
          {/* Stats cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 14, marginBottom: 20 }}>
            {stats.map((s, i) => (
              <div key={i} style={{
                background: "white", borderRadius: 18, padding: "18px 18px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                border: "1px solid rgba(0,0,0,0.04)",
                display: "flex", flexDirection: "column",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ width: 44, height: 44, borderRadius: 14, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{s.icon}</div>
                  <div style={{ background: "#f0f9f0", borderRadius: 8, padding: "3px 8px" }}>
                    <span style={{ fontSize: 11, color: "#2e7d32", fontWeight: 600 }}>{s.trend}</span>
                  </div>
                </div>
                <div style={{ marginTop: 14 }}>
                  <div style={{ fontSize: 32, fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.val}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#1a2a3a", marginTop: 6 }}>{s.label}</div>
                  <div style={{ fontSize: 11.5, color: "#90a4ae", marginTop: 3 }}>{s.sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Chart + Recent row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 14 }}>
            {/* Chart area */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {/* Bar chart mockup */}
              <div style={{ background: "white", borderRadius: 18, padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                  <div>
                    <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a" }}>Distribusi Status Gizi per Posyandu</h3>
                    <p style={{ fontSize: 11.5, color: "#90a4ae", marginTop: 2 }}>21 Posyandu · April 2026</p>
                  </div>
                  <div style={{ display: "flex", gap: 14 }}>
                    {[["#43a047", "Baik"], ["#ffa000", "Kurang"], ["#e53935", "Buruk"]].map(([c, l]) => (
                      <div key={l} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                        <div style={{ width: 10, height: 10, borderRadius: 3, background: c }} />
                        <span style={{ fontSize: 11.5, color: "#607d8b" }}>{l}</span>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Bars */}
                <div style={{ display: "flex", alignItems: "flex-end", gap: 16, height: 140, paddingBottom: 24, position: "relative", borderBottom: "1px solid #f0f4f8" }}>
                  {/* Y-axis lines */}
                  {[100, 75, 50, 25].map((v) => (
                    <div key={v} style={{ position: "absolute", left: 0, right: 0, borderTop: "1px solid #f0f4f8", bottom: 24 + v * 1.16 }}>
                      <span style={{ position: "absolute", left: -4, top: -8, fontSize: 9, color: "#b0bec5", transform: "translateX(-100%)" }}>{v}</span>
                    </div>
                  ))}
                  {posyandu.map((pos, i) => (
                    <div key={i} style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: 3, position: "relative" }}>
                      <div style={{ flex: 1, height: pos.baik * 2.7, background: "linear-gradient(180deg, #66bb6a, #43a047)", borderRadius: "4px 4px 0 0" }} />
                      <div style={{ flex: 1, height: pos.kurang * 2.7, background: "linear-gradient(180deg, #ffd54f, #ffa000)", borderRadius: "4px 4px 0 0" }} />
                      <div style={{ flex: 1, height: Math.max(pos.buruk * 2.7, 8), background: "linear-gradient(180deg, #ef9a9a, #e53935)", borderRadius: "4px 4px 0 0" }} />
                      <div style={{ position: "absolute", bottom: -20, left: "50%", transform: "translateX(-50%)", fontSize: 9, color: "#90a4ae", whiteSpace: "nowrap" }}>{pos.name.replace("Pos. ", "")}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Donut chart */}
              <div style={{ background: "white", borderRadius: 18, padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)", display: "flex", alignItems: "center", gap: 28 }}>
                {/* Donut visual */}
                <div style={{ position: "relative", width: 110, height: 110, flexShrink: 0 }}>
                  <svg width="110" height="110" viewBox="0 0 110 110">
                    <circle cx="55" cy="55" r="42" fill="none" stroke="#f0f4f8" strokeWidth="18" />
                    <circle cx="55" cy="55" r="42" fill="none" stroke="#43a047" strokeWidth="18" strokeDasharray="209 55" strokeLinecap="round" transform="rotate(-90 55 55)" />
                    <circle cx="55" cy="55" r="42" fill="none" stroke="#ffa000" strokeWidth="18" strokeDasharray="48 216" strokeLinecap="round" strokeDashoffset="-209" transform="rotate(-90 55 55)" />
                    <circle cx="55" cy="55" r="42" fill="none" stroke="#e53935" strokeWidth="18" strokeDasharray="17 247" strokeLinecap="round" strokeDashoffset="-257" transform="rotate(-90 55 55)" />
                  </svg>
                  <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontSize: 22, fontWeight: 800, color: "#1a2a3a" }}>312</span>
                    <span style={{ fontSize: 10, color: "#90a4ae" }}>Balita</span>
                  </div>
                </div>
                <div>
                  <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a", marginBottom: 14 }}>Proporsi Status Gizi</h3>
                  {[
                    { label: "Gizi Baik", val: "248 (79.5%)", color: "#43a047", bg: "#e8f5e9" },
                    { label: "Gizi Kurang", val: "47 (15.1%)", color: "#ffa000", bg: "#fff8e1" },
                    { label: "Gizi Buruk", val: "17 (5.4%)", color: "#e53935", bg: "#fce4ec" },
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                      <div style={{ width: 28, height: 28, borderRadius: 8, background: item.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <div style={{ width: 10, height: 10, borderRadius: 3, background: item.color }} />
                      </div>
                      <span style={{ fontSize: 13, color: "#455a64", flex: 1 }}>{item.label}</span>
                      <span style={{ fontSize: 13, fontWeight: 700, color: item.color }}>{item.val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent activity */}
            <div style={{ background: "white", borderRadius: 18, padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)", display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a" }}>Aktivitas Terbaru</h3>
                <span style={{ fontSize: 12, color: "#1565c0", fontWeight: 600 }}>Lihat semua</span>
              </div>
              <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column", gap: 10 }}>
                {recent.map((r, i) => {
                  const c = statusColor[r.tag];
                  return (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "#f8fafb", borderRadius: 12, border: "1px solid #e8edf2" }}>
                      <div style={{ width: 36, height: 36, borderRadius: 11, background: "#e3f2fd", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>👶</div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: 13, fontWeight: 600, color: "#1a2a3a" }}>{r.nama}</p>
                        <p style={{ fontSize: 11, color: "#90a4ae" }}>{r.posyandu} · {r.tgl}</p>
                      </div>
                      <div style={{ background: c.bg, borderRadius: 8, padding: "3px 8px", display: "flex", alignItems: "center", gap: 4 }}>
                        <div style={{ width: 5, height: 5, borderRadius: "50%", background: c.dot }} />
                        <span style={{ fontSize: 10.5, fontWeight: 600, color: c.text }}>{r.status}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <button style={{
                marginTop: 14, padding: "11px 0", borderRadius: 12,
                background: "#f0f4f8", border: "none",
                color: "#1565c0", fontWeight: 700, fontSize: 13,
              }}>
                Lihat Semua Data →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
