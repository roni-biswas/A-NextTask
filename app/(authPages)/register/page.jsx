"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";

export default function Register() {
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    // Here you would normally send data to your backend to create user
    // For demo, we just redirect to login
    try {
      // example: await fetch("/api/register", { method: "POST", body: JSON.stringify({name,email,password}) })

      alert(`User ${name} registered successfully!`);
      signIn("credentials", { email, password, callbackUrl: "/products" });
    } catch (error) {
      console.error(error);
      alert("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="card bg-base-100 w-full max-w-sm shadow-2xl">
        <div className="text-center mt-6">
          <h1 className="text-3xl font-bold">Register</h1>
        </div>

        <form onSubmit={handleRegister} className="card-body">
          <label className="label">Name</label>
          <input
            name="name"
            type="text"
            placeholder="Your Name"
            className="input input-bordered w-full"
            required
          />

          <label className="label">Email</label>
          <input
            name="email"
            type="email"
            placeholder="Your Email"
            className="input input-bordered w-full"
            required
          />

          <label className="label">Password</label>
          <input
            name="password"
            type="password"
            placeholder="Password"
            className="input input-bordered w-full"
            required
          />

          <button
            type="submit"
            className="btn btn-primary mt-4 w-full"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="px-6 pb-6 text-center text-sm">
          Already have an account?{" "}
          <Link href="/login" className="link link-hover text-blue-500">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
