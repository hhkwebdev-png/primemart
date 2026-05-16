import { useEffect, useState } from "react";
import API from "../../services/api";

export default function ProductList() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.log("Error loading products:", err);
    }
  };

  return (
    <div>

      <h1 className="text-[#00D1FF] text-2xl mb-4">
        Vehicles
      </h1>

      <div className="grid grid-cols-3 gap-4">

        {products.map((p) => (
          <div key={p._id} className="bg-[#111827] p-4 rounded">

            {/* IMAGE FIX */}
            <img
              src={
                p.images?.[0] ||
                p.image ||
                "https://via.placeholder.com/150"
              }
              alt={p.title}
              className="w-full h-32 object-cover rounded mb-2"
            />

            <h2>{p.title}</h2>
            <p>PKR {p.price}</p>
            <p>{p.category}</p>

          </div>
        ))}

      </div>

    </div>
  );
}