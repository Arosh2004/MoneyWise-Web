import React, { useState } from "react";
import axios from "axios";
import "../auth.css";

function Signup() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:3002/signup", data);
      alert(res.data);
    } catch {
      alert("Signup Failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Create Account</h1>
        <p>Join Moneywise Today</p>

        <form onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Full Name"
            name="name"
            onChange={handleChange}
          />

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

          <button type="submit">Signup</button>
        </form>

        <span>
          Already have account? <a href="/login">Login</a>
        </span>
      </div>
    </div>
  );
}

export default Signup;