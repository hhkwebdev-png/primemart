import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {

  const navigate = useNavigate();

  return (
    <div
      className="bg-[#111827] border border-gray-800 rounded-xl overflow-hidden hover:scale-105 transition duration-300 cursor-pointer"
      onClick={() => navigate(`/product/${product._id}`)}
    >

      <div className="h-48 bg-black">
  <img
    src={
      product.images?.[0] ||
      product.image ||
      "https://via.placeholder.com/150"
    }
    alt={product.title}
    className="w-full h-full object-cover"
  />
</div>

      {/* INFO SECTION */}
      <div className="p-4">

        <h2 className="text-white text-lg font-semibold">
          {product.title}
        </h2>

        <p className="text-gray-400 text-sm mt-1">
          {product.category}
        </p>

        <p className="text-[#00D1FF] text-xl mt-2 font-bold">
          PKR {product.price}
        </p>

        <p className="text-gray-500 text-sm mt-2 line-clamp-2">
          {product.description}
        </p>

        {/* BUTTON */}
        <button className="mt-4 w-full bg-[#00D1FF] text-black py-2 rounded-lg font-semibold hover:bg-cyan-400">
          View Details / Book
        </button>

      </div>

    </div>
  );
}