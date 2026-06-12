"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#0a0f1e] overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "4s" }}></div>
        <div className="absolute top-1/3 left-1/2 w-64 h-64 bg-blue-400/10 rounded-full blur-2xl animate-float" style={{ animationDelay: "1s" }}></div>
      </div>

      <nav className="relative z-10 flex items-center justify-between px-8 py-6">
        <div className="text-2xl font-bold font-syne bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
          AuthFlow
        </div>
      </nav>

      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-88px)] px-4">
        <div className="text-center max-w-4xl">
          <h1 className="font-syne text-6xl md:text-7xl font-bold mb-6 animate-fade-in-slide-up">
            <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">Secure.</span>{" "}
            <span className="text-white">Simple. Seamless.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-12 animate-fade-in-slide-up" style={{ animationDelay: "0.2s" }}>
            Authentication built for modern apps
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-slide-up" style={{ animationDelay: "0.4s" }}>
            <Link
              href="/register"
              className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl text-lg transition-all duration-300 hover:scale-105 hover:animate-pulse-glow"
            >
              Get Started
            </Link>
            <Link
              href="/login"
              className="px-8 py-4 border-2 border-blue-600 text-blue-400 font-semibold rounded-xl text-lg transition-all duration-300 hover:scale-105 hover:bg-blue-600/10"
            >
              Sign In
            </Link>
          </div>
        </div>
      </main>

      <footer className="relative z-10 py-6 text-center text-gray-500">
        <p>&copy; 2024 AuthFlow. All rights reserved.</p>
      </footer>
    </div>
  );
}