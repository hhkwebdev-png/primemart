import { useState } from "react";
import { updatePayment } from "../../services/paymentApi";

export default function Payments({ booking }) {
  const [transactionId, setTransactionId] = useState("");

  const handlePayment = async () => {
    await updatePayment(booking._id, {
      paymentStatus: "paid",
      transactionId,
    });

    alert("Payment Confirmed 💸");
  };

  return (
    <div className="bg-card p-4 rounded-xl">
      <h2 className="text-primary">Payment Control</h2>

      <input
        className="w-full p-2 mt-2 bg-dark"
        placeholder="Transaction ID"
        onChange={(e) => setTransactionId(e.target.value)}
      />

      <button
        onClick={handlePayment}
        className="bg-success w-full mt-3 p-2 rounded"
      >
        Mark as Paid
      </button>
    </div>
  );
}