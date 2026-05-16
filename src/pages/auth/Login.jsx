import { useState } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });
const handleLogin = async () => {
  try {
    const res = await API.post("/auth/login", form);

    const user = res.data?.user;
    const token = res.data?.token;

    if (!user || !token) {
      alert("Invalid server response");
      return;
    }

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    const role = user.role;

    if (role === "admin") {
      navigate("/admin");
    } else if (role === "showroom") {
      navigate("/showroom");
    } else {
      navigate("/user");
    }

  } catch (err) {
    alert(err?.response?.data?.message || "Login failed");
  }
};

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#0B0F1A]">

      <div className="bg-[#111827] p-6 rounded-xl w-96">

        <h1 className="text-[#00D1FF] text-xl mb-4">
          Login
        </h1>

        <input
          className="w-full p-2 mb-2 bg-black text-white"
          placeholder="Email"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          className="w-full p-2 mb-4 bg-black text-white"
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button
          onClick={handleLogin}
          className="w-full bg-[#00D1FF] text-black p-2 rounded"
        >
          Login
        </button>

      </div>

    </div>
  );
}