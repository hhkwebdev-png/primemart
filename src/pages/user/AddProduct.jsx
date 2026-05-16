import { useState } from "react";
import API from "../../services/api";

export default function AddProduct() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const [product, setProduct] = useState({
    title: "",
    price: "",
    category: "",
    description: "",
  });

  /* ================= IMAGE HANDLER ================= */
  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file);

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async () => {
    try {
      if (!product.title || !product.price || !product.category || !image) {
        alert("Please fill all fields + image");
        return;
      }

      setLoading(true);

      const token = localStorage.getItem("token");

      const formData = new FormData();

      formData.append("title", product.title);
      formData.append("price", product.price);
      formData.append("category", product.category);
      formData.append("description", product.description);
      formData.append("image", image);

      await API.post("/products", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Product uploaded successfully ✅");

      /* RESET FORM */
      setProduct({
        title: "",
        price: "",
        category: "",
        description: "",
      });

      setImage(null);
      setPreview(null);

    } catch (err) {
      console.log("Upload error:", err);
      alert("Upload failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white p-6">

      <h1 className="text-3xl text-[#00D1FF] mb-6">
        Upload Product
      </h1>

      <div className="bg-[#111827] p-6 rounded-xl max-w-xl">

        {/* TITLE */}
        <input
          value={product.title}
          placeholder="Title"
          className="w-full p-3 bg-black mb-3 rounded"
          onChange={(e) =>
            setProduct({ ...product, title: e.target.value })
          }
        />

        {/* PRICE */}
        <input
          value={product.price}
          placeholder="Price"
          className="w-full p-3 bg-black mb-3 rounded"
          onChange={(e) =>
            setProduct({ ...product, price: e.target.value })
          }
        />

        {/* CATEGORY */}
        <select
          value={product.category}
          className="w-full p-3 bg-black mb-3 rounded"
          onChange={(e) =>
            setProduct({ ...product, category: e.target.value })
          }
        >
          <option value="">Select Category</option>
          <option value="Cars">Cars</option>
          <option value="Bikes">Bikes</option>
          <option value="Trucks">Trucks</option>
          <option value="Luxury">Luxury</option>
          <option value="Spare Parts">Spare Parts</option>
        </select>

        {/* DESCRIPTION */}
        <textarea
          value={product.description}
          placeholder="Description"
          className="w-full p-3 bg-black mb-3 rounded"
          onChange={(e) =>
            setProduct({
              ...product,
              description: e.target.value,
            })
          }
        />

        {/* IMAGE INPUT */}
        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
          className="mb-4"
        />

        {/* IMAGE PREVIEW (NO PLACEHOLDER) */}
        {preview && (
          <img
            src={preview}
            className="w-full h-40 object-cover rounded mb-4"
            alt="preview"
          />
        )}

        {/* BUTTON */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-[#00D1FF] text-black p-3 rounded disabled:opacity-50"
        >
          {loading ? "Uploading..." : "Upload Product"}
        </button>

      </div>
    </div>
  );
}