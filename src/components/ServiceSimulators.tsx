import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Database, 
  Cpu, 
  Phone, 
  MessageCircle, 
  Sparkles, 
  BarChart3, 
  PieChart, 
  MapPin, 
  FileText, 
  CheckCircle2, 
  Send 
} from 'lucide-react';

export const CapacityDemoSection = () => {
  const [level, setLevel] = useState(72);
  
  const getStatusBarColor = (val: number) => {
    if (val < 60) return 'bg-emerald-500';
    if (val < 85) return 'bg-amber-500';
    return 'bg-red-500';
  };

  const getStatusText = (val: number) => {
    if (val < 60) return 'Kapasitas Aman (Normal)';
    if (val < 85) return 'Mendekati Batas (Siap Angkut)';
    return 'KRITIS! Melebihi Batas 85% - Butuh Dispatch Darurat!';
  };

  return (
    <div className="bg-slate-50 p-6 md:p-8 rounded-[2rem] border border-slate-100 font-sans space-y-6">
      <div className="flex flex-col md:flex-row items-center gap-6 justify-between">
        
        {/* Visual Trash Can */}
        <div className="w-full md:w-36 flex flex-col items-center">
          <div className="w-20 h-32 bg-slate-200 rounded-3xl relative p-1.5 border-4 border-slate-300 shadow-inner flex flex-col justify-end overflow-hidden">
            <div className="absolute top-2 left-0 right-0 text-center text-[10px] font-mono font-bold text-slate-400 z-10">Smart Bin</div>
            <motion.div 
              initial={false}
              animate={{ height: `${level}%` }}
              className={`w-full rounded-2xl progress-gradient ${getStatusBarColor(level)} flex items-center justify-center`}
              transition={{ type: 'spring', stiffness: 100 }}
            >
              <span className="text-[10px] font-black text-white mix-blend-difference">{level}%</span>
            </motion.div>
          </div>
        </div>

        {/* Info & Config */}
        <div className="flex-1 w-full space-y-4">
          <div>
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Metrik Tingkat Volume</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-black text-slate-900">{level}%</span>
              <span className="text-xs text-slate-400 font-bold">dari batas operasional</span>
            </div>
          </div>

          <div className="p-3.5 bg-white rounded-xl border border-slate-100 text-xs font-bold flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full inline-block ${level >= 85 ? 'bg-red-500 animate-ping' : getStatusBarColor(level)}`}></span>
            <span className={level >= 85 ? 'text-red-650 font-black' : 'text-slate-600'}>{getStatusText(level)}</span>
          </div>

          {/* Interactive Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-400 font-extrabold font-mono">
              <span>0% KOSONG</span>
              <span>85% AMBANG BATAS</span>
              <span>100% PENUH</span>
            </div>
            <input 
              type="range" 
              min="10" 
              max="100" 
              value={level} 
              onChange={(e) => setLevel(Number(e.target.value))}
              className="w-full accent-primary-600 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>

      </div>

      <p className="text-[11px] text-slate-400 leading-relaxed italic">
        *Data demo di atas merepresentasikan pancaran gelombang udara dari sensor ultrasonik Babel-IoT di kubah bin ke landasan sampah, menghasilkan pembacaan real-time dalam jeda per 5 detik.
      </p>
    </div>
  );
};

export const NotificationDemoSection = () => {
  const [phoneActive, setPhoneActive] = useState(false);
  const [selectedVillage, setSelectedVillage] = useState('Desa Penagan');

  const handleSendNotification = () => {
    setPhoneActive(true);
    setTimeout(() => {
      setPhoneActive(false);
    }, 4500);
  };

  return (
    <div className="bg-slate-50 p-6 md:p-8 rounded-[2rem] border border-slate-100 font-sans space-y-6">
      <div className="grid md:grid-cols-2 gap-6 items-stretch">
        
        {/* Call to action panel */}
        <div className="space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Konfigurator Alert</span>
            <h5 className="font-extrabold text-slate-800 text-sm">Pilih Depo Wilayah Tangani:</h5>
            <div className="grid grid-cols-2 gap-2">
              {['Desa Penagan', 'Manggar Timur', 'Tanjung Pandan', 'Rebo Sungailiat'].map(v => (
                <button
                  key={v}
                  onClick={() => setSelectedVillage(v)}
                  className={`px-3 py-2 text-xs rounded-xl font-bold border transition-all ${
                    selectedVillage === v 
                      ? 'bg-slate-900 border-slate-950 text-white shadow-sm' 
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleSendNotification}
            className="w-full py-3 bg-[#22c55e] hover:bg-[#16a34a] text-white rounded-xl font-black text-xs transition-all uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-green-500/20"
          >
            <Send size={14} /> Pemicu Alert Notifikasi
          </button>
        </div>

        {/* Smartphone Viewer Preview */}
        <div className="bg-slate-900 text-white rounded-3xl p-4 border-4 border-slate-800 relative shadow-2xl flex flex-col justify-between min-h-[220px]">
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-slate-800 rounded-full flex items-center justify-center p-0.5">
            <div className="w-2.5 h-2.5 bg-black rounded-full"></div>
          </div>
          
          <div className="mt-4 flex justify-between items-center text-[10px] text-slate-500 font-mono px-1">
            <span>BabelNet Live</span>
            <span>13:00 WIB</span>
          </div>

          {/* Interactive Alert Body */}
          <div className="my-auto">
            <AnimatePresence mode="wait">
              {phoneActive ? (
                <motion.div
                  initial={{ transform: 'scale(0.85)', opacity: 0 }}
                  animate={{ transform: 'scale(1)', opacity: 1 }}
                  exit={{ transform: 'scale(0.85)', opacity: 0 }}
                  className="bg-red-500 p-4 rounded-2xl text-left border border-white/10 shadow-lg text-white font-sans"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-1 bg-white/20 rounded-lg">
                      <Cpu size={14} className="text-white" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/90">Peringatan Sensor</span>
                  </div>
                  <h6 className="font-extrabold text-xs mb-1">Bak Sampah Hulu Penuh!</h6>
                  <p className="text-[10px] text-white/95 leading-relaxed font-semibold">
                    Depo <strong className="underline">{selectedVillage}</strong> telah melebihi batas 85% kapasitas. Segera berangkatkan armada truk pengumpul sampah.
                  </p>
                </motion.div>
              ) : (
                <div className="text-center py-6">
                  <p className="text-xs text-slate-400 font-bold italic">Menunggu pemicu sensor...</p>
                  <p className="text-[10px] text-slate-500 font-semibold mt-1">Tekan tombol pemicu di panel kiri.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

          <div className="text-center text-[9px] text-slate-500 font-mono">
            ★ Layanan Respons Cepat 24 Jam
          </div>
        </div>

      </div>
    </div>
  );
};

export const AnalyticsDemoSection = () => {
  const [metricType, setMetricType] = useState<'volume' | 'weight'>('volume');

  const dataMock = {
    volume: {
      'Bangka Induk': 88,
      'Pangkalpinang': 72,
      'Sungailiat': 54,
      'Belitung': 65,
      'Koba': 90
    },
    weight: {
      'Bangka Induk': 3.5,
      'Pangkalpinang': 2.8,
      'Sungailiat': 1.9,
      'Belitung': 2.4,
      'Koba': 3.9
    }
  };

  return (
    <div className="bg-slate-50 p-6 md:p-8 rounded-[2rem] border border-slate-100 font-sans space-y-6">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Agregat Data Terkini</span>
        <div className="bg-slate-200/50 p-1 rounded-xl flex gap-1 text-[11px] font-black">
          <button 
            onClick={() => setMetricType('volume')}
            className={`px-3 py-1.5 rounded-lg border-none transition-all cursor-pointer ${metricType === 'volume' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Volume (%)
          </button>
          <button 
            onClick={() => setMetricType('weight')}
            className={`px-3 py-1.5 rounded-lg border-none transition-all cursor-pointer ${metricType === 'weight' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Berat Sampah (Ton)
          </button>
        </div>
      </div>

      {/* Mini Bar Chart Rendering */}
      <div className="space-y-4">
        {Object.entries(dataMock[metricType]).map(([key, val]) => (
          <div key={key} className="space-y-1.5">
            <div className="flex justify-between items-baseline text-xs">
              <span className="font-extrabold text-slate-800">{key}</span>
              <span className="font-bold text-slate-500 font-mono">
                {metricType === 'volume' ? `${val}%` : `${val} Ton`}
              </span>
            </div>
            <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden border border-slate-300">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: metricType === 'volume' ? `${val}%` : `${(val as number) * 20}%` }}
                className={`h-full rounded-full bg-gradient-to-r ${metricType === 'volume' && (val as number) >= 85 ? 'from-orange-500 to-red-500' : 'from-primary-500 to-emerald-500'}`}
                transition={{ type: 'spring', stiffness: 120 }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-400 font-bold border-t border-slate-200/40 pt-4">
        <span className="flex items-center gap-1"><PieChart size={12} /> Total Akumulasi Bulan Ini: 14.5 Ton</span>
        <span className="text-primary-600 uppercase font-extrabold tracking-wider bg-primary-50 px-2 py-0.5 rounded-md">Transparansi Lunas</span>
      </div>
    </div>
  );
};

export const TrackingDemoSection = () => {
  const [selectedRoute, setSelectedRoute] = useState<'penagan' | 'manggar'>('penagan');

  const routes = {
    penagan: {
      start: 'Depo Penagan (Mendo Barat, Bangka)',
      destination: 'Depo Pabrik Merawang (Pangkalpinang)',
      milestones: [
        'Keberangkatan: Depo Penagan Barat (08:00 WIB)',
        'Check Point 1: Melintas Jembatan Baturusa (08:35 WIB)',
        'Check Point 2: Menuju Timbangan Merawang (08:52 WIB)',
        'Tiba di Pabrik Daur Ulang Pangkalpinang (09:15 WIB)'
      ],
      distance: '34 KM',
      eta: '45 Menit perjalanan'
    },
    manggar: {
      start: 'Depo Manggar Timur (Belitung Timur)',
      destination: 'Gudang Pusat Daur Ulang Pesisir (Tanjung Pandan)',
      milestones: [
        'Keberangkatan: Depo Manggar (09:00 WIB)',
        'Check Point 1: Melewati Bundaran Laskar Pelangi (09:12 WIB)',
        'Check Point 2: Jalan Raya Gantung - Badau (09:44 WIB)',
        'Tiba di Gudang Pusat Tanjung Pandan (10:20 WIB)'
      ],
      distance: '76 KM',
      eta: '1 Jam 20 Menit perjalanan'
    }
  };

  return (
    <div className="bg-slate-50 p-6 md:p-8 rounded-[2rem] border border-slate-100 font-sans space-y-6">
      {/* Route Switchers */}
      <div className="flex gap-2.5">
        <button
          onClick={() => setSelectedRoute('penagan')}
          className={`flex-1 py-3 text-xs rounded-2xl font-black border transition-all ${
            selectedRoute === 'penagan'
              ? 'bg-primary-600 border-primary-700 text-white shadow-md'
              : 'bg-white border-slate-200 text-slate-650 hover:bg-slate-100'
          }`}
        >
          Rute Pulau Bangka
        </button>
        <button
          onClick={() => setSelectedRoute('manggar')}
          className={`flex-1 py-3 text-xs rounded-2xl font-black border transition-all ${
            selectedRoute === 'manggar'
              ? 'bg-primary-600 border-primary-700 text-white shadow-md'
              : 'bg-white border-slate-200 text-slate-650 hover:bg-slate-100'
          }`}
        >
          Rute Pulau Belitung
        </button>
      </div>

      {/* Simulated Route Roadmap */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200 space-y-4">
        <div className="flex justify-between items-baseline gap-2 border-b border-slate-100 pb-3">
          <div>
            <span className="text-[9px] font-mono font-black text-slate-400 uppercase tracking-widest leading-none block">Jalur Utama</span>
            <span className="text-xs font-black text-slate-700 block mt-1">{routes[selectedRoute].start}</span>
          </div>
          <span className="text-[10px] font-black text-slate-400 block">→</span>
          <div className="text-right">
            <span className="text-[9px] font-mono font-black text-slate-400 uppercase tracking-widest leading-none block">Tujuan Akhir</span>
            <span className="text-xs font-black text-primary-650 block mt-1">{routes[selectedRoute].destination}</span>
          </div>
        </div>

        {/* Milestones timeline */}
        <div className="relative pl-6 space-y-5">
          {/* Timeline line badge */}
          <div className="absolute left-1.5 top-1 bottom-1 w-0.5 bg-dashed border-l border-slate-200"></div>

          {routes[selectedRoute].milestones.map((milestone, idx) => {
            const isLast = idx === routes[selectedRoute].milestones.length - 1;
            return (
              <div key={idx} className="relative flex items-center gap-3">
                <span className={`absolute -left-6 w-3 h-3 rounded-full border-2 ${
                  isLast ? 'bg-emerald-500 border-emerald-200 ring-4 ring-emerald-50' : 'bg-slate-300 border-white'
                }`}></span>
                <span className={`text-[11px] font-bold ${isLast ? 'text-emerald-700 font-extrabold' : 'text-slate-600'}`}>
                  {milestone}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-xs font-sans">
        <div className="p-3 bg-white rounded-2xl border border-slate-200">
          <span className="text-[9px] font-black text-slate-400 uppercase">Estimasi Jarak</span>
          <h6 className="font-extrabold text-sm text-slate-800 mt-0.5">{routes[selectedRoute].distance}</h6>
        </div>
        <div className="p-3 bg-white rounded-2xl border border-slate-200">
          <span className="text-[9px] font-black text-slate-400 uppercase">Waktu Tempuh</span>
          <h6 className="font-extrabold text-sm text-primary-600 mt-0.5">{routes[selectedRoute].eta}</h6>
        </div>
      </div>
    </div>
  );
};

export const ReportsDemoSection = () => {
  const [copied, setCopied] = useState(false);

  const stats = `--- SERTIFIKASI AUDIT LINGKUNGAN SMARTWASTE BABEL ---
Masa Laporan : Mei 2026
Lokasi Desa  : Penagan & Manggar Timur
Tingkat Reduksi Karbon: 2,450 KG CO2e
Material Didaur Ulang : 12,890 Botol PET & Kaleng Aluminium
Penerima Manfaat warga: 342 Kepala Keluarga
Status Sertifikasi   : RESMI TERVERIFIKASI SISTEM CLOUD`;

  const handleCopy = () => {
    navigator.clipboard.writeText(stats);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-50 p-6 md:p-8 rounded-[2rem] border border-slate-100 font-sans space-y-6">
      <div className="bg-slate-900 rounded-3xl p-5 border border-slate-950 font-mono text-left shadow-lg">
        <div className="flex justify-between items-center border-b border-white/10 pb-3 mb-4">
          <span className="text-[10px] text-slate-500">FORMAT: AUDIT_REPORT.TXT</span>
          <button
            onClick={handleCopy}
            className="px-3 py-1 bg-white/10 hover:bg-white/20 text-white rounded-lg text-[10px] font-bold border-none cursor-pointer transition-all active:scale-95"
          >
            {copied ? 'Tersalin! ✔' : 'Salin Data'}
          </button>
        </div>
        
        {/* Terminal Text Screen */}
        <div className="space-y-1.5 font-semibold">
          <p className="text-[#22c55e] text-xs">● METRICS EXPORT SUCCESSFUL</p>
          <pre className="text-[10px] text-slate-300 leading-relaxed overflow-x-auto whitespace-pre-wrap font-mono">
            {stats}
          </pre>
        </div>
      </div>

      <div className="p-4 bg-white rounded-[1.5rem] border border-slate-200 flex items-center gap-3.5">
        <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
          <FileText size={18} />
        </div>
        <div>
          <h6 className="text-[11px] font-black text-slate-400 uppercase tracking-wide leading-none">Format Berkas Tambahan</h6>
          <p className="text-xs font-black text-slate-700 mt-1 leading-none">Excel CSV, PDF Laporan Bulanan, JSON API Hooks</p>
        </div>
      </div>
    </div>
  );
};
