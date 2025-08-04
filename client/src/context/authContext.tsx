import { createContext } from "react";

export type User = {
  _id: string;
  name: string;
  email: string;
  token: string;
};

export type AuthContextType = {
  user: User | null;
  setUser: (user: User | null) => void;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  setUser: () => {},
});

export default AuthContext;
