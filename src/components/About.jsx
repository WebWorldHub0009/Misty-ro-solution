import React from "react";
import { motion } from "framer-motion";
import { FaCheckCircle, FaAward } from "react-icons/fa";

import img1 from "../assets/home/herom1.jpg"; // top main image
import img2 from "../assets/home/R11.png";
import img3 from "../assets/home/R12.png";
import img4 from "../assets/home/R13.png";

const aboutPoints = [
  "Advanced RO Purification Technology",
  "Energy-Efficient & Eco-Friendly Systems",
  "Expert Installation & Maintenance",
  "Reliable After-Sales Support",
];

export default function AboutMistyRO() {
  const bubbleColors = ["bg-[#00B4D8]", "bg-[#0077B6]", "bg-[#90E0EF]"];

  return (
    <section className="relative w-full min-h-screen py-10 px-6 lg:px-20 flex flex-col lg:flex-row items-center justify-between gap-16 font-[Poppins] overflow-hidden bg-gradient-to-br from-[#E0F7FA] via-[#FFFFFF] to-[#CAF0F8]">

      {/* Floating Aqua Bubbles */}
      {Array.from({ length: 25 }).map((_, index) => {
        const size = Math.random() * 20 + 10;
        const left = Math.random() * 100;
        const duration = Math.random() * 12 + 6;
        const color = bubbleColors[Math.floor(Math.random() * bubbleColors.length)];

        return (
          <motion.div
            key={index}
            initial={{ y: "100vh", opacity: 0 }}
            animate={{ y: "-10vh", opacity: [0.4, 0.8, 0] }}
            transition={{ repeat: Infinity, duration, delay: Math.random() * 8, ease: "easeInOut" }}
            className={`absolute ${color} rounded-full opacity-25 blur-md`}
            style={{ width: size, height: size, left: `${left}%` }}
          />
        );
      })}

      {/* Floating Experience Badge */}
      <motion.div
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: [1, 1.03, 1] }}
  transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
  className="flex absolute top-20 right-16 bg-gradient-to-r from-[#00B4D8] to-[#0077B6] text-white rounded-full shadow-xl border border-[#90E0EF]/60 px-5 py-3  items-center justify-center z-20"
  style={{
    boxShadow: "0 0 20px rgba(0, 180, 216, 0.5)",
    backdropFilter: "blur(4px)",
  }}
>
  <FaAward className="text-2xl mb-1 text-[#90E0EF]" />
  <span className="text-xl font-semibold leading-tight">10+</span>
  <span className="text-xs tracking-wide font-medium">Years Experience</span>
</motion.div>


      {/* Left Content */}
      <div className="flex-1 z-10 flex flex-col gap-8">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl lg:text-6xl font-extrabold text-[#1C1C1C] leading-tight"
        >
          ABOUT <span className="text-[#0077B6]">MISTY RO SOLUTION</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg text-gray-700 leading-relaxed max-w-xl"
        >
          At <span className="font-semibold text-[#00B4D8]">Misty RO Solution</span>, we believe every drop counts.  
          With over a decade of expertise, we bring innovative water purification systems designed to ensure your family’s safety and health.  
          Our mission is to deliver <strong>pure, safe, and great-tasting water</strong> using <strong>advanced RO technology</strong> — blending quality, reliability, and eco-friendliness.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {aboutPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="flex items-center gap-4 bg-white/80 backdrop-blur-md border border-[#90E0EF]/50 p-3 rounded-xl shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-500"
            >
              <FaCheckCircle className="text-[#00B4D8] text-2xl" />
              <span className="text-base font-medium text-gray-700">{point}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Right Side Images */}
      <div className="flex-1 flex flex-col gap-6 z-10 max-w-[520px] relative">
        {/* Top Main Image */}
        <motion.div
          whileHover={{ scale: 1.05, rotate: 1 }}
          transition={{ type: "spring", stiffness: 250 }}
          className="overflow-hidden rounded-2xl shadow-2xl border border-[#90E0EF]/60 cursor-pointer"
        >
          <img src={img1} alt="Misty RO System" className="w-full h-64 object-cover" />
        </motion.div>

        {/* Bottom Three Images */}
        <div className="grid grid-cols-3 gap-4">
          {[img2, img3, img4].map((img, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 2 : -2 }}
              transition={{ type: "spring", stiffness: 250 }}
              className="overflow-hidden rounded-2xl shadow-xl border border-[#90E0EF]/50 cursor-pointer"
            >
              <img src={img} alt={`Misty RO ${index + 2}`} className="w-full h-50 object-cover" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
