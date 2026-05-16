import { useState } from "react";
import { createProduct } from "../../services/productApi";

export default function AddProduct() {
  const [form, setForm] = useState({ title: "", price: "" });

  const handleSubmit = async () => {
    await createProduct(form);
    alert("Product Added");
  };

  return (
    <div className="bg-card p-4 rounded w-96">
      <h2 className="text-primary mb-3">Add Product</h2>

      <input
        placeholder="Title"
        className="w-full p-2 mb-2 bg-dark"
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <input
        placeholder="Price"
        className="w-full p-2 mb-2 bg-dark"
        onChange={(e) => setForm({ ...form, price: e.target.value })}
      />

      <button
        onClick={handleSubmit}
        className="bg-primary w-full p-2"
      >
        Add
      </button>
    </div>
  );
}