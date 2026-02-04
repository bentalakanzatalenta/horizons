
import { TrendingUp, TrendingDown, Activity, Users, Wallet, Building2, Globe } from 'lucide-react';

export const financialSummary = {
  totalIncome: {
    label: "Total Dana Masuk",
    amount: "Rp 2.540.000.000",
    trend: "+15% dari 2024",
    isPositive: true,
    icon: Wallet
  },
  totalExpense: {
    label: "Total Dana Tersalurkan",
    amount: "Rp 2.315.000.000",
    trend: "91% Penyerapan",
    isPositive: true,
    icon: Activity
  },
  efficiency: {
    label: "Efisiensi Operasional",
    amount: "92%",
    trend: "Target: >85%",
    isPositive: true,
    icon: TrendingUp
  }
};

export const fundAllocationData = [
  { name: 'Program Pendidikan & Sosial', value: 60, color: '#EA580C' }, // Orange-600
  { name: 'Operasional Yayasan', value: 25, color: '#D97706' }, // Amber-600
  { name: 'Pengembangan Organisasi', value: 15, color: '#F59E0B' }, // Amber-500
];

export const fundSourcesData = [
  { name: 'Donasi Individu', amount: 45, color: '#EA580C' },
  { name: 'Program & Kelas', amount: 30, color: '#F97316' },
  { name: 'Kemitraan CSR', amount: 20, color: '#FBBF24' },
  { name: 'Sumber Lainnya', amount: 5, color: '#94A3B8' },
];

export const fundUsageData = [
  {
    category: "Program Pendidikan & Sosial",
    amount: "Rp 1.389.000.000",
    percentage: 60,
    details: "Beasiswa, Bantuan Sekolah, Kegiatan Sosial",
    color: "bg-orange-600"
  },
  {
    category: "Operasional Yayasan",
    amount: "Rp 578.750.000",
    percentage: 25,
    details: "Gaji Staff, Sewa Kantor, Utilitas",
    color: "bg-amber-600"
  },
  {
    category: "Pengembangan Organisasi",
    amount: "Rp 347.250.000",
    percentage: 15,
    details: "Pelatihan SDM, Sistem IT, Branding",
    color: "bg-yellow-500"
  }
];

export const fundSourcesDetailed = [
  {
    title: "Donasi Individu",
    percentage: "45%",
    description: "Sumbangan rutin dari donatur tetap dan kampanye insidental.",
    icon: Users
  },
  {
    title: "Program & Kelas",
    percentage: "30%",
    description: "Pendapatan dari unit usaha pendidikan (sekolah & training).",
    icon: Building2
  },
  {
    title: "Kerja Sama & Kemitraan",
    percentage: "20%",
    description: "Kolaborasi dengan perusahaan (CSR) dan lembaga filantropi.",
    icon: Globe
  },
  {
    title: "Sumber Lainnya",
    percentage: "5%",
    description: "Merchandise, bagi hasil wakaf, dan sumber sah lainnya.",
    icon: Wallet
  }
];

export const archiveReports = [
  { year: 2024, size: "3.2 MB", date: "Januari 2025" },
  { year: 2023, size: "2.8 MB", date: "Januari 2024" },
  { year: 2022, size: "2.5 MB", date: "Januari 2023" },
  { year: 2021, size: "2.1 MB", date: "Januari 2022" },
];
