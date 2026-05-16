import { useEffect, useState } from "react";
import API from "../../services/api";

export default function AdminProducts() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const res = await API.get("/products");
    setProducts(res.data);
  };

  const deleteProduct = async (id) => {
    try {
      await API.delete(`/products/${id}`);
      loadProducts(); // refresh after delete
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>

      <h1 className="text-[#00D1FF] text-2xl mb-6">
        Manage Products
      </h1>

      <div className="grid gap-3">

        {products.map((p) => (
          <div
            key={p._id}
            className="bg-[#111827] p-4 w-90 flex justify-between items-center rounded"
          >

            <div className="flex flex-col items-center">
              <img
               src={
                p.images?.[0] ||
                p.image ||
                "https://via.placeholder.com/150"
               }
               alt={p.title}
               className="w-40 h-30 object-cover rounded mt-2"
             />
              <h2 className="text-lg">{p.title}</h2>
              <p className="text-gray-400">PKR {p.price}</p>
              <p className="text-gray-500 text-sm">{p.category}</p>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex gap-2">

              <button
                onClick={() => deleteProduct(p._id)}
                className="bg-red-500 px-3 py-1 rounded"
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}