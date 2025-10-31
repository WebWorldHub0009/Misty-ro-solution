// src/components/CertificateHero.jsx
import React from "react";
import { motion } from "framer-motion";
import certBg from "../assets/home/c.jpg"; // replace with your certificate background image

const colors = {
  deepBlue: "#002D62",
  aqua: "#00B4D8",
  cyan: "#48CAE4",
  light: "#CAF0F8",
  white: "#FFFFFF",
};

export default function CertificateHero() {
  return (
    <section className="relative w-full h-[85vh] sm:h-[90vh] flex items-center justify-center overflow-hidden bg-[#002D62]">
      {/* Background Image */}
      <img
        src={certBg}
        alt="Misty RO Certificates"
        className="absolute inset-0 w-full h-full object-cover object-center scale-105 animate-[pulse_10s_ease-in-out_infinite]"
      />

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#001933]/95 via-[#002D62]/80 to-transparent"></div>

      {/* Floating Aqua Bubbles */}
      <div className="absolute top-10 left-10 w-14 h-14 bg-[#00B4D8]/25 rounded-full blur-2xl animate-bounce-slow"></div>
      <div className="absolute bottom-20 right-16 w-20 h-20 bg-[#48CAE4]/20 rounded-full blur-3xl animate-float-slow"></div>
      <div className="absolute bottom-10 left-1/3 w-16 h-16 bg-[#00B4D8]/15 rounded-full blur-2xl animate-float-slow-delayed"></div>

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 max-w-5xl px-6 md:px-12 lg:px-20 text-center"
      >
        {/* Badge */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="inline-block mb-5 px-6 py-2 text-xs sm:text-sm uppercase tracking-[3px] rounded-full shadow-md backdrop-blur-md"
          style={{
            backgroundColor: `${colors.aqua}30`,
            color: colors.light,
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          Certified Purity • Quality Assurance • Trust
        </motion.span>

        {/* Heading */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-4 text-white drop-shadow-lg"
          style={{
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          Our{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B4D8] via-[#48CAE4] to-[#90E0EF] animate-textShine">
            Certificates
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl mx-auto text-[#E0F7FA]/90 mb-8"
          style={{
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          Misty RO Solution holds{" "}
          <span className="text-[#48CAE4] font-semibold">industry-recognized certifications</span>{" "}
          that validate our commitment to{" "}
          <span className="text-white font-medium">quality, innovation, and safety</span>.  
          Every certification ensures that our purification systems meet global standards of 
          <span className="text-[#00B4D8] font-semibold"> excellence & trust</span>.
        </p>

        {/* CTA Button */}
        <motion.a
          href="#certificates"
          whileHover={{ scale: 1.05 }}
          className="inline-block px-8 py-3 rounded-full shadow-lg transition-all duration-300 hover:shadow-xl"
          style={{
            background: `linear-gradient(135deg, ${colors.aqua}, ${colors.cyan})`,
            color: colors.white,
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          View Certificates
        </motion.a>
      </motion.div>

      {/* Animations */}
      <style>
        {`
          @keyframes float-slow {
            0%, 100% { transform: translateY(0); opacity: 0.8; }
            50% { transform: translateY(-20px); opacity: 1; }
          }
          @keyframes float-slow-delayed {
            0%, 100% { transform: translateY(0); opacity: 0.6; }
            50% { transform: translateY(-15px); opacity: 1; }
          }
          @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          @keyframes textShine {
            0% { background-position: 0% 50%; }
            100% { background-position: 200% 50%; }
          }
          .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
          .animate-float-slow-delayed { animation: float-slow-delayed 8s ease-in-out infinite; }
          .animate-bounce-slow { animation: bounce-slow 10s ease-in-out infinite; }
          .animate-textShine {
            background-size: 200% auto;
            animation: textShine 4s linear infinite;
          }
        `}
      </style>
    </section>
  );
}
