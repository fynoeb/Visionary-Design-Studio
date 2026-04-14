export function DesktopLaporan() {
  const sidebar = [
    { icon: "📊", label: "Dashboard", active: false },
    { icon: "👶", label: "Data Balita", active: false },
    { icon: "📄", label: "Laporan", active: true },
    { icon: "👥", label: "Pengguna", active: false },
    { icon: "⚙️", label: "Pengaturan", active: false },
  ];
  const laporan = [
    { nama: "Laporan Bulanan April 2026", posyandu: "Semua Posyandu", tgl: "14 Apr 2026", status: "Siap", type: "Bulanan", size: "2.4 MB" },
    { nama: "Laporan Bulanan Maret 2026", posyandu: "Semua Posyandu", tgl: "14 Mar 2026", status: "Siap", type: "Bulanan", size: "2.1 MB" },
    { nama: "Laporan Triwulan Q1 2026", posyandu: "Semua Posyandu", tgl: "31 Mar 2026", status: "Siap", type: "Triwulan", size: "5.8 MB" },
    { nama: "Laporan Posyandu Mawar - Apr 2026", posyandu: "Pos. Mawar", tgl: "14 Apr 2026", status: "Siap", type: "Posyandu", size: "0.8 MB" },
    { nama: "Laporan Posyandu Melati - Apr 2026", posyandu: "Pos. Melati", tgl: "14 Apr 2026", status: "Siap", type: "Posyandu", size: "0.9 MB" },
    { nama: "Laporan Kasus Gizi Buruk - Apr 2026", posyandu: "Semua Posyandu", tgl: "14 Apr 2026", status: "Siap", type: "Khusus", size: "0.5 MB" },
    { nama: "Laporan Tahunan 2025", posyandu: "Semua Posyandu", tgl: "31 Des 2025", status: "Siap", type: "Tahunan", size: "12.3 MB" },
  ];
  const typeColor: Record<string, { bg: string; text: string }> = {
    Bulanan: { bg: "#e3f2fd", text: "#1565c0" },
    Triwulan: { bg: "#f3e5f5", text: "#6a1b9a" },
    Posyandu: { bg: "#e8f5e9", text: "#2e7d32" },
    Khusus: { bg: "#fff8e1", text: "#f57f17" },
    Tahunan: { bg: "#fce4ec", text: "#c62828" },
  };
  return (
    <div style={{ width: 1280, height: 800, display: "flex", overflow: "hidden", fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", background: "#f0f4f8" }}>
      {/* Sidebar */}
      <div style={{ width: 220, background: "linear-gradient(180deg, #0d2b70 0%, #1565c0 100%)", display: "flex", flexDirection: "column", padding: "0 0 24px" }}>
        <div style={{ padding: "24px 20px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 38, height: 38, borderRadius: 11, background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>👶</div>
          <div>
            <div style={{ color: "white", fontSize: 14.5, fontWeight: 800 }}>SIGIZI BALITA</div>
            <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 10 }}>Admin Dashboard</div>
          </div>
        </div>
        <nav style={{ flex: 1, padding: "12px 10px" }}>
          <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 10, fontWeight: 700, letterSpacing: 1.5, padding: "8px 10px 4px" }}>MENU UTAMA</p>
          {sidebar.map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 12, marginBottom: 2, background: item.active ? "rgba(255,255,255,0.15)" : "transparent", border: item.active ? "1px solid rgba(255,255,255,0.2)" : "1px solid transparent" }}>
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              <span style={{ color: item.active ? "white" : "rgba(255,255,255,0.65)", fontSize: 13.5, fontWeight: item.active ? 700 : 400 }}>{item.label}</span>
              {item.active && <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#69f0ae", marginLeft: "auto" }} />}
            </div>
          ))}
        </nav>
        <div style={{ padding: "12px 16px", margin: "0 10px", borderRadius: 14, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>👩‍⚕️</div>
          <div>
            <div style={{ color: "white", fontSize: 12.5, fontWeight: 600 }}>dr. Sari Wulandari</div>
            <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 10.5 }}>Bidan Koordinator</div>
          </div>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Top bar */}
        <div style={{ background: "white", padding: "0 28px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #e8edf2", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <div>
            <h2 style={{ fontSize: 17, fontWeight: 800, color: "#1a2a3a" }}>Laporan & Ekspor Data</h2>
            <p style={{ fontSize: 11.5, color: "#90a4ae" }}>Kelola dan unduh laporan gizi balita</p>
          </div>
          <button style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", borderRadius: 12, background: "linear-gradient(135deg, #1565c0, #1976d2)", border: "none", color: "white", fontSize: 13.5, fontWeight: 700, boxShadow: "0 4px 16px rgba(21,101,192,0.35)" }}>
            <span>➕</span> Buat Laporan Baru
          </button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflow: "auto", padding: "20px 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 16 }}>
            {/* Left: Generate report + list */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {/* Generate form */}
              <div style={{ background: "white", borderRadius: 18, padding: "22px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)" }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1a2a3a", marginBottom: 18 }}>Buat Laporan Baru</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 16 }}>
                  {[
                    { label: "JENIS LAPORAN", val: "Laporan Bulanan", icon: "▾" },
                    { label: "PERIODE", val: "April 2026", icon: "📅" },
                    { label: "POSYANDU", val: "Semua Posyandu", icon: "▾" },
                  ].map((f, i) => (
                    <div key={i}>
                      <label style={{ display: "block", fontSize: 10.5, fontWeight: 700, color: "#607d8b", letterSpacing: 0.8, marginBottom: 6 }}>{f.label}</label>
                      <div style={{ background: "#f8fafb", border: "1.5px solid #e0e8ef", borderRadius: 12, padding: "11px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: 13.5, color: "#1a2a3a" }}>{f.val}</span>
                        <span style={{ fontSize: 14, color: "#9e9e9e" }}>{f.icon}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: "block", fontSize: 10.5, fontWeight: 700, color: "#607d8b", letterSpacing: 0.8, marginBottom: 8 }}>KOMPONEN LAPORAN</label>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {[
                      "Distribusi Status Gizi", "Grafik Pertumbuhan", "Tren Bulanan",
                      "Data Per Posyandu", "Kasus Gizi Buruk", "Rekomendasi Tindak Lanjut"
                    ].map((c, i) => (
                      <div key={i} style={{
                        display: "flex", alignItems: "center", gap: 6, padding: "7px 12px",
                        borderRadius: 20, border: i < 4 ? "1.5px solid #1565c0" : "1.5px solid #e0e8ef",
                        background: i < 4 ? "#e3f2fd" : "white",
                        color: i < 4 ? "#1565c0" : "#9e9e9e", fontSize: 12.5, fontWeight: i < 4 ? 600 : 400,
                      }}>
                        {i < 4 && <div style={{ width: 14, height: 14, borderRadius: 4, background: "#1565c0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <svg width="8" height="7" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </div>}
                        {c}
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <button style={{ flex: 1, padding: "12px 0", borderRadius: 12, background: "#f0f4f8", border: "none", color: "#607d8b", fontWeight: 700, fontSize: 14 }}>
                    👁️ Preview
                  </button>
                  <button style={{ flex: 2, padding: "12px 0", borderRadius: 12, background: "linear-gradient(135deg, #1565c0, #1976d2)", border: "none", color: "white", fontWeight: 700, fontSize: 14, boxShadow: "0 4px 12px rgba(21,101,192,0.35)" }}>
                    📄 Generate & Unduh PDF
                  </button>
                </div>
              </div>

              {/* Recent reports */}
              <div style={{ background: "white", borderRadius: 18, padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a" }}>Daftar Laporan Tersedia</h3>
                  <div style={{ display: "flex", gap: 8 }}>
                    {["Semua", "Bulanan", "Triwulan", "Tahunan"].map((f, i) => (
                      <div key={i} style={{ padding: "5px 12px", borderRadius: 8, background: i === 0 ? "#1565c0" : "#f0f4f8", color: i === 0 ? "white" : "#9e9e9e", fontSize: 12, fontWeight: i === 0 ? 700 : 400 }}>{f}</div>
                    ))}
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {laporan.map((l, i) => {
                    const tc = typeColor[l.type];
                    return (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 14px", background: "#f8fafb", borderRadius: 14, border: "1px solid #e8edf2" }}>
                        <div style={{ width: 40, height: 40, borderRadius: 12, background: "#fce4ec", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>📄</div>
                        <div style={{ flex: 1 }}>
                          <p style={{ fontSize: 13.5, fontWeight: 700, color: "#1a2a3a", marginBottom: 3 }}>{l.nama}</p>
                          <p style={{ fontSize: 11.5, color: "#90a4ae" }}>{l.posyandu} · {l.tgl} · {l.size}</p>
                        </div>
                        <div style={{ background: tc.bg, borderRadius: 8, padding: "4px 10px" }}>
                          <span style={{ fontSize: 11, fontWeight: 700, color: tc.text }}>{l.type}</span>
                        </div>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button style={{ padding: "7px 14px", borderRadius: 9, background: "#e3f2fd", border: "none", color: "#1565c0", fontSize: 12.5, fontWeight: 600, cursor: "pointer" }}>👁️ Preview</button>
                          <button style={{ padding: "7px 14px", borderRadius: 9, background: "#1565c0", border: "none", color: "white", fontSize: 12.5, fontWeight: 700, cursor: "pointer" }}>⬇️ Unduh</button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Preview panel */}
            <div style={{ background: "white", borderRadius: 18, padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)", display: "flex", flexDirection: "column" }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a", marginBottom: 14 }}>Preview Laporan</h3>
              {/* Simulated PDF preview */}
              <div style={{ flex: 1, background: "#f8fafb", borderRadius: 14, border: "1px solid #e8edf2", padding: "20px", display: "flex", flexDirection: "column", gap: 14 }}>
                {/* PDF header */}
                <div style={{ textAlign: "center", borderBottom: "2px solid #1565c0", paddingBottom: 12 }}>
                  <div style={{ fontSize: 13, fontWeight: 800, color: "#1565c0", letterSpacing: 1 }}>PUSKESMAS PAUH — KECAMATAN PAUH</div>
                  <div style={{ fontSize: 11, fontWeight: 800, color: "#1a2a3a", marginTop: 4 }}>LAPORAN STATUS GIZI BALITA — APRIL 2026</div>
                </div>
                {/* Stats in PDF */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {[
                    { label: "Total Balita", val: "312", color: "#1565c0" },
                    { label: "Gizi Baik", val: "248 (79.5%)", color: "#43a047" },
                    { label: "Gizi Kurang", val: "47 (15.1%)", color: "#ffa000" },
                    { label: "Gizi Buruk", val: "17 (5.4%)", color: "#e53935" },
                  ].map((s, i) => (
                    <div key={i} style={{ background: "white", borderRadius: 8, padding: "10px", border: "1px solid #e8edf2" }}>
                      <div style={{ fontSize: 16, fontWeight: 800, color: s.color }}>{s.val}</div>
                      <div style={{ fontSize: 10, color: "#90a4ae", marginTop: 2 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
                {/* Chart placeholder */}
                <div style={{ background: "white", borderRadius: 8, padding: "12px", border: "1px solid #e8edf2" }}>
                  <div style={{ fontSize: 10.5, fontWeight: 700, color: "#607d8b", marginBottom: 10 }}>DISTRIBUSI STATUS GIZI PER POSYANDU</div>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 80 }}>
                    {[75, 85, 68, 78, 82].map((h, i) => (
                      <div key={i} style={{ flex: 1, height: h, background: "linear-gradient(180deg, #66bb6a, #43a047)", borderRadius: "3px 3px 0 0", position: "relative" }}>
                        <div style={{ position: "absolute", top: -16, left: "50%", transform: "translateX(-50%)", fontSize: 8, color: "#43a047", fontWeight: 700 }}>{h}%</div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Signature */}
                <div style={{ marginTop: "auto", textAlign: "right", borderTop: "1px solid #e8edf2", paddingTop: 12 }}>
                  <p style={{ fontSize: 10, color: "#90a4ae" }}>Padang, 14 April 2026</p>
                  <p style={{ fontSize: 10, color: "#90a4ae" }}>Bidan Koordinator Puskesmas Pauh</p>
                  <p style={{ fontSize: 10.5, fontWeight: 700, color: "#1a2a3a", marginTop: 20 }}>dr. Sari Wulandari</p>
                </div>
              </div>
              <button style={{ marginTop: 12, padding: "12px 0", borderRadius: 12, background: "linear-gradient(135deg, #1565c0, #1976d2)", border: "none", color: "white", fontWeight: 700, fontSize: 14, boxShadow: "0 4px 12px rgba(21,101,192,0.3)" }}>
                ⬇️ Unduh PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
