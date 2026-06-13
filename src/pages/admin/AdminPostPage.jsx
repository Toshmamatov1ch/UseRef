import React, { useState, useEffect } from "react";

export default function AdminPostPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // API-dan ma'lumotlarni olib kelish
    fetch("https://jsonbek.uz/api/posts?style=comedy")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Ma'lumotlarni yuklashda xatolik yuz berdi");
        }
        return response.json();
      })
      .then((data) => {
        // Agar API-dan to'g'ridan-to'g'ri massiv kelsa `data`ni,
        // agar obyekt ichida kelsa (masalan data.posts) o'shani o'rnatamiz
        setPosts(Array.isArray(data) ? data : data.posts || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Yuklanish jarayoni (Skeleton animation)
  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-slate-200 rounded w-1/4"></div>
        <div className="h-4 bg-slate-200 rounded w-2/3"></div>
        <div className="bg-white rounded-2xl h-64 border border-slate-100 shadow-sm"></div>
      </div>
    );
  }

  // Xatolik yuz bergandagi holat
  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-2xl text-sm">
        Xatolik: {error}. Iltimos, internet aloqasini tekshiring yoki keyinroq
        urinib ko'ring.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Sarlavha qismi */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Postlar boshqaruvi
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Komediyaga oid barcha postlar ro'yxati va ularni boshqarish.
        </p>
      </div>

      {/* Postlar jadvali */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Barcha xabarlar
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Jami: {posts.length} ta post topildi
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          {posts.length === 0 ? (
            <div className="p-12 text-center text-slate-400 text-sm">
              Hozircha hech qanday post mavjud emas.
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/70 border-b border-slate-100">
                  <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider w-16">
                    ID
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Sarlavha (Title)
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Janr / Stil
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider text-right">
                    Harakatlar
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {posts.map((post, index) => (
                  <tr
                    key={post.id || index}
                    className="hover:bg-slate-50/50 transition-colors"
                  >
                    {/* ID */}
                    <td className="px-6 py-4.5 text-sm text-slate-400 font-medium">
                      #{post.id || index + 1}
                    </td>
                    {/* Title */}
                    <td className="px-6 py-4.5 text-sm font-semibold text-slate-800 max-w-md truncate">
                      {post.title || post.name || "Sarlavha mavjud emas"}
                    </td>
                    {/* Style / Category */}
                    <td className="px-6 py-4.5">
                      <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-amber-50 text-amber-600 border border-amber-100">
                        {post.style || "Comedy"}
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
          )}
        </div>
      </div>
    </div>
  );
}
