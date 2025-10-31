// src/components/ContactHero.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhoneAlt, FaUser } from "react-icons/fa";
import bg from "../assets/home/cc.jpg"; // Water background image

const colors = {
  deepBlue: "#002D62",
  aqua: "#00B4D8",
  cyan: "#48CAE4",
  light: "#CAF0F8",
  white: "#FFFFFF",
};

export default function ContactHero() {
  return (
    <section className="relative w-full h-[85vh] flex items-center justify-start overflow-hidden bg-[#002D62]">
      {/* Background Image */}
      <img
        src={bg}
        alt="Contact Misty RO Solution"
        className="absolute inset-0 w-full h-full object-center scale-105 animate-[pulse_14s_ease-in-out_infinite]"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r bg-black/30" />

      {/* Floating Aqua Orbs */}
      <div className="absolute top-24 left-20 w-24 h-24 bg-[#00B4D8]/25 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute bottom-28 left-56 w-20 h-20 bg-[#48CAE4]/25 rounded-full blur-2xl animate-float-slow-delayed" />
      <div className="absolute top-2/3 left-1/3 w-16 h-16 bg-[#90E0EF]/20 rounded-full blur-2xl animate-bounce-slow" />

      {/* Content Section (Left Aligned) */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 text-left max-w-3xl pl-8 md:pl-24 px-6"
      >
        {/* Tagline */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="inline-block mb-4 px-6 py-2 text-xs sm:text-sm tracking-[3px] uppercase rounded-full shadow-md backdrop-blur-md"
          style={{
            backgroundColor: `${colors.aqua}25`,
            color: colors.light,
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          Reach Out • Connect • Refresh
        </motion.span>

        {/* Heading */}
        <h1
          className="text-5xl md:text-6xl font-bold leading-tight mb-6 text-white drop-shadow-xl"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          Let’s{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B4D8] via-[#48CAE4] to-[#90E0EF] animate-textShine">
            Flow Together
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-base md:text-lg text-[#E0F7FA]/90 leading-relaxed max-w-xl mb-10"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          Have a question, need assistance, or wish to partner with us?  
          We’re here to listen, guide, and help you experience the purity of{" "}
          <strong>Misty RO Solution</strong> — where every drop counts.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-5 mb-10">
          {/* Email Us */}
          <motion.a
            href="mailto:mistyrosolution@gmail.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="px-8 py-3 rounded-full font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-xl"
            style={{
              background: `linear-gradient(135deg, ${colors.aqua}, ${colors.cyan})`,
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            ✉️ Email Us
          </motion.a>

          {/* Call Us */}
          <motion.a
            href="tel:+918368680404"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="px-8 py-3 rounded-full font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-xl"
            style={{
              background: `linear-gradient(135deg, #48CAE4, #00B4D8)`,
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            📞 Call Us
          </motion.a>
        </div>
      </motion.div>

      {/* Animations */}
      <style>
        {`
          @keyframes float-slow {
            0%, 100% { transform: translateY(0); opacity: 0.8; }
            50% { transform: translateY(-25px); opacity: 1; }
          }
          @keyframes float-slow-delayed {
            0%, 100% { transform: translateY(0); opacity: 0.6; }
            50% { transform: translateY(-20px); opacity: 1; }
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
          .animate-bounce-slow { animation: bounce-slow 12s ease-in-out infinite; }
          .animate-textShine {
            background-size: 200% auto;
            animation: textShine 4s linear infinite;
          }
        `}
      </style>
    </section>
  );
}
