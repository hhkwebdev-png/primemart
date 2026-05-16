import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header";

import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import Home from "./pages/Home";
import HelpServices from "./pages/HelpServices";

// LAYOUTS
import AdminLayout from "./layouts/AdminLayout";
import DashboardLayout from "./layouts/DashboardLayout";

// ADMIN PAGES
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminBookings from "./pages/admin/AdminBookings";
import AdminUsers from "./pages/admin/AdminUsers";

// USER PAGES
import UserDashboard from "./pages/user/UserDashboard";
import AddProduct from "./pages/user/AddProduct";
import MyProducts from "./pages/user/MyProducts";
import MyBookings from "./pages/user/MyBookings";
import Profile from "./pages/user/Profile";
import Activities from "./pages/user/Activities";

// SHOWROOM
import ShowroomDashboard from "./pages/showroom/ShowroomDashboard";

/* ================= PROTECTED ROUTE ================= */
function ProtectedRoute({ children, role }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    return (
      <div className="text-white p-10">
        Access Denied ❌
      </div>
    );
  }

  return children;
}

export default function App() {

  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <BrowserRouter>

      <Header />

      <Routes>

        {/* ================= PUBLIC ================= */}
        <Route path="/" element={<Home />} />
        <Route path="/help" element={<HelpServices />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* ================= ADMIN ================= */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="users" element={<AdminUsers />} />
        </Route>

        {/* ================= SHOWROOM ================= */}
        <Route
          path="/showroom"
          element={
            <ProtectedRoute role="showroom">
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<ShowroomDashboard />} />
        </Route>

        {/* ================= USER ================= */}
        <Route
          path="/user"
          element={
            <ProtectedRoute role="user">
              <DashboardLayout />
            </ProtectedRoute>
          }
        >

          {/* DEFAULT USER PAGE */}
          <Route index element={<UserDashboard />} />

          {/* USER CHILD ROUTES */}
          <Route path="add-product" element={<AddProduct />} />
          <Route path="my-products" element={<MyProducts />} />
          <Route path="profile" element={<Profile />} />
          <Route path="activities" element={<Activities />} />

        </Route>

        {/* ================= BOOKINGS ================= */}
        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute role="user">
              <MyBookings user={user} />
            </ProtectedRoute>
          }
        />

        {/* ================= FALLBACK ================= */}
        <Route path="*" element={<div className="text-white p-10">404 Page Not Found</div>} />

      </Routes>

    </BrowserRouter>
  );
}