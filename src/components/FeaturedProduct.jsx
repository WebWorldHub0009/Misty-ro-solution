// src/components/FeaturedProducts.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowRight, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";

// ✅ Import images
import img1 from "../assets/home/R2.png";
import img2 from "../assets/home/R3.png";
import img3 from "../assets/home/R4.png";
import img4 from "../assets/home/R5.png";
import img5 from "../assets/home/R6.png";
import img6 from "../assets/home/R7.png";
import img7 from "../assets/home/R8.png";
import img8 from "../assets/home/R9.png";
import img9 from "../assets/home/R10.png";
import img10 from "../assets/home/R11.png";
import img11 from "../assets/home/R12.png";

// ✅ Product data
const products = [
  {
    id: 1,
    image: img1,
    title: "Misty Aqua Shield",
    desc: "Advanced 7-layer purification for mineral-rich hydration.",
    details:
      "Experience next-gen purification with Misty Aqua Shield. Its 7-layer advanced RO + UV + UF filtration ensures every drop is safe, pure, and mineral-balanced. Ideal for homes and offices, this unit brings health, taste, and technology together with an elegant design and long-lasting performance.",
  },
  {
    id: 2,
    image: img2,
    title: "PureWave Elite RO",
    desc: "Smart TDS control with sleek and compact body design.",
    details:
      "The PureWave Elite RO redefines purity with intelligent TDS control, giving you the perfect blend of taste and safety. Its sleek design complements modern interiors while advanced purification ensures crystal-clear hydration every time.",
  },
  {
    id: 3,
    image: img3,
    title: "HydroSmart Touch",
    desc: "Touch-enabled RO with real-time filter life monitoring.",
    details:
      "HydroSmart Touch brings convenience to your fingertips. Its digital display provides real-time water quality and filter life indicators. Perfect for smart homes seeking advanced water intelligence.",
  },
  {
    id: 4,
    image: img4,
    title: "Aqua Pure RO System",
    desc: "Crystal clear hydration with 7-stage purification.",
    details:
      "Enjoy unmatched purity with the Aqua Pure RO System. Built with a 7-stage filtration process and high TDS retention, it guarantees water that’s as fresh as mountain springs — every single glass.",
  },
  {
    id: 5,
    image: img5,
    title: "Misty Ultra Smart RO",
    desc: "Compact design, advanced TDS control for perfect taste.",
    details:
      "Compact yet powerful, Misty Ultra Smart RO offers advanced TDS control, sleek aesthetics, and whisper-quiet operation. Designed for those who value purity, style, and performance.",
  },
  {
    id: 6,
    image: img6,
    title: "Hydro Pro Max",
    desc: "Powerful RO for large households and offices.",
    details:
      "The Hydro Pro Max is built for heavy-duty performance. Its industrial-grade purification ensures consistent water quality even in high-demand settings like offices and large families.",
  },
  {
    id: 7,
    image: img7,
    title: "Eco Flow Water Purifier",
    desc: "Energy-efficient, eco-friendly water filtration.",
    details:
      "Sustainable and smart — the Eco Flow purifier consumes minimal energy while providing top-tier purification, making it perfect for environmentally conscious homes.",
  },
  {
    id: 8,
    image: img8,
    title: "Crystal Aqua Elite",
    desc: "Smart touch controls with mineral balance technology.",
    details:
      "Crystal Aqua Elite combines style and sophistication with advanced mineral retention. Smart touch operation and real-time indicators make it the ultimate choice for luxury kitchens.",
  },
  {
    id: 9,
    image: img9,
    title: "MistyWave Advance",
    desc: "Smart purification with digital display and UV+UF tech.",
    details:
      "With a futuristic display and powerful UV+UF technology, MistyWave Advance ensures 100% safe, bacteria-free, and mineral-balanced drinking water.",
  },
  {
    id: 10,
    image: img10,
    title: "HydraPlus Prime",
    desc: "Industrial-grade purification with sleek home fit.",
    details:
      "HydraPlus Prime merges industrial purification power with a stylish, compact design perfect for modern households or office environments.",
  },
  {
    id: 11,
    image: img11,
    title: "AquaZen Infinity",
    desc: "Luxury RO with IoT connectivity and voice status alerts.",
    details:
      "AquaZen Infinity is the future of hydration. With IoT connectivity, voice alerts, and AI-driven purification analytics, this RO sets new standards for luxury and innovation.",
  },
];

const doubledProducts = [...products, ...products];

