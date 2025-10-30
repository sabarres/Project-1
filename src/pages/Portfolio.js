function Portfolio() {
  const projects = [
    {
      id: 1,
      title: "Luxury Villa",
      description: "Elegant interiors with premium wall finishes.",
      image: "/images/residential.jpg",
      category: "Residential",
    },
    {
      id: 2,
      title: "Corporate Office",
      description: "Fresh, vibrant workspace to boost productivity.",
      image: "/images/corporate-office.jpg",
      category: "Commercial",
    },
    {
      id: 3,
      title: "Restaurant & Cafe",
      description: "Warm and inviting colors for customer comfort.",
      image: "/images/restaurant.jpeg",
      category: "Hospitality",
    },
    {
      id: 4,
      title: "Retail Store",
      description: "Attractive paint finish to enhance branding.",
      image: "/images/retail.jpeg",
      category: "Retail",
    },
    {
      id: 5,
      title: "Modern Apartment",
      description: "Stylish and durable paint for urban living.",
      image: "/images/apartment.jpg",
      category: "Residential",
    },
    {
      id: 6,
      title: "Hotel Lobby",
      description: "Luxurious finish for guest impressions.",
      image: "/images/Contect.jpg",
      category: "Hospitality",
    },
  ];

  return (
    <>
   <div className="container my-5">
  <h2 className="fw-bold text-center mb-3">✨ Our Best Projects</h2>
  <p className="text-muted fs-5 text-center mb-5">
    From homes to offices and commercial spaces, here are some of our proudest painting projects.
  </p>

  <div className="row g-4">
    {projects.map((project) => (
      <div key={project.id} className="col-12 col-sm-6 col-lg-4">
        <div
          className="card h-100 border-0 shadow-sm position-relative overflow-hidden"
          style={{
            borderRadius: "18px",
            transition: "transform 0.4s ease, box-shadow 0.4s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
            e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.2)";
            const overlay = e.currentTarget.querySelector(".overlay");
            if (overlay) overlay.style.opacity = "1";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0) scale(1)";
            e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.08)";
            const overlay = e.currentTarget.querySelector(".overlay");
            if (overlay) overlay.style.opacity = "0";
          }}
        >
          {/* Project Image with Overlay */}
          <div className="position-relative">
            <img
              src={project.image}
              className="card-img-top"
              alt={project.title}
              style={{ height: "240px", objectFit: "cover" }}
            />
            <div
              className="overlay position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center text-white"
              style={{
                background: "rgba(0,0,0,0.4)",
                opacity: "0",
                transition: "opacity 0.3s ease",
              }}
            >
              <h5 className="fw-bold">{project.title}</h5>
              <p className="small">{project.category}</p>
            </div>
          </div>

          {/* Card Body */}
          <div className="card-body">
            <span
              className="badge mb-2 px-3 py-2"
              style={{
                background: "linear-gradient(45deg, #007bff, #00d4ff)",
                borderRadius: "12px",
              }}
            >
              {project.category}
            </span>
            <h5 className="card-title mt-2">{project.title}</h5>
            <p className="card-text text-muted">{project.description}</p>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>

</>

  );
}

export default Portfolio;

