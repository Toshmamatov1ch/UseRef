import React, { useState, useEffect } from "react";

export default function AdminProductPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonbek.uz/api/products?style=comedy")
      .then((res) => {
        if (!res.ok) throw new Error("Mahsulotlarni yuklashda xatolik!");
        return res.json();
      })
      .then((data) => {
        setProducts(Array.isArray(data) ? data : data.products || []);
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
        Mahsulotlar yuklanmoqda...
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
          Mahsulotlar boshqaruvi
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Komediya uslubidagi mahsulotlar ro'yxati.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase">
              <th className="px-6 py-4 w-16">ID</th>
              <th className="px-6 py-4">Mahsulot nomi (Title)</th>
              <th className="px-6 py-4">Narxi / Stil</th>
              <th className="px-6 py-4 text-right">Harakatlar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {products.map((product, index) => (
              <tr key={product.id || index} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 text-slate-400">
                  #{product.id || index + 1}
                </td>
                <td className="px-6 py-4 font-semibold text-slate-800">
                  {product.title || product.name}
                </td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-600">
                    {product.price ? `${product.price} UZS` : "Comedy Style"}
                  </span>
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
