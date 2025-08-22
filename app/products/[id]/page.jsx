import Container from "@/app/components/Container";
import products from "@/data/products.json"; // mock data file
import Image from "next/image";
import Link from "next/link";

export default function ProductDetails({ params }) {
  const { id } = params;
  const product = products.find((p) => p.id.toString() === id);

  if (!product) {
    return (
      <Container>
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold">Product not found</h2>
          <Link href="/products" className="btn btn-primary mt-4">
            Back to Products
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="py-16">
        {/* Static Page Hero */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Product Details</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Learn more about {product.name}
          </p>
        </div>

        {/* Product Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <Image
              src={product.image}
              alt={product.name}
              width={500}
              height={500}
              className="rounded-xl shadow-lg"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4">{product.name}</h2>
            <p className="text-lg mb-4">{product.description}</p>
            <p className="text-2xl font-semibold mb-6">${product.price}</p>
            <button className="btn btn-primary">Buy Now</button>
          </div>
        </div>
      </div>
    </Container>
  );
}
