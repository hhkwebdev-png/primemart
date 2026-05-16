import { useEffect, useState } from "react";
import API from "../../services/api";

export default function AdminDashboard() {

  const [stats, setStats] = useState({
    users: 0,
    products: 0,
    bookings: 0,
  });

  const [allProducts, setAllProducts] = useState([]);

  const [open, setOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const [image, setImage] = useState(null);

  const [product, setProduct] = useState({
    title: "",
    price: "",
    category: "",
  });

  const categories = ["Cars", "Bikes", "Trucks", "Luxury", "Spare Parts"];

  useEffect(() => {
    loadData();

    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  /* ================= LOAD DATA ================= */
  const loadData = async () => {
    try {
      const usersRes = await API.get("/users");
      const productsRes = await API.get("/products");
      const bookingsRes = await API.get("/bookings");

      setStats({
        users: usersRes.data.length,
        products: productsRes.data.length,
        bookings: bookingsRes.data.length,
      });

      setAllProducts(productsRes.data);

    } catch (err) {
      console.log("Error loading data:", err);
    }
  };

  /* ================= ADD PRODUCT ================= */
  const handleAddProduct = async () => {
    try {
      const formData = new FormData();

      formData.append("title", product.title);
      formData.append("price", product.price);
      formData.append("category", product.category);

      if (image) {
        formData.append("image", image);
      }

      await API.post("/products", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Product added successfully ✅");

      setShowForm(false);

      // RESET FORM CORRECTLY
      setProduct({
        title: "",
        price: "",
        category: "",
      });

      setImage(null);

      loadData();

    } catch (err) {
      alert(err?.response?.data?.message || "Error adding product");
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white flex">

      {/* ================= SIDEBAR ================= */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-[#111827] p-5 transition-transform duration-300 z-40
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <h2 className="text-[#00D1FF] text-xl mb-6">Admin Menu</h2>

        <div className="flex flex-col gap-4">

          <button className="hover:text-[#00D1FF] text-left">
            📦 All Products
          </button>

          <button
            onClick={() => setShowForm(true)}
            className="hover:text-[#00D1FF] text-left"
          >
            ➕ Add Product
          </button>

          <button className="hover:text-[#00D1FF] text-left">
            ✏️ Edit Product
          </button>

          <button className="hover:text-red-400 text-left">
            ❌ Delete Product
          </button>

        </div>
      </aside>

      {/* ================= MAIN ================= */}
      <main className="flex-1 p-6">

        {/* TOP BAR */}
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => setOpen(!open)} className="text-2xl">
            ☰
          </button>

          <h1 className="text-[#00D1FF] text-2xl">
            Admin Dashboard
          </h1>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-3 gap-6 mb-10">

          <div className="bg-[#111827] p-5 rounded-xl">
            <h2 className="text-gray-400">Users</h2>
            <p className="text-3xl mt-2">{stats.users}</p>
          </div>

          <div className="bg-[#111827] p-5 rounded-xl">
            <h2 className="text-gray-400">Products</h2>
            <p className="text-3xl mt-2">{stats.products}</p>
          </div>

          <div className="bg-[#111827] p-5 rounded-xl">
            <h2 className="text-gray-400">Bookings</h2>
            <p className="text-3xl mt-2">{stats.bookings}</p>
          </div>

        </div>

        {/* ================= PRODUCTS BY CATEGORY ================= */}
        <div className="space-y-10">

          {categories.map((cat) => {

            const categoryProducts = allProducts.filter(
              (p) => p.category === cat
            );

            if (categoryProducts.length === 0) return null;

            return (
              <div key={cat}>

                <h2 className="text-[#00D1FF] text-xl mb-3">
                  {cat}
                </h2>

                <div className="flex gap-4 overflow-x-auto pb-2">

                  {categoryProducts.map((p) => (
                    <div
                      key={p._id}
                      className="min-w-[220px] bg-[#111827] p-3 rounded hover:scale-105 transition"
                    >

                      <img
                        src={
                          p.images?.[0] ||
                          "https://via.placeholder.com/150"
                        }
                        className="w-full h-32 object-cover rounded mb-2"
                      />

                      <h3>{p.title}</h3>
                      <p className="text-gray-400 text-sm">
                        PKR {p.price}
                      </p>

                      <div className="flex gap-2 mt-2">

                        <button className="bg-yellow-500 text-black px-2 py-1 text-xs">
                          Edit
                        </button>

                        <button className="bg-red-500 px-2 py-1 text-xs">
                          Delete
                        </button>

                      </div>

                    </div>
                  ))}

                </div>

              </div>
            );

          })}

        </div>

      </main>

      {/* ================= MODAL ================= */}
      {showForm && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
          onClick={() => setShowForm(false)}
        >
          <div
            className="bg-[#111827] p-6 rounded-xl w-96"
            onClick={(e) => e.stopPropagation()}
          >

            <h2 className="text-[#00D1FF] text-xl mb-4">
              Add Product
            </h2>

            <input
              placeholder="Title"
              className="w-full p-2 mb-2 bg-black"
              value={product.title}
              onChange={(e) =>
                setProduct({ ...product, title: e.target.value })
              }
            />

            <input
              placeholder="Price"
              className="w-full p-2 mb-2 bg-black"
              value={product.price}
              onChange={(e) =>
                setProduct({ ...product, price: e.target.value })
              }
            />

            <select
              className="w-full p-2 mb-2 bg-black"
              value={product.category}
              onChange={(e) =>
                setProduct({ ...product, category: e.target.value })
              }
            >
              <option value="">Select Category</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            {/* IMAGE UPLOAD */}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              className="w-full mb-4"
            />

            <button
              onClick={handleAddProduct}
              className="w-full bg-[#00D1FF] text-black p-2 mb-2"
            >
              Upload Product
            </button>

            <button
              onClick={() => setShowForm(false)}
              className="w-full bg-gray-700 p-2"
            >
              Cancel
            </button>

          </div>
        </div>
      )}

    </div>
  );
}