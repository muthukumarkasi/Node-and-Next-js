"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LayoutDashboard, User, Settings, LogOut, Activity, Clock, Shield } from "lucide-react";

interface User {
  name: string;
  email: string;
  created_at?: string;
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const router = useRouter();

  const fetchProfile = async () => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    const response = await fetch(
      "http://localhost:5000/api/auth/profile",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      localStorage.removeItem("token");
      router.push("/login");
      return;
    }

    setUser(data);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  fetchProfile();
}, []);


  const handleLogout = () => {
  const confirmLogout = window.confirm(
    "Are you sure you want to logout?"
  );

  if (!confirmLogout) return;

  localStorage.removeItem("token");

  router.push("/login");
};

  const [statsAnimated, setStatsAnimated] = useState(false);
  useEffect(() => {
    if (!loading) {
      setTimeout(() => setStatsAnimated(true), 100);
    }
  }, [loading]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0f1e] flex">
        <div className="w-64 bg-[#0d1117] p-6 space-y-6">
          <div className="h-8 bg-gray-800 rounded animate-pulse"></div>
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-10 bg-gray-800 rounded animate-pulse"></div>
          ))}
        </div>
        <div className="flex-1 p-8 space-y-6">
          <div className="h-12 bg-gray-800 rounded animate-pulse w-64"></div>
          <div className="grid grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-800 rounded animate-pulse"></div>
            ))}
          </div>
          <div className="h-96 bg-gray-800 rounded animate-pulse"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0f1e] flex">
      <button
        onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-gray-800 rounded-lg"
      >
        <LayoutDashboard className="w-6 h-6 text-white" />
      </button>

      <aside className={`fixed lg:relative z-40 transition-transform duration-300 ${mobileSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="w-64 h-screen bg-[#0d1117] p-6 flex flex-col">
          <div className="text-2xl font-bold font-syne bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-10">
            AuthFlow
          </div>
          
          <nav className="flex-1 space-y-2">
            <a href="/dashboard" className="flex items-center gap-3 px-4 py-3 text-white bg-blue-600/20 border-l-4 border-blue-600 rounded-r-xl">
              <LayoutDashboard className="w-5 h-5" />
              Dashboard
            </a>
            <a href="/profile" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-all">
              <User className="w-5 h-5" />
              Profile
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-all">
              <Settings className="w-5 h-5" />
              Settings
            </a>
          </nav>

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8 lg:p-12">
        <header className="flex items-center justify-between mb-12 animate-fade-in-slide-up">
          <h1 className="text-3xl font-bold font-syne text-white">
            Welcome back, {user?.name.split(" ")[0]} 👋
          </h1>
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white font-bold text-lg">
            {user?.name.split(" ").map(n => n[0]).join("")}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: Activity, value: 12, label: "Sessions", color: "blue" },
           {
  icon: Clock,
  value: user?.created_at
    ? new Date(user.created_at).toLocaleDateString()
    : "-",
  label: "Joined"
},
            { icon: Shield, value: "Active", label: "Account Status", color: "green" }
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-[#0d1117] rounded-2xl p-6 border border-white/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl animate-fade-in-slide-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className={`w-12 h-12 bg-${stat.color}-600/20 rounded-xl flex items-center justify-center mb-4`}>
                <stat.icon className={`w-6 h-6 text-${stat.color}-400`} />
              </div>
              <p className="text-3xl font-bold text-white mb-1">
                {statsAnimated ? stat.value : 0}
              </p>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#0d1117] rounded-2xl border border-white/5 overflow-hidden animate-fade-in-slide-up" style={{ animationDelay: "0.3s" }}>
          <div className="p-6 border-b border-white/5">
            <h2 className="text-xl font-semibold font-syne text-white">Recent Activity</h2>
          </div>
          
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left py-4 px-6 text-gray-400 font-medium text-sm">Timestamp</th>
                <th className="text-left py-4 px-6 text-gray-400 font-medium text-sm">Device</th>
                <th className="text-left py-4 px-6 text-gray-400 font-medium text-sm">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { time: "2 hours ago", device: "Chrome on Windows", status: "Success" },
                { time: "Yesterday", device: "Safari on iPhone", status: "Success" },
                { time: "3 days ago", device: "Firefox on MacOS", status: "Success" }
              ].map((row, i) => (
                <tr key={i} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-all">
                  <td className="py-4 px-6 text-white">{row.time}</td>
                  <td className="py-4 px-6 text-gray-300">{row.device}</td>
                  <td className="py-4 px-6">
                    <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}