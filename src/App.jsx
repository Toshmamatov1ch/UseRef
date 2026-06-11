import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home";

// pages

import PostsPage from "./pages/PostsPage";
import ProductPage from "./pages/ProductPage";
import UserPage from "./pages/UserPage";
import MainLayout from "./layouts/MainLayout";

function App() {
  const routers = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/about",
          element: <PostsPage />,
        },
        {
          path: "/contanct",
          element: <ProductPage />,
        },
        {
          path: "/users",
          element: <UserPage />,
        },
      ],
    },
  ]);
  return <RouterProvider router={routers} />;
}

export default App;
