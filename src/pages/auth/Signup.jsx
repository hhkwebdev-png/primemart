import { useState } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";

export default function Signup() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user"
  });

  const handleSignup = async () => {
    try {
      await API.post("/auth/register", form);
      alert("Account created successfully");
      navigate("/login");
    } catch (err) {
      alert(err?.response?.data?.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0B0F1A]">

      <div className="bg-[#111827] p-6 rounded-xl w-96">

        <h1 className="text-[#00D1FF] text-xl mb-4">
          Sign Up
        </h1>

        <input
          className="w-full p-2 mb-2 bg-black text-white"
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="w-full p-2 mb-2 bg-black text-white"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          className="w-full p-2 mb-2 bg-black text-white"
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <select
          className="w-full p-2 mb-4 bg-black text-white"
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="user">User</option>
          <option value="showroom">Showroom</option>
        </select>

        <button
          onClick={handleSignup}
          className="w-full bg-[#00D1FF] text-black p-2 rounded"
        >
          Create Account
        </button>

      </div>

    </div>
  );
}