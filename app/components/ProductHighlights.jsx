"use client";

import Container from "./Container";
import Image from "next/image";
import product1 from "@/assets/product1.jpg";
import product2 from "@/assets/product2.jpg";
import product3 from "@/assets/product3.jpg";
import product4 from "@/assets/product4.jpg";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "High-quality sound and noise cancellation.",
    price: "$99",
    image: product1,
  },
  {
    id: 2,
    name: "Smart Watch",
    description: "Track your fitness and notifications in style.",
    price: "$149",
    image: product2,
  },
  {
    id: 3,
    name: "Portable Speaker",
    description: "Loud, clear, and long-lasting battery.",
    price: "$79",
    image: product3,
  },
  {
    id: 4,
    name: "Gaming Mouse",
    description: "Precision and speed for competitive gaming.",
    price: "$59",
    image: product4,
  },
];

export default function ProductHighlights() {
  return (
    <section className="py-20 bg-base-100">
      <Container>
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Featured Products</h2>
          <p className="text-gray-600 mt-2">
            Check out some of our top-selling items
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="card bg-base-200 shadow-lg rounded-lg overflow-hidden"
            >
              <div className="relative w-full h-48">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="card-body">
                <h3 className="card-title">{product.name}</h3>
                <p className="text-gray-600">{product.description}</p>
                <div className="flex justify-between items-center mt-4">
                  <span className="font-bold text-lg">{product.price}</span>
                  <button className="btn btn-sm btn-primary">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
