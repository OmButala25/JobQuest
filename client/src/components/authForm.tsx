import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import type { AxiosError } from "axios";
import axios from "../api/axios";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../context/useAuth";

type Props = {
  isLogin: boolean;
};

const AuthForm = ({ isLogin }: Props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (!isLogin && !name)) {
      toast.error("All fields are required");
      return;
    }

    try {
      const res = await axios.post(
        isLogin ? "/api/auth/login" : "/api/auth/register",
        isLogin ? { email, password } : { name, email, password }
      );

      setUser(res.data);
      localStorage.setItem("user", JSON.stringify(res.data));
      toast.success(`✅ ${isLogin ? "Login" : "Register"} successful`);
      navigate("/dashboard");
    } catch (err: unknown) {
      const error = err as AxiosError<{ msg: string }>;
      console.log("❌ Error:", error.response);
      toast.error(error?.response?.data?.msg || "Something went wrong");
    }
  };

  return (
    <motion.div
      className="w-full max-w-md mx-auto mt-16 bg-white p-8 rounded-2xl shadow-lg"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        {isLogin ? "Welcome Back 👋" : "Create an Account ✨"}
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {!isLogin && (
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-yellow-400 
             bg-gray-100 text-gray-800 placeholder-gray-500"
          />
        )}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-yellow-400 
             bg-gray-100 text-gray-800 placeholder-gray-500"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-yellow-400 
             bg-gray-100 text-gray-800 placeholder-gray-500"
        />

        <button
          type="submit"
          className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 rounded-xl transition duration-300"
        >
          {isLogin ? "Login" : "Register"}
        </button>
        <p className="text-center text-gray-600 mt-4">
          {isLogin ? "Don’t have an account?" : "Already have an account?"}{" "}
          <span className="text-yellow-500 font-semibold cursor-pointer hover:underline">
            <Link to={isLogin ? "/register" : "/"}>
              {isLogin ? "Register" : "Login"}
            </Link>
          </span>
        </p>
      </form>
    </motion.div>
  );
};

export default AuthForm;
