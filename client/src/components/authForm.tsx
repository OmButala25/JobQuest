import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import type { AxiosError } from "axios";
import axios from "axios";
import { useNavigate } from "react-router-dom";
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
      toast.success(`✅ ${isLogin ? "Login" : "Register"} successful`);
      navigate("/dashboard");
    } catch (err: unknown) {
      const error = err as AxiosError<{ msg: string }>;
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
            className="input-style"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}
        <input
          type="email"
          placeholder="Email"
          className="input-style"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="input-style"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 rounded-xl transition duration-300"
        >
          {isLogin ? "Login" : "Register"}
        </button>
      </form>
    </motion.div>
  );
};

export default AuthForm;
