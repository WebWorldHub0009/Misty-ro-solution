// src/components/VisionMission.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaEye,  FaWater, FaBuffer } from "react-icons/fa";

const colors = {
  primary: "#00B4D8",
  secondary: "#0077B6",
  accent: "#90E0EF",
  dark: "#1C1C1C",
  white: "#FFFFFF",
};

const VisionMission = () => {
  return (
    <div
      className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center px-6 py-14"
      style={{
        background: `linear-gradient(180deg, ${colors.white} 0%, ${colors.accent}20 100%)`,
      }}
    >
      {/* Soft Water Ripple Background */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <div className="absolute w-[800px] h-[800px] bg-gradient-to-br from-[#00B4D8]/20 to-[#0077B6]/30 rounded-full blur-[160px] top-[-200px] left-[-200px]" />
        <div className="absolute w-[700px] h-[700px] bg-gradient-to-tr from-[#90E0EF]/25 to-[#0077B6]/20 rounded-full blur-[160px] bottom-[-200px] right-[-200px]" />
      </div>

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-6xl font-extrabold text-[#0077B6] text-center mb-4 z-10"
      >
        Vision & Mission
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
        className="text-lg md:text-xl text-gray-700 text-center max-w-3xl mb-20 z-10"
      >
        At Misty RO Solution, we believe purity is not just what we deliver —
        it’s what defines who we are.
      </motion.p>

      {/* Vision Section */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="relative bg-white/70 backdrop-blur-lg border border-[#90E0EF]/40 rounded-3xl shadow-[0_8px_40px_rgba(0,119,182,0.2)] p-10 max-w-5xl z-10 mb-16"
      >
        <div className="flex items-start gap-6 mb-6">
          <div className="bg-gradient-to-br from-[#00B4D8] to-[#0077B6] p-4 rounded-2xl text-white shadow-lg">
            <FaEye className="text-4xl" />
          </div>
          <h3 className="text-4xl font-bold text-[#0077B6]">Our Vision</h3>
        </div>
        <p className="text-gray-800 leading-relaxed text-lg">
          Our vision is to redefine purity in every sense. We aim to build a
          world where every home experiences the confidence of truly clean
          water — water that heals, energizes, and inspires. Misty RO Solution
          envisions a tomorrow where innovation meets sustainability, and every
          sip reflects the perfection of modern design and the calm of nature’s
          purity. We see water not as a utility, but as a symbol of life,
          clarity, and care — flowing effortlessly through homes, hearts, and
          generations.
        </p>
      </motion.div>

      {/* Mission Section */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="relative bg-white/70 backdrop-blur-lg border border-[#90E0EF]/40 rounded-3xl shadow-[0_8px_40px_rgba(0,119,182,0.2)] p-10 max-w-5xl z-10"
      >
        <div className="flex items-start gap-6 mb-6">
          <div className="bg-gradient-to-br from-[#00B4D8] to-[#0077B6] p-4 rounded-2xl text-white shadow-lg">
            <FaBuffer className="text-4xl" />
          </div>
          <h3 className="text-4xl font-bold text-[#0077B6]">Our Mission</h3>
        </div>
        <p className="text-gray-800 leading-relaxed text-lg mb-6">
          Our mission is to transform ordinary water into extraordinary wellness
          by merging technology, art, and purpose. We are dedicated to creating
          advanced RO systems that not only purify but also elevate modern
          living. Every product we design balances innovation, sustainability,
          and luxury aesthetics — offering performance with elegance.
        </p>

        <ul className="space-y-3 text-gray-800 leading-relaxed text-lg list-disc list-inside">
          <li>
            Deliver unmatched purity with precision-engineered filtration.
          </li>
          <li>Innovate continuously to stay ahead of global standards.</li>
          <li>Respect the planet through sustainable, eco-smart designs.</li>
          <li>Empower every customer with trust and transparent service.</li>
          <li>Enhance lifestyles by turning water into wellness.</li>
        </ul>

        <p className="text-gray-800 leading-relaxed text-lg mt-6">
          At Misty RO Solution, excellence flows in every drop — a promise of
          purity, health, and trust that defines who we are and what we deliver.
        </p>
      </motion.div>

      {/* Bottom Aesthetic Water Icon */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        className="absolute bottom-12 flex justify-center"
      >
        <FaWater className="text-[#00B4D8] text-6xl opacity-30" />
      </motion.div>
    </div>
  );
};

export default VisionMission;
