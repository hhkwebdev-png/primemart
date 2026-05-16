import { useEffect, useState } from "react";
import API from "../../services/api";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  /* ================= LOAD USER ================= */
  const loadUser = async () => {
    try {
      setLoading(true);

      const res = await API.get("/users/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUser(res.data);
    } catch (err) {
      console.log("Profile error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  const avatar =
    user?.avatar || user?.image || null;

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white p-6">

      <h1 className="text-3xl text-[#00D1FF] mb-6">
        My Profile
      </h1>

      {/* LOADING */}
      {loading ? (
        <p className="text-gray-400">Loading profile...</p>
      ) : user ? (

        <div className="bg-[#111827] p-6 rounded-xl max-w-xl">

          {/* PROFILE HEADER */}
          <div className="flex items-center gap-4">

            {/* AVATAR (NO PLACEHOLDER IMAGE) */}
            {avatar && (
              <img
                src={avatar}
                alt="Profile"
                className="w-16 h-16 rounded-full object-cover border border-[#00D1FF]"
              />
            )}

            <div>
              <h2 className="text-2xl font-bold">
                {user.name || "No Name"}
              </h2>

              <p className="text-gray-400">
                {user.email || "No Email"}
              </p>
            </div>

          </div>

          {/* INFO */}
          <div className="mt-6 space-y-3 text-gray-300">

            <p>
              📱 Phone: {user.phone || "Not added"}
            </p>

            <p>
              📍 Address: {user.address || "Not added"}
            </p>

            <p>
              🆔 User ID: {user._id}
            </p>

            <p>
              📅 Joined: {user.createdAt
                ? new Date(user.createdAt).toDateString()
                : "Unknown"}
            </p>

            <p>
              👤 Role: {user.role || "user"}
            </p>

          </div>

        </div>

      ) : (
        <p className="text-red-400">
          Failed to load profile
        </p>
      )}

    </div>
  );
}