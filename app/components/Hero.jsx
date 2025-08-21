import Container from "./Container";
import Image from "next/image";
import heroImg from "@/assets/hero-img.jpg"; // ✅ import image

export default function Hero() {
  return (
    <div className="bg-base-200 py-16">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-center min-h-[calc(100vh-64px)] gap-10">
          {/* Left Content */}
          <div className="flex-1 space-y-6 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold">
              Welcome to <span className="text-primary">ecom</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Discover the best products at unbeatable prices. Shop now and
              experience seamless shopping with our secure and user-friendly
              platform.
            </p>
            <div className="flex gap-4 justify-center md:justify-start">
              <button className="btn btn-primary">Shop Now</button>
              <button className="btn btn-outline">Learn More</button>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex-1 flex justify-center">
            <Image
              src={heroImg} // ✅ using imported image
              alt="Hero Banner"
              width={500}
              height={400}
              className="rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </Container>
    </div>
  );
}
