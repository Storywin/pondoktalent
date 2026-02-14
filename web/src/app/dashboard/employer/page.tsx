export default function EmployerPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold tracking-tight text-emerald-900 mb-4">Portal Perusahaan</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border bg-white p-6 shadow-sm">
          <h3 className="font-semibold text-lg mb-2">Pasang Lowongan Baru</h3>
          <p className="text-sm text-slate-500 mb-4">Buat lowongan pekerjaan baru untuk menarik talenta santri terbaik.</p>
          <button className="bg-emerald-600 text-white px-4 py-2 rounded text-sm hover:bg-emerald-700">Buat Lowongan</button>
        </div>
        <div className="rounded-lg border bg-white p-6 shadow-sm">
          <h3 className="font-semibold text-lg mb-2">Kelola Kandidat</h3>
          <p className="text-sm text-slate-500 mb-4">Lihat dan proses lamaran yang masuk.</p>
          <button className="bg-emerald-600 text-white px-4 py-2 rounded text-sm hover:bg-emerald-700">Lihat Kandidat</button>
        </div>
      </div>
    </div>
  );
}
