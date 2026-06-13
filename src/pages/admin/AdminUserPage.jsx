import React, { useState, useEffect } from "react";

export default function AdminUserPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Foydalanuvchilarni yuklashda xatolik!");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <div className="p-8 text-slate-500 animate-pulse">
        Foydalanuvchilar yuklanmoqda...
      </div>
    );
  if (error)
    return (
      <div className="p-4 bg-red-50 text-red-600 rounded-2xl">{error}</div>
    );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Foydalanuvchilar boshqaruvi
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Tizimdagi faol foydalanuvchilar ro'yxati.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase">
              <th className="px-6 py-4">Ism (Name)</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Kompaniya</th>
              <th className="px-6 py-4 text-right">Harakatlar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50/50">
                <td className="px-6 py-4">
                  <div className="font-semibold text-slate-800">
                    {user.name}
                  </div>
                  <div className="text-xs text-slate-400">@{user.username}</div>
                </td>
                <td className="px-6 py-4 text-slate-600">{user.email}</td>
                <td className="px-6 py-4 text-slate-500">
                  {user.company?.name}
                </td>
                <td className="px-6 py-4 text-right space-x-3 font-medium">
                  <button className="text-indigo-600 hover:text-indigo-900">
                    Tahrirlash
                  </button>
                  <button className="text-red-500 hover:text-red-700">
                    O'chirish
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
