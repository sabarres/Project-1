import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    // Save user details in localStorage
    localStorage.setItem(
      "user",
      JSON.stringify({ fullName, email, password })
    );

    alert("Registration Successful!");
    navigate("/"); // redirect to login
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

      {/* Register Card */}
      <div className="container position-relative">
        <div
          className="mx-auto p-4 rounded-4 shadow-lg"
          style={{
            maxWidth: "380px",
            background: "rgba(255, 255, 255, 0.65)",
            backdropFilter: "blur(12px)",
          }}
        >
          {/* Logo */}
          <div className="text-center mb-3">
            <img
              src="/images/logo.png"
              alt="Smart Paints"
              style={{ height: "50px" }}
            />
          </div>

          <h4 className="fw-bold text-center mb-2" style={{ fontSize: "1.3rem" }}>
            Create Account
          </h4>
          <p className="text-center text-muted mb-3" style={{ fontSize: "0.85rem" }}>
            Join <strong>Smart Paint Services</strong> today
          </p>

          <form onSubmit={handleRegister} style={{ lineHeight: "3" }}>
            {/* Full Name */}
            <div className="mb-2">
              <input
                type="text"
                className="form-control form-control-sm rounded-pill"
                placeholder="Full Name"
                style={{ fontSize: "0.85rem" }}
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>

            {/* Email */}
            <div className="mb-2">
              <input
                type="email"
                className="form-control form-control-sm rounded-pill"
                placeholder="Email"
                style={{ fontSize: "0.85rem" }}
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
                style={{ fontSize: "0.85rem" }}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* Register Button */}
            <button
              type="submit"
              className="btn btn-success w-100 rounded-pill py-1 shadow-sm mt-2"
              style={{ fontSize: "0.9rem", transition: "0.3s" }}
              onMouseOver={(e) =>
                (e.currentTarget.style.backgroundColor = "#2e7d32")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.backgroundColor = "")
              }
            >
              Register
            </button>

            {/* Already have account? */}
            <p className="text-center mt-3 mb-0" style={{ fontSize: "0.85rem" }}>
              Already have an account?{" "}
              <Link to="/login" className="fw-bold text-decoration-none">
                Login
              </Link>
            </p>

            {/* Skip Text */}
            <Link
              to="/"
              className="position-absolute top-0 end-0 m-3 fw-semibold"
              style={{
                zIndex: 10,
                color: "blue",
                textDecoration: "none",
                fontSize: "0.9rem",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "red")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "blue")}
            >
              Skip
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
