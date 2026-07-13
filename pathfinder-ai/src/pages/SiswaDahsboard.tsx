import { Link } from "react-router-dom";

export default function StudentDashboard() {
  return (
    <main className="min-h-screen bg-slate-100">
      <nav className="bg-slate-950 px-6 py-4 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <h1 className="text-xl font-bold">PathFinder AI</h1>
          <Link to="/login" className="text-sm text-slate-300 hover:text-white">
            Keluar
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-8">
          <p className="text-sm font-semibold text-blue-600">Dashboard Siswa</p>
          <h2 className="mt-1 text-3xl font-bold text-slate-900">
            Halo, Selamat Datang di PathFinder AI!
          </h2>
          <p className="mt-2 text-slate-600">
            Pantau rekomendasi jurusan, status trial, dan proses adaptasi belajarmu.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Rekomendasi Utama</p>
            <h3 className="mt-2 text-3xl font-bold text-blue-600">Belum Ada</h3>
            <p className="mt-2 text-sm text-slate-500">
              Isi form terlebih dahulu untuk melihat rekomendasi jurusan.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Status Trial</p>
            <h3 className="mt-2 text-3xl font-bold text-amber-500">Pending</h3>
            <p className="mt-2 text-sm text-slate-500">
              Status trial akan muncul setelah hasil rekomendasi keluar.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Compatibility Score</p>
            <h3 className="mt-2 text-3xl font-bold text-slate-900">0%</h3>
            <p className="mt-2 text-sm text-slate-500">
              Skor kecocokan akan dihitung oleh model AI.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Form Prediksi Jurusan
              </h3>
              <p className="mt-2 text-slate-600">
                Isi data nilai, minat, dan kemampuan dasar untuk mendapatkan rekomendasi jurusan awal.
              </p>
            </div>

            <Link
              to="/siswa/rekomendasi"
              className="rounded-xl bg-blue-600 px-5 py-3 text-center font-semibold text-white hover:bg-blue-700"
            >
              Isi Form Sekarang
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900">Alur Sistem</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <p>1. Isi form minat dan kemampuan.</p>
              <p>2. AI memprediksi jurusan yang sesuai.</p>
              <p>3. Siswa masuk masa trial jurusan.</p>
              <p>4. Guru BK dan wali kelas melakukan monitoring.</p>
              <p>5. Hasil akhir digunakan sebagai bahan evaluasi.</p>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900">
              Status Adaptasi
            </h3>
            <div className="mt-4 rounded-xl bg-slate-100 p-4 text-sm text-slate-600">
              Belum ada data monitoring. Data akan muncul setelah siswa menjalani masa trial.
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}