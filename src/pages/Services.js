import React, { useRef } from "react";
import { Link } from "react-router-dom";

function Services() {
  const galleryRef = useRef(null);

  const scrollNext = () => {
    galleryRef.current.scrollBy({ left: 1290, behavior: "smooth" });
  };

  const scrollPrev = () => {
    galleryRef.current.scrollBy({ left: -1290, behavior: "smooth" });
  };
   const servedata = [
    {
      id: "home-painting",
      title: "Home Painting",
      description:
        "Transform your living space with premium-quality interior and exterior painting tailored to your style.",
      image: "/images/service-home.jpg",
      rating: 4,
    },
    {
      id: "office-painting",
      title: "Office & Commercial Painting",
      description:
        "Professional painting services for offices, shops, and commercial spaces with quick turnaround times.",
      image: "/images/service-office.jpg",
      rating: 4,
    },
    {
      id: "color-consultation",
      title: "Color Consultation",
      description:
        "Get expert guidance on choosing the perfect shades and finishes to match your space and personality.",
      image: "/images/service-color.jpg",
      rating: 3,
    },
    {
      id: "warranty-support",
      title: "Warranty & Support",
      description:
        "Enjoy peace of mind with our service warranty and dedicated customer support for your projects.",
      image: "/images/service-support.jpg",
      rating: 3,
    },
    {
      id: "interior-painting",
      title: "Interior Painting",
      description:
        "Smooth finish painting for walls, ceilings, and trims that give your home a fresh look.",
      image: "/images/service-interior.jpg",
      rating: 2,
    },
    {
      id: "exterior-painting",
      title: "Exterior Painting",
      description:
        "Weatherproof and durable painting solutions to protect and beautify building exteriors.",
      image: "/images/service-exterior.jpg",
      rating: 3,
    },
    {
      id: "woodmetal-painting",
      title: "Wood & Metal Painting",
      description:
        "Protect and enhance doors, windows, grills, and furniture with our wood and metal painting services.",
      image: "/images/service-woodmetal.jpg",
      rating: 4,
    },
    {
      id: "texturedesigner-walls",
      title: "Texture & Designer Walls",
      description:
        "Add creativity to your interiors with custom textures, patterns, and artistic wall designs.",
      image: "/images/service-texture.jpg",
      rating: 3,
    },
    {
      id: "eco-friendly-painting",
      title: "Eco-Friendly Painting",
      description:
        "Choose from sustainable, low-VOC paints that are safe for your family and the environment.",
      image: "/images/service-eco.jpg",
      rating: 2,
    },
    {
      id: "industrialwarehouse-painting",
      title: "Industrial & Warehouse Painting",
      description:
        "Durable coating solutions for factories, warehouses, and large-scale industrial facilities.",
      image: "/images/service-industrial.jpg",
      rating: 2,
    },
    {
      id: "wallpreparation-cleaning",
      title: "Wall Preparation & Cleaning",
      description:
        "Surface cleaning, sanding, and priming to ensure a smooth and long-lasting paint finish.",
      image: "/images/service-prep.jpg",
      rating: 4,
    },
    {
      id: "waterproofing-solutions",
      title: "Waterproofing Solutions",
      description:
        "Protect walls and ceilings from dampness, seepage, and leaks with advanced waterproof coatings.",
      image: "/images/service-waterproof.jpg",
      rating: 3,
    },
  ];

  const galleryImages = [
    "/images/banner-1.jpg",
    "/images/banner-2.jpg",
    "/images/banner-3.jpg",
    "/images/banner-4.jpg",
    "/images/banner-5.jpg",
    "/images/banner-6.jpg",
  ];
  return (
    <div className="container my-5">
      {/* Image Gallery */}
      <div style={{ position: "relative", maxWidth: "100%", margin: "auto" }}>
        <div
          ref={galleryRef}
          style={{
            display: "flex",
            overflowX: "auto",
            gap: "10px",
            padding: "10px",
            scrollBehavior: "smooth",
            scrollbarWidth: "none", // Firefox
            msOverflowStyle: "none", // IE/Edge
          }}
          className="hide-scrollbar"
        >
          {galleryImages.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Gallery img ${index + 1}`}
              style={{
                height: "80%",
                width: "100%",
                objectFit: "cover",
                borderRadius: "10px",
                flexShrink: 0,
              }}
            />
          ))}
        </div>

        {/* Left Button */}
        <button
          onClick={scrollPrev}
          className="btn btn-secondary"
          style={{
            position: "absolute",
            top: "50%",
            left: "10px",
            transform: "translateY(-50%)",
            borderRadius: "50%",
            width: "50px",
            height: "50px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
          }}
        >
          ‹
        </button>

        {/* Right Button */}
        <button
          onClick={scrollNext}
          className="btn btn-secondary"
          style={{
            position: "absolute",
            top: "50%",
            right: "10px",
            transform: "translateY(-50%)",
            borderRadius: "50%",
            width: "50px",
            height: "50px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
          }}
        >
          ›
        </button>
      </div>
<br></br><br></br>
      <div className="row g-4">
  {servedata.map((service) => (
    <div key={service.id} className="col-md-6 col-lg-3">
      <Link
        to={`/services/${service.id}`}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <div
          className="card h-100 border-0 shadow-sm"
          style={{
            borderRadius: "12px",
            transition: "transform 0.3s ease",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "scale(1.05)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "scale(1)")
          }
        >
          <img
            src={service.image}
            className="card-img-top"
            alt={service.title}
            style={{
              height: "180px",
              objectFit: "cover",
              borderTopLeftRadius: "12px",
              borderTopRightRadius: "12px",
            }}
          />
          <div className="card-body text-center">
            <h5 className="fw-bold">{service.title}</h5>

            {/* Rating Section */}
            <div className="mb-2">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={i < (service.rating || 4) ? "text-warning" : "text-muted"}
                  style={{ fontSize: "1rem" }}
                >
                  ★
                </span>
              ))}
            </div>

            <p className="text-muted">{service.description}</p>
          </div>
        </div>
      </Link>
    </div>
  ))}
</div>
</div>
  );
}

export default Services;
