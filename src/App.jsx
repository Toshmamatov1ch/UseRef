import React from "react";
import PostsPage from "./pages/PostsPage";
import ProductPage from "./pages/ProductPage";
import UserPage from "./pages/UserPage";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div>
      <header>
        <nav className="bg-white shadow-md mb-40">
          <Navbar />
        </nav>
      </header>
      <main>
        <section className="mb-50">
          <h1 className="text-6xl mb-10 flex items-center justify-center font-extrabold text-red-700">
            Post Page uchun qilingan
          </h1>
          <PostsPage />
        </section>
        <hr />
        <section className="mb-50 py-30">
          <h1 className="text-6xl mb-10 flex items-center justify-center font-extrabold text-red-700">
            Products uchun qilingan
          </h1>
          <ProductPage />
        </section>
        <hr />
        <section className="py-30">
          <h1 className="text-6xl mb-10 flex items-center justify-center font-extrabold text-red-700">
            User uchun qilingan
          </h1>
          <UserPage />
        </section>
      </main>
    </div>
  );
}

export default App;
