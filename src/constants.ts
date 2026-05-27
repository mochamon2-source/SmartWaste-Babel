import { Service, Testimonial, WasteProduct, Program, PartnerType } from './types';

export const PROGRAMS: Program[] = [
  {
    id: 'p1',
    title: 'Pelatihan Manajemen & Pemilahan Sampah Desa',
    description: 'Pelatihan intensif bagi aparatur desa, ibu-ibu PKK, dan pengurus lingkungan untuk menguasai tata cara pemisahan material bernilai ekonomis tinggi (PET, HDPE, Kertas, Logam) dan pencatatan berbasis digital.',
    icon: 'BookOpen',
    schedule: 'Setiap Hari Sabtu, Pukul 09.00 - 12.00 WIB',
    duration: '4 Minggu Sesi Kelas (Sertifikasi Kompetensi)',
    location: 'Kantor Balai Desa Penagan, Kec. Mendo Barat, Kab. Bangka',
    curriculum: [
      'Konsep Dasar Sirkulasi Ekonomi Desa Rendah Karbon',
      'Identifikasi & Klasifikasi Kode Plastik Industri (PET vs PVC vs HDPE)',
      'Standar Prosedur Penyimpanan & Higienitas Gudang Depo Sampah',
      'Metode Neraca Timbangan & Kalkulasi Margin Keuntungan Bank Sampah'
    ],
    audience: 'Aparatur Desa, Pengelola RT/RW, Karang Taruna, PKK Babel'
  },
  {
    id: 'p2',
    title: 'Ekskursi Sekolah Hijau & Edukasi Keberlanjutan Pesisir',
    description: 'Program kemitraan interaktif lintas generasi khusus untuk sekolah dasar dan menengah di Kepulauan Bangka Belitung untuk melindungi keasrian kawasan pantai wisata dari mikroplastik.',
    icon: 'GraduationCap',
    schedule: 'Sesuai Jadwal Kunjungan Kurikulum Baru (Senin-Jumat)',
    duration: '1 Hari Sesi Lapangan Terbuka',
    location: 'Pantai Parai Tenggiri (Bangka) & Pantai Tanjung Tinggi (Belitung)',
    curriculum: [
      'Bahaya Mikroplastik Bagi Terumbu Karang & Perikanan Lokal',
      'Praktik Pilah Sampah Cepat 3-Kategori (Organik, Anorganik, Residu)',
      'Eksperimen Pembuatan Kompos Alami Dari Daun dan Limbah Rumah Tangga',
      'Pengenalan Aplikasi IoT Smart-Bin & Cara Kerja Sensor Ultrasonik'
    ],
    audience: 'Siswa SD, SMP, SMA, Guru Pendamping, & Pramuka Babel'
  },
  {
    id: 'p3',
    title: 'Lokakarya Digitalisasi Sistem Cloud Bank Sampah',
    description: 'Uji coba operasional dan sinkronisasi platform Cloud SaaS SmartWaste Babel. Peserta akan dibimbing langsung dalam menggunakan data analytics, mengelola notifikasi, dan menerbitkan saldo QR warga.',
    icon: 'Monitor',
    schedule: 'Setiap Hari Kamis, Pukul 13.00 - 16.00 WIB',
    duration: '2 Hari Workshop Praktis',
    location: 'Lab Komputasi Pangkalpinang Digital Hub',
    curriculum: [
      'Manajemen User Role (Admin Desa, Operator Timbangan, Nasabah Warga)',
      'Konfigurasi Ambang Batas Sensor IoT (Mqtt/Babelnet Gateway)',
      'Analisis Tren Produksi Sampah Bulanan & Ekspor Laporan PDF',
      'Mekanisme Pencairan Saldo Poin ke Virtual Account Bank Mitra'
    ],
    audience: 'Admin IT Desa, Manajer Teknis Bank Sampah, Operator Timbangan'
  }
];

