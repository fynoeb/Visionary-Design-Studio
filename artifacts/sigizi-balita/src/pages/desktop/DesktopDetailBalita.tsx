import { DesktopLayout } from "@/components/DesktopLayout";
import { mockBalita, statusColor } from "@/data/mockData";
import { ChevronRight, ChevronLeft, Edit2, Download, Scale, Ruler, Brain, Dumbbell } from "lucide-react";
import { Link, useParams } from "wouter";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function DesktopDetailBalita() {
  const params = useParams<{ id: string }>();
  const id = parseInt(params.id || "1");
  const balita = mockBalita.find(b => b.id === id) || mockBalita[0];
  const riwayat = [
    { tgl: "14 Apr 2026", bb: 11.5, tb: 88.2, lk: 48.1, lila: 14.5, status: "Gizi Baik", tag: "good" },
    { tgl: "14 Mar 2026", bb: 11.2, tb: 87.5, lk: 47.8, lila: 14.2, status: "Gizi Baik", tag: "good" },
    { tgl: "14 Feb 2026", bb: 10.9, tb: 86.1, lk: 47.5, lila: 14.0, status: "Gizi Baik", tag: "good" },
    { tgl: "14 Jan 2026", bb: 10.5, tb: 84.8, lk: 47.2, lila: 13.8, status: "Gizi Baik", tag: "good" },
    { tgl: "14 Des 2025", bb: 10.2, tb: 83.0, lk: 46.9, lila: 13.6, status: "Gizi Baik", tag: "good" },
  ];

  const chartData = [
    { name: "Des '25", aktual: 10.2, who: 10.0 },
    { name: "Jan '26", aktual: 10.5, who: 10.3 },
    { name: "Feb '26", aktual: 10.9, who: 10.6 },
    { name: "Mar '26", aktual: 11.2, who: 10.9 },
    { name: "Apr '26", aktual: 11.5, who: 11.2 },
  ];

  return (
    <DesktopLayout>
      {/* Top bar */}
      <div style={{ background: "white", padding: "0 28px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #e8edf2", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Link href="/desktop/data-balita">
            <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#f0f4f8", borderRadius: 8, padding: "6px 12px", cursor: "pointer" }}>
              <ChevronLeft size={16} color="#607d8b" />
              <span style={{ fontSize: 13, color: "#607d8b" }}>Data Balita</span>
            </div>
          </Link>
          <ChevronRight size={16} color="#d0d0d0" />
          <h2 style={{ fontSize: 16, fontWeight: 800, color: "#1a2a3a" }}>Detail: {balita.nama}</h2>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "9px 16px", borderRadius: 10, background: "white", border: "1.5px solid #e0e8ef", color: "#607d8b", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            <Edit2 size={14} /> Edit Data
          </button>
          <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "9px 16px", borderRadius: 10, background: "linear-gradient(135deg, #1565c0, #1976d2)", border: "none", color: "white", fontSize: 13, fontWeight: 700, boxShadow: "0 4px 12px rgba(21,101,192,0.3)", cursor: "pointer" }}>
            <Download size={16} /> Ekspor PDF
          </button>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflow: "auto", padding: "20px 24px", display: "grid", gridTemplateColumns: "340px 1fr", gap: 16 }}>
        {/* Left: Profile card */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Identity */}
          <div style={{ background: "white", borderRadius: 18, padding: "22px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 20 }}>
              <div style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg, #e3f2fd, #bbdefb)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, marginBottom: 12, border: "3px solid white", boxShadow: "0 4px 16px rgba(21,101,192,0.15)" }}>{balita.jenisKelamin === "P" ? "👧" : "👦"}</div>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: "#1a2a3a", marginBottom: 4 }}>{balita.nama}</h3>
              <div style={{ background: statusColor[balita.tag]?.bg || "#e8f5e9", borderRadius: 10, padding: "4px 12px", display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: statusColor[balita.tag]?.dot || "#43a047" }} />
                <span style={{ fontSize: 12, fontWeight: 700, color: statusColor[balita.tag]?.text || "#2e7d32" }}>{balita.status}</span>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 0, borderTop: "1px solid #f0f4f8", paddingTop: 14 }}>
              {[
                { label: "NIK Balita", val: balita.nik },
                { label: "Jenis Kelamin", val: balita.jenisKelamin === "P" ? "Perempuan (♀)" : "Laki-laki (♂)" },
                { label: "Tanggal Lahir", val: new Date(balita.tglLahir).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) },
                { label: "Usia Saat Ini", val: (() => { const d = new Date(balita.tglLahir); const n = new Date("2026-04-14"); return `${(n.getFullYear()-d.getFullYear())*12+(n.getMonth()-d.getMonth())} Bulan`; })() },
                { label: "Nama Ibu", val: balita.namaIbu },
                { label: "Posyandu", val: balita.posyandu },
                { label: "Kelurahan", val: balita.kelurahan },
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
                { label: "Berat Badan", val: "11.5 kg", icon: <Scale size={18} color="#1565c0" /> },
                { label: "Tinggi Badan", val: "88.2 cm", icon: <Ruler size={18} color="#1565c0" /> },
                { label: "Lingkar Kepala", val: "48.1 cm", icon: <Brain size={18} color="#1565c0" /> },
                { label: "Lingkar Lengan", val: "14.5 cm", icon: <Dumbbell size={18} color="#1565c0" /> },
              ].map((d, i) => (
                <div key={i} style={{ background: "#f8fafb", borderRadius: 12, padding: "10px 12px", border: "1px solid #e8edf2" }}>
                  <div style={{ marginBottom: 6 }}>{d.icon}</div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: "#1a2a3a" }}>{d.val}</div>
                  <div style={{ fontSize: 10.5, color: "#90a4ae", marginTop: 2 }}>{d.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Charts + Riwayat */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Growth chart */}
          <div style={{ background: "white", borderRadius: 18, padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
              <div>
                <h4 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a" }}>Grafik Pertumbuhan Berat Badan</h4>
                <p style={{ fontSize: 11.5, color: "#90a4ae", marginTop: 2 }}>5 bulan terakhir · dalam kg</p>
              </div>
            </div>
            <div style={{ height: 200 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f4f8" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#90a4ae' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#90a4ae' }} dx={-10} domain={['dataMin - 1', 'dataMax + 1']} />
                  <Tooltip />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 12, color: "#607d8b" }} />
                  <Line type="monotone" dataKey="aktual" name="BB Aktual" stroke="#1565c0" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: "white", stroke: "#1565c0" }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="who" name="Median WHO" stroke="#43a047" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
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
    </DesktopLayout>
  );
}
