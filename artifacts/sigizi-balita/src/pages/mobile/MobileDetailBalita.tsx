import { MobileLayout } from "@/components/MobileLayout";
import { mockBalita, statusColor } from "@/data/mockData";
import { useParams, useLocation } from "wouter";
import { ArrowLeft, Edit2, Download, TrendingUp, Activity } from "lucide-react";

const riwayatPengukuran = [
  { tgl: "14 Apr 2026", bb: 11.5, tb: 88.2, lk: 48.1, lila: 14.5, status: "Gizi Baik", tag: "good" },
  { tgl: "14 Mar 2026", bb: 11.2, tb: 87.5, lk: 47.8, lila: 14.2, status: "Gizi Baik", tag: "good" },
  { tgl: "14 Feb 2026", bb: 10.9, tb: 86.1, lk: 47.5, lila: 14.0, status: "Gizi Baik", tag: "good" },
  { tgl: "14 Jan 2026", bb: 10.5, tb: 84.8, lk: 47.2, lila: 13.8, status: "Gizi Baik", tag: "good" },
];

export default function MobileDetailBalita() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const id = parseInt(params.id || "1");
  const balita = mockBalita.find(b => b.id === id) || mockBalita[0];
  const sc = statusColor[balita.tag];

  const usia = (() => {
    const lahir = new Date(balita.tglLahir);
    const now = new Date("2026-04-14");
    const months = (now.getFullYear() - lahir.getFullYear()) * 12 + (now.getMonth() - lahir.getMonth());
    return `${months} Bulan`;
  })();

  const zscore = [
    { label: "BB/U", val: "-0.8 SD", status: "Normal", tag: "good" },
    { label: "TB/U", val: "-1.2 SD", status: "Normal", tag: "good" },
    { label: "BB/TB", val: "-0.5 SD", status: "Normal", tag: "good" },
    { label: "IMT/U", val: "-0.3 SD", status: "Normal", tag: "good" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#f0f4f8", fontFamily: "'SF Pro Display', -apple-system, sans-serif", maxWidth: 430, margin: "0 auto", position: "relative" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1565c0 0%, #1976d2 100%)", padding: "20px 22px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <button onClick={() => navigate("/mobile/riwayat")} style={{ width: 38, height: 38, borderRadius: 12, background: "rgba(255,255,255,0.2)", border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <ArrowLeft size={20} color="white" />
          </button>
          <div>
            <h2 style={{ color: "white", fontSize: 17, fontWeight: 700 }}>Detail Balita</h2>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 11.5 }}>Data Pengukuran Lengkap</p>
          </div>
          <button style={{ marginLeft: "auto", width: 38, height: 38, borderRadius: 12, background: "rgba(255,255,255,0.2)", border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <Edit2 size={18} color="white" />
          </button>
        </div>

        {/* Profile card */}
        <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 18, padding: "16px", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.2)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 56, height: 56, borderRadius: 18, background: "rgba(255,255,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>
              {balita.jenisKelamin === "P" ? "👧" : "👦"}
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ color: "white", fontSize: 17, fontWeight: 800, marginBottom: 3 }}>{balita.nama}</h3>
              <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 12 }}>{balita.posyandu} · {usia}</p>
            </div>
            <div style={{ background: sc.bg, borderRadius: 10, padding: "5px 10px" }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: sc.text }}>{balita.status}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: 14, paddingBottom: 32 }}>
        {/* Identitas */}
        <div style={{ background: "white", borderRadius: 18, padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <h4 style={{ fontSize: 13.5, fontWeight: 700, color: "#1a2a3a", marginBottom: 12 }}>Identitas</h4>
          {[
            { label: "NIK Balita", val: balita.nik },
            { label: "Jenis Kelamin", val: balita.jenisKelamin === "P" ? "Perempuan ♀" : "Laki-laki ♂" },
            { label: "Tanggal Lahir", val: new Date(balita.tglLahir).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) },
            { label: "Nama Ibu", val: balita.namaIbu },
            { label: "Kelurahan", val: balita.kelurahan },
          ].map((item, i, arr) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: i < arr.length - 1 ? "1px solid #f5f5f5" : "none" }}>
              <span style={{ fontSize: 12.5, color: "#90a4ae" }}>{item.label}</span>
              <span style={{ fontSize: 12.5, fontWeight: 600, color: "#1a2a3a", textAlign: "right", maxWidth: "55%" }}>{item.val}</span>
            </div>
          ))}
        </div>

        {/* Pengukuran terakhir */}
        <div style={{ background: "white", borderRadius: 18, padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
            <h4 style={{ fontSize: 13.5, fontWeight: 700, color: "#1a2a3a" }}>Pengukuran Terakhir</h4>
            <span style={{ fontSize: 11, color: "#90a4ae" }}>14 Apr 2026</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { label: "Berat Badan", val: `${balita.beratBadan} kg`, icon: "⚖️", color: "#1565c0", bg: "#e3f2fd" },
              { label: "Tinggi Badan", val: `${balita.tinggiBadan} cm`, icon: "📏", color: "#2e7d32", bg: "#e8f5e9" },
              { label: "Lingkar Kepala", val: `${balita.lingkarKepala} cm`, icon: "🧠", color: "#6a1b9a", bg: "#f3e5f5" },
              { label: "Lingkar Lengan", val: `${balita.lingkarLengan} cm`, icon: "💪", color: "#e65100", bg: "#fff3e0" },
            ].map((d, i) => (
              <div key={i} style={{ background: d.bg, borderRadius: 14, padding: "12px", border: `1px solid ${d.color}22` }}>
                <div style={{ fontSize: 20, marginBottom: 6 }}>{d.icon}</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: d.color }}>{d.val}</div>
                <div style={{ fontSize: 10.5, color: "#607d8b", marginTop: 2 }}>{d.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Z-Score */}
        <div style={{ background: "white", borderRadius: 18, padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <Activity size={16} color="#1565c0" />
            <h4 style={{ fontSize: 13.5, fontWeight: 700, color: "#1a2a3a" }}>Status Z-Score WHO</h4>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {zscore.map((z, i) => {
              const c = statusColor[z.tag];
              return (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", background: "#f8fafb", borderRadius: 12 }}>
                  <span style={{ fontSize: 13, color: "#607d8b", fontWeight: 500 }}>{z.label}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 14, fontWeight: 800, color: c.text }}>{z.val}</span>
                    <div style={{ background: c.bg, borderRadius: 6, padding: "2px 7px" }}>
                      <span style={{ fontSize: 10.5, fontWeight: 700, color: c.text }}>{z.status}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Riwayat */}
        <div style={{ background: "white", borderRadius: 18, padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <TrendingUp size={16} color="#1565c0" />
            <h4 style={{ fontSize: 13.5, fontWeight: 700, color: "#1a2a3a" }}>Riwayat Pengukuran</h4>
          </div>
          {riwayatPengukuran.map((r, i) => {
            const c = statusColor[r.tag];
            return (
              <div key={i} style={{ padding: "10px 0", borderBottom: i < riwayatPengukuran.length - 1 ? "1px solid #f5f5f5" : "none" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                  <span style={{ fontSize: 12.5, fontWeight: i === 0 ? 700 : 500, color: "#1a2a3a" }}>
                    {r.tgl} {i === 0 && <span style={{ background: "#e3f2fd", color: "#1565c0", fontSize: 9, padding: "1px 5px", borderRadius: 4, marginLeft: 4 }}>TERBARU</span>}
                  </span>
                  <div style={{ background: c.bg, borderRadius: 6, padding: "2px 7px" }}>
                    <span style={{ fontSize: 10.5, fontWeight: 700, color: c.text }}>{r.status}</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 12 }}>
                  {[`BB: ${r.bb} kg`, `TB: ${r.tb} cm`, `LK: ${r.lk} cm`].map((v, j) => (
                    <span key={j} style={{ fontSize: 11.5, color: "#607d8b" }}>{v}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Download button */}
        <button style={{
          width: "100%", padding: "13px 0", borderRadius: 14,
          background: "linear-gradient(135deg, #1565c0, #1976d2)",
          border: "none", color: "white", fontSize: 14.5, fontWeight: 700,
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          boxShadow: "0 4px 14px rgba(21,101,192,0.35)",
        }}>
          <Download size={18} /> Ekspor PDF Laporan
        </button>
      </div>
    </div>
  );
}
