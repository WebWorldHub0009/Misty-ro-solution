// src/components/WhyChooseUs.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaWater, FaShieldAlt, FaHandsHelping } from "react-icons/fa";
import bgImage from "../assets/home/ssbg.jpg"; // Background image
import sideImg from "../assets/home/manm.jpg"; // Product image

const WhyChooseUs = () => {
  return (
    <section
      className="relative py-10 px-6 md:px-20 font-[Poppins] overflow-hidden"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed", // 🔥 Makes the background fixed
      }}
    >
      {/* Dark Aqua Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0077B6]/80 via-[#00B4D8]/70 to-[#1C1C1C]/90 backdrop-blur-[1px]"></div>

      {/* Floating Glow Circles */}
      <div className="absolute top-10 left-20 w-48 h-48 rounded-full bg-[#90E0EF]/20 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-16 w-64 h-64 rounded-full bg-[#00B4D8]/20 blur-2xl animate-ping"></div>

      {/* Main Grid */}
      <div className="relative grid md:grid-cols-2 gap-16 items-center z-10">
        {/* Left Image */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-[#90E0EF]/40 backdrop-blur-md">
            <img
              src={sideImg}
              alt="Misty RO System"
              className="w-full h-[450px] object-cover rounded-3xl"
            />
          </div>

          {/* Experience Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="absolute -bottom-6 left-8 bg-gradient-to-r from-[#00B4D8] to-[#0077B6] text-white rounded-2xl shadow-2xl px-9 py-3 border flex  gap-2 items-center justify-center border-[#90E0EF]/60"
            style={{ boxShadow: "0 0 25px rgba(0,180,216,0.5)" }}
          >
            <h3 className="text-2xl font-bold leading-none">10+</h3>
            <p className="text-sm tracking-wide font-medium">
              Years Experience
            </p>
          </motion.div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[#0077B6] uppercase tracking-[4px] font-semibold mb-3">
            Why Choose Us
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-snug">
            Why <span className="text-[#0077B6]">Misty RO Solution</span> is
            Your Perfect Water Partner
          </h2>

          <p className="text-[#E0F7FA] mb-10 leading-relaxed text-[15px]">
            At{" "}
            <span className="font-semibold text-white">
              Misty RO Solution
            </span>
            , we’re more than just a water purification brand. We deliver
            purity, technology, and trust — ensuring every drop you drink is
            crystal clear, safe, and healthy.
          </p>

          {/* Features */}
          <div className="space-y-6">
            {/* Feature 1 */}
            <div className="flex items-start gap-5 group">
              <div className="bg-[#00B4D8] text-white p-4 rounded-xl shadow-lg group-hover:scale-105 transition-transform duration-300">
                <FaWater className="text-2xl" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-1">
                  Advanced Purification Technology
                </h4>
                <p className="text-[#DFF6FF] text-sm leading-relaxed">
                  Our systems use multi-stage purification with RO, UV, and UF
                  technology, ensuring pure, mineral-balanced water every time.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex items-start gap-5 group">
              <div className="bg-[#0077B6] text-white p-4 rounded-xl shadow-lg group-hover:scale-105 transition-transform duration-300">
                <FaShieldAlt className="text-2xl" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-1">
                  Reliable & Durable Systems
                </h4>
                <p className="text-[#DFF6FF] text-sm leading-relaxed">
                  Every Misty RO unit is built to last with high-quality
                  materials, corrosion resistance, and efficient performance.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex items-start gap-5 group">
              <div className="bg-[#90E0EF] text-[#1C1C1C] p-4 rounded-xl shadow-lg group-hover:scale-105 transition-transform duration-300">
                <FaHandsHelping className="text-2xl" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-1">
                  Dedicated After-Sales Support
                </h4>
                <p className="text-[#DFF6FF] text-sm leading-relaxed">
                  Our support team ensures timely maintenance, filter
                  replacements, and service assistance whenever you need.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
