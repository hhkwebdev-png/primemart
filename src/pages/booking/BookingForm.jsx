import { useState } from "react";
import { createBooking } from "../../services/bookingApi";

export default function BookingForm({ product, user }) {
  const [tokenAmount, setTokenAmount] = useState("");

  const handleBook = async () => {
    await createBooking({
      userId: user._id,
      productId: product._id,
      showroomId: product.showroomId,
      totalPrice: product.price,
      tokenAmount,
      status: "pending",
      paymentStatus: "partial",
    });

    alert("Booking Requested 🚗");
  };

  return (
    <div className="bg-card p-6 rounded-xl max-w-md">
      <h2 className="text-primary text-xl mb-4">
        Book Vehicle
      </h2>

      <p>Price: PKR {product.price}</p>

      <input
        className="w-full p-2 mt-3 bg-dark"
        placeholder="Token Amount"
        onChange={(e) => setTokenAmount(e.target.value)}
      />

      <button
        onClick={handleBook}
        className="bg-primary w-full mt-4 p-2 rounded"
      >
        Confirm Booking
      </button>
    </div>
  );
}