// src/pages/Products.jsx
import React from "react";
import { motion } from "framer-motion";
import ProductHero from "../components/ProductHero";
import FeaturedProducts from "../components/FeaturedProduct";
import { Link } from "react-router-dom";

const colors = {
  primary: "#00B4D8",
  secondary: "#0077B6",
  accent: "#90E0EF",
  dark: "#001B33",
  white: "#FFFFFF",
};

const Products = () => {
  return (
    <>
      <ProductHero />
      <FeaturedProducts />
      <section className="relative bg-[#001B33] text-white py-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#003B5C]/70 via-[#001B33] to-[#003B5C]/70 opacity-90"></div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <motion.h3
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-3xl md:text-4xl font-semibold mb-6 leading-tight"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Ready to Upgrade Your Water Experience?
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="text-[#E0F7FA]/80 text-base md:text-lg mb-10"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Let us guide you to the perfect RO system tailored to your needs — with
            unmatched design, smart technology, and a commitment to sustainability.
          </motion.p>

          <div className="flex justify-center gap-4 flex-wrap">
            <Link
              to="/contact"
              className="px-8 py-3 bg-gradient-to-r from-[#00B4D8] via-[#48CAE4] to-[#90E0EF] text-white font-semibold rounded-full shadow-lg hover:scale-105 hover:shadow-[#00B4D8]/60 transition-all duration-300"
            >
              Talk to Our Experts
            </Link>
           
          </div>
        </div>
      </section>
    </>
  );
};

export default Products;
