import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-5xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            PathFinder AI
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Smart Student Compatibility & Learning Adaptation Platform
          </h1>

          <p className="mt-6 text-lg text-slate-300 max-w-3xl mx-auto">
            Platform berbasis AI untuk membantu siswa SMK menemukan jurusan yang
            sesuai melalui prediksi kecocokan, masa trial, dan monitoring
            perkembangan akademik.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/login"
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Mulai Prototype
            </Link>

            <a
              href="#fitur"
              className="rounded-xl border border-slate-600 px-6 py-3 font-semibold text-slate-200 hover:bg-slate-900"
            >
              Lihat Fitur
            </a>
          </div>
        </div>
      </section>

      <section id="fitur" className="px-6 pb-20">
        <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-3">
          {[
            "Prediksi Jurusan",
            "Monitoring Trial",
            "Evaluasi Ulang",
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
            >
              <h3 className="text-xl font-bold">{item}</h3>
              <p className="mt-3 text-slate-400">
                Fitur utama untuk membantu siswa dan guru BK melihat kecocokan
                jurusan secara lebih terstruktur.
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}