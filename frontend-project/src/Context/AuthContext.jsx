import axios from "axios";
import React from "react";

import { useEffect } from "react";
import { useState } from "react";
import { useContext } from "react";
import { createContext } from "react";

const userContext = createContext();
const AuthContext = ({ children }) => {
  const API_URL = "http://localhost:8001/api/auth";
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyAccount = async () => {
      try {
        const token = await localStorage.getItem("token");
        const res = await axios.get(`${API_URL}/verify`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(res.data.user);
        setLoading(false);
      } catch (error) {
        console.log(error.message);
      } finally {
        setLoading(false);
      }
    };
    verifyAccount();
  }, []);

  if (loading) {
    return;
  }

  const login = (user) => {
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null)
  };
  return (
    <userContext.Provider value={{ user, login, logout }}>
      {children}
    </userContext.Provider>
  );
};

export const userAuth = () => useContext(userContext);

export default AuthContext;