export default function FeaturedProducts() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <section className="w-full min-h-[70vh] py-10 bg-gradient-to-b from-[#E0F7FA] to-[#FFFFFF] font-[Poppins] overflow-hidden relative">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center mb-10"
      >
        <h2 className="text-5xl md:text-6xl font-extrabold text-[#0077B6]">
          Featured <span className="text-[#00B4D8]">Products</span>
        </h2>
        <p className="mt-4 text-gray-600 text-lg">
          Explore our signature range designed for innovation, purity, and style.
        </p>
        <div className="flex justify-center mt-3">
          <div className="w-32 h-1 bg-[#00B4D8] rounded-full shadow-md"></div>
        </div>
      </motion.div>

      {/* Marquee */}
<div className="relative w-full overflow-hidden">
  <motion.div
    className="flex gap-6"
    animate={{ x: ["0%", "-100%"] }}
    transition={{
      ease: "linear",
      duration: 10, // ⏩ Faster than before (was 70)
      repeat: Infinity,
    }}
  >
    {doubledProducts.map((product, index) => (
      <motion.div
        key={index}
        className="min-w-[300px] sm:min-w-[360px] md:min-w-[400px] lg:min-w-[420px] relative rounded-3xl overflow-hidden shadow-lg group transition-all duration-700"
        whileHover={{ scale: 1.03 }}
      >
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-[380px] sm:h-[420px] object-cover transition-transform duration-1000 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0077B6]/80 via-[#0077B6]/30 to-transparent flex flex-col justify-end p-6 transition-all duration-700">
          <div className="flex items-center justify-between">
            <div className="text-white">
              <h3 className="text-lg sm:text-2xl font-semibold mb-2 drop-shadow-lg">
                {product.title}
              </h3>
              <p className="text-sm opacity-90 mb-3">{product.desc}</p>
            </div>
            <button
              onClick={() => setSelectedProduct(product)}
              className="inline-flex items-center gap-2 bg-[#00B4D8] hover:bg-[#90E0EF] text-white font-semibold px-4 py-2 rounded-full shadow-md transition-all duration-300"
            >
              Explore{" "}
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </motion.div>
    ))}
  </motion.div>

  {/* Gradient Edges */}
  <div className="absolute top-0 left-0 h-full w-24 sm:w-32 bg-gradient-to-r from-[#E0F7FA] to-transparent pointer-events-none" />
  <div className="absolute top-0 right-0 h-full w-24 sm:w-32 bg-gradient-to-l from-[#E0F7FA] to-transparent pointer-events-none" />
</div>


     <AnimatePresence>
  {selectedProduct && (
    <motion.div
      className="fixed inset-0 bg-black/60 backdrop-blur-md flex justify-center items-center z-50 p-3 sm:p-4 md:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 30, opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden w-full max-w-5xl flex flex-col md:flex-row border border-[#00B4D8]/30 max-h-[90vh]"
      >
        {/* Left Image */}
        <div className="w-full md:w-1/2 h-[240px] sm:h-[250px] md:h-auto flex-shrink-0">
          <img
            src={selectedProduct.image}
            alt={selectedProduct.title}
            className="w-full h-full object-center"
          />
        </div>

        {/* Right Content */}
        <div className="w-full md:w-1/2 p-5 sm:p-7 flex flex-col justify-start relative overflow-y-auto max-h-[90vh]">
          {/* Close Button */}
          <button
            onClick={() => setSelectedProduct(null)}
            className="absolute top-4 right-4 text-gray-600 hover:text-[#0077B6] text-xl sm:text-2xl transition-all"
          >
            <FaTimes />
          </button>

          {/* Product Title */}
          <h3 className="text-lg sm:text-2xl md:text-3xl font-extrabold text-[#0077B6] mb-3 sm:mb-4 mt-2 sm:mt-6 md:mt-0 text-center md:text-left">
            {selectedProduct.title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed mb-5 text-center md:text-left">
            {selectedProduct.details}
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-auto justify-center md:justify-start">
            <Link to="/contact" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-5 sm:px-6 py-3 bg-[#00B4D8] hover:bg-[#0077B6] text-white rounded-full font-semibold shadow-md transition-all text-sm sm:text-base">
                Enquire Now
              </button>
            </Link>
            <button
              onClick={() => setSelectedProduct(null)}
              className="w-full sm:w-auto px-5 sm:px-6 py-3 border border-[#00B4D8] text-[#0077B6] rounded-full font-semibold hover:bg-[#E0F7FA] transition-all text-sm sm:text-base"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

    </section>
  );
}
