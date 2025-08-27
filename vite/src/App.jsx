import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/home/home";
import Blog from "./components/blog/blog";
import Layout from "./layout/layout";
import Product from "./components/product/product";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "blog",
          element: <Blog />,
        },
        {
          path: "home/:id",
          element: <Product />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;
