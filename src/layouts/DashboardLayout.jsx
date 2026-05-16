import { Link, Outlet, useLocation } from "react-router-dom";

export default function DashboardLayout() {
  const location = useLocation();

  const links = [
    { name: "User Dashboard", path: "/user" },
    { name: "Add Product", path: "/user/add-product" },
    { name: "My Products", path: "/user/my-products" },
    { name: "Profile", path: "/user/profile" },
    { name: "Activities", path: "/user/activities" },
    { name: "My Bookings", path: "/my-bookings" },
  ];

  return (
    <div className="flex min-h-screen bg-[#0B0F1A] text-white">

      {/* SIDEBAR */}
      <aside className="w-64 bg-[#111827] border-r border-gray-800 p-4">

        {/* LOGO */}
        <h1 className="text-xl text-[#00D1FF] font-bold mb-6">
          PrimeMart
        </h1>

        {/* LINKS */}
        <div className="space-y-2">

          {links.map((link, i) => {
            const isActive = location.pathname === link.path;

            return (
              <Link
                key={i}
                to={link.path}
                className={`block px-4 py-3 rounded-lg transition
                  ${
                    isActive
                      ? "bg-[#00D1FF] text-black font-semibold"
                      : "text-gray-300 hover:bg-gray-800"
                  }
                `}
              >
                {link.name}
              </Link>
            );
          })}

        </div>

      </aside>

      {/* CONTENT AREA */}
      <main className="flex-1 p-6 overflow-y-auto">
        <Outlet />
      </main>

    </div>
  );
}