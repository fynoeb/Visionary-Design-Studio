export function DesktopLogin() {
  return (
    <div style={{
      width: 1280, height: 800, display: "flex",
      fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      overflow: "hidden",
    }}>
      {/* Left panel — branding */}
      <div style={{
        flex: "0 0 560px",
        background: "linear-gradient(160deg, #0d2b70 0%, #1565c0 45%, #1976d2 75%, #2196f3 100%)",
        display: "flex", flexDirection: "column",
        padding: "48px",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Decorative circles */}
        <div style={{ position: "absolute", top: -120, right: -80, width: 400, height: 400, borderRadius: "50%", background: "rgba(255,255,255,0.05)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -100, left: -80, width: 350, height: 350, borderRadius: "50%", background: "rgba(255,255,255,0.04)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "40%", right: -60, width: 280, height: 280, borderRadius: "50%", background: "rgba(255,255,255,0.06)", pointerEvents: "none" }} />

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: "auto" }}>
          <div style={{
            width: 52, height: 52, borderRadius: 16,
            background: "rgba(255,255,255,0.15)", backdropFilter: "blur(20px)",
            border: "1.5px solid rgba(255,255,255,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
          }}>
            <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
              <circle cx="15" cy="10" r="5.5" fill="white" fillOpacity="0.9" />
              <path d="M5 27c0-5.5 4.5-10 10-10s10 4.5 10 10" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <h1 style={{ color: "white", fontSize: 20, fontWeight: 800, letterSpacing: -0.3 }}>SIGIZI BALITA</h1>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 11.5 }}>Sistem Informasi Gizi Balita</p>
          </div>
        </div>

        {/* Main copy */}
        <div style={{ marginTop: 60 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.12)", borderRadius: 20, padding: "6px 14px", marginBottom: 24 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#69f0ae" }} />
            <span style={{ color: "rgba(255,255,255,0.85)", fontSize: 12, fontWeight: 600 }}>Puskesmas Pauh · Padang</span>
          </div>
          <h2 style={{ color: "white", fontSize: 40, fontWeight: 800, lineHeight: 1.2, letterSpacing: -1, marginBottom: 18 }}>
            Pantau Gizi Balita<br />Lebih Cerdas
          </h2>
          <p style={{ color: "rgba(255,255,255,0.72)", fontSize: 15.5, lineHeight: 1.7, maxWidth: 420 }}>
            Platform berbasis AI dengan algoritma Random Forest untuk penentuan status gizi balita secara akurat dan real-time dari 21 Posyandu.
          </p>

          {/* Feature pills */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 32 }}>
            {["🤖 Random Forest AI", "📊 Dashboard Real-time", "📄 Ekspor PDF", "📱 Mobile Friendly"].map((f, i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.12)", borderRadius: 20, padding: "8px 14px",
                border: "1px solid rgba(255,255,255,0.2)",
                color: "rgba(255,255,255,0.9)", fontSize: 12.5, fontWeight: 500,
              }}>{f}</div>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginTop: 48 }}>
          {[
            { val: "21", label: "Posyandu" },
            { val: "94.3%", label: "Akurasi AI" },
            { val: "3", label: "Kelurahan" },
          ].map((s, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.1)", borderRadius: 14,
              padding: "14px 16px", border: "1px solid rgba(255,255,255,0.15)",
            }}>
              <div style={{ color: "white", fontSize: 24, fontWeight: 800 }}>{s.val}</div>
              <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 11.5, marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — form */}
      <div style={{
        flex: 1, background: "#f8fafb",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "48px",
      }}>
        <div style={{ width: "100%", maxWidth: 380 }}>
          <div style={{ marginBottom: 36 }}>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: "#1a2a3a", letterSpacing: -0.5, marginBottom: 8 }}>Masuk ke Sistem</h2>
            <p style={{ fontSize: 14.5, color: "#607d8b" }}>Silakan masuk dengan akun yang telah diberikan administrator</p>
          </div>

          {/* Form */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {/* Role selector */}
            <div>
              <label style={{ display: "block", fontSize: 11.5, fontWeight: 700, color: "#607d8b", letterSpacing: 0.8, marginBottom: 8 }}>MASUK SEBAGAI</label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div style={{ padding: "12px 0", textAlign: "center", borderRadius: 12, background: "#e3f2fd", border: "2px solid #1565c0", color: "#1565c0", fontWeight: 700, fontSize: 13.5 }}>👩‍⚕️ Bidan / Admin</div>
                <div style={{ padding: "12px 0", textAlign: "center", borderRadius: 12, background: "white", border: "1.5px solid #e0e8ef", color: "#9e9e9e", fontSize: 13.5 }}>👤 Kader</div>
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: 11.5, fontWeight: 700, color: "#607d8b", letterSpacing: 0.8, marginBottom: 8 }}>USERNAME / EMAIL</label>
              <div style={{
                background: "white", border: "1.5px solid #e0e8ef", borderRadius: 12, padding: "13px 16px",
                display: "flex", alignItems: "center", gap: 12,
                boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9e9e9e" strokeWidth="2" strokeLinecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                <span style={{ fontSize: 14.5, color: "#455a64" }}>bidan@puskesmas-pauh.id</span>
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: 11.5, fontWeight: 700, color: "#607d8b", letterSpacing: 0.8, marginBottom: 8 }}>PASSWORD</label>
              <div style={{
                background: "white", border: "2px solid #1565c0", borderRadius: 12, padding: "13px 16px",
                display: "flex", alignItems: "center", gap: 12,
                boxShadow: "0 0 0 4px rgba(21,101,192,0.08)",
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9e9e9e" strokeWidth="2" strokeLinecap="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                <span style={{ fontSize: 14.5, color: "#1a2a3a" }}>••••••••••</span>
                <svg style={{ marginLeft: "auto" }} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9e9e9e" strokeWidth="2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{
                  width: 18, height: 18, borderRadius: 5,
                  background: "#1565c0", display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
                <span style={{ fontSize: 13.5, color: "#607d8b" }}>Ingat saya</span>
              </div>
              <span style={{ fontSize: 13.5, color: "#1565c0", fontWeight: 600 }}>Lupa Password?</span>
            </div>

            <button style={{
              width: "100%", padding: "15px 0", borderRadius: 14,
              background: "linear-gradient(135deg, #1565c0, #1976d2)",
              color: "white", fontWeight: 700, fontSize: 16, border: "none",
              boxShadow: "0 8px 24px rgba(21,101,192,0.35)",
              letterSpacing: 0.3, cursor: "pointer",
            }}>
              Masuk ke Dashboard
            </button>
          </div>

          <div style={{ textAlign: "center", marginTop: 28 }}>
            <p style={{ fontSize: 12.5, color: "#90a4ae" }}>Akun dikelola oleh Admin Puskesmas Pauh</p>
            <p style={{ fontSize: 12.5, color: "#90a4ae", marginTop: 4 }}>Hubungi admin jika mengalami kesulitan akses</p>
          </div>
        </div>
      </div>
    </div>
  );
}
