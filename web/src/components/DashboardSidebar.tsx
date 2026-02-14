import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Users, Briefcase, FileText, Settings, LogOut, GraduationCap } from "lucide-react";

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {}

export function DashboardSidebar({ className }: SidebarProps) {
  // In a real app, we would get the role from the session
  // For now, we'll show all links or section them out
  
  return (
    <div className={cn("pb-12 min-h-screen bg-emerald-950 text-white", className)}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <Link href="/" className="flex items-center gap-2 px-4 mb-6">
            <Image src="/pondoktalent.png" alt="PondokTalent" width={32} height={32} className="h-8 w-auto bg-white rounded-md p-0.5" />
            <h2 className="text-xl font-bold tracking-tight text-white">
              PondokTalent
            </h2>
          </Link>
          
          <div className="space-y-1">
            <h3 className="mb-2 px-4 text-xs font-semibold uppercase text-emerald-400/80 tracking-wider">
              Menu Utama
            </h3>
            <Link href="/dashboard">
              <Button variant="ghost" className="w-full justify-start text-emerald-100 hover:text-white hover:bg-emerald-800">
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            </Link>
             <Link href="/dashboard/seeker">
              <Button variant="ghost" className="w-full justify-start text-emerald-100 hover:text-white hover:bg-emerald-800">
                <FileText className="mr-2 h-4 w-4" />
                Lamaran Saya
              </Button>
            </Link>
             <Link href="/dashboard/employer">
              <Button variant="ghost" className="w-full justify-start text-emerald-100 hover:text-white hover:bg-emerald-800">
                <Briefcase className="mr-2 h-4 w-4" />
                Kelola Lowongan
              </Button>
            </Link>
            <Link href="/dashboard/admin">
               <Button variant="ghost" className="w-full justify-start text-emerald-100 hover:text-white hover:bg-emerald-800">
                <Users className="mr-2 h-4 w-4" />
                Kelola Pengguna (Admin)
              </Button>
            </Link>
          </div>
        </div>
        
        <div className="px-3 py-2">
           <h3 className="mb-2 px-4 text-xs font-semibold uppercase text-emerald-400/80 tracking-wider">
              Pengaturan
            </h3>
          <div className="space-y-1">
            <Link href="/dashboard/settings">
              <Button variant="ghost" className="w-full justify-start text-emerald-100 hover:text-white hover:bg-emerald-800">
                <Settings className="mr-2 h-4 w-4" />
                Profil & Akun
              </Button>
            </Link>
             <Button variant="ghost" className="w-full justify-start text-red-300 hover:text-red-100 hover:bg-red-900/20">
              <LogOut className="mr-2 h-4 w-4" />
              Keluar
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
