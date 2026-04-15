export const mockBalita = [
  { id: 1, nama: "Aisyah Putri", nik: "1371024502840001", tglLahir: "2024-02-10", jenisKelamin: "P", namaIbu: "Dewi Rahayu", posyandu: "Posyandu Mawar", kelurahan: "Limau Manis", beratBadan: 11.5, tinggiBadan: 88.2, lingkarKepala: 48.1, lingkarLengan: 14.5, status: "Gizi Baik", tag: "good" },
  { id: 2, nama: "Bima Saputra", nik: "1371020301830002", tglLahir: "2023-01-03", jenisKelamin: "L", namaIbu: "Siti Rahayu", posyandu: "Posyandu Melati", kelurahan: "Limau Manis Selatan", beratBadan: 9.8, tinggiBadan: 82.1, lingkarKepala: 47.2, lingkarLengan: 12.8, status: "Gizi Kurang", tag: "warn" },
  { id: 3, nama: "Citra Dewi", nik: "1371021505820003", tglLahir: "2022-05-15", jenisKelamin: "P", namaIbu: "Ani Susanti", posyandu: "Posyandu Anggrek", kelurahan: "Binuang Kampung Dalam", beratBadan: 7.2, tinggiBadan: 70.5, lingkarKepala: 45.1, lingkarLengan: 11.2, status: "Gizi Buruk", tag: "bad" },
  { id: 4, nama: "Dafa Ramadhan", nik: "1371020802840004", tglLahir: "2024-02-08", jenisKelamin: "L", namaIbu: "Yuni Astuti", posyandu: "Posyandu Dahlia", kelurahan: "Limau Manis", beratBadan: 10.9, tinggiBadan: 85.0, lingkarKepala: 47.8, lingkarLengan: 13.5, status: "Gizi Baik", tag: "good" },
  { id: 5, nama: "Eva Maharani", nik: "1371021203830005", tglLahir: "2023-03-12", jenisKelamin: "P", namaIbu: "Rini Wulandari", posyandu: "Posyandu Kenanga", kelurahan: "Limau Manis Selatan", beratBadan: 8.5, tinggiBadan: 76.2, lingkarKepala: 46.3, lingkarLengan: 12.5, status: "Gizi Kurang", tag: "warn" },
];

export const mockStats = {
  totalBalita: 312,
  giziBaik: 248,
  giziKurang: 47,
  giziBuruk: 17,
  totalPosyandu: 21,
  totalKader: 42
};

export const statusColor: Record<string, { bg: string; text: string; dot: string }> = {
  good: { bg: "#e8f5e9", text: "#2e7d32", dot: "#43a047" },
  warn: { bg: "#fff8e1", text: "#f57f17", dot: "#ffa000" },
  bad: { bg: "#fce4ec", text: "#b71c1c", dot: "#e53935" },
};
