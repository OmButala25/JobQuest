import { useState, useEffect } from "react";
import AuthContext, { type User } from "./authContext";

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUserState] = useState<User | null>(null);
  const [loading, setLoading] = useState(true); // loading while checking localStorage

  // Set both state and localStorage
  const setUser = (user: User | null) => {
    setUserState(user);
    if (user) {
      localStorage.setItem("jobquestUser", JSON.stringify(user));
    } else {
      localStorage.removeItem("jobquestUser");
    }
  };

  // Load from localStorage on initial render
  useEffect(() => {
    const storedUser = localStorage.getItem("jobquestUser");
    if (storedUser) {
      setUserState(JSON.parse(storedUser));
    }
    setLoading(false); // finish loading
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
