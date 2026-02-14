import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <DashboardSidebar className="hidden w-64 border-r md:block shrink-0" />
      <div className="flex-1 flex flex-col h-full overflow-auto">
         {/* Mobile Header would go here */}
        <header className="flex h-16 items-center border-b px-6 bg-white shadow-sm md:hidden shrink-0">
            <span className="font-bold text-emerald-900">PondokTalent Dashboard</span>
        </header>
        <main className="flex-1 p-6 md:p-10">
          {children}
        </main>
      </div>
    </div>
  );
}
