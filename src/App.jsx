import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home";

// pages
import PostsPage from "./pages/PostsPage";
import ProductPage from "./pages/ProductPage";
import UserPage from "./pages/UserPage";
import MainLayout from "./layouts/MainLayout";
import AdminLayout from "./layouts/AdminLayout";
import AdminPostPage from "./pages/admin/AdminPostPage";
import AdminProductPage from "./pages/admin/AdminProductPage";
import AdminUserPage from "./pages/admin/AdminUserPage";
import Detail from "./pages/Detail";

function App() {
  const routers = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "about", // Ichki yo'llarda boshidagi "/" ni olib tashlash tavsiya etiladi
          element: <PostsPage />,
        },
        {
          path: "contanct",
          element: <ProductPage />,
        },
        {
          path: "users",
          element: <UserPage />,
        },
        {
          path: "detail/:id",
          element: <Detail />,
        },
      ],
    },
    {
      path: "/admin",
      element: <AdminLayout />,
      children: [
        {
          index: true, // /admin ochilganda AdminPostPage chiqadi
          element: <AdminPostPage />,
        },
        {
          path: "products", // TO'G'RILANDI: "admin/product" -> "products" qilindi
          element: <AdminProductPage />,
        },
        {
          path: "users", // TO'G'RILANDI: "admin/user" -> "users" qilindi
          element: <AdminUserPage />,
        },
      ],
    },
  ]);

  return <RouterProvider router={routers} />;
}

export default App;
