"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { JobCard } from "@/components/JobCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Search, MapPin, Building2, UserCheck, Briefcase, ArrowRight, CheckCircle2, TrendingUp, Users } from "lucide-react";
import Link from "next/link";

// Mock Data
const featuredJobs = [
  {
    id: "1",
    title: "Guru Tahfidz Al-Qur'an",
    company: "Pondok Pesantren Al-Hikmah",
    location: "Jakarta Selatan",
    type: "Full Time",
    salary: "Rp 4.000.000 - Rp 6.000.000",
    postedAt: "2 hari yang lalu",
    tags: ["Hafiz 30 Juz", "Berpengalaman", "Laki-laki"]
  },
  {
    id: "2",
    title: "Digital Marketing Staff",
    company: "PT Berkah Amanah Sentosa",
    location: "Bandung, Jawa Barat",
    type: "Full Time",
    salary: "Rp 5.000.000 - Rp 7.000.000",
    postedAt: "Baru saja",
    tags: ["Sosmed Expert", "Design Grafis", "Wanita"]
  },
  {
    id: "3",
    title: "Web Developer (React/Next.js)",
    company: "CV Teknologi Santri",
    location: "Remote",
    type: "Contract",
    salary: "Rp 8.000.000 - Rp 12.000.000",
    postedAt: "1 minggu yang lalu",
    tags: ["Frontend", "Muslim Friendly", "Remote"]
  },
  {
    id: "4",
    title: "Staf Administrasi & Keuangan",
    company: "Yayasan Pendidikan Islam",
    location: "Surabaya, Jawa Timur",
    type: "Full Time",
    salary: "Rp 3.500.000 - Rp 4.500.000",
    postedAt: "3 hari yang lalu",
    tags: ["Teliti", "Jujur", "Ms. Excel"]
  }
];

const categories = [
  { name: "Pendidikan", count: "120+", icon: GraduationCapIcon },
  { name: "Teknologi", count: "85+", icon: Briefcase },
  { name: "Keuangan Syariah", count: "50+", icon: TrendingUp },
  { name: "Kreatif & Design", count: "40+", icon: Building2 },
];

function GraduationCapIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 font-sans selection:bg-emerald-200 selection:text-emerald-900">
      <Navbar />
      
      {/* 3D Hero Section */}
      <section className="relative w-full py-20 md:py-32 lg:py-40 overflow-hidden bg-slate-900 perspective-1000">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-900 z-0"></div>
        
        {/* Animated Background Shapes */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-3xl z-0"
        />
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="absolute top-[20%] -left-[10%] w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl z-0"
        />

        <div className="container px-4 md:px-6 relative z-10 mx-auto">
          <div className="flex flex-col items-center text-center gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-900/30 px-4 py-1.5 text-sm text-emerald-300 backdrop-blur-md shadow-[0_0_20px_rgba(16,185,129,0.2)]"
            >
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 mr-2 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]"></span>
              Platform Karir #1 Alumni Pesantren Indonesia
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-5xl leading-tight"
            >
              Bangun Karir <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Profesional</span> <br/>
              Dengan Nilai <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-400">Pesantren</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="max-w-2xl text-slate-300 md:text-xl/relaxed lg:text-xl/relaxed"
            >
              Temukan ribuan lowongan kerja yang sesuai dengan integritas dan keahlian Anda. Hubungkan talenta santri dengan perusahaan terbaik di Indonesia.
            </motion.p>
            
            {/* 3D Search Box */}
            <motion.div 
              initial={{ opacity: 0, y: 40, rotateX: 20 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, delay: 0.6, type: "spring" }}
              className="w-full max-w-4xl mt-8 p-2 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform-gpu hover:scale-[1.01] transition-transform duration-300"
            >
              <form className="flex flex-col md:flex-row gap-2 p-2">
                <div className="flex-1 relative group">
                  <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400 group-focus-within:text-emerald-400 transition-colors" />
                  <Input 
                    placeholder="Cari posisi atau keahlian..." 
                    className="pl-12 h-14 bg-slate-900/50 text-white border-transparent focus:border-emerald-500/50 focus:bg-slate-900/80 rounded-xl transition-all" 
                  />
                </div>
                <div className="flex-1 relative group">
                  <MapPin className="absolute left-4 top-3.5 h-5 w-5 text-slate-400 group-focus-within:text-emerald-400 transition-colors" />
                  <Input 
                    placeholder="Lokasi (Kota, Provinsi)..." 
                    className="pl-12 h-14 bg-slate-900/50 text-white border-transparent focus:border-emerald-500/50 focus:bg-slate-900/80 rounded-xl transition-all" 
                  />
                </div>
                <Button size="lg" className="h-14 px-8 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-lg rounded-xl shadow-lg shadow-emerald-900/20 transition-all hover:shadow-emerald-500/40">
                  Cari Lowongan
                </Button>
              </form>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400 mt-4"
            >
              <span className="font-medium text-emerald-500">Trending:</span>
              {["Guru Tahfidz", "Web Developer", "Admin", "Desain Grafis", "Marketing Syariah"].map((item) => (
                <span key={item} className="hover:text-white cursor-pointer hover:underline decoration-emerald-500 underline-offset-4 transition-all">
                  {item}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-10 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Lowongan Aktif", value: "2,500+", icon: Briefcase },
              { label: "Perusahaan", value: "500+", icon: Building2 },
              { label: "Alumni Terdaftar", value: "15,000+", icon: Users },
              { label: "Lamaran Sukses", value: "8,200+", icon: CheckCircle2 },
            ].map((stat, idx) => (
              <div key={idx} className="flex items-center gap-4 justify-center md:justify-start group">
                <div className="h-12 w-12 rounded-2xl bg-emerald-50 flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                  <stat.icon className="h-6 w-6 text-emerald-600" />
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-slate-900">{stat.value}</h4>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Lowongan <span className="text-emerald-600">Terbaru</span>
              </h2>
              <p className="text-slate-500 max-w-2xl text-lg">
                Peluang karir pilihan dari perusahaan terpercaya yang mencari talenta berintegritas.
              </p>
            </div>
            <Link href="/jobs">
              <Button variant="outline" className="border-emerald-600 text-emerald-700 hover:bg-emerald-50">
                Lihat Semua Lowongan <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">
            Eksplorasi Berdasarkan <span className="text-amber-500">Kategori</span>
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-xl hover:border-emerald-100 transition-all cursor-pointer group"
              >
                <div className="h-14 w-14 rounded-full bg-slate-50 flex items-center justify-center mb-4 group-hover:bg-emerald-600 transition-colors">
                  <cat.icon className="h-7 w-7 text-slate-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-1 group-hover:text-emerald-700">{cat.name}</h3>
                <p className="text-sm text-slate-500">{cat.count} Lowongan</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-emerald-900 z-0">
          <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-5"></div>
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-b from-emerald-800 to-transparent rounded-full blur-3xl opacity-50"></div>
        </div>
        
        <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Siap Memulai Perjalanan Karir Anda?
          </h2>
          <p className="text-emerald-100 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Bergabunglah sekarang dan temukan pekerjaan impian yang mendukung nilai-nilai keislaman dan profesionalisme Anda.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="h-14 px-8 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-lg rounded-xl w-full sm:w-auto">
                Daftar Sebagai Alumni
              </Button>
            </Link>
            <Link href="/register-employer">
              <Button size="lg" variant="outline" className="h-14 px-8 border-white/20 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md font-bold text-lg rounded-xl w-full sm:w-auto">
                Daftar Perusahaan
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
