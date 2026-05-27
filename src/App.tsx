import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Database, 
  LayoutDashboard, 
  Gift, 
  ShoppingCart, 
  Cpu, 
  Menu, 
  X, 
  ArrowRight, 
  ChevronRight, 
  Star, 
  CheckCircle2, 
  LogOut,
  User,
  PieChart,
  BarChart3,
  FileText,
  DollarSign,
  Mail,
  Globe,
  Link,
  MessageCircle,
  Building2,
  Handshake,
  Warehouse,
  Factory,
  BookOpen,
  GraduationCap,
  Monitor,
  Calculator,
  Loader2,
  Phone,
  MapPin,
  Send
} from 'lucide-react';
import { SERVICES, TESTIMONIALS, WASTE_PRODUCTS, PROGRAMS, PARTNERS } from './constants';
import { View } from './types';
import { 
  CapacityDemoSection, 
  NotificationDemoSection, 
  AnalyticsDemoSection, 
  TrackingDemoSection, 
  ReportsDemoSection 
} from './components/ServiceSimulators';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

// --- Sub-components ---

const Navbar = ({ onViewChange, user, currentView }: { onViewChange: (v: View) => void, user: any, currentView: View }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Beranda & Visi', viewId: 'home' as View, icon: Globe },
    { label: 'Layanan & Fitur', viewId: 'services' as View, icon: LayoutDashboard },
    { label: 'Simulasi IoT', viewId: 'simulation' as View, icon: Cpu },
    { label: 'Pemberdayaan', viewId: 'programs' as View, icon: Gift },
    { label: 'Daftar Paket', viewId: 'pricing' as View, icon: DollarSign },
    { label: 'Testimoni', viewId: 'testimonials' as View, icon: Star },
    { label: 'Kontak Kami', viewId: 'contact' as View, icon: Mail },
  ];

  return (
    <nav className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'py-2 md:py-3' : 'py-4 md:py-5'}`}>
      <div className={`mx-auto px-4 sm:px-6 transition-all duration-300 ${scrolled ? 'max-w-6xl' : 'max-w-7xl'}`}>
        <div className={`flex justify-between items-center transition-all duration-300 rounded-[1.5rem] px-4 md:px-6 py-2.5 md:py-3 shadow-md border ${scrolled ? 'bg-white/90 backdrop-blur-md border-slate-100 shadow-slate-200/50' : 'bg-white/40 backdrop-blur-sm border-white/20'}`}>
          <div 
            className="flex items-center gap-3.5 cursor-pointer group text-left" 
            onClick={() => {
              onViewChange('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-x-0 inset-y-0 bg-primary-500/20 rounded-xl blur-md scale-110 group-hover:scale-125 transition-transform" />
              <div className="relative bg-gradient-to-br from-emerald-500 via-teal-600 to-primary-600 p-2.5 rounded-xl shadow-lg rotate-3 group-hover:rotate-12 transition-all duration-300 border border-white/20">
                <Database className="text-white w-4.5 h-4.5 md:w-5 md:h-5" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-sm md:text-base font-display font-black tracking-tight text-slate-900 leading-none">
                Smart<span className="text-primary-600">Waste</span>
              </span>
              <span className="text-[9px] font-mono font-black tracking-wider uppercase mt-1 leading-none text-slate-400">
                Bangka Belitung
              </span>
            </div>
          </div>

          <div className="hidden xl:flex items-center gap-1 bg-slate-100/60 p-1.5 rounded-full border border-slate-200/50">
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = currentView === item.viewId;
              return (
                <button
                  key={item.label}
                  onClick={() => {
                    onViewChange(item.viewId);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`relative px-3 py-2 text-[10.5px] font-black uppercase tracking-wider cursor-pointer font-sans transition-all duration-300 rounded-full flex items-center gap-1.5 ${
                    isActive 
                      ? 'text-primary-600 font-extrabold' 
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/40'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavbarState"
                      className="absolute inset-0 bg-white shadow-sm border border-slate-100 rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    />
                  )}
                  <IconComponent size={12} className={isActive ? "text-primary-600 animate-pulse" : "text-slate-400"} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-2">
            {user ? (
              <button 
                onClick={() => onViewChange('dashboard')}
                className="px-4 py-2 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-all shadow-md active:scale-95 cursor-pointer text-xs"
              >
                Dasbor
              </button>
            ) : (
              <button 
                onClick={() => onViewChange('login')}
                className="px-4 py-2 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-all shadow-md active:scale-95 cursor-pointer text-xs"
              >
                Mulai Sekarang
              </button>
            )}
          </div>

          <button className="lg:hidden p-2 text-slate-800 hover:bg-slate-100 rounded-xl transition-all" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden px-4 sm:px-6 mt-2"
          >
            <div className="bg-white rounded-[2rem] border border-slate-100 shadow-xl p-5 flex flex-col gap-2.5">
              {menuItems.map((item) => {
                const IconComponent = item.icon;
                const isActive = currentView === item.viewId;
                return (
                  <button
                    key={item.label}
                    onClick={() => {
                      setIsOpen(false);
                      onViewChange(item.viewId);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`flex items-center gap-3 px-4 py-3 text-sm font-black transition-all cursor-pointer rounded-xl ${
                      isActive 
                        ? 'bg-primary-50 text-primary-600 border border-primary-100/50' 
                        : 'text-slate-700 hover:bg-slate-50 border border-transparent'
                    }`}
                  >
                    <IconComponent size={16} className={isActive ? "text-primary-600" : "text-slate-400"} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <hr className="border-slate-100 my-1" />
              <button 
                onClick={() => { onViewChange('login'); setIsOpen(false); }}
                className="w-full py-3 bg-primary-600 text-white rounded-xl font-bold cursor-pointer hover:bg-primary-700 text-sm"
              >
                Masuk Platform
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default function App() {
  const [view, setView] = useState<View>('home');
  const [user, setUser] = useState<any>(null);
  const [activeService, setActiveService] = useState<string>('feat-capacity');
  const [showNotification, setShowNotification] = useState<string | null>(null);
  const [collaborationModal, setCollaborationModal] = useState(false);
  const [programModal, setProgramModal] = useState<any>(null);
  const [paymentStep, setPaymentStep] = useState<'selection' | 'processing' | 'done'>('selection');
  const [selectedBank, setSelectedBank] = useState<string | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<{ name: string, price: string, numericVal: number }>({
    name: 'Business Plan',
    price: 'IDR 300 / month',
    numericVal: 300
  });

  const [mockBins, setMockBins] = useState([
    { id: 'bin-1', name: 'Smart Bin Balai Desa Penagan', level: 45, status: 'Normal', battery: 92, lastUpdate: 'Just now', type: 'Plastic', location: 'Kab. Bangka' },
    { id: 'bin-2', name: 'TPS Pasar Pagi Sungailiat', level: 82, status: 'Normal', battery: 88, lastUpdate: '2 mins ago', type: 'Mixed Paper', location: 'Sungailiat, Bangka' },
    { id: 'bin-3', name: 'Depo Wisata Pantai Tanjung Tinggi', level: 25, status: 'Normal', battery: 94, lastUpdate: '1 min ago', type: 'Organic', location: 'Sijuk, Belitung' },
    { id: 'bin-4', name: 'Habis Paksa Hub Pangkalpinang', level: 91, status: 'Full', battery: 81, lastUpdate: '30s ago', type: 'Metal & Glass', location: 'Kota Pangkalpinang' }
  ]);

  const [activeSimTab, setActiveSimTab] = useState<'sensors' | 'calculator'>('sensors');
  const [calcSelectedProduct, setCalcSelectedProduct] = useState<any>(WASTE_PRODUCTS[0]);
  const [calcWeight, setCalcWeight] = useState<number>(5);

  const notify = (msg: string) => {
    setShowNotification(msg);
    setTimeout(() => setShowNotification(null), 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({ name: 'Admin Desa', village: 'Desa Mentulang' });
    setView('dashboard');
    notify('Login Successful!');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBank) return;
    setPaymentStep('processing');
    setTimeout(() => {
        setPaymentStep('done');
        notify('Payment Successful! Your subscription is now active.');
        setTimeout(() => {
            setUser({ name: 'Admin Desa', village: 'Desa Mentulang' });
            setView('dashboard');
            setPaymentStep('selection');
            setSelectedBank(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 2000);
    }, 2000);
  };

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    notify('Message sent successfully! We will contact you soon.');
    (e.target as HTMLFormElement).reset();
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  return (
    <div className="min-h-screen">
      <Navbar onViewChange={setView} user={user} currentView={view} />
      
      <AnimatePresence mode="wait">
        {view === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Hero Section */}
            <section className="relative pt-24 pb-8 md:pt-28 md:pb-12 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 z-0">
                <img 
                  src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=2070"
                  alt="Background"
                  className="w-full h-full object-cover opacity-20"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-slate-50"></div>
              </div>
              
              <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="inline-flex items-center gap-2 px-4 py-1 bg-white/80 backdrop-blur-md rounded-full text-slate-800 text-[10px] font-black mb-4 tracking-[0.2em] uppercase shadow-sm border border-slate-100"
                >
                  <span className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-pulse"></span>
                  Ekosistem Digital Berkelanjutan
                </motion.div>
                <motion.h1 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="text-4xl md:text-5xl font-display font-black text-slate-900 mb-4 leading-tight tracking-tight"
                >
                  SmartWaste <span className="text-primary-600">Babel</span>
                </motion.h1>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-sm md:text-base text-slate-600 max-w-2xl mx-auto mb-6 font-medium leading-relaxed"
                >
                  Platform digital yang menghubungkan masyarakat, bank sampah, pemerintah desa, dan pengepul dalam satu ekosistem efisien.
                </motion.p>
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-col sm:flex-row items-center justify-center gap-3"
                >
                  <button 
                    onClick={() => setView('login')}
                    className="group w-full sm:w-auto px-6 py-2.5 bg-primary-600 text-white rounded-xl font-bold text-sm shadow-md shadow-primary-500/20 hover:bg-primary-700 transition-all hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Mulai Sekarang <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button 
                    onClick={() => {
                      const target = document.getElementById('about');
                      if (target) target.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full sm:w-auto px-6 py-2.5 bg-white text-slate-900 rounded-xl font-bold text-sm border border-slate-200 shadow-sm hover:bg-slate-50 transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    Pelajari Lebih Lanjut
                  </button>
                </motion.div>
              </div>
            </section>

            {/* SECTION I: BERANDA & VISI LINGKUNGAN (HOME) */}
            <div id="home_group" className="border-b border-slate-100">
              {/* About Us */}
              <section id="about" className="py-24 bg-white relative scroll-mt-24">
                <div className="max-w-7xl mx-auto px-6">
                  <div className="grid lg:grid-cols-2 gap-24 items-center">
                    <motion.div
                      initial={{ x: -50, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      className="relative group"
                    >
                      <div className="absolute -inset-4 bg-primary-100 rounded-[3rem] blur-3xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
                      <img 
                        src="https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&q=80&w=1200" 
                        alt="Recyclable Trash Pile in Babel Islands" 
                        className="rounded-[3rem] shadow-2xl relative z-10 hover:scale-[1.01] transition-all duration-700 w-full object-cover h-[500px]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-1/2 left-0 -translate-x-12 -translate-y-1/2 p-8 bg-white rounded-3xl shadow-2xl border border-slate-50 z-20 hidden xl:block">
                        <div className="flex items-center gap-4 mb-4 font-sans">
                          <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-extrabold">1.</div>
                          <span className="font-bold text-slate-800">Sensor IoT Pintar</span>
                        </div>
                        <div className="flex items-center gap-4 font-sans">
                          <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center text-secondary-600 font-extrabold">2.</div>
                          <span className="font-bold text-slate-800">Kebersihan Babel</span>
                        </div>
                      </div>
                    </motion.div>
                    <motion.div
                      initial={{ x: 50, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                    >
                      <span className="text-primary-600 font-black tracking-[0.2em] uppercase text-sm mb-4 block">Kisah Kami di Kepulauan Bangka Belitung</span>
                      <h2 className="text-5xl font-display font-black mb-8 leading-tight text-slate-900">Menjaga Keasrian Babel <br />Lewat Inovasi SaaS Cerdas</h2>
                      <p className="text-lg text-slate-600 mb-6 leading-relaxed font-medium">
                        Kepulauan Bangka Belitung dikaruniai keindahan alam yang luar biasa—dari Pantai Parai Tenggiri yang megah hingga pesisir pasir putih Tanjung Tinggi di Belitung. Namun, peningkatan aktivitas pariwisata dan tantangan tata kelola sampah pedesaan menuntut solusi modern yang cepat, terukur, dan transparan untuk melestarikan keasrian alam bahari kita.
                      </p>
                      <p className="text-lg text-slate-600 mb-10 leading-relaxed font-medium">
                        SmartWaste Babel didirikan untuk menggantikan pencatatan sampah manual dengan <strong>platform Cloud SaaS terintegrasi</strong>. Kami membantu desa merancang sirkulasi ekonomi mandiri di mana setiap gram sampah plastik, logam, atau kertas dihitung secara real-time dan dikonversi menjadi saldo digital bagi warga desa setempat.
                      </p>
                      <div className="grid sm:grid-cols-2 gap-8 font-sans">
                         <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                            <h4 className="font-extrabold text-lg text-slate-900 mb-2">Penjaga Ekosistem Pesisir</h4>
                            <p className="text-slate-500 text-sm">Menghentikan akumulasi sampah liar di daerah muara, rawa, dan pantai pariwisata Bangka Belitung secara preventif.</p>
                         </div>
                         <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                            <h4 className="font-extrabold text-lg text-slate-900 mb-2">Pemberdayaan Ekonomi Desa</h4>
                            <p className="text-slate-500 text-sm">Mengubah tata kelola bank sampah konvensional menjadi entitas digital modern yang menguntungkan warga desa.</p>
                         </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </section>

            </div>
          </motion.div>
        )}

        {view === 'services' && (
          <motion.div
            key="services"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pt-28 pb-16 bg-slate-50 min-h-screen"
          >
            <section className="py-12 overflow-hidden">
              <div className="max-w-7xl mx-auto px-6 mb-12">
                <div className="text-center">
                  <span className="px-4 py-1.5 bg-primary-100 text-primary-700 text-xs font-black uppercase tracking-[0.2em] rounded-full inline-block mb-4">TEKNOLOGI INTERAKTIF</span>
                  <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-slate-900 mb-4">Layanan & Fitur Unggulan</h2>
                  <p className="text-sm md:text-base text-slate-500 max-w-2xl mx-auto font-medium">
                    Silakan <span className="text-primary-600 font-bold underline decoration-2">klik setiap kartu layanan</span> di bawah ini untuk melihat demo mekanika sirkulasi data IoT dan ekosistem digital kami secara interaktif!
                  </p>
                </div>
              </div>

              <div className="max-w-7xl mx-auto px-6 font-sans">
                <div className="grid lg:grid-cols-12 gap-10 items-stretch">
                  
                  {/* LEFT: Clickable Service Selector Cards */}
                  <div className="lg:col-span-12 xl:col-span-5 space-y-4">
                    <p className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest pl-2">Menu Layanan Modern</p>
                    {SERVICES.map((service) => {
                      const isActive = activeService === service.id;
                      return (
                        <motion.div
                          key={service.id}
                          whileHover={{ scale: 1.01 }}
                          onClick={() => {
                            setActiveService(service.id);
                            notify(`Menampilkan detail demo interaktif: ${service.title}`);
                          }}
                          className={`p-6 rounded-[2.5rem] border transition-all cursor-pointer text-left relative overflow-hidden ${
                            isActive 
                              ? 'bg-slate-900 border-slate-950 text-white shadow-xl shadow-slate-900/10' 
                              : 'bg-white border-slate-100 text-slate-800 hover:bg-slate-50 shadow-sm'
                          }`}
                        >
                          {isActive && (
                            <div className="absolute right-0 top-0 bottom-0 w-3 bg-gradient-to-b from-primary-500 to-emerald-500 rounded-r-[2.5rem]"></div>
                          )}
                          <div className="flex gap-4 items-start">
                            <div className={`p-3.5 rounded-2xl flex-shrink-0 transition-all ${
                              isActive ? 'bg-primary-600 text-white' : 'bg-primary-50 text-primary-600'
                            }`}>
                              {service.icon === 'Database' && <Database size={24} />}
                              {service.icon === 'LayoutDashboard' && <LayoutDashboard size={24} />}
                              {service.icon === 'Cpu' && <Cpu size={24} />}
                              {service.icon === 'MapPin' && <MapPin size={24} />}
                              {service.icon === 'FileText' && <FileText size={24} />}
                            </div>
                            <div>
                              <h3 className="font-extrabold text-base md:text-lg mb-1">{service.title}</h3>
                              <p className={`text-xs ${isActive ? 'text-slate-300' : 'text-slate-500'} leading-relaxed font-semibold`}>
                                {service.description}
                              </p>
                              {isActive ? (
                                <span className="text-[10px] font-black text-primary-450 uppercase tracking-widest inline-flex items-center gap-1 mt-3">
                                  Menampilkan Demo Live ●
                                </span>
                              ) : (
                                <span className="text-[10px] font-black text-slate-400 group-hover:text-primary-600 uppercase tracking-widest inline-flex items-center gap-1 mt-3">
                                  Klik untuk Menguji Demo →
                                </span>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* RIGHT: Beautiful Simulator Terminal */}
                  <div className="lg:col-span-12 xl:col-span-7">
                    <div className="bg-white rounded-[4rem] border border-slate-105 shadow-xl p-8 md:p-10 h-full flex flex-col justify-between relative overflow-hidden">
                      {/* Grid background effect */}
                      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-35 pointer-events-none"></div>
                      
                      <div className="relative z-10 w-full mb-8">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-5 mb-6">
                          <div className="flex items-center gap-2">
                            <span className="w-3 h-3 bg-red-400 rounded-full inline-block"></span>
                            <span className="w-3 h-3 bg-yellow-400 rounded-full inline-block"></span>
                            <span className="w-3 h-3 bg-green-400 rounded-full inline-block"></span>
                            <span className="text-xs font-mono font-bold text-slate-405 ml-2">SIMULATOR_BABEL_IOT_V2.1</span>
                          </div>
                          <span className="text-xs font-mono font-bold bg-primary-50 text-primary-600 px-3 py-1 rounded-full uppercase tracking-wider">
                            {SERVICES.find(s => s.id === activeService)?.title || 'Layanan Aktif'}
                          </span>
                        </div>

                        {/* RENDER ACTIVE SIMULATION DETAILS */}
                        <AnimatePresence mode="wait">
                          {activeService === 'feat-capacity' && (
                            <motion.div
                              key="sim-capacity"
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.95 }}
                              className="text-left"
                            >
                              <h4 className="text-lg font-black text-slate-800 mb-2">Simulasi Ketinggian Bak Ultrasonik</h4>
                              <p className="text-sm text-slate-400 mb-6 font-semibold leading-relaxed">Uji respon sensor dengan menggerakkan slider visual volume sampah di bawah ini.</p>
                              <CapacityDemoSection />
                            </motion.div>
                          )}

                          {activeService === 'feat-notifications' && (
                            <motion.div
                              key="sim-notifications"
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.95 }}
                              className="text-left"
                            >
                              <h4 className="text-lg font-black text-slate-800 mb-2">Simulasi Pengiriman Alert Penjemputan</h4>
                              <p className="text-sm text-slate-400 mb-6 font-semibold leading-relaxed">Picu alert tanggap darurat yang otomatis terkirim dari depo ke smartphone operator lapangan desa.</p>
                              <NotificationDemoSection />
                            </motion.div>
                          )}

                          {activeService === 'feat-analytics' && (
                            <motion.div
                              key="sim-analytics"
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.95 }}
                              className="text-left"
                            >
                              <h4 className="text-lg font-black text-slate-800 mb-2">Pratinjau Mini Dashboard Analitik</h4>
                              <p className="text-sm text-slate-400 mb-6 font-semibold leading-relaxed">Visualisasi real-time tumpukan sampah digital di 5 depo perintis wilayah Bangka Belitung.</p>
                              <AnalyticsDemoSection />
                            </motion.div>
                          )}

                          {activeService === 'feat-tracking' && (
                            <motion.div
                              key="sim-tracking"
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.95 }}
                              className="text-left"
                            >
                              <h4 className="text-lg font-black text-slate-800 mb-2">Pelacakan Koordinat Rute Truk Pengumpul</h4>
                              <p className="text-sm text-slate-400 mb-6 font-semibold leading-relaxed">Pilih Depo Wilayah Bangka Belitung untuk menampilkan simulasi jalur armada pengiriman menuju pusat daur ulang.</p>
                              <TrackingDemoSection />
                            </motion.div>
                          )}

                          {activeService === 'feat-reports' && (
                            <motion.div
                              key="sim-reports"
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.95 }}
                              className="text-left"
                            >
                              <h4 className="text-lg font-black text-slate-800 mb-3">Sistem Cetak Laporan Audit Sosial & ESG</h4>
                              <p className="text-sm text-slate-400 mb-6 font-semibold leading-relaxed">Ekspor tumpukan data transaksi riil bank sampah desa menjadi lembar sertifikasi resmi yang ramah lingkungan.</p>
                              <ReportsDemoSection />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <div className="relative z-10 border-t border-slate-100 pt-6 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans">
                        <span className="text-xs font-bold text-slate-400">
                          Status Simulator: <span className="text-emerald-500 font-extrabold">ONLINE ● LIVE SYNC</span>
                        </span>
                        <button 
                          onClick={() => setView('simulation')}
                          className="px-5 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-all flex items-center gap-1 cursor-pointer"
                        >
                          Coba Simulasi IoT Lengkap <ChevronRight size={14} />
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </section>
          </motion.div>
        )}

        {view === 'simulation' && (
          <motion.div
            key="simulation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pt-28 pb-16 bg-slate-50 min-h-screen"
          >
            {/* SECTION II: SIMULASI INTERAKTIF IOT & KALKULATOR EKONOMI (SIMULATION) */}
            <section id="simulation" className="relative overflow-hidden">
              <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                  <h2 className="text-4xl md:text-5xl font-display font-black text-slate-900 tracking-tight">Simulasi IoT & Kalkulator Nilai</h2>
                  <p className="text-base text-slate-500 max-w-2xl mx-auto mt-4 font-medium leading-relaxed">
                    Uji coba platform digital kami secara langsung di bawah ini. Atur ketinggian volume penumpukan material sampah pintar atau hitung nilai komoditas ekonomi daur ulang warga.
                  </p>
                </div>

                {/* Sub-layout Tabs for section II */}
                <div className="bg-white p-5 rounded-[2.5rem] shadow-xl border border-slate-100 mb-16 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-2xl mx-auto font-sans">
                  <span className="text-xs font-black text-slate-400 uppercase tracking-widest sm:pl-4">Pilih Skenario Demo:</span>
                  <div className="flex gap-4 w-full sm:w-auto">
                    <button 
                      onClick={() => setActiveSimTab('sensors')}
                      className={`flex-1 sm:flex-none px-6 py-3 rounded-2xl font-bold text-sm transition-all text-center cursor-pointer ${activeSimTab === 'sensors' ? 'bg-primary-600 text-white shadow-lg' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                    >
                      Simulasi Sensor IoT
                    </button>
                    <button 
                      onClick={() => setActiveSimTab('calculator')}
                      className={`flex-1 sm:flex-none px-6 py-3 rounded-2xl font-bold text-sm transition-all text-center cursor-pointer ${activeSimTab === 'calculator' ? 'bg-primary-600 text-white shadow-lg' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                    >
                      Kalkulator Ekonomi Warga
                    </button>
                  </div>
                </div>

                {/* TAB 1: Sensors Scenario */}
                {activeSimTab === 'sensors' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid lg:grid-cols-3 gap-10 font-sans"
                  >
                    {/* Left side actions */}
                    <div className="space-y-8 lg:col-span-1">
                      <div className="bg-slate-900 text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500 blur-[80px] opacity-25"></div>
                        <h3 className="text-2xl font-display font-black mb-6 flex items-center gap-3">
                          <Cpu className="text-primary-400 animate-pulse" />
                          Mekanisme Alert
                        </h3>
                        <p className="text-sm text-slate-400 mb-8 leading-relaxed">
                          Gunakan kontrol slider geser pada masing-masing tempat sampah untuk memperbarui volume timbulan material secara real-time. Ketika melampaui batas aman <strong>85%</strong>, platform Cloud SaaS kami mendeteksi lonjakan dan mengirim notifikasi darurat.
                        </p>
                        
                        <div className="space-y-4 pt-6 border-t border-white/10 text-xs">
                          <div className="flex justify-between font-mono">
                            <span className="text-slate-400">JARINGAN SENSOR:</span>
                            <span className="text-green-400 font-bold">● LIVE BANGLAT NET</span>
                          </div>
                          <div className="flex justify-between font-mono">
                            <span className="text-slate-400">NOTIFIKASI:</span>
                            <span className="text-primary-400 font-bold">WHATSAPP / SMS SMS</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 space-y-6 shadow-xl">
                        <h4 className="font-bold text-slate-900 uppercase tracking-widest text-xs flex items-center gap-2">
                          <span className="w-2 h-2 bg-primary-600 rounded-full animate-ping"></span>
                          Aksi Global Satu Klik
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                          <button 
                            onClick={() => {
                              const newBins = mockBins.map(bin => ({ ...bin, level: 95, status: 'Full' }));
                              setMockBins(newBins);
                              notify('🚨 ALERT GLOBAL: Seluruh Smart Bin dalam kondisi kritis penuh rute darurat diaktifkan!');
                            }}
                            className="px-4 py-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-bold text-xs text-center border border-red-200 cursor-pointer"
                          >
                            Set Semua Penuh (95%)
                          </button>
                          <button 
                            onClick={() => {
                              const newBins = mockBins.map(bin => ({ ...bin, level: 0, status: 'Normal' }));
                              setMockBins(newBins);
                              notify('🧹 SUKSES: Semua Smart Bin dikosongkan secara serentak oleh armada!');
                            }}
                            className="px-4 py-3 bg-green-50 hover:bg-green-100 text-green-600 rounded-xl font-bold text-xs text-center border border-green-200 cursor-pointer"
                          >
                            Set Kosongkan Semua
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Right side interactive live sliders */}
                    <div className="lg:col-span-2 space-y-6">
                      {mockBins.map((bin, i) => {
                        const isFull = bin.level >= 85;
                        return (
                          <motion.div 
                            key={bin.id}
                            className={`p-8 rounded-[2.5rem] bg-white border shadow-xl transition-all ${isFull ? 'border-red-300 bg-red-50/5' : 'border-slate-100 hover:border-slate-200'}`}
                            whileHover={{ scale: 1.01 }}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-6">
                              <div className="flex items-center gap-4">
                                <div className={`p-4 rounded-2xl flex items-center justify-center ${isFull ? 'bg-red-50 text-red-500 animate-pulse' : 'bg-primary-50 text-primary-500'}`}>
                                  <Database size={24} />
                                </div>
                                <div>
                                  <h4 className="font-extrabold text-slate-900 text-lg">{bin.name}</h4>
                                  <div className="flex flex-wrap gap-4 items-center text-xs text-slate-400 mt-1 font-bold">
                                    <span>📍 {bin.location}</span>
                                    <span>🔋 {bin.battery}% Battery</span>
                                    <span className="text-primary-600 uppercase tracking-wide">{bin.type}</span>
                                  </div>
                                </div>
                              </div>

                              <div>
                                {isFull ? (
                                  <span className="px-4 py-2 bg-red-100 text-red-700 text-xs font-black uppercase tracking-widest rounded-full animate-bounce">
                                    🚨 Bak Penuh!
                                  </span>
                                ) : (
                                  <span className="px-4 py-2 bg-green-100 text-green-700 text-xs font-black uppercase tracking-widest rounded-full">
                                    ✓ Aman
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Range level bar indicator */}
                            <div className="mb-6 space-y-2">
                              <div className="flex justify-between text-xs font-bold">
                                <span className="text-slate-400 uppercase tracking-widest">Kapasitas Pengisian</span>
                                <span className={isFull ? 'text-red-500 font-extrabold' : 'text-slate-700 font-extrabold'}>{bin.level}%</span>
                              </div>
                              <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full transition-all duration-300 ${isFull ? 'bg-gradient-to-r from-red-500 to-red-600' : bin.level > 50 ? 'bg-gradient-to-r from-amber-400 to-amber-500' : 'bg-gradient-to-r from-green-400 to-green-500'}`}
                                  style={{ width: `${bin.level}%` }}
                                ></div>
                              </div>
                            </div>

                            {/* Control row */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-4 border-t border-slate-50">
                              <div className="flex-1 flex items-center gap-4">
                                <span className="text-xs text-slate-400 uppercase tracking-wider font-extrabold font-sans">Ubah Level:</span>
                                <input 
                                  type="range" 
                                  min="0" 
                                  max="100" 
                                  value={bin.level}
                                  onChange={(e) => {
                                    const val = parseInt(e.target.value);
                                    const temp = [...mockBins];
                                    temp[i].level = val;
                                    temp[i].status = val >= 85 ? 'Full' : 'Normal';
                                    setMockBins(temp);
                                    if (val >= 85) {
                                      notify(`🚨 NOTIFIKASI PINTAR: Bak '${bin.name}' telah terisi ${val}%! Driver penjemput otomatis disiagakan.`);
                                    }
                                  }}
                                  className="flex-1 accent-primary-600 h-2 bg-slate-100 rounded-full cursor-pointer"
                                />
                              </div>
                              <button 
                                onClick={() => {
                                  const temp = [...mockBins];
                                  temp[i].level = 0;
                                  temp[i].status = 'Normal';
                                  setMockBins(temp);
                                  notify(`🧹 SUKSES: Bak '${bin.name}' telah dibersihkan dan siap digunakan kembali oleh warga!`);
                                }}
                                className="px-5 py-2.5 bg-slate-900 text-white hover:bg-black rounded-xl text-xs font-bold transition-all uppercase tracking-wider cursor-pointer"
                              >
                                Kosongkan Bak
                              </button>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* TAB 2: Citizens Savings Calculator */}
                {activeSimTab === 'calculator' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl mx-auto font-sans"
                  >
                    <div className="bg-white p-12 md:p-16 rounded-[4rem] shadow-2xl border border-slate-100 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500 blur-[120px] opacity-10"></div>
                      
                      <div className="text-center mb-12 relative z-10">
                        <h2 className="text-3xl font-display font-black mb-2 text-slate-900">Perkiraan Dividen Tabungan Sampah</h2>
                        <p className="text-sm text-slate-400 font-black uppercase tracking-[0.2em]">Estimasi instan nilai rupiah sampah terpilah Anda</p>
                      </div>

                      <div className="grid md:grid-cols-2 gap-12 relative z-10">
                        <div className="space-y-8">
                          <div className="space-y-4">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest block font-sans">1. Pilih Kategori Sampah</label>
                            <div className="grid grid-cols-2 gap-4">
                              {WASTE_PRODUCTS.map(p => {
                                const isSelected = calcSelectedProduct.id === p.id;
                                return (
                                  <button 
                                    key={p.name}
                                    type="button"
                                    onClick={() => setCalcSelectedProduct(p)}
                                    className={`p-6 border-2 rounded-3xl font-bold transition-all text-center text-sm cursor-pointer flex flex-col justify-center items-center gap-2 ${isSelected ? 'border-primary-600 bg-primary-50 text-primary-700 shadow-md scale-105' : 'bg-slate-50 border-transparent text-slate-600 hover:bg-slate-100'}`}
                                  >
                                    <span className="font-extrabold">{p.name}</span>
                                    <span className="text-xs text-slate-400">Rp {p.price.toLocaleString()} / {p.unit}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div className="space-y-4">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest block font-sans">2. Masukkan Berat (KG)</label>
                            <div className="flex items-center gap-4">
                              <input 
                                type="number" 
                                min="1"
                                max="1000"
                                value={calcWeight}
                                onChange={(e) => setCalcWeight(Math.max(1, parseFloat(e.target.value) || 0))}
                                className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-slate-100 outline-none focus:border-primary-500 text-xl font-black text-primary-600" 
                              />
                              <span className="text-lg font-bold text-slate-500 uppercase tracking-widest">KG</span>
                            </div>
                          </div>

                          <button 
                            type="button"
                            onClick={() => {
                              notify(`💸 ESTIMASI BERHASIL: Potensi Tabungan Rp ${(calcSelectedProduct.price * calcWeight).toLocaleString()} telah divalidasi ke bank mitra!`);
                            }}
                            className="w-full py-5 bg-primary-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-primary-500/20 hover:bg-primary-700 active:scale-95 transition-all flex items-center justify-center gap-3 cursor-pointer border-none font-sans"
                          >
                            <Calculator size={22} /> Cetak Nota Simulasi
                          </button>
                        </div>

                        {/* Calculated Output Display Box */}
                        <div className="bg-slate-900 rounded-[3.5rem] p-10 text-center flex flex-col justify-center items-center relative group">
                          <div className="absolute inset-0 bg-primary-500/5 group-hover:bg-primary-500/10 transition-colors rounded-[3.5rem]"></div>
                          <span className="text-slate-400 font-extrabold uppercase tracking-[0.2em] mb-3 text-xs">Prakiraan Pembayaran Warga</span>
                          <div className="text-3xl sm:text-5xl font-display font-black text-primary-400 mb-8 tracking-tight font-sans">
                            Rp {(calcSelectedProduct.price * calcWeight).toLocaleString()}
                          </div>
                          
                          <div className="w-full space-y-3 font-mono text-left text-xs bg-black/40 p-6 rounded-2xl border border-white/5 mb-8">
                            <div className="flex justify-between">
                              <span className="text-slate-500">Komoditas:</span>
                              <span className="text-slate-200 font-bold">{calcSelectedProduct.name}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-500">Harga Satuan:</span>
                              <span className="text-slate-200 font-bold">Rp {calcSelectedProduct.price.toLocaleString()} / kg</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-500">Volume Setoran:</span>
                              <span className="text-slate-200 font-bold">{calcWeight} Kilogram</span>
                            </div>
                          </div>

                          <button 
                            type="button"
                            onClick={() => notify('Simulasi tabungan desa berhasil disimulasikan sebagai transaksi QR!')}
                            className="w-full py-4 bg-white/10 text-white rounded-xl font-bold hover:bg-white/20 transition-all border border-white/5 cursor-pointer text-sm font-sans"
                          >
                            Simulasikan Konversi QR Saldo
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </section>
          </motion.div>
        )}

        {view === 'programs' && (
          <motion.div
            key="programs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pt-28 pb-16 bg-slate-950 text-white min-h-screen"
          >
            {/* SECTION III: PROGRAM PEMBERDAYAAN & KEMITRAAN (PROGRAMS) */}
            <div id="programs_group">
              {/* Programs & Outreach */}
              <section id="programs" className="relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
                      <Database size={800} strokeWidth={0.5} className="text-white rotate-12 translate-x-1/2" />
                  </div>
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                  <div className="text-center mb-16 animate-fade-in">
                    <h2 className="text-4xl md:text-5xl font-display font-black text-white leading-tight">Program Kerja & Edukasi Desa</h2>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto mt-4 font-medium leading-relaxed">Bina masyarakat secara mandiri melalui kurikulum bimbingan teknis kebersihan lingkungan di Bangka Belitung.</p>
                  </div>
                  <div className="grid lg:grid-cols-3 gap-8 text-left mb-16">
                    {PROGRAMS.map((program) => (
                      <motion.div
                        key={program.id}
                        whileHover={{ y: -8 }}
                        className="bg-white/5 backdrop-blur border border-white/10 p-10 rounded-[3.5rem] flex flex-col justify-between"
                      >
                        <div>
                          <div className="w-16 h-16 bg-primary-500/20 rounded-2xl flex items-center justify-center mb-8 text-primary-400">
                            {program.icon === 'BookOpen' && <BookOpen size={32} />}
                            {program.icon === 'GraduationCap' && <GraduationCap size={32} />}
                            {program.icon === 'Monitor' && <Monitor size={32} />}
                          </div>
                          <h3 className="text-2xl font-black text-white mb-4 leading-snug">{program.title}</h3>
                          <p className="text-slate-400 text-base leading-relaxed mb-6">{program.description}</p>
                          
                          <div className="space-y-2 mb-8 text-xs text-slate-400 font-sans border-t border-white/5 pt-4">
                            <div>🗓 <strong>Jadwal:</strong> {program.schedule}</div>
                            <div>👥 <strong>Target:</strong> {program.audience}</div>
                          </div>
                        </div>
                        <button 
                          onClick={() => setProgramModal(program)}
                          className="w-full py-4.5 bg-primary-600 text-white rounded-2xl font-black hover:bg-primary-505 transition-all cursor-pointer border-none text-base font-sans"
                        >
                          Daftar Program Kerja
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Collaboration Partners */}
              <section className="py-24 bg-slate-900/60 border-t border-white/5">
                <div className="max-w-7xl mx-auto px-6 text-center">
                  <span className="text-secondary-400 font-extrabold tracking-[0.2em] uppercase text-xs mb-3 block">KEMITRAAN MULTI-STAKEHOLDER</span>
                  <h2 className="text-5xl font-display font-black mb-6 tracking-tight text-white">Aliansi Kolaborasi Ekosistem</h2>
                  <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-16 font-medium">Klik pada masing-masing kartu mitra strategis untuk mempelajari petunjuk operasional dan skema sirkulasi kerja sama.</p>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    {PARTNERS.map((partner) => (
                      <motion.div
                        key={partner.id}
                        whileHover={{ y: -10, rotateZ: 1 }}
                        onClick={() => {
                          setCollaborationModal(true);
                          notify(`Menampilkan petunjuk kolaborasi khusus untuk: ${partner.title}`);
                        }}
                        className="bg-white/5 p-10 rounded-[3rem] border border-white/5 hover:border-secondary-500/30 text-left group transition-all cursor-pointer"
                      >
                        <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8 text-secondary-400 shadow-lg group-hover:bg-secondary-600 group-hover:text-white transition-all">
                          {partner.icon === 'Building2' && <Building2 size={32} />}
                          {partner.icon === 'Handshake' && <Handshake size={32} />}
                          {partner.icon === 'Warehouse' && <Warehouse size={32} />}
                          {partner.icon === 'Factory' && <Factory size={32} />}
                        </div>
                        <h3 className="text-xl font-black mb-4 text-white group-hover:text-secondary-400 transition-colors">{partner.title}</h3>
                        <p className="text-slate-400 font-medium text-sm leading-relaxed mb-6">{partner.description}</p>
                        <span className="text-xs font-black uppercase text-secondary-400 tracking-wider inline-flex items-center gap-1 group-hover:underline">
                          Pelajari Alur Kerja <ChevronRight size={14} />
                        </span>
                      </motion.div>
                    ))}
                  </div>
                  <button 
                    onClick={() => setCollaborationModal(true)}
                    className="px-12 py-6 bg-secondary-600 text-white rounded-[2rem] font-black text-xl shadow-2xl shadow-secondary-500/30 hover:bg-secondary-700 transition-all active:scale-95 cursor-pointer border-none font-sans"
                  >
                    Kirim Pengajuan Kolaborasi
                  </button>
                </div>
              </section>
            </div>
          </motion.div>
        )}

        {view === 'pricing' && (
          <motion.div
            key="pricing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pt-28 pb-16 bg-slate-50 min-h-screen"
          >
            {/* SECTION IV: PAKET SAAS (PRICING) */}
            <div id="contact_group" className="relative">
              {/* Pricing */}
              <section id="pricing" className="overflow-hidden py-10">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-100/30 blur-[200px] rounded-full pointer-events-none"></div>
                
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                  <div className="text-center mb-16">
                    <span className="px-4 py-1.5 bg-primary-100 text-primary-700 text-xs font-black uppercase tracking-[0.2em] rounded-full inline-block mb-4">SKEMA BIAYA PLATFORM</span>
                    <h2 className="text-4xl md:text-5xl font-display font-black mb-6 tracking-tight text-slate-900">SaaS Platform Packages</h2>
                    <p className="text-sm md:text-base text-slate-500 max-w-2xl mx-auto font-medium">Investasi terjangkau untuk menguji coba tata kelola lingkungan modern pedesaan secara menyeluruh.</p>
                  </div>

                  <div className="grid lg:grid-cols-3 gap-10 items-stretch">
                    {/* Basic Plan */}
                    <motion.div 
                      whileHover={{ y: -8 }}
                      className="bg-white p-12 rounded-[3.5rem] shadow-xl border border-slate-100 flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-xs font-black uppercase tracking-widest text-[#22c55e] bg-green-50 px-4 py-2 rounded-full inline-block mb-6 font-sans">Uji Coba Ringan</span>
                        <h3 className="text-2xl font-black text-slate-900 mb-2">Basic Plan</h3>
                        <p className="text-sm text-slate-400 mb-8">Sangat cocok untuk desa perintis yang baru meluncurkan standarisasi digital.</p>
                        <div className="mb-8">
                          <span className="text-5xl font-display font-black text-slate-900">IDR 200</span>
                          <span className="text-slate-400 font-bold ml-1">/month</span>
                        </div>
                        <hr className="border-slate-100 mb-8" />
                        <ul className="space-y-4 mb-8 text-left">
                          {[
                            'Real-Time Waste Capacity Monitoring',
                            'Basic Notification Dispatcher',
                            'Citizen Self-Report Portal',
                            'Email Alert & Support Log'
                          ].map(feat => (
                            <li key={feat} className="flex items-center gap-3">
                              <div className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                                <CheckCircle2 size={12} />
                              </div>
                              <span className="text-sm font-bold text-slate-600">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <button 
                        onClick={() => {
                          setSelectedPlan({ name: 'Basic Plan', price: 'IDR 200 / month', numericVal: 200 });
                          setView('payment');
                          notify('Basic Plan Selected! Please complete registration.');
                        }}
                        className="w-full py-5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-[2rem] font-black text-md transition-all uppercase tracking-wider"
                      >
                        Daftar Paket
                      </button>
                    </motion.div>

                    {/* Business Plan (Most Popular) */}
                    <motion.div 
                      whileHover={{ y: -8 }}
                      className="bg-white p-12 rounded-[3.5rem] shadow-2xl border-4 border-primary-500/20 relative flex flex-col justify-between"
                    >
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-8 py-2 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-full text-xs font-black uppercase tracking-[0.2em] shadow-lg">Most Popular</div>
                      <div>
                        <span className="text-xs font-black uppercase tracking-widest text-primary-600 bg-primary-50 px-4 py-2 rounded-full inline-block mb-6">Kelola Sempurna</span>
                        <h3 className="text-2xl font-black text-slate-900 mb-2">Business Plan</h3>
                        <p className="text-sm text-slate-400 mb-8">Solusi terbaik untuk integrasi sensor digital, pelaporan analitik, dan tracking.</p>
                        <div className="mb-8">
                          <span className="text-5xl font-display font-black text-slate-900">IDR 300</span>
                          <span className="text-slate-400 font-bold ml-1">/month</span>
                        </div>
                        <hr className="border-slate-100 mb-8" />
                        <ul className="space-y-4 mb-8 text-left">
                          {[
                            'Real-Time Waste Capacity Monitoring',
                            'Full Bin Instant Notifications',
                            'Analytics Dashboard Console',
                            'Location Geolocation Tracking',
                            'Automatic Reports & PDF Exports',
                            'Citizen QR Code Reward Ledger'
                          ].map(feat => (
                            <li key={feat} className="flex items-center gap-3">
                              <div className="w-5 h-5 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center">
                                <CheckCircle2 size={12} />
                              </div>
                              <span className="text-sm font-bold text-slate-600">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <button 
                        onClick={() => {
                          setSelectedPlan({ name: 'Business Plan', price: 'IDR 300 / month', numericVal: 300 });
                          setView('payment');
                          notify('Business Plan Selected! Recommended for complete village coverage.');
                        }}
                        className="w-full py-5 bg-primary-600 hover:bg-primary-700 text-white rounded-[2rem] font-black text-md transition-all shadow-xl shadow-primary-500/20 uppercase tracking-wider"
                      >
                        Daftar Paket
                      </button>
                    </motion.div>

                    {/* Enterprise Plan */}
                    <motion.div 
                      whileHover={{ y: -8 }}
                      className="bg-slate-950 p-12 rounded-[3.5rem] shadow-xl border border-white/5 text-white flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-xs font-black uppercase tracking-widest text-[#a855f7] bg-purple-500/10 px-4 py-2 rounded-full inline-block mb-6">Kemitraan Daerah</span>
                        <h3 className="text-2xl font-black mb-2">Enterprise</h3>
                        <p className="text-sm text-slate-400 mb-8">Sesuai untuk administrasi gabungan kecamatan, kabupaten, atau CSR korporasi multinasional.</p>
                        <div className="mb-8">
                          <span className="text-5xl font-display font-black">Custom</span>
                        </div>
                        <hr className="border-white/10 mb-8" />
                        <ul className="space-y-4 mb-8 text-left">
                          {[
                            'SLA Reliability Guaranteed (99.9%)',
                            'Unlimited Smart Bin Connections',
                            'Multi-Village Administrative Portal',
                            'Custom API Integration Hooks',
                            'Dedicated Server Deployment',
                            '24/7 Priority Support Dispatch'
                          ].map(feat => (
                            <li key={feat} className="flex items-center gap-3">
                              <div className="w-5 h-5 bg-purple-500/20 text-[#c084fc] rounded-full flex items-center justify-center">
                                <CheckCircle2 size={12} />
                              </div>
                              <span className="text-sm font-bold text-slate-300">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <button 
                        onClick={() => {
                          setCollaborationModal(true);
                        }}
                        className="w-full py-5 bg-purple-600 hover:bg-purple-700 text-white rounded-[2rem] font-black text-md transition-all uppercase tracking-wider"
                      >
                        Hubungi Sales
                      </button>
                    </motion.div>
                  </div>
                </div>
              </section>
            </div>
          </motion.div>
        )}

        {view === 'testimonials' && (
          <motion.div
            key="testimonials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pt-28 pb-16 bg-white min-h-screen"
          >
            {/* Testimonials */}
            <section className="py-12 overflow-hidden">
              <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
                <span className="px-4 py-1.5 bg-primary-100 text-primary-700 text-xs font-black uppercase tracking-[0.2em] rounded-full inline-block mb-4">TESTIMONI PENGGUNA DAERAH</span>
                <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-slate-900 mb-4">Suara Warga & Pemerintah Desa</h2>
                <p className="text-sm md:text-base text-slate-500 max-w-2xl mx-auto font-medium">Testimoni nyata dari pelopor pengelolaan lingkungan bersih dan sirkulasi ekonomi digital di Bangka Belitung.</p>
              </div>
              <div className="grid md:grid-cols-2 gap-8 px-6 max-w-7xl mx-auto">
                {TESTIMONIALS.map((t) => (
                  <motion.div 
                    key={t.id} 
                    whileHover={{ y: -5 }}
                    className="bg-slate-50 p-10 md:p-12 rounded-[3.5rem] relative overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div className="text-primary-500 mb-8 opacity-10 absolute top-10 right-10 leading-none text-9xl font-display font-black pointer-events-none">"</div>
                    <p className="text-lg md:text-xl mb-12 relative z-10 font-bold text-slate-700 leading-relaxed italic">"{t.content}"</p>
                    <div className="flex items-center gap-6 relative z-10">
                      <img src={t.avatar} alt={t.name} className="w-16 h-16 rounded-[1.2rem] shadow-md object-cover" referrerPolicy="no-referrer" />
                      <div>
                        <h4 className="text-lg font-black text-slate-900">{t.name}</h4>
                        <span className="text-xs font-bold text-primary-600 uppercase tracking-widest">{t.role}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          </motion.div>
        )}

        {view === 'contact' && (
          <motion.div
            key="contact"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pt-28 pb-16 bg-slate-950 text-white min-h-screen"
          >
            {/* Contact */}
            <section id="contact" className="py-12 bg-slate-950 text-white relative overflow-hidden">
              <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500 blur-[150px] opacity-10 pointer-events-none"></div>
              <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary-500 blur-[150px] opacity-10 pointer-events-none"></div>
              
              <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 md:gap-24">
                  <div className="flex flex-col justify-center">
                    <span className="text-primary-400 font-black tracking-[0.2em] uppercase text-xs mb-6 block">Kanal Komunikasi</span>
                    <h2 className="text-4xl md:text-5xl font-display font-black mb-6 leading-tight tracking-tight">Hubungi Kami</h2>
                    <p className="text-base text-slate-400 mb-12 font-medium leading-relaxed">
                      Hubungi tim ahli kami untuk instalasi platform cloud, konsultasi integrasi bank sampah desa, atau opsi kemitraan CSR bagi korporasi di Bangka Belitung.
                    </p>
                    
                    <div className="space-y-6">
                      <a 
                        href="mailto:contact@smartwastebabel.id"
                        className="flex items-center gap-6 p-6 bg-white/5 hover:bg-white/10 rounded-[2rem] border border-white/5 hover:border-white/10 transition-all group hover:scale-[1.02] active:scale-[0.98]"
                      >
                        <div className="w-14 h-14 bg-primary-500/20 text-primary-400 rounded-2xl flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-all shadow-inner">
                          <Mail size={24} />
                        </div>
                        <div>
                          <span className="text-xs font-black uppercase tracking-widest text-slate-400 block mb-1">Email Support</span>
                          <span className="text-lg font-black text-white">contact@smartwastebabel.id</span>
                        </div>
                        <ChevronRight className="ml-auto text-slate-500 group-hover:text-white transition-colors" size={20} />
                      </a>

                      <a 
                        href="https://wa.me/6282178905678" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-6 p-6 bg-white/5 hover:bg-white/10 rounded-[2rem] border border-white/5 hover:border-white/10 transition-all group hover:scale-[1.02] active:scale-[0.98]"
                      >
                        <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-inner">
                          <MessageCircle size={24} />
                        </div>
                        <div>
                          <span className="text-xs font-black uppercase tracking-widest text-slate-400 block mb-1">WhatsApp Hotline</span>
                          <span className="text-lg font-black text-white">+62 821-7890-5678</span>
                        </div>
                        <ChevronRight className="ml-auto text-slate-500 group-hover:text-white transition-colors" size={20} />
                      </a>

                      <div 
                        onClick={() => {
                          notify('Main Office: Pangkalpinang, Kepulauan Bangka Belitung');
                        }}
                        className="flex items-center gap-6 p-6 bg-white/5 hover:bg-white/10 rounded-[2rem] border border-white/5 hover:border-white/10 transition-all group hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                      >
                        <div className="w-14 h-14 bg-indigo-500/20 text-indigo-400 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-inner">
                          <MapPin size={24} />
                        </div>
                        <div>
                          <span className="text-xs font-black uppercase tracking-widest text-slate-400 block mb-1">Coordinating Office</span>
                          <span className="text-lg font-black text-white">Pangkalpinang, Bangka Belitung</span>
                        </div>
                        <ChevronRight className="ml-auto text-slate-500 group-hover:text-white transition-colors" size={20} />
                      </div>
                    </div>

                    {/* Interactive Coordinates Visual Radar Map */}
                    <div className="relative mt-10 h-52 bg-slate-900 border border-white/10 rounded-[2.5rem] overflow-hidden group shadow-2xl">
                      <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:16px_16px]" />
                      
                      {/* Pulsing Coordinates Dots */}
                      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center">
                        <span className="absolute inline-flex h-10 w-10 rounded-full bg-primary-500 opacity-20 animate-ping" />
                        <span className="absolute inline-flex h-6 w-6 rounded-full bg-primary-500 opacity-45 animate-ping" />
                        <span className="relative inline-flex rounded-full h-4.5 w-4.5 bg-primary-500 border-2 border-white shadow-xl" />
                      </div>

                      <div className="absolute top-1/4 right-1/4 flex items-center justify-center">
                        <span className="absolute inline-flex h-4 w-4 rounded-full bg-secondary-500 opacity-40 animate-ping" />
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary-500" />
                      </div>
                      
                      {/* Info overlay bar */}
                      <div className="absolute bottom-4 left-4 right-4 bg-slate-950/90 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex justify-between items-center transition-all group-hover:border-white/20">
                        <div>
                          <span className="text-[10px] font-mono font-black tracking-widest text-primary-400 uppercase block mb-0.5">HUB UTAMA KOORDINASI</span>
                          <span className="text-sm font-black text-white">SmartWaste Babel HQ Digital</span>
                        </div>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            notify('Coordinates copied: -2.1283, 106.1161 (Pangkalpinang Hub)');
                          }}
                          className="px-4 py-2 bg-primary-600 hover:bg-primary-500 active:scale-95 transition-all text-[10px] uppercase font-black tracking-widest text-white rounded-xl shadow-lg border border-primary-500/20"
                        >
                          Salin Koordinat
                        </button>
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handleContact} className="bg-white p-10 md:p-14 rounded-[4rem] text-slate-900 shadow-3xl relative overflow-hidden flex flex-col justify-between">
                    <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-primary-500 via-secondary-500 to-primary-600"></div>
                    <div>
                      <h3 className="text-3xl font-black mb-8 text-center flex items-center justify-center gap-3 text-slate-900">
                        <Send className="text-primary-600 w-8 h-8" /> Kirim Pesan
                      </h3>
                      <div className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-3">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest block">Nama Lengkap</label>
                            <input required type="text" className="w-full px-6 py-4.5 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:bg-white focus:ring-4 focus:ring-primary-500/10 text-md font-bold text-slate-800 transition-all placeholder:text-slate-300" placeholder="Ketik nama Anda..." />
                          </div>
                          <div className="space-y-3">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest block">Alamat Email</label>
                            <input required type="email" className="w-full px-6 py-4.5 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:bg-white focus:ring-4 focus:ring-primary-500/10 text-md font-bold text-slate-800 transition-all placeholder:text-slate-300" placeholder="nama@domain.com" />
                          </div>
                        </div>

                        <div className="space-y-3">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest block">Kategori Kepentingan</label>
                          <select required className="w-full px-6 py-4.5 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:bg-white focus:ring-4 focus:ring-primary-500/10 text-md font-bold text-slate-800 transition-all cursor-pointer">
                            <option value="government">Kemitraan Administrasi Desa / Kelurahan</option>
                            <option value="csr">Program Hibah & CSR Korporasi</option>
                            <option value="education">Penyuluhan / Edukasi Komunitas</option>
                            <option value="technical">Dukungan Teknis & Integrasi Cloud</option>
                          </select>
                        </div>

                        <div className="space-y-3">
                          <label className="text-xs font-black text-slate-400 uppercase tracking-widest block">Deskripsi Pesan</label>
                          <textarea required className="w-full px-6 py-4.5 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:bg-white focus:ring-4 focus:ring-primary-500/10 h-36 text-md font-bold text-slate-800 transition-all placeholder:text-slate-300" placeholder="Jelaskan kebutuhan pengolahan sampah desa Anda..."></textarea>
                        </div>
                      </div>
                    </div>

                    <button type="submit" className="w-full py-5.5 mt-8 bg-primary-600 text-white rounded-[2rem] font-black text-lg shadow-2xl shadow-primary-500/20 hover:bg-primary-700 active:scale-95 transition-all flex items-center justify-center gap-3">
                      <Send size={18} /> Kirim Pesan Sekarang
                    </button>
                  </form>
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {view === 'login' && (
          <motion.div
            key="login"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="pt-48 pb-32 px-6 flex justify-center bg-slate-50 min-h-screen"
          >
            <div className="max-w-xl w-full bg-white p-12 md:p-16 rounded-[4rem] shadow-3xl border border-slate-100">
              <div className="text-center mb-12">
                <div className="w-24 h-24 bg-primary-50 rounded-[2rem] flex items-center justify-center mx-auto mb-10 text-primary-600 shadow-xl shadow-primary-500/10 rotate-3">
                  <Database size={48} />
                </div>
                <h2 className="text-4xl font-display font-black mb-4 leading-tight">Welcome Back</h2>
                <p className="text-lg text-slate-400 font-medium">Masuk untuk mengelola Dashboard Desa Anda.</p>
              </div>
              <form onSubmit={handleLogin} className="space-y-8">
                <div className="space-y-3">
                  <label className="text-sm font-black text-slate-400 uppercase tracking-widest">Email Address</label>
                  <input required type="email" defaultValue="admin@desa.id" className="w-full px-8 py-5 rounded-3xl bg-slate-50 border-none outline-none focus:ring-4 focus:ring-primary-500/20 text-lg font-bold" />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-black text-slate-400 uppercase tracking-widest">Password</label>
                  <input required type="password" defaultValue="admin123" className="w-full px-8 py-5 rounded-3xl bg-slate-50 border-none outline-none focus:ring-4 focus:ring-primary-500/20 text-lg font-bold" />
                </div>
                <button type="submit" className="w-full py-6 bg-primary-600 text-white rounded-[2rem] font-black text-xl shadow-2xl shadow-primary-500/30 hover:bg-primary-700 active:scale-95 transition-all">
                  Sign In
                </button>
                <div className="text-center font-bold">
                  <span className="text-slate-400">Belum punya akun? </span>
                  <button type="button" className="text-primary-600 hover:underline">Daftar Sekarang</button>
                </div>
              </form>
            </div>
          </motion.div>
        )}



        {false && (
          <motion.div
            key="simulation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pt-48 pb-32 px-6 bg-slate-50 min-h-screen"
          >
            <div className="max-w-7xl mx-auto">
              {/* Header */}
              <div className="text-center mb-16">
                <span className="text-primary-600 font-extrabold tracking-[0.2em] uppercase text-xs mb-3 block">SaaS Live Interactive Sandbox</span>
                <h1 className="text-4xl md:text-6xl font-display font-black text-slate-900 tracking-tight mb-4 animate-fade-in">Simulasi & Live Demo</h1>
                <p className="text-lg text-slate-500 max-w-2xl mx-auto font-medium">Uji coba instan performa IoT, sesuaikan tingkat kapasitas tempat sampah, dan monitor notifikasi otomatis.</p>
              </div>

              {/* Sub-layout Tabs */}
              <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border border-slate-100 mb-12 flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto font-sans">
                <span className="text-sm font-black text-slate-400 uppercase tracking-widest pl-4">Pilih Skenario Demo:</span>
                <div className="flex flex-wrap gap-4 w-full md:w-auto">
                  <button 
                    id="tab-sensor-btn"
                    onClick={() => {
                      document.getElementById('panel-sensors')?.classList.remove('hidden');
                      document.getElementById('panel-calculator')?.classList.add('hidden');
                      document.getElementById('tab-sensor-btn')?.classList.add('bg-primary-600', 'text-white');
                      document.getElementById('tab-sensor-btn')?.classList.remove('bg-slate-100', 'text-slate-600');
                      document.getElementById('tab-calc-btn')?.classList.add('bg-slate-100', 'text-slate-600');
                      document.getElementById('tab-calc-btn')?.classList.remove('bg-primary-600', 'text-white');
                    }}
                    className="flex-1 md:flex-none px-6 py-3 bg-primary-600 text-white rounded-xl font-bold text-sm hover:scale-105 transition-all text-center cursor-pointer"
                  >
                    Simulasi Sensor IoT
                  </button>
                  <button 
                    id="tab-calc-btn"
                    onClick={() => {
                      document.getElementById('panel-sensors')?.classList.add('hidden');
                      document.getElementById('panel-calculator')?.classList.remove('hidden');
                      document.getElementById('tab-calc-btn')?.classList.add('bg-primary-600', 'text-white');
                      document.getElementById('tab-calc-btn')?.classList.remove('bg-slate-100', 'text-slate-600');
                      document.getElementById('tab-sensor-btn')?.classList.add('bg-slate-100', 'text-slate-600');
                      document.getElementById('tab-sensor-btn')?.classList.remove('bg-primary-600', 'text-white');
                    }}
                    className="flex-1 md:flex-none px-6 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold text-sm hover:scale-105 transition-all text-center cursor-pointer"
                  >
                    Kalkulator Ekonomi Warga
                  </button>
                </div>
              </div>

              {/* Panel 1: Sensors Simulation */}
              <div id="panel-sensors" className="space-y-12">
                <div className="grid lg:grid-cols-3 gap-10 font-sans">
                  {/* Left Column: Instructions and telemetry */}
                  <div className="space-y-8 lg:col-span-1">
                    <div className="bg-slate-900 text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500 blur-[80px] opacity-25"></div>
                      <h3 className="text-2xl font-display font-black mb-6 flex items-center gap-3">
                        <Cpu className="text-primary-400" />
                        Live Control
                      </h3>
                      <p className="text-sm text-slate-400 mb-8 leading-relaxed">
                        Geser kontroler di sebelah kanan untuk memperbarui volume sampah secara dinamis. Lihat bagaimana sistem cloud kami mendeteksi lonjakan kapasitas dan mengirimkan notifikasi.
                      </p>
                      
                      <div className="space-y-6 pt-6 border-t border-white/10 font-mono text-xs">
                        <div className="flex justify-between">
                          <span className="text-slate-400">STATUS TOTAL KONEKSI:</span>
                          <span className="text-green-400 font-bold">4 ONLINE</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">JALUR TRANSMISI:</span>
                          <span className="text-primary-400 font-bold">Babelnet MQTT IoT</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">LATENSI PING:</span>
                          <span className="text-slate-300">42ms-4G Lte</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 space-y-6 shadow-xl">
                      <h4 className="font-black text-slate-900 uppercase tracking-widest text-xs flex items-center gap-2">
                        <div className="w-2.5 h-2.5 bg-primary-600 rounded-full animate-bounce"></div>
                        Simulasi Skenario Cepat
                      </h4>
                      <div className="grid grid-cols-2 gap-4">
                        <button 
                          onClick={() => {
                            const newBins = mockBins.map(bin => ({ ...bin, level: 95, status: 'Full' }));
                            setMockBins(newBins);
                            notify('🚨 ALERT: Seluruh Smart Bin dalam kondisi kritis penuh!');
                          }}
                          className="px-4 py-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-bold text-xs text-center border border-red-200 cursor-pointer"
                        >
                          Semua Penuh (95%)
                        </button>
                        <button 
                          onClick={() => {
                            const newBins = mockBins.map(bin => ({ ...bin, level: 0, status: 'Normal' }));
                            setMockBins(newBins);
                            notify('🧹 SEMUA SMART BIN DIKOSONGKAN! Armada sukses mengangkut sampah.');
                          }}
                          className="px-4 py-3 bg-green-50 hover:bg-green-100 text-green-600 rounded-xl font-bold text-xs text-center border border-green-200 cursor-pointer"
                        >
                          Kosongkan Semua (0%)
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Bins List with live sliders */}
                  <div className="lg:col-span-2 space-y-8">
                    {mockBins.map((bin, i) => {
                      const isFull = bin.level >= 85;
                      return (
                        <motion.div 
                          key={bin.id}
                          className={`p-10 rounded-[3rem] bg-white border shadow-xl transition-all ${isFull ? 'border-red-300' : 'border-slate-100'}`}
                          whileHover={{ scale: 1.01 }}
                        >
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                            <div className="flex items-center gap-4">
                              <div className={`p-4 rounded-2xl flex items-center justify-center ${isFull ? 'bg-red-50 text-red-500 animate-pulse' : 'bg-primary-50 text-primary-500'}`}>
                                <Database size={24} />
                              </div>
                              <div>
                                <h4 className="font-extrabold text-slate-900 text-lg">{bin.name}</h4>
                                <div className="flex flex-wrap gap-4 items-center text-xs text-slate-400 mt-1 font-bold">
                                  <span>📍 {bin.location}</span>
                                  <span>🔋 {bin.battery}% Battery</span>
                                  <span className="text-primary-600 font-extrabold">{bin.type}</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-3">
                              {isFull ? (
                                <span className="px-4 py-2 bg-red-100 text-red-600 text-xs font-black uppercase tracking-widest rounded-full animate-bounce">
                                  🚨 Bak Penuh!
                                </span>
                              ) : (
                                <span className="px-4 py-2 bg-green-100 text-green-600 text-xs font-black uppercase tracking-widest rounded-full">
                                  ✓ normal
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Level indicator bar */}
                          <div className="mb-6 space-y-2">
                            <div className="flex justify-between text-xs font-black">
                              <span className="text-slate-400 uppercase tracking-widest">Kapasitas Tempat Sampah</span>
                              <span className={isFull ? 'text-red-500 font-black' : 'text-slate-700 font-black'}>{bin.level}%</span>
                            </div>
                            <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden">
                              <div 
                                className={`h-full transition-all duration-300 ${isFull ? 'bg-gradient-to-r from-red-500 to-red-600' : bin.level > 50 ? 'bg-gradient-to-r from-amber-400 to-amber-500' : 'bg-gradient-to-r from-green-400 to-green-500'}`}
                                style={{ width: `${bin.level}%` }}
                              ></div>
                            </div>
                          </div>

                          {/* Slider controller */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-4 border-t border-slate-50">
                            <div className="flex-1 flex items-center gap-4">
                              <span className="text-xs text-slate-400 uppercase tracking-wider font-extrabold font-sans">Simulasikan Isi</span>
                              <input 
                                type="range" 
                                min="0" 
                                max="100" 
                                value={bin.level}
                                onChange={(e) => {
                                  const val = parseInt(e.target.value);
                                  const temp = [...mockBins];
                                  temp[i].level = val;
                                  temp[i].status = val >= 85 ? 'Full' : 'Normal';
                                  setMockBins(temp);
                                  if (val >= 85) {
                                    notify(`🚨 ALERT: Bins '${bin.name}' telah melebih ambang batas aman 85%! Notifikasi terkirim.`);
                                  }
                                }}
                                className="flex-1 accent-primary-600 h-2 bg-slate-100 rounded-full cursor-pointer"
                              />
                            </div>
                            <button 
                              onClick={() => {
                                const temp = [...mockBins];
                                temp[i].level = 0;
                                temp[i].status = 'Normal';
                                setMockBins(temp);
                                notify(`🧹 Sukses mengosongkan Smart Bin '${bin.name}'!`);
                              }}
                              className="px-6 py-2.5 bg-slate-900 text-white hover:bg-black rounded-xl text-xs font-bold transition-all uppercase tracking-wider cursor-pointer"
                            >
                              Kosongkan Bak
                            </button>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Panel 2: Live Calculator (hidden by default) */}
              <div id="panel-calculator" className="hidden max-w-4xl mx-auto font-sans">
                <div className="bg-white p-12 md:p-20 rounded-[4rem] shadow-3xl border border-slate-100 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500 blur-[120px] opacity-10"></div>
                  
                  <div className="text-center mb-16 relative z-10">
                    <h2 className="text-3xl font-display font-black mb-2">Platform Kalkulator</h2>
                    <p className="text-sm text-slate-400 font-medium uppercase tracking-[0.2em]">Estimasi pendapatan pemilahan sampah warga desa</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-16 relative z-10">
                    <div className="space-y-10">
                      <div className="space-y-4">
                        <label className="text-sm font-black text-slate-400 uppercase tracking-widest">Jenis Sampah</label>
                        <div className="grid grid-cols-2 gap-4">
                          {WASTE_PRODUCTS.map(p => (
                            <button 
                              key={p.name}
                              onClick={() => {
                                const input = document.getElementById('type-select') as HTMLSelectElement;
                                if (input) input.value = p.id;
                                const totalDisplay = document.getElementById('total-display-sim');
                                if (totalDisplay) {
                                  const weightInput = document.getElementById('weight-input-sim') as HTMLInputElement;
                                  totalDisplay.innerText = 'Rp ' + (p.price * parseFloat(weightInput.value || '1')).toLocaleString();
                                }
                              }}
                              className="p-6 bg-slate-50 border-2 border-transparent rounded-3xl font-bold text-slate-600 hover:border-primary-500 hover:text-primary-600 transition-all text-center text-sm cursor-pointer"
                            >
                              {p.name.split(' ')[0]}
                            </button>
                          ))}
                        </div>
                        <select id="type-select" className="hidden">
                          {WASTE_PRODUCTS.map(p => <option key={p.id} value={p.id} data-price={p.price}>{p.name}</option>)}
                        </select>
                      </div>

                      <div className="space-y-4">
                        <label className="text-sm font-black text-slate-400 uppercase tracking-widest">Berat (KG)</label>
                        <input 
                          id="weight-input-sim"
                          type="number" 
                          min="1"
                          defaultValue="5"
                          className="w-full px-8 py-5 rounded-3xl bg-slate-50 border-none outline-none focus:ring-4 focus:ring-primary-500/20 text-2xl font-black text-primary-600" 
                        />
                      </div>

                      <button 
                        onClick={() => {
                          const selectVal = (document.getElementById('type-select') as HTMLSelectElement)?.value || '1';
                          const p = WASTE_PRODUCTS.find(x => x.id === selectVal) || WASTE_PRODUCTS[0];
                          const weight = parseFloat((document.getElementById('weight-input-sim') as HTMLInputElement).value) || 0;
                          const total = p.price * weight;
                          const display = document.getElementById('total-display-sim');
                          if (display) {
                            let start = 0;
                            const interval = setInterval(() => {
                              start += total / 15;
                              if (start >= total) {
                                display.innerText = 'Rp ' + total.toLocaleString();
                                clearInterval(interval);
                              } else {
                                display.innerText = 'Rp ' + Math.floor(start).toLocaleString();
                              }
                            }, 30);
                          }
                          notify('Simulasi nilai berhasil dihitung!');
                        }}
                        className="w-full py-6 bg-primary-600 text-white rounded-[2rem] font-black text-xl shadow-2xl shadow-primary-500/30 hover:bg-primary-700 active:scale-95 transition-all flex items-center justify-center gap-3 cursor-pointer"
                      >
                        <Calculator size={24} /> Hitung Pendapatan
                      </button>
                    </div>

                    <div className="bg-slate-900 rounded-[3.5rem] p-12 text-center flex flex-col justify-center items-center relative group">
                      <div className="absolute inset-0 bg-primary-500/5 group-hover:bg-primary-500/10 transition-colors rounded-[3.5rem]"></div>
                      <span className="text-slate-400 font-bold uppercase tracking-[0.2em] mb-4 text-xs font-mono">Perkiraan Saldo Warga</span>
                      <div id="total-display-sim" className="text-5xl font-display font-black text-primary-400 mb-10 font-sans">Rp 17,500</div>
                      <button 
                        onClick={() => notify('Simulasi transaksi berhasil divalidasi dan disimpan.')}
                        className="w-full py-5 bg-white/10 text-white rounded-[1.5rem] font-black hover:bg-white/20 transition-all border border-white/5 cursor-pointer"
                      >
                        Simpan Transaksi
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {view === 'payment' && (
          <motion.div
            key="payment"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="pt-48 pb-32 px-6 flex justify-center bg-slate-50 min-h-screen"
          >
            <div className="max-w-3xl w-full bg-white p-12 md:p-20 rounded-[4rem] shadow-3xl border border-slate-100">
              <div className="text-center mb-16">
                 <h2 className="text-4xl font-display font-black mb-4">Complete Payment</h2>
                 <p className="text-lg text-slate-400 font-medium underline decoration-primary-500">{user?.village || 'Desa Mentulang'} - SmartWaste {selectedPlan.name}</p>
              </div>
              
              <form onSubmit={handlePayment} className="space-y-12">
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <label className="text-sm font-black text-slate-400 uppercase tracking-widest">Village Entity</label>
                    <input required type="text" className="w-full px-8 py-5 rounded-3xl bg-slate-50 border-none outline-none focus:ring-4 focus:ring-primary-500/20 text-lg font-bold" defaultValue={user?.village || 'Desa Mentulang'} />
                  </div>
                  <div className="space-y-4">
                    <label className="text-sm font-black text-slate-400 uppercase tracking-widest">Contact Email</label>
                    <input required type="email" className="w-full px-8 py-5 rounded-3xl bg-slate-50 border-none outline-none focus:ring-4 focus:ring-primary-500/20 text-lg font-bold" defaultValue="admin@desa.id" />
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-sm font-black text-slate-400 uppercase tracking-widest text-center block">Pilih Bank Pembayaran</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {['BRI', 'BCA', 'Mandiri', 'BNI'].map(bank => (
                      <button 
                        type="button" 
                        key={bank}
                        onClick={() => setSelectedBank(bank)}
                        className={`py-8 rounded-[2.5rem] font-black transition-all flex flex-col items-center gap-3 border-4 ${selectedBank === bank ? 'border-primary-500 bg-primary-50 text-primary-600 shadow-xl' : 'border-slate-50 text-slate-400 hover:border-slate-200'}`}
                      >
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${selectedBank === bank ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                           <CheckCircle2 size={24} />
                        </div>
                        {bank}
                      </button>
                    ))}
                  </div>
                </div>

                {selectedBank && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="p-10 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200 text-center"
                  >
                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-4">Transfer Ke Virtual Account (VA)</span>
                    <div className="text-3xl font-display font-black text-slate-900 mb-2">9921 000 8821 773</div>
                    <p className="text-sm text-primary-600 font-bold">Salin VA ke Clipboard</p>
                  </motion.div>
                )}

                <div className="bg-slate-900 text-white p-10 rounded-[3rem] space-y-6 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500 blur-[80px] opacity-20"></div>
                  <div className="flex justify-between items-center text-slate-400 font-bold uppercase tracking-widest text-xs">
                    <span>{selectedPlan.name} Subscription</span>
                    <span>IDR {selectedPlan.numericVal}/month</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-400 font-bold uppercase tracking-widest text-xs">
                    <span>Admin Routing Fee</span>
                    <span>IDR 10/month</span>
                  </div>
                  <hr className="border-white/10" />
                  <div className="flex justify-between items-center text-3xl font-display font-black">
                    <span className="text-primary-400">Total</span>
                    <span>IDR {selectedPlan.numericVal + 10}/month</span>
                  </div>
                </div>
                <button 
                  type="submit" 
                  disabled={paymentStep !== 'selection' || !selectedBank}
                  className="w-full py-6 bg-primary-600 text-white rounded-[2rem] font-black text-xl shadow-2xl shadow-primary-500/30 hover:bg-primary-700 active:scale-95 transition-all flex items-center justify-center gap-4 disabled:opacity-50 disabled:grayscale"
                >
                  {paymentStep === 'processing' ? (
                    <>
                      <Loader2 className="animate-spin" /> Mengonfirmasi Pembayaran VA...
                    </>
                  ) : paymentStep === 'done' ? (
                    <>
                      <CheckCircle2 /> Pembayaran Sukses!
                    </>
                  ) : (
                    `Bayar IDR ${selectedPlan.numericVal + 10} & Aktifkan Paket`
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        )}

        {view === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pt-48 pb-32 px-6 min-h-screen bg-slate-50"
          >
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
              {/* Sidebar Menu */}
              <aside className="lg:w-80 bg-white rounded-[3.5rem] p-10 shadow-2xl border border-slate-100 h-fit lg:sticky lg:top-48 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500 blur-[100px] opacity-10"></div>
                <div className="flex items-center gap-6 mb-12 pb-12 border-b border-slate-50 relative z-10">
                  <div className="w-16 h-16 bg-primary-600 rounded-[1.5rem] flex items-center justify-center text-white shadow-xl shadow-primary-500/20">
                    <User size={32} />
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-slate-900 mb-1">{user?.name}</h4>
                    <span className="text-sm font-black text-slate-400 uppercase tracking-widest">{user?.village}</span>
                  </div>
                </div>
                <nav className="space-y-4 relative z-10">
                  {[
                    { label: 'Overview', icon: LayoutDashboard, active: true },
                    { label: 'Waste Logs', icon: BarChart3 },
                    { label: 'Economic Flow', icon: DollarSign },
                    { label: 'Citizen Reports', icon: FileText },
                    { label: 'Admin Tools', icon: Cpu },
                  ].map((item) => (
                    <button 
                      key={item.label}
                      className={`w-full flex items-center gap-5 px-8 py-5 rounded-[2rem] font-black transition-all ${item.active ? 'bg-primary-600 text-white shadow-2xl shadow-primary-500/30' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-900'}`}
                    >
                      <item.icon size={22} />
                      {item.label}
                    </button>
                  ))}
                  <button 
                    onClick={() => { setUser(null); setView('home'); }}
                    className="w-full flex items-center gap-5 px-8 py-5 rounded-[2rem] font-black text-red-500 hover:bg-red-50 transition-all mt-12"
                  >
                    <LogOut size={22} />
                    Logout
                  </button>
                </nav>
              </aside>

              {/* Dashboard Content */}
              <main className="flex-1 space-y-12">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                    <div>
                        <h2 className="text-5xl font-display font-black text-slate-900 mb-2">Monitor Panel</h2>
                        <p className="text-lg text-slate-400 font-bold uppercase tracking-widest">Real-Time Data Streams</p>
                    </div>
                    <div className="flex items-center gap-4 px-6 py-3 bg-white rounded-full shadow-lg border border-slate-100">
                        <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                        <span className="text-sm font-black text-slate-800">System Live</span>
                        <span className="text-xs text-slate-400 ml-4 font-bold">Updated: Just Now</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { label: 'Waste Processed', value: '12.4T', change: '+14% MoM', icon: BarChart3, color: 'text-primary-600', bg: 'bg-primary-50' },
                    { label: 'Revenue Generated', value: 'Rp4.8M', change: '+22.5%', icon: DollarSign, color: 'text-secondary-600', bg: 'bg-secondary-50' },
                    { label: 'Participants', value: '1,240', change: '+12 new', icon: User, color: 'text-orange-600', bg: 'bg-orange-50' },
                  ].map((stat) => (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ y: -5 }}
                        key={stat.label} 
                        className="bg-white p-10 rounded-[3.5rem] shadow-xl border border-slate-50"
                    >
                      <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-10 shadow-inner`}>
                        <stat.icon size={28} />
                      </div>
                      <span className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] block mb-4">{stat.label}</span>
                      <div className="flex items-center justify-between">
                        <span className="text-4xl font-display font-black text-slate-900 tracking-tight">{stat.value}</span>
                        <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full font-black">{stat.change}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="grid lg:grid-cols-2 gap-10">
                  <div className="bg-white p-12 rounded-[4rem] shadow-2xl border border-slate-100">
                    <div className="flex justify-between items-center mb-12">
                      <h3 className="text-2xl font-display font-black">Volume History</h3>
                      <PieChart size={24} className="text-slate-300" />
                    </div>
                    <div className="h-[350px]">
                      <Bar 
                        data={{
                          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                          datasets: [
                            {
                              label: 'Inbound (kg)',
                              data: [450, 620, 580, 810, 740, 950, 1100],
                              backgroundColor: '#22c55e',
                              borderRadius: 15,
                              hoverBackgroundColor: '#16a34a'
                            }
                          ]
                        }}
                        options={{
                          responsive: true,
                          maintainAspectRatio: false,
                          plugins: { legend: { display: false } },
                          scales: { 
                            y: { grid: { borderDash: [5, 5] } as any, ticks: { font: { weight: 'bold' } } },
                            x: { grid: { display: false }, ticks: { font: { weight: 'bold' } } }
                          }
                        } as any}
                      />
                    </div>
                  </div>

                  <div className="bg-white p-12 rounded-[4rem] shadow-2xl border border-slate-100">
                    <h3 className="text-2xl font-display font-black mb-12">Category Split</h3>
                    <div className="h-[350px]">
                      <Pie 
                        data={{
                          labels: ['Plastic', 'Paper', 'Metal', 'Organic'],
                          datasets: [
                            {
                              data: [45, 20, 10, 25],
                              backgroundColor: ['#22c55e', '#0ea5e9', '#f97316', '#a855f7'],
                              borderWidth: 10,
                              borderColor: '#ffffff',
                              hoverOffset: 20
                            }
                          ]
                        }}
                        options={{
                          responsive: true,
                          maintainAspectRatio: false,
                          plugins: { 
                            legend: { 
                              position: 'bottom',
                              labels: { font: { weight: 'bold', size: 12 }, padding: 30, boxWidth: 15, boxHeight: 15, usePointStyle: true }
                            } 
                          }
                        } as any}
                      />
                    </div>
                  </div>
                </div>

                {/* Real-time Smart Bin Status and Notifications */}
                <div className="bg-white p-12 rounded-[4rem] shadow-2xl border border-slate-100 mt-12">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
                    <div>
                      <h3 className="text-2xl font-display font-black text-slate-900 mb-1">Status Sensor Tempat Sampah Pintar (IoT)</h3>
                      <p className="text-sm text-slate-400 font-bold">Terintegrasi langsung dari IoT Babelnet</p>
                    </div>
                    <button 
                      onClick={() => {
                        const temp = mockBins.map(bin => ({ ...bin, level: Math.floor(Math.random() * 95) }));
                        setMockBins(temp);
                        notify('🔄 Data sensor berhasil diperbarui secara real-time!');
                      }}
                      className="px-6 py-3 bg-primary-50 text-primary-600 hover:bg-primary-100 font-black text-xs uppercase tracking-wider rounded-full transition-all cursor-pointer"
                    >
                      Segarkan Sensor
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-100 text-xs font-black text-slate-400 uppercase tracking-widest">
                          <th className="pb-6">Nama Lokasi / ID</th>
                          <th className="pb-6 text-center">Kapasitas</th>
                          <th className="pb-6">Kategori Sampah</th>
                          <th className="pb-6">Daya Baterai</th>
                          <th className="pb-6 text-right">Opsi Dispatch</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50 text-sm font-bold text-slate-600">
                        {mockBins.map((bin) => {
                          const isFull = bin.level >= 85;
                          return (
                            <tr key={bin.id} className="hover:bg-slate-50/50 transition-colors">
                              <td className="py-6">
                                <span className="block text-slate-900 font-extrabold text-base">{bin.name}</span>
                                <span className="block text-xs text-slate-400 font-medium mt-1">📍 {bin.location}</span>
                              </td>
                              <td className="py-6 text-center min-w-[200px]">
                                <div className="flex items-center gap-4">
                                  <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden font-sans">
                                    <div 
                                      className={`h-full transition-all duration-300 ${isFull ? 'bg-red-500' : bin.level > 50 ? 'bg-amber-400' : 'bg-green-500'}`}
                                      style={{ width: `${bin.level}%` }}
                                    ></div>
                                  </div>
                                  <span className={isFull ? 'text-red-500 font-black animate-pulse font-sans' : 'text-slate-700 font-black font-sans'}>{bin.level}%</span>
                                </div>
                              </td>
                              <td className="py-6 font-mono text-xs uppercase tracking-wider text-primary-600">{bin.type}</td>
                              <td className="py-6">
                                <span className={`px-3 py-1 rounded-full text-xs font-black ${bin.battery < 30 ? 'bg-orange-50 text-orange-600 font-sans' : 'bg-green-50 text-green-600 font-sans'}`}>
                                  {bin.battery}%
                                </span>
                              </td>
                              <td className="py-6 text-right">
                                {isFull ? (
                                  <button 
                                    onClick={() => notify(`🚛 Armada pengangkut sampah dikirim untuk mengosongkan '${bin.name}'!`)}
                                    className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer animate-pulse font-sans border-none"
                                  >
                                    Kirim Pengangkut
                                  </button>
                                ) : (
                                  <span className="text-xs text-slate-400 uppercase tracking-widest font-black pr-4 font-sans">Aman</span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </main>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modals */}
      <AnimatePresence>
        {collaborationModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white w-full max-w-2xl rounded-[4rem] p-12 md:p-16 relative shadow-3xl"
            >
              <button 
                onClick={() => setCollaborationModal(false)}
                className="absolute top-10 right-10 w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center hover:bg-slate-200 transition-colors"
              >
                 <X size={24} />
              </button>
              <h3 className="text-4xl font-display font-black mb-8">Request Collaboration</h3>
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  notify('Request collaboration submitted successfully!');
                  setCollaborationModal(false);
                }}
                className="space-y-8"
              >
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Agency Name</label>
                    <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 focus:ring-4 focus:ring-secondary-500/10 outline-none font-bold" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Type</label>
                    <select required className="w-full px-6 py-4 rounded-2xl bg-slate-50 focus:ring-4 focus:ring-secondary-500/10 outline-none font-bold">
                      <option>Village Government</option>
                      <option>CSR Company</option>
                      <option>Waste Bank</option>
                      <option>Recycling Partner</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Email Address</label>
                  <input required type="email" className="w-full px-6 py-4 rounded-2xl bg-slate-50 focus:ring-4 focus:ring-secondary-500/10 outline-none font-bold" />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Message</label>
                  <textarea required className="w-full px-6 py-4 rounded-2xl bg-slate-50 h-32 focus:ring-4 focus:ring-secondary-500/10 outline-none font-bold"></textarea>
                </div>
                <button type="submit" className="w-full py-6 bg-secondary-600 text-white rounded-[2rem] font-black text-xl hover:bg-secondary-700 transition-all flex items-center justify-center gap-3">
                  Submit Collaboration <ArrowRight size={20} />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}

        {programModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white w-full max-w-2xl rounded-[4rem] p-12 md:p-16 relative shadow-3xl"
            >
              <button 
                onClick={() => setProgramModal(null)}
                className="absolute top-10 right-10 w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center hover:bg-slate-200 transition-colors"
              >
                 <X size={24} />
              </button>
              <h3 className="text-4xl font-display font-black mb-2">Program Registration</h3>
              <p className="text-primary-600 font-bold mb-8 uppercase tracking-[0.2em]">{programModal.title}</p>
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  notify('Registered for program successfully!');
                  setProgramModal(null);
                }}
                className="space-y-8"
              >
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Full Name</label>
                    <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 focus:ring-4 focus:ring-primary-500/10 outline-none font-bold" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Village</label>
                    <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 focus:ring-4 focus:ring-primary-500/10 outline-none font-bold" />
                  </div>
                </div>
                <div className="space-y-3">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Mobile Number</label>
                    <input required type="tel" className="w-full px-6 py-4 rounded-2xl bg-slate-50 focus:ring-4 focus:ring-primary-500/10 outline-none font-bold" placeholder="08..." />
                </div>
                <div className="space-y-3">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Selected Program</label>
                    <input disabled value={programModal.title} className="w-full px-6 py-4 rounded-2xl bg-slate-100 font-bold text-slate-500" />
                </div>
                <button type="submit" className="w-full py-6 bg-primary-600 text-white rounded-[2rem] font-black text-xl hover:bg-primary-700 transition-all flex items-center justify-center gap-3">
                  Register for Program <ArrowRight size={20} />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-slate-950 text-white pt-32 pb-16 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary-600 via-secondary-600 to-primary-600"></div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-20 mb-24">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-10">
                <div className="bg-primary-600 p-2.5 rounded-2xl shadow-2xl shadow-primary-500/20 rotate-6">
                  <Database className="text-white w-7 h-7" />
                </div>
                <span className="text-3xl font-display font-black text-white tracking-tighter">
                  SmartWaste <span className="text-primary-500">Babel</span>
                </span>
              </div>
              <p className="text-slate-400 text-xl max-w-sm mb-12 leading-relaxed font-medium">
                Merevolusi manajemen sampah komunitas melalui teknologi cloud di kepulauan Bangka Belitung.
              </p>
              <div className="flex gap-6">
                <button 
                  onClick={() => {
                    setView('home');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    notify('Menavigasi kembali ke Beranda & Visi SmartWaste Babel');
                  }} 
                  className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-primary-600 transition-all text-slate-100 hover:scale-110 active:scale-95 border border-white/5 cursor-pointer animate-pulse-subtle"
                  title="Beranda & Visi"
                >
                  <Globe size={24} />
                </button>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    notify('Tautan aplikasi telah disalin ke papan klip Anda!');
                  }} 
                  className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-teal-600 transition-all text-slate-100 hover:scale-110 active:scale-95 border border-white/5 cursor-pointer"
                  title="Salin Tautan"
                >
                  <Link size={24} />
                </button>
                <button 
                  onClick={() => {
                    setView('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    notify('Silakan hubungi kami untuk koordinasi lebih lanjut!');
                  }} 
                  className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-indigo-600 transition-all text-slate-100 hover:scale-110 active:scale-95 border border-white/5 cursor-pointer"
                  title="Hubungi Kami"
                >
                  <MessageCircle size={24} />
                </button>
              </div>
            </div>
            <div>
              <h4 className="font-black text-xl mb-10 text-white uppercase tracking-widest text-sm text-primary-500">Navigation</h4>
              <ul className="space-y-6 text-slate-400 font-bold text-sm">
                <li onClick={() => {
                  setView('home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }} className="hover:text-primary-500 transition-colors cursor-pointer flex items-center gap-2 px-0">Beranda & Visi</li>
                <li onClick={() => {
                  setView('simulation');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }} className="hover:text-primary-500 transition-colors cursor-pointer flex items-center gap-2">Simulasi IoT</li>
                <li onClick={() => {
                  setView('programs');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }} className="hover:text-primary-500 transition-colors cursor-pointer flex items-center gap-2">Pemberdayaan</li>
                <li onClick={() => {
                  setView('pricing');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }} className="hover:text-primary-500 transition-colors cursor-pointer flex items-center gap-2">Daftar Paket</li>
                <li onClick={() => {
                  setView('testimonials');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }} className="hover:text-primary-500 transition-colors cursor-pointer flex items-center gap-2">Testimoni</li>
                <li onClick={() => {
                  setView('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }} className="hover:text-primary-500 transition-colors cursor-pointer flex items-center gap-2">Kontak Kami</li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-xl mb-10 text-white uppercase tracking-widest text-sm text-secondary-500">Resources</h4>
              <ul className="space-y-6 text-slate-400 font-bold">
                <li className="hover:text-secondary-500 transition-colors cursor-pointer px-0">Documentation</li>
                <li className="hover:text-secondary-500 transition-colors cursor-pointer">Security</li>
                <li className="hover:text-secondary-500 transition-colors cursor-pointer">Implementation</li>
                <li className="hover:text-secondary-500 transition-colors cursor-pointer">Partners</li>
              </ul>
            </div>
          </div>
          <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
            <p className="text-slate-600 text-sm font-bold uppercase tracking-widest">© 2026 SmartWaste Babel Digital Group.</p>
            <div className="flex gap-12 text-xs font-black text-slate-600 uppercase tracking-widest">
              <span className="hover:text-primary-500 cursor-pointer transition-colors">Privacy</span>
              <span className="hover:text-primary-500 cursor-pointer transition-colors">Terms</span>
              <span className="hover:text-primary-500 cursor-pointer transition-colors">Cookies</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Notifications */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ y: 100, opacity: 0, scale: 0.8 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 100, opacity: 0, scale: 0.8 }}
            className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[100] px-10 py-6 bg-slate-900/90 backdrop-blur-2xl text-white rounded-[2.5rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] flex items-center gap-6 border-2 border-white/10"
          >
            <div className="w-14 h-14 bg-primary-500 rounded-[1.3rem] flex items-center justify-center shadow-2xl shadow-primary-500/20">
              <CheckCircle2 size={32} />
            </div>
            <div>
                <span className="font-black text-xl block mb-0.5 tracking-tight">{showNotification}</span>
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">System Notification</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
