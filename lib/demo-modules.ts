import type { DemoModule } from "./types"

export const DEMO_MODULES: Record<string, DemoModule> = {
  "pos": {
    "code": "DY-01 s/d DY-06",
    "header": "V91 POS & INVENTORY",
    "badge": "Preview Modul Retail, Grosir & UMKM",
    "menus": [
      "Dashboard Omzet",
      "Kasir & Transaksi POS",
      "Master Produk & Barcode",
      "Stok Masuk / Opname",
      "Piutang & Cicilan (DP)",
      "Kas & Biaya Operasional",
      "Laporan Laba Rugi"
    ],
    "kpis": [
      {
        "label": "OMZET HARI INI",
        "val": "Rp 14.850.000",
        "tone": "text-gold-400"
      },
      {
        "label": "TOTAL TRANSAKSI",
        "val": "142 Nota",
        "tone": "text-white"
      },
      {
        "label": "ALERT STOK MENIPIS",
        "val": "4 Item",
        "tone": "text-amber-400"
      }
    ],
    "columns": [
      "No. Nota",
      "Pelanggan",
      "Metode",
      "Status",
      "Total"
    ],
    "rows": [
      [
        "INV-2611-089",
        "Toko Maju Jaya",
        "Transfer / QRIS",
        "<span class=\"px-2 py-0.5 rounded-full text-[11px] bg-emerald-500/20 text-emerald-300\">Lunas</span>",
        "Rp 2.450.000"
      ],
      [
        "INV-2611-090",
        "Bpk. Hendra",
        "DP 50% (Piutang)",
        "<span class=\"px-2 py-0.5 rounded-full text-[11px] bg-amber-500/20 text-amber-300\">Termin</span>",
        "Rp 1.800.000"
      ]
    ],
    "note": "Cakupan Sub-Menu: Cetak struk thermal/PDF otomatis, pemotongan stok real-time per cabang, kontrol hak akses kasir vs pemilik, rekap tutup toko harian, serta laporan arus kas otomatis."
  },
  "hr": {
    "code": "DY-11 s/d DY-17",
    "header": "V91 HR & PAYROLL",
    "badge": "Preview Modul SDM & Karyawan",
    "menus": [
      "Monitoring Kehadiran",
      "Data Induk Karyawan",
      "Absensi Selfie & GPS",
      "Jadwal & Rotasi Shift",
      "Approval Cuti & Izin",
      "Hitung Lembur & KPI",
      "Generate Slip Gaji"
    ],
    "kpis": [
      {
        "label": "HADIR TEPAT WAKTU",
        "val": "48 / 50 Staf",
        "tone": "text-emerald-400"
      },
      {
        "label": "IZIN / CUTI AKTIF",
        "val": "2 Staf",
        "tone": "text-amber-400"
      },
      {
        "label": "STATUS PAYROLL",
        "val": "Siap Cetak",
        "tone": "text-gold-300"
      }
    ],
    "columns": [
      "Nama Karyawan",
      "Divisi",
      "Jam Masuk",
      "Validasi Lokasi",
      "Status"
    ],
    "rows": [
      [
        "Rina Kartika",
        "Operasional",
        "07:54 WIB",
        "Radius Kantor (12m)",
        "<span class=\"px-2 py-0.5 rounded-full text-[11px] bg-emerald-500/20 text-emerald-300\">Valid</span>"
      ],
      [
        "Dimas Prakoso",
        "Logistik",
        "08:02 WIB",
        "Gudang Cipayung",
        "<span class=\"px-2 py-0.5 rounded-full text-[11px] bg-emerald-500/20 text-emerald-300\">Valid</span>"
      ]
    ],
    "note": "Cakupan Sub-Menu: Anti-titip absen dengan validasi titik koordinat & foto langsung, kalkulasi otomatis keterlambatan/lembur ke slip gaji digital, serta pengajuan cuti berjenjang lewat HP."
  },
  "eservice": {
    "code": "DY-18 s/d DY-24",
    "header": "V91 E-SERVICE PORTAL",
    "badge": "Preview Modul Instansi, Desa & Lembaga",
    "menus": [
      "Ringkasan Layanan",
      "Database Warga / Anggota",
      "Pengajuan Surat Online",
      "Tiket Pengaduan Publik",
      "Arsip Dokumen Digital",
      "Realisasi Anggaran"
    ],
    "kpis": [
      {
        "label": "PERMOHONAN SURAT",
        "val": "28 Berkas",
        "tone": "text-white"
      },
      {
        "label": "TIKET ADUAN SELESAI",
        "val": "94%",
        "tone": "text-emerald-400"
      },
      {
        "label": "ARSIP TERINDEKS",
        "val": "3.420 Dok",
        "tone": "text-gold-400"
      }
    ],
    "columns": [
      "No. Tiket",
      "Jenis Layanan",
      "Pemohon",
      "Progres"
    ],
    "rows": [
      [
        "SRT-2026-411",
        "Surat Keterangan Domisili",
        "Ahmad Fauzi",
        "<span class=\"px-2 py-0.5 rounded-full text-[11px] bg-emerald-500/20 text-emerald-300\">Siap Unduh PDF</span>"
      ],
      [
        "ADU-2026-108",
        "Perbaikan Penerangan Jalan",
        "Warga RW 04",
        "<span class=\"px-2 py-0.5 rounded-full text-[11px] bg-blue-500/20 text-blue-300\">Dalam Penanganan</span>"
      ]
    ],
    "note": "Cakupan Sub-Menu: Pembuatan surat keterangan otomatis dari template standar, pelacakan status pengaduan warga berbasis nomor tiket, serta pengarsipan dokumen terklasifikasi."
  },
  "executive": {
    "code": "DY-25 s/d DY-44",
    "header": "V91 EXECUTIVE SUITE",
    "badge": "Preview Modul Korporasi, Edukasi & Custom",
    "menus": [
      "Executive BI Dashboard",
      "CRM & Pipeline Prospek",
      "Manajemen Aset & Proyek",
      "Akademik / Kursus / LMS",
      "Approval Bertingkat",
      "Integrasi API & Multi-Cabang"
    ],
    "kpis": [
      {
        "label": "PERFORMA MULTI-CABANG",
        "val": "6 Cabang Aktif",
        "tone": "text-white"
      },
      {
        "label": "MENUNGGU APPROVAL",
        "val": "3 Dokumen",
        "tone": "text-amber-400"
      },
      {
        "label": "EFISIENSI WAKTU",
        "val": "+68%",
        "tone": "text-emerald-400"
      }
    ],
    "columns": [
      "Modul Khusus",
      "Fitur Utama yang Dapat Dikustomisasi",
      "Target Pengguna"
    ],
    "rows": [
      [
        "CRM & Loyalty",
        "Database pelanggan, riwayat order, poin member, komisi sales",
        "Distributor, Klinik, Jasa"
      ],
      [
        "Akademik & Custom",
        "PPDB online, SPP, jadwal kelas, manajemen aset, workflow approval",
        "Sekolah, Yayasan, Korporasi"
      ]
    ],
    "note": "Cakupan Sub-Menu: Konsolidasi laporan lintas cabang dalam satu layar pimpinan, otomatisasi alur persetujuan (staff → manajer → direksi), dan integrasi WhatsApp/API pihak ketiga."
  }
}

export const CAT_LABELS: Record<string, string> = {
  "all": "Semua Layanan",
  "statis": "A. Digital Statis (ST)",
  "bisnis": "B. Bisnis & Keuangan",
  "sdm": "C. SDM & Karyawan",
  "publik": "D. Pelayanan Publik",
  "penjualan": "E. Penjualan & Loyalty",
  "pendidikan": "F. Pendidikan & Khusus"
}
