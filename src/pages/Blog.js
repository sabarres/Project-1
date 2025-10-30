import { useState } from "react";

function Blog() {
  const [selectedPost, setSelectedPost] = useState(null);

  const blogPosts = [
    {
      id: 1,
      title: "Top 10 Wall Colors Trending in 2025",
      description:
        "Discover the most popular paint colors this year to keep your home stylish and modern.",
      image: "/images/blog-1.png",
      content: `
        Neutral shades are still leading the trend, but with a twist of bold accents like Emerald Green and Warm Terracotta. Designers recommend combining soft pastels with vibrant tones to create depth and warmth in your living space.This year, earthy shades with matte finishes are dominating living rooms and bedrooms.
        Earthy and Sustainable: Modern interiors are embracing nature-inspired palettes with matte finishes. Think calming shades like Olive Green and Clay Brown, paired with sustainable, eco-friendly paints for both style and wellness.
        Bold Accents and Metallics: While soft neutrals like beige and greige provide a timeless base, designers are adding depth with striking accents. Deep Charcoal Gray and Emerald Green accent walls, complemented by warm metallics like Copper and Brass, are perfect for creating sophisticated contrast and elegance.
        Dynamic Color Combinations: The latest trends play with visual balance through two-tone walls and vibrant additions. Muted pastels are being energized with pops of color from cheerful sunset hues, bringing positivity to any space.
      `,
    },
    {
      id: 2,
      title: "DIY Painting Tips for a Perfect Finish",
      description:
        "Simple hacks and techniques to help you achieve professional-level results at home.",
      image: "/images/blog-2.jpg",
      content: `
        Always prep your wall by cleaning dust and patching holes before you begin. Use painter’s tape for sharp edges and clean lines. Apply primer before paint to increase durability and ensure even coverage. Seal the finish with a protective coat if the surface is in a high-traffic area.  
        Remember: two thin coats always look better than one thick coat. Choose high-quality brushes and rollers for a smoother finish and less paint wastage. Work from top to bottom to avoid drip marks and uneven patches.  
        Allow each coat to dry fully before applying the next for long-lasting results. Don’t forget proper ventilation while painting to help the paint cure faster and keep the space fresh. Test colors on a small wall patch before committing to ensure they look right in your lighting.
      `,
    },
    {
      id: 3,
      title: "How to Maintain Exterior Paint During Monsoons",
      description:
        "Protect your walls from rain and humidity with these expert maintenance tips.",
      image: "/images/blog-3.jpg",
      content: `
        Monsoon rains can damage paint if not properly maintained.Regularly check walls and ceilings for cracks, peeling, or leakage.Applying a clear protective or weatherproof coating can further enhance paint longevity. Use waterproof exterior paints to protect surfaces from moisture and dampness.Recoat every 4-5 years to maintain durability and fresh appearance.      
        Ensure proper drainage around your home to prevent water accumulation near walls. Clean gutters and downspouts to avoid water seepage that can affect painted surfaces.Inspect window frames, doors, and joints for water ingress and seal them as needed.Consider using anti-fungal or mold-resistant paints in high-humidity areas.     
      `,
    },
  ];

  const galleryImages = [
    "/images/paint-1.jpg",
    "/images/paint-2.jpg",
    "/images/paint-3.jpg",
    "/images/paint-4.jpg",
    "/images/paint-5.jpg",
    "/images/paint-6.jpg",
  ];

  // Use painting placeholder image for details section
  const paintingImageUrl = "https://placehold.co/600x400?text=Painting+Image";


  return (
    <div className="container my-5">
      {/* Paint Image Gallery */}
      <div className="row g-3 mb-5">
        {galleryImages.map((img, index) => (
          <div key={index} className="col-6 col-md-4 col-lg-2">
            <div className="overflow-hidden rounded shadow-sm">
              <img
                src={img}
                alt={`Paint sample ${index + 1}`}
                className="img-fluid w-100 h-100"
                style={{
                  height: "120px",
                  objectFit: "cover",
                  transition: "transform 0.4s ease",
                }}
                onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
                onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Blog Section */}
      <h2 className="fw-bold text-center mb-4">Blog & Resources</h2>
      <p className="text-muted fs-5 text-center mb-5">
        Painting tips, maintenance guides, and the latest color trends to inspire your next project.
      </p>

      {/* Blog Grid */}
      <div className="row g-4">
        {blogPosts.map((post) => (
          <div key={post.id} className="col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0">
              <img
                src={post.image}
                className="card-img-top"
                alt={post.title}
                style={{ height: "180px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold">{post.title}</h5>
                <p className="card-text text-muted">{post.description}</p>
                <button
                  className="btn btn-outline-primary mt-auto"
                  onClick={() =>
                    setSelectedPost(selectedPost?.id === post.id ? null : post)
                  }
                >
                  {selectedPost?.id === post.id ? "Hide Details" : "Read More"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Blog Details Section with Alternating Image & Text */}
      {selectedPost && (
        <div className="mt-5 p-4 shadow-sm border rounded bg-light">
          <h3 className="fw-bold mb-5 text-center">{selectedPost.title}</h3>

          {selectedPost.content
            .trim()
            .split("\n")
            .filter((p) => p.trim() !== "")
            .map((para, index) => (
              <div key={index} className="row align-items-center mb-5">
                {index % 2 === 0 ? (
                  <>
                    {/* Left: Text */}
                    <div className="col-md-6">
                      <p className="text-muted fs-5 mx-5">{para}</p>
                    </div>
                    {/* Right: Placeholder Painting Image */}
                    <div className="col-md-6">
                      <img
                        src={paintingImageUrl}
                        alt="Painting art"
                        className="img-fluid rounded shadow-sm"
                        style={{
                          objectFit: "cover",
                          width: "80%",
                          height: "200px",
                          marginLeft: "30px",
                        }}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    {/* Left: Placeholder Painting Image */}
                    <div className="col-md-6">
                      <img
                        src={paintingImageUrl}
                        alt="Painting art"
                        className="img-fluid rounded shadow-sm"
                        style={{
                          objectFit: "cover",
                          width: "80%",
                          height: "200px",
                          margin: "0px 30px",
                        }}
                      />
                    </div>
                    {/* Right: Text */}
                    <div className="col-md-6">
                      <p className="text-muted fs-5 mx-5">{para}</p>
                    </div>
                  </>
                )}
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

export default Blog;
