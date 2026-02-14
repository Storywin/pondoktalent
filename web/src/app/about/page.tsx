"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { GraduationCap, Users, Target, ShieldCheck, HeartHandshake, BookOpen } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-24 bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-5"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-slate-900/90"></div>
        <div className="container relative z-10 px-4 md:px-6 mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              Menghubungkan <span className="text-amber-400">Nilai</span> & <span className="text-emerald-400">Profesionalisme</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              PondokTalent hadir sebagai jembatan strategis antara alumni pesantren yang berintegritas dengan dunia profesional, menciptakan ekosistem karir yang berkah dan produktif.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-white">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block p-3 rounded-lg bg-emerald-100 text-emerald-700 mb-2">
                <Target className="h-8 w-8" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">Visi Kami</h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                Menjadi platform pengembangan karir terdepan yang memberdayakan alumni pesantren untuk berkontribusi maksimal dalam pembangunan ekonomi bangsa melalui profesionalisme yang berlandaskan nilai-nilai keislaman.
              </p>
              
              <div className="space-y-4 pt-4">
                <h3 className="text-xl font-bold text-slate-900">Misi Utama</h3>
                <ul className="space-y-3">
                  {[
                    "Memfasilitasi akses alumni pesantren ke peluang karir berkualitas.",
                    "Menyediakan talenta berintegritas tinggi bagi dunia usaha dan industri.",
                    "Mengembangkan kompetensi profesional santri melalui pelatihan dan edukasi.",
                    "Membangun jejaring profesional alumni pesantren yang solid dan saling mendukung."
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-slate-600">
                      <ShieldCheck className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl bg-slate-200">
              {/* Placeholder for an image representing collaboration or santri professionalism */}
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center">
                 <div className="text-center text-white p-8">
                    <HeartHandshake className="h-24 w-24 mx-auto mb-4 opacity-80" />
                    <p className="text-2xl font-bold">Kolaborasi & Integritas</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Kenapa PondokTalent?</h2>
            <p className="text-slate-600">Kami memahami bahwa keahlian teknis (Hard Skill) dan karakter (Soft Skill & Adab) adalah dua sisi mata uang yang tak terpisahkan.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Integritas Terjamin</h3>
              <p className="text-slate-600">
                Kandidat kami dididik dalam lingkungan pesantren yang mengutamakan kejujuran, amanah, dan tanggung jawab.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Pembelajar Cepat</h3>
              <p className="text-slate-600">
                Terbiasa dengan hafalan dan disiplin tinggi membuat alumni pesantren memiliki kemampuan belajar yang adaptif.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Komunitas Kuat</h3>
              <p className="text-slate-600">
                Didukung oleh jaringan alumni pesantren seluruh Indonesia yang solid dan saling mendukung kesuksesan bersama.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section (Optional Mockup) */}
      <section className="py-20 bg-white">
        <div className="container px-4 md:px-6 mx-auto">
           <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Tim Di Balik Layar</h2>
           <div className="grid md:grid-cols-4 gap-8">
             {[1, 2, 3, 4].map((i) => (
               <div key={i} className="text-center group">
                 <div className="w-32 h-32 bg-slate-200 rounded-full mx-auto mb-4 overflow-hidden relative">
                    <div className="absolute inset-0 bg-slate-300 flex items-center justify-center text-slate-400">
                      <Users className="h-12 w-12" />
                    </div>
                 </div>
                 <h3 className="text-lg font-bold text-slate-900">Nama Anggota {i}</h3>
                 <p className="text-emerald-600 text-sm">Posisi / Role</p>
               </div>
             ))}
           </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
