import ProductCard from "../components/ProductCard";
import React from "react";

const products = [
  {
    id: 1,
    name: "Pro Paint Brush",
    brand: "Your ultimate partner for a flawless finish on every project",
    price: "$12.50",
    image: "/images/brush-set.jpg",
  },
  {
    id: 2,
    name: "Roller Kit",
    brand: "Engineered for a professional, streak-free finish every time.",
    price: "$18.00",
    image: "/images/roller-kit.jpg",
  },
  {
    id: 3,
    name: "Painter's Palette",
    brand: "ArtCraft Ignite your creativity with the perfect tools for every artistic vision.",
    price: "$9.99",
    image: "/images/palette.jpg",
  },
  {
    id: 4,
    name: "Artist Brush Pack",
    brand: "FineLin  For precision and detail that brings every artistic vision to life.",
    price: "$14.99",
    image: "/images/artist-brush.jpg",
  },
  {
    id: 5,
    name: "Detailing Mini Rollers",
    brand: "Master every corner and edge with flawless precision.",
    price: "$10.99",
    image: "/images/mini-rollers.jpg",
  },
  {
    id: 6,
    name: "Industrial Spray Gun",
    brand: "Deliver an impeccable finish with industrial-grade precision and power.",
    price: "$89.99",
    image: "/images/spray-gun.jpg",
  },
  {
    id: 7,
    name: "Painter's Tape Pack",
    brand: "Flawless protection for perfect, clean lines.",
    price: "$6.50",
    image: "/images/painters-tape.jpg",
  },
  {
    id: 8,
    name: "Paint Mixing Tray",
    brand: " Perfect consistency, every single time.",
    price: "$7.99",
    image: "/images/mixing-tray.jpg",
  },
  {
    id: 9,
    name: "Drop Cloth Sheets",
    brand: "Professional protection for floors and furniture, guaranteed.",
    price: "$15.00",
    image: "/images/drop-cloth.jpg",
  },
  {
    id: 10,
    name: "Paint Thinner (1L)",
    brand: "Achieve the perfect consistency for any paint, every time.",
    price: "$8.50",
    image: "/images/thinner.jpg",
  },
  {
    id: 11,
    name: "Stencil Flower Pack",
    brand: " Unleash your creativity with unique stencils and custom patterns.",
    price: "$11.25",
    image: "/images/flower-stencil.jpg",
  },
  {
    id: 12,
    name: "Paint Tray Set",
    brand: " Effortless painting with a flawless, even finish every time.",
    price: "$13.00",
    image: "/images/paint-tray.jpg",
  },
  {
    id: 13,
    name: "Safety Gloves",
    brand: " Maximum protection and a firm grip for every painting task.",
    price: "$5.50",
    image: "/images/safety-gloves.jpg",
  },
  {
    id: 14,
    name: "Protective Mask",
    brand: " Breathe easy with advanced protection from dust and fumes.",
    price: "$4.99",
    image: "/images/protective-mask.jpg",
  },
  {
    id: 15,
    name: "Painter's Ladder (6ft)",
    brand: " Secure, stable, and reliable access for all your high-reach jobs.",
    price: "$45.00",
    image: "/images/painters-ladder.jpg",
  },
  {
    id: 16,
    name: "Paint Strainer Set",
    brand: " Ensure a smooth, clean finish by straining out impurities.",
    price: "$6.99",
    image: "/images/paint-strainer.jpg",
  },
  {
    id: 17,
    name: "Wire Brush Cleaner",
    brand: " Keep your tools in top condition with powerful cleaning solutions.",
    price: "$3.50",
    image: "/images/wire-brush.jpg",
  },
  {
    id: 18,
    name: "Extension Pole for Rollers",
    brand: " Extend your reach for quick and efficient painting on high walls and ceilings.",
    price: "$19.00",
    image: "/images/extension-pole.jpg",
  },
  {
    id: 19,
    name: "Paint Mixing Sticks (Pack of 10)",
    brand: " Achieve perfect paint consistency with reliable mixing sticks.",
    price: "$2.99",
    image: "/images/mixing-sticks.jpg",
  },
  {
    id: 20,
    name: "Painter's Apron",
    brand: " Stay clean and professional with durable, protective wear.",
    price: "$9.50",
    image: "/images/apron.jpg",
  },
];

export default function Products({ addToCart }) {
  return (
    <div className="container mt-4">
      <h3 className="mb-3">Products</h3>
      <div className="row g-4">
        {products.map((p) => (
          <div key={p.id} className="col-md-3">
            <ProductCard product={p} addToCart={addToCart} />
          </div>
        ))}
      </div>
    </div>
  );
}