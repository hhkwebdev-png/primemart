import { useEffect, useState } from "react";
import API from "../../services/api";

export default function MyProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);

  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");

  /* ================= LOAD ================= */
  const loadProducts = async () => {
    try {
      setLoading(true);

      const res = await API.get("/products");

      const myProducts = res.data.filter(
        (p) => p.createdBy === userId
      );

      setProducts(myProducts);
    } catch (err) {
      console.log("Load error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  /* ================= DELETE ================= */
  const deleteProduct = async (id) => {
    try {
      if (!window.confirm("Delete this product?")) return;

      await API.delete(`/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.log("Delete error:", err);
    }
  };

  /* ================= UPDATE ================= */
  const updateProduct = async () => {
    try {
      await API.put(
        `/products/${editingProduct._id}`,
        editingProduct,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setEditingProduct(null);
      loadProducts();
    } catch (err) {
      console.log("Update error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-[#00D1FF]">
          My Products
        </h1>

        <button
          onClick={loadProducts}
          className="bg-[#111827] px-4 py-2 rounded hover:bg-[#1f2937]"
        >
          Refresh
        </button>
      </div>

      {/* LOADING */}
      {loading ? (
        <p className="text-gray-400">Loading products...</p>
      ) : products.length === 0 ? (
        <p className="text-gray-500">
          No products uploaded yet
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {products.map((p) => {
            const img = p.images?.[0] || p.image || null;

            return (
              <div
                key={p._id}
                className="bg-[#111827] rounded-xl overflow-hidden hover:scale-105 transition"
              >

                {/* IMAGE (ONLY IF EXISTS) */}
                {img && (
                  <img
                    src={img}
                    alt={p.title}
                    className="w-full h-44 object-cover"
                  />
                )}

                {/* CONTENT */}
                <div className="p-4">

                  <h2 className="text-lg font-semibold">
                    {p.title}
                  </h2>

                  <p className="text-gray-400 text-sm">
                    {p.category}
                  </p>

                  <p className="text-[#00D1FF] font-bold mt-2">
                    PKR {p.price}
                  </p>

                  {/* BUTTONS */}
                  <div className="flex gap-2 mt-4">

                    <button
                      onClick={() => setEditingProduct(p)}
                      className="bg-yellow-500 text-black px-3 py-1 rounded text-sm"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteProduct(p._id)}
                      className="bg-red-500 px-3 py-1 rounded text-sm"
                    >
                      Delete
                    </button>

                  </div>

                </div>
              </div>
            );
          })}

        </div>
      )}

      {/* ================= EDIT MODAL ================= */}
      {editingProduct && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">

          <div className="bg-[#111827] p-6 rounded-xl w-[400px]">

            <h2 className="text-xl text-[#00D1FF] mb-4">
              Edit Product
            </h2>

            <input
              value={editingProduct.title}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  title: e.target.value,
                })
              }
              className="w-full p-2 mb-3 bg-black rounded"
              placeholder="Title"
            />

            <input
              value={editingProduct.price}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  price: e.target.value,
                })
              }
              className="w-full p-2 mb-3 bg-black rounded"
              placeholder="Price"
            />

            <div className="flex gap-2">

              <button
                onClick={updateProduct}
                className="bg-[#00D1FF] text-black px-4 py-2 rounded w-full"
              >
                Save
              </button>

              <button
                onClick={() => setEditingProduct(null)}
                className="bg-gray-600 px-4 py-2 rounded w-full"
              >
                Cancel
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}