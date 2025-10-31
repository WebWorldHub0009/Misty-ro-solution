// src/components/Showcase.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import GalleryHero from "../components/GalleryHero";

// Importing all Misty RO Solution gallery images
import R2 from "../assets/home/R2.png";
import R3 from "../assets/home/R3.png";
import R4 from "../assets/home/R4.png";
import R5 from "../assets/home/R5.png";
import R6 from "../assets/home/R6.png";
import R7 from "../assets/home/R7.png";
import R8 from "../assets/home/R8.png";
import R9 from "../assets/home/R9.png";
import R10 from "../assets/home/R10.png";
import R11 from "../assets/home/R11.png";
import R12 from "../assets/home/R12.png";
import R13 from "../assets/home/R13.png";
import R14 from "../assets/home/R14.png";
import R15 from "../assets/home/R15.png";

// PNGs
import P3 from "../assets/product/3.png";
import P4 from "../assets/product/4.png";
import P5 from "../assets/product/5.png";
import P6 from "../assets/product/6.png";
import P7 from "../assets/product/7.png";
import P8 from "../assets/product/8.png";
import P9 from "../assets/product/9.png";
import P10 from "../assets/product/10.png";
import P11 from "../assets/product/11.png";

const colors = {
  deepBlue: "#002D62",
  aqua: "#00B4D8",
  cyan: "#48CAE4",
  light: "#CAF0F8",
  white: "#FFFFFF",
  gray: "#F5F9FA",
};

const media = [
  { src: R2 }, { src: R3 }, { src: R4 }, { src: R5 }, { src: R6 },
  { src: R7 }, { src: R8 }, { src: R9 }, { src: R10 }, { src: R11 },
  { src: R12 }, { src: R13 }, { src: R14 }, { src: R15 },
  { src: P3 }, { src: P4 }, { src: P5 }, { src: P6 }, { src: P7 },
  { src: P8 }, { src: P9 }, { src: P10 }, { src: P11 },
];

const Showcase = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const openMedia = (index) => setSelectedIndex(index);
  const closeModal = () => setSelectedIndex(null);
  const prevMedia = () => setSelectedIndex((prev) => (prev - 1 + media.length) % media.length);
  const nextMedia = () => setSelectedIndex((prev) => (prev + 1) % media.length);

  return (
    <>
      {/* Hero Section */}
      <GalleryHero />

      {/* Gallery Section */}
      <section
        className="relative px-6 md:px-12 py-16 overflow-hidden font-[Poppins]"
        style={{
          background: `linear-gradient(to bottom, ${colors.white}, ${colors.gray})`,
        }}
      >
        {/* Aqua Glows */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#00B4D8]/10 blur-3xl rounded-full -z-10"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#48CAE4]/10 blur-3xl rounded-full -z-10"></div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-5xl mx-auto mb-16"
        >
          <h2
            className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-md"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: colors.deepBlue,
            }}
          >
            Misty RO{" "}
            <span
              style={{
                color: colors.aqua,
                fontFamily: "'Great Vibes', cursive",
              }}
            >
              Gallery
            </span>
          </h2>
          <div
            className="w-24 h-1 mx-auto rounded-full"
            style={{ background: colors.cyan }}
          ></div>
          <p
            className="mt-6 text-lg leading-relaxed text-gray-700"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Step into the world of{" "}
            <span className="font-semibold text-[#0077B6]">Misty RO Solution</span>{" "}
            — where technology meets purity. Explore our range of water
            purification systems, innovative filtration designs, and real-world
            installations across homes, offices, and industries.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {media.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.4 }}
              className="relative overflow-hidden cursor-pointer rounded-2xl shadow-lg hover:shadow-2xl group"
              onClick={() => openMedia(i)}
            >
              <img
                src={item.src}
                alt={`Misty RO Gallery ${i + 1}`}
                loading="lazy"
                className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110 rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001933]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex items-end justify-center p-4">
                <p
                  className="text-sm md:text-base font-semibold tracking-wide"
                  style={{ color: colors.white }}
                >
                  Misty RO Solution
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Modal View */}
        <AnimatePresence>
          {selectedIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-lg p-4"
              onClick={closeModal}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="relative w-full max-w-6xl"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={media[selectedIndex].src}
                  alt={`Misty Gallery Image ${selectedIndex + 1}`}
                  className="w-full max-h-[85vh] object-contain rounded-3xl shadow-2xl"
                />

                {/* Close */}
                <button
                  className="absolute top-4 right-4 p-3 rounded-full transition hover:scale-110"
                  style={{
                    background: colors.aqua,
                    color: colors.white,
                    boxShadow: `0 0 20px ${colors.cyan}70`,
                  }}
                  onClick={closeModal}
                >
                  <FaTimes />
                </button>

                {/* Prev */}
                <button
                  className="absolute left-5 top-1/2 -translate-y-1/2 p-3 rounded-full transition hover:scale-110"
                  style={{
                    background: colors.cyan,
                    color: colors.white,
                    boxShadow: `0 0 20px ${colors.cyan}50`,
                  }}
                  onClick={prevMedia}
                >
                  <FaArrowLeft />
                </button>

                {/* Next */}
                <button
                  className="absolute right-5 top-1/2 -translate-y-1/2 p-3 rounded-full transition hover:scale-110"
                  style={{
                    background: colors.cyan,
                    color: colors.white,
                    boxShadow: `0 0 20px ${colors.cyan}50`,
                  }}
                  onClick={nextMedia}
                >
                  <FaArrowRight />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </>
  );
};

export default Showcase;
