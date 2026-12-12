import { createBrowserRouter, Navigate } from "react-router-dom";

import AuthLayout from "./layouts/AuthLayout";
import MainLayout from "./layouts/MainLayout";
import ProtectedRouter from "./ProtectedRouter";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import SendCode from "./pages/SendCode";
import ResetPassword from "./pages/ResetPassword";
import ProductDetails from "./pages/ProductDetails";
import Products from "./components/Products";
import Categories from "./components/Categories";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

import ProfileLayout from "./pages/profile/ProfileLayout";
import ProfileInfo from "./pages/profile/ProfileInfo";
import ProfileOrders from "./pages/profile/ProfileOrders";

const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      {
        path: "/",
        element: <Navigate to="/login" replace />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/send-code",
        element: <SendCode />,
      },
      {
        path: "/reset-password",
        element: <ResetPassword />,
      },
    ],
  },

  {
    element: <MainLayout />,
    children: [
      {
        path: "/home",
        element: <Home />,
      },
      {
        path: "/products",
        element: <Products />,
      },
      {
        path: "/products/:id",
        element: <ProductDetails />,
      },
      {
        path: "/categories",
        element: <Categories />,
      },
      {
        path: "/cart",
        element: (
          <ProtectedRouter>
            <Cart />
          </ProtectedRouter>
        ),
      },
      {
        path: "/checkout",
        element: (
          <ProtectedRouter>
            <Checkout />
          </ProtectedRouter>
        ),
      },
      {
        path: "/profile",
        element: (
          <ProtectedRouter>
            <ProfileLayout />
          </ProtectedRouter>
        ),
        children: [
          {
            index: true,
            element: <ProfileInfo />,
          },
          {
            path: "orders",
            element: <ProfileOrders />,
          },
        ],
      },
    ],
  },
]);

export default router;