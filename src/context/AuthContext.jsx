import React, { createContext, useContext, useState } from "react";

// 1. Create the context (named export)
export const AuthContext = createContext(null);

// 2. AuthProvider component (wrap your app with this)
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Login function
  const login = (email, password) => {
    // Replace with real authentication logic
    if (email === "admin@test.com" && password === "123456") {
      setUser({ email });
      return true;
    }
    return false;
  };

  // Register function
  const register = (email, password) => {
    if (email && password) {
      setUser({ email });
      return true;
    }
    return false;
  };

  // Logout function
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

// 3. Custom hook for easier usage
export const useAuth = () => useContext(AuthContext);
