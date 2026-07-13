import { Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";

const roleLabel: Record<string, string> = {
  student: "Siswa",
  counselor: "Guru BK",
  teacher: "Wali Kelas",
  admin: "Admin",
};
const dummyUsers = [
  {
    role: "student",
    email: "siswa@pathfinder.com",
    password: "siswa123",
    redirect: "/student/dashboard",
  },
  {
    role: "counselor",
    email: "bk@pathfinder.com",
    password: "bk123",
    redirect: "/counselor/dashboard",
  },
  {
    role: "teacher",
    email: "wali@pathfinder.com",
    password: "wali123",
    redirect: "/teacher/dashboard",
  },
  {
    role: "admin",
    email: "admin@pathfinder.com",
    password: "admin123",
    redirect: "/admin/dashboard",
  },
];

export default function LoginForm() {
  const { role = "student" } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const label = roleLabel[role] || "Pengguna";

  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  const user = dummyUsers.find(
    (item) =>
      item.role === role &&
      item.email === form.email &&
      item.password === form.password
  );

  if (!user) {
    alert("Email atau password tidak sesuai dengan role yang dipilih.");
    return;
  }

  navigate(user.redirect);
};

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center px-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <p className="text-sm font-semibold text-blue-600">PathFinder AI</p>

        <h1 className="mt-2 text-2xl font-bold text-slate-900">
          Login {label}
        </h1>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              placeholder="contoh@email.com"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">Password</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              placeholder="Masukkan password"
            />
          </div>
          <Link to="/siswa">
          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Masuk
          </button>
            </Link>
        </form>

        {role === "student" && (
          <p className="mt-6 text-center text-sm text-slate-500">
            Belum punya akun?{" "}
            <Link to="/register" className="font-semibold text-blue-600">
              Daftar sebagai siswa
            </Link>
          </p>
        )}

        <button
          onClick={() => navigate("/login")}
          className="mt-4 w-full text-sm font-semibold text-slate-500 hover:text-slate-800"
        >
          Ganti Role
        </button>
      </div>
    </main>
  );
}