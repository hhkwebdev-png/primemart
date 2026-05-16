import { useEffect, useState } from "react";
import API from "../../services/api";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));

  /* ================= LOAD ================= */
  const load = async () => {
    try {
      setLoading(true);

      if (!user?._id) return;

      const res = await API.get(`/bookings/user/${user._id}`);
      setBookings(res.data);

    } catch (err) {
      console.log("Booking error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white p-6">

      <h1 className="text-[#00D1FF] text-2xl mb-6">
        My Bookings
      </h1>

      {/* LOADING */}
      {loading ? (
        <p className="text-gray-400">Loading bookings...</p>
      ) : bookings.length === 0 ? (
        <p className="text-gray-500">No bookings found</p>
      ) : (
        <div className="space-y-4">

          {bookings.map((b) => {
            const img =
              b.productId?.images?.[0] || b.productId?.image || null;

            return (
              <div
                key={b._id}
                className="bg-[#111827] p-4 rounded-xl flex items-center gap-4"
              >

                {/* IMAGE (ONLY IF EXISTS - NO PLACEHOLDER) */}
                {img && (
                  <img
                    src={img}
                    alt={b.productId?.title}
                    className="w-16 h-16 object-cover rounded"
                  />
                )}

                {/* INFO */}
                <div className="flex-1">

                  <p className="font-semibold">
                    🚗 {b.productId?.title || "Unknown Product"}
                  </p>

                  <p className="text-sm text-gray-400">
                    📦 Status: {b.status}
                  </p>

                  <p className="text-sm text-gray-400">
                    💳 Payment: {b.paymentStatus}
                  </p>

                  <p className="text-sm text-gray-400">
                    💰 Token: {b.tokenAmount}
                  </p>

                </div>

              </div>
            );
          })}

        </div>
      )}
    </div>
  );
}