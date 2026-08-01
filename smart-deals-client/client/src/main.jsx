import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router-dom";
import { RouterProvider } from "react-router-dom";
import "./index.css";
import "@fontsource/inter";
import App from "./App.jsx";
import Home from "./components/Home/Home.jsx";
import AllProducts from "./components/AllProducts/AllProducts.jsx";
import AuthProvider from "./contexts/AuthProvider.jsx";
import Register from "./components/Register/Register.jsx";
import MyProducts from "./components/MyProducts/MyProducts.jsx";
import ProductDetails from "./components/ProductDetails/ProductDetails.jsx";
import MyBids from "./components/MyBids/MyBids.jsx";
import CreateProduct from "./components/CreateProduct/CreateProduct.jsx";
import Login from "./components/Login/Login.jsx";
import AuthLayout from "./components/RootLayout/AuthLayout.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "allProducts",
                loader: () =>
          fetch(`http://localhost:3000/products/`),
        Component: AllProducts,
      },
      // {
      //   path: "register",
      //   Component: Register,
      // },{
      //   path:"/login",
      //   Component:Login
      // },
      {
        path: "/myProducts",
        Component: MyProducts,
      },
      {
        path: "/myBids",
        Component: MyBids,
      },
      {
        path: "/createProduct",
        Component: CreateProduct,
      },
      {
        path: "productDetails/:id",
        loader: ({ params }) =>
          fetch(`http://localhost:3000/products/${params.id}`),
        Component: ProductDetails,
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
);
