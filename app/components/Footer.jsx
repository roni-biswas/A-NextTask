import Link from "next/link";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="bg-base-200 text-base-content py-10 mt-12">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: Logo / Brand */}
          <div>
            <h2 className="text-2xl font-bold ">
              <span className="text-primary">E</span>Com
            </h2>
            <p className="mt-2 text-sm">
              Your trusted e-commerce platform for modern products and services.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-primary">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-primary">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-primary">
                  Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Contact</h3>
            <p>Email: support@ecom.com</p>
            <p>Phone: +123 456 789</p>
            <div className="mt-3 flex space-x-4">
              <Link href="#">
                <span className="hover:text-primary">Facebook</span>
              </Link>
              <Link href="#">
                <span className="hover:text-primary">Twitter</span>
              </Link>
              <Link href="#">
                <span className="hover:text-primary">LinkedIn</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-base-300 mt-8 pt-4 text-center text-sm">
          © {new Date().getFullYear()} ecom. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
