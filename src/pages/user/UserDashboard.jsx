import { Link } from "react-router-dom";

export default function UserDashboard() {

  const user = JSON.parse(localStorage.getItem("user"));

  const avatar =
    user?.avatar || user?.image || null;

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white p-6">

      {/* HEADER */}
      <div className="mb-10">

        <h1 className="text-4xl text-[#00D1FF] font-bold">
          User Dashboard
        </h1>

        <p className="text-gray-400 mt-2">
          Manage your vehicles, bookings and profile
        </p>

      </div>

      {/* PROFILE CARD */}
      <div className="bg-[#111827] rounded-2xl p-6 mb-10 flex items-center gap-6">

        {/* AVATAR (NO PLACEHOLDER) */}
        {avatar && (
          <img
            src={avatar}
            alt="profile"
            className="w-24 h-24 rounded-full object-cover border-2 border-[#00D1FF]"
          />
        )}

        <div>

          <h2 className="text-2xl font-semibold">
            Welcome Back 👋 {user?.name || ""}
          </h2>

          <p className="text-gray-400">
            Manage all your marketplace activities
          </p>

        </div>

      </div>

      {/* DASHBOARD CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        <Link
          to="/user/add-product"
          className="bg-[#111827] hover:bg-[#1a2336] transition p-6 rounded-2xl"
        >
          <h2 className="text-xl text-[#00D1FF] mb-2">
            ➕ Upload Product
          </h2>
          <p className="text-gray-400">
            Add your own vehicle to marketplace
          </p>
        </Link>

        <Link
          to="/user/my-products"
          className="bg-[#111827] hover:bg-[#1a2336] transition p-6 rounded-2xl"
        >
          <h2 className="text-xl text-[#00D1FF] mb-2">
            🚗 My Products
          </h2>
          <p className="text-gray-400">
            Manage your uploaded products
          </p>
        </Link>

        <Link
          to="/my-bookings"
          className="bg-[#111827] hover:bg-[#1a2336] transition p-6 rounded-2xl"
        >
          <h2 className="text-xl text-[#00D1FF] mb-2">
            📅 My Bookings
          </h2>
          <p className="text-gray-400">
            Track your vehicle bookings
          </p>
        </Link>

        <Link
          to="/user/profile"
          className="bg-[#111827] hover:bg-[#1a2336] transition p-6 rounded-2xl"
        >
          <h2 className="text-xl text-[#00D1FF] mb-2">
            👤 Profile
          </h2>
          <p className="text-gray-400">
            Update account details
          </p>
        </Link>

        <Link
          to="/user/activities"
          className="bg-[#111827] hover:bg-[#1a2336] transition p-6 rounded-2xl"
        >
          <h2 className="text-xl text-[#00D1FF] mb-2">
            📊 Activities
          </h2>
          <p className="text-gray-400">
            View all recent actions
          </p>
        </Link>

        <Link
          to="/"
          className="bg-[#111827] hover:bg-[#1a2336] transition p-6 rounded-2xl"
        >
          <h2 className="text-xl text-[#00D1FF] mb-2">
            🏠 Marketplace
          </h2>
          <p className="text-gray-400">
            Browse all available vehicles
          </p>
        </Link>

      </div>

    </div>
  );
}