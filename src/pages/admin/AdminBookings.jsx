import { useEffect, useState } from "react";
import API from "../../services/api";

export default function AdminBookings() {

  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    const res = await API.get("/bookings");
    setBookings(res.data);
  };

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/bookings/${id}`, { status });
      loadBookings(); // refresh after update
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>

      <h1 className="text-[#00D1FF] text-2xl mb-6">
        Manage Bookings
      </h1>

      <div className="grid gap-3">

        {bookings.map((b) => (
          <div
            key={b._id}
            className="bg-[#111827] p-4 rounded"
          >

            {/* BOOKING INFO */}
            <p className="text-lg">
              🚗 {b.productId?.title}
            </p>

            <p className="text-gray-400">
              👤 User: {b.userId?.name || "Unknown"}
            </p>

            <p className="text-gray-400">
              💰 Token: PKR {b.tokenAmount}
            </p>

            <p className="text-gray-400">
              💳 Payment: {b.paymentStatus}
            </p>

            <p className="text-gray-400">
              📦 Status: {b.status}
            </p>

            {/* ACTION BUTTONS */}
            <div className="flex gap-2 mt-3">

              <button
                onClick={() => updateStatus(b._id, "confirmed")}
                className="bg-green-500 px-3 py-1 rounded"
              >
                Confirm
              </button>

              <button
                onClick={() => updateStatus(b._id, "rejected")}
                className="bg-red-500 px-3 py-1 rounded"
              >
                Reject
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}