import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    localStorage.setItem("user", JSON.stringify({ email, password }));

    alert("Login Successful!");
    navigate("/");
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center vh-100 position-relative"
      style={{
        backgroundImage: "url('/images/background.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay */}
      <div className="w-100 h-100 position-absolute top-0 start-0 bg-dark bg-opacity-50"></div>

      {/* Login Card with two sections */}
      <div className="container position-relative">
        <div
          className="mx-auto row shadow-lg rounded-4 overflow-hidden"
          style={{
            maxWidth: "750px",
            background: "rgba(255, 255, 255, 0.7)",
            backdropFilter: "blur(10px)",
          }}
        >
          {/* Left Side - Login Form */}
          <div className="col-md-6 p-4 d-flex flex-column justify-content-center">
            {/* Logo */}
            <div className="text-center mb-3">
              <img
                src="/images/logo.png"
                alt="Smart Paints"
                style={{ height: "50px" }}
              />
            </div>

            <h4 className="fw-bold text-center mb-2">Welcome Back</h4>
            <p className="text-center text-muted mb-3 small">
              Login to continue with <strong>Smart Paint Services</strong>
            </p>

            <form onSubmit={handleLogin}>
              {/* Email */}
              <div className="mb-2">
                <input
                  type="email"
                  className="form-control form-control-sm rounded-pill"
                  placeholder="Email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {/* Password */}
              <div className="mb-2">
                <input
                  type="password"
                  className="form-control form-control-sm rounded-pill"
                  placeholder="Password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <div className="text-end mt-1">
                  <a
                    href="/forgot-password"
                    className="small text-decoration-none"
                  >
                    Forgot password?
                  </a>
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="btn btn-primary w-100 rounded-pill py-1 shadow-sm"
                style={{ fontSize: "0.9rem" }}
              >
                Login
              </button>

              {/* Signup Link */}
              <p className="text-center mt-3 mb-0 small">
                Don’t have an account?{" "}
                <a href="/register" className="fw-bold text-decoration-none">
                  Sign Up
                </a>
              </p>
              {/* Skip Text */}
        <Link
          to="/"
          className="position-absolute top-0 start-0 m-3 fw-semibold"
          style={{
            zIndex: 10,
            color: "blue",
            textDecoration: "none",
            fontSize: "0.9rem",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "red";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "blue";
          }}
        >
          Skip
        </Link>
            </form>
          </div>

          {/* Right Side - Paint Image */}
<div className="col-md-6 d-none d-md-block p-0">
  <img
    src="/images/contact-2.jpg"
    alt="Paint"
    className="img-fluid"
    style={{ height:"90%",width:"90%", objectFit: "cover", margin: "20px", borderRadius: "8px" }}
  />
</div>

        </div>

        
      </div>
    </div>
  );
}

export default Login;
 