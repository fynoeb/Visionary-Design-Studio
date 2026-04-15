import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Mail, Lock, Eye, EyeOff, CheckSquare, Baby } from "lucide-react";

export default function MobileLogin() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("kader@posyandu.id");
  const [password, setPassword] = useState("••••••••");
  const [showPass, setShowPass] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLocation("/mobile/beranda");
  };

  return (
    <div
      className="relative flex flex-col min-h-[100dvh] overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #0d47a1 0%, #1565c0 40%, #1e88e5 75%, #42a5f5 100%)",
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

      {/* Logo & header */}
      <div className="flex flex-col items-center pt-20 pb-6 relative z-10">
        <div className="flex items-center justify-center mb-4" style={{
          width: 80, height: 80, borderRadius: 24,
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(20px)",
          border: "1.5px solid rgba(255,255,255,0.3)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.3)"
        }}>
          <Baby size={40} className="text-white" />
        </div>
        <h1 style={{ color: "white", fontSize: 28, fontWeight: 700, letterSpacing: -0.5, marginBottom: 4 }}>SIGIZI BALITA</h1>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 13.5, fontWeight: 400, letterSpacing: 0.2 }}>
          Sistem Informasi Gizi Balita
        </p>
      </div>

      {/* Card */}
      <form onSubmit={handleLogin} className="mx-4 flex-1 rounded-3xl px-6 pt-7 pb-8 relative z-10 mb-10" style={{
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
            <Mail size={18} color="rgba(255,255,255,0.7)" />
            <input 
              type="text" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="bg-transparent border-none outline-none text-white text-[15px] flex-1 placeholder:text-white/40"
              placeholder="Masukkan email..."
            />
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
            <Lock size={18} color="rgba(255,255,255,0.7)" />
            <input 
              type={showPass ? "text" : "password"} 
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="bg-transparent border-none outline-none text-white text-[15px] flex-1 placeholder:text-white/40"
            />
            <button type="button" onClick={() => setShowPass(!showPass)}>
              {showPass ? <EyeOff size={18} color="rgba(255,255,255,0.7)" /> : <Eye size={18} color="rgba(255,255,255,0.7)" />}
            </button>
          </div>
        </div>

        <div className="flex justify-between items-center mb-7">
          <div className="flex items-center gap-2">
            <CheckSquare size={18} color="rgba(255,255,255,0.8)" className="cursor-pointer" />
            <span style={{ color: "rgba(255,255,255,0.8)", fontSize: 13 }}>Ingat saya</span>
          </div>
          <span style={{ color: "rgba(255,255,255,0.85)", fontSize: 13, fontWeight: 500 }}>Lupa Password?</span>
        </div>

        {/* Login button */}
        <button type="submit" style={{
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
      </form>

      {/* Footer */}
      <div className="text-center py-6 relative z-10 mt-auto">
        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 11.5 }}>
          Puskesmas Pauh · Kecamatan Pauh · Padang
        </p>
      </div>
    </div>
  );
}
