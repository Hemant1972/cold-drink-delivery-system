import { BrowserRouter, Routes, Route } from "react-router-dom";

import BuyerLayout from "../layouts/BuyerLayout";
import AdminLayout from "../layouts/AdminLayout";

/* ==========================================================
    Buyer Pages
========================================================== */

import Home from "../pages/buyer/Home";
import Products from "../pages/buyer/Products";
import ProductDetails from "../pages/buyer/ProductDetails";
import Categories from "../pages/buyer/Categories";
import Brands from "../pages/buyer/Brands";
import Cart from "../pages/buyer/Cart";
import Checkout from "../pages/buyer/Checkout";
import Orders from "../pages/buyer/Orders";
import OrderDetails from "../pages/buyer/OrderDetails";
import Profile from "../pages/buyer/Profile";
import About from "../pages/buyer/About";
import Contact from "../pages/buyer/Contact";
import Login from "../pages/buyer/Login";
import Register from "../pages/buyer/Register";
import ForgotPassword from "../pages/buyer/ForgotPassword";
import VerifyOTP from "../pages/buyer/VerifyOTP";
import ResetPassword from "../pages/buyer/ResetPassword";

/* ==========================================================
    Admin Pages
========================================================== */

import Dashboard from "../pages/admin/Dashboard";
import AdminProducts from "../pages/admin/Products";
import Inventory from "../pages/admin/Inventory";
import AdminOrders from "../pages/admin/Orders";
import Customers from "../pages/admin/Customers";
import Reports from "../pages/admin/Reports";
import Settings from "../pages/admin/Settings";

/* ==========================================================
    Error Page
========================================================== */

import NotFound from "../pages/NotFound";

const AppRoutes = () => {
  return (
    <BrowserRouter>

      <Routes>

        {/* ================================================
            Buyer Routes
        ================================================ */}

        <Route element={<BuyerLayout />}>

          <Route path="/" element={<Home />} />

          <Route path="/products" element={<Products />} />

          <Route
            path="/products/:productId"
            element={<ProductDetails />}
          />

          <Route
            path="/categories"
            element={<Categories />}
          />

          <Route
            path="/brands"
            element={<Brands />}
          />

          <Route path="/cart" element={<Cart />} />

          <Route
            path="/checkout"
            element={<Checkout />}
          />

          <Route
            path="/orders"
            element={<Orders />}
          />

          <Route
            path="/orders/:orderId"
            element={<OrderDetails />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

          <Route path="/about" element={<About />} />

          <Route
            path="/contact"
            element={<Contact />}
          />

          <Route path="/login" element={<Login />} />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />

          <Route
            path="/verify-otp"
            element={<VerifyOTP />}
          />

          <Route
            path="/reset-password"
            element={<ResetPassword />}
          />

        </Route>

        {/* ================================================
            Admin Routes
        ================================================ */}

        <Route path="/admin" element={<AdminLayout />}>

          <Route index element={<Dashboard />} />

          <Route
            path="products"
            element={<AdminProducts />}
          />

          <Route
            path="inventory"
            element={<Inventory />}
          />

          <Route
            path="orders"
            element={<AdminOrders />}
          />

          <Route
            path="customers"
            element={<Customers />}
          />

          <Route
            path="reports"
            element={<Reports />}
          />

          <Route
            path="settings"
            element={<Settings />}
          />

        </Route>

        {/* ================================================
            404
        ================================================ */}

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

    </BrowserRouter>
  );
};

export default AppRoutes;