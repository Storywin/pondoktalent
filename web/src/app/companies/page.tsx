"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Search, MapPin, Building2, Globe, Users, Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

// Mock Companies Data
const companies = [
  {
    id: "1",
    name: "Pondok Pesantren Al-Hikmah",
    industry: "Pendidikan Islam",
    location: "Jakarta Selatan",
    employees: "50-100",
    jobsOpen: 3,
    logo: "AH", // Placeholder for logo text
    color: "bg-emerald-100 text-emerald-700"
  },
  {
    id: "2",
    name: "PT Berkah Amanah Sentosa",
    industry: "Retail & Distribusi",
    location: "Bandung",
    employees: "100-500",
    jobsOpen: 5,
    logo: "BA",
    color: "bg-blue-100 text-blue-700"
  },
  {
    id: "3",
    name: "CV Teknologi Santri",
    industry: "Teknologi Informasi",
    location: "Remote / Yogyakarta",
    employees: "10-50",
    jobsOpen: 2,
    logo: "TS",
    color: "bg-purple-100 text-purple-700"
  },
  {
    id: "4",
    name: "Bank Syariah Indonesia",
    industry: "Keuangan & Perbankan",
    location: "Jakarta Pusat",
    employees: "1000+",
    jobsOpen: 12,
    logo: "BSI",
    color: "bg-teal-100 text-teal-700"
  },
  {
    id: "5",
    name: "Hijrah Media Group",
    industry: "Media & Kreatif",
    location: "Yogyakarta",
    employees: "10-50",
    jobsOpen: 1,
    logo: "HM",
    color: "bg-amber-100 text-amber-700"
  },
  {
    id: "6",
    name: "Yayasan Pendidikan Islam",
    industry: "Non-Profit",
    location: "Surabaya",
    employees: "50-200",
    jobsOpen: 4,
    logo: "YPI",
    color: "bg-green-100 text-green-700"
  }
];

export default function CompaniesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="container relative z-10 px-4 md:px-6 mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-6">Mitra Perusahaan Terpercaya</h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-10">
            Temukan perusahaan-perusahaan yang mengedepankan nilai-nilai profesionalisme dan etika islami dalam lingkungan kerja.
          </p>
          
          <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-md p-2 rounded-xl border border-white/10 flex flex-col md:flex-row gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
              <Input 
                placeholder="Cari nama perusahaan..." 
                className="pl-10 h-12 bg-white text-slate-900 border-0 focus-visible:ring-2 focus-visible:ring-amber-400" 
              />
            </div>
            <div className="flex-1 relative">
              <Building2 className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
              <Input 
                placeholder="Industri (e.g. Teknologi, Pendidikan)..." 
                className="pl-10 h-12 bg-white text-slate-900 border-0 focus-visible:ring-2 focus-visible:ring-amber-400" 
              />
            </div>
            <Button size="lg" className="h-12 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8">
              Cari Mitra
            </Button>
          </div>
        </div>
      </section>

      {/* Companies Grid */}
      <section className="py-16">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex justify-between items-center mb-8">
             <h2 className="text-2xl font-bold text-slate-900">Daftar Perusahaan ({companies.length})</h2>
             <div className="flex items-center gap-2">
                <span className="text-sm text-slate-500">Urutkan:</span>
                <select className="bg-white border border-slate-200 rounded-md text-sm p-2 focus:outline-none focus:ring-2 focus:ring-emerald-500">
                  <option>Terpopuler</option>
                  <option>Lowongan Terbanyak</option>
                  <option>A-Z</option>
                </select>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companies.map((company) => (
              <motion.div
                key={company.id}
                whileHover={{ y: -5 }}
                className="h-full"
              >
                <Card className="h-full border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group">
                  <div className="h-24 bg-gradient-to-r from-slate-100 to-slate-200 relative">
                     {/* Banner placeholder */}
                  </div>
                  <CardHeader className="pt-0 pb-2 relative">
                    <div className="flex justify-between items-end">
                      <div className={`-mt-12 h-20 w-20 rounded-xl ${company.color} flex items-center justify-center border-4 border-white shadow-md font-bold text-2xl`}>
                        {company.logo}
                      </div>
                      <div className="mb-1">
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                          {company.jobsOpen} Lowongan Aktif
                        </span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">{company.name}</h3>
                      <p className="text-slate-500 text-sm">{company.industry}</p>
                    </div>
                    
                    <div className="space-y-2 text-sm text-slate-600">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-slate-400" />
                        <span>{company.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-slate-400" />
                        <span>{company.employees} Karyawan</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Briefcase className="h-4 w-4 text-slate-400" />
                        <span>Merekrut untuk berbagai posisi</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="pt-2 border-t border-slate-50 bg-slate-50/50">
                    <Button variant="ghost" className="w-full text-emerald-700 hover:text-emerald-800 hover:bg-emerald-50">
                      Lihat Profil Perusahaan
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
          
           {/* Pagination */}
            <div className="flex justify-center pt-12">
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled>Sebelumnya</Button>
                <Button variant="default" size="sm" className="bg-emerald-600 hover:bg-emerald-700">1</Button>
                <Button variant="outline" size="sm" className="hover:text-emerald-700">2</Button>
                <Button variant="outline" size="sm" className="hover:text-emerald-700">Selanjutnya</Button>
              </div>
            </div>
        </div>
      </section>
      
      <section className="bg-emerald-900 py-16">
        <div className="container px-4 md:px-6 mx-auto text-center">
           <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Apakah Anda Pemilik Perusahaan?</h2>
           <p className="text-emerald-100 mb-8 max-w-2xl mx-auto">Bergabunglah dengan jaringan perusahaan kami dan temukan talenta terbaik dari alumni pesantren yang berintegritas.</p>
           <Link href="/register-employer">
             <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold">
               Daftar Sebagai Mitra
             </Button>
           </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
