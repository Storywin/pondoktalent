"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { JobCard } from "@/components/JobCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Search, MapPin, Filter, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";

// Mock Data (Expanded)
const jobs = [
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
  },
  {
    id: "5",
    title: "Musyrif Asrama Putra",
    company: "Boarding School Insan Cendekia",
    location: "Bogor, Jawa Barat",
    type: "Full Time",
    salary: "Rp 3.000.000 - Rp 4.500.000",
    postedAt: "5 hari yang lalu",
    tags: ["Alumni Pesantren", "Single", "Menginap"]
  },
  {
    id: "6",
    title: "Content Creator Islami",
    company: "Hijrah Media Group",
    location: "Yogyakarta",
    type: "Freelance",
    salary: "Rp 2.500.000 - Rp 4.000.000",
    postedAt: "1 hari yang lalu",
    tags: ["Creative", "Video Editing", "Copywriting"]
  }
];

export default function JobsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 font-sans">
      <Navbar />
      
      {/* Page Header */}
      <div className="bg-slate-900 text-white pt-24 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900 to-slate-900"></div>
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-5"></div>
        <div className="container relative z-10 px-4 md:px-6 mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Temukan Karir Impian</h1>
          <p className="text-emerald-100 text-lg max-w-2xl">
            Jelajahi ribuan lowongan pekerjaan yang dikurasi khusus untuk alumni pesantren dan profesional muslim.
          </p>
        </div>
      </div>

      <div className="container px-4 md:px-6 mx-auto py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-1/4 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                  <Filter className="h-5 w-5 text-emerald-600" /> Filter
                </h3>
                <Button variant="ghost" size="sm" className="text-slate-500 hover:text-emerald-600 h-8">
                  Reset
                </Button>
              </div>

              <Accordion type="multiple" defaultValue={["kategori", "lokasi", "tipe"]} className="w-full">
                <AccordionItem value="kategori">
                  <AccordionTrigger className="text-slate-700 hover:text-emerald-700">Kategori Pekerjaan</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-3 pt-2">
                      {["Pendidikan & Pengajaran", "Teknologi & IT", "Keuangan Syariah", "Media & Kreatif", "Administrasi"].map((item) => (
                        <div key={item} className="flex items-center space-x-2">
                          <Checkbox id={item} />
                          <label htmlFor={item} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-slate-600">
                            {item}
                          </label>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="lokasi">
                  <AccordionTrigger className="text-slate-700 hover:text-emerald-700">Lokasi</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-3 pt-2">
                      {["Jakarta", "Jawa Barat", "Jawa Timur", "Yogyakarta", "Luar Jawa", "Remote"].map((item) => (
                        <div key={item} className="flex items-center space-x-2">
                          <Checkbox id={item} />
                          <label htmlFor={item} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-slate-600">
                            {item}
                          </label>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="tipe">
                  <AccordionTrigger className="text-slate-700 hover:text-emerald-700">Tipe Pekerjaan</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-3 pt-2">
                      {["Full Time", "Part Time", "Freelance", "Contract", "Internship"].map((item) => (
                        <div key={item} className="flex items-center space-x-2">
                          <Checkbox id={item} />
                          <label htmlFor={item} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-slate-600">
                            {item}
                          </label>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
                
                 <AccordionItem value="gaji">
                  <AccordionTrigger className="text-slate-700 hover:text-emerald-700">Kisaran Gaji</AccordionTrigger>
                  <AccordionContent>
                    <div className="pt-4 px-2">
                      <Slider defaultValue={[30]} max={100} step={1} className="mb-4" />
                      <div className="flex justify-between text-xs text-slate-500">
                        <span>Min</span>
                        <span>Max</span>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              
              <Button className="w-full mt-6 bg-emerald-700 hover:bg-emerald-800 text-white">
                Terapkan Filter
              </Button>
            </div>
          </aside>

          {/* Job Listings */}
          <div className="flex-1 space-y-6">
            {/* Search Bar */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                <Input placeholder="Cari posisi atau perusahaan..." className="pl-10 border-slate-200 focus-visible:ring-emerald-500" />
              </div>
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                <Input placeholder="Kota atau Provinsi..." className="pl-10 border-slate-200 focus-visible:ring-emerald-500" />
              </div>
              <Button className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-8">
                Cari
              </Button>
            </div>

            <div className="flex justify-between items-center pb-2">
              <p className="text-slate-500 text-sm">Menampilkan <span className="font-bold text-slate-900">{jobs.length}</span> lowongan pekerjaan</p>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <span>Urutkan:</span>
                <select className="bg-transparent font-semibold text-emerald-700 focus:outline-none cursor-pointer">
                  <option>Terbaru</option>
                  <option>Gaji Tertinggi</option>
                  <option>Relevansi</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4">
              {jobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
            
            {/* Pagination */}
            <div className="flex justify-center pt-8">
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled>Sebelumnya</Button>
                <Button variant="default" size="sm" className="bg-emerald-600 hover:bg-emerald-700">1</Button>
                <Button variant="outline" size="sm" className="hover:text-emerald-700">2</Button>
                <Button variant="outline" size="sm" className="hover:text-emerald-700">3</Button>
                <span className="text-slate-400">...</span>
                <Button variant="outline" size="sm" className="hover:text-emerald-700">8</Button>
                <Button variant="outline" size="sm" className="hover:text-emerald-700">Selanjutnya</Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
