import { useState } from "react";
import { MobileLayout } from "@/components/MobileLayout";
import { ChevronLeft, Calendar, User, Scale, Ruler, Brain, Dumbbell } from "lucide-react";
import { useLocation } from "wouter";

export default function MobileInputData() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    nama: "", nik: "", namaIbu: "", jk: "L", tglLahir: "",
    bb: "", tb: "", lk: "", lila: "", metodeTb: "Berdiri"
  });

  const update = (field: string, val: string) => setFormData(prev => ({ ...prev, [field]: val }));

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
    else setLocation("/mobile/hasil");
  };

  return (
    <MobileLayout>
      {/* Top bar */}
      <div style={{
        background: "linear-gradient(135deg, #1565c0 0%, #1976d2 100%)",
        padding: "24px 22px 22px",
        display: "flex", alignItems: "center", gap: 14,
      }}>
        <div 
          onClick={() => step > 1 ? setStep(step - 1) : setLocation("/mobile/beranda")}
          style={{
            width: 36, height: 36, borderRadius: 11, cursor: "pointer",
            background: "rgba(255,255,255,0.18)", border: "1.5px solid rgba(255,255,255,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
          <ChevronLeft color="white" size={20} />
        </div>
        <div>
          <h2 style={{ color: "white", fontSize: 18, fontWeight: 700 }}>Input Data Balita</h2>
          <p style={{ color: "rgba(255,255,255,0.72)", fontSize: 12 }}>Pengukuran Antropometri</p>
        </div>
      </div>

      {/* Step indicator */}
      <div style={{ background: "white", padding: "14px 22px", display: "flex", alignItems: "center", gap: 8, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
        {[1, 2, 3].map((s, i) => {
          const active = s === step;
          const done = s < step;
          const labels = ["Identitas", "Pengukuran", "Konfirmasi"];
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", flex: i < 2 ? 1 : "unset" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: active || done ? "#1565c0" : "#e0e0e0",
                  color: active || done ? "white" : "#9e9e9e",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, fontWeight: 700,
                }}>{done ? "✓" : s}</div>
                <span style={{ fontSize: 10, color: active ? "#1565c0" : "#9e9e9e", fontWeight: active ? 700 : 400 }}>{labels[i]}</span>
              </div>
              {i < 2 && <div style={{ flex: 1, height: 2, background: done ? "#1565c0" : "#e0e0e0", marginBottom: 16, marginLeft: 6, marginRight: 6 }} />}
            </div>
          );
        })}
      </div>

      <div style={{ padding: "16px 16px 32px", display: "flex", flexDirection: "column", gap: 14 }}>
        
        {step === 1 && (
          <div style={{ background: "white", borderRadius: 18, padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: "#e3f2fd", display: "flex", alignItems: "center", justifyContent: "center", color: "#1565c0" }}><User size={18} /></div>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a" }}>Identitas Balita</h3>
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { label: "Nama Lengkap Balita", key: "nama", placeholder: "Masukkan nama lengkap" },
                { label: "NIK Balita", key: "nik", placeholder: "16 digit NIK" },
                { label: "Nama Ibu / Orang Tua", key: "namaIbu", placeholder: "Nama ibu kandung" },
              ].map((f) => (
                <div key={f.key}>
                  <label style={{ display: "block", fontSize: 11.5, fontWeight: 600, color: "#607d8b", letterSpacing: 0.5, marginBottom: 6 }}>{f.label.toUpperCase()}</label>
                  <input
                    type="text"
                    value={formData[f.key as keyof typeof formData]}
                    onChange={(e) => update(f.key, e.target.value)}
                    placeholder={f.placeholder}
                    style={{
                      width: "100%", background: "#f8fafb", border: "1.5px solid #e0e8ef",
                      borderRadius: 12, padding: "11px 14px", fontSize: 14.5, outline: "none"
                    }}
                  />
                </div>
              ))}
              
              {/* Gender */}
              <div>
                <label style={{ display: "block", fontSize: 11.5, fontWeight: 600, color: "#607d8b", letterSpacing: 0.5, marginBottom: 8 }}>JENIS KELAMIN</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <div onClick={() => update("jk", "L")} style={{ padding: "11px 0", textAlign: "center", borderRadius: 12, cursor: "pointer", background: formData.jk === "L" ? "#e3f2fd" : "#f8fafb", border: formData.jk === "L" ? "2px solid #1565c0" : "1.5px solid #e0e8ef", color: formData.jk === "L" ? "#1565c0" : "#9e9e9e", fontWeight: formData.jk === "L" ? 700 : 400, fontSize: 14 }}>Laki-laki</div>
                  <div onClick={() => update("jk", "P")} style={{ padding: "11px 0", textAlign: "center", borderRadius: 12, cursor: "pointer", background: formData.jk === "P" ? "#fce4ec" : "#f8fafb", border: formData.jk === "P" ? "2px solid #c62828" : "1.5px solid #e0e8ef", color: formData.jk === "P" ? "#c62828" : "#9e9e9e", fontWeight: formData.jk === "P" ? 700 : 400, fontSize: 14 }}>Perempuan</div>
                </div>
              </div>
              
              {/* Tanggal lahir */}
              <div>
                <label style={{ display: "block", fontSize: 11.5, fontWeight: 600, color: "#607d8b", letterSpacing: 0.5, marginBottom: 6 }}>TANGGAL LAHIR</label>
                <div style={{ background: "#f8fafb", border: "1.5px solid #e0e8ef", borderRadius: 12, padding: "11px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <input type="date" value={formData.tglLahir} onChange={e => update("tglLahir", e.target.value)} style={{ background: "transparent", border: "none", outline: "none", width: "100%", color: "#1a2a3a" }} />
                  <Calendar size={18} color="#9e9e9e" />
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div style={{ background: "white", borderRadius: 18, padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: "#e8f5e9", display: "flex", alignItems: "center", justifyContent: "center", color: "#2e7d32" }}><Scale size={18} /></div>
              <div>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a" }}>Data Pengukuran</h3>
                <p style={{ fontSize: 11, color: "#90a4ae" }}>Tanggal: 14 April 2026</p>
              </div>
            </div>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { label: "Berat Badan (BB)", key: "bb", unit: "kg", icon: <Scale size={14} /> },
                { label: "Tinggi Badan", key: "tb", unit: "cm", icon: <Ruler size={14} /> },
                { label: "Lingkar Kepala", key: "lk", unit: "cm", icon: <Brain size={14} /> },
                { label: "Lingkar Lengan", key: "lila", unit: "cm", icon: <Dumbbell size={14} /> },
              ].map((f) => (
                <div key={f.key}>
                  <label style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10, fontWeight: 700, color: "#607d8b", letterSpacing: 0.5, marginBottom: 6 }}>{f.icon} {f.label.toUpperCase()}</label>
                  <div style={{ background: "#f8fafb", border: "1.5px solid #e0e8ef", borderRadius: 12, padding: "10px 12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <input type="number" value={formData[f.key as keyof typeof formData]} onChange={e => update(f.key, e.target.value)} placeholder="0.0" style={{ background: "transparent", border: "none", outline: "none", width: "100%", fontSize: 14, color: "#1a2a3a" }} />
                    <span style={{ fontSize: 11, color: "#90a4ae", fontWeight: 600 }}>{f.unit}</span>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Metode pengukuran */}
            <div style={{ marginTop: 16 }}>
              <label style={{ display: "block", fontSize: 11.5, fontWeight: 600, color: "#607d8b", letterSpacing: 0.5, marginBottom: 8 }}>METODE PENGUKURAN TINGGI</label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div onClick={() => update("metodeTb", "Berbaring")} style={{ padding: "10px 0", textAlign: "center", borderRadius: 12, cursor: "pointer", background: formData.metodeTb === "Berbaring" ? "#e8f5e9" : "#f8fafb", border: formData.metodeTb === "Berbaring" ? "2px solid #2e7d32" : "1.5px solid #e0e8ef", color: formData.metodeTb === "Berbaring" ? "#2e7d32" : "#9e9e9e", fontWeight: formData.metodeTb === "Berbaring" ? 700 : 400, fontSize: 13 }}>Berbaring (PB)</div>
                <div onClick={() => update("metodeTb", "Berdiri")} style={{ padding: "10px 0", textAlign: "center", borderRadius: 12, cursor: "pointer", background: formData.metodeTb === "Berdiri" ? "#e8f5e9" : "#f8fafb", border: formData.metodeTb === "Berdiri" ? "2px solid #2e7d32" : "1.5px solid #e0e8ef", color: formData.metodeTb === "Berdiri" ? "#2e7d32" : "#9e9e9e", fontWeight: formData.metodeTb === "Berdiri" ? 700 : 400, fontSize: 13 }}>Berdiri (TB)</div>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div style={{ background: "white", borderRadius: 18, padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)" }}>
             <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: "#fff8e1", display: "flex", alignItems: "center", justifyContent: "center", color: "#f57f17" }}><FileText size={18} /></div>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a" }}>Konfirmasi Data</h3>
            </div>
            <p className="text-sm text-gray-500 mb-4">Pastikan data di bawah ini sudah benar sebelum dianalisis.</p>
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 text-sm space-y-2">
              <div className="flex justify-between"><span className="text-gray-500">Nama:</span> <span className="font-semibold">{formData.nama || "-"}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Jenis Kelamin:</span> <span className="font-semibold">{formData.jk === "L" ? "Laki-laki" : "Perempuan"}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Berat Badan:</span> <span className="font-semibold">{formData.bb || "0"} kg</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Tinggi Badan:</span> <span className="font-semibold">{formData.tb || "0"} cm ({formData.metodeTb})</span></div>
            </div>
          </div>
        )}

        <button onClick={nextStep} style={{
          width: "100%", padding: "15px 0", borderRadius: 16,
          background: "linear-gradient(135deg, #1565c0 0%, #1976d2 100%)",
          color: "white", fontWeight: 700, fontSize: 16, border: "none",
          boxShadow: "0 8px 24px rgba(21,101,192,0.35)",
          letterSpacing: 0.3,
        }}>
          {step < 3 ? "Selanjutnya →" : "Analisis Status Gizi →"}
        </button>
      </div>
    </MobileLayout>
  );
}
