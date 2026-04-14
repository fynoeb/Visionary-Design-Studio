import { useState } from "react";

export function MobileLogin() {
  const [email, setEmail] = useState("kader@posyandu.id");
  const [password, setPassword] = useState("••••••••");
  const [showPass, setShowPass] = useState(false);

  return (
    <div
      className="relative flex flex-col min-h-screen overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #0d47a1 0%, #1565c0 40%, #1e88e5 75%, #42a5f5 100%)",
        fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        width: 390,
        minHeight: 844,
      }}
    >
      {/* Decorative blobs */}
      <div style={{
        position: "absolute", top: -120, right: -80, width: 320, height: 320,
        borderRadius: "50%", background: "rgba(255,255,255,0.07)", pointerEvents: "none"
      }} />
      <div style={{
        position: "absolute", top: 80, left: -100, width: 280, height: 280,
        borderRadius: "50%", background: "rgba(255,255,255,0.05)", pointerEvents: "none"
      }} />
      <div style={{
        position: "absolute", bottom: -100, right: -60, width: 240, height: 240,
        borderRadius: "50%", background: "rgba(255,255,255,0.04)", pointerEvents: "none"
      }} />

      {/* Status bar */}
      <div className="flex justify-between items-center px-6 pt-4 pb-2" style={{ color: "white", fontSize: 13, fontWeight: 600 }}>
        <span>9:41</span>
        <div className="flex gap-2 items-center">
          <svg width="17" height="12" viewBox="0 0 17 12" fill="none"><rect x="0" y="3" width="3" height="9" rx="1" fill="white" fillOpacity="0.4" /><rect x="4.5" y="2" width="3" height="10" rx="1" fill="white" fillOpacity="0.7" /><rect x="9" y="0" width="3" height="12" rx="1" fill="white" /><rect x="13.5" y="0" width="3" height="12" rx="1" fill="white" /></svg>
          <svg width="16" height="12" viewBox="0 0 16 12" fill="white"><path d="M8 2.4C10.2 2.4 12.1 3.3 13.5 4.8L15 3.2C13.1 1.2 10.7 0 8 0C5.3 0 2.9 1.2 1 3.2L2.5 4.8C3.9 3.3 5.8 2.4 8 2.4Z" /><path d="M8 5.5C9.4 5.5 10.7 6.1 11.6 7.1L13.1 5.5C11.8 4.1 10 3.2 8 3.2C6 3.2 4.2 4.1 2.9 5.5L4.4 7.1C5.3 6.1 6.6 5.5 8 5.5Z" /><circle cx="8" cy="10" r="2" /></svg>
          <div className="flex items-center gap-1" style={{ background: "rgba(255,255,255,0.3)", borderRadius: 4, padding: "2px 5px" }}>
            <div style={{ width: 22, height: 11, borderRadius: 3, border: "1.5px solid rgba(255,255,255,0.8)", position: "relative" }}>
              <div style={{ position: "absolute", left: 1, top: 1, bottom: 1, right: 5, background: "white", borderRadius: 1.5 }} />
              <div style={{ position: "absolute", right: -4, top: "50%", transform: "translateY(-50%)", width: 2.5, height: 5, background: "rgba(255,255,255,0.5)", borderRadius: 1 }} />
            </div>
          </div>
        </div>
      </div>

      {/* Logo & header */}
      <div className="flex flex-col items-center pt-12 pb-6">
        <div className="flex items-center justify-center mb-4" style={{
          width: 80, height: 80, borderRadius: 24,
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(20px)",
          border: "1.5px solid rgba(255,255,255,0.3)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.3)"
        }}>
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
            <circle cx="22" cy="16" r="8" fill="white" fillOpacity="0.9" />
            <path d="M8 38c0-7.7 6.3-14 14-14h0c7.7 0 14 6.3 14 14" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M28 20l4 3-2 6h-2" stroke="white" strokeWidth="2" strokeLinecap="round" fillOpacity="0.7" />
          </svg>
        </div>
        <h1 style={{ color: "white", fontSize: 28, fontWeight: 700, letterSpacing: -0.5, marginBottom: 4 }}>SIGIZI BALITA</h1>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 13.5, fontWeight: 400, letterSpacing: 0.2 }}>
          Sistem Informasi Gizi Balita
        </p>
      </div>

      {/* Card */}
      <div className="mx-4 flex-1 rounded-3xl px-6 pt-7 pb-8" style={{
        background: "rgba(255,255,255,0.12)",
        backdropFilter: "blur(40px)",
        border: "1.5px solid rgba(255,255,255,0.25)",
        boxShadow: "0 20px 60px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.2)"
      }}>
        <h2 style={{ color: "white", fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Selamat Datang</h2>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 13.5, marginBottom: 28 }}>Masuk ke akun Kader Posyandu Anda</p>

        {/* Email field */}
        <div className="mb-4">
          <label style={{ color: "rgba(255,255,255,0.85)", fontSize: 12.5, fontWeight: 600, letterSpacing: 0.5, marginBottom: 8, display: "block" }}>EMAIL / USERNAME</label>
          <div className="flex items-center gap-3 px-4 py-3.5 rounded-2xl" style={{
            background: "rgba(255,255,255,0.12)",
            border: "1.5px solid rgba(255,255,255,0.25)",
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeLinecap="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            <span style={{ color: "white", fontSize: 15, flex: 1 }}>{email}</span>
          </div>
        </div>

        {/* Password field */}
        <div className="mb-6">
          <label style={{ color: "rgba(255,255,255,0.85)", fontSize: 12.5, fontWeight: 600, letterSpacing: 0.5, marginBottom: 8, display: "block" }}>PASSWORD</label>
          <div className="flex items-center gap-3 px-4 py-3.5 rounded-2xl" style={{
            background: "rgba(255,255,255,0.12)",
            border: "1.5px solid rgba(255,255,255,0.35)",
            boxShadow: "0 0 0 3px rgba(255,255,255,0.08)"
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeLinecap="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span style={{ color: "white", fontSize: 15, flex: 1 }}>••••••••</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeLinecap="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </div>
        </div>

        <div className="flex justify-between items-center mb-7">
          <div className="flex items-center gap-2">
            <div style={{ width: 18, height: 18, borderRadius: 5, background: "rgba(255,255,255,0.25)", border: "1.5px solid rgba(255,255,255,0.4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <span style={{ color: "rgba(255,255,255,0.8)", fontSize: 13 }}>Ingat saya</span>
          </div>
          <span style={{ color: "rgba(255,255,255,0.85)", fontSize: 13, fontWeight: 500 }}>Lupa Password?</span>
        </div>

        {/* Login button */}
        <button style={{
          width: "100%", padding: "15px 0", borderRadius: 16,
          background: "linear-gradient(135deg, #ffffff 0%, #e3f2fd 100%)",
          color: "#1565c0", fontWeight: 700, fontSize: 16, border: "none",
          boxShadow: "0 8px 24px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.8)",
          letterSpacing: 0.3,
        }}>
          Masuk
        </button>

        <p className="text-center mt-5" style={{ color: "rgba(255,255,255,0.6)", fontSize: 12.5 }}>
          Butuh bantuan? Hubungi Admin Puskesmas
        </p>
      </div>

      {/* Footer */}
      <div className="text-center py-6">
        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 11.5 }}>
          Puskesmas Pauh · Kecamatan Pauh · Padang
        </p>
      </div>
    </div>
  );
}
