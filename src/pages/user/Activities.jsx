import { useEffect, useState } from "react";
import API from "../../services/api";

export default function Activities() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem("userId");

  /* ================= LOAD ACTIVITIES ================= */
  const loadActivities = async () => {
    try {
      setLoading(true);

      const res = await API.get("/products");

      const myProducts = res.data.filter(
        (p) => String(p.createdBy) === String(userId)
      );

      const logs = myProducts.map((p) => ({
        id: p._id,
        title: p.title,
        type: "PRODUCT_ADDED",
        time: p.createdAt,
        category: p.category,

        // 🔥 OPTIONAL IMAGE (Cloudinary safe)
        image: p.images?.[0] || p.image || null,
      }));

      logs.sort((a, b) => new Date(b.time) - new Date(a.time));

      setActivities(logs);

    } catch (err) {
      console.log("Activities error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadActivities();
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white p-6">

      <h1 className="text-3xl text-[#00D1FF] mb-6">
        My Activities
      </h1>

      {/* LOADING */}
      {loading ? (
        <p className="text-gray-400">Loading activities...</p>
      ) : activities.length === 0 ? (
        <p className="text-gray-500">No activity found yet</p>
      ) : (
        <div className="space-y-4">

          {activities.map((a) => (
            <div
              key={a.id}
              className="bg-[#111827] p-4 rounded-xl flex items-center justify-between"
            >

              {/* LEFT SIDE */}
              <div className="flex items-center gap-4">

                {/* 🔥 IMAGE (ONLY IF EXISTS - NO PLACEHOLDER) */}
                {a.image && (
                  <img
                    src={a.image}
                    alt={a.title}
                    className="w-12 h-12 rounded object-cover"
                  />
                )}

                <div>
                  <h2 className="font-semibold">{a.title}</h2>

                  <p className="text-gray-400 text-sm">
                    Category: {a.category}
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(a.time).toLocaleString()}
                  </p>
                </div>

              </div>

              {/* RIGHT BADGE */}
              <div className="text-green-400 text-sm">
                + Product Added
              </div>

            </div>
          ))}

        </div>
      )}
    </div>
  );
}