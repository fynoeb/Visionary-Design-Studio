export function MobileProfil() {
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

      {/* Header gradient */}
      <div style={{
        background: "linear-gradient(160deg, #1565c0 0%, #1976d2 60%, #42a5f5 100%)",
        padding: "20px 22px 60px",
        textAlign: "center",
        position: "relative",
      }}>
        <h2 style={{ color: "white", fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Profil Kader</h2>
        {/* Avatar */}
        <div style={{
          width: 80, height: 80, borderRadius: "50%",
          background: "rgba(255,255,255,0.9)",
          border: "3px solid rgba(255,255,255,0.8)",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto",
          fontSize: 36,
          boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
        }}>👩‍⚕️</div>
      </div>

      {/* Info card */}
      <div style={{ margin: "-36px 16px 14px", position: "relative", zIndex: 10 }}>
        <div style={{
          background: "white", borderRadius: 20, padding: "18px 20px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
          border: "1px solid rgba(0,0,0,0.05)",
          textAlign: "center",
        }}>
          <h3 style={{ fontSize: 19, fontWeight: 800, color: "#1a2a3a", marginBottom: 4 }}>Siti Aminah</h3>
          <p style={{ fontSize: 13, color: "#607d8b", marginBottom: 12 }}>Kader Posyandu Mawar</p>
          <div style={{ display: "flex", justifyContent: "space-around", borderTop: "1px solid #f0f4f8", paddingTop: 14 }}>
            {[
              { label: "Posyandu", val: "Mawar" },
              { label: "Kelurahan", val: "Limau Manis" },
              { label: "Total Balita", val: "47" },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#1565c0" }}>{s.val}</div>
                <div style={{ fontSize: 10.5, color: "#90a4ae", marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Menu items */}
      <div style={{ padding: "0 16px", display: "flex", flexDirection: "column", gap: 10 }}>
        {/* Info pribadi */}
        <div style={{ background: "white", borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", border: "1px solid rgba(0,0,0,0.05)" }}>
          <div style={{ padding: "12px 16px", borderBottom: "1px solid #f5f5f5", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 11, background: "#e3f2fd", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>👤</div>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a" }}>Informasi Pribadi</span>
          </div>
          {[
            { label: "NIK", val: "1371024502830001" },
            { label: "Email", val: "siti.aminah@posyandu.id" },
            { label: "No. HP", val: "+62 812-3456-7890" },
            { label: "Jabatan", val: "Kader Aktif" },
          ].map((item, i) => (
            <div key={i} style={{
              padding: "12px 16px",
              borderBottom: i < 3 ? "1px solid #f5f5f5" : "none",
              display: "flex", justifyContent: "space-between", alignItems: "center",
            }}>
              <span style={{ fontSize: 13, color: "#607d8b" }}>{item.label}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#1a2a3a" }}>{item.val}</span>
            </div>
          ))}
        </div>

        {/* Menu lain */}
        <div style={{ background: "white", borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", border: "1px solid rgba(0,0,0,0.05)" }}>
          {[
            { icon: "🔔", label: "Pengaturan Notifikasi", color: "#e3f2fd" },
            { icon: "🔒", label: "Ubah Password", color: "#f3e5f5" },
            { icon: "📖", label: "Panduan Penggunaan", color: "#e8f5e9" },
            { icon: "❓", label: "Bantuan & Dukungan", color: "#fff3e0" },
          ].map((m, i) => (
            <div key={i} style={{
              padding: "13px 16px",
              borderBottom: i < 3 ? "1px solid #f5f5f5" : "none",
              display: "flex", alignItems: "center", gap: 12,
            }}>
              <div style={{ width: 36, height: 36, borderRadius: 11, background: m.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{m.icon}</div>
              <span style={{ fontSize: 14, color: "#1a2a3a", flex: 1 }}>{m.label}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#b0bec5" strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6" /></svg>
            </div>
          ))}
        </div>

        {/* Logout button */}
        <button style={{
          width: "100%", padding: "14px 0", borderRadius: 16,
          background: "#fce4ec", color: "#c62828",
          fontWeight: 700, fontSize: 15, border: "none",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        }}>
          <span>🚪</span> Keluar dari Akun
        </button>

        <p style={{ textAlign: "center", fontSize: 11.5, color: "#b0bec5", marginBottom: 100 }}>
          SIGIZI BALITA v1.0.0 · Puskesmas Pauh, Padang
        </p>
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
          { icon: "👤", label: "Profil", active: true },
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
