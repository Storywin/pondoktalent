import Link from "next/link";
import Image from "next/image";
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-200 border-t border-slate-800 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-600 via-amber-400 to-emerald-600"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-900/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-900/10 rounded-full blur-3xl"></div>

      <div className="container px-4 md:px-6 py-12 md:py-16 mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-2xl text-white mb-2">
              <Image src="/pondoktalent.png" alt="PondokTalent" width={48} height={48} className="h-12 w-auto bg-white rounded-lg p-1" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                PondokTalent
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Platform karir premium pertama yang menghubungkan potensi terbaik alumni pesantren dengan peluang profesional di seluruh Indonesia.
            </p>
            <div className="flex gap-3 pt-2">
              <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full bg-slate-900 text-slate-400 hover:text-white hover:bg-emerald-600 transition-all">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full bg-slate-900 text-slate-400 hover:text-white hover:bg-pink-600 transition-all">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full bg-slate-900 text-slate-400 hover:text-white hover:bg-blue-400 transition-all">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full bg-slate-900 text-slate-400 hover:text-white hover:bg-blue-700 transition-all">
                <Linkedin className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-amber-500 inline-block"></span>
              Akses Cepat
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/jobs" className="hover:text-amber-400 transition-colors flex items-center gap-2 group">
                  <ArrowRight className="h-3 w-3 text-slate-600 group-hover:text-amber-400 transition-colors" />
                  Cari Lowongan
                </Link>
              </li>
              <li>
                <Link href="/companies" className="hover:text-amber-400 transition-colors flex items-center gap-2 group">
                  <ArrowRight className="h-3 w-3 text-slate-600 group-hover:text-amber-400 transition-colors" />
                  Daftar Perusahaan
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-amber-400 transition-colors flex items-center gap-2 group">
                   <ArrowRight className="h-3 w-3 text-slate-600 group-hover:text-amber-400 transition-colors" />
                  Daftar Alumni
                </Link>
              </li>
              <li>
                <Link href="/register-employer" className="hover:text-amber-400 transition-colors flex items-center gap-2 group">
                   <ArrowRight className="h-3 w-3 text-slate-600 group-hover:text-amber-400 transition-colors" />
                  Mitra Perusahaan
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-emerald-500 inline-block"></span>
              Bantuan
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/about" className="hover:text-emerald-400 transition-colors">Tentang Kami</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-emerald-400 transition-colors">Hubungi Kami</Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-emerald-400 transition-colors">FAQ</Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-emerald-400 transition-colors">Kebijakan Privasi</Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-emerald-400 transition-colors">Syarat & Ketentuan</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-amber-500 inline-block"></span>
              Kontak
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-slate-400">
                  Jl. Pesantren No. 99, Jakarta Selatan, DKI Jakarta 12000
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-emerald-500 shrink-0" />
                <span className="text-slate-400">+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-emerald-500 shrink-0" />
                <span className="text-slate-400">support@pondoktalent.id</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-slate-950 border-t border-slate-900 py-6">
        <div className="container px-4 md:px-6 mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2026 PondokTalent. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span>Made with</span>
            <span className="text-red-500">❤</span>
            <span>for Santri Indonesia</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
