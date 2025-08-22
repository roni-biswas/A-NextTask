"use client";
import Link from "next/link";
import Container from "../components/Container";

const products = [
  {
    id: 1,
    name: "Smartphone X",
    description: "High-performance smartphone with modern design.",
    price: "$799",
  },
  {
    id: 2,
    name: "Wireless Headphones",
    description: "Noise-cancelling headphones with deep bass.",
    price: "$199",
  },
  {
    id: 3,
    name: "Gaming Laptop",
    description: "Powerful laptop for gaming and productivity.",
    price: "$1499",
  },
  {
    id: 4,
    name: "Smartwatch Pro",
    description: "Track your health and stay connected on the go.",
    price: "$299",
  },
  {
    id: 5,
    name: "4K Monitor",
    description: "Ultra HD display with vibrant colors.",
    price: "$499",
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    description: "Portable speaker with crystal-clear sound.",
    price: "$149",
  },
  {
    id: 7,
    name: "Tablet Air",
    description: "Lightweight tablet with powerful performance.",
    price: "$599",
  },
  {
    id: 8,
    name: "Wireless Mouse",
    description: "Ergonomic design with smooth precision.",
    price: "$49",
  },
];

export default function ProductsPage() {
  return (
    <>
      {/* Static PageHero Section */}
      <div className="py-20 text-center ">
        <h1 className="text-4xl font-bold mb-4">Explore Our Products</h1>
        <p className="text-lg max-w-2xl mx-auto">
          Discover the latest technology and gadgets designed to make your life
          easier and more enjoyable.
        </p>
      </div>

      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition"
            >
              <div className="card-body">
                <h2 className="card-title">{product.name}</h2>
                <p>{product.description}</p>
                <p className="font-bold text-lg">{product.price}</p>
                <div className="card-actions justify-end">
                  <Link
                    href={`/products/${product.id}`}
                    className="btn btn-primary"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
