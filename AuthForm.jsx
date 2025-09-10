import React, { useState } from "react";
import axios from "axios";

const AuthForm = () => {
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "Customer",
  });
  const [isSignUp, setIsSignUp] = useState(true);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = isSignUp
        ? "http://localhost:5000/signup"
        : "http://localhost:5000/signin";
      const res = await axios.post(url, form);
      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 20 }}>
      <h2>{isSignUp ? "Sign Up" : "Sign In"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <br />
        {isSignUp && (
          <select name="role" value={form.role} onChange={handleChange}>
            <option value="Admin">Admin</option>
            <option value="Customer">Customer</option>
          </select>
        )}
        <br />
        <button type="submit">{isSignUp ? "Sign Up" : "Sign In"}</button>
      </form>
      <button
        onClick={() => {
          setIsSignUp(!isSignUp);
          setMessage("");
        }}
        style={{ marginTop: 10 }}
      >
        {isSignUp
          ? "Already have an account? Sign In"
          : "Don't have an account? Sign Up"}
      </button>
      {message && <p style={{ marginTop: 20 }}>{message}</p>}
    </div>
  );
};

export default AuthForm;
