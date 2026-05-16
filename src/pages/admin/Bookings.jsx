import { useEffect, useState } from "react";
import { getAllBookings, updateBooking } from "../../services/bookingApi";

export default function Bookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await getAllBookings();
    setBookings(res.data);
  };

  const updateStatus = async (id, status) => {
    await updateBooking(id, { status });
    load();
  };

  return (
    <div>
      <h1 className="text-primary text-2xl mb-4">
        Manage Bookings
      </h1>

      {bookings.map((b) => (
        <div key={b._id} className="bg-card p-4 mb-3 rounded">

          <p>Vehicle: {b.productId?.title}</p>
          <p>Status: {b.status}</p>
          <p>Payment: {b.paymentStatus}</p>

          <div className="flex gap-2 mt-2">

            <button
              className="bg-green-500 px-3 py-1 rounded"
              onClick={() => updateStatus(b._id, "confirmed")}
            >
              Confirm
            </button>

            <button
              className="bg-red-500 px-3 py-1 rounded"
              onClick={() => updateStatus(b._id, "rejected")}
            >
              Reject
            </button>

          </div>

        </div>
      ))}
    </div>
  );
}