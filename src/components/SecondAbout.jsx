import React from "react";
import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaArrowRight,
  FaTint,
  FaWater,
  FaShieldAlt,
  FaEnvelope,
  FaWhatsapp,
  FaClock,
} from "react-icons/fa";
import aboutImg1 from "../assets/home/R7.png";
import aboutImg2 from "../assets/home/R9.png";
import { Link } from "react-router-dom";

const colors = {
  primary: "#00B4D8",
  secondary: "#0077B6",
  accent: "#90E0EF",
  dark: "#1C1C1C",
  white: "#FFFFFF",
};

export default function OurStory() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-6 lg:px-12 py-8 space-y-10 overflow-x-hidden bg-[#FFFFFF]">
      {/* ROW 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="relative rounded-3xl p-8 flex flex-col justify-between shadow-2xl overflow-hidden bg-gradient-to-br from-[#E0F7FA] via-white to-[#E0F7FA]"
        >
          {/* Subtle pattern */}
          <svg
            className="absolute inset-0 w-full h-full opacity-10"
            xmlns="http://www.w3.org/2000/svg"
          >
            <pattern
              id="bubbles"
              x="0"
              y="0"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="5" cy="5" r="3" fill={colors.primary} />
            </pattern>
            <rect width="100%" height="100%" fill="url(#bubbles)" />
          </svg>

          <div className="space-y-6 relative z-10">
            <div className="flex items-center gap-3">
              <span className="p-3 bg-gradient-to-r from-[#00B4D8] to-[#0077B6] rounded-xl text-white text-xl shadow-md">
                <FaTint />
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#0077B6] leading-tight font-[Poppins]">
                Pure Water, Pure Living
              </h2>
            </div>

            <p className="text-[#1C1C1C] text-base md:text-lg leading-relaxed">
              At <span className="font-semibold text-[#0077B6]">Misty RO Solution</span>, we believe that clean and safe water is the foundation of a healthy life. Our mission is to bring advanced, affordable, and reliable water purification systems to every home and business.
            </p>

            <ul className="space-y-2 text-[#1C1C1C] text-sm md:text-base">
              <li className="flex items-center gap-2">
                <FaWater className="text-[#00B4D8]" /> Advanced RO + UV + UF Filtration.
              </li>
              <li className="flex items-center gap-2">
                <FaShieldAlt className="text-[#00B4D8]" /> 100% Safe, Mineral-Retaining Technology.
              </li>
              <li className="flex items-center gap-2">
                <FaTint className="text-[#00B4D8]" /> Energy-efficient & eco-friendly systems.
              </li>
            </ul>
          </div>

          <Link to="/services">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="cursor-pointer  w-fit bg-gradient-to-r from-[#00B4D8] to-[#0077B6] text-white px-6 py-2.5 rounded-full flex items-center gap-2 shadow-lg hover:shadow-[#00B4D8]/50 transition text-sm md:text-base relative z-10"
            >
              Explore Services <FaArrowRight />
            </motion.button>
          </Link>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="rounded-3xl overflow-hidden shadow-2xl h-[450px]"
        >
          <motion.img
            src={aboutImg1}
            alt="RO Filtration"
            className="w-full h-full "
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>
      </div>

      {/* ROW 2 */}
      <div className="grid grid-cols-1 md:grid-cols-[40%_40%_20%] gap-8 md:px-4 md:pr-12">
        {/* Left Image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="rounded-3xl overflow-hidden shadow-2xl"
        >
          <motion.img
            src={aboutImg2}
            alt="Water Purification System"
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>

        {/* Middle: About Text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative rounded-3xl p-8 shadow-2xl flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#E0F7FA]/80 via-white to-[#E0F7FA]/80"
        >
          <div className="space-y-4 relative z-10">
            <div className="flex items-center gap-3">
              <span className="p-3 bg-[#90E0EF] text-[#0077B6] font-bold text-sm rounded-xl shadow-md">
                10+ Years
              </span>
              <h3 className="text-4xl font-bold text-[#0077B6] font-[Poppins]">
                Our Story
              </h3>
            </div>

            <p className="text-[#1C1C1C] text-sm md:text-base leading-relaxed">
              Founded by <span className="font-semibold text-[#0077B6]">Mr. Bhoopendra Singh</span>, Misty RO Solution has been transforming the way families and businesses access pure drinking water for over a decade. From installation to service and maintenance, we’re driven by precision, passion, and purity.
            </p>

            <ul className="space-y-2 text-[#1C1C1C] text-sm md:text-base">
              <li className="flex items-center gap-2">
                <FaShieldAlt className="text-[#00B4D8]" /> Trusted by 5000+ happy customers.
              </li>
              <li className="flex items-center gap-2">
                <FaWater className="text-[#00B4D8]" /> Expert maintenance & repair support.
              </li>
              <li className="flex items-center gap-2">
                <FaTint className="text-[#00B4D8]" /> Serving across North India.
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Right Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="bg-gradient-to-b from-[#00B4D8] to-[#0077B6] text-white rounded-3xl p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden"
        >
          {/* Glow overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none"></div>

          <div className="space-y-4 relative z-10">
            <div className="flex items-center gap-2">
              <FaPhoneAlt className="text-[#90E0EF]" />
              <h4 className="text-xl font-bold">Contact Us</h4>
            </div>
            <p className="text-sm opacity-90">
              Have a query or need service assistance? We're here for you 24/7.
            </p>
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2">
                <FaEnvelope className="text-[#90E0EF]" /> mistyrosolution@gmail.com
              </p>
              <p className="flex items-center gap-2">
                <FaWhatsapp className="text-[#90E0EF]" /> +91 8368680404
              </p>
              <p className="flex items-center gap-2">
                <FaClock className="text-[#90E0EF]" /> Open 9 AM – 9 PM
              </p>
            </div>
          </div>

          <a
            href="tel:8368680404"
            className="mt-4 bg-white text-[#0077B6] px-4 py-2 rounded-full flex items-center justify-center gap-2 font-semibold hover:bg-[#E0F7FA] transition z-10 text-sm md:text-base"
          >
            <FaPhoneAlt /> Call Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}
