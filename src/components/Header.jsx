import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Header() {

  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      navigate(`/?search=${search}`);
    }
  };

  return (
    <header className="bg-[#111827] px-6 py-3 flex items-center justify-between text-white border-b border-gray-800">

      {/* LOGO */}
      <Link to="/" className="text-[#00D1FF] font-bold text-xl">
        PrimeMart 🚗
      </Link>

      {/* NAV LINKS */}
      <div className="flex items-center gap-11">

        <Link to="/" className="hover:text-[#00D1FF]">
          Home
        </Link>

        <Link to="/help" className="hover:text-[#00D1FF]">
          Help & Services
        </Link>

        {/* SEARCH BAR */}
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleSearch}
          className="bg-[#0B0F1A] border border-gray-700 px-3 py-1 rounded w-64"
        />

        {/* AUTH SECTION */}
        {!user ? (
          <>
            {/* LOGIN */}
            <Link
              to="/login"
              className="bg-[#00D1FF] text-black px-3 py-1 rounded"
            >
              Login
            </Link>

            {/* NEW: SIGNUP */}
            <Link
              to="/signup"
              className="border border-[#00D1FF] text-[#00D1FF] px-3 py-1 rounded"
            >
              Sign Up
            </Link>
          </>
        ) : (
          <div className="flex items-center gap-3">

            <span className="text-[#00D1FF]">
              {user.name}
            </span>

            {user.role === "admin" && (
              <Link to="/admin" className="hover:text-[#00D1FF]">
                Admin
              </Link>
            )}

            {user.role === "user" && (
              <Link to="/user" className="hover:text-[#00D1FF]">
                Dashboard
              </Link>
            )}

            <button
              onClick={logout}
              className="bg-red-500 px-3 py-1 rounded"
            >
              Logout
            </button>

          </div>
        )}

      </div>

    </header>
  );
}