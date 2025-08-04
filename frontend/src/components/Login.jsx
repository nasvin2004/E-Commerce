import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const navigate = useNavigate();

  const handleEmail = (e) => setEmail(e.target.value);
  const handlePassword = (e) => setPassword(e.target.value);

  const gotosignup = () => navigate("/register");

  const handlelogin = async (e) => {
    e.preventDefault();
    const payload = { email, password };

    try {
      const res = await axios.post("http://localhost:3000/auth/signin", payload);
      localStorage.setItem("Token", res.data.token);
      navigate("/category");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

  useEffect(() => {
    localStorage.setItem("Request", false);
  }, []);

  return (
    <div className="container-fluid bg-primary min-vh-100 py-5">
    
      {/* Login Form */}
      <div className="container d-flex justify-content-center mt-5">
        <form
          onSubmit={handlelogin}
          className="bg-white p-5 rounded-4 shadow w-50"
        >
          <h2 className="text-center mb-4">Login</h2>

          <div className="mb-3">
            <input
              type="email"
              value={email}
              onChange={handleEmail}
              placeholder="Email"
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="password"
              value={password}
              onChange={handlePassword}
              placeholder="Password"
              className="form-control"
              required
            />
          </div>

          <div className="mb-3 text-center text-primary fw-semibold">
            Forgot password?
          </div>

          <div className="d-grid">
            <button type="submit" className="btn btn-primary">
              Login
            </button>
          </div>

          <p className="text-center mt-3">
            Don’t have an account?{" "}
            <span
              className="text-primary fw-semibold"
              style={{ cursor: "pointer" }}
              onClick={gotosignup}
            >
              Signup
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
