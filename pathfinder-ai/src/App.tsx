import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPages";
import LoginPage from "./auth/LoginPages";
import RegisterPage from "./auth/RegisterPage";
import StudentDashboard from "./pages/SiswaDahsboard";
import LoginForm from "./pages/LoginForm";
import RecommendationForm from "./pages/RecomendationForm";
import RecommendationResult from "./pages/hasilRekomendasi";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/login/form" element={<LoginForm />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/siswa" element={<StudentDashboard />} />
      <Route path="/siswa/rekomendasi" element={<RecommendationForm />} />
      <Route path="/siswa/hasil-rekomendasi" element={<RecommendationResult />} />
      
    </Routes>
  );
}