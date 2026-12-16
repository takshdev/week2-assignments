import {
  createContext,
  useContext,
  useState,
} from "react";

import API from "../services/api";

const AuthContext = createContext(null);

// Get saved login session
const getSavedSession = () => {
  try {
    const token = sessionStorage.getItem("token");
    const savedUser = sessionStorage.getItem("user");

    return {
      token: token || null,
      user: savedUser ? JSON.parse(savedUser) : null,
    };
  } catch (error) {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    return {
      token: null,
      user: null,
    };
  }
};

export const AuthProvider = ({ children }) => {
  const [initialSession] = useState(getSavedSession);

  const [token, setToken] = useState(initialSession.token);
  const [user, setUser] = useState(initialSession.user);

  // Save login/register session
  const saveSession = (responseData) => {
    const payload = responseData?.data ?? responseData;

    const newToken = payload?.token;
    const newUser = payload?.user ?? null;

    if (!newToken) {
      throw new Error(
        "Authentication token was not received from the server."
      );
    }

    sessionStorage.setItem("token", newToken);

    if (newUser) {
      sessionStorage.setItem("user", JSON.stringify(newUser));
    }

    setToken(newToken);
    setUser(newUser);
  };

  // Register
  const register = async (formData) => {
    const response = await API.post("/auth/register", formData);

    return response.data;
  };

  // Login
  const login = async (formData) => {
    const response = await API.post("/auth/login", formData);

    saveSession(response.data);

    return response.data;
  };

  // Update profile
  const updateProfile = async (formData) => {
    const response = await API.put("/auth/profile", formData);
    const updatedUser = response.data?.user;

    if (updatedUser) {
      sessionStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);
    }

    return response.data;
  };

  // Logout
  const logout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(token),
        register,
        login,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider."
    );
  }

  return context;
};