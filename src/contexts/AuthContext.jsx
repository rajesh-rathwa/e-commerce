import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loggedIn, setLoggedIn] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored user data
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
      setLoggedIn(true);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      const user = {
        id: "1",
        email,
        firstName: "John",
        lastName: "Doe",
        phone: "+1234567890",
      };
      localStorage.setItem("user", JSON.stringify(user));
      setCurrentUser(user);
      setLoggedIn(true);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setIsSubmitting(false);
    }
  };

  const signup = async (userData) => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      const user = {
        id: Date.now().toString(),
        ...userData,
      };
      localStorage.setItem("user", JSON.stringify(user));
      setCurrentUser(user);
      setLoggedIn(true);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setIsSubmitting(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    setCurrentUser(null);
    setLoggedIn(false);
  };

  const value = {
    currentUser,
    loggedIn,
    isSubmitting,
    setIsSubmitting,
    loading,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
