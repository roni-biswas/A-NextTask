import HomePage from "./Home/page";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HomePage />

      {/* Hero Section */}
      <section className="hero min-h-[90vh] bg-base-200">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <img
            src="https://placehold.co/500x300"
            className="max-w-sm rounded-lg shadow-2xl"
            alt="Hero"
          />
          <div>
            <h1 className="text-5xl font-bold">Welcome to MyBrand</h1>
            <p className="py-6">
              Build stunning web apps with Next.js, Tailwind CSS, and daisyUI.
              Fast, responsive, and customizable.
            </p>
            <button className="btn btn-primary">Get Started</button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 px-6 bg-base-100">
        <h2 className="text-4xl font-bold text-center mb-12">Features</h2>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="card bg-base-200 shadow p-6 text-center">
            <h3 className="text-xl font-semibold mb-2">⚡ Fast Development</h3>
            <p>
              Use Next.js and daisyUI to build quickly with ready-made
              components.
            </p>
          </div>
          <div className="card bg-base-200 shadow p-6 text-center">
            <h3 className="text-xl font-semibold mb-2">🎨 Modern Design</h3>
            <p>
              Tailwind + daisyUI gives you sleek, responsive UI out of the box.
            </p>
          </div>
          <div className="card bg-base-200 shadow p-6 text-center">
            <h3 className="text-xl font-semibold mb-2">🌙 Themeable</h3>
            <p>Easily switch between light, dark, and custom themes.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-6 bg-base-200">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">About Us</h2>
          <p>
            MyBrand is a modern platform built with Next.js, Tailwind, and
            daisyUI. Our mission is to help developers create beautiful web apps
            with ease and flexibility.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-6 bg-base-100">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Get in Touch</h2>
          <p className="mb-6">Have questions? Reach out to us anytime.</p>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="input input-bordered w-full"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="input input-bordered w-full"
            />
            <textarea
              placeholder="Message"
              className="textarea textarea-bordered w-full"
            ></textarea>
            <button type="submit" className="btn btn-primary w-full">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer footer-center p-6 bg-base-200 text-base-content">
        <aside>
          <p>© {new Date().getFullYear()} MyBrand. All rights reserved.</p>
        </aside>
      </footer>
    </main>
  );
}
