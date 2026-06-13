import React from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { Newspaper, ShoppingBag, Users, LogOut } from "lucide-react";

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-100 flex flex-col justify-between fixed h-full z-10">
        <div>
          {/* Logo */}
          <div className="p-6 border-b border-slate-50">
            <Link
              to="/admin"
              className="text-indigo-600 font-bold text-xl block"
            >
              Blogify
            </Link>
            <p className="text-xs text-slate-400 mt-1">Administrator paneli</p>
          </div>

          {/* Navigatsiya Menyu */}
          <nav className="p-4 space-y-1.5">
            {/* 1. Postlar */}
            <NavLink
              to="/admin"
              end
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-500 hover:bg-slate-50"
                }`
              }
            >
              <Newspaper className="w-5 h-5" />
              <span>Postlar boshqaruvi</span>
            </NavLink>

            {/* 2. Mahsulotlar */}
            <NavLink
              to="/admin/products"
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-500 hover:bg-slate-50"
                }`
              }
            >
              <ShoppingBag className="w-5 h-5" />
              <span>Mahsulotlar</span>
            </NavLink>

            {/* 3. Foydalanuvchilar */}
            <NavLink
              to="/admin/users"
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-500 hover:bg-slate-50"
                }`
              }
            >
              <Users className="w-5 h-5" />
              <span>Foydalanuvchilar</span>
            </NavLink>
          </nav>
        </div>

        {/* Chiqish */}
        <div className="p-4 border-t border-slate-100">
          <button className="flex items-center gap-3 w-full px-4 py-3 text-slate-500 hover:bg-red-50 hover:text-red-600 rounded-xl text-sm font-medium transition-all duration-200">
            <LogOut className="w-5 h-5" />
            <Link to={"/"}>
              <span>Chiqish</span>
            </Link>
          </button>
        </div>
      </aside>

      {/* Asosiy Kontent */}
      <main className="flex-1 pl-64 min-h-screen">
        <div className="p-8 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
