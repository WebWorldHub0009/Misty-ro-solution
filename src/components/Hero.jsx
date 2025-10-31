// src/components/HeroMistyRO.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaWater, FaLeaf, FaShieldAlt, FaAward, FaStar } from "react-icons/fa";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

import img1 from "../assets/home/R5.png";
import img2 from "../assets/home/R2.png";
import img3 from "../assets/home/R3.png";
import img4 from "../assets/home/R4.png";
import img5 from "../assets/home/R6.png";
import img6 from "../assets/home/R7.png";

const colors = {
  primary: "#00B4D8",
  secondary: "#0077B6",
  accent: "#90E0EF",
  dark: "#1C1C1C",
  light: "#FFFFFF",
};

const slides = [
  { title: "CrystalPure RO", image: img1, desc: "High-efficiency purification system for pure, safe drinking water." },
  { title: "AquaFresh Elite", image: img2, desc: "Compact and smart RO solution for modern homes." },
  { title: "Hydro Pro 2000", image: img3, desc: "Industrial-grade purifier with powerful filtration layers." },
  { title: "MistDrop Portable", image: img4, desc: "Lightweight and easy to use — perfect for outdoor needs." },
  { title: "Smart Hydrator", image: img5, desc: "Automatic purification with smart water tracking." },
  { title: "Eco Mini Filter", image: img6, desc: "Eco-friendly personal purifier for everyday use." },
];

const HeroMistyRO = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full min-h-[90vh] overflow-hidden bg-gradient-to-br from-[#E0F7FA] via-[#FFFFFF] to-[#90E0EF]/30 font-[Poppins] flex items-center justify-center">
      {/* Decorative Background Circles */}
      <div className="absolute top-0 left-0 w-[700px] h-[700px] bg-[#00B4D8]/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#0077B6]/10 rounded-full blur-3xl -z-10" />

      {/* Container */}
      <div className="max-w-7xl mx-auto px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
        {/* LEFT: Text Content */}
        <div className="flex flex-col items-start space-y-6">
          <h1
            className="text-5xl md:text-6xl font-bold leading-tight"
            style={{
              background: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Misty RO Solution
          </h1>
          <p className="text-gray-700 text-base md:text-lg max-w-md">
            Delivering next-generation <b>water purification systems</b> that redefine clean living. 
            Experience health, technology, and trust — every drop counts.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link to="/services">
              <button
                className="px-8 py-3 rounded-full font-semibold shadow-md transition-all"
                style={{
                  backgroundColor: colors.primary,
                  color: colors.light,
                }}
              >
                Explore Services
              </button>
            </Link>
            <Link to="/contact">
              <button
                className="px-8 py-3 rounded-full border-2 font-semibold transition-all"
                style={{
                  borderColor: colors.primary,
                  color: colors.primary,
                }}
              >
                Contact Us
              </button>
            </Link>
          </div>
        </div>

        {/* CENTER: Product Display */}
        <div className="relative flex flex-col items-center">
          <div
            className="absolute w-[350px] h-[350px] md:w-[420px] md:h-[420px] rounded-full blur-3xl -z-10"
            style={{
              background: `radial-gradient(circle, ${colors.accent}33 0%, transparent 70%)`,
            }}
          />
          <img
            src={slides[index].image}
            alt={slides[index].title}
            className="w-[300px] md:w-[380px] lg:w-[420px] object-contain transition-all duration-700 ease-in-out drop-shadow-2xl hover:scale-105"
          />
          <div className="mt-6 text-center">
            <h3 className="text-xl font-semibold text-[#003B73]">{slides[index].title}</h3>
            <p className="text-gray-600 text-sm">{slides[index].desc}</p>
          </div>

          {/* Navigation Arrows */}
          <div className="absolute -bottom-12  flex gap-6 mt-4">
            <button
              onClick={() => setIndex((index - 1 + slides.length) % slides.length)}
              className="p-2 bg-white rounded-full shadow-md hover:bg-[#E0F7FA] transition"
            >
              <FiArrowLeft size={22} color={colors.primary} />
            </button>
            <button
              onClick={() => setIndex((index + 1) % slides.length)}
              className="p-2 bg-white rounded-full shadow-md hover:bg-[#E0F7FA] transition"
            >
              <FiArrowRight size={22} color={colors.primary} />
            </button>
          </div>
        </div>

        {/* RIGHT: Features */}
        <div className="space-y-6 mt-6 lg:mt-0">
          {[
            { icon: <FaWater />, title: "100% Pure Water", text: "Advanced 7-stage purification" },
            { icon: <FaLeaf />, title: "Eco-Friendly", text: "Low waste & energy-efficient systems" },
            { icon: <FaShieldAlt />, title: "Reliable Protection", text: "RO + UV + UF integrated safety" },
            { icon: <FaAward />, title: "5000+ Happy Clients", text: "Trusted nationwide for quality" },
            { icon: <FaStar />, title: "Premium Quality", text: "Top-rated purification excellence" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-4 p-3 rounded-xl bg-white/80 shadow hover:shadow-lg transition-all cursor-pointer backdrop-blur-sm"
            >
              <div
                className="p-3 rounded-full"
                style={{ backgroundColor: `${colors.primary}22`, color: colors.primary }}
              >
                {item.icon}
              </div>
              <div>
                <h4 className="font-semibold text-[#003B73] text-lg">{item.title}</h4>
                <p className="text-gray-600 text-sm">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Wave Shape */}
      <svg
        className="absolute bottom-0 left-0 w-full -z-10"
        viewBox="0 0 1440 320"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="#E0F7FA"
          d="M0,256L48,229.3C96,203,192,149,288,133.3C384,117,480,139,576,160C672,181,768,203,864,197.3C960,192,1056,160,1152,149.3C1248,139,1344,149,1392,154.7L1440,160L1440,320L0,320Z"
        />
      </svg>
    </section>
  );
};

export default HeroMistyRO;
