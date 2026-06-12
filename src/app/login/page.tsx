"use client";

import { useState } from "react";
import { Mail, Eye, EyeOff, Globe, AppWindow } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const STAR_DATA = Array.from({ length: 50 }, (_, i) => ({
  id: i,
  left: ((i * 17 + 23) % 100) + (i % 10),
  top: ((i * 31 + 41) % 100) + (i % 5),
  animationDelay: (i % 5) * 0.6,
  animationDuration: 2 + (i % 4),
}));

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    setLoading(true);
    setError("");

    const response = await fetch(
      "http://localhost:5000/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      setError(data.message || "Login Failed");
      return;
    }

    localStorage.setItem("token", data.token);

    // alert("Login Successful");

    router.push("/dashboard");
  } catch (error) {
    console.error(error);
    setError("Server Error");
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="min-h-screen bg-[#050810] relative overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0">
        {STAR_DATA.map((star) => (
          <div
            key={star.id}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              animation: `twinkle ${star.animationDuration}s infinite ${star.animationDelay}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl transform transition-all duration-700 scale-100 opacity-100" style={{ transform: "scale(1)", opacity: 1 }}>
          <div className="flex justify-center mb-6">
            <h1 className="text-3xl font-bold font-syne bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              AuthFlow
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-4 pr-12 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-600 bg-white/5 checked:bg-blue-600" />
                <span className="text-gray-300">Remember me</span>
              </label>
              <Link href="#" className="text-blue-400 hover:underline">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-xl text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg relative overflow-hidden disabled:opacity-70"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto"></div>
              ) : (
                "Sign In"
              )}
            </button>

            {error && (
              <div className="text-red-400 text-sm text-center animate-fade-in-slide-up">
                {error}
              </div>
            )}

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-[#050810] text-gray-400">— or continue with —</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                className="flex items-center justify-center gap-2 py-3 border border-white/10 rounded-xl text-gray-300 hover:bg-white/5 transition-all"
              >
                <Globe className="w-5 h-5" />
                Google
              </button>
              <button
                type="button"
                className="flex items-center justify-center gap-2 py-3 border border-white/10 rounded-xl text-gray-300 hover:bg-white/5 transition-all"
              >
                <AppWindow className="w-5 h-5" />
                GitHub
              </button>
            </div>

            <p className="text-center text-gray-400">
              Don&apos;t have an account?{" "}
              <Link href="/register" className="text-blue-400 font-medium hover:underline">
                Register here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}