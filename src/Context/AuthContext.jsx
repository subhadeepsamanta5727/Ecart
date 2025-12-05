import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Load saved user from localStorage when app starts
  useEffect(() => {
    const savedUser = localStorage.getItem("authUser");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Signup function
  const signup = (data) => {
    const newUser = {
      id: data.id,
      password: data.password,
      name: data.name,
      mobile: data.mobile,
      address: data.address,
      orderHistory: [],
    };

    localStorage.setItem("authUser", JSON.stringify(newUser));
    setUser(newUser);
    return true;
  };

  // Login function
  const login = ({ id, password }) => {
    const savedUser = JSON.parse(localStorage.getItem("authUser"));

    if (savedUser && savedUser.id === id && savedUser.password === password) {
      setUser(savedUser);
      return true;
    }
    return false;
  };

  // Logout function
  const logout = () => {
    setUser(null);
  };

  // Add order to history
  const addOrder = (order) => {
    const updatedUser = {
      ...user,
      orderHistory: [...user.orderHistory, order],
    };

    localStorage.setItem("authUser", JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout, addOrder }}>
      {children}
    </AuthContext.Provider>
  );
}
