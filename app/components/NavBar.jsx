"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Container from "./Container";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-base-100 shadow-md" : "bg-transparent"
      }`}
    >
      <Container>
        <div className="navbar px-0">
          {/* Left - Brand */}
          <div className="flex-1">
            <Link href="/" className="normal-case text-xl font-bold">
              <span className="text-primary">E</span>Com
            </Link>
          </div>

          {/* Right - Nav links (desktop) */}
          <div className="hidden md:flex gap-4 items-center">
            <Link href="/" className="btn btn-ghost">
              Home
            </Link>
            <Link href="/products" className="btn btn-ghost">
              Products
            </Link>
            <Link href="/login" className="btn btn-primary">
              Login
            </Link>
            <ThemeToggle />
          </div>

          {/* Mobile menu */}
          <div className="md:hidden flex-none">
            <div className="dropdown dropdown-end">
              <label
                tabIndex={0}
                className="btn btn-ghost hover:bg-transparent hover:border-transparent hover:shadow-none"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </label>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-40"
              >
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/products">Products</Link>
                </li>
                <li>
                  <Link href="/login">Login</Link>
                </li>
                <li>
                  <ThemeToggle />
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
