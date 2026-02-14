export default function SeekerPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold tracking-tight text-emerald-900 mb-4">Portal Pencari Kerja</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border bg-white p-6 shadow-sm">
          <h3 className="font-semibold text-lg mb-2">Lengkapi Profil</h3>
          <p className="text-sm text-slate-500 mb-4">Tambahkan riwayat pendidikan pesantren, keahlian, dan pengalaman.</p>
          <div className="w-full bg-slate-200 h-2 rounded-full mb-4 overflow-hidden">
             <div className="bg-amber-400 h-full w-[40%]"></div>
          </div>
          <button className="text-emerald-600 text-sm hover:underline">Edit Profil</button>
        </div>
        <div className="rounded-lg border bg-white p-6 shadow-sm">
           <h3 className="font-semibold text-lg mb-2">Lamaran Terkirim</h3>
           <p className="text-sm text-slate-500 mb-4">Pantau status lamaran yang telah Anda kirim.</p>
           <div className="text-3xl font-bold text-slate-900 mb-2">3</div>
           <button className="text-emerald-600 text-sm hover:underline">Lihat Detail</button>
        </div>
      </div>
    </div>
  );
}
