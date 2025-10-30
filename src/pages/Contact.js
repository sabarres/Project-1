import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const serviceOptions = [
  "Home Painting",
  "Office & Commercial Painting",
  "Color Consultation",
  "Interior Painting",
  "Exterior Painting",
  "Wood & Metal Painting",
  "Texture & Designer Walls",
  "Eco-Friendly Painting",
  "Industrial & Warehouse Painting",
  "Wall Preparation & Cleaning",
  "Waterproofing Solutions",
  "Help & Support",
];

function Contact() {
  const location = useLocation();
  const [formData, setFormData] = useState({
    service: "",
    name: "",
    email: "",
    phone: "",
    pincode: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isServiceFixed, setIsServiceFixed] = useState(false); // disable dropdown if pre-selected

  // Pre-fill service if query param exists
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const service = params.get("service");
    if (service) {
      setFormData((prev) => ({ ...prev, service }));
      setIsServiceFixed(true);
    }
  }, [location]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const storedData = JSON.parse(localStorage.getItem("contactFormData")) || [];
    storedData.push({ ...formData, submittedAt: new Date().toISOString() });
    localStorage.setItem("contactFormData", JSON.stringify(storedData));

    setFormData((prev) => ({
      ...prev,
      name: "",
      email: "",
      phone: "",
      pincode: "",
    }));
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div
      className="py-5"
      style={{
        backgroundImage: "url('/images/contact-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.4)",
        }}
      ></div>

      <div className="container position-relative">
        <div
          className="row align-items-center shadow-lg p-5 mx-auto"
          style={{
            borderRadius: "16px",
            backgroundColor: "rgba(255,255,255,0.95)",
            maxWidth: "950px",
            margin: "50px auto",
          }}
        >
          {/* Left Side */}
          <div className="col-md-6 mb-4 mb-md-0 text-center text-md-start">
            <img
              src="/images/logo.png"
              alt="Logo"
              style={{ maxWidth: "150px", marginBottom: "20px" }}
            />
            <h2 className="fw-bold mb-3">Let's Connect</h2>
            <p className="text-muted">
              Fill the form and our expert will reach out to you
            </p>
          </div>

          {/* Right Side Form */}
          <div className="col-md-6">
            <form onSubmit={handleSubmit}>
              {/* Service Dropdown */}
              <div className="mb-3">
                <select
                  name="service"
                  className="form-control"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  disabled={isServiceFixed} // disable if pre-selected
                >
                  <option value="" disabled>
                    How can we help you?
                  </option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Name */}
              <div className="mb-3">
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Email */}
              <div className="mb-3">
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Email ID"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Phone */}
              <div className="mb-3">
                <input
                  type="tel"
                  name="phone"
                  className="form-control"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Pincode */}
              <div className="mb-3">
                <input
                  type="text"
                  name="pincode"
                  className="form-control"
                  placeholder="Pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Terms */}
              <div className="form-check mb-3">
                <input type="checkbox" className="form-check-input" id="terms" required />
                <label htmlFor="terms" className="form-check-label text-muted">
                  I agree to the{" "}
                  <a href="#" className="text-decoration-none">
                    terms & conditions
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-decoration-none">
                    privacy policy
                  </a>.
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn w-100 fw-bold"
                style={{ backgroundColor: "#f7c948", border: "none" }}
              >
                Submit
              </button>

              {/* Confirmation Message */}
              {submitted && (
                <div className="alert alert-success mt-3" role="alert">
                  Your request has been submitted successfully!
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