export const PARTNERS: PartnerType[] = [
  {
    id: 'c1',
    title: 'Pemerintah Desa (Village Government)',
    description: 'Kolaborasi administratif formal untuk legalitas zonasi depo sampah dan penyerapan dana desa berkelanjutan.',
    icon: 'Building2',
    collaborationValue: 'Pemerataan Kebersihan & Transparansi Anggaran',
    howItWorks: [
      'Pemerintah Desa meluncurkan Peraturan Desa (Perdes) Kebersihan.',
      'Mengalokasikan dana stimulan untuk instalasi IoT Smart Bin Babel.',
      'Memantau kinerja sanitasi wilayah secara realtime melalui dashboard.'
    ]
  },
  {
    id: 'c2',
    title: 'Perusahaan Sponsor CSR (CSR Partners)',
    description: 'Kemitraan strategis korporasi untuk program pendanaan instrumen energi terbarukan, smart dumpsters, dan beasiswa kebersihan desa.',
    icon: 'Handshake',
    collaborationValue: 'Pencapaian ESG & Reduksi Karbon Terukur',
    howItWorks: [
      'Korporasi mendanai instalasi IoT di kawasan wisata pesisir Bangka Belitung.',
      'Mendapatkan laporan audit reduksi emisi karbon resmi secara periodik.',
      'Meningkatkan reputasi berkelanjutan korporasi (ESG Compliance).'
    ]
  },
  {
    id: 'c3',
    title: 'Bank Sampah Komunitas (Local Waste Banks)',
    description: 'Integrasi operasional pengumpulan, verifikasi berat sampah fisik, hingga pengelolaan sirkulasi keuangan bagi warga.',
    icon: 'Warehouse',
    collaborationValue: 'Efisiensi Operasional & Akses Pasar Industri',
    howItWorks: [
      'Pengelola bank sampah menerima setoran pilah dari warga terdaftar.',
      'Memasukkan jumlah berat ke dalam tablet operator SmartWaste.',
      'Sistem cloud otomatis mentransfer saldo digital senilai berat sampah.'
    ]
  },
  {
    id: 'c4',
    title: 'Pabrik Pengolah Daur Ulang (Recycling Factories)',
    description: 'Kemitraan industri pengolah akhir (offtaker) yang menjamin seluruh sampah berharga dibeli dengan harga pasar resmi tertinggi.',
    icon: 'Factory',
    collaborationValue: 'Stabilitas Harga Sampah & Kontinuitas Suplai Bahan Baku',
    howItWorks: [
      'Pabrik menetapkan standar harga minimum bulanan untuk setiap kategori sampah.',
      'Armada SmartWaste mengirimkan suplai material terpilah dalam jumlah besar.',
      'Transaksi b2b berlangsung transparan dengan dokumentasi digital lengkap.'
    ]
  }
];

export const SERVICES: Service[] = [
  {
    id: 'feat-capacity',
    title: 'Monitoring Kapasitas Real-Time',
    description: 'Pemantauan tiada henti untuk tingkat volume wadah sampah pintar menggunakan sensor ultrasonik IoT termutakhir.',
    icon: 'Database'
  },
  {
    id: 'feat-notifications',
    title: 'Notifikasi Wadah Penuh',
    description: 'Pemberitahuan instan otomatis dikirimkan ke tim armada pengumpul desa saat kapasitas wadah melebihi batas 85%.',
    icon: 'Cpu'
  },
  {
    id: 'feat-analytics',
    title: 'Dashboard Analitik',
    description: 'Visualisasi data tingkat lanjut, laporan tren produksi sampah harian, dan prediksi kebutuhan kapasitas desa.',
    icon: 'LayoutDashboard'
  },
  {
    id: 'feat-tracking',
    title: 'Pelacakan Lokasi GPS',
    description: 'Sistem rute perjalanan armada pengumpul sampah desa dan titik koordinat GPS dari wadah sampah di Babel.',
    icon: 'MapPin'
  },
  {
    id: 'feat-reports',
    title: 'Laporan & Audit Otomatis',
    description: 'Hasilkan metrik reduksi emisi karbon, lembar pertanggungjawaban sosial, dan kupon reward dalam satu klik.',
    icon: 'FileText'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Bapak Djohan',
    role: 'Kepala Desa Penagan, Kab. Bangka',
    content: 'Sebelum SmartWaste Babel masuk, penumpukan sampah liar di pesisir merusak ekosistem hutan bakau. Sekarang, dengan sistem monitoring digital ini, penjemputan sampah 100% terjadwal dan efisien!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: '2',
    name: 'Ibu Marlina',
    role: 'Ketua Bank Sampah Manggar, Belitung Timur',
    content: 'Fitur reward terintegrasi SmartWaste Babel mendongkrak partisipasi ibu-ibu rumah tangga hingga 300%. Saldo poin sampah langsung ditukar pulsa dan sembako secara transparan!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: '3',
    name: 'Bapak Ridwan',
    role: 'Lurah Kacang Pedang, Kota Pangkalpinang',
    content: 'Dashboard analitik SmartWaste Babel sangat krusial bagi tata kota kami. Kami bisa melihat tren puncak volume harian, sehingga alokasi armada truk sampah hemat bahan bakar hingga 25%.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: '4',
    name: 'Ibu Susanti',
    role: 'Pengelola Sanitasi Desa Rebo, Sungailiat',
    content: 'Dengan sensor pintar dan peringatan otomatis ketika bak sampah penuh, lingkungan pemukiman kami menjadi jauh lebih higienis. Lalat dan bau tidak sedap berkurang drastis.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150'
  }
];

export const WASTE_PRODUCTS: WasteProduct[] = [
  {
    id: '1',
    name: 'Botol Plastik PET',
    price: 3500,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1591193512856-c399ceaa1931?auto=format&fit=crop&q=80&w=300',
    category: 'plastic'
  },
  {
    id: '2',
    name: 'Kertas Campur / Kardus',
    price: 1200,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1605600611284-195205ef91b2?auto=format&fit=crop&q=80&w=300',
    category: 'paper'
  },
  {
    id: '3',
    name: 'Kaleng Aluminium',
    price: 8000,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1581242163695-19d0acfd486f?auto=format&fit=crop&q=80&w=300',
    category: 'metal'
  },
  {
    id: '4',
    name: 'Pupuk Kompos Organik',
    price: 500,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1592751493138-038843997db8?auto=format&fit=crop&q=80&w=300',
    category: 'organic'
  }
];
