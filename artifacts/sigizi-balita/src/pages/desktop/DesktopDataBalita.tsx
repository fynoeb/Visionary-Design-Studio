import { DesktopLayout } from "@/components/DesktopLayout";
import { mockBalita, statusColor } from "@/data/mockData";
import { Filter, Download, Plus, Search, ChevronDown, ChevronRight, Eye, Edit2, ChevronLeft } from "lucide-react";
import { Link } from "wouter";

export default function DesktopDataBalita() {
  const data = [
    ...mockBalita,
    { id: 6, nama: "Farhan Ahmad", nik: "1371024502840006", tglLahir: "2024-09-18", jenisKelamin: "L", namaIbu: "Tika", posyandu: "Posyandu Mawar", kelurahan: "Limau Manis", beratBadan: 9.9, tinggiBadan: 80.5, lingkarKepala: 46.5, lingkarLengan: 13.0, status: "Gizi Baik", tag: "good" },
    { id: 7, nama: "Gina Kartika", nik: "1371024502840007", tglLahir: "2025-01-22", jenisKelamin: "P", namaIbu: "Lina", posyandu: "Posyandu Melati", kelurahan: "Limau Manis", beratBadan: 8.1, tinggiBadan: 74.2, lingkarKepala: 45.5, lingkarLengan: 12.0, status: "Gizi Kurang", tag: "warn" },
    { id: 8, nama: "Hendra Saputra", nik: "1371024502840008", tglLahir: "2024-06-11", jenisKelamin: "L", namaIbu: "Maya", posyandu: "Posyandu Anggrek", kelurahan: "Limau Manis", beratBadan: 11.2, tinggiBadan: 85.8, lingkarKepala: 48.0, lingkarLengan: 14.0, status: "Gizi Baik", tag: "good" },
  ];

  return (
    <DesktopLayout>
      {/* Top bar */}
      <div style={{ background: "white", padding: "0 28px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #e8edf2", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
        <div>
          <h2 style={{ fontSize: 17, fontWeight: 800, color: "#1a2a3a" }}>Data Seluruh Balita</h2>
          <p style={{ fontSize: 11.5, color: "#90a4ae" }}>312 balita terdaftar · 21 Posyandu</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button style={{ display: "flex", alignItems: "center", gap: 7, padding: "9px 16px", borderRadius: 10, background: "white", border: "1.5px solid #e0e8ef", color: "#607d8b", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            <Filter size={16} /> Filter
          </button>
          <button style={{ display: "flex", alignItems: "center", gap: 7, padding: "9px 16px", borderRadius: 10, background: "white", border: "1.5px solid #e0e8ef", color: "#607d8b", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            <Download size={16} /> Ekspor Excel
          </button>
          <button style={{ display: "flex", alignItems: "center", gap: 7, padding: "9px 18px", borderRadius: 10, background: "linear-gradient(135deg, #1565c0, #1976d2)", border: "none", color: "white", fontSize: 13, fontWeight: 700, boxShadow: "0 4px 12px rgba(21,101,192,0.3)", cursor: "pointer" }}>
            <Plus size={16} /> Tambah Data
          </button>
        </div>
      </div>

      {/* Filters bar */}
      <div style={{ background: "white", padding: "12px 28px", borderBottom: "1px solid #e8edf2", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#f0f4f8", borderRadius: 10, padding: "9px 14px", flex: "0 0 280px" }}>
          <Search size={16} color="#9e9e9e" />
          <input type="text" placeholder="Cari nama balita..." className="bg-transparent border-none outline-none text-[#1a2a3a] text-[13.5px] w-full" />
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span style={{ fontSize: 12, color: "#90a4ae", fontWeight: 600 }}>Filter:</span>
          {["Posyandu", "Status Gizi", "Usia", "Jenis Kelamin"].map((f, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 5, padding: "6px 12px", background: "#f0f4f8", borderRadius: 8, border: "1px solid #e0e8ef", fontSize: 12.5, color: "#607d8b", cursor: "pointer" }}>
              {f} <ChevronDown size={14} />
            </div>
          ))}
          <div style={{ display: "flex", alignItems: "center", gap: 5, padding: "6px 12px", background: "#e3f2fd", borderRadius: 8, border: "1.5px solid #90caf9", fontSize: 12.5, color: "#1565c0", fontWeight: 700, cursor: "pointer" }}>
            Gizi Baik &times;
          </div>
        </div>
        <div style={{ marginLeft: "auto", fontSize: 12.5, color: "#90a4ae" }}>Menampilkan 8 dari 312 data</div>
      </div>

      {/* Table */}
      <div style={{ flex: 1, overflow: "auto", padding: "16px 24px 20px" }}>
        <div style={{ background: "white", borderRadius: 18, boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.04)", overflow: "hidden" }}>
          {/* Header */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "40px 1.8fr 1fr 0.8fr 0.8fr 0.7fr 1fr 0.7fr 0.7fr 1.1fr 100px",
            background: "#f8fafb", borderBottom: "1.5px solid #e8edf2",
            padding: "0 16px",
          }}>
            {["No", "Nama Balita", "NIK", "Tgl Lahir", "Usia", "JK", "Posyandu", "BB(kg)", "TB(cm)", "Status Gizi", "Aksi"].map((h, i) => (
              <div key={i} style={{ padding: "12px 8px", fontSize: 11.5, fontWeight: 700, color: "#607d8b", letterSpacing: 0.5 }}>{h}</div>
            ))}
          </div>
          {/* Rows */}
          {data.map((row, i) => {
            const c = statusColor[row.tag];
            return (
              <div key={i} style={{
                display: "grid",
                gridTemplateColumns: "40px 1.8fr 1fr 0.8fr 0.8fr 0.7fr 1fr 0.7fr 0.7fr 1.1fr 100px",
                borderBottom: i < data.length - 1 ? "1px solid #f0f4f8" : "none",
                padding: "0 16px",
                background: i % 2 === 0 ? "white" : "#fafbfc",
              }}>
                <div style={{ padding: "13px 8px", fontSize: 12.5, color: "#9e9e9e", fontWeight: 600, display: "flex", alignItems: "center" }}>{i + 1}</div>
                <div style={{ padding: "13px 8px", fontSize: 13, fontWeight: 700, color: "#1a2a3a", display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: "#e3f2fd", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>👶</div>
                  {row.nama}
                </div>
                <div style={{ padding: "13px 8px", fontSize: 12.5, color: "#607d8b", display: "flex", alignItems: "center" }}>{row.nik.substring(0, 4)}...{row.nik.substring(12, 16)}</div>
                <div style={{ padding: "13px 8px", fontSize: 12.5, color: "#607d8b", display: "flex", alignItems: "center" }}>{row.tglLahir}</div>
                <div style={{ padding: "13px 8px", fontSize: 12.5, color: "#1a2a3a", fontWeight: 600, display: "flex", alignItems: "center" }}>24 bln</div>
                <div style={{ padding: "13px 8px", fontSize: 12.5, display: "flex", alignItems: "center" }}>
                  <span style={{ background: row.jenisKelamin === "P" ? "#fce4ec" : "#e3f2fd", color: row.jenisKelamin === "P" ? "#c62828" : "#1565c0", padding: "2px 8px", borderRadius: 6, fontSize: 11.5, fontWeight: 700 }}>{row.jenisKelamin === "P" ? "♀" : "♂"}</span>
                </div>
                <div style={{ padding: "13px 8px", fontSize: 12.5, color: "#607d8b", display: "flex", alignItems: "center" }}>{row.posyandu.replace("Posyandu ", "Pos. ")}</div>
                <div style={{ padding: "13px 8px", fontSize: 12.5, fontWeight: 700, color: "#1a2a3a", display: "flex", alignItems: "center" }}>{row.beratBadan}</div>
                <div style={{ padding: "13px 8px", fontSize: 12.5, fontWeight: 700, color: "#1a2a3a", display: "flex", alignItems: "center" }}>{row.tinggiBadan}</div>
                <div style={{ padding: "13px 8px", display: "flex", alignItems: "center" }}>
                  <div style={{ background: c?.bg, borderRadius: 8, padding: "4px 10px", display: "flex", alignItems: "center", gap: 5 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: c?.dot }} />
                    <span style={{ fontSize: 11.5, fontWeight: 700, color: c?.text }}>{row.status}</span>
                  </div>
                </div>
                <div style={{ padding: "13px 8px", display: "flex", alignItems: "center", gap: 4 }}>
                  <Link href={`/desktop/detail-balita/${row.id}`}>
                    <div style={{ width: 28, height: 28, borderRadius: 8, background: "#e3f2fd", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#1565c0" }}>
                      <Eye size={14} />
                    </div>
                  </Link>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: "#e8f5e9", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#2e7d32" }}>
                    <Edit2 size={14} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16 }}>
          <span style={{ fontSize: 12.5, color: "#90a4ae" }}>Menampilkan 1–8 dari 312 data</span>
          <div style={{ display: "flex", gap: 6 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", background: "white", border: "1.5px solid #e0e8ef", cursor: "pointer" }}>
              <ChevronLeft size={16} color="#607d8b" />
            </div>
            {[1, 2, 3, "...", 39].map((p, i) => (
              <div key={i} style={{
                width: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
                background: p === 1 ? "#1565c0" : "white",
                color: p === 1 ? "white" : "#607d8b",
                fontSize: 13, fontWeight: p === 1 ? 700 : 400,
                border: p === 1 ? "none" : "1.5px solid #e0e8ef",
              }}>{p}</div>
            ))}
            <div style={{ width: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", background: "white", border: "1.5px solid #e0e8ef", cursor: "pointer" }}>
              <ChevronRight size={16} color="#607d8b" />
            </div>
          </div>
        </div>
      </div>
    </DesktopLayout>
  );
}
