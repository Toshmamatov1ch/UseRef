import React from "react";
import { Newspaper, Layers, Eye, Users } from "lucide-react";

export default function Dashboard() {
  // Rasmda keltirilgan postlar ma'lumotlari obyekti
  const posts = [
    {
      id: 1,
      title: "Veb-ishlab chiqishning kelajagi",
      category: "Texnologiya",
      date: "2025-yil 20-noyabr",
      status: "Nashr qilingan",
    },
    {
      id: 2,
      title: "Hosildorlikni o'zlashtirish",
      category: "Hosildorlik",
      date: "2025-yil 18-noyabr",
      status: "Nashr qilingan",
    },
    {
      id: 3,
      title: "Muhim dizayn tamoyillari",
      category: "Dizayn",
      date: "2025-yil 15-noyabr",
      status: "Qoralama",
    },
    {
      id: 4,
      title: "Kengaytiriladigan ilovalarni yaratish",
      category: "Texnologiya",
      date: "2025-yil 12-noyabr",
      status: "Nashr qilingan",
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Sarlavha qismi */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Boshqaruv paneli
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Xush kelibsib! Mana bloggingiz haqida umumiy ma'lumot.
        </p>
      </div>

      {/* Statistika kartalari (Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Jami postlar */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Newspaper className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
              +12%
            </span>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-bold text-slate-900">24</span>
            <p className="text-xs font-medium text-slate-400 mt-1">
              Jami postlar
            </p>
          </div>
        </div>

        {/* Kategoriyalar */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
              <Layers className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
              +2
            </span>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-bold text-slate-900">6</span>
            <p className="text-xs font-medium text-slate-400 mt-1">
              Kategoriyalar
            </p>
          </div>
        </div>

        {/* Jami ko'rishlar */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <Eye className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
              +23%
            </span>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-bold text-slate-900">12.5 ming</span>
            <p className="text-xs font-medium text-slate-400 mt-1">
              Jami ko'rishlar
            </p>
          </div>
        </div>

        {/* Faol foydalanuvchilar */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
              <Users className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
              +8%
            </span>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-bold text-slate-900">1.2K</span>
            <p className="text-xs font-medium text-slate-400 mt-1">
              Faol foydalanuvchilar
            </p>
          </div>
        </div>
      </div>

      {/* So'nggi postlar jadvali */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50">
          <h2 className="text-xl font-bold text-slate-900">So'nggi postlar</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            So'nggi kontentingizni boshqaring va kuzatib boring
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Sarlavha
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Kategoriya
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Sana
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Holat
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider text-right">
                  Harakatlar
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {posts.map((post) => (
                <tr
                  key={post.id}
                  className="hover:bg-slate-50/50 transition-colors"
                >
                  {/* Title */}
                  <td className="px-6 py-4.5 text-sm font-semibold text-slate-800">
                    {post.title}
                  </td>
                  {/* Category */}
                  <td className="px-6 py-4.5">
                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                        post.category === "Texnologiya"
                          ? "bg-blue-50 text-blue-600"
                          : post.category === "Hosildorlik"
                            ? "bg-purple-50 text-purple-600"
                            : "bg-indigo-50 text-indigo-600"
                      }`}
                    >
                      {post.category}
                    </span>
                  </td>
                  {/* Date */}
                  <td className="px-6 py-4.5 text-sm text-slate-400">
                    {post.date}
                  </td>
                  {/* Status */}
                  <td className="px-6 py-4.5">
                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                        post.status === "Nashr qilingan"
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {post.status}
                    </span>
                  </td>
                  {/* Actions */}
                  <td className="px-6 py-4.5 text-sm font-medium text-right space-x-3">
                    <button className="text-indigo-600 hover:text-indigo-900 transition-colors">
                      Tahrirlash
                    </button>
                    <button className="text-red-500 hover:text-red-700 transition-colors">
                      O'chirish
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
