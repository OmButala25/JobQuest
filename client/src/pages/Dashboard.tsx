import useAuth from "../context/useAuth";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center text-center p-8">
      <h1 className="text-3xl font-bold mb-4">Welcome, {user?.name} 👋</h1>
      <p className="text-gray-600 mb-6">
        You are logged in as <strong>{user?.email}</strong>
      </p>
      <button
        onClick={handleLogout}
        className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-xl transition duration-300"
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
