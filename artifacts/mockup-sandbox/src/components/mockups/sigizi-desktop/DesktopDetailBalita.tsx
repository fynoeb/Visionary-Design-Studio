export function DesktopDetailBalita() {
  const sidebar = [
    { icon: "📊", label: "Dashboard", active: false },
    { icon: "👶", label: "Data Balita", active: true },
    { icon: "📄", label: "Laporan", active: false },
    { icon: "👥", label: "Pengguna", active: false },
    { icon: "⚙️", label: "Pengaturan", active: false },
  ];
  const riwayat = [
    { tgl: "14 Apr 2026", bb: 11.5, tb: 88.2, lk: 48.1, lila: 14.5, status: "Gizi Baik", tag: "good" },
    { tgl: "14 Mar 2026", bb: 11.2, tb: 87.5, lk: 47.8, lila: 14.2, status: "Gizi Baik", tag: "good" },
    { tgl: "14 Feb 2026", bb: 10.9, tb: 86.1, lk: 47.5, lila: 14.0, status: "Gizi Baik", tag: "good" },
    { tgl: "14 Jan 2026", bb: 10.5, tb: 84.8, lk: 47.2, lila: 13.8, status: "Gizi Baik", tag: "good" },
    { tgl: "14 Des 2025", bb: 10.2, tb: 83.0, lk: 46.9, lila: 13.6, status: "Gizi Baik", tag: "good" },
  ];
  const statusColor: Record<string, { bg: string; text: string; dot: string }> = {
    good: { bg: "#e8f5e9", text: "#2e7d32", dot: "#43a047" },
    warn: { bg: "#fff8e1", text: "#f57f17", dot: "#ffa000" },
    bad: { bg: "#fce4ec", text: "#b71c1c", dot: "#e53935" },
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
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#f0f4f8", borderRadius: 8, padding: "6px 12px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9e9e9e" strokeWidth="2" strokeLinecap="round"><path d="M19 12H5M12 5l-7 7 7 7" /></svg>
              <span style={{ fontSize: 13, color: "#607d8b" }}>Data Balita</span>
            </div>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d0d0d0" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
            <h2 style={{ fontSize: 16, fontWeight: 800, color: "#1a2a3a" }}>Detail: Aisyah Putri</h2>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button style={{ padding: "9px 16px", borderRadius: 10, background: "white", border: "1.5px solid #e0e8ef", color: "#607d8b", fontSize: 13, fontWeight: 600 }}>✏️ Edit Data</button>
            <button style={{ padding: "9px 16px", borderRadius: 10, background: "linear-gradient(135deg, #1565c0, #1976d2)", border: "none", color: "white", fontSize: 13, fontWeight: 700, boxShadow: "0 4px 12px rgba(21,101,192,0.3)" }}>📄 Ekspor PDF</button>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflow: "auto", padding: "20px 24px", display: "grid", gridTemplateColumns: "340px 1fr", gap: 16 }}>
          {/* Left: Profile card */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {/* Identity */}
            <div style={{ background: "white", borderRadius: 18, padding: "22px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 20 }}>
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg, #e3f2fd, #bbdefb)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, marginBottom: 12, border: "3px solid white", boxShadow: "0 4px 16px rgba(21,101,192,0.15)" }}>👧</div>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: "#1a2a3a", marginBottom: 4 }}>Aisyah Putri</h3>
                <div style={{ background: "#e8f5e9", borderRadius: 10, padding: "4px 12px", display: "flex", alignItems: "center", gap: 5 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#43a047" }} />
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#2e7d32" }}>Gizi Baik</span>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 0, borderTop: "1px solid #f0f4f8", paddingTop: 14 }}>
                {[
                  { label: "NIK Balita", val: "1371024502840001" },
                  { label: "Jenis Kelamin", val: "Perempuan (♀)" },
                  { label: "Tanggal Lahir", val: "10 Februari 2024" },
                  { label: "Usia Saat Ini", val: "26 Bulan 4 Hari" },
                  { label: "Nama Ibu", val: "Dewi Rahayu" },
                  { label: "Posyandu", val: "Posyandu Mawar" },
                  { label: "Kelurahan", val: "Limau Manis" },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: i < 6 ? "1px solid #f5f5f5" : "none" }}>
                    <span style={{ fontSize: 12.5, color: "#90a4ae" }}>{item.label}</span>
                    <span style={{ fontSize: 12.5, fontWeight: 600, color: "#1a2a3a", textAlign: "right", maxWidth: 160 }}>{item.val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Latest measurement summary */}
            <div style={{ background: "white", borderRadius: 18, padding: "18px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)" }}>
              <h4 style={{ fontSize: 13, fontWeight: 700, color: "#1a2a3a", marginBottom: 12 }}>Pengukuran Terakhir — 14 Apr 2026</h4>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  { label: "Berat Badan", val: "11.5 kg", icon: "⚖️" },
                  { label: "Tinggi Badan", val: "88.2 cm", icon: "📏" },
                  { label: "Lingkar Kepala", val: "48.1 cm", icon: "🧠" },
                  { label: "Lingkar Lengan", val: "14.5 cm", icon: "💪" },
                ].map((d, i) => (
                  <div key={i} style={{ background: "#f8fafb", borderRadius: 12, padding: "10px 12px", border: "1px solid #e8edf2" }}>
                    <div style={{ fontSize: 18, marginBottom: 6 }}>{d.icon}</div>
                    <div style={{ fontSize: 15, fontWeight: 800, color: "#1a2a3a" }}>{d.val}</div>
                    <div style={{ fontSize: 10.5, color: "#90a4ae", marginTop: 2 }}>{d.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Charts + Riwayat */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {/* Growth chart mockup */}
            <div style={{ background: "white", borderRadius: 18, padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                <div>
                  <h4 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a" }}>Grafik Pertumbuhan Berat Badan</h4>
                  <p style={{ fontSize: 11.5, color: "#90a4ae", marginTop: 2 }}>5 bulan terakhir · dalam kg</p>
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  {[["#1565c0", "BB Aktual"], ["#43a047", "Median WHO"]].map(([c, l]) => (
                    <div key={l} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <div style={{ width: 20, height: 3, borderRadius: 2, background: c }} />
                      <span style={{ fontSize: 11.5, color: "#607d8b" }}>{l}</span>
                    </div>
                  ))}
                </div>
              </div>
              {/* Simple line chart */}
              <svg width="100%" height="120" viewBox="0 0 700 120" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1565c0" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#1565c0" stopOpacity="0.01" />
                  </linearGradient>
                </defs>
                {/* Grid lines */}
                {[0, 1, 2, 3].map(i => (
                  <line key={i} x1="0" y1={15 + i * 30} x2="700" y2={15 + i * 30} stroke="#f0f4f8" strokeWidth="1" />
                ))}
                {/* Area */}
                <path d="M 60 88 L 200 82 L 340 76 L 480 70 L 630 62 L 630 110 L 60 110 Z" fill="url(#chartGrad)" />
                {/* Line */}
                <path d="M 60 88 L 200 82 L 340 76 L 480 70 L 630 62" stroke="#1565c0" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                {/* WHO median */}
                <path d="M 60 80 L 200 77 L 340 74 L 480 71 L 630 68" stroke="#43a047" strokeWidth="1.5" fill="none" strokeDasharray="5 4" strokeLinecap="round" />
                {/* Dots */}
                {[[60, 88], [200, 82], [340, 76], [480, 70], [630, 62]].map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r="5" fill="white" stroke="#1565c0" strokeWidth="2.5" />
                ))}
                {/* Labels */}
                {[["Des '25", 60], ["Jan '26", 200], ["Feb '26", 340], ["Mar '26", 480], ["Apr '26", 630]].map(([l, x]) => (
                  <text key={l} x={x as number} y="118" textAnchor="middle" fontSize="9" fill="#b0bec5">{l}</text>
                ))}
                {/* Values */}
                {[[60, 84, "10.2"], [200, 78, "10.5"], [340, 72, "10.9"], [480, 66, "11.2"], [630, 57, "11.5"]].map(([x, y, v]) => (
                  <text key={v} x={x as number} y={y as number} textAnchor="middle" fontSize="9.5" fill="#1565c0" fontWeight="700">{v}</text>
                ))}
              </svg>
            </div>

            {/* Z-Score indicators */}
            <div style={{ background: "white", borderRadius: 18, padding: "18px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)" }}>
              <h4 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a", marginBottom: 14 }}>Status Gizi Berdasarkan Z-Score (Pengukuran Terakhir)</h4>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  { label: "BB/U", val: "-0.8 SD", status: "Normal", color: "#43a047", bg: "#e8f5e9", desc: "Berat Badan/Umur" },
                  { label: "TB/U", val: "-1.2 SD", status: "Normal", color: "#43a047", bg: "#e8f5e9", desc: "Tinggi Badan/Umur" },
                  { label: "BB/TB", val: "-0.5 SD", status: "Normal", color: "#43a047", bg: "#e8f5e9", desc: "Berat Badan/Tinggi" },
                  { label: "IMT/U", val: "-0.3 SD", status: "Normal", color: "#43a047", bg: "#e8f5e9", desc: "Indeks Massa Tubuh/Umur" },
                ].map((z, i) => (
                  <div key={i} style={{ background: z.bg, borderRadius: 14, padding: "14px", border: `1.5px solid ${z.color}33` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <span style={{ fontSize: 12, color: "#607d8b" }}>{z.desc}</span>
                      <div style={{ background: "white", borderRadius: 8, padding: "3px 8px" }}>
                        <span style={{ fontSize: 11, fontWeight: 700, color: z.color }}>{z.status}</span>
                      </div>
                    </div>
                    <div style={{ marginTop: 10, fontSize: 22, fontWeight: 800, color: z.color }}>{z.val}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#455a64", marginTop: 2 }}>{z.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Riwayat table */}
            <div style={{ background: "white", borderRadius: 18, padding: "18px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)", flex: 1 }}>
              <h4 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a", marginBottom: 14 }}>Riwayat Pengukuran</h4>
              <div style={{ overflow: "hidden", borderRadius: 12, border: "1px solid #e8edf2" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr 0.8fr 0.8fr 0.8fr 1fr", background: "#f8fafb", borderBottom: "1px solid #e8edf2", padding: "0 14px" }}>
                  {["Tanggal", "BB (kg)", "TB (cm)", "LK (cm)", "LiLA (cm)", "Status"].map((h, i) => (
                    <div key={i} style={{ padding: "10px 6px", fontSize: 11, fontWeight: 700, color: "#90a4ae", letterSpacing: 0.5 }}>{h}</div>
                  ))}
                </div>
                {riwayat.map((r, i) => {
                  const c = statusColor[r.tag];
                  return (
                    <div key={i} style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr 0.8fr 0.8fr 0.8fr 1fr", borderBottom: i < riwayat.length - 1 ? "1px solid #f5f5f5" : "none", padding: "0 14px", background: i === 0 ? "#fafcff" : "white" }}>
                      <div style={{ padding: "10px 6px", fontSize: 12.5, color: "#1a2a3a", fontWeight: i === 0 ? 700 : 400, display: "flex", alignItems: "center" }}>{r.tgl} {i === 0 && <span style={{ marginLeft: 6, background: "#e3f2fd", color: "#1565c0", fontSize: 9, fontWeight: 700, padding: "1px 5px", borderRadius: 4 }}>TERBARU</span>}</div>
                      <div style={{ padding: "10px 6px", fontSize: 12.5, fontWeight: 700, color: "#1a2a3a", display: "flex", alignItems: "center" }}>{r.bb}</div>
                      <div style={{ padding: "10px 6px", fontSize: 12.5, fontWeight: 700, color: "#1a2a3a", display: "flex", alignItems: "center" }}>{r.tb}</div>
                      <div style={{ padding: "10px 6px", fontSize: 12.5, color: "#607d8b", display: "flex", alignItems: "center" }}>{r.lk}</div>
                      <div style={{ padding: "10px 6px", fontSize: 12.5, color: "#607d8b", display: "flex", alignItems: "center" }}>{r.lila}</div>
                      <div style={{ padding: "10px 6px", display: "flex", alignItems: "center" }}>
                        <div style={{ background: c.bg, borderRadius: 7, padding: "3px 8px", display: "flex", alignItems: "center", gap: 4 }}>
                          <div style={{ width: 5, height: 5, borderRadius: "50%", background: c.dot }} />
                          <span style={{ fontSize: 11, fontWeight: 700, color: c.text }}>{r.status}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
