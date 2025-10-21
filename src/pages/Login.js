// src/pages/Login.js
import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import axiosInstance from "../api/axiosConfig";
import { AuthContext } from "../context/AuthContext";
 
function decodeJwtPayload(token) {
  try {
    if (!token) return null;
    const b = token.split(".")[1];
    const base64 = b.replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(json);
  } catch {
    return null;
  }
}
 
function extractRole(payload) {
  if (!payload) return null;
  const candidates = [payload.role, payload.roles, payload.authorities, payload.auth];
  for (const c of candidates) {
    if (!c) continue;
    if (typeof c === "string") {
      if (c.toUpperCase().includes("ADMIN")) return "ADMIN";
      if (c.toUpperCase().includes("USER")) return "USER";
    }
    if (Array.isArray(c) && c.length) {
      const s = String(c[0]).toUpperCase();
      if (s.includes("ADMIN")) return "ADMIN";
      if (s.includes("USER")) return "USER";
    }
  }
  return null;
}
 
export default function Login() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
 
    try {
      const res = await axiosInstance.post("/auth/login", { email, password });
 
      // Accept many token shapes
      const token = res?.data?.token || res?.data?.accessToken || res?.data?.access_token;
      if (!token) {
        setError("Login failed: token missing from server response.");
        setLoading(false);
        return;
      }
 
      // Try user from response
      let user = res?.data?.user || null;
 
      // Decode token and extract role if needed
      if (!user) {
        const payload = decodeJwtPayload(token);
        const role = extractRole(payload) || (email.toLowerCase().includes("admin") ? "ADMIN" : "USER");
        user = {
          email: payload?.email || payload?.sub || email,
          role,
        };
      } else if (!user.role) {
        const payload = decodeJwtPayload(token);
        user.role = extractRole(payload) || (user.email?.toLowerCase().includes("admin") ? "ADMIN" : "USER");
      }
 
      // Normalize
      user.role = String(user.role).toUpperCase();
 
      // Persist via AuthContext (your AuthContext.login(user, token) should store both)
      login(user, token);
 
      // Also set axios header immediately (axiosInstance is shared)
      axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
 
      // Debug log - remove in production
      console.log("Login successful. User:", user);
 
      // Navigate according to role
      if (user.role === "ADMIN" || user.role === "ROLE_ADMIN") {
        navigate("/admin/dashboard");
      } else {
        navigate("/user/dashboard");
      }
    } catch (err) {
      console.error("Login error:", err);
      const msg = err?.response?.data?.message || err?.response?.data || err.message || "Login failed";
      setError(String(msg));
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ width: 420 }}>
        <h3 className="text-center text-primary fw-bold mb-3">Skylink Login</h3>
        {error && <div className="alert alert-danger">{error}</div>}
 
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input className="form-control" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
          </div>
 
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input className="form-control" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
          </div>
 
          <button className="btn btn-primary w-100" type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
 
          <p className="text-center mt-3">Don’t have an account? <Link to="/register">Register</Link></p>
        </form>
      </div>
    </div>
  );
}
 