import { DesktopLayout } from "@/components/DesktopLayout";
import { mockStats, statusColor } from "@/data/mockData";
import { FileText, ChevronDown, Download, Users, TrendingUp, AlertTriangle, AlertCircle, CheckCircle2, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

export default function DesktopDashboard() {
  const posyanduData = [
    { name: "Mawar", baik: 38, kurang: 7, buruk: 2 },
    { name: "Melati", baik: 44, kurang: 6, buruk: 2 },
    { name: "Anggrek", baik: 28, kurang: 8, buruk: 2 },
    { name: "Dahlia", baik: 35, kurang: 4, buruk: 2 },
    { name: "Kenanga", baik: 36, kurang: 7, buruk: 2 },
  ];

  const pieData = [
    { name: "Gizi Baik", value: 248, color: "#43a047" },
    { name: "Gizi Kurang", value: 47, color: "#ffa000" },
    { name: "Gizi Buruk", value: 17, color: "#e53935" },
  ];

  const recent = [
    { nama: "Aisyah Putri", posyandu: "Mawar", status: "Gizi Baik", tgl: "14/04/2026", tag: "good" },
    { nama: "Budi Santoso", posyandu: "Melati", status: "Gizi Kurang", tgl: "14/04/2026", tag: "warn" },
    { nama: "Dani Putra", posyandu: "Anggrek", status: "Gizi Buruk", tgl: "14/04/2026", tag: "bad" },
    { nama: "Citra Dewi", posyandu: "Dahlia", status: "Gizi Baik", tgl: "13/04/2026", tag: "good" },
    { nama: "Faiz Rahman", posyandu: "Kenanga", status: "Gizi Baik", tgl: "13/04/2026", tag: "good" },
  ];

  return (
    <DesktopLayout>
      {/* Top bar */}
      <div style={{ background: "white", padding: "0 28px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #e8edf2", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
        <div>
          <h2 style={{ fontSize: 17, fontWeight: 800, color: "#1a2a3a" }}>Dashboard Statistik Gizi</h2>
          <p style={{ fontSize: 11.5, color: "#90a4ae" }}>Senin, 14 April 2026 · Kecamatan Pauh</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ display: "flex", background: "#f0f4f8", borderRadius: 10, padding: 3, gap: 2 }}>
            {["Minggu", "Bulan", "Kuartal", "Tahun"].map((p, i) => (
              <div key={i} style={{ padding: "6px 12px", borderRadius: 8, background: i === 1 ? "white" : "transparent", fontSize: 12.5, color: i === 1 ? "#1565c0" : "#9e9e9e", fontWeight: i === 1 ? 700 : 400, boxShadow: i === 1 ? "0 1px 4px rgba(0,0,0,0.08)" : "none", cursor: "pointer" }}>{p}</div>
            ))}
          </div>
          <button style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 18px", borderRadius: 10, background: "linear-gradient(135deg, #1565c0, #1976d2)", border: "none", color: "white", fontSize: 13, fontWeight: 700, boxShadow: "0 4px 12px rgba(21,101,192,0.3)", cursor: "pointer" }}>
            <FileText size={16} /> Ekspor PDF
          </button>
        </div>
      </div>

      {/* Content area */}
      <div style={{ flex: 1, overflow: "auto", padding: "20px 24px" }}>
        {/* Stats cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 14, marginBottom: 20 }}>
          {[
            { label: "Total Balita", val: mockStats.totalBalita, sub: "dari 21 Posyandu", icon: <Users size={22} color="#1565c0" />, color: "#1565c0", bg: "#e3f2fd", trend: "+12 bulan ini" },
            { label: "Gizi Baik", val: mockStats.giziBaik, sub: "79.5% dari total", icon: <CheckCircle2 size={22} color="#2e7d32" />, color: "#2e7d32", bg: "#e8f5e9", trend: "+8 bulan ini" },
            { label: "Gizi Kurang", val: mockStats.giziKurang, sub: "15.1% dari total", icon: <AlertTriangle size={22} color="#f57f17" />, color: "#f57f17", bg: "#fff8e1", trend: "-3 bulan ini" },
            { label: "Gizi Buruk", val: mockStats.giziBuruk, sub: "5.4% dari total", icon: <AlertCircle size={22} color="#c62828" />, color: "#c62828", bg: "#fce4ec", trend: "-1 bulan ini" },
          ].map((s, i) => (
            <div key={i} style={{
              background: "white", borderRadius: 18, padding: "18px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              border: "1px solid rgba(0,0,0,0.04)",
              display: "flex", flexDirection: "column",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ width: 44, height: 44, borderRadius: 14, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>{s.icon}</div>
                <div style={{ background: "#f0f9f0", borderRadius: 8, padding: "3px 8px", display: "flex", alignItems: "center", gap: 4 }}>
                  <TrendingUp size={12} color="#2e7d32" />
                  <span style={{ fontSize: 11, color: "#2e7d32", fontWeight: 600 }}>{s.trend}</span>
                </div>
              </div>
              <div style={{ marginTop: 14 }}>
                <div style={{ fontSize: 32, fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.val}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#1a2a3a", marginTop: 6 }}>{s.label}</div>
                <div style={{ fontSize: 11.5, color: "#90a4ae", marginTop: 3 }}>{s.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Chart + Recent row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 14 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {/* Bar chart */}
            <div style={{ background: "white", borderRadius: 18, padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                <div>
                  <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a" }}>Distribusi Status Gizi per Posyandu</h3>
                  <p style={{ fontSize: 11.5, color: "#90a4ae", marginTop: 2 }}>21 Posyandu · April 2026</p>
                </div>
                <div style={{ display: "flex", gap: 14 }}>
                  {[["#43a047", "Baik"], ["#ffa000", "Kurang"], ["#e53935", "Buruk"]].map(([c, l]) => (
                    <div key={l} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <div style={{ width: 10, height: 10, borderRadius: 3, background: c }} />
                      <span style={{ fontSize: 11.5, color: "#607d8b" }}>{l}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ height: 200 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={posyanduData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#90a4ae' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#90a4ae' }} />
                    <Tooltip cursor={{ fill: 'transparent' }} />
                    <Bar dataKey="baik" stackId="a" fill="#43a047" radius={[0, 0, 4, 4]} barSize={32} />
                    <Bar dataKey="kurang" stackId="a" fill="#ffa000" />
                    <Bar dataKey="buruk" stackId="a" fill="#e53935" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Donut chart */}
            <div style={{ background: "white", borderRadius: 18, padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)", display: "flex", alignItems: "center", gap: 28 }}>
              <div style={{ width: 120, height: 120, position: "relative" }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} innerRadius={40} outerRadius={55} paddingAngle={2} dataKey="value" stroke="none">
                      {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 22, fontWeight: 800, color: "#1a2a3a" }}>312</span>
                  <span style={{ fontSize: 10, color: "#90a4ae" }}>Balita</span>
                </div>
              </div>
              <div>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a", marginBottom: 14 }}>Proporsi Status Gizi</h3>
                {[
                  { label: "Gizi Baik", val: "248 (79.5%)", color: "#43a047", bg: "#e8f5e9" },
                  { label: "Gizi Kurang", val: "47 (15.1%)", color: "#ffa000", bg: "#fff8e1" },
                  { label: "Gizi Buruk", val: "17 (5.4%)", color: "#e53935", bg: "#fce4ec" },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 28, height: 28, borderRadius: 8, background: item.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <div style={{ width: 10, height: 10, borderRadius: 3, background: item.color }} />
                    </div>
                    <span style={{ fontSize: 13, color: "#455a64", flex: 1 }}>{item.label}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: item.color }}>{item.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent activity */}
          <div style={{ background: "white", borderRadius: 18, padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1a2a3a" }}>Aktivitas Terbaru</h3>
              <Link href="/desktop/data-balita" style={{ fontSize: 12, color: "#1565c0", fontWeight: 600, cursor: "pointer" }}>Lihat semua</Link>
            </div>
            <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column", gap: 10 }}>
              {recent.map((r, i) => {
                const c = statusColor[r.tag];
                return (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "#f8fafb", borderRadius: 12, border: "1px solid #e8edf2" }}>
                    <div style={{ width: 36, height: 36, borderRadius: 11, background: "#e3f2fd", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>👶</div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 13, fontWeight: 600, color: "#1a2a3a" }}>{r.nama}</p>
                      <p style={{ fontSize: 11, color: "#90a4ae" }}>{r.posyandu} · {r.tgl}</p>
                    </div>
                    <div style={{ background: c.bg, borderRadius: 8, padding: "3px 8px", display: "flex", alignItems: "center", gap: 4 }}>
                      <div style={{ width: 5, height: 5, borderRadius: "50%", background: c.dot }} />
                      <span style={{ fontSize: 10.5, fontWeight: 600, color: c.text }}>{r.status}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <Link href="/desktop/data-balita">
              <button style={{
                marginTop: 14, width: "100%", padding: "11px 0", borderRadius: 12,
                background: "#f0f4f8", border: "none", cursor: "pointer",
                color: "#1565c0", fontWeight: 700, fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 6
              }}>
                Lihat Semua Data <ChevronRight size={14} />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </DesktopLayout>
  );
}
