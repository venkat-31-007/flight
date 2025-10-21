// src/context/AuthContext.js
import React, { createContext, useEffect, useState } from "react";
import axiosInstance from "../api/axiosConfig";
 
export const AuthContext = createContext(null);
 
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);
 
  // ensure axiosInstance uses stored token (if any) on load
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete axiosInstance.defaults.headers.common["Authorization"];
    }
  }, []);
 
  // Primary login function used by your Login.js — accepts (userObj, token)
  const login = (userObj, token) => {
    if (!userObj || !token) {
      console.warn("AuthContext.login called without user or token");
      return;
    }
 
    // persist
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userObj));
 
    // set axios header for all future calls
    axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
 
    setUser(userObj);
  };
 
  // Optional helper: login by calling backend with credentials (email/password)
  // returns { success: true, user } or { success: false, error }
  const loginWithCredentials = async (credentials) => {
    setLoading(true);
    try {
      const res = await axiosInstance.post("/auth/login", credentials);
      // backend may return token + user or only token; adapt here
      const token = res.data.token || res.data.accessToken || null;
      const userFromResponse = res.data.user || res.data; // if server returns user inside data.user
      if (!token) {
        setLoading(false);
        return { success: false, error: "No token in response" };
      }
      // If backend didn't return user, you may fetch user info separately
      const userObj = userFromResponse && userFromResponse.role ? userFromResponse : { email: credentials.email, role: "USER" };
      // store
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(userObj));
      axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      setUser(userObj);
      setLoading(false);
      return { success: true, user: userObj };
    } catch (err) {
      setLoading(false);
      return { success: false, error: err?.response?.data || err.message };
    }
  };
 
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    delete axiosInstance.defaults.headers.common["Authorization"];
    setUser(null);
  };
 
  // listen for storage events (other tabs)
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === "user") {
        try {
          setUser(JSON.parse(e.newValue));
        } catch {
          setUser(null);
        }
      }
      if (e.key === "token") {
        const token = e.newValue;
        if (token) axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        else delete axiosInstance.defaults.headers.common["Authorization"];
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
 
  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        login, // accepts (userObj, token)
        loginWithCredentials, // optional: accepts credentials and calls backend
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
 