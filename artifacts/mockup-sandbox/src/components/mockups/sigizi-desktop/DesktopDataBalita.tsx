export function DesktopDataBalita() {
  const sidebar = [
    { icon: "📊", label: "Dashboard", active: false },
    { icon: "👶", label: "Data Balita", active: true },
    { icon: "📄", label: "Laporan", active: false },
    { icon: "👥", label: "Pengguna", active: false },
    { icon: "⚙️", label: "Pengaturan", active: false },
  ];
  const data = [
    { no: 1, nama: "Aisyah Putri", nik: "1371...3001", tgl: "10/02/2024", usia: "26 bln", jk: "P", posyandu: "Mawar", bb: "11.5", tb: "88.2", status: "Gizi Baik", tag: "good" },
    { no: 2, nama: "Budi Santoso", nik: "1371...4001", tgl: "15/10/2023", usia: "30 bln", jk: "L", posyandu: "Melati", bb: "9.2", tb: "86.0", status: "Gizi Kurang", tag: "warn" },
    { no: 3, nama: "Citra Dewi", nik: "1371...2001", tgl: "05/04/2023", usia: "36 bln", jk: "P", posyandu: "Anggrek", bb: "13.8", tb: "95.4", status: "Gizi Baik", tag: "good" },
    { no: 4, nama: "Dani Putra", nik: "1371...5001", tgl: "20/04/2025", usia: "12 bln", jk: "L", posyandu: "Dahlia", bb: "6.1", tb: "68.3", status: "Gizi Buruk", tag: "bad" },
    { no: 5, nama: "Eva Susanti", nik: "1371...6001", tgl: "03/07/2024", usia: "21 bln", jk: "P", posyandu: "Kenanga", bb: "10.8", tb: "83.1", status: "Gizi Baik", tag: "good" },
    { no: 6, nama: "Farhan Ahmad", nik: "1371...7001", tgl: "18/09/2024", usia: "19 bln", jk: "L", posyandu: "Mawar", bb: "9.9", tb: "80.5", status: "Gizi Baik", tag: "good" },
    { no: 7, nama: "Gina Kartika", nik: "1371...8001", tgl: "22/01/2025", usia: "15 bln", jk: "P", posyandu: "Melati", bb: "8.1", tb: "74.2", status: "Gizi Kurang", tag: "warn" },
    { no: 8, nama: "Hendra Saputra", nik: "1371...9001", tgl: "11/06/2024", usia: "22 bln", jk: "L", posyandu: "Anggrek", bb: "11.2", tb: "85.8", status: "Gizi Baik", tag: "good" },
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
          <div>
            <h2 style={{ fontSize: 17, fontWeight: 800, color: "#1a2a3a" }}>Data Seluruh Balita</h2>
            <p style={{ fontSize: 11.5, color: "#90a4ae" }}>312 balita terdaftar · 21 Posyandu</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button style={{ display: "flex", alignItems: "center", gap: 7, padding: "9px 16px", borderRadius: 10, background: "white", border: "1.5px solid #e0e8ef", color: "#607d8b", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              <span>🔽</span> Filter
            </button>
            <button style={{ display: "flex", alignItems: "center", gap: 7, padding: "9px 16px", borderRadius: 10, background: "white", border: "1.5px solid #e0e8ef", color: "#607d8b", fontSize: 13, fontWeight: 600 }}>
              <span>📥</span> Ekspor Excel
            </button>
            <button style={{ display: "flex", alignItems: "center", gap: 7, padding: "9px 18px", borderRadius: 10, background: "linear-gradient(135deg, #1565c0, #1976d2)", border: "none", color: "white", fontSize: 13, fontWeight: 700, boxShadow: "0 4px 12px rgba(21,101,192,0.3)" }}>
              <span>➕</span> Tambah Data
            </button>
          </div>
        </div>

        {/* Filters bar */}
        <div style={{ background: "white", padding: "12px 28px", borderBottom: "1px solid #e8edf2", display: "flex", alignItems: "center", gap: 12 }}>
          {/* Search */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#f0f4f8", borderRadius: 10, padding: "9px 14px", flex: "0 0 280px" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9e9e9e" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
            <span style={{ fontSize: 13.5, color: "#9e9e9e" }}>Cari nama balita...</span>
          </div>
          {/* Filter pills */}
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ fontSize: 12, color: "#90a4ae", fontWeight: 600 }}>Filter:</span>
            {["Posyandu", "Status Gizi", "Usia", "Jenis Kelamin"].map((f, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 5, padding: "6px 12px", background: "#f0f4f8", borderRadius: 8, border: "1px solid #e0e8ef", fontSize: 12.5, color: "#607d8b", cursor: "pointer" }}>
                {f} <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9l6 6 6-6" /></svg>
              </div>
            ))}
            <div style={{ display: "flex", alignItems: "center", gap: 5, padding: "6px 12px", background: "#e3f2fd", borderRadius: 8, border: "1.5px solid #90caf9", fontSize: 12.5, color: "#1565c0", fontWeight: 700 }}>
              Gizi Baik ×
            </div>
          </div>
          <div style={{ marginLeft: "auto", fontSize: 12.5, color: "#90a4ae" }}>Menampilkan 8 dari 312 data</div>
        </div>

        {/* Table */}
        <div style={{ flex: 1, overflow: "auto", padding: "16px 24px 20px" }}>
          <div style={{ background: "white", borderRadius: 18, boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)", overflow: "hidden" }}>
            {/* Table header */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "40px 1.8fr 1fr 0.8fr 0.8fr 0.7fr 1fr 0.7fr 0.7fr 1.1fr 100px",
              background: "#f8fafb", borderBottom: "1.5px solid #e8edf2",
              padding: "0 16px",
            }}>
              {["No", "Nama Balita", "NIK", "Tgl Lahir", "Usia", "JK", "Posyandu", "BB(kg)", "TB(cm)", "Status Gizi", "Aksi"].map((h, i) => (
                <div key={i} style={{ padding: "12px 8px", fontSize: 11.5, fontWeight: 700, color: "#607d8b", letterSpacing: 0.5 }}>{h}</div>
              ))}
            </div>
            {/* Rows */}
            {data.map((row, i) => {
              const c = statusColor[row.tag];
              return (
                <div key={i} style={{
                  display: "grid",
                  gridTemplateColumns: "40px 1.8fr 1fr 0.8fr 0.8fr 0.7fr 1fr 0.7fr 0.7fr 1.1fr 100px",
                  borderBottom: i < data.length - 1 ? "1px solid #f0f4f8" : "none",
                  padding: "0 16px",
                  background: i % 2 === 0 ? "white" : "#fafbfc",
                  transition: "background 0.15s",
                }}>
                  <div style={{ padding: "13px 8px", fontSize: 12.5, color: "#9e9e9e", fontWeight: 600 }}>{row.no}</div>
                  <div style={{ padding: "13px 8px", fontSize: 13, fontWeight: 700, color: "#1a2a3a", display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 28, height: 28, borderRadius: 8, background: "#e3f2fd", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>👶</div>
                    {row.nama}
                  </div>
                  <div style={{ padding: "13px 8px", fontSize: 12.5, color: "#607d8b", display: "flex", alignItems: "center" }}>{row.nik}</div>
                  <div style={{ padding: "13px 8px", fontSize: 12.5, color: "#607d8b", display: "flex", alignItems: "center" }}>{row.tgl}</div>
                  <div style={{ padding: "13px 8px", fontSize: 12.5, color: "#1a2a3a", fontWeight: 600, display: "flex", alignItems: "center" }}>{row.usia}</div>
                  <div style={{ padding: "13px 8px", fontSize: 12.5, display: "flex", alignItems: "center" }}>
                    <span style={{ background: row.jk === "P" ? "#fce4ec" : "#e3f2fd", color: row.jk === "P" ? "#c62828" : "#1565c0", padding: "2px 8px", borderRadius: 6, fontSize: 11.5, fontWeight: 700 }}>{row.jk === "P" ? "♀" : "♂"}</span>
                  </div>
                  <div style={{ padding: "13px 8px", fontSize: 12.5, color: "#607d8b", display: "flex", alignItems: "center" }}>{row.posyandu}</div>
                  <div style={{ padding: "13px 8px", fontSize: 12.5, fontWeight: 700, color: "#1a2a3a", display: "flex", alignItems: "center" }}>{row.bb}</div>
                  <div style={{ padding: "13px 8px", fontSize: 12.5, fontWeight: 700, color: "#1a2a3a", display: "flex", alignItems: "center" }}>{row.tb}</div>
                  <div style={{ padding: "13px 8px", display: "flex", alignItems: "center" }}>
                    <div style={{ background: c.bg, borderRadius: 8, padding: "4px 10px", display: "flex", alignItems: "center", gap: 5 }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: c.dot }} />
                      <span style={{ fontSize: 11.5, fontWeight: 700, color: c.text }}>{row.status}</span>
                    </div>
                  </div>
                  <div style={{ padding: "13px 8px", display: "flex", alignItems: "center", gap: 4 }}>
                    <div style={{ width: 28, height: 28, borderRadius: 8, background: "#e3f2fd", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1565c0" strokeWidth="2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                    </div>
                    <div style={{ width: 28, height: 28, borderRadius: 8, background: "#e8f5e9", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2e7d32" strokeWidth="2" strokeLinecap="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16 }}>
            <span style={{ fontSize: 12.5, color: "#90a4ae" }}>Menampilkan 1–8 dari 312 data</span>
            <div style={{ display: "flex", gap: 6 }}>
              {[1, 2, 3, "...", 39].map((p, i) => (
                <div key={i} style={{
                  width: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
                  background: p === 1 ? "#1565c0" : "white",
                  color: p === 1 ? "white" : "#607d8b",
                  fontSize: 13, fontWeight: p === 1 ? 700 : 400,
                  border: p === 1 ? "none" : "1.5px solid #e0e8ef",
                }}>{p}</div>
              ))}
              <div style={{ width: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", background: "white", border: "1.5px solid #e0e8ef" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#607d8b" strokeWidth="2.5"><path d="M9 18l6-6-6-6" /></svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
