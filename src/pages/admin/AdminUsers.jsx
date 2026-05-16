import { useEffect, useState } from "react";
import API from "../../services/api";

export default function AdminUsers() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const res = await API.get("/users");
    setUsers(res.data);
  };

  const deleteUser = async (id) => {
    try {
      await API.delete(`/users/${id}`);
      loadUsers();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>

      <h1 className="text-[#00D1FF] text-2xl mb-6">
        Manage Users
      </h1>

      <div className="grid gap-3">

        {users.map((u) => (
          <div
            key={u._id}
            className="bg-[#111827] p-4 flex justify-between items-center rounded"
          >

            {/* USER INFO */}
            <div>

              <p className="text-lg">
                👤 {u.name}
              </p>

              <p className="text-gray-400">
                📧 {u.email}
              </p>

              <p className="text-gray-500 text-sm">
                Role: {u.role}
              </p>

            </div>

            {/* ACTION */}
            <button
              onClick={() => deleteUser(u._id)}
              className="bg-red-500 px-3 py-1 rounded"
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}