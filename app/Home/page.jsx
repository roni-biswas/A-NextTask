import React from "react";
import NavBar from "../components/NavBar";
import Hero from "../components/Hero";
import ProductHighlights from "../components/ProductHighlights";
import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <>
      <NavBar />
      <Hero />
      <ProductHighlights />
      <Footer />
    </>
  );
};

export default HomePage;
