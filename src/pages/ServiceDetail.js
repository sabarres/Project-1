import { useParams, Link } from "react-router-dom";

const servedata = [
  {
    id: "home-painting",
    title: "Home Painting",
    description:
      "Transform your living space with premium-quality interior and exterior painting tailored to your style.We offer comprehensive painting solutions that go beyond a simple coat of paint. Our premium-quality interior and exterior paints are specifically chosen to match your personal style and preferences, ensuring a stunning and durable finish. Whether you're looking to refresh a single room or completely revitalize your home's facade, our expert services are meticulously tailored to your unique living space. We handle every step of the process with care, from the initial color consultation to the final brushstroke, to create a beautiful and long-lasting transformation.",
    image: "/images/post-1.png",
    rating: 4, // out of 5
    highlights: [
      "Premium interior & exterior paints",
      "Professional painters",
      "Dust-free process",
      "Long-lasting finish",
    ],
  },
  {
    id: "office-painting",
    title: "Office & Commercial Painting",
    description:
      "Professional painting services for offices, shops, and commercial spaces with quick turnaround times.We specialize in professional painting services for businesses of all sizes, including offices, retail shops, and other commercial spaces. We understand the importance of your business operations, which is why we guarantee quick turnaround times and flexible scheduling to minimize disruption. Our team works efficiently to deliver a high-quality, durable finish that not only enhances the aesthetic appeal of your space but also reflects your brand's professionalism.",
    image: "/images/post-2.png",
    rating: 3, // out of 5
    highlights: [
      "Fast turnaround",
      "Minimal business disruption",
      "Eco-friendly paints available",
      "Customized packages",
    ],
  },
   {
    id: "warranty-support",
    title: "Warranty & Support",
    description:
      "Enjoy peace of mind with our service warranty and dedicated customer support for your projects.Your investment deserves protection, and our comprehensive service warranty is designed to do just that. It's a testament to our commitment to excellence, providing you with long-term assurance against unforeseen issues. But our support doesn't stop there. We provide dedicated customer support, meaning you'll have a direct line to a team of experts who understand your project inside and out. We're here to offer prompt solutions, answer your questions, and guide you through every step, ensuring you have a seamless and stress-free experience long after your project is complete.",
    image: "/images/post-3.png",
    rating: 5, // out of 5
    highlights: [
      "Comprehensive service warranty",
      "Dedicated customer support",
      "Peace of mind guarantee",
      "Post-project assistance",
    ],
  },
  {
    id: "interior-painting",
    title: "Interior Painting",
    description:
      "Smooth finish painting for walls, ceilings, and trims that give your home a fresh look.Give your home the update it deserves. Our painting services deliver a perfectly smooth finish that eliminates imperfections, leaving your walls, ceilings, and trims looking crisp and clean. This attention to detail creates a vibrant and inviting atmosphere, giving your home that fresh, polished look you'll love coming back to.",
    image: "/images/post-4.png",
    rating: 4, // out of 5
    highlights: [
      "Smooth wall and ceiling finish",
      "Detailed trim and woodwork painting",
      "Vast color selection",
      "Quick and clean execution",
    ],
  },
  {
    id: "exterior-painting",
    title: "Exterior Painting",
    description:
      "Weatherproof and durable painting solutions to protect and beautify building exteriors Our exterior painting service utilizes advanced, high-performance coatings designed for maximum resilience. These weatherproof and durable solutions provide a robust, flexible film that moves with the building's surface, preventing hairline cracks and peeling. With enhanced UV protection and superior resistance to mold and mildew, our paints not only beautify your building's exterior but also provide a powerful shield against environmental wear and tear, reducing the need for costly maintenance and repainting.",
    image: "/images/post-5.png",
    rating: 4, // out of 5
    highlights: [
      "Weatherproof and durable paints",
      "Protection from the elements",
      "Curb appeal enhancement",
      "Surface preparation included",
    ],
  },
  {
    id: "woodmetal-painting",
    title: "Wood & Metal Painting",
    description:
      "Protect and enhance doors, windows, grills, and furniture with our wood and metal painting services Give your home's most-used surfaces a professional touch with our specialized wood and metal painting services. We expertly protect and revitalize everything from doors and windows to grills and furniture, using high-quality paints and meticulous techniques to ensure a durable and beautiful finish. This service not only enhances the aesthetic appeal of your home's key features but also provides a long-lasting protective barrier against wear and tear, rust, and moisture, extending the life of your valuable assets and giving your entire space a refreshed and cohesive look.",
    image: "/images/post-3.png",
    rating: 3, // out of 5
    highlights: [
      "Rust and corrosion protection",
      "Furniture and woodwork refinishing",
      "Custom color matching",
      "High-durability coatings",
    ],
  },
  {
    id: "texturedesigner-walls",
    title: "Texture & Designer Walls",
    description:
      "Add creativity to your interiors with custom textures, patterns, and artistic wall designs.Bring your unique vision to life and transform your interiors from ordinary to extraordinary. Our custom painting services go beyond a simple coat of color, allowing you to add creativity and personality to your space with bespoke textures, intricate patterns, and stunning artistic wall designs. Whether you dream of a subtle, sophisticated texture or a bold, hand-painted mural, we collaborate with you to create a one-of-a-kind statement that reflects your style and makes your home truly yours.",
    image: "/images/post-2.png",
    rating: 2, // out of 5
    highlights: [
      "Unique texture finishes",
      "Custom artistic patterns",
      "Feature and accent walls",
      "Expert design consultation",
    ],
  },
  {
    id: "eco-friendly-painting",
    title: "Eco-Friendly Painting",
    description:
      "Choose from sustainable, low-VOC paints that are safe for your family and the environment.Prioritize the well-being of your loved ones and the planet with our commitment to healthier painting solutions. We offer a curated selection of sustainable, low-VOC (Volatile Organic Compounds) paints that significantly reduce harmful fumes and chemicals, ensuring a safer indoor environment. This conscious choice protects your family's health during and after the painting process while also contributing to a healthier environment, giving you a beautifully painted space you can feel good about.",
    image: "/images/post-1.png",
    rating: 4, // out of 5
    highlights: [
      "Sustainable and low-VOC paints",
      "Safe for family and pets",
      "Odor-free painting process",
      "Environmentally conscious solutions",
    ],
  },
  {
    id: "industrial-warehouse-painting",
    title: "Industrial & Warehouse Painting",
    description:
      "Durable coating solutions for factories, warehouses, and large-scale industrial facilities.We provide specialized and highly durable coating solutions designed to meet the rigorous demands of industrial environments. Our robust coatings are formulated to protect the floors, walls, and structures of factories, warehouses, and large-scale industrial facilities from a host of challenges, including heavy machinery traffic, chemical spills, abrasion, and corrosion. By applying these high-performance coatings, we not only enhance the longevity and safety of your assets but also contribute to a cleaner, more organized, and efficient operational space.",
      image: "/images/post-4.png",
      rating: 3, // out of 5
    highlights: [
      "Heavy-duty industrial coatings",
      "Fast, large-scale project completion",
      "Safety and compliance focus",
      "Minimal disruption to operations",
    ],
  },
  {
    id: "wallpreparation-cleaning",
    title: "Wall Preparation & Cleaning",
    description:
      "Surface cleaning, sanding, and priming to ensure a smooth and long-lasting paint finish.Ensure a flawless and durable paint job with our meticulous surface preparation services. We go beyond the visible by performing a thorough cleaning to remove dirt and grime, precise sanding to create a perfectly smooth canvas, and expert priming to ensure optimal paint adhesion. This essential three-step process is the secret to a long-lasting and beautiful finish, preventing issues like peeling and cracking and guaranteeing your new paint looks its best for years to come.",
    image: "/images/post-5.png",
    rating: 3, // out of 5
    highlights: [
      "Thorough surface cleaning",
      "Sanding and smoothing",
      "Primer application for best results",
      "Crack and hole filling",
    ],
  },
  {
    id: "waterproofing-solutions",
    title: "Waterproofing Solutions",
    description:
      "Protect walls and ceilings from dampness, seepage, and leaks with advanced waterproof coatings.Ensure the longevity of your home's structure with our advanced waterproofing solutions for walls and ceilings. Our specialized coatings form an impenetrable barrier, effectively protecting your interiors from the damaging effects of dampness, seepage, and leaks. This proactive and durable defense not only preserves the beauty of your paint and plaster but also safeguards your property from potential structural damage and the growth of mold and mildew, giving you lasting peace of mind.",
    image: "/images/post-1.png",
    rating: 2, // out of 5
    highlights: [
      "Protection from dampness and leaks",
      "Advanced waterproof coatings",
      "Seepage and mold prevention",
      "Long-term structural protection",
    ],
  },
];

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const service = servedata.find((s) => s.id === serviceId);

  if (!service) {
    return (
      <div className="container my-5 text-center">
        <h2>Service Not Found</h2>
        <p>Sorry, the service you are looking for does not exist.</p>
      </div>
    );
  }

  return (
   <div className="container my-5">
  {/* Service Title */}
  <h2 className="fw-bold mb-1 text-primary">{service.title}</h2>

  {/* Rating */}
  <div className="mb-3">
    {[...Array(5)].map((_, i) => (
      <span
        key={i}
        className={i < service.rating ? "text-warning" : "text-muted"}
        style={{ fontSize: "1.2rem" }}
      >
        ★
      </span>
    ))}
    <span className="ms-2 text-muted">({service.rating}/5)</span>
  </div>

  {/* Image & Description */}
  <div className="d-flex align-items-start mb-4">
    <img
      src={service.image}
      alt={service.title}
      className="img-fluid rounded shadow me-4"
      style={{ maxWidth: "400px", objectFit: "cover" }}
    />
    <p className="fs-5 text-muted">{service.description}</p>
  </div>

  {/* Highlights Section */}
  {service.highlights && service.highlights.length > 0 && (
    <div className="mb-4">
      <h4 className="fw-bold mb-3">Why Choose This Service?</h4>
      <ul className="list-group list-group-flush">
        {service.highlights.map((point, index) => (
          <li key={index} className="list-group-item">
            ✅ {point}
          </li>
        ))}
      </ul>
    </div>
  )}

  {/* Book Now Button */}
  <div className="text-center mt-4">
    <Link
      to={`/contact?service=${encodeURIComponent(service.title)}`}
      className="btn btn-primary btn-lg px-5"
    >
      Book This Service
    </Link>
  </div>
</div>


  );
}
