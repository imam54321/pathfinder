import { Link } from "react-router-dom";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center px-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <p className="text-sm font-semibold text-blue-600">PathFinder AI</p>

        <p className="mt-2 text-slate-500">
          Prototype ini menggunakan login dummy untuk simulasi alur sistem.
        </p>

        <div className="mt-6 space-y-5">
          <Link to="/siswa">
            <button className="w-full mb-2 rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700">
              Masuk sebagai Siswa
            </button>
          </Link>

          <Link to="/login/form?role=counselor">
            <button className="w-full mb-2 rounded-xl bg-slate-900 py-3 font-semibold text-white">
              Masuk sebagai Guru BK
            </button>
          </Link>

          <Link to="/login/form?role=teacher">
            <button className="w-full mb-2 rounded-xl bg-slate-900 py-3 font-semibold text-white">
              Masuk sebagai Wali Kelas
            </button>
          </Link>

          <Link to="/login/form?role=admin">
            <button className="w-full mb-2 rounded-xl bg-slate-900 py-3 font-semibold text-white">
              Masuk sebagai Admin
            </button>
          </Link>
        </div>
        <p className="mt-6 text-center text-sm text-slate-500">
          Belum punya akun?{" "}
          <Link to="/register" className="font-semibold text-blue-600">
            Daftar sebagai siswa
          </Link>
        </p>
      </div>
    </main>
  );
}
