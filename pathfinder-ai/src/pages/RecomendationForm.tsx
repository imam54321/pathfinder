import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RecommendationForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    mathScore: "",
    informaticsScore: "",
    artScore: "",
    techInterest: "",
    designInterest: "",
    logicSkill: "",
    communicationSkill: "",
    preferredMajor: "",
    reason: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:5000/predict-major", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          math_score: Number(form.mathScore),
          informatics_score: Number(form.informaticsScore),
          art_score: Number(form.artScore),
          tech_interest: Number(form.techInterest),
          design_interest: Number(form.designInterest),
          logic_skill: Number(form.logicSkill),
          communication_skill: Number(form.communicationSkill),
        }),
      });

      if (!response.ok) {
        throw new Error("Gagal memproses data");
      }

      const data = await response.json();

      localStorage.setItem("recommendationForm", JSON.stringify(form));
      localStorage.setItem("recommendationResult", JSON.stringify(data));

      navigate("/siswa/hasil-rekomendasi");
    } catch (error) {
      console.error(error);
      alert("Gagal menghubungi AI Service. Pastikan Flask berjalan di port 5000.");
    }
  };

  return (
    <main className="min-h-screen bg-slate-100">
      <nav className="bg-slate-950 px-6 py-4 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <h1 className="text-xl font-bold">PathFinder AI</h1>
          <button onClick={() => navigate("/siswa")} className="text-sm text-slate-300">
            Kembali
          </button>
        </div>
      </nav>

      <section className="mx-auto max-w-4xl px-6 py-8">
        <h2 className="text-3xl font-bold text-slate-900">Form Prediksi Jurusan</h2>

        <form onSubmit={handleSubmit} className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
          <div className="grid gap-5 md:grid-cols-3">
            <input name="mathScore" type="number" min="0" max="100" required placeholder="Nilai Matematika" value={form.mathScore} onChange={handleChange} className="rounded-xl border px-4 py-3" />
            <input name="informaticsScore" type="number" min="0" max="100" required placeholder="Nilai Informatika" value={form.informaticsScore} onChange={handleChange} className="rounded-xl border px-4 py-3" />
            <input name="artScore" type="number" min="0" max="100" required placeholder="Nilai Seni" value={form.artScore} onChange={handleChange} className="rounded-xl border px-4 py-3" />
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <select name="techInterest" required value={form.techInterest} onChange={handleChange} className="rounded-xl border px-4 py-3">
              <option value="">Minat Teknologi</option>
              <option value="100">Sangat Tertarik</option>
              <option value="80">Tertarik</option>
              <option value="60">Cukup</option>
              <option value="40">Kurang</option>
            </select>

            <select name="designInterest" required value={form.designInterest} onChange={handleChange} className="rounded-xl border px-4 py-3">
              <option value="">Minat Desain</option>
              <option value="100">Sangat Tertarik</option>
              <option value="80">Tertarik</option>
              <option value="60">Cukup</option>
              <option value="40">Kurang</option>
            </select>

            <select name="logicSkill" required value={form.logicSkill} onChange={handleChange} className="rounded-xl border px-4 py-3">
              <option value="">Kemampuan Logika</option>
              <option value="100">Sangat Baik</option>
              <option value="80">Baik</option>
              <option value="60">Cukup</option>
              <option value="40">Kurang</option>
            </select>

            <select name="communicationSkill" required value={form.communicationSkill} onChange={handleChange} className="rounded-xl border px-4 py-3">
              <option value="">Kemampuan Komunikasi</option>
              <option value="100">Sangat Baik</option>
              <option value="80">Baik</option>
              <option value="60">Cukup</option>
              <option value="40">Kurang</option>
            </select>
          </div>

          <select name="preferredMajor" required value={form.preferredMajor} onChange={handleChange} className="mt-5 w-full rounded-xl border px-4 py-3">
            <option value="">Jurusan yang Diminati</option>
            <option value="RPL">RPL</option>
            <option value="TKJ">TKJ</option>
            <option value="DKV">DKV</option>
          </select>

          <textarea name="reason" required rows={4} placeholder="Alasan memilih jurusan" value={form.reason} onChange={handleChange} className="mt-5 w-full rounded-xl border px-4 py-3" />

          <button type="submit" className="mt-6 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white">
            Proses Rekomendasi
          </button>
        </form>
      </section>
    </main>
  );
}