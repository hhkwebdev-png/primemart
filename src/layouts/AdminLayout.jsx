import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";

export default function AdminLayout() {

  const location = useLocation();
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex min-h-screen bg-[#0B0F1A] text-white">

      {/* SIDEBAR */}
      <aside className="w-64 bg-[#111827] p-5 border-r border-gray-800">

        <h1 className="text-[#00D1FF] text-2xl font-bold mb-8">
          PrimeMart Admin
        </h1>

        <nav className="flex flex-col gap-3">

          <Link
            to="/admin"
            className={`p-2 rounded ${
              isActive("/admin") ? "bg-[#00D1FF] text-black" : ""
            }`}
          >
            📊 Dashboard
          </Link>

          <Link
            to="/admin/products"
            className={`p-2 rounded ${
              isActive("/admin/products") ? "bg-[#00D1FF] text-black" : ""
            }`}
          >
            🚗 Products
          </Link>

          <Link
            to="/admin/bookings"
            className={`p-2 rounded ${
              isActive("/admin/bookings") ? "bg-[#00D1FF] text-black" : ""
            }`}
          >
            📦 Bookings
          </Link>

          <Link
            to="/admin/users"
            className={`p-2 rounded ${
              isActive("/admin/users") ? "bg-[#00D1FF] text-black" : ""
            }`}
          >
            👤 Users
          </Link>

        </nav>

      </aside>

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col">

        {/* TOPBAR */}
        <header className="h-14 bg-[#111827] flex items-center justify-between px-6 border-b border-gray-800">

          <p className="text-gray-400">
            Admin Control Panel
          </p>

          <button
            onClick={logout}
            className="bg-red-500 px-3 py-1 rounded"
          >
            Logout
          </button>

        </header>

        {/* PAGE CONTENT */}
        <main className="p-6">

          <Outlet />

        </main>

      </div>

    </div>
  );
}