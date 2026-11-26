import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("jwt_token"));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      if (token) {
        try {
          const res = await fetch("http://localhost:8000/auth/me", {
            headers: { Authorization: `Bearer ${token}` },
          });
          const data = await res.json();
          setUser(data.user);
        } catch (e) {
          console.error("Auth fetch error", e);
          localStorage.removeItem("jwt_token");
          setToken(null);
        }
      }
      setLoading(false);
    };
    fetchUser();
  }, [token]);

  const login = async (credentials) => {
    const res = await fetch("http://localhost:8000/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    const data = await res.json();
    if (res.ok) {
      localStorage.setItem("jwt_token", data.access_token);
      setToken(data.access_token);
      setUser(data.user);
    }
    return { ok: res.ok, error: data.detail };
  };

  const register = async (userData) => {
    const res = await fetch("http://localhost:8000/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    const data = await res.json();
    if (res.ok) {
      localStorage.setItem("jwt_token", data.access_token);
      setToken(data.access_token);
      setUser(data.user);
    }
    return { ok: res.ok, error: data.detail };
  };

  const logout = () => {
    localStorage.removeItem("jwt_token");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider>
      {loading ? null : children}
      <AuthContext.Value
        token={token}
        user={user}
        login={login}
        register={register}
        logout={logout}
      />
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export default AuthContext;