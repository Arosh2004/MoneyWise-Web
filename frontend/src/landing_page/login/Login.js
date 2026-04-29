import React, { useState } from "react";
import axios from "axios";
import "../auth.css";

function Login() {
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:3002/login", data);
      alert(res.data);
      window.location.href = "http://localhost:3000";
    } catch {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Welcome Back</h1>
        <p>Login to Moneywise</p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            name="email"
            onChange={handleChange}
          />

          <input
            type="password"
            placeholder="Password"
            name="password"
            onChange={handleChange}
          />

          <button type="submit">Login</button>
        </form>

        <span>
          New user? <a href="/signup">Signup</a>
        </span>
      </div>
    </div>
  );
}

export default Login;