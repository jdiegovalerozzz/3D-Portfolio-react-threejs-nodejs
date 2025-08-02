import { createContext, useContext, useState, useEffect } from "react";
const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const API_BASE = "http://localhost:3000/api";

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const response = await fetch(`${API_BASE}/session`, {
        method: "GET",
        credentials: "include",
      });

      const data = await response.json();

      if (data.sts && data.data?.user) {
        setUser(data.data.user);
        setIsAuthenticated(true);
      } else {
        setUser(null);
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.log("No existing session found!" + "\n" + error.message);
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (data.sts && data.data?.user) {
        setUser(data.data.user);
        setIsAuthenticated(true);
        return {
          success: true,
          message: data.msg || "Registration successful",
          user: data.data.user,
        };
      } else {
        return {
          success: false,
          message: data.msg || "Registration failed",
        };
      }
    } catch (error) {
      console.error("Registration error: ", error);
      return {
        success: false,
        message: "Network error: Unable to connect to server",
      };
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (data.sts && data.user) {
        setUser(data.user);
        setIsAuthenticated(true);
        return { success: true, message: data.msg };
      } else {
        return { success: false, message: data.msg || "Login failed" };
      }
    } catch (error) {
      console.error("Login error: ", error);
      return {
        success: false,
        message: "Network error: Unable to connect to server",
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await fetch(`${API_BASE}/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setUser(null);
      setIsAuthenticated(false);
      setLoading(false);
    }
  };

  

 

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    register,
    logout,
    checkSession,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
