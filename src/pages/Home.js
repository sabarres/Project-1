import React, { useRef, useEffect } from "react";

const galleryImages = [
  "/images/banner-1.jpg",
  "/images/banner-2.jpg",
  "/images/banner-3.jpg",
  "/images/banner-4.jpg",
  "/images/banner-5.jpg",
  "/images/banner-6.jpg",
];

function Home() {
  const galleryRef = useRef(null);

  useEffect(() => {
    const gallery = galleryRef.current;
    let scrollAmount = 0;

    const autoScroll = setInterval(() => {
      if (gallery) {
        gallery.scrollBy({ left: gallery.offsetWidth, behavior: "smooth" });
        scrollAmount += gallery.offsetWidth;

        if (scrollAmount >= gallery.scrollWidth - gallery.offsetWidth) {
          gallery.scrollTo({ left: 0, behavior: "smooth" });
          scrollAmount = 0;
        }
      }
    }, 4000); // 4 seconds interval for smooth user experience

    return () => clearInterval(autoScroll);
  }, []);

  return (
    <>
      {/* Image Carousel */}
      <div className="container my-4">
        <div
          ref={galleryRef}
          style={{
            display: "flex",
            overflowX: "hidden",
            gap: "15px",
            padding: "10px",
            scrollBehavior: "smooth",
          }}
        >
          {galleryImages.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Banner ${index + 1}`}
              style={{
                height: "400px",
                width: "100%",
                objectFit: "cover",
                borderRadius: "10px",
                flexShrink: 0,
              }}
            />
          ))}
        </div>
      </div>

      {/* Product Highlight Section */}
      <section className="container py-5">
        <div className="row align-items-center">
          {/* Left side - text */}
          <div className="col-md-6">
            <img
              src="/images/logo.png"
              alt="Company Logo"
              style={{ maxHeight: "40px", marginBottom: "20px" }}
            />
            <h1 className="fw-bold display-5 mb-3">
              Lotus Effect{" "}
              <span style={{ color: "#3FC3FF" }}>Technology</span>
            </h1>
            <h4 className="mb-4">For Interior Walls</h4>
            <p className="mb-4 text-muted">
              Premium, eco-friendly paint technology offering durability,
              flame retardancy, and stain repellence backed by a 6-year warranty.
            </p>

            <div className="d-flex gap-4 mb-4">
              <Feature icon="/images/warranty.png" label="6 Years Warranty*" />
              <Feature
                icon="https://cdn-icons-png.flaticon.com/512/482/482541.png"
                label="Flame Retardancy"
              />
              <Feature
                icon="https://cdn-icons-png.flaticon.com/512/727/727790.png"
                label="Stain Repellence"
              />
            </div>

            <button className="btn btn-outline-primary rounded-pill px-4 py-2">
              Product details →
            </button>
          </div>

          {/* Right side - product image */}
          <div className="col-md-6 text-center">
            <img
              src="/images/paint-bucket.png"
              alt="Paint Bucket"
              className="img-fluid"
              style={{ maxHeight: "350px" }}
            />
          </div>
        </div>
      </section>

      {/* Lotus Process Section */}
      <section className="container py-5">
        <h2 className="fw-bold text-center mb-4">The Lotus Process</h2>
        <p className="text-center mb-5 text-muted">
          Our Lotus Effect Technology mimics natural lotus leaves to create a surface that repels water, dirt, and stains, ensuring your walls stay cleaner for longer.
        </p>
        <div className="row text-center">
          <div className="col-md-4 mb-4">
            <img src="/images/process-step-1.png" alt="Step 1" style={{ height: "100px", marginBottom: "15px" }} />
            <h5>Hydrophobic Surface</h5>
            <p className="text-muted">Special coating forms a super water-repellent barrier.</p>
          </div>
          <div className="col-md-4 mb-4">
            <img src="/images/process-step-2.png" alt="Step 2" style={{ height: "100px", marginBottom: "15px" }} />
            <h5>Self-Cleaning Action</h5>
            <p className="text-muted">Water droplets roll off, carrying dirt and dust away.</p>
          </div>
          <div className="col-md-4 mb-4">
            <img src="/images/process-step-3.png" alt="Step 3" style={{ height: "100px", marginBottom: "15px" }} />
            <h5>Durable Protection</h5>
            <p className="text-muted">Long-lasting paint that maintains its pristine look.</p>
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="bg-primary text-white text-center py-5">
        <div className="container">
          <h2 className="fw-bold display-6 mb-3">
            Ready to Redefine Your Space?
          </h2>
          <p className="lead mb-4">
            Connect with our experts today and discover the perfect paint
            solutions for your home or business.
          </p>
          <button className="btn btn-light btn-lg shadow px-5">
            Get Started Now
          </button>
        </div>
      </section>
    </>
  );
}

function Feature({ icon, label }) {
  return (
    <div className="text-center">
      <img src={icon} alt={label} width="40" />
      <p className="mb-0 mt-2">{label}</p>
    </div>
  );
}

export default Home;
