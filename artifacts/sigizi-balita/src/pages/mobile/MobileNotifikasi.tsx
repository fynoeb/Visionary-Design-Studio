import { MobileLayout } from "@/components/MobileLayout";
import { Bell, CheckCircle, AlertTriangle, Info, ChevronRight } from "lucide-react";

const notifikasi = [
  { id: 1, tipe: "urgent", icon: AlertTriangle, judul: "Balita Perlu Perhatian", pesan: "Citra Dewi (Pos. Anggrek) terdeteksi Gizi Buruk. Segera lakukan tindak lanjut.", waktu: "10 menit lalu", dibaca: false, warna: "#e53935", bg: "#fce4ec" },
  { id: 2, tipe: "warning", icon: AlertTriangle, judul: "Jadwal Posyandu Besok", pesan: "Posyandu Mawar dijadwalkan besok 15 April 2026 pukul 08.00 WIB. Persiapkan alat timbang.", waktu: "1 jam lalu", dibaca: false, warna: "#f57f17", bg: "#fff8e1" },
  { id: 3, tipe: "info", icon: Info, judul: "Data Berhasil Disimpan", pesan: "Input data Aisyah Putri (11.5 kg, 88.2 cm) berhasil disimpan dan dianalisis.", waktu: "2 jam lalu", dibaca: true, warna: "#1565c0", bg: "#e3f2fd" },
  { id: 4, tipe: "success", icon: CheckCircle, judul: "Laporan Bulanan Selesai", pesan: "Laporan Maret 2026 telah dikirim ke Puskesmas Pauh dan siap diunduh.", waktu: "Kemarin", dibaca: true, warna: "#2e7d32", bg: "#e8f5e9" },
  { id: 5, tipe: "warning", icon: AlertTriangle, judul: "Bima Saputra - Gizi Kurang", pesan: "Bima Saputra (Pos. Melati) BB turun dari bulan lalu. Rekomendasikan konsultasi gizi.", waktu: "2 hari lalu", dibaca: true, warna: "#f57f17", bg: "#fff8e1" },
  { id: 6, tipe: "info", icon: Info, judul: "Pembaruan Sistem", pesan: "SIGIZI BALITA versi 2.1 telah diperbarui. Akurasi model Random Forest meningkat 94.3%.", waktu: "3 hari lalu", dibaca: true, warna: "#1565c0", bg: "#e3f2fd" },
];

export default function MobileNotifikasi() {
  const belumDibaca = notifikasi.filter(n => !n.dibaca).length;

  return (
    <MobileLayout>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1565c0 0%, #1976d2 100%)", padding: "24px 22px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h2 style={{ color: "white", fontSize: 20, fontWeight: 700 }}>Notifikasi</h2>
            <p style={{ color: "rgba(255,255,255,0.72)", fontSize: 12.5, marginTop: 2 }}>
              {belumDibaca > 0 ? `${belumDibaca} notifikasi belum dibaca` : "Semua sudah dibaca"}
            </p>
          </div>
          <div style={{ width: 44, height: 44, borderRadius: 14, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Bell color="white" size={22} />
          </div>
        </div>

        {belumDibaca > 0 && (
          <div style={{ marginTop: 16, background: "rgba(255,255,255,0.15)", borderRadius: 12, padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: "white", fontSize: 13, fontWeight: 600 }}>{belumDibaca} belum dibaca</span>
            <span style={{ color: "rgba(255,255,255,0.8)", fontSize: 12.5, textDecoration: "underline" }}>Tandai semua dibaca</span>
          </div>
        )}
      </div>

      {/* Filter tabs */}
      <div style={{ background: "white", padding: "12px 16px", borderBottom: "1px solid #e8edf2", display: "flex", gap: 8 }}>
        {["Semua", "Belum Dibaca", "Penting"].map((tab, i) => (
          <div key={i} style={{
            padding: "6px 14px", borderRadius: 20, fontSize: 12.5, fontWeight: i === 0 ? 700 : 500,
            background: i === 0 ? "#1565c0" : "#f0f4f8",
            color: i === 0 ? "white" : "#607d8b",
          }}>{tab}</div>
        ))}
      </div>

      {/* Notifications list */}
      <div style={{ padding: "12px 16px 32px", display: "flex", flexDirection: "column", gap: 10 }}>
        {notifikasi.map((n) => {
          const Icon = n.icon;
          return (
            <div key={n.id} style={{
              background: "white", borderRadius: 16, padding: "14px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              border: n.dibaca ? "1px solid rgba(0,0,0,0.05)" : `1.5px solid ${n.warna}33`,
              position: "relative",
            }}>
              {!n.dibaca && (
                <div style={{ position: "absolute", top: 14, right: 14, width: 8, height: 8, borderRadius: "50%", background: n.warna }} />
              )}
              <div style={{ display: "flex", gap: 12 }}>
                <div style={{ width: 42, height: 42, borderRadius: 13, background: n.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={20} color={n.warna} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 13.5, fontWeight: n.dibaca ? 600 : 700, color: "#1a2a3a", marginBottom: 4 }}>{n.judul}</p>
                  <p style={{ fontSize: 12, color: "#607d8b", lineHeight: 1.5, marginBottom: 6 }}>{n.pesan}</p>
                  <p style={{ fontSize: 11, color: "#90a4ae" }}>{n.waktu}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </MobileLayout>
  );
}
