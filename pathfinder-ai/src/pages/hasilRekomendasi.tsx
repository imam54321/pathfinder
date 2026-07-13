import { Link, useNavigate } from "react-router-dom";

type ScoreResult = {
  major: string;
  score: number;
};

type RecommendationResultData = {
  recommended_major: string;
  scores: ScoreResult[];
};

const majorFullName: Record<string, string> = {
  RPL: "Rekayasa Perangkat Lunak",
  TKJ: "Teknik Komputer dan Jaringan",
  DKV: "Desain Komunikasi Visual",
};

const majorDescription: Record<string, string> = {
  RPL: "Cocok untuk siswa yang memiliki minat teknologi, kemampuan logika, dan ketertarikan pada pemrograman.",
  TKJ: "Cocok untuk siswa yang tertarik pada teknologi, jaringan komputer, perangkat keras, dan praktik teknis.",
  DKV: "Cocok untuk siswa yang memiliki minat desain visual, kreativitas, komunikasi, dan seni.",
};

export default function RecommendationResult() {
  const navigate = useNavigate();

  const savedResult = localStorage.getItem("recommendationResult");
  const result: RecommendationResultData | null = savedResult
    ? JSON.parse(savedResult)
    : null;

  if (!result || !result.scores || result.scores.length === 0) {
    return (
      <main className="min-h-screen bg-slate-100 flex items-center justify-center px-6">
        <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow">
          <h1 className="text-2xl font-bold text-slate-900">
            Data belum tersedia
          </h1>
          <p className="mt-2 text-slate-600">
            Silakan isi form rekomendasi terlebih dahulu.
          </p>
          <Link
            to="/siswa/rekomendasi"
            className="mt-6 inline-block rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white"
          >
            Isi Form
          </Link>
        </div>
      </main>
    );
  }

  const results = [...result.scores].sort((a, b) => b.score - a.score);
 const topResult =
  results.find(item => item.major === result.recommended_major) ??
  results[0];

  return (
    <main className="min-h-screen bg-slate-100">
      <nav className="bg-slate-950 px-6 py-4 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <h1 className="text-xl font-bold">PathFinder AI</h1>
          <button
            onClick={() => navigate("/siswa")}
            className="text-sm text-slate-300 hover:text-white"
          >
            Dashboard
          </button>
        </div>
      </nav>

      <section className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-8">
          <p className="text-sm font-semibold text-blue-600">
            Hasil Rekomendasi AI
          </p>
          <h2 className="mt-1 text-3xl font-bold text-slate-900">
            Rekomendasi Jurusan Awal
          </h2>
          <p className="mt-2 text-slate-600">
            Hasil ini diproses oleh model machine learning dari AI service
            Python.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-1">
            <p className="text-sm text-slate-500">Rekomendasi Utama</p>
            <h3 className="mt-2 text-5xl font-bold text-blue-600">
              {topResult.major}
            </h3>

            <p className="mt-2 font-semibold text-slate-800">
              {majorFullName[topResult.major]}
            </p>

            <div className="mt-6 rounded-2xl bg-blue-50 p-5">
              <p className="text-sm text-slate-500">Compatibility Score</p>
              <p className="mt-1 text-4xl font-bold text-blue-700">
                {topResult.score}%
              </p>
            </div>

            <div className="mt-5 rounded-2xl bg-emerald-50 p-5">
              <p className="font-semibold text-emerald-700">
                Status: Masuk Masa Trial
              </p>
              <p className="mt-2 text-sm text-emerald-700">
                Siswa direkomendasikan menjalani masa trial jurusan selama 1–2
                bulan.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-2">
            <h3 className="text-xl font-bold text-slate-900">
              Peringkat Kecocokan Jurusan
            </h3>

            <div className="mt-5 space-y-4">
              {results.map((item, index) => (
                <div
                  key={item.major}
                  className="rounded-2xl border border-slate-200 p-5"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-bold text-slate-900">
                        {index + 1}. {item.major} -{" "}
                        {majorFullName[item.major]}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">
                        {majorDescription[item.major]}
                      </p>
                    </div>

                    <p className="text-2xl font-bold text-slate-900">
                      {item.score}%
                    </p>
                  </div>

                  <div className="mt-4 h-3 rounded-full bg-slate-100">
                    <div
                      className="h-3 rounded-full bg-blue-600"
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900">Analisis Sistem</h3>
          <p className="mt-3 text-slate-600">
            Berdasarkan hasil prediksi model machine learning, siswa memiliki
            kecocokan tertinggi pada jurusan{" "}
            <strong>{topResult.major}</strong>. Hasil ini belum bersifat final,
            karena siswa tetap akan menjalani masa trial dan monitoring akademik
            terlebih dahulu.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/siswa/rekomendasi"
              className="rounded-xl border border-slate-300 px-5 py-3 text-center font-semibold text-slate-700"
            >
              Ubah Data
            </Link>

            <Link
              to="/siswa"
              className="rounded-xl bg-blue-600 px-5 py-3 text-center font-semibold text-white hover:bg-blue-700"
            >
              Kembali ke Dashboard
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}