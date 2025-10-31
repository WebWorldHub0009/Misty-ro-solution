// src/components/ProductHero.jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import bg from "../assets/home/herom2.jpg"; // your misty water background

const colors = {
  primary: "#00B4D8",
  secondary: "#0077B6",
  accent: "#90E0EF",
  white: "#FFFFFF",
  dark: "#001B33",
};

export default function ProductHero() {
  return (
    <section className="relative w-full min-h-[80vh] flex items-center justify-center md:justify-start overflow-hidden font-[Poppins]">
      {/* Background Image */}
      <motion.img
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        src={bg}
        alt="Misty RO Background"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Overlay Layer */}
      <div className="absolute inset-0 bg-black/40 z-[1]" />

      {/* Floating Bubbles */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-20 left-10 sm:left-16 w-10 h-10 sm:w-16 sm:h-16 bg-[#00B4D8]/25 rounded-full blur-2xl"
      ></motion.div>
      <motion.div
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 9, repeat: Infinity, delay: 1 }}
        className="absolute bottom-16 sm:bottom-24 left-20 sm:left-40 w-16 h-16 sm:w-24 sm:h-24 bg-[#90E0EF]/20 rounded-full blur-3xl"
      ></motion.div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative z-[5] w-full max-w-5xl px-5 sm:px-8 md:px-16 text-center md:text-left"
      >
        {/* Tagline */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="inline-block mb-4 sm:mb-5 px-6 sm:px-8 py-2 text-xs sm:text-sm uppercase tracking-[3px] rounded-full backdrop-blur-md shadow-lg border border-[#90E0EF]/50"
          style={{
            color: colors.accent,
            backgroundColor: "rgba(0,180,216,0.1)",
          }}
        >
          The Future of Water Purity
        </motion.span>

        {/* Title */}
        <h1
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-3 sm:mb-4 text-white drop-shadow-[0_0_20px_rgba(0,180,216,0.4)]"
        >
          Discover{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00B4D8] via-[#48CAE4] to-[#90E0EF] animate-textShine font-extrabold">
            Misty RO Solution
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-[#E0F7FA]/90 max-w-2xl mx-auto md:mx-0 mb-8 sm:mb-10 text-sm sm:text-base md:text-lg leading-relaxed">
          Where{" "}
          <span className="text-[#90E0EF] font-semibold">purity</span> meets{" "}
          <span className="text-[#00B4D8] font-semibold">innovation</span>.  
          We craft advanced RO systems that redefine clean water — efficient, elegant,  
          and engineered for a healthier tomorrow.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <Link
            to="/services"
            className="px-6 sm:px-8 py-3 border-2 border-[#00B4D8] text-[#00B4D8] font-semibold rounded-full hover:bg-[#00B4D8] hover:text-white transition-all duration-300 shadow-md hover:shadow-[#00B4D8]/50 hover:scale-105 text-sm sm:text-base"
          >
            Explore Products
          </Link>
          <Link
            to="/contact"
            className="px-6 sm:px-8 py-3 bg-gradient-to-r from-[#00B4D8] via-[#48CAE4] to-[#90E0EF] text-white font-semibold rounded-full shadow-lg hover:scale-105 hover:shadow-[#00B4D8]/60 transition-all duration-300 text-sm sm:text-base"
          >
            Get in Touch
          </Link>
        </div>
      </motion.div>

      {/* Text Shine Animation */}
      <style>
        {`
          @keyframes textShine {
            0% { background-position: 0% 50%; }
            100% { background-position: 200% 50%; }
          }
          .animate-textShine {
            background-size: 200% auto;
            animation: textShine 5s linear infinite;
          }
        `}
      </style>
    </section>
  );
}
