export function DesktopManajemen() {
  const sidebar = [
    { icon: "📊", label: "Dashboard", active: false },
    { icon: "👶", label: "Data Balita", active: false },
    { icon: "📄", label: "Laporan", active: false },
    { icon: "👥", label: "Pengguna", active: true },
    { icon: "⚙️", label: "Pengaturan", active: false },
  ];
  const users = [
    { no: 1, nama: "dr. Sari Wulandari", email: "sari@puskesmas-pauh.id", role: "Bidan Koordinator", posyandu: "Semua", status: "Aktif", login: "14 Apr 2026 09:21" },
    { no: 2, nama: "Siti Aminah", email: "siti@posyandu.id", role: "Kader", posyandu: "Pos. Mawar", status: "Aktif", login: "14 Apr 2026 08:45" },
    { no: 3, nama: "Rini Susanti", email: "rini@posyandu.id", role: "Kader", posyandu: "Pos. Melati", status: "Aktif", login: "13 Apr 2026 14:20" },
    { no: 4, nama: "Budi Prasetyo", email: "budi@posyandu.id", role: "Kader", posyandu: "Pos. Anggrek", status: "Aktif", login: "13 Apr 2026 11:35" },
    { no: 5, nama: "Ani Rahayuningsih", email: "ani@posyandu.id", role: "Kader", posyandu: "Pos. Dahlia", status: "Tidak Aktif", login: "02 Apr 2026 10:10" },
    { no: 6, nama: "Cici Handayani", email: "cici@posyandu.id", role: "Kader", posyandu: "Pos. Kenanga", status: "Aktif", login: "14 Apr 2026 07:55" },
    { no: 7, nama: "Admin Puskesmas", email: "admin@puskesmas-pauh.id", role: "Admin", posyandu: "Semua", status: "Aktif", login: "14 Apr 2026 06:30" },
  ];
  const roleColor: Record<string, { bg: string; text: string }> = {
    "Bidan Koordinator": { bg: "#e3f2fd", text: "#1565c0" },
    "Kader": { bg: "#e8f5e9", text: "#2e7d32" },
    "Admin": { bg: "#f3e5f5", text: "#6a1b9a" },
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
            <h2 style={{ fontSize: 17, fontWeight: 800, color: "#1a2a3a" }}>Manajemen Pengguna</h2>
            <p style={{ fontSize: 11.5, color: "#90a4ae" }}>7 pengguna terdaftar · 21 Posyandu</p>
          </div>
          <button style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", borderRadius: 12, background: "linear-gradient(135deg, #1565c0, #1976d2)", border: "none", color: "white", fontSize: 13.5, fontWeight: 700, boxShadow: "0 4px 16px rgba(21,101,192,0.35)" }}>
            ➕ Tambah Pengguna
          </button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflow: "auto", padding: "20px 24px" }}>
          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 18 }}>
            {[
              { label: "Total Pengguna", val: "7", icon: "👥", color: "#1565c0", bg: "#e3f2fd" },
              { label: "Aktif", val: "6", icon: "✅", color: "#2e7d32", bg: "#e8f5e9" },
              { label: "Tidak Aktif", val: "1", icon: "⏸️", color: "#f57f17", bg: "#fff8e1" },
              { label: "Posyandu", val: "21", icon: "🏥", color: "#6a1b9a", bg: "#f3e5f5" },
            ].map((s, i) => (
              <div key={i} style={{ background: "white", borderRadius: 16, padding: "16px 18px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)", display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 14, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{s.icon}</div>
                <div>
                  <div style={{ fontSize: 26, fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.val}</div>
                  <div style={{ fontSize: 12, color: "#90a4ae", marginTop: 4 }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Table */}
          <div style={{ background: "white", borderRadius: 18, boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)", overflow: "hidden" }}>
            {/* Search + filter */}
            <div style={{ padding: "14px 20px", borderBottom: "1px solid #e8edf2", display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#f0f4f8", borderRadius: 10, padding: "9px 14px", flex: "0 0 280px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9e9e9e" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
                <span style={{ fontSize: 13.5, color: "#9e9e9e" }}>Cari pengguna...</span>
              </div>
              {["Semua Role", "Bidan", "Kader", "Admin"].map((f, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 5, padding: "8px 14px", background: i === 0 ? "#f0f4f8" : "white", borderRadius: 10, border: "1.5px solid " + (i === 0 ? "#e0e8ef" : "#e0e8ef"), fontSize: 13, color: i === 0 ? "#1565c0" : "#607d8b", fontWeight: i === 0 ? 700 : 400 }}>
                  {f}
                </div>
              ))}
            </div>

            {/* Header */}
            <div style={{ display: "grid", gridTemplateColumns: "40px 2fr 2fr 1.2fr 1.5fr 1fr 1.8fr 120px", background: "#f8fafb", borderBottom: "1.5px solid #e8edf2", padding: "0 16px" }}>
              {["No", "Nama Pengguna", "Email", "Role", "Posyandu", "Status", "Login Terakhir", "Aksi"].map((h, i) => (
                <div key={i} style={{ padding: "12px 8px", fontSize: 11.5, fontWeight: 700, color: "#607d8b", letterSpacing: 0.5 }}>{h}</div>
              ))}
            </div>

            {/* Rows */}
            {users.map((u, i) => {
              const rc = roleColor[u.role];
              const isActive = u.status === "Aktif";
              return (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "40px 2fr 2fr 1.2fr 1.5fr 1fr 1.8fr 120px", borderBottom: i < users.length - 1 ? "1px solid #f0f4f8" : "none", padding: "0 16px", background: i % 2 === 0 ? "white" : "#fafbfc" }}>
                  <div style={{ padding: "14px 8px", fontSize: 12.5, color: "#9e9e9e", fontWeight: 600, display: "flex", alignItems: "center" }}>{u.no}</div>
                  <div style={{ padding: "14px 8px", display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 34, height: 34, borderRadius: 10, background: u.role === "Bidan Koordinator" ? "#e3f2fd" : u.role === "Admin" ? "#f3e5f5" : "#e8f5e9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
                      {u.role === "Bidan Koordinator" ? "👩‍⚕️" : u.role === "Admin" ? "⚙️" : "👤"}
                    </div>
                    <span style={{ fontSize: 13.5, fontWeight: 700, color: "#1a2a3a" }}>{u.nama}</span>
                  </div>
                  <div style={{ padding: "14px 8px", fontSize: 12.5, color: "#607d8b", display: "flex", alignItems: "center" }}>{u.email}</div>
                  <div style={{ padding: "14px 8px", display: "flex", alignItems: "center" }}>
                    <div style={{ background: rc.bg, borderRadius: 8, padding: "4px 10px" }}>
                      <span style={{ fontSize: 11.5, fontWeight: 700, color: rc.text }}>{u.role}</span>
                    </div>
                  </div>
                  <div style={{ padding: "14px 8px", fontSize: 12.5, color: "#607d8b", display: "flex", alignItems: "center" }}>{u.posyandu}</div>
                  <div style={{ padding: "14px 8px", display: "flex", alignItems: "center" }}>
                    <div style={{ background: isActive ? "#e8f5e9" : "#f5f5f5", borderRadius: 20, padding: "4px 12px", display: "flex", alignItems: "center", gap: 5 }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: isActive ? "#43a047" : "#bdbdbd" }} />
                      <span style={{ fontSize: 11.5, fontWeight: 700, color: isActive ? "#2e7d32" : "#9e9e9e" }}>{u.status}</span>
                    </div>
                  </div>
                  <div style={{ padding: "14px 8px", fontSize: 11.5, color: "#90a4ae", display: "flex", alignItems: "center" }}>{u.login}</div>
                  <div style={{ padding: "14px 8px", display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 30, height: 30, borderRadius: 8, background: "#e3f2fd", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1565c0" strokeWidth="2" strokeLinecap="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                    </div>
                    <div style={{ width: 30, height: 30, borderRadius: 8, background: "#fce4ec", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c62828" strokeWidth="2" strokeLinecap="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6M14 11v6" /><path d="M9 6V4h6v2" /></svg>
                    </div>
                    <div style={{ width: 30, height: 30, borderRadius: 8, background: "#f3e5f5", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6a1b9a" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="3" /><circle cx="12" cy="4" r="1.5" /><circle cx="12" cy="20" r="1.5" /><circle cx="4" cy="12" r="1.5" /><circle cx="20" cy="12" r="1.5" /></svg>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Add user form hint */}
          <div style={{ marginTop: 14, background: "white", borderRadius: 18, padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)", display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: "linear-gradient(135deg, #e3f2fd, #bbdefb)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>💡</div>
            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a", marginBottom: 4 }}>Tambah Kader Posyandu Baru</h4>
              <p style={{ fontSize: 12.5, color: "#90a4ae" }}>Setiap kader mendapat akun tersendiri untuk akses mobile app · Akun otomatis aktif setelah verifikasi email</p>
            </div>
            <button style={{ padding: "10px 20px", borderRadius: 12, background: "linear-gradient(135deg, #1565c0, #1976d2)", border: "none", color: "white", fontSize: 13.5, fontWeight: 700, boxShadow: "0 4px 12px rgba(21,101,192,0.3)", whiteSpace: "nowrap" }}>
              ➕ Tambah Pengguna
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
