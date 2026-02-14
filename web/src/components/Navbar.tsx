import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Briefcase, GraduationCap } from "lucide-react";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6 mx-auto">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-emerald-800">
          <Image src="/pondoktalent.png" alt="PondokTalent" width={40} height={40} className="h-10 w-auto" />
          <span>PondokTalent</span>
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link href="/jobs" className="hover:text-emerald-700 transition-colors">
            Cari Lowongan
          </Link>
          <Link href="/companies" className="hover:text-emerald-700 transition-colors">
            Perusahaan
          </Link>
          <Link href="/about" className="hover:text-emerald-700 transition-colors">
            Tentang Kami
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost" className="text-emerald-800 hover:text-emerald-900 hover:bg-emerald-50">
              Masuk
            </Button>
          </Link>
          <Link href="/register">
            <Button className="bg-emerald-700 hover:bg-emerald-800 text-white shadow-md">
              Daftar Sekarang
            </Button>
          </Link>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6 text-slate-700" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-6 mt-8">
                <Link href="/jobs" className="text-lg font-medium hover:text-emerald-700">
                  Cari Lowongan
                </Link>
                <Link href="/companies" className="text-lg font-medium hover:text-emerald-700">
                  Perusahaan
                </Link>
                <Link href="/about" className="text-lg font-medium hover:text-emerald-700">
                  Tentang Kami
                </Link>
                <div className="flex flex-col gap-3 mt-4">
                  <Link href="/login">
                    <Button variant="outline" className="w-full border-emerald-200 text-emerald-800">
                      Masuk
                    </Button>
                  </Link>
                  <Link href="/register">
                    <Button className="w-full bg-emerald-700 hover:bg-emerald-800 text-white">
                      Daftar Sekarang
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
