import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import bg from "../assets/home/herom1.jpg"; // Use a water or RO-related background image

// Misty RO Solution Premium Aqua Theme
const colors = {
  deepBlue: "#002D62",
  aqua: "#00B4D8",
  cyan: "#48CAE4",
  light: "#CAF0F8",
  white: "#FFFFFF",
};

export default function AboutHero() {
  return (
    <section className="relative w-full h-[90vh] flex items-end overflow-hidden bg-[#002D62]">
      {/* Background Image */}
      <img
        src={bg}
        alt="About Misty RO Solution"
        className="absolute inset-0 w-full h-full object-cover object-center scale-105 animate-[pulse_12s_ease-in-out_infinite]"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#001933]/95 via-[#002D62]/70 to-transparent" />

      {/* Floating Bubble Elements */}
      <div className="absolute top-10 left-20 w-16 h-16 bg-[#00B4D8]/20 rounded-full blur-2xl animate-bounce-slow"></div>
      <div className="absolute bottom-20 right-32 w-20 h-20 bg-[#48CAE4]/20 rounded-full blur-2xl animate-float-slow"></div>
      <div className="absolute bottom-10 left-10 w-12 h-12 bg-[#00B4D8]/25 rounded-full blur-2xl animate-float-slow-delayed"></div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 max-w-6xl px-6 md:px-16 pb-20 text-left"
      >
        {/* Tagline Badge */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="inline-block mb-4 px-6 py-2 text-xs sm:text-sm tracking-[3px] uppercase rounded-full shadow-md backdrop-blur-md"
          style={{
            backgroundColor: `${colors.aqua}30`,
            color: colors.light,
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          Purity • Innovation • Sustainability
        </motion.span>

        {/* Heading */}
        <h1
          className="text-5xl md:text-6xl font-bold leading-tight mb-4 text-white drop-shadow-xl"
          style={{
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          Welcome to{" "}
          <span className="font-cursive text-transparent bg-clip-text bg-gradient-to-r from-[#00B4D8] via-[#48CAE4] to-[#90E0EF] animate-textShine">
            Misty
          </span>{" "}
          <span className="text-[#CAF0F8]">RO Solution</span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-base md:text-lg leading-relaxed max-w-3xl mb-8 text-[#E0F7FA]/90"
          style={{
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          Delivering{" "}
          <span className="text-[#48CAE4] font-semibold">
            crystal-clear water
          </span>{" "}
          with{" "}
          <span className="text-white">advanced purification technology</span>{" "}
          and eco-friendly solutions — because your family deserves{" "}
          <span className="text-[#00B4D8] font-medium">the purest drop.</span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-3 sm:gap-4">
          <Link
            to="/services"
            className="px-6 sm:px-8 py-2 border-2 rounded-full text-sm md:text-base tracking-wide font-semibold transition-all duration-300 hover:scale-105 hover:bg-[#00B4D8] hover:text-white"
            style={{
              borderColor: colors.aqua,
              color: colors.aqua,
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            Explore Services
          </Link>

          <Link
            to="/contact"
            className="px-6 sm:px-8 py-2 rounded-full text-sm md:text-base shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
            style={{
              background: `linear-gradient(135deg, ${colors.aqua}, ${colors.cyan})`,
              color: colors.white,
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            Get in Touch
          </Link>
        </div>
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
